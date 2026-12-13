"""Read-only, seekable Samba file handles for NAS playback."""

from __future__ import annotations

import ctypes as C
import errno
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from functools import lru_cache, wraps
from os import O_RDONLY, SEEK_END, SEEK_SET
from pathlib import PurePosixPath
from urllib.parse import quote

_POINTER = C.c_void_p
_AUTH = C.CFUNCTYPE(
    None,
    _POINTER,
    C.c_char_p,
    C.c_char_p,
    _POINTER,
    C.c_int,
    _POINTER,
    C.c_int,
    _POINTER,
    C.c_int,
)


# Samba's client internals share process state. All native calls run on
# the same worker while Python and HTTP playback remain off the event loop.
_NATIVE_WORKER = ThreadPoolExecutor(
    max_workers=1, thread_name_prefix='crately-samba'
)


def _native(function):
    @wraps(function)
    def run(*args, **kwargs):
        return _NATIVE_WORKER.submit(function, *args, **kwargs).result()

    return run


@lru_cache(maxsize=1)
def samba_library():
    """Load the Linux Samba library once. Source installs may omit it."""
    try:
        library = C.CDLL('libsmbclient.so.0', use_errno=True)
    except OSError:
        return None

    functions = {
        'smbc_new_context': (_POINTER, ()),
        'smbc_init_context': (_POINTER, (_POINTER,)),
        'smbc_free_context': (C.c_int, (_POINTER, C.c_int)),
        'smbc_setTimeout': (None, (_POINTER, C.c_int)),
        'smbc_setFunctionAuthDataWithContext': (None, (_POINTER, _AUTH)),
        'smbc_setOptionProtocols': (
            C.c_bool,
            (_POINTER, C.c_char_p, C.c_char_p),
        ),
        'smbc_setOptionUseKerberos': (None, (_POINTER, C.c_bool)),
        'smbc_setOptionNoAutoAnonymousLogin': (None, (_POINTER, C.c_bool)),
        'smbc_getFunctionOpen': (_POINTER, (_POINTER,)),
        'smbc_getFunctionRead': (_POINTER, (_POINTER,)),
        'smbc_getFunctionLseek': (_POINTER, (_POINTER,)),
        'smbc_getFunctionClose': (_POINTER, (_POINTER,)),
    }
    try:
        for name, (result, arguments) in functions.items():
            function = getattr(library, name)
            function.restype = result
            function.argtypes = arguments
    except AttributeError:
        return None
    return library


def _error() -> OSError:
    return OSError(C.get_errno() or errno.EIO, 'Samba media operation failed')


def _samba_url(candidate, relative: PurePosixPath) -> bytes:
    folder = str(candidate.get('folder') or '')
    parts = (
        candidate['share'],
        *filter(None, folder.split('/')),
        *relative.parts,
    )
    encoded = '/'.join(quote(part, safe='') for part in parts)
    return f'smb://{candidate["server"]}/{encoded}'.encode()


def _authentication(candidate, password: str):
    username = candidate['username']
    domain, separator, account = username.partition('\\')
    user = (account if separator else username).encode()
    secret = password.encode()

    def write(address, length, value):
        if address and length > 0:
            C.memset(address, 0, length)
            if len(value) < length:
                C.memmove(address, value, len(value))

    @_AUTH
    def authenticate(
        _context,
        _server,
        _share,
        group,
        group_len,
        name,
        name_len,
        key,
        key_len,
    ):
        if separator:
            write(group, group_len, domain.encode())
        write(name, name_len, user)
        write(key, key_len, secret)

    return authenticate


class SambaFile:
    """The subset of a binary file interface required for HTTP ranges."""

    def __init__(self, library, context, url, auth):
        self._context = context
        self._library = library
        self._auth = (
            auth  # Keep the C callback alive while the context can use it.
        )
        self._read = self._function(
            library.smbc_getFunctionRead, C.c_ssize_t, _POINTER, C.c_size_t
        )
        self._seek = self._function(
            library.smbc_getFunctionLseek, C.c_int64, C.c_int64, C.c_int
        )
        self._close = self._function(library.smbc_getFunctionClose, C.c_int)
        open_file = C.CFUNCTYPE(
            _POINTER,
            _POINTER,
            C.c_char_p,
            C.c_int,
            C.c_uint,
            use_errno=True,
        )(library.smbc_getFunctionOpen(context))
        self._file = open_file(context, url, O_RDONLY, 0)
        if not self._file:
            raise _error()

    def _function(self, getter, result, *arguments):
        return C.CFUNCTYPE(
            result, _POINTER, _POINTER, *arguments, use_errno=True
        )(getter(self._context))

    @_native
    def read(self, size: int) -> bytes:
        buffer = C.create_string_buffer(size)
        count = self._read(self._context, self._file, buffer, size)
        if count < 0:
            raise _error()
        return buffer[:count]

    @_native
    def seek(self, offset: int, whence: int = SEEK_SET) -> int:
        position = self._seek(self._context, self._file, offset, whence)
        if position < 0:
            raise _error()
        return position

    @_native
    def close(self) -> None:
        try:
            self._close(self._context, self._file)
        finally:
            self._library.smbc_free_context(self._context, 1)


@_native
def _open_samba_file(candidate, password, relative):
    library = samba_library()
    if library is None:
        raise OSError(errno.ENOSYS, 'Samba media reader unavailable')
    context = library.smbc_new_context()
    if not context:
        raise _error()
    try:
        auth = _authentication(candidate, password)
        library.smbc_setTimeout(context, 8000)
        library.smbc_setOptionUseKerberos(context, False)
        library.smbc_setOptionNoAutoAnonymousLogin(context, True)
        if not library.smbc_setOptionProtocols(context, b'SMB2', None):
            raise OSError(errno.EINVAL, 'Could not configure Samba protocols')
        library.smbc_setFunctionAuthDataWithContext(context, auth)
        if not library.smbc_init_context(context):
            raise _error()
        return SambaFile(
            library, context, _samba_url(candidate, relative), auth
        )
    except BaseException:
        library.smbc_free_context(context, 1)
        raise


@contextmanager
def open_samba_media(candidate, password, relative):
    stream = _open_samba_file(candidate, password, relative)
    try:
        yield stream, stream.seek(0, SEEK_END)
    finally:
        stream.close()
