#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
project_dir=$(pwd -P)
local_dir=${CRATESIGNAL_LOCAL_DIR:-"$project_dir/docker/mac-local"}
local_python=${CRATESIGNAL_PYTHON:-"$local_dir/venv/bin/python"}

# Keep state separate from media so the download directory can move independently.
export DATABASE_DIR=${DATABASE_DIR:-"$local_dir/data"}
export DOWNLOAD_DIR=${DOWNLOAD_DIR:-"$local_dir/downloads"}
export WEB_GUI_LOCATION=${WEB_GUI_LOCATION:-"$project_dir/frontend/dist"}
export DOWNTIFY_DISCOVERY=${DOWNTIFY_DISCOVERY:-false}

exec "$local_python" main.py web --host 127.0.0.1 --port "${CRATESIGNAL_PORT:-8000}"
