export default {
  artistSuggestions: {
    title: 'Te volgen artiesten',
    listening: 'Gebaseerd op je luisteren',
    library: 'Gebaseerd op je bibliotheek',
    listeningHelp:
      'Artiesten die je het meest speelt. Recente toneelstukken tellen meer: een toneelstuk gewicht halveert elke {days} dagen.',
    libraryHelp:
      'Artiesten met de meeste tracks, dan albums, in je bibliotheek.',
    listens: {
      one: '{count} luisteren',
      other: '{count} luistert',
    },
    tracks: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    albums: {
      one: '{count} album',
      other: '{count} albums',
    },
    follow: 'Volgen',
    more: 'Meer tonen',
    loading: 'Suggesties laden...',
    empty: 'Geen artiesten meer om voor te stellen.',
    failed: 'Suggesties konden niet geladen worden.',
    retry: 'Opnieuw proberen',
    choose: 'Welke kunstenaar is {name}?',
    chooseHelp:
      'Meer dan één YouTube Music artiest zou {name} kunnen zijn. Vergelijk de foto\'s of open hun profielen, volg dan de juiste.',
    notFound:
      'Geen YouTube Music kunstenaar genaamd {name} werd gevonden. Plakken de artiestenlink in plaats daarvan, of hun MusicBrainz link (musicbrainz.org/artist/...) voor een kunstenaar YouTube Music hoeft niet.',
    lookupFailed:
      'Artist lookup is niet beschikbaar. U kunt nog steeds een link plakken.',
    followProfile: 'Volg deze artiest',
    inspect: 'Openen op YouTube Music',
    manual: 'Verwijzing plakken',
    cancel: 'Annuleren',
  },
  trash: {
    title: 'Prullenbak',
    subtitle:
      'Liedjes uit de bibliotheek, gehouden voor {days} dagen nadat ze verhuizen. Herstel ze tot dan.',
    adminOnly: 'Alleen beheerders kunnen dit zien',
    adminOnlyHint:
      'Vraag een beheerder van deze server om een nummer te herstellen.',
    off: 'De vuilnisbak staat uit.',
    offHint:
      'Nummers worden op deze server definitief verwijderd. Je schakelt de prullenbak in via de serverconfiguratie (DOWNTIFY_TRASH).',
    inTrash: 'In de prullenbak',
    exclusions: 'Uit de downloads gehouden',
    search: 'De prullenbak doorzoeken',
    restoreSelected: {
      one: '{count}-nummer herstellen',
      other: '{count}-liedjes herstellen',
    },
    summary: {
      one: '{count} lied · {size}',
      other: '{count}-liederen · {size}',
    },
    empty: 'De prullenbak is leeg',
    emptyHint:
      'Songs verhuisden naar de prullenbak van de bibliotheek hier tot ze vervallen.',
    noMatch: 'Niets in de prullenbak komt overeen',
    select: 'Selecteer {title}',
    keptUntil: 'Gehouden tot {date}',
    restore: 'Herstellen',
    retry: 'Opnieuw proberen',
    previous: 'Vorige',
    next: 'Volgende',
    exclusionsHint:
      'Nummers waarvan de tijd in de prullenbak op was. Automatische downloads (Playlist Monitor, horloges) slaan ze nog steeds over totdat je ze weer toestaat.',
    exclusionsEmpty: 'Niets wordt buiten downloads gehouden',
    allowDownload: 'Downloads toestaan',
    allowTitle: 'Sta toe dat de {title} opnieuw gedownload wordt?',
    allowBody:
      'Automatische downloads kunnen het opnieuw ophalen. Er wordt nu niets gedownload.',
    move: 'Naar prullenbak verplaatsen',
    preparing: 'Ik controleer de bestanden...',
    confirmTitle: {
      one: '{count}-liedje naar de prullenbak brengen?',
      other: '{count}-liedjes naar de prullenbak brengen?',
    },
    confirmBody:
      'Alleen deze bestanden bewegen, met hun tekstbestanden. Ze verlaten de bibliotheek voor iedereen en kunnen worden hersteld voor {days} dagen. Hun afspeellijsten en houdt komen terug met hen, en automatische downloads sla ze ondertussen over.',
    confirmMore: {
      one: 'en {count} meer',
      other: 'en {count} meer',
    },
    pending: {
      one: '{count}-nummer naar de prullenbak verplaatsen',
      other: '{count}-liederen naar de prullenbak verplaatsen',
    },
    downloadBlocked:
      'In de muziek prullenbak: een admin moet het weer toestaan.',
    states: {
      preview: 'Wachten op bevestiging',
      pending: 'Wachten om te bewegen',
      moving: 'Verplaatsen',
      trashed: 'In de prullenbak',
      restore_pending: 'Wachten om te herstellen',
      restoring: 'Herstel',
      restored: 'Hersteld',
      purging: 'Verlopen',
      purged: 'Verlopen',
      error: 'Gestopte bestanden bewaard',
    },
    errors: {
      unavailable: 'De vuilnisbak is nu niet beschikbaar.',
      admin_required: 'Alleen een beheerder kan de prullenbak gebruiken.',
      admin_access_revoked: 'Het account dat gevraagd werd is geen admin meer.',
      atomic_move_unsupported:
        'Deze opslag kan bestanden niet veilig verplaatsen. Niets werd verplaatst.',
      confirmation_expired: 'De cheque is verlopen. Kies de nummers opnieuw.',
      confirmation_invalid:
        'Deze bevestiging is niet voor je account of selectie.',
      file_changed:
        'Het bestand is gewijzigd nadat het is gecontroleerd. Het is gebleven waar het was; kies het opnieuw.',
      file_changed_during_move:
        'Het bestand is veranderd tijdens het verplaatsen. Het wordt bewaard in de prullenbak om te controleren.',
      file_missing:
        'Er ontbreekt een bestand. Controleer de opslag en probeer het dan opnieuw.',
      filesystem_unavailable:
        'De opslag is niet beschikbaar. Controleer het, probeer het dan opnieuw.',
      identity_uncertain:
        'Dit nummer tags zijn te dun om het uit automatische downloads te houden. Niets werd verplaatst.',
      invalid_path:
        'Dit bestand staat buiten de mappen die de prullenbak dekt.',
      invalid_selection: 'Kies tussen de 1 en 200 nummers.',
      item_not_found: 'Dit nummer staat niet meer in de bibliotheek.',
      library_task_active:
        'De bibliotheek upgrade draait. Wachten of eerst pauzeren.',
      nas_marker_changed:
        'De opslag is niet degene die de prullenbak verwacht. Niets werd verplaatst.',
      nas_marker_missing:
        'De verwachte opslag is niet gemonteerd. Niets werd verplaatst.',
      operation_already_pending: 'Dit nummer is al onderweg.',
      operation_in_progress:
        'De verhuizing loopt nog steeds. Wacht op het voordat u herstelt.',
      operation_not_complete: 'Wacht tot de huidige stap klaar is.',
      preview_busy: 'Wacht tot het klaar is.',
      preview_unavailable:
        'De cheque werd onderbroken. Kies de nummers opnieuw.',
      restore_collision:
        'Er is al een ander bestand. Er is niets overschreven; het nummer blijft in de prullenbak.',
      retention_expired: 'Het is tijd dat de vuilnisbak op is.',
      root_unavailable: 'De muziekmap is niet beschikbaar.',
      track_is_playing: 'Iemand speelt dit nummer, pauzeer het eerst.',
      trash_file_changed:
        'De kopie in de prullenbak veranderd. Het zal niet worden verwijderd.',
      trash_file_missing: 'Er ontbreekt een dossier in de prullenbak.',
      trash_ignore_invalid:
        'De prullenbak map .ignore bestand is niet leeg. Er is niets verplaatst.',
      trash_not_configured: 'De prullenbak staat uit op deze server.',
      trash_permissions_unsafe:
        'Anderen kunnen de prullenbak lezen. Controleer de toegangsrechten.',
      unsafe_symlink:
        'Het pad heeft een symbolische link, dus het is niet aangeraakt.',
      unsupported_collection: 'Dit liedje is niet bedekt met de prullenbak.',
      unsupported_lyrics_location:
        'De tekst map is niet bedekt door de prullenbak. Niets werd verplaatst.',
    },
  },
  downloadPolicy: {
    block: 'Stoppen met downloaden',
    blocked: 'Downloads opgeschort voor deze track.',
    confirm: 'Downloads onderbreken voor deze track?',
    confirmHelp:
      'Nieuwe pogingen zullen geblokkeerd worden. Een gedeelde overdracht die al gestart is kan eindigen. Bestaande bestanden zullen niet verwijderd worden.',
    exclusions: 'Geschorste sporen',
    empty: 'Geen sporen opgehangen.',
    resume: 'Opnieuw toestaan',
    timeout: 'Pogingstermijn bereikt',
    manual: 'Handmatig onderbroken',
    error: 'Kon de suspensie niet wijzigen.',
    alreadyActive: 'Een poging voor deze track is al aan de gang.',
    budget: 'Cumulatieve pogingslimiet',
    budgetHelp:
      'Een track automatisch opschorten na deze cumulatieve pogingstijd. Tijd tussen pogingen is uitgesloten. 0 schakelt de limiet uit.',
  },
  playlistNames: {
    restore: 'Bronnaam herstellen',
  },
  libraryOnly: {
    title: 'Alleen bibliotheekmodus',
    active: 'Alleen muziek in je serverbibliotheek is beschikbaar.',
    enable: 'Alleen de bibliotheek gebruiken',
    hint:
      'Zoek en soortgelijke tracks gebruiken je bibliotheek. Externe muziek, previews, downloads en automatische horloges zijn uitgeschakeld.',
    serverHint:
      'Geldt voor alle accounts, browsers en Android-clients. Wacht tot het externe werk klaar is alvorens het in te schakelen. De telefoon heeft nog steeds toegang tot de server tenzij tracks worden gedownload.',
    empty: 'Geen bijpassende nummers in de toegankelijke bibliotheek.',
    similar:
      'Soortgelijke tracks van opgeslagen bibliotheektags. Er wordt geen externe provider gecontacteerd.',
  },
  playlistFavorites: {
    title: 'Favoriete afspeellijsten',
    add: 'Afspeellijst toevoegen aan favorieten',
    remove: 'Afspeellijst uit favorieten verwijderen',
  },
  savedLinks: {
    title: 'Opgeslagen links',
    hint:
      'Afspeellijsten en albums die je hebt opgeslagen van hun link. Ze openen live: liedjes in je bibliotheek spelen er vanaf, de rest stream. Niets wordt gedownload.',
    save: 'Opslaan',
    saved: 'Opgeslagen',
    saveHint:
      'Bewaar deze pagina in Bibliotheek → Speellijsten om het later te streamen. Er wordt niets gedownload.',
    unsaveHint: 'Verwijderen van je opgeslagen links',
    added: '‘{name}’ opgeslagen in je bibliotheek',
    removed: '‘{name}’ verwijderd uit je opgeslagen links',
    open: 'Bibliotheek openen',
    remove: 'Verwijderen',
  },
  normalization: {
    level: 'Afspelen',
    levelNormal: 'Normaal',
    levelLouder: 'Harder',
    levelMaximum: 'Maximum',
    levelHint:
      'Volume stijgt binnen elke track ... gemeten limieten. Je bestanden blijven ongewijzigd.',
    title: 'Volumenormalisatie',
    hint:
      'Speel elk nummer op een soortgelijke luidheid zonder het veranderen van je audio-bestanden.',
    enable: 'Het afspeelvolume normaliseren',
    enableHint:
      'Gebruikt de gemeten luidheid van elk nummer, verhoogt met maximaal 12 dB en houdt pieken van knippen. Nummers niet gemeten nog spelen op hun oorspronkelijke niveau.',
    analysisHint:
      'Analyse leest elk nummer eenmaal op de achtergrond; later draait alleen meten nieuwe of gewijzigde bestanden. Het begint nooit op zichzelf, zelfs niet na een herstart.',
    progress: '{done} / {total} geanalyseerd · {failed} mislukt',
    analyze: 'Bibliotheek analyseren',
    pause: 'Pauzeanalyse',
    resume: 'Analyse hervatten',
    pausing: 'De huidige bestanden afmaken voordat u...',
    states: {
      ready: 'Gemeten volume toegepast op het huidige nummer.',
      silent: 'Stil liedje: origineel niveau behouden.',
      unanalysed: 'Nog geen meting voor dit nummer: origineel niveau behouden.',
      unavailable: 'Normalisatie niet beschikbaar: origineel niveau behouden.',
    },
  },
  externalPlaylistImport: {
    open: 'Afspeellijsten voor mappen importeren',
    title: 'Afspeellijsten in je muziekmappen',
    hint:
      'Selecteer de op te tellen afspeellijsten, tot 50 tegelijk. Alleen beschikbare nummers worden vermeld. Bronbestanden en audio worden nooit gewijzigd.',
    loading: 'Op zoek naar afspeellijstbestanden...',
    empty:
      'Geen M3U of M3U8 afspeellijstbestanden gevonden in de toegevoegde mappen.',
    counts:
      '{count} beschikbaar · {missing} niet beschikbaar · {duplicates} herhaalde vermeldingen',
    existing: 'Reeds toegevoegd als {name}',
    preview: 'Bekijk de eerste 30 tracks',
    truncated: 'De scan heeft zijn limiet bereikt; deze lijst is onvolledig.',
    add: 'Geselecteerde afspeellijsten toevoegen ({count})',
    result:
      '{added} toegevoegd · {existing} al aanwezig · {failed} heeft een nieuwe preview nodig of kon niet worden geïmporteerd',
  },
  collaboration: {
    canEdit: 'Kan nummers toevoegen en verwijderen',
    copyHint:
      'Deze afspeellijst volgt zijn bron, zodat anderen zijn nummers niet kunnen bewerken. Deel een bewerkbare kopie in plaats daarvan: het blijft de jouwe, en het origineel blijft de bron volgen.',
    copy: 'Een bewerkbare kopie delen',
    byEditor: 'door {owner} · kunt u nummers toevoegen en verwijderen',
  },
  language: {
    name: 'Nederlands',
  },
  buy: {
    menu: 'Steun de artiest',
    title: 'Steun de artiest',
    body: 'Koop de muziek, of bezoek de artiest eigen website.',
    inStore: 'Open het in de winkel',
    search: 'Zoek naar {query}',
    website: 'Officiële website',
    failed: 'Ik kon het niet opzoeken in de winkels.',
    note:
      'Bandcamp geeft het grootste deel van elke verkoop door aan de kunstenaar. Dit zijn gewone links: Crately verkoopt niets of verdient er niets van.',
  },
  playlistSearch: {
    placeholder: 'Deze afspeellijst doorzoeken',
    all: 'Alles',
    missing: 'Ontbrekend',
    failed: 'Mislukt',
    notInNavidrome: 'Niet in Navidrome',
    fromFolders: 'Je mappen',
    unknownSource: 'Onbekende bron',
    showing: '{count} van {total}',
    noMatch: 'Niets klopt hier.',
    noMatchHint: 'Probeer andere woorden, of een ander filter.',
  },
  whatsNew: {
    title: 'Nieuws in Crately {version}',
    intro: 'Crately is bijgewerkt naar {version}. Hier is wat veranderd:',
    noHighlights:
      'Crately is bijgewerkt naar {version}. De volledige lijst van wijzigingen is op GitHub.',
    changelog: 'Volledig changelog',
    gotIt: 'Begrepen',
    star: 'Geniet van Crately? Geef het een ster op GitHub',
    reopen: 'Wat is nieuw?',
    reopenHint:
      'De hoogtepunten van deze versie, en een link naar de volledige changelog.',
  },
  common: {
    cancel: 'Annuleren',
    confirm: 'Bevestigen',
    close: 'Sluiten',
    delete: 'Verwijderen',
    refresh: 'Vernieuwen',
    retry: 'Opnieuw proberen',
    clear: 'Wissen',
    more: 'Meer',
    seeAll: 'Alles bekijken',
    show: 'Tonen',
    hide: 'Verbergen',
    undo: 'Ongedaan maken',
    unknownArtist: 'Onbekende artiest',
    tracks: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    albums: {
      one: '{count} album',
      other: '{count} albums',
    },
    artists: {
      one: '{count} artiest',
      other: '{count} artiesten',
    },
    lengthMinutes: '{minutes} min',
    lengthHours: '{hours} u {minutes} min',
  },
  nav: {
    main: 'Hoofdnavigatie',
    home: 'Home',
    search: 'Zoeken',
    library: 'Bibliotheek',
    queue: 'Downloadwachtrij',
    monitor: 'Monitor',
    discover: 'Ontdekken',
    stats: 'Statistieken',
    podcasts: 'Podcasts',
    charts: 'Hitlijsten',
    similar: 'Vergelijkbaar',
    settings: 'Instellingen',
    more: 'Meer',
    playlists: 'Afspeellijsten',
    back: 'Terug',
    forward: 'Vooruit',
    collapse: 'Zijbalk inklappen',
    expand: 'Zijbalk uitklappen',
    updateAvailable: 'Versie {version} beschikbaar',
    signOut: 'Afmelden',
    signOutAs: 'Afmelden ({name})',
  },
  actions: {
    play: 'Afspelen',
    playAll: 'Alles afspelen',
    playItem: '{name} afspelen',
    playPreview: 'Fragment van {name} afspelen',
    pausePreview: 'Fragment van {name} pauzeren',
    previewLabel: 'Fragment',
    noPreview: 'Geen fragment gevonden voor {name}',
    shuffle: 'Willekeurig afspelen',
    playNext: 'Hierna afspelen',
    addToQueue: 'Toevoegen aan wachtrij',
    addToPlaylist: 'Toevoegen aan afspeellijst',
    goToAlbum: 'Naar album',
    goToArtist: 'Naar artiest',
    download: 'Downloaden',
    downloadItem: '{name} downloaden',
    delete: 'Verwijderen uit bibliotheek',
  },
  home: {
    greetingMorning: 'Goedemorgen',
    greetingAfternoon: 'Goedemiddag',
    greetingEvening: 'Goedenavond',
    greetingNight: 'Nog wakker?',
    lead: 'Plak een link om muziek te downloaden, of zoek iets nieuws.',
    inputLabel: 'Link of zoekopdracht',
    inputPlaceholder:
      'Spotify- of YouTube Music-link, artiest, album of nummer…',
    getIt: 'Openen',
    hintSpotify: 'Nummers, albums, afspeellijsten en artiesten',
    hintYoutube:
      'YouTube Music-nummers, -albums, -afspeellijsten en -artiesten',
    hintDeezer: 'Deezer-nummers, -albums, -afspeellijsten en -artiesten',
    hintSoundcloud: 'SoundCloud-nummers',
    hintCsv: 'CSV importeren (Soundiiz, Exportify…)',
    downloading: 'Wordt nu gedownload',
    waiting: {
      one: 'Nog {count} in de wachtrij',
      other: 'Nog {count} in de wachtrij',
    },
    openQueue: 'Downloadwachtrij openen',
    yourLibrary: 'Je bibliotheek',
    openLibrary: 'Bibliotheek openen',
    size: 'Op schijf',
    jumpBackIn: 'Verder luisteren',
    recentlyAdded: 'Onlangs toegevoegd',
    playlists: 'Je afspeellijsten',
    kind: {
      album: 'Album',
      playlist: 'Afspeellijst',
      artist: 'Artiest',
      library: 'Bibliotheek',
    },
    step1Title: 'Muziek zoeken',
    step1Body:
      'Zoek op YouTube Music of plak een Spotify- of YouTube Music-link naar een nummer, album of afspeellijst.',
    step2Title: 'Downloaden',
    step2Body:
      'Crately haalt de audio op en voegt titel, artiest, album, hoes en songtekst toe aan elk bestand.',
    step3Title: 'Overal luisteren',
    step3Body:
      'Speel je muziek hier af, houd afspeellijsten bij met Playlist Monitor of koppel je bibliotheek aan Jellyfin, Plex of Navidrome.',
  },
  search: {
    title: 'Zoeken',
    subtitle: 'Zoek nummers, albums en artiesten op YouTube Music.',
    placeholder: 'Zoek of plak een Spotify- of YouTube Music-link',
    searchButton: 'Zoeken',
    open: 'Open',
    resultsFor: 'Resultaten voor ‘{query}’',
    searching: 'Bezig met zoeken…',
    failed: 'Zoeken is mislukt',
    noResults: 'Niets gevonden',
    noResultsHint:
      'Probeer andere zoekwoorden. Een artiest en titel werken meestal het best.',
    all: 'Alles',
    songs: 'Nummers',
    albums: 'Albums',
    artists: 'Artiesten',
    artist: 'Artiest',
    showAllSongs: 'Alle {count} nummers tonen',
    recent: 'Recente zoekopdrachten',
    inLibrary: 'In de bibliotheek',
    explicit: 'Expliciet',
    openSource: 'Openen op YouTube Music',
    typeAlbum: 'Album',
    typeSingle: 'Single',
    typeEp: 'EP',
    unsupportedLink:
      'Crately kan deze link niet downloaden. Plak een link naar een nummer, album of afspeellijst van Spotify, een YouTube Music-link of een SoundCloud-nummer.',
    tipSearchTitle: 'Zoeken op naam',
    tipSearchBody:
      'Typ een artiest, album of nummer. De resultaten komen uit YouTube Music.',
    tipSpotifyTitle: 'Een Spotify-link plakken',
    tipSpotifyBody:
      'Nummers, albums en complete afspeellijsten, met tags en hoezen van Spotify.',
    tipYoutubeTitle: 'Een YouTube Music-link plakken',
    tipYoutubeBody:
      'Nummers, albums of afspeellijsten. Open een artiestenpagina om alle uitgaven te zien.',
  },
  charts: {
    title: 'Hitlijsten',
    subtitle: 'Deezer\'s globale grafiek: wat is trending op dit moment.',
    failed: 'Kon de grafiek niet laden',
    empty: 'Niets op de kaart op dit moment',
    playlist: 'Afspeellijst',
  },
  similar: {
    title: 'Vergelijkbaar',
    subtitle: 'Tracks die klinken als een naam, van YouTube Music.',
    artist: 'Artiest',
    artistPlaceholder: 'Cher',
    track: 'Track',
    trackPlaceholder: 'Geloof',
    searchButton: 'Gelijkaardig zoeken',
    resultsFor: 'Zoals {track}... door {artist}.',
    resultsForArtist: 'Zoals {artist}.',
    resultsForTrack: 'Zoals {track}.',
    failed: 'Kon soortgelijke nummers niet vinden',
    noResults: 'Niets soortgelijks gevonden',
    noResultsHint: 'Controleer de spelling YouTube is kieskeurig over titels.',
    findSimilar: 'Soortgelijke nummers zoeken',
    noDownloadMatch: 'Geen downloadbare match voor {name}',
    resolveFailed: 'Kon die track niet downloaden',
    tipSimilarTitle: 'Start vanaf één track',
    tipSimilarBody:
      'Typ de artiest of de track YouTube antwoorden met wat erna speelt.',
    tipDownloadTitle: 'Hoor alles.',
    tipDownloadBody:
      'Elke rij speelt volledig in de speler; download degenen die je leuk vindt.',
  },
  stream: {
    failed: 'Kon {name} niet streamen.',
  },
  finder: {
    placeholder: 'Zoeken naar een artiest, album of nummer',
    resultsFor: 'Resultaten voor ‘{query}’',
    songsBy: 'Nummers van {name}',
    path: 'Locatie',
    artistColumn: 'Artiest',
    tracksColumn: 'Nummers',
    resizeColumn: 'Kolom wijzigen',
    collapseColumn: 'Kolom invouwen',
    expandColumn: 'Kolom uitvouwen',
    resizeHint: 'Sleep naar grootte wijzigen · dubbelklik om te resetten',
    discography: 'Discografie',
    failed: 'Kon dit niet laden van Deezer',
    noArtist: 'Geen artiest geopend',
    noAlbums: 'Geen releases hier',
    pickAlbum: 'Kies een album',
    pickAlbumHint:
      'De tracks verschijnen hier, klaar om te bekijken en te downloaden.',
    about: 'Info',
    showMore: 'Meer tonen',
    showLess: 'Minder tonen',
    popular: 'Populair',
    related: 'Ook populair bij fans',
    downloadAlbum: 'Album downloaden',
    typeCompilation: 'Compilatie',
    released: 'Vrijgelaten',
    label: 'Label',
    genres: 'Genres',
    credits: 'Kredieten',
  },
  link: {
    resolving: 'De link lezen...',
    failed: 'Kon deze verwijzing niet openen',
    untitled: 'Naamloos',
    empty: 'Niets om hier te downloaden',
    kind: {
      track: 'Nummer',
      album: 'Album',
      playlist: 'Afspeellijst',
      artist: 'Artiest',
    },
    releases: {
      one: '{count} release',
      other: '{count} releases',
    },
    downloadAll: {
      one: 'Downloaden',
      other: 'Alle {count} downloaden',
    },
    downloadNew: {
      one: '{count} nieuw downloaden',
      other: '{count} nieuw downloaden',
    },
    redownloadAll: 'Alles opnieuw downloaden',
    downloadAsAlbum: 'Downloaden als album',
    downloadAsAlbumHint:
      'Sla elk nummer op als één album dat naar de afspeellijst is vernoemd, bijgeschreven aan diverse artiesten, in een enkele map.',
    downloadSelected: 'Geselecteerd downloaden',
    allInLibrary: 'Alles in je bibliotheek',
    allHandled: 'Al in je bibliotheek of wachtrij',
    addPlaylist: 'Aan mijn afspeellijsten toevoegen',
    noAvailableTracks:
      'Er zijn nog geen gedownloade nummers beschikbaar om toe te voegen.',
    saveAvailableHint:
      '{count} van {total} tracks zijn beschikbaar. Audiobestanden worden hergebruikt; ontbrekende tracks zullen niet worden gedownload.',
    watchPlaylist: 'Kijk naar nieuwe nummers',
    watchArtist: 'Kijk naar nieuwe releases',
    openSpotify: 'Openen op Spotify',
    openYoutube: 'Openen op YouTube Music',
    openDeezer: 'Openen op Deezer',
    openSoundcloud: 'Openen op SoundCloud',
    filterAll: 'Alles',
    filterNew: 'Nieuw',
    filterLibrary: 'In de bibliotheek',
    filterQueue: 'In de wachtrij',
    topSongs: 'Topnummers',
    topSongsOf: 'Topnummers van {artist}',
    topSongsEmpty: 'Geen topnummers gevonden voor deze artiest',
    createPlaylist: 'Afspeellijst aanmaken',
    createPlaylistHint:
      'Sla de nummers op als een afspeellijst in deze volgorde, met de foto van de artiest als cover wanneer de afspeellijst cover kunst is op.',
    selectAll: 'Alles selecteren',
    playCountSpotify: 'Speelt op Spotify',
    playCountYoutubeMusic: 'Afspelen op YouTube Music (bij benadering)',
  },
  stillMissing: {
    hint:
      'Elk nummer dat is mislukt en sindsdien niet is gedownload, van je horloges en de wachtrij. Het is opgeslagen, dus het blijft na een herladen of een herstart. Een nummer verlaat deze lijst zodra een bron het downloadt. Na een update (een yt-dlp fix, een nieuwe bron), probeer ze opnieuw.',
    tryAll: 'Alles opnieuw proberen ({count})',
    tryOne: 'Opnieuw proberen',
    retrying: 'Opnieuw proberen',
    fromQueue: 'Vanuit de wachtrij',
    attempts: {
      one: 'De {count}-tijd is mislukt',
      other: '{count}-tijden mislukt',
    },
    since: 'eerste {when}',
    last: 'laatste {when}',
    emptyTitle: 'Er ontbreekt niets.',
    emptyBody: 'Elk nummer dat is mislukt is sindsdien gedownload.',
    started: {
      one: 'Gestarte {count} opnieuw proberen',
      other: 'Gestarte {count} retrieves',
    },
    checkFailed: {
      one: 'Kon {count} horloge niet controleren',
      other: 'Kon {count}-horloges niet controleren',
    },
  },
  slskdMisses: {
    title: 'Waarom slskd niet werd gebruikt',
    hint:
      'Nummers een andere bron gedownload, of niets gevonden, nadat slskd had niets. Klik op een reden voor voorbeelden en wat te veranderen.',
    reset: 'Herstellen',
    resetTitle: 'De tel opnieuw beginnen?',
    resetBody:
      'Vergeet alle redenen die tot nu toe zijn geregistreerd, dus de volgende downloads laten zien of een instelling gewijzigd is. Nummers en bestanden worden niet aangeraakt.',
    empty:
      'Nog niets: sinds de laatste reset serveerde slskd elke gewenste download.',
    since: '{count} liederen, sinds {when}',
    usedInstead: 'Gebruikt in plaats daarvan:',
    nothingFound: 'niets gevonden',
    reason: {
      not_configured: 'slskd niet ingesteld',
      unreachable: 'Kon slskd niet bereiken',
      offline: 'slskd was van het Soulseek netwerk',
      search_failed: 'Zoeken is niet begonnen',
      search_timeout: 'Zoekopdracht had geen tijd meer',
      no_results: 'Niemand deelde het.',
      no_match: 'Geen bestand dat overeenkomt met het nummer',
      low_confidence: 'Match onder de minimum score',
      quality_filtered: 'Geblokkeerd door kwaliteitsregels',
      timeout: 'Download had geen tijd meer',
      transfer_failed: 'Overdrachten mislukt',
      tag_mismatch: 'Verkeerde nummer in het bestand',
      unknown: 'Onbekend',
    },
    fix: {
      not_configured:
        'Vul de server-URL en API-sleutel in Instellingen → Audiobronnen.',
      unreachable:
        'slskd was uitgeschakeld of onbereikbaar op dat moment. Controleer of het draait en de server-URL klopt.',
      offline:
        'slskd was actief maar niet ingelogd op het Soulseek netwerk (de Soulseek server was uitgeschakeld, of slskd werd losgekoppeld). slskd herconnecteert zichzelf; downloads pauzeren na een run van deze (Settings → Audio bronnen).',
      search_failed:
        'slskd weigerde de zoektocht, vaak terwijl het nog steeds verbinding met het Soulseek netwerk.',
      search_timeout:
        'Zoekopdrachten duurden langer dan de timeout. Verhoog de totale timeout in Instellingen → Audiobronnen.',
      no_results:
        'Geen enkele gebruiker had het nummer met een gratis upload slot. Zeldzame nummers zijn vaak niet op Soulseek; een andere poging later kan ze vinden.',
      no_match:
        'Bestanden kwamen terug, maar geen kwam overeen met de titel, artiest en lengte dicht genoeg.',
      low_confidence:
        'Een close file verscheen, maar scoorde onder de matchdrempel die beschermt tegen verkeerde nummers (remixes, live versies).',
      quality_filtered:
        'Bijpassende bestanden werden gevonden, maar geen enkele heeft het formaat en de bitrate regels. Het toestaan van meer formaten, een lagere minimum bitrate, of bestanden zonder vermelde bitrate laat ze door.',
      timeout:
        'Een bestand werd gekozen maar kwam niet op tijd. Verhoog de totale of wachtrij timeout.',
      transfer_failed:
        'Elk gekozen bestand is geweigerd of nooit volledig aangekomen (peers gaan offline, lange wachtrijen). Het verhogen van de kandidaat probeert meer bestanden.',
      tag_mismatch:
        'De tags van het gedownloade bestand noemden een ander nummer, dus het werd opzij gezet en bewaard in slskd\'s map.',
      unknown: 'Geopnamed zonder reden.',
    },
  },
  queue: {
    globalPause: 'Downloads en automatische controles pauzeren',
    globalResume: 'Downloads en automatische controles hervatten',
    globalTitle: 'Serveractiviteit',
    globalHint:
      'Nieuwe downloads en controles wachten. Actief werk eindigt; de wachtrij wordt bewaard.',
    globalPaused: 'Downloads en automatische controles zijn gepauzeerd.',
    globalDraining: 'Actief werk afronden...',
    globalRetry: 'Status opnieuw proberen',
    globalFailed: 'Kan de wijziging niet bevestigen.',
    globalAdmin: 'Alleen een beheerder kan dit aanpassen.',
    globalExpired: 'Sessie verlopen. Meld je opnieuw aan.',
    title: 'Wachtrij',
    tabActive: 'Bezig',
    tabQueued: 'Wachten',
    tabDone: 'Klaar',
    tabFailed: 'Mislukt',
    tabMissing: 'Nog ontbrekend',
    tabAll: 'Alles',
    countActive: {
      one: '{count} downloaden',
      other: '{count} downloaden',
    },
    countQueued: {
      one: '{count} wacht.',
      other: '{count} wacht.',
    },
    countFailed: {
      one: '{count} is mislukt',
      other: '{count} is mislukt',
    },
    retryFailed: 'Mislukte downloads opnieuw proberen ({count})',
    clearDone: 'Voltooide downloads wissen ({count})',
    clearAll: 'Wis de wachtrij',
    pause: 'Downloads pauzeren',
    resume: 'Downloads hervatten',
    pauseFailed: 'De wachtrij kon niet worden aangepast.',
    pausingTitle: 'Downloads pauzeren...',
    pausingBody: {
      one:
        'Wachten tot {count} klaar is. Er zullen geen nieuwe downloads gestart worden.',
      other:
        'Wachten tot {count} downloads voltooid zijn. Er zullen geen nieuwe downloads gestart worden.',
    },
    pausedTitle: 'Gepauzeerde downloads',
    pausedBody:
      'Er starten pas weer nieuwe downloads als je de wachtrij hervat.',
    pausedKept:
      'Wachtende nummers blijven in de wachtrij, zelfs als Crately herstart of wordt bijgewerkt.',
    emptyTitle: 'Niets in de wachtrij',
    emptyBody: 'Zoek muziek of plak een link om te downloaden.',
    emptyAction: 'Muziek zoeken',
    emptyTab: {
      active: 'Er wordt nu niets gedownload.',
      queued: 'Er wacht niets.',
      done: 'Er is nog niets af.',
      failed: 'Geen mislukte downloads',
      all: 'Niets in de wachtrij',
    },
    waitingHint: {
      one: '{count} nummer wacht tot er ruimte is in de wachtrij.',
      other: '{count} nummers wachten tot er ruimte is in de wachtrij.',
    },
    showMore: '{count} meer tonen',
    statusQueued: 'Wachten',
    statusPaused: 'Gepauzeerd',
    statusDone: 'Gedownload',
    retry: 'Opnieuw proberen',
    remove: 'Uit wachtrij verwijderen',
    failedGeneric: 'De download is mislukt.',
    bySourceSwitch: 'Elke bron tonen',
    bySourceSwitchHint:
      'Wat elke audiobron zei voor deze nummers, in de volgorde dat ze werden uitgeprobeerd.',
    bySourceTitle: 'Fouten per bron',
    bySourceHint:
      'Elk nummer telt één keer voor elke bron die het probeerde. Een bron die faalt voor bijna elke song wijst naar die bron, niet naar de nummers.',
    bySourceSongs: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    sourcesTried: 'Bronnen geprobeerd',
    sourceNothing: 'Niets gevonden.',
    sourceNothingBecause: 'Niets bruikbaars gevonden',
    sourceSkipped: 'Een bestand gevonden in een formaat om te vermijden',
    sourceFailed: 'Downloaden is mislukt',
    sourceRejected: 'Gedownload, maar het kwam niet overeen met de release',
    sourceNotRecorded: 'Niet geregistreerd',
    sourceNotRecordedHint:
      'Fout voordat deze versie per broncode details bewaarde, of voordat een bron geprobeerd werd.',
    overridePlaceholder: 'Plak een YouTube- of SoundCloud-link als audiobron',
    useLink: 'Gebruik deze link',
    invalidAudioLink:
      'Dat lijkt niet op een YouTube video of SoundCloud track link.',
    playlistDownloads: 'Afspeellijstdownloads',
    sources: 'Gedownload van',
    fromWatch: 'Van {name}',
    fromWatchTitle:
      'De monitor downloadt dit voor {name}. Open de gevolgde bron.',
    watches: 'Downloads van gevolgde bronnen',
    watchesHint:
      'Bekijk welke gevolgde bronnen downloads aan deze wachtrij toevoegen. Open een bron om die te pauzeren of te ontvolgen.',
    watchWaiting: '{count} nog te gaan',
    openWatchOriginal: 'Open het origineel',
    noSourcesYet: 'Afgewerkte downloads tonen hun bron hier.',
    importTitle: 'Een bibliotheek importeren',
    importHint:
      'Een CSV-export van Soundiiz, TuneMyMusic, Exportify en soortgelijke.',
    importButton: 'CSV-bestand kiezen',
    importFailed: 'Kon dat CSV-bestand niet importeren.',
  },
  library: {
    title: 'Bibliotheek',
    tracks: 'Nummers',
    albums: 'Albums',
    artists: 'Artiesten',
    playlists: 'Afspeellijsten',
    allTracks: 'Alle nummers',
    filterPlaceholder: 'Filteren',
    allFormats: 'Alle formaten',
    sortBy: 'Sorteren op',
    sortRecent: 'Laatst toegevoegd',
    sortName: 'Naam',
    sortArtist: 'Artiest',
    sortYear: 'Jaar',
    sortTrackCount: 'Aantal nummers',
    trackSort: {
      order: 'Afspeellijstvolgorde',
      addedNew: 'Recentelijk toegevoegd',
      addedOld: 'Oudste toegevoegd',
      titleAsc: 'Titel (A2Z)',
      titleDesc: 'Titel (Z +372A)',
      artistAsc: 'Artiest (A2Z)',
      artistDesc: 'Artiest (Z2A)',
      albumAsc: 'Album (A_Z)',
      albumDesc: 'Album (Z +372A)',
      releaseNewest: 'Nieuwste release eerst',
      releaseOldest: 'Oudste release eerst',
      longest: 'De langste eerst',
      shortest: 'Eerst de kortste',
    },
    viewGrid: 'Raster',
    viewList: 'Lijst',
    emptyTitle: 'Je bibliotheek is leeg',
    emptyBody:
      'Gedownloade muziek verschijnt hier, per album, artiest en afspeellijst.',
    emptyAction: 'Muziek zoeken',
    noMatches: 'Geen resultaten',
    noMatchesHint: 'Probeer een ander filter.',
    clearFilters: 'Filters wissen',
    loadFailed: 'Bibliotheek kon niet worden geladen',
    loadFailedHint: 'Controleer of Crately draait en probeer het opnieuw.',
    maybeDeleted: 'Dit item is mogelijk verwijderd of hernoemd.',
    backToLibrary: 'Terug naar bibliotheek',
    selectAll: 'Alles selecteren',
    selectAllCount: 'Alle {count} selecteren',
    selectTrack: '{title} selecteren',
    select: 'Selecteren',
    deselect: 'Selectie opheffen',
    selectedCount: {
      one: '{count} geselecteerd',
      other: '{count} geselecteerd',
    },
    clearSelection: 'Selectie wissen',
    downloadZip: 'Downloaden als ZIP',
    saveToDevice: 'Opslaan op dit apparaat',
    upgrade: 'Bibliotheek verbeteren',
    storage: 'Opslag en gebruik',
  },
  likes: {
    like: 'Toevoegen aan Liked songs',
    unlike: 'Verwijderen uit Liked songs',
    playlist: 'Geliefde liedjes',
    created: 'Toegevoegd aan Liked songs is je afspeellijst klaar.',
    open: 'Open',
    removeAllTitle: 'Alle likes verwijderen?',
    removeAllBody:
      'Je liedjes blijven in de bibliotheek, alleen de harten en deze afspeellijst worden verwijderd.',
    removeAll: 'Alle likes verwijderen',
    cleared: 'Alle likes verwijderd',
    failed: 'Kon zoiets niet bijwerken',
  },
  upgrade: {
    chooseRecording: 'Kies een Deezer-opname',
    chooseRecordingHint:
      'Bekijk een exacte opname wanneer oude albumtags niet overeenkomen. De artiest en volledige titel moeten nog steeds overeenkomen.',
    recordingLink: 'Link naar het nummer op Deezer',
    previewRecording: 'Fragment',
    recordingReviewHint:
      'Bekijk het album en de duur. Dit bereidt een single-track scan voor; vervanging begint pas nadat je de scan hebt bevestigd.',
    analyzeRecording: 'Analyseer deze keuze',
    recordingPreviewFailed: 'Kan deze Deezer-track niet weergeven.',
    replacementRescan: 'Opties gewijzigd: opnieuw scannen voordat u begint.',
    deemixTitle: 'Opnamen vervangen door Deemix',
    replaceAudio: 'Gecontroleerde Deemix-opnames gebruiken',
    replaceAudioHint:
      'Match de exacte artiest, titel en album. Houd muziek in de Deemix map. Ambigu lucifers laten originelen ongerept. Deze scan vervangt audio in plaats van opnieuw te taggen.',
    deleteOriginals: 'Oude Crately-audio verwijderen na import',
    deleteOriginalsHint:
      'Alleen verwijderen van elke geverifieerde originele na afspeellijsten, likes en afspeelverwijzingen worden bijgewerkt. Externe bestanden en zijspannen worden nooit verwijderd.',
    replacementProgress:
      'In afwachting van publicatie of opruiming: {pending}. Oude exemplaren verwijderd: {removed}. Originelen bewaard: {kept}.',
    audio: 'Deemix opnames',
    audioHint:
      'Controleer de duur van de catalogus en gedecodeerde audio voor het bijwerken van afspeellijsten en het verwijderen van een oude kopie.',
    title: 'Bibliotheek verbeteren',
    subtitle:
      'Verbeter muziek die je al hebt gedownload, in plaats van het opnieuw te downloaden.',
    intro:
      'Crately kijkt naar elke track in je bibliotheek en repareert degene die een oudere versie achtergelaten hebben, kleine covers, ontbrekende teksten, onvolledige tags.',
    audioNote:
      'Audiobestanden worden nooit vervangen: deze updates artwork, teksten en tags alleen. Een track gedownload van de verkeerde bron blijft zoals het is . Verwijder het en download het opnieuw.',
    safeNote:
      'Elke track wordt herschreven als een kopie die moet uitchecken voordat het vervangt het origineel, zodat er niets verloren gaat als een upgrade mislukt.',
    scan: 'Scanbibliotheek',
    rescan: 'Opnieuw scannen',
    scanning: 'Kijken door je bibliotheek',
    scanProgress: '{done} van {total} tracks gecontroleerd',
    scanResult: 'Scanresultaat',
    libraryCount: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    librarySize: 'Bibliotheekgrootte',
    nothingTitle: 'Niets om te upgraden',
    nothingBody:
      'Elke track heeft artwork op je doelgrootte, teksten en complete tags.',
    nothingCheckedBody: {
      one:
        '{count} spoor werd onlangs bekeken en overgeslagen. Scan opnieuw zonder dat geheugen te gaan door alles.',
      other:
        '{count} tracks werden onlangs bekeken en overgeslagen. Scan opnieuw zonder dat geheugen om alles door te nemen.',
    },
    notScannedTitle: 'Scan eerst je bibliotheek',
    notScannedBody:
      'Niets wordt veranderd door een scan te kiezen wat je daarna te repareren.',
    pick: 'Wat moet worden gerepareerd?',
    artwork: 'Upgrade artwork',
    artworkHint:
      'Vervang covers onder je doelgrootte met de grootste Spotify, Apple Music of YouTube Music heeft.',
    lyrics: 'Ontbrekende tekst toevoegen',
    lyricsHint:
      'Zoek nummers op zonder tekst via je provider lijst, en sluit in wat er gevonden wordt.',
    metadata: 'Tags verversen',
    metadataHint:
      'Vul album, album artiest, release datum en nummer in van Spotify. Alleen voor tracks kent Crately nog de Spotify track.',
    tracksAffected: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    options: 'Opties',
    artworkMin: 'Upgrade artwork hieronder',
    artworkMinHint:
      'Een cover van deze grootte of groter is alleen gelaten. Spotify publiceert tot 640px; Apple Music heeft vaak 1200px en meer.',
    artworkSource: 'Kunstwerkbron',
    highest: 'Hoogste resolutie beschikbaar',
    preferSpotify: 'Spotify prefereren',
    preferItunes: 'Apple Music prefereren',
    preferYoutube: 'YouTube Music prefereren',
    recheck: 'Controleer geen track meer voor',
    recheckHint:
      'Een track die net werd bekeken wordt overgeslagen op de volgende scan. Een nieuwere Crately controleert altijd alles opnieuw.',
    recheckDays: {
      one: '{count}-dag',
      other: '{count} dagen',
    },
    recheckNever: 'Controleer altijd elke track',
    start: 'Opwaardering starten',
    startCount: {
      one: '{count} track upgraden',
      other: '{count}-tracks upgraden',
    },
    pickSomething: 'Kies tenminste één ding om te repareren.',
    pause: 'Pauzeren',
    resume: 'Hervatten',
    cancel: 'Stoppen',
    working: 'Je bibliotheek upgraden',
    ofTracks: '{done} van {total} tracks',
    ofBytes: '{done} van {total}',
    longJob:
      'Een grote bibliotheek duurt een tijdje. U kunt deze pagina verlaten, en een herstart kiest de wachtrij terug.',
    lyricsQuickTitle: 'Ontbrekende tekst',
    lyricsQuickHint:
      'Scan de bibliotheek op nummers zonder tekst en zoek ze meteen op, zonder er iets tussenin te kiezen. Andere upgrades blijven over voor een andere run.',
    lyricsQuickButton: 'Scan en vind teksten',
    isrc: 'ISRC\'s toevoegen',
    isrcHint:
      'Voegt de opnames ISRC aan bestanden die geen hebben, alleen wanneer Deezer bevestigt het zonder twijfel.',
    isrcQuickTitle: 'ISRC\'s voor oudere nummers',
    isrcQuickHint:
      'Nummers gedownload voordat Crately schreef ISRC\'s hebben geen. Een ISRC is de opname eigen code: het laat Crately spot dupliceert en de muziek prullenbak herkent een bestand. Alleen codes Deezer bevestigt zonder twijfel worden toegevoegd (dezelfde artiest en titel, lengte binnen 3 seconden); elk ander bestand wordt achtergelaten precies zoals het is. Kijk ze eerst om de lijst te zien.',
    isrcLookupButton: 'Zoek ISRC\'s op (schrijft niets)',
    isrcAddButton: 'ISRC\'s toevoegen',
    acoustid: 'ISRC\'s toevoegen op geluid',
    acoustidHint:
      'Identificeert bestanden zonder ISRC door hun geluid (AcoustID) en voegt de ISRC alleen toe als de match zeker is.',
    acoustidQuickTitle: 'Nummers op geluid identificeren',
    acoustidQuickHint:
      'Voor bestanden kan Deezer plaats: elk is vingerafdruk en opgekeken op AcoustID. Een ISRC wordt alleen toegevoegd wanneer AcoustID er zeker van is dat het bestand is de tags naam en MusicBrainz weet precies één ISRC voor het. Bestanden het plaatst als een ander nummer, of helemaal niet, worden achtergelaten precies zoals ze zijn, en geen MusicBrainz ID\'s zijn geschreven. Kijk ze eerst om de lijst te zien.',
    acoustidLookupButton: 'Opzoeken door geluid (schrijft niets)',
    acoustidAddButton: 'ISRC\'s toevoegen op geluid',
    acoustidOff: 'AcoustID is uitgeschakeld.',
    acoustidNoKey: 'Sla eerst je AcoustID API-sleutel op.',
    acoustidNoTool:
      'De server kan geen vingerafdrukken maken: installeer fpcalc (Chromaprint).',
    acoustidOpenSettings: 'Instellingen openen',
    replaygain: 'ReplayGain-tags toevoegen',
    replaygainHint:
      'Meet de luidheid van bestanden zonder een track gain en schrijft het als ReplayGain tags, voor Navidrome en andere spelers.',
    replaygainQuickTitle: 'ReplayGain voor oudere nummers',
    replaygainQuickHint:
      'Navidrome en vele andere spelers niveau nummers van ReplayGain tags in het bestand. Dit meet elk nummer dat geen heeft met FFmpeg en schrijft zijn track gain en piek (R128_TRACK_GAIN in Opus bestanden). Alleen die tags veranderen, door dezelfde gecontroleerde kopie als elke upgrade. Meten leest elk bestand, dus een grote bibliotheek duurt een tijdje; een nummer dat de ingebouwde speler heeft al gemeten is niet opnieuw gemeten.',
    replaygainAddButton: 'ReplayGain-tags toevoegen',
    lyricsPlainOnly:
      'Alleen niet-gesynchroniseerde teksten: {count} Verwisseld voor gesynchroniseerde teksten wanneer gevonden',
    lyricsOutcome:
      'Teksten toegevoegd: {added} · Niet gevonden: {notFound} · mislukt: {failed}',
    completed: 'Opgewaardeerd',
    skipped: 'Niets te doen.',
    failed: 'Mislukt',
    queued: 'Wachten',
    running: 'Werken',
    done: 'Upgrade voltooid',
    doneBody: '{completed} opgewaardeerd, {skipped} al prima, {failed} faalde.',
    cancelled: 'Upgrade gestopt',
    paused: 'Opwaardering gepauzeerd',
    tracksTitle: 'Nummers',
    stageMatching: 'Matching',
    stageArtwork: 'Op zoek naar kunstwerk',
    stageLyrics: 'Op zoek naar teksten',
    stageWriting: 'Het bestand schrijven',
    stageFingerprint: 'Vingerafdrukken',
    stageMeasuring: 'Luidheid meten',
    loadFailed: 'Kon de bibliotheek-upgrade niet laden',
  },
  stats: {
    title: 'Statistieken',
    subtitle: 'Waar je naar luistert en wat je downloadt.',
    allTime: 'Altijd',
    loading: 'Je statistieken laden',
    loadFailed: 'Kon je statistieken niet laden.',
    startsNowTitle: 'Je luisterstatistieken beginnen nu.',
    startsNowBody:
      'Crately heeft niet gehouden welke nummers je eerder hebt gespeeld, dus spelen tellen vanaf nu mee: een nummer telt eenmaal de helft ervan (of vier minuten) heeft gespeeld. Je downloads worden vanaf het begin geteld.',
    tilePlays: 'Afspeelt',
    tileTime: 'Luistertijd',
    tileSongs: 'Nummers',
    tileArtists: 'Artiesten',
    tileDownloads: 'Gedownload',
    downloadsTileHint: 'Nummers nog steeds in de bibliotheek',
    tileDisk: 'Schijfruimte',
    diskTileHint: 'Genomen door je downloads',
    activityTitle: 'Na verloop van tijd',
    playsRow: 'Afgespeeld',
    downloadsRow: 'Nummers gedownload',
    perDay: 'Per dag',
    perWeek: 'Per week',
    perMonth: 'Per maand',
    topArtists: 'Topartiesten',
    topTracks: 'Topnummers',
    topAlbums: 'Topalbums',
    noPlays: 'Niets gespeeld in deze periode.',
    genresTitle: 'Genres',
    genresHint: 'Jouw toneelstukken op het genrelabel van elk nummer.',
    noGenres: 'Geen van de nummers heeft een genre-tag.',
    otherGenres: {
      one: '{count} meer genre',
      other: '{count} meer genres',
    },
    noGenre: {
      one: '{count} speelt zonder genre',
      other: '{count} speelt zonder genre',
    },
    downloadsTitle: 'Je downloads',
    downloadsHint:
      'Nummers die je downloadde in deze periode die nog steeds in de bibliotheek zijn, door kunstenaar.',
    noDownloads: 'Niets gedownload in deze periode.',
    plays: {
      one: '{count} afspelen',
      other: '{count} speelt',
    },
    songs: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    trackedSince: 'De toneelstukken zijn geteld sinds {date}.',
    clear: 'Duidelijke statistieken',
    clearTitle: 'Je statistieken wissen?',
    clearBody:
      'De nummers die je speelde zijn vergeten en je luisterstatistieken beginnen opnieuw vanaf nul. Je downloads en Discover\'s luistergeschiedenis blijven zoals ze zijn.',
    cleared: 'Statistieken goedgekeurd',
    clearFailed: 'Ik kon je statistieken niet wissen.',
  },
  usage: {
    title: 'Opslag en gebruik',
    subtitle:
      'Hoe groot de bibliotheek is, hoe snel hij groeit en waar hij vandaan komt.',
    adminOnly: 'Alleen beheerders kunnen dit zien',
    adminOnlyHint: 'Vraag een beheerder van deze server naar de opslagcijfers.',
    loadFailed: 'Kon de opslagcijfers niet laden.',
    tileLibrary: 'Bibliotheek',
    tileAdded: {
      one: 'Toegevoegd op de laatste dag',
      other: 'Toegevoegd in {count} dagen',
    },
    tileGrowth: 'Nettowijziging',
    tileFree: 'Vrije ruimte',
    tileDownloads: 'Gedownload',
    tileCleanup: 'Kan worden bevrijd',
    songs: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    files: {
      one: '{count}-bestand',
      other: '{count}-bestanden',
    },
    perWeekRate: '{size} per week',
    ofTotal: 'van {total}',
    daysLeft: {
      one: 'van {total} · vol in over {count} dag op het gebruikelijke tempo',
      other:
        'van {total} · vol in ongeveer {count} dagen op het gebruikelijke tempo',
    },
    forecast: {
      title: 'Wanneer de schijf vol is',
      hint:
        'Werkte uit de laatste {weeks} weken van groei, welke periode hierboven wordt gekozen.',
      fullIn: 'Volledig in over {span}',
      beyond: 'Niet meer dan tien jaar vol',
      notGrowing: 'De schijf vult zich niet.',
      notGrowingHint:
        'De bibliotheek is niet gegroeid in zijn gebruikelijke tempo de laatste tijd, dus er is geen datum om te geven.',
      backlogTooBig: 'Wat er nog te downloaden zal passen',
      backlogTooBigHint:
        'Over {size} is nog steeds te downloaden, en de schijf heeft {free} gratis.',
      around: 'Rond {date}, met {free} nu vrij.',
      range:
        'Tussen {soonest} als de laatste twee weken het tempo houdt en {latest} in het langzamere tempo.',
      tenYears: 'langer dan tien jaar',
      rough: {
        one:
          'Alleen {count} dag van de geschiedenis tot nu toe, dus dit is een ruwe gok.',
        other:
          'Alleen {count} dagen van geschiedenis tot nu toe, dus dit is een ruwe gok.',
      },
      span: {
        day: {
          one: '{count}-dag',
          other: '{count} dagen',
        },
        week: {
          one: '{count} week',
          other: '{count} weken',
        },
        month: {
          one: '{count} maand',
          other: '{count} maanden',
        },
        year: {
          one: '{count} jaar',
          other: '{count} jaren',
        },
      },
      usualPace: 'Gebruikelijk tempo',
      recentPace: {
        one: 'Laatste dag',
        other: 'Laatste {count} dagen',
      },
      stillTitle: 'Nog te downloaden',
      stillHint:
        '{songs} liedjes, over {size} in {each} een lied, worden uit de vrije ruimte eerst genomen.',
      queue: 'Wachten in de wachtrij',
      leftOutTitle: 'Buiten het gebruikelijke tempo gelaten',
      leftOutHint:
        'Eenmalige uitbarstingen waardoor de schijf lijkt alsof het veel sneller dan het zal vullen.',
      firstCheck: '{name}: eerste download',
      busyWeek: 'Drukke week, {from} {to}',
      driversTitle: 'Wat het laat groeien.',
      driversHint:
        'Wat elk horloge toegevoegd na zijn eerste download, een week gemiddeld over de laatste {weeks} weken.',
      moreWatches: {
        one: '{count} meer horloge',
        other: '{count} meer horloges',
      },
      otherGrowth:
        'Al het andere (downloadt met de hand, minus verwijderingen)',
    },
    downloadsShort: '{skipped} overgeslagen · {failed} mislukt',
    growthTitle: 'Bibliotheekgrootte',
    growthHint:
      'De bibliotheek aan het eind van elke dag, zonder slskd werkkopieën.',
    estimated: 'Geschat vanaf bestandsdata',
    estimatedNote:
      'Voor {date} wordt de grootte geschat op de datums van de nummers die nog in de bibliotheek staan, zodat de nummers worden weggelaten.',
    allEstimatedNote:
      'Crately noteert vanaf nu elk uur de grootte van de bibliotheek. Eerdere dagen worden geschat vanaf de data van de liederen nog steeds in de bibliotheek.',
    addedPerDay: 'Toegevoegd per dag',
    addedPerWeek: 'Toegevoegd per week',
    sourcesTitle: 'Op bron',
    sourcesHint: {
      one:
        'Waar de audio vandaan kwam, en wat elke bron toegevoegd in de laatste dag.',
      other:
        'Waar de audio vandaan kwam, en wat elke bron toegevoegd in de laatste {count} dagen.',
    },
    addedInPeriod: {
      one: '+{size} · {count} lied in de periode',
      other: '+{size} · {count} liederen in de periode',
    },
    emptyLibrary: 'De bibliotheek is leeg.',
    whereTitle: 'Waar het wordt opgeslagen',
    byLocation: 'Map',
    byFormat: 'Formaat',
    location: {
      downloads: 'Downloadmap',
      slskd: 'slskd-map',
      folders: 'Extra muziekmappen',
    },
    unknown: 'Onbekend',
    downloadsTitle: 'Downloads',
    downloadsHint: {
      one:
        'Hoe downloads uit de wachtrij en de Playlist Monitor eindigde in de laatste dag. Elke poging telt.',
      other:
        'Hoe downloads uit de wachtrij en de Playlist Monitor eindigde in de laatste {count} dagen. Elke poging telt.',
    },
    outcome: {
      completed: 'Voltooid',
      skipped: 'Overgeslagen',
      failed: 'Mislukt',
    },
    perDay: 'Per dag',
    perWeek: 'Per week',
    downloadedBySource: 'Gedownload door bron · {size}',
    noDownloads: 'Er is in deze periode niets gedownload.',
    logEmptyNote:
      'Er is nog geen download geteld: Crately telt ze vanaf deze versie.',
    logSinceNote: 'Downloads worden geteld sinds {date}.',
    cleanupTitle: 'Kan opgeruimd worden',
    cleanupHint:
      'Opslag Crately kan vertellen is overbodig of over. Niets wordt verwijderd van hier.',
    duplicatesTitle: 'Nummers dupliceren',
    duplicatesHint:
      '{exact} opgeslagen twee keer als hetzelfde bestand, {likely} waarschijnlijk hetzelfde nummer van een andere bron. De grootte is wat houden alleen de grootste kopie vrij zou zijn.',
    duplicateKind: {
      exact: 'Zelfde bestand',
      likely: 'Waarschijnlijk hetzelfde liedje',
    },
    workingTitle: 'slskd-werkkopieën',
    workingHint:
      'Soulseek transfers links in de map slskd nadat Crately ze gekopieerd in de bibliotheek.',
    workingInPlace:
      'slskd-bestanden worden achtergelaten, zodat de map slskd deel uitmaakt van de bibliotheek.',
    leftoversTitle: 'Overblijvende tijdelijke bestanden',
    leftoversHint: 'Gedeeltelijke downloads en conversies ouder dan een uur.',
    orphansTitle: 'Gewezen zijspannen',
    orphansHint: 'Tekstbestanden en album covers waarvan de nummers weg zijn.',
    foldersTitle: 'Mappen',
    foldersHint: 'Alles in de mappen waar Crately naar schrijft, per soort.',
    rescan: 'Opnieuw scannen',
    scanFailed: 'Kon de mappen niet scannen.',
    scanning: 'Mappen worden gescand...',
    scannedAt: 'Gescand {when} in {seconds} s',
    folder: {
      downloads: 'Downloadmap',
      slskd: 'slskd-map',
      lyrics: 'Tekstmap',
    },
    kind: {
      audio: 'Nummers',
      podcasts: 'Podcasts',
      lyrics: 'Songtekst',
      images: 'Afbeeldingen',
      playlists: 'Afspeellijsten',
      metadata: 'Kunstenaar foto\'s en profielen',
      temporary: 'Tijdelijke bestanden',
      other: 'Overige gevallen',
    },
  },
  album: {
    kicker: 'Album',
    notFound: 'Album niet gevonden',
    moreBy: 'Meer van {artist}',
    searchMore: 'Zoek op YouTube Music',
    delete: 'Album verwijderen',
    markCompilation: 'Markeren als Diverse artiesten',
    unmarkCompilation: 'Markering Diverse artiesten verwijderen',
    markedCompilation: 'Album gemarkeerd als Diverse Artiesten',
    unmarkedCompilation: 'Het album is niet meer Diverse artiesten',
    compilationPartial: 'Sommige nummers konden niet worden gewijzigd',
    compilationFailed: 'Kon het album niet wijzigen',
  },
  artist: {
    guest: 'Gast',
    kicker: 'Artiest',
    notFound: 'Artiest niet gevonden',
    findMore: 'Meer zoeken',
    relatedArtists: 'Ook populair bij fans',
    topSongsLink: 'Meer populaire nummers bekijken',
    linksTab: 'Links',
    linksPlatforms: 'Streaming platforms',
    linksSocial: 'Sociale netwerken',
  },
  artistArt: {
    editPhoto: 'Foto bewerken',
    editArtist: 'artiest bewerken',
    titlePhoto: 'Foto van {name}',
    titleBanner: '{name}...',
    tabBanner: 'Banner',
    tabProfile: 'Profiel',
    inUse: 'In gebruik',
    tabBio: 'Bio',
    tabSocial: 'Sociaal',
    titleBio: '{name}s bio',
    titleSocial: 'De sociale links van {name}',
    bioDescription: 'Schrijf of bewerk deze artiest biografie zelf',
    socialDescription:
      'Voeg links toe aan deze artiest... sociale profielen en website.',
    bioPlaceholder: 'Nog geen biografie Schrijf hier een',
    save: 'Opslaan',
    bioSaved: 'Opgeslagen bio',
    bioSaveFailed: 'Kon de bio niet opslaan',
    socialSaved: 'Sociale links opgeslagen',
    socialSaveFailed: 'Kon sociale links niet opslaan',
    socialTwitter: 'Twitter / X',
    socialFacebook: 'Facebook',
    socialYoutube: 'YouTube',
    socialInstagram: 'Instagram',
    socialWebsite: 'Site',
    description:
      'Gebruik afbeeldingen van de belangrijkste streaming platforms, plak een web image link, of upload er een van je apparaat.',
    searchPlaceholder: 'Internet image link of artiest naam',
    upload: 'Uploaden vanaf je apparaat',
    noResults:
      'Nog geen resultaten zoeken naar de artiest of een image-link plakken.',
    saved: 'Afbeelding opgeslagen',
    saveFailed: 'Kon die afbeelding niet opslaan',
    searchFailed: 'Kon geen afbeeldingen zoeken',
    sourceLink: 'Verband',
    removePhoto: 'Foto verwijderen',
    removeBanner: 'banner verwijderen',
    removed: 'Afbeelding verwijderd',
    removeFailed: 'Kon de afbeelding niet verwijderen',
  },
  artistBio: {
    title: 'Bio',
    fetchAppleMusic: 'Ophalen van Apple Music',
    fetchDeezer: 'Ophalen van Deezer',
    formed: 'Gevormd in {year}',
    born: 'Geboren op {date}',
    genre: 'Genre:',
    empty: 'Nog geen biografie.',
    showMore: 'Meer tonen',
    showLess: 'Minder tonen',
    loaded: 'Bio geladen - druk op opslaan om het te bewaren',
    fetchFailed: 'Kon geen bio voor deze artiest ophalen',
  },
  playlists: {
    kicker: 'Afspeellijst',
    diagnostics: {
      title: 'Speellijstdiagnostiek',
      check: 'Controleren',
      refresh: 'Vernieuwen',
      unavailable: 'Diagnose is niet beschikbaar voor deze afspeellijst.',
      items: {
        spotify_tracks: 'Spotify-sporen',
        downloaded: 'Crately gedownload',
        physical_files: 'Fysische bestanden gevonden',
        track_index: 'TrackIndex mappings',
        monitor_history: 'Monitorgeschiedenis',
        navidrome_matched: 'Navidrome komt overeen',
        navidrome_rows: 'Navidrome afspeellijstrijen',
        missing_files: 'Ontbrekende bestanden',
        orphan_files: 'Wezendossiers',
      },
    },
    notFound: 'Afspeellijst niet gevonden',
    progress: '{have} van {total} gedownload',
    missingShort: {
      one: '{count} ontbreekt',
      other: '{count} ontbreekt',
    },
    missingTitle: {
      one: '{count}-track nog niet gedownload',
      other: '{count}-tracks nog niet gedownload',
    },
    missingHint:
      'Deze staan op de afspeellijst, maar niet in je bibliotheek, omdat ze mislukt zijn, of later zijn toegevoegd.',
    heldHint: {
      one:
        '{count} van hen is al in je bibliotheek, onder een andere naam of in een andere map.',
      other:
        '{count} van hen zijn al in je bibliotheek, onder een andere naam of in een andere map.',
    },
    addFromLibrary: {
      one: '{count} uit bibliotheek toevoegen',
      other: '{count} uit bibliotheek toevoegen',
    },
    addedFromLibrary: {
      one: '{count}-nummer uit je bibliotheek toegevoegd',
      other: '{count}-liedjes uit je bibliotheek toegevoegd',
    },
    addedFromLibraryNone:
      'Geen van hen kwam nauw genoeg overeen om toe te voegen: hun lengte of versie verschilt van die van de afspeellijst.',
    showMissing: 'Tracks tonen',
    downloadMissing: {
      one: 'Download {count} ontbreekt',
      other: 'Download {count} ontbreekt',
    },
    downloading: {
      one: '{count} downloaden',
      other: '{count} downloaden',
    },
    complete: 'Voltooid',
    watch: 'Kijk naar nieuwe nummers',
    openSource: 'Originele afspeellijst openen',
    delete: 'Afspeellijst verwijderen',
    create: 'Nieuwe afspeellijst',
    createTitle: 'Een afspeellijst maken',
    createHint:
      'Geef het een naam, dan kun je liedjes uit je bibliotheek toevoegen.',
    name: 'Naam',
    namePlaceholder: 'Mijn afspeellijst',
    addSongs: 'Nummers toevoegen',
    addSongsTitle: 'Nummers toevoegen aan {name}',
    addSongsHint:
      'Nummers die je hebt gedownload, en nummers van extra mappen.',
    addTo: 'Toevoegen aan afspeellijst',
    new: 'Nieuwe speellijst...',
    removeTrack: 'Verwijderen uit afspeellijst',
    added: {
      one: 'Toegevoegd aan {name}',
      other: '{count} liedjes toegevoegd aan {name}',
    },
    alreadyIn: 'Al in {name}',
    removedTrack: 'Uit {name} verwijderd',
    reorder: 'Herschikken',
    reorderHint:
      'Sleep de nummers of gebruik de pijlen, sla dan de nieuwe volgorde op.',
    reorderSave: 'Volgorde opslaan',
    reordered: 'Opgeslagen bestelling',
    reorderStale:
      'Iemand heeft deze afspeellijst veranderd. Het werd opnieuw geladen: regel het opnieuw.',
    moveUp: 'Omhoog',
    moveDown: 'Omlaag',
    moveTop: 'Naar boven verplaatsen',
    moveBottom: 'Verplaats naar onderen',
    repeatTitle: 'Al in deze afspeellijst',
    repeatBody: {
      one: 'Dit nummer staat al in {name}. Opnieuw toevoegen?',
      other: '{count} van deze songs zijn al in {name}. Voeg ze weer toe?',
    },
    repeatConfirm: 'Toch toevoegen',
    repeatCancel: 'Niet toevoegen',
    inPlaylist: 'Reeds toegevoegd',
    hideTrack: 'Verbergen voor afspeellijst',
    hiddenTrack: 'Verborgen voor {name}',
    hiddenTitle: {
      one: '{count} verborgen nummer',
      other: '{count} verborgen nummers',
    },
    hiddenHint:
      'Nummers die je verborg voor deze afspeellijst. Ze blijven buiten wanneer ze synchroniseren met de bron, en blijven in je bibliotheek.',
    hiddenGone: 'Niet meer in je bibliotheek',
    unhide: 'Opnieuw tonen',
    unhidden: 'Terug in {name}',
    unhiddenLater:
      'Hij keert terug naar {name} als de afspeellijst downloadt wat hij mist',
    created: 'Aangemaakt door {name}',
    rename: 'Hernoemen',
    renameTitle: 'Afspeellijst hernoemen',
    renameHint:
      'Dit verandert alleen de naam van de afspeellijst, niet de nummers.',
    renamed: 'Vernoemd naar {name}.',
    nothingYet: 'Nog geen nummers',
    nothingYetHint: 'Tracks verschijnen hier als ze klaar zijn met downloaden.',
    nothingYetManualHint: 'Voeg nummers uit je bibliotheek toe.',
    uploadCover: 'Upload cover',
    removeCover: 'Afdekdeksel verwijderen',
    coverSaved: 'Afspeellijsthoes opgeslagen',
    coverRemoved: 'Afspeellijsthoes verwijderd',
    coverInvalid: 'Kies een JPEG, PNG of WebP afbeelding.',
    coverTooLarge: 'De afbeeldingen moeten 10 MiB of kleiner zijn.',
  },
  track: {
    title: 'Titel',
    artist: 'Artiest',
    album: 'Album',
    trackNumber: 'Track',
    year: 'Jaar',
    releaseDate: 'Uitgavedatum',
    length: 'Lengte',
    format: 'Formaat',
    size: 'Grootte',
    added: 'Toegevoegd',
    file: 'Bestand',
  },
  player: {
    unlockLayout: 'Spelerindeling ontgrendelen',
    lockLayout: 'Spelerindeling vergrendelen',
    resetLayout: 'Spelerindeling herstellen',
    resizeTrackSection: 'Grootte van nummerinformatie aanpassen',
    resizeTransportSection: 'Grootte van afspeelbediening aanpassen',
    nowPlaying: 'Speelt nu',
    openNowPlaying: 'Speelt nu openen',
    moreControls: 'Meer bediening',
    closePlayer: 'Speler sluiten',
    closeNowPlaying: 'Speelt nu sluiten',
    queue: 'Wachtrij',
    upNext: 'Hierna',
    hideUpNext: 'Wachtrij verbergen',
    showUpNext: 'Wachtrij tonen',
    lyrics: 'Songtekst',
    karaoke: 'Karaoke',
    karaokeWindow: 'Openen in een nieuw venster',
    karaokeWindowBlocked:
      'Je browser blokkeerde het nieuwe venster. Sta pop-ups toe voor Crately en probeer het opnieuw.',
    karaokeWaiting: 'Wachten op een nummer uit het hoofdvenster van Crately',
    fullscreen: 'Volledig scherm',
    video: 'Video',
    floatingVideo: 'Zwevend videovenster',
    floatingVideoMove: 'Zwevend venster verplaatsen',
    floatingVideoResize: 'Grootte van zwevend venster aanpassen',
    videoWindow: 'Video openen in een los venster',
    findVideo: 'Videoclip zoeken',
    findVideoProgress: 'Videoclip zoeken…',
    videoSaved: 'Videoclip opgeslagen',
    videoNotFound: 'Geen passende videoclip gevonden.',
    details: 'Details',
    playing: 'Speelt',
    play: 'Afspelen',
    pause: 'Pauzeren',
    previous: 'Vorige',
    next: 'Volgende',
    seek: 'Spoelen',
    shuffle: 'Willekeurig afspelen',
    repeatOff: 'Herhalen uit',
    repeatAll: 'Alles herhalen',
    repeatOne: 'Eén nummer herhalen',
    volume: 'Volume',
    mute: 'Dempen',
    unmute: 'Dempen opheffen',
    playingFrom: {
      album: 'Speelt van album',
      playlist: 'Speelt uit afspeellijst',
      artist: 'Speelt van artiest',
      library: 'Speelt uit je bibliotheek',
      search: 'Speelt uit zoekresultaten',
      podcast: 'Speelt uit podcast',
    },
    goToAlbum: 'Album',
    goToArtist: 'Artiest',
    clearUpcoming: 'Wissen',
    removeFromQueue: 'Uit wachtrij verwijderen',
    queueEnds: 'Na dit nummer is de wachtrij leeg.',
    noLyrics: 'Geen songtekst bij dit nummer',
    noLyricsHint:
      'Zet ‘Songteksten downloaden’ aan in Instellingen om ze bij nieuwe downloads op te slaan.',
    lyricsNotSynced: 'Deze songtekst heeft geen tijdcodes.',
    lyricsTiming: 'Timing van songtekst aanpassen',
    lyricsSooner: 'Songtekst eerder tonen',
    lyricsLater: 'Songtekst later tonen',
    lyricsOffsetValue: '{value} s',
    lyricsOffsetHint:
      'Verschuif de songtekst tot die gelijkloopt met de zang. Als je opslaat, geldt de aanpassing ook voor andere spelers.',
    lyricsOffsetSave: 'Opslaan',
    lyricsOffsetReset: 'Herstellen',
    lyricsOffsetSaved: 'Timing van songtekst opgeslagen',
    lyricsOffsetFailed: 'Timing van songtekst kon niet worden opgeslagen',
    cannotPlay: 'Dit bestand kan niet worden afgespeeld.',
    sleepTimer: 'Slaaptimer',
    sleepMinutes: {
      one: 'Over {count} minuut',
      other: 'Over {count} minuten',
    },
    sleepEndOfTrack: 'Aan het einde van dit nummer',
    sleepEndOfTrackShort: 'Einde van nummer',
    sleepOff: 'Timer uitzetten',
    minutesLeft: '{count} min',
    equalizer: 'Equalizer',
    equalizerOn: 'Aan',
    equalizerOff: 'Uit',
    experimental: 'Experimenteel',
    experimentalHint:
      'Deze functie wordt nog steeds getest en kan veranderen of misdragen in sommige browsers.',
    preset: 'Voorinstelling',
    presets: {
      flat: 'Neutraal',
      bassBoost: 'Meer bas',
      trebleBoost: 'Meer hoge tonen',
      vocal: 'Stem',
      rock: 'Rock',
      electronic: 'Elektronisch',
      acoustic: 'Akoestisch',
      custom: 'Aangepast',
    },
    preamp: 'Voorversterking',
    preampShort: 'Vorige',
    bandLabel: '{frequency} Hz',
    resetEqualizer: 'Herstellen',
    equalizerHint:
      'Sleep een band omhoog of omlaag om het geluid vorm te geven. Dubbelklik opnieuw instellen.',
    headroomHint:
      'Volume verlaagd door {amount} dB zodat versterkte banden niet vervormen.',
    clipWarning:
      'Met de voorversterker boven 0 dB kunnen luide passages vervormen.',
    equalizerUnsupported: 'Deze browser kan de equalizer niet draaien.',
    equalizerError: 'De equalizer kon niet starten.',
  },
  monitor: {
    select: 'Selecteren',
    selectDone: 'Klaar',
    selectAllShown: 'Selecteer alle getoonde',
    selectWatch: '{name} selecteren',
    selectedCount: {
      one: '{count} geselecteerd',
      other: '{count} geselecteerd',
    },
    selectRangeHint: 'Shift-klik om een bereik te selecteren',
    bulkInterval: 'Controles wijzigen naar...',
    bulkUpdated: {
      one: 'Bijgewerkt {count} horloge',
      other: 'Bijgewerkt {count} horloges',
    },
    bulkChecking: {
      one: '{count}-horloge wordt gecontroleerd...',
      other: '{count}-horloges controleren...',
    },
    bulkStopped: {
      one: 'Stopte met kijken naar {count}',
      other: 'Stopte met kijken naar {count}',
    },
    tableColumns: 'Kolommen',
    resetTableColumns: 'Kolommen resetten',
    releaseTypes: 'Downloaden',
    releaseTypesAtLeastOne: 'Bewaar ten minste één soort release',
    release: {
      album: 'Albums',
      single: 'Singles',
      ep: 'EPs',
    },
    newOnly: 'Alleen nieuwe releases',
    newOnlyHint:
      'Sla alles wat de artiest al heeft uitgebracht over; alleen wat er uitkomt nadat je begint te kijken naar downloads.',
    newOnlyTurnOn:
      'Eenmaal opgeslagen, alles al uit is overgeslagen; alleen later releases downloaden.',
    newOnlyTurnOff:
      'Eenmaal opgeslagen, de releases het overgeslagen download bij de volgende controle.',
    newOnlyBadge: 'Alleen nieuw',
    title: 'Afspeellijstmonitor',
    subtitle:
      'Nieuwe nummers van deze afspeellijsten en artiesten downloaden automatisch.',
    interval: 'Controleer elke',
    addFailed:
      'Ik kon die link niet zien, controleer het en probeer het opnieuw.',
    checkAll: 'Controleer nu alles.',
    checkNow: 'Controleer nu',
    checking: '{name} controleren...',
    filterAll: 'Alles',
    filterPlaylists: 'Afspeellijsten',
    filterArtists: 'Artiesten',
    filterWanted: 'Gezocht',
    wantedSummary: '{songs} ontbreekt in {releases}',
    wantedSongs: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    wantedReleases: {
      one: '{count} release',
      other: '{count} releases',
    },
    wantedUpcoming: '{count} aangekondigd',
    wantedUnchecked: {
      one: '{count} release nog niet aangevinkt',
      other: '{count} releases nog niet gecontroleerd',
    },
    wantedCheckAll: 'Controleer alle artiesten',
    wantedDownloadAll: 'Alle ontbrekende downloaden',
    wantedConfirmTitle: {
      one: '{count} missend nummer downloaden?',
      other: '{count} missende nummers downloaden?',
    },
    wantedConfirmUnchecked: {
      one:
        'Plus wat er ontbreekt in {count} release nog niet gecontroleerd. Controleer eerst alle artiesten voor een exacte telling.',
      other:
        'Plus wat er ontbreekt in {count} releases nog niet gecontroleerd. Controleer eerst alle artiesten op een exacte telling.',
    },
    wantedConfirmBody:
      'De ontbrekende nummers van elke artiest worden één artiest tegelijk gedownload. Je kunt ze volgen in de wachtrij.',
    wantedStop: 'Stoppen',
    wantedChecking: 'Controle van {done} van {total}: {name}',
    wantedDownloading: '{done} van {total} downloaden: {name}',
    wantedFinished: {
      one: 'Klaar: {count} artiest',
      other: 'Klaar: {count} artiesten',
    },
    wantedFailed: {
      one: '{count} is mislukt',
      other: '{count} is mislukt',
    },
    wantedSkipped: {
      one: '{count} overgeslagen',
      other: '{count} overgeslagen',
    },
    wantedStopped: 'Gestopt',
    wantedStoppingDownload: 'Stoppen na {name}...',
    wantedStoppingCheck: 'Stoppen...',
    wantedBusy: 'Een Alles controleren of Alles downloaden draait al.',
    wantedNotChecked: 'Nog niet aangevinkt: {names}',
    wantedMore: {
      one: 'en {count} meer',
      other: 'en {count} meer',
    },
    wantedUncheckedBadge: 'Nog niet gecontroleerd',
    wantedEmpty: 'Niets ontbreekt: elke artiest die je kijkt is compleet.',
    wantedSearch: 'Zoek artiesten of releases',
    wantedAllTypes: 'Alle soorten',
    filterPaused: 'Gepauzeerd',
    filterCantRead: 'Kan niet lezen',
    cantRead: 'Kan niet lezen',
    cantReadLine:
      '{reason}. De laatste {count} controles zijn mislukt, dus dit horloge krijgt geen nieuwe nummers totdat het opnieuw gelezen kan worden.',
    cantReadTitle:
      '{reason}. {count} controleert op een rij mislukt (eerste {when}); het horloge krijgt geen nieuwe nummers totdat het kan worden gelezen. Fout: {error}',
    sortAdded: 'Datum toegevoegd',
    sortName: 'Naam',
    sortChecked: 'Laatst gecontroleerd',
    sortInterval: 'Controlefrequentie',
    sortSize: 'Grootte',
    ascending: 'Oplopend',
    descending: 'Aflopend',
    colSource: 'Bron',
    colChecks: 'Controles',
    colLastChecked: 'Laatst gecontroleerd',
    colSize: 'Grootte',
    colActive: 'Actief',
    kindPlaylist: 'Afspeellijst',
    kindArtist: 'Artiest',
    never: 'Nog niet gecontroleerd',
    releases: {
      one: '{count} release',
      other: '{count} releases',
    },
    pause: 'Pauzeren',
    resume: 'Hervatten',
    stop: 'Stop met kijken.',
    watched: 'Kijken',
    personalMixTitle: 'Een Spotify mix gemaakt voor één luisteraar',
    personalMixBody:
      'Daily Mixes, Discover Weekly, Release Radar en Spotify\'s andere voor u gemaakte afspeellijsten tonen je nummers alleen aan u, aangemeld in. Crately leest Spotify zonder een account, dus het krijgt de versie Spotify toont iemand die niet is aangemeld, vaak met volledig verschillende nummers. Om je versie te houden, kopieer zijn liedjes in een eigen afspeellijst op Spotify en gebruik deze.',
    personalMixWatch: 'Kijk toch maar.',
    personalMixBadge: 'Persoonlijke mix',
    companionQueued:
      'De Spotify metgezel leest "{name}" volgende, dan wordt gecontroleerd',
    openSource: 'Origineel openen',
    everyMinutes: {
      one: 'Elke minuut',
      other: 'Elke {count} minuten',
    },
    everyHours: {
      one: 'Elk uur',
      other: 'Elke {count}-uren',
    },
    everyDays: {
      one: 'Elke dag',
      other: 'Elke {count} dagen',
    },
    everyWeeks: {
      one: 'Elke week',
      other: 'Elke {count} weken',
    },
    everyMonths: {
      one: 'Elke maand',
      other: 'Elke {count} maand',
    },
    urlLabelPlaylist: 'Speellijstkoppeling',
    urlLabelArtist: 'Artiestlink',
    urlPlaceholderPlaylist:
      'Plakken een Spotify, Deezer of YouTube Music playlist link',
    urlPlaceholderArtist: 'Plakken van een artiest koppeling, of type een naam',
    searchArtists: 'Zoeken',
    searchArtistsFor: 'Artiesten met de naam {name}',
    searchArtistsHelp:
      'Controleer de foto en open het profiel als je onzeker bent, volg dan de rechter.',
    userLinkTitle: 'Dat is een Spotify gebruikerslink, geen artiestenlink',
    userLinkBody:
      'open.spotify.com/user/... is een luisteraar account: de afspeellijsten die iemand heeft gemaakt, geen artiestenmuziek. Crately kan het niet bekijken. Een artiest verschijnt op hun artiestenpagina, open.spotify.com/artist/..., die elke artiest met muziek op Spotify heeft.',
    userLinkYours: 'Je link',
    userLinkArtist: 'Artiestlink',
    userLinkHint:
      'Zoek de artiest naam in plaats daarvan en kies ze door hun foto.',
    userLinkBack: 'Nee, ga terug.',
    userLinkSearch: 'Zoek de artiest in plaats daarvan',
    watchPlaylist: 'Afspeellijst bekijken',
    watchArtist: 'Bekijk artiest',
    explainerPlaylists:
      'Het toevoegen van een afspeellijst downloadt nu alles erop, controleert het vervolgens op schema en downloadt alles wat toegevoegd wordt.',
    explainerArtists:
      'Het toevoegen van een artiest downloadt nu hun hele discografie, controleert vervolgens op schema en downloadt elke nieuwe release.',
    explainerArtistsNewOnly:
      'Het toevoegen van een artiest downloadt nu niets; het controleert op schema en downloadt elke nieuwe release van de soorten die je hebt gekozen.',
    emptyPlaylistsTitle: 'Nog geen afspeellijsten bekeken',
    emptyPlaylistsBody:
      'Plak een playlist link hierboven om het synchroon te houden.',
    emptyArtistsTitle: 'Nog geen artiesten bekeken',
    emptyArtistsBody:
      'Plakken een artiest link hierboven om hun nieuwe releases automatisch te krijgen.',
    searchPlaceholder: 'Filteren op naam of verwijzing',
    colPlaylist: 'Afspeellijst',
    colArtist: 'Artiest',
    sortReleases: 'Aantal lozingen',
    isArtistLink: 'Dat is een artiestenlink.',
    isPlaylistLink: 'Dat is een playlist link.',
    addUnderArtists: 'Voeg het toe onder artiesten',
    addUnderPlaylists: 'Voeg het toe onder afspeellijsten',
    checkingAllPlaylists: 'Elke actieve afspeellijst wordt gecontroleerd...',
    checkingAllArtists: 'Controleer elke actieve artiest...',
    edit: 'Bewerken',
    editTitle: 'Bewerken watch',
    link: 'Verband',
    copyLink: 'Verwijzing kopiëren',
    linkCopied: 'Koppeling gekopieerd',
    undoLink: 'Verwijzingsverandering ongedaan maken',
    editLinkHintPlaylist:
      'Een andere link naar deze afspeellijst update alleen het adres. Een link naar een andere afspeellijst wijst dit horloge op het in plaats daarvan: het is gecontroleerd vanaf nul, en tracks al in je bibliotheek worden niet opnieuw gedownload.',
    editLinkHintArtist:
      'Een andere link naar dezelfde artiest update alleen het adres. Een link naar een andere artiest wijst dit horloge op hen in plaats daarvan: hun releases worden vanaf nul gecontroleerd, en tracks al in je bibliotheek worden niet opnieuw gedownload.',
    linkRequired: 'Verwijzing plakken',
    needArtistLink: 'Dit horloge volgt een artiest Plak een artiest link.',
    needPlaylistLink:
      'Dit horloge volgt een afspeellijst Plak een afspeellijst link.',
    activeOn: 'Gecheckt op schema',
    activeOff: 'Gepauzeerd',
    added: 'Toegevoegd',
    save: 'Opslaan',
    saved: 'Geactualiseerd bekijken',
    retargeted: 'Kijk nu naar {name}',
  },
  artistReleases: {
    title: 'Vrijgave',
    hint:
      'Alles YouTube Music, Deezer en MusicBrainz lijst voor deze kunstenaar, vanaf de laatste controle, en wat je bibliotheek heeft van elk. Schakel een release op om het te downloaden, zelfs wanneer zijn type niet wordt bekeken, of uit om te stoppen met het downloaden (wat er blijft).',
    empty: 'Nog geen releases opgenomen',
    emptyHint: 'Ze verschijnen na de volgende cheque van het horloge.',
    summary:
      '{complete} compleet · {partly} gedeeltelijk daar · {missing} met nog niets',
    kinds: 'Van MusicBrainz, download ook',
    kindsHint:
      'Soorten release alleen MusicBrainz vertelt uit elkaar. Mixtapes en soundtracks zijn de artiest eigen muziek; live albums, compilaties en remixen meestal herhalen het. Alleen voor deze artiest.',
    byYou: 'ingesteld door u',
    switch: '{name} downloaden',
    switchedOn: '{name} ingeschakeld',
    switchedOff: '{name} uitgeschakeld',
    noneHere: 'Niets hier.',
    check: 'Controleer wat ik heb.',
    checking: 'Lezen track lists: {done} van {total}...',
    checkDone: 'Gedaan: {count} tracklijsten gelezen, {failed} mislukt',
    checkHint:
      'Leest elke releases track lijst en vergelijkt het met je hele bibliotheek, dus albums die je had voor het horloge tellen ook. Niets wordt gedownload. Langzaam voor een grote artiest: MusicBrainz laat een verzoek een tweede.',
    tracks: 'Tracks van {name}',
    tracksNotRead:
      'Track list nog niet gelezen: druk op Controleer wat ik heb.',
    trackHave: 'In je bibliotheek',
    trackMissing: 'Ontbrekend',
    downloadMissing: 'Download ontbreekt',
    downloadMissingCount: 'Download {count} ontbreekt',
    missingTitle: 'Downloaden wat ontbreekt?',
    missingBody: {
      one:
        'Ontbrekende nummers: {tracks}, vanaf 1 release de horloge downloads. Nummers al in je bibliotheek zijn gekoppeld, niet opnieuw gedownload.',
      other:
        'Ontbrekende nummers: {tracks}, van {count} brengt de horloge downloads. Liedjes die al in je bibliotheek staan zijn gekoppeld, niet opnieuw gedownload.',
    },
    missingBodyUnread: {
      one:
        'Ontbrekende nummers: {tracks}, vanaf 1 release de horloge downloads, plus alle releases waarvan de track lijst is nog niet gelezen ({unread}). Nummers al in je bibliotheek zijn gekoppeld, niet opnieuw gedownload.',
      other:
        'Ontbrekende nummers: {tracks}, van {count} brengt de horloge downloads, plus alle releases waarvan de tracklist nog niet is gelezen ({unread}). Nummers al in je bibliotheek zijn gekoppeld, niet opnieuw gedownload.',
    },
    missingConfirm: 'Downloaden',
    missingStarted: 'Downloaden van wat ontbreekt: volg het in de wachtrij',
    busy: 'Deze kunstenaar wordt gecontroleerd: volg het in de wachtrij.',
    missingHint:
      'Download ontbrekende gaat door elke release ingeschakeld en haalt de nummers die je niet hebt; schakel een release op eerste om het op te nemen.',
    kind: {
      mixtape: 'Mixbanden',
      soundtrack: 'Geluidssporen',
      live: 'Live albums',
      compilation: 'Compilaties',
      remix: 'Remixen',
      'dj-mix': 'DJ-mixen',
      demo: 'Demonen',
    },
    section: {
      album: 'Albums',
      mixtape: 'Mixbanden',
      ep: 'EPs',
      single: 'Singles',
      other: 'Live, compilaties en remixes',
    },
    filter: {
      all: 'Alles',
      missing: 'Downloaden',
      upcoming: 'Ik kom eraan.',
      partly: 'Deels daar',
      complete: 'Voltooid',
      not_watched: 'Niet bekeken',
      off: 'Uitgeschakeld',
      not_own: 'Gast spots',
    },
    state: {
      complete: 'Compleet · {have}/{total}',
      partly: 'Deels · {have}/{total}',
      missing: 'Downloaden',
      upcoming: '{date} komt eraan.',
      upcomingNoDate: 'Binnenkort.',
      skipped: 'Weg voor het horloge.',
      not_watched: 'Niet bekeken',
      off: 'Uit',
      not_own: 'Gastplek of bootleg',
    },
  },
  watchStats: {
    colActivity: 'Activiteit',
    colStorage: 'Opslag',
    period: 'Periode',
    days: {
      one: '{count}-dag',
      other: '{count} dagen',
    },
    totalNew: {
      one: 'Nieuw op de laatste dag',
      other: 'Nieuw in {count} dagen',
    },
    totalSongs: 'Nummers van horloges',
    totalSize: 'Op schijf',
    totalShared: 'In meer dan één horloge',
    statsFailed: 'Kon de statistieken niet laden.',
    rateWeekShort: '{rate}/week',
    sharedShort: '+{count} gedeeld',
    activityTooltip:
      '{added} nieuw in de laatste {count} dagen · {rate} een week · {trend}',
    storageTooltip:
      '{unique} alleen in dit horloge · {shared} gedeeld met andere horloges',
    sortActivity: 'Recente activiteit',
    sortRate: 'Gemiddeld percentage',
    sortGrowth: 'Opslaggroei',
    sortStorage: 'Alleen opslag erin',
    sortContributed: 'Nummers gedownload',
    details: 'Activiteiten en liederen',
    openInLibrary: 'Openen in bibliotheek',
    notFound: 'Watch niet gevonden',
    notFoundHint:
      'Het kan zijn verwijderd, of behoren tot een andere rekening.',
    since: 'Bekeken sinds {date}',
    tileSongs: 'Nummers op schijf',
    tileDownloaded: 'Gedownload door het',
    tileLinked: 'Al in de bibliotheek',
    tileUnique: 'Alleen in dit horloge.',
    tileUniqueHint: {
      one: '{count} nummer geen ander horloge heeft',
      other: '{count} liederen geen andere horloge heeft',
    },
    tileShared: 'Deeld',
    tileSharedHint: '{size}, ook in andere horloges, eenmaal opgeslagen',
    tileFailing: 'Mislukt',
    unknownNote: {
      one:
        '{count} lied werd toegevoegd voordat Crately hield bij hoe nummers in een horloge.',
      other:
        '{count} songs werden toegevoegd voordat Crately bijhield hoe nummers in een horloge kwamen.',
    },
    missingNote: {
      one: '{count} song dit horloge opgenomen is niet meer op schijf.',
      other:
        '{count} nummers die dit horloge opgenomen heeft staan niet meer op schijf.',
    },
    activityTitle: 'Activiteit',
    activityHint:
      'Nieuwe nummers toegevoegd: niet degenen die ze al in je bibliotheek, en niet de eerste check\'s backfill.',
    newSongsLabel: {
      one: 'nieuw nummer toegevoegd',
      other: 'nieuwe nummers toegevoegd',
    },
    rateDay: 'Een dag',
    rateWeek: 'Een week',
    rateMonth: 'Een maand',
    trendUp: 'De laatste tijd meer toevoegen',
    trendDown: 'Minder de laatste tijd toevoegen',
    trendSteady: 'Stabiel tempo',
    trendIdle: 'Niets nieuws de laatste tijd.',
    trendNew: 'Te nieuw om te vertellen',
    periodGrowth: '{size} van nieuwe audio',
    periodLinked: {
      one: '{count} meer was al in je bibliotheek',
      other: '{count} meer waren al in je bibliotheek',
    },
    periodInitial: {
      one: '{count} kwam met zijn eerste controle',
      other: '{count} kwam met zijn eerste controle',
    },
    periodUnknown: {
      one: '{count} van hen werd opgenomen voordat Crately hield bij hoe',
      other: '{count} van hen werden opgenomen voordat Crately hield bij hoe',
    },
    barsPerDay: 'Nieuwe nummers per dag',
    barsPerWeek: 'Nieuwe nummers per week',
    providersTitle: 'Waar de audio vandaan kwam',
    failuresTitle: {
      one: '{count}-liedje blijft falen',
      other: '{count}-liederen blijven falen',
    },
    failuresClear: 'Wissen',
    failuresClearHint:
      'Een falend nummer wordt minder vaak geprobeerd hoe langer het mislukt: na een uur in het begin, ten hoogste een week uit elkaar. Controleer nu, een update of andere audiobronnen proberen ze allemaal opnieuw. Wissen start de lijst opnieuw nadat u een instelling veranderd; nummers die nog steeds niet terugkomen op de volgende controle.',
    attempts: {
      one: '{count} proberen',
      other: '{count} probeert',
    },
    lastTried: 'laatst geprobeerd {when}',
    nextTry: 'volgende probeer {when}',
    nextTryNextCheck: 'geprobeerd opnieuw op de volgende controle',
    songsTitle: 'Nummers van dit horloge',
    songsHint:
      'Nieuwste eerste, inclusief nummers die sindsdien de afspeellijst hebben verlaten. Selecteer een aantal om ze af te spelen, voeg ze toe aan een afspeellijst of verwijder ze.',
    filter: {
      all: 'Alles',
      recent: {
        one: 'Laatste dag',
        other: 'Laatste {count} dagen',
      },
      downloaded: 'Gedownload door het',
      linked: 'Al in de bibliotheek',
      unknown: 'Voor het volgen',
    },
    noSongs: 'Geen nummers van dit horloge op schijf',
    noSongsHint:
      'Ze komen hier als een cheque ze downloadt of ze in je bibliotheek vindt.',
  },
  origin: {
    menu: 'Waar het vandaan kwam',
    title: 'Waar dit liedje vandaan kwam',
    body: 'De Playlist Monitor horloges die het in je bibliotheek bracht.',
    failed: 'Kon niet laden waar dit liedje vandaan kwam.',
    firstTitle: 'Eerste gedownload door',
    none:
      'Geen horloge gedownload: het werd met de hand gedownload, of voor Crately het spoor bijhield.',
    otherAccount: 'Een horloge van een ander account',
    backfill: 'Eerste controle',
    estimated: 'Waarschijnlijk.',
    gone: 'Dat horloge is verwijderd of volgt nu een andere link.',
    watchesTitle: {
      one: 'In {count} horloge',
      other: 'In {count} horloges',
    },
    noWatches: 'Geen horloge houdt het nu vast.',
    others: {
      one: '{count} van hen behoort tot een andere rekening.',
      other: '{count} van hen behoren tot andere rekeningen.',
    },
    oneFile: 'Het is één bestand: elk horloge wijst op hetzelfde exemplaar.',
    outcome: {
      downloaded: 'Gedownload',
      linked: 'Al in de bibliotheek',
      unknown: 'Voor het volgen',
    },
  },
  sharing: {
    title: 'Delen {name}',
    hint:
      'Mensen waarmee je deelt kunnen het afspelen, volgen en een kopie opslaan. Alleen degenen die je het laat bewerken kunnen nummers toevoegen of verwijderen.',
    private: 'Privé',
    privateHint: 'Alleen jij kunt het zien.',
    shared: 'Specifieke personen',
    sharedHint: 'Kies wie het kan zien.',
    public: 'Openbaar',
    publicHint: 'Iedereen op deze server kan het zien.',
    noOtherUsers: 'Er zijn geen andere rekeningen om mee te delen.',
    findUser: 'Een persoon zoeken',
    loadingUsers: 'Mensen aan het laden...',
    saved: {
      private: '{name} is weer privé.',
      shared: 'Gedeelde {name}',
      public: '{name} is nu openbaar',
    },
    share: 'Delen...',
    new: 'Nieuw',
    following: 'Volgende',
    follow: 'Volgen',
    unfollow: 'Onvolgbaar',
    followed: 'Volgend op {name}',
    unfollowed: 'Gestopt na {name}',
    saveCopy: 'Een kopie opslaan',
    copied: 'Een kopie opgeslagen als {name}',
    open: 'Open',
    detach: 'Verwijderen van bron',
    detachTitle: '‘{name}’ loskoppelen van de bron?',
    detachBody:
      'Je zult in staat zijn om nummers toe te voegen en te verwijderen. De nummers blijven zoals ze zijn, maar Crately stopt met het houden van het in de stap met Spotify of YouTube Music en verwijdert zijn horloge, als het een.',
    detached: '{name} kan nu bewerkt worden',
    by: 'door {owner}',
    sharedWithCount: {
      one: 'Gedeeld met {count} persoon',
      other: 'Gedeeld met {count} mensen',
    },
    sharedWithMe: 'Gedeeld met mij',
    sharedWithMeHint:
      'Speellijsten andere mensen gedeeld met u. U kunt ze spelen, en liedjes toevoegen of verwijderen waar de eigenaar u toelaat.',
    publicPlaylists: 'Openbare afspeellijsten',
    publicPlaylistsHint:
      'Gedeeld met iedereen op deze server. Volg één om het in je zijbalk te houden.',
    navTitle: 'Gedeeld met jou',
    showMore: '{count} meer tonen',
  },
  settings: {
    apps: 'Apps',
    title: 'Instellingen',
    subtitle: 'Hoe Crately je muziek vindt, downloadt en labelt.',
    sections: 'Secties',
    general: 'Algemeen',
    sources: 'Audiobronnen',
    files: 'Downloads en bestanden',
    tags: 'Tags en songteksten',
    library: 'Bibliotheek',
    about: 'Info',
    unsaved: 'Je hebt wijzigingen die nog niet zijn opgeslagen',
    save: 'Wijzigingen opslaan',
    discard: 'Wijzigingen verwerpen',
    saved: 'Instellingen opgeslagen',
    required: 'Vereist',
    reset: 'Herstellen',
    custom: 'Aangepaste waarde',
    leaveTitle: 'Niet-opgeslagen wijzigingen weggooien?',
    leaveBody: 'Je wijzigingen in de instellingen zijn niet opgeslagen.',
    appearance: 'Uiterlijk',
    theme: 'Thema',
    themeHint:
      'Grijs is een zachter donker thema voor lange luistersessies. Systeem volgt de lichte of donkere modus van je apparaat.',
    themeDark: 'Donker',
    themeGrey: 'Grijs',
    themeLight: 'Licht',
    themeSystem: 'Systeem',
    language: 'Taal',
    languageHint: 'Kies de taal van de webapp.',
    playerGroup: 'Speler',
    showLyrics: 'Songtekst in de speler tonen',
    showLyricsHint:
      'Zet dit uit om het songtekstpaneel, de knop en de sneltoets te verbergen. Bestaande songteksten blijven bewaard en Crately blijft ze bij nieuwe downloads ophalen.',
    playVideos: 'Videoclips afspelen',
    playVideosHint:
      "Speel opgeslagen clips zonder geluid af in Speelt nu. Open het tabblad Video om de clip te bekijken.",
    videoBackground: "Clip op de achtergrond tonen",
    musicVideosGroup: 'Videoclips',
    musicVideos: 'Videoclips downloaden',
    musicVideosHint:
      'Sla de officiële muziekvideo van elk gedownload nummer op in dezelfde map, voor Plex, Jellyfin en de speler. Video\'s worden één voor één na het nummer opgehaald.',
    musicVideoName: 'Videobestandsnaam',
    musicVideoNameHint:
      'Zonder bestandsextensie. Variabelen: {variables}. Plex koppelt de video standaard aan het nummer via de bestandsnaam van het nummer met -video erachter.',
    musicVideoQuality: 'Videokwaliteit',
    musicVideoQualityHint:
      'Maximale resolutie voor nieuwe videodownloads. Is die niet beschikbaar, dan wordt de beste lagere resolutie gekozen.',
    musicVideoQualityBest: 'Beste beschikbaar',
    musicVideoFormat: 'Videoformaat',
    musicVideoFormatHint:
      'MP4 speelt overal. Kies MKV als je mediaserver MP4-video\'s als nummers weergeeft.',
    searchGroup: 'Zoeken',
    playlistsGroup: 'Afspeellijsten',
    showPublicPlaylists: 'Openbare afspeellijsten tonen',
    showPublicPlaylistsHint:
      'Toon openbare afspeellijsten van anderen in de bibliotheek. Afspeellijsten die je volgt, blijven altijd zichtbaar.',
    allowPlaylistSharing: 'Gebruikers toestaan afspeellijsten te delen',
    allowPlaylistSharingHint:
      'Gebruikers kunnen hun afspeellijsten delen met andere gebruikers, of ze openbaar maken. Als ze uit zijn, blijft elke gedeelde afspeellijst verborgen totdat je ze weer aanzet.',
    perUserLibrary: 'Elke gebruiker heeft zijn eigen bibliotheek',
    perUserLibraryHint:
      'Gebruikers zien alleen de nummers die ze gedownload hebben, plus die van de afspeellijsten die ze kunnen openen. Beheerders zien nog steeds alles. Nummers die niemand via Crately heeft gedownload (met de hand toegevoegd aan de map) worden dan alleen aan beheerders getoond.',
    searchAlbums: 'Albums tonen in zoekresultaten',
    searchAlbumsHint:
      'Neem albums op in de zoekresultaten, met de optie om het hele album te downloaden.',
    shortcutsGroup: 'Toetsenbord',
    shortcutsHint: 'Bedien de speler en navigeer met het toetsenbord.',
    showShortcuts: 'Sneltoetsen tonen',
    sourcesTitle: 'Audiobronnen',
    sourcesHint:
      'Crately probeert de ingeschakelde bronnen in deze volgorde totdat het een passende versie vindt.',
    sourcesOwnServersOnly:
      'Alleen je eigen servers staan aan. Als die een nummer niet hebben, mislukt de download. Schakel YouTube Music in om die bron als terugvaloptie te gebruiken.',
    moveUp: 'Omhoog',
    moveDown: 'Omlaag',
    sourceSlskd: 'Soulseek (slskd)',
    sourceSlskdHint: 'Je eigen slskd server . Vaak verliesloos',
    sourceYtm: 'YouTube Music',
    sourceYtmHint: 'De beste metadata komen overeen',
    sourceYt: 'YouTube',
    sourceYtHint: 'Terugval voor ontbrekende nummers uit YouTube Music',
    sourceSoundcloud: 'SoundCloud',
    sourceSoundcloudHint:
      'Uploads ontbreken elders, en SoundCloud links eigen tracks',
    sourceNeedsTitle: 'Wat elke bron nodig heeft',
    sourceNeedsSlskd:
      'slskd: je eigen slskd server, aangesloten op het gratis Soulseek netwerk. Geen abonnement; kwaliteit is wat mensen delen, vaak FLAC of MP3 320.',
    sourceNeedsDeemix:
      'Deemix: je eigen Deemix server en je eigen Deezer account. Een gratis account krijgt alleen MP3 128 kbps; MP3 320 en FLAC hebben een betaald Deezer plan nodig. Crately biedt of omzeilt er geen.',
    sourceNeedsYoutube:
      'YouTube Music en YouTube: niets om op te zetten. De audio is lossy (ongeveer 128',
    sourceNeedsSoundcloud:
      'SoundCloud: niets om op te zetten, geen rekening. Streams zijn meestal 128/160 kbps.',
    sourceNeedsCover:
      'Ongeacht de bron, de cover ingebed is degene Crately apporteert voor het nummer (Settings → Downloads → Cover size).',
    deemixTitle: 'Deemix',
    deemixHint:
      'Downloaden vanaf je eigen Deemix server. De gevraagde kwaliteit vereist de bijpassende Deezer recht.',
    deemixEnabled: 'Deemix gebruiken',
    deemixInPlace:
      'Houd audio, artwork en teksten in de gedeelde Deemix-map, zonder de tags te herschrijven. Configureer een privé ARL-bestand op de server; plak het hier niet.',
    deemixUrl: 'Deemix-server-URL',
    deemixRemote: 'Download map in Deemix',
    deemixLocal: 'Dezelfde map in Crately (alleen-lezen wordt ondersteund)',
    deemixQuality: 'Geluidskwaliteit',
    slskdTitle: 'slskd',
    slskdFormats: 'Formaatprioriteit',
    slskdFormatsHint:
      'Comma gescheiden extensies, eerste prioriteit (bijvoorbeeld flac, mp3).',
    slskdMinBitrate: 'Minimale bitrate voor audio met verlies',
    slskdMinBitrateHint:
      'Lossy bestanden die een lagere bitrate melden worden overgeslagen. Bestanden die rapporteren geen nog steeds zijn toegestaan, tenzij strikte format prioriteit is op. FLAC is vrijgesteld in strikte modus.',
    slskdAttempts: 'Kandidaat-pogingen',
    slskdAttemptsHint:
      'In strikte modus worden zoveel kandidaten per formaat uitgeprobeerd; anders is dit het totaal.',
    slskdStrictPriority: 'Strikte opmaakprioriteit',
    slskdStrictPriorityHint:
      'Probeer elk in de lijst opgenomen formaat in volgorde, ranking wedstrijden binnen elk formaat.',
    slskdWhitelist: 'Alleen beursgenoteerde formaten toestaan',
    slskdWhitelistHint:
      'Weiger resultaten waarvan de extensie niet in de lijst van formaat staat.',
    slskdHint:
      'Downloaden van Soulseek via je slskd server. Tracks kan het niet vinden vallen door naar de volgende bron.',
    slskdEnabled: 'slskd gebruiken',
    slskdEnabledHint: 'Heeft de server-URL en een API-sleutel nodig.',
    slskdUrl: 'Server-URL',
    slskdKey: 'API-sleutel',
    slskdFolder: 'slskd-downloadmap',
    slskdFolderHint: 'Het pad in de Crately container, niet op de gastheer.',
    slskdTimeout: 'Totale timeout',
    slskdQueuedTimeout: 'Tijdslimiet in wachtrij',
    slskdTimeoutHint:
      'Hoe lang een download kan duren voordat de volgende kandidaat wordt geprobeerd.',
    slskdOutagePause: 'Downloads pauzeren wanneer slskd down is',
    slskdOutagePauseHint:
      'Na deze vele nummers op een rij die slskd niet kon zoeken (offline, of afgesneden van het Soulseek netwerk), pauzeert de wachtrij in plaats van ze van YouTube op te halen, en de meldingskanalen horen erover. Het gaat vanzelf verder zodra slskd terug is. 0 zet dit uit.',
    slskdQueuedTimeoutHint:
      'Hoe lang wacht u in een andere gebruiker? Upload wachtrij voordat u verder gaat.',
    slskdProfile: 'Kwaliteitsprofiel',
    slskdProfileHint:
      'Een startpunt voor de formatenlijst. Wijzig elk veld hieronder om het je eigen te maken.',
    slskdProfileDefault: 'Standaard',
    slskdProfileLossless: 'Eerst verliesloos',
    slskdProfileLossy: 'Alleen verlies',
    slskdAdvanced: 'Fine-tune kwaliteit en matching',
    slskdAdvancedHint:
      'Extra bitrate regels, kandidaat pogingen en time-outs. Terwijl uit, worden de extra bitrate regels niet gebruikt.',
    slskdUnknownBitrate: 'Bestanden zonder opgegeven bitrate',
    slskdUnknownBitrateHint:
      'Sommige Soulseek gebruikers delen geen bitrate. Standaard verwerpt deze alleen in strikte modus met een minimale bitrate.',
    slskdUnknownAuto: 'Standaard',
    slskdUnknownAllow: 'Toestaan',
    slskdUnknownReject: 'Weigeren',
    slskdPreferBitrate: 'Probeer eerst de hoogste bitrate',
    slskdPreferBitrateHint:
      'Onder bestanden die goed genoeg overeenkomen, beginnen met de beste kwaliteit in plaats van de dichtstbijzijnde bestandsnaam.',
    slskdFormatFloors: 'Minimale bitrate per formaat',
    slskdFormatFloorsHint:
      'Laat leeg om het minimum hierboven te gebruiken. Efficiënte formaten zoals AAC (m4a) en Opus klinken goed bij lagere bitrates dan MP3.',
    slskdMaxBitrate: 'Maximum bitrate',
    slskdMaxBitrateHint:
      '0 staat toe. Ongeveer 400 slaat verliesloze audio over binnen .m4a bestanden (ALAC) en houdt bestanden klein.',
    slskdInPlace: 'Bestanden achterlaten in de slskd-map',
    slskdInPlaceHint:
      'Aan: tag bestanden op hun plaats en houd ze. Uit: kopiëren en tag in Downloads, verwijder vervolgens de bron na een succesvolle import. Kopiëren, taggen of verificatie fouten houden de bron.',
    slskdKeepCover: 'Bewaar de eigen cover van het bestand als het groter is',
    slskdKeepCoverHint:
      'Gedeelde bestanden dragen vaak het full-size artwork van het album. Op: een slskd bestand behoudt zijn eigen cover als het groter is dan die van Crately (Spotify, YouTube Music). Uit: de opgehaalde cover vervangt het altijd.',
    youtubeTitle: 'YouTube',
    cookies: 'YouTube-cookies',
    cookiesHint:
      'Sommige tracks, vooral expliciete, spelen alleen voor een ingelogd volwassen account. Upload een cookies.txt geëxporteerd vanuit een browser die is ingelogd in YouTube.',
    cookiesOn: 'Geconfigureerd',
    cookiesUpload: 'Cookies.txt uploaden',
    cookiesReplace: 'Vervang',
    cookiesUpdated: 'Bijgewerkt {when}',
    cookiesSaved: 'Opgeslagen cookies',
    cookiesDeleteTitle: 'De opgeslagen cookies.txt verwijderen?',
    cookiesLocked:
      'Ingesteld door de omgevingsvariabele DOWNTIFY_COOKIES_FILE.',
    cookiesEnvMissing:
      'Dat bestand bestaat niet in de container . Controleer het pad en het volume.',
    cookiesCheck: 'Controleer nu',
    cookiesChecked: 'gecontroleerd {when}',
    cookiesStateValid: 'Ondertekend in',
    cookiesStateSignedOut: 'Uitgeschreven',
    cookiesStateNoAccount: 'Geen account',
    cookiesStateError: 'Controle is mislukt',
    cookiesStateUnknown: 'Nog niet gecontroleerd',
    cookiesBotCheck: 'Botcontrole {when}',
    cookiesSignedOutHint:
      'YouTube accepteert deze cookies niet meer. Meld u aan bij YouTube in een privévenster, exporteer een nieuwe cookies.txt, sluit het venster en upload het bestand hier.',
    cookiesKeepAliveHint:
      'Crately houdt deze cookies ingelogd door ze om de paar minuten te verfrissen. Exporteer ze vanuit een privé-venster en sluit ze daarna: een tabblad van de browser dat open blijft draait ze en tekent deze kopie uit.',
    ytdlpTitle: 'yt-dlp',
    ytdlpHint:
      'Het programma dat downloadt van YouTube. YouTube verandert vaak, en een oudere yt-dlp mislukt dan elke download totdat het is bijgewerkt.',
    ytdlpRunning: 'In gebruik: {version}',
    ytdlpFromImage: 'ingebouwd',
    ytdlpFromUpdate: 'bijgewerkt',
    ytdlpLatest: 'Nieuwste: {version}',
    ytdlpChecked: 'gecontroleerd {when}',
    ytdlpAuto: 'Yt-dlp zelf bijwerken',
    ytdlpAutoHint:
      'Eenmaal per dag zoekt Crately naar een nieuwere yt-dlp, downloadt het van PyPI, controleert het tegen het gepubliceerde checksum en test het op een YouTube video. Alleen een versie die passeert wordt gebruikt; die voordat het wordt gehouden.',
    ytdlpAutoRestart: 'Herstarten als het stil is',
    ytdlpAutoRestartHint:
      'Een nieuwe yt-dlp wordt geladen wanneer Crately begint. Met deze aan, Crately herstart vanzelf zodra er niets wordt gedownload of uitgevoerd.',
    ytdlpCheck: 'Controleer nu',
    ytdlpChecking: 'Controleren...',
    ytdlpDownloading: 'Downloaden',
    ytdlpTesting: 'Test...',
    ytdlpRestart: 'Herstarten',
    ytdlpRestarting: 'Crately herstarten...',
    ytdlpPending:
      'yt-dlp {version} is klaar en laadt bij de volgende herstart.',
    ytdlpPendingImage:
      'De ingebouwde yt-dlp-belasting weer bij de volgende herstart.',
    ytdlpUsePrevious: 'Ga terug naar {version}.',
    ytdlpUseImage: 'De ingebouwde versie gebruiken',
    ytdlpUseImageConfirm:
      'Ga terug naar de yt-dlp die met Crately kwam? Updaten op zichzelf is ook uitgeschakeld.',
    ytdlpUpdateOut:
      'yt-dlp {version} is uitgeschakeld. Schakel zelf het updaten in om het te gebruiken voor de volgende Crately release.',
    ytdlpFailing:
      'YouTube downloads blijven falen ({count} op rij). Laatste fout: {error}',
    ytdlpBootError: 'De bijgewerkte yt-dlp zou niet laden: {error}',
    ytdlpNotify:
      'Instellingen > Meldingen kunnen u vertellen wanneer YouTube-downloads blijven falen, wanneer yt-dlp wordt bijgewerkt en wanneer de cookies zijn uitgelogd.',
    diskSpaceGroup: 'Schijfruimte',
    minFreeSpace: 'Pauzeer downloads onder deze veel vrije ruimte (GB)',
    minFreeSpaceHint:
      'Elke 30 seconden gecontroleerd op de download en datamappen. Downloads hervatten vanzelf zodra er 1 GB meer dan dit is. 0 zet het uit.',
    audioGroup: 'Audio',
    format: 'Formaat',
    formatHint:
      'Bestanden gedownload van YouTube worden omgezet in dit formaat.',
    formatOriginal: 'Oorspronkelijk',
    formatOriginalHint:
      'Houd de beste audiostream beschikbaar zonder het opnieuw te coderen. De bestandsextensie hangt af van de broncode.',
    bitrate: 'Kwaliteit',
    bitrateHint: 'Bitrate voor lossy formaten.',
    bitrateLossless: 'Niet gebruikt voor FLAC, wat verliesloos is.',
    bitrateOriginal:
      'Niet gebruikt bij het bewaren van het originele audioformaat.',
    avoidFormats: 'Te vermijden formaten',
    avoidFormatsHint:
      'Downloads brengen nooit een bestand in deze formaten in je bibliotheek. slskd slaat ze over en zoekt een ander bestand; een bron die toch levert telt als het vinden van niets, dus de volgende bron wordt geprobeerd. Je Downloads-formaat kan een van hen zijn.',
    avoidFormatsLocked: 'Je Downloads formaat kan niet worden vermeden',
    verifyAudio: 'Gedownloade audio controleren',
    verifyAudioHint:
      'Elk lied gedownload van YouTube of SoundCloud is eenmaal gedecodeerd. Wanneer de audio beschadigd aangekomen is de verkeerde lengte of het decoderen van fouten wordt de volgende beste formaat in plaats daarvan gedownload. Neemt een moment per nummer.',
    filesGroup: 'Bestanden',
    template: 'Bestandnaam',
    templateHint: 'Gebruik / om mappen aan te maken.',
    templatePreview: 'Voorbeeld:',
    byArtist: 'Organiseren op artiest',
    byArtistHint:
      'Slaat nummers op in een map per artiest en afspeellijsttracks.',
    byAlbum: 'Organiseren op album',
    byAlbumHint:
      'Slaat nummers op in een map per album. Met een artiest wordt het artiest/album.',
    matchFolderCase:
      'Hergebruik mappen en bestanden die alleen verschillen in het geval',
    matchFolderCaseHint:
      'Op een hoofdlettergevoelige schijf, een nieuwe download gaat in een bestaande map waarvan de naam alleen verschilt in het bovenste en kleine geval (',
    overwrite: 'Downloaden als het bestand bestaat',
    overwriteHint:
      'Schakel uit om nummers al in je bibliotheek over te slaan en om bandbreedte op te slaan.',
    overwriteKeepBetter: 'Alleen vervangen door gelijke of betere audio',
    overwriteKeepBetterHint:
      'Een nummer opnieuw gedownload vervangt alleen het bestand dat je hebt wanneer de audio minstens zo goed is: lossless beats lossy, dan de bitrate beslist. Anders het bestand dat je hebt wordt gehouden zoals het is.',
    completeAlbums: 'Houd elk album compleet',
    completeAlbumsHint:
      'Artist Watch downloadt opnieuw een nummer voor elke release waar het op staat (een album, een geweldige hits, een deluxe editie) in plaats van de kopie die je al hebt te koppelen.',
    artistWatchDeezer: 'Artist Watch leest ook Deezer',
    artistWatchDeezerHint:
      'Voegt de releases van YouTube Music\'s artiest pagina uit. Gelet op later, de volgende controle gaat door elke release Deezer lijsten; nummers die je al hebt zijn gekoppeld.',
    artistWatchMusicbrainz: 'Artist Watch leest ook MusicBrainz',
    artistWatchMusicbrainzHint:
      'Voegt de mixtapes en oudere releases noch YouTube Music noch Deezer lijsten. Schakel later, de volgende check gaat door elke release die het voegt; een grote artiest eerste check duurt een paar minuten.',
    artistWatchKinds: 'MusicBrainz release types',
    artistWatchKindsHint:
      'Gedownload naast albums, EP\'s en singles, tenzij een horloge zelf kiest op zijn pagina.',
    m3u: 'M3U-afspeellijsten schrijven',
    m3uHint:
      'Bewaar een .m3u bestand voor elke gedownloade afspeellijst, voor Jellyfin, Plex, Navidrome en anderen.',
    playlistCover: 'Speellijsthoes opslaan',
    playlistCoverHint:
      'Schrijf het eigen artwork van de afspeellijst naast zijn .m3u, zodat mediaservers het tonen in plaats van een generiek pictogram.',
    pacingGroup: 'Pacing',
    parallel: 'Parallelle downloads',
    parallelHint:
      'Hoeveel nummers downloaden of synchroniseren tegelijkertijd.',
    delay: 'Tussen downloads pauzeren',
    delayHint:
      'Wacht tussen nummers om er minder uit te zien als een bot op grote afspeellijsten.',
    maxDuration: 'Langste spoor genomen',
    maxDurationHint:
      'Liedjes langer dan dit worden niet gedownload noch gestreamd. 0 neemt alles mee.',
    unlimited: 'Onbeperkt',
    syncDelay: 'Pauze tussen synchronisatie-opzoeken',
    syncDelayHint:
      'Wacht na elke batch geïmporteerde tracks (grootte = Parallelle downloads) voordat u teksten, covers en genre opzoekt. Helpt tarieflimieten op grote mappen te vermijden.',
    loudnessGroup: 'Luidheid',
    replaygain: 'ReplayGain-tags schrijven',
    replaygainHint:
      'Meet elke nieuwe download en schrijft zijn track gain en piek in het bestand, zodat Navidrome en andere spelers kunnen niveau nummers. Voegt een paar seconden per nummer. Oudere bestanden krijgen ze uit Library → Upgrade bibliotheek. Standaard uit.',
    idsGroup: 'Nummer-ID\'s',
    isrc: 'ISRC-codes schrijven',
    isrcHint:
      'Bespaart elke nieuwe download. ISRC, de code die de naam van een opname, zodat hetzelfde nummer wordt herkend zelfs onder een andere naam. Opgekeken op Deezer; weggelaten wanneer het niet zeker is.',
    acoustid: 'Nummers op geluid identificeren (AcoustID)',
    acoustidHint:
      'Lets Library → Upgrade bibliotheek identificeren oudere bestanden door hun audio vingerafdruk en voeg hun ISRC wanneer de match is zeker. Heeft je eigen gratis AcoustID API sleutel. Standaard uit.',
    acoustidKey: 'AcoustID API-sleutel',
    acoustidKeyHint:
      'Registreer een toepassing op AcoustID (gratis) en plak de API sleutel hier. Het wordt gescheiden gehouden van de andere instellingen en nooit meer volledig weergegeven.',
    acoustidKeyPlaceholder: 'Plak je API-sleutel',
    acoustidBad: 'Dat ziet er niet uit als een API sleutel',
    acoustidSaveKey: 'Sleutel opslaan',
    acoustidTest: 'Testsleutel',
    acoustidRemoveKey: 'Sleutel verwijderen',
    acoustidKeyWorks: 'AcoustID accepteerde de sleutel.',
    acoustidSaveFailed: 'Kon de server niet bereiken',
    acoustidToolFpcalc: 'Vingerafdrukken zijn gemaakt met fpcalc.',
    acoustidToolFfmpeg: 'Vingerafdrukken zijn gemaakt met FFmpeg.',
    acoustidToolMissing:
      'Geen vingerafdruktool gevonden: installeer fpcalc (Chromaprint) op de server.',
    artGroup: 'Omslagkunst',
    coverArt: 'Hoes insluiten',
    coverArtHint: 'Schakel voor kleinere bestanden en snellere downloads.',
    coverMin: 'Minimale afdekgrootte',
    coverMinHint:
      'Verhoogt de dekking grootte doel hierboven om ten minste dit. Uit: de dekking grootte alleen is het doel.',
    coverMinOff: 'Uit',
    coverLargest: 'Gebruik altijd de grootste hoes',
    coverLargestHint:
      'Elke download vraagt Spotify, iTunes en YouTube Music voor de release te dekken en insluit de grootste (vaak 1200 px van iTunes). Een beetje langzamer per track. Uit: de track zijn eigen bron cover, tenzij het onder het minimum.',
    coverSize: 'Afdekgrootte',
    coverSizeHint:
      'De grootte van elke download heeft betrekking op de cover. Een kleinere is 640 px. De grootste is vervangen door de grootste Spotify, iTunes, YouTube Music of Deezer. De covers worden nooit vergroot.',
    coverSizeRaised:
      'De minimale afdekgrootte hieronder verhoogt dit tot {px} px, zodat kleinere maten grijs zijn.',
    coverSizeRaisedShort: 'Verhoogd tot {px} px door de minimale afdekgrootte',
    artistCover: 'Automatisch artiestfoto\'s ophalen',
    artistCoverHint:
      'Downloadt de artist photo to .metadata/ArtistImage; ook bruikbaar voor diensten zoals Navidrome.',
    artistCoverBanner: 'Automatisch artiestenbanners ophalen',
    artistCoverBannerHint:
      'Downloadt de heldenbanner van de kunstenaar voor een rijkere look, opgeslagen in .metadata/ArtistBannerImage.',
    lyricsGroup: 'Songtekst',
    lyrics: 'Teksten downloaden',
    lyricsHint:
      'Songteksten in elk bestand insluiten. Time-gesynchroniseerde teksten worden ook opgeslagen als een .lrc zijspan.',
    lyricsLrcBeside: '.lrc naast het geluid houden',
    lyricsLrcBesideHint:
      'Schakel dit uit om zijspan bestanden te schrijven in hun eigen map in plaats van naast elke MP3.',
    lyricsLrcFolder: 'Tekstmap',
    lyricsLrcFolderHint:
      'Moet buiten downloads en extra muziekmappen zitten. Dezelfde relatieve boom als de audio wordt hier opnieuw aangemaakt.',
    lyricsLrcFolderPlaceholder: '/data/lyrics',
    lyricsProviders: 'Aanbieders',
    lyricsProvidersHint:
      'Elke track probeert de ingeschakelde providers in deze volgorde totdat men heeft lyrics. Wat een provider heeft niet onthouden voor een maand, dus het is niet opnieuw gevraagd voor elke download.',
    lyricsLrclibHint:
      'Community database: gewone en door de tijd gesynchroniseerde teksten',
    lyricsNetease: 'NetEase Cloud Music',
    lyricsNeteaseHint: 'Grote catalogus, meestal tijdgesynchroniseerd',
    lyricsKugou: 'Kugou Music',
    lyricsKugouHint: 'Grote catalogus, tijd gesynchroniseerd',
    lyricsSyncedOnly: 'Alleen door de tijd gesynchroniseerde teksten',
    lyricsSyncedOnlyHint:
      'Skip teksten zonder tijdstempels en vraag het de volgende provider in plaats daarvan. Upgrade library telt dan nummers met alleen gewone teksten als ontbrekende, en gesynchroniseerde teksten vindt ze vervangen, in het bestand zijn eigen tags ook.',
    ratingsGroup: 'Waarderingen van Deezer',
    ratingsHint:
      'Geeft je liedjes in Navidrome 0.5 sterren van hoe populair ze zijn op Deezer, zoals dztnr. De sterren behoren tot de Navidrome account hierboven.',
    ratingsRepeat: 'Herhalen',
    ratingsRepeatOff: 'Uit',
    ratingsRepeatDaily: 'Elke dag',
    ratingsRepeatWeekly: 'Elke week',
    ratingsRepeatMonthly: 'Elke maand',
    ratingsSkipRated: 'Nummers die sterren hebben overslaan',
    ratingsSkipRatedHint:
      'Sterren die je jezelf zet blijven. Later runs sla elk nummer dat al sterren heeft over.',
    ratingsSkipStarred: 'Favorieten overslaan',
    ratingsGrading: 'Indeling',
    ratingsGradingAbsolute: 'Wereldwijde populariteit',
    ratingsGradingArtist: 'Tegen het topnummer van de artiest',
    ratingsGradingAlbum: 'Tegen het album\'s topnummer',
    ratingsGradingHint:
      'Vergelijken met de artiest\'s top song geeft niche artiesten hits 5 sterren ook.',
    ratingsRun: 'Rennen.',
    ratingsPreview: 'Fragment',
    ratingsStop: 'Stoppen',
    ratingsReading: 'Je Navidrome bibliotheek lezen...',
    ratingsProgress: '{done} van {total} liederen',
    ratingsLast:
      'Laatste run {when}: {rated} beoordeeld, {skipped} overgeslagen, {notFound} niet gevonden op Deezer',
    ratingsLastPreview:
      'Voorbeeld {when}: {rated} zou worden beoordeeld, {skipped} overgeslagen, {notFound} niet gevonden op Deezer',
    ratingsStopped: 'Gestopt',
    ratingsNext: 'Volgende run {when}',
    ratingsNextSoon: 'Volgende rit binnen het uur',
    ratingsNever: 'Nog niet uitgevoerd',
    ratingsFailedDeezer:
      'Deezer gaf geen antwoord voor enkele minuten. Sterren al gegeven worden gehouden, en het volgende punt gaat door waar deze stopte.',
    ratingsFailedNavidrome: 'Navidrome-fout: {message}',
    ratingsFailed: 'De rating run is mislukt: {message}',
    ratingsNotConfigured: 'Sla eerst de Navidrome login op.',
    ratingsBusy: 'De kijkcijfers lopen al.',
    ratingsColSong: 'Nummer',
    ratingsColRank: 'Deezer populariteit',
    ratingsColStars: 'Sterren',
    ratingsUnmatched: 'Niet gevonden op Deezer ({count})',
    ratingsFirstRows: 'De eerste {count} songs tonen.',
    navidromeTitle: 'Navidrome',
    navidromeHint:
      'Spiegel gedownloade afspeellijsten in Navidrome. De muziekmap moet Crately downloads bevatten.',
    navidromeEnabled: 'Navidrome gebruiken',
    navidromeEnabledHint:
      'Heeft de server URL, een gebruikersnaam en een wachtwoord nodig.',
    navidromeUrl: 'Server-URL',
    navidromeUser: 'Gebruikersnaam',
    navidromePassword: 'Wachtwoord',
    navidromeAdminUser: 'Gebruikersnaam admin',
    navidromeAdminPassword: 'Wachtwoord admin',
    navidromeAdminHint:
      'Optioneel laat Crately een bibliotheekscan starten zodat nieuwe nummers eerder verschijnen.',
    test: {
      connection_not_deemix: 'De server is geen compatibele Deemix instantie.',
      quality_unavailable:
        'Het Deezer-account kan de gevraagde kwaliteit niet streamen.',
      button: 'Testverbinding',
      testing: 'Test...',
      needFields: 'Vul eerst de velden hierboven in.',
      requestFailed: 'Is Crately nog bereikbaar?',
      connected: 'Verbonden met {server}.',
      unknown: 'Onverwacht antwoord van de test ({code}).',
      config_missing: 'Vul eerst de vereiste velden in.',
      connection_unreachable:
        'Kan {url} niet bereiken. Controleer het adres, en dat de server draait en bereikbaar is vanuit Crately.',
      connection_timeout: '{url} antwoordde niet op tijd.',
      connection_bad_url:
        'Dat adres is niet geldig. Start het met http:// of https://.',
      connection_tls:
        'Het HTTPS certificaat is niet vertrouwd. Gebruik http://, of een certificaat van een vertrouwde autoriteit.',
      connection_not_slskd:
        'Iets antwoordde op {url}, maar het lijkt niet op slskd. Controleer het adres en de haven.',
      connection_not_navidrome:
        'Iets antwoordde op {url}, maar het lijkt niet op Navidrome. Controleer het adres en de haven.',
      connection_http_error: 'De server antwoordde met een fout ({detail}).',
      auth_bad_key: 'slskd heeft de API-sleutel afgewezen.',
      auth_bad_credentials:
        'Navidrome heeft de gebruikersnaam of het wachtwoord afgewezen.',
      auth_api_error: 'Navidrome antwoordde: {detail}',
      soulseek_ok: 'slskd is ingelogd in Soulseek.',
      soulseek_offline:
        'slskd is niet ingelogd in Soulseek. Het zal niets vinden totdat het is.',
      folder_ok: 'Crately kan {detail} lezen.',
      folder_missing:
        'Crately kan niet lezen {detail}. Dat moet de map slskd downloadt in, gemonteerd in deze container.',
      scan_ok: 'Dit account kan bibliotheekscans starten.',
      scan_not_admin:
        'Dit account kan bibliotheekscans niet starten Navidrome laat alleen admins toe. Vul de gebruikersnaam en wachtwoord van de admin in zodat nieuwe nummers eerder verschijnen.',
      scan_not_admin_separate:
        'Het admin-account is geen admin, dus het kan geen bibliotheekscans starten.',
      scan_bad_admin:
        'Navidrome heeft de gebruikersnaam of wachtwoord van de beheerder afgewezen.',
    },
    navidromeSync: 'Afspeellijsten aanmaken in Navidrome',
    navidromeSyncHint:
      'Na het downloaden van de afspeellijst en controleren van de monitor, houd een Navidrome afspeellijst met dezelfde naam.',
    doctor: 'Dokter',
    navidromeM3uImport: 'Laat Navidrome de M3U-afspeellijsten importeren',
    navidromeM3uImportHint:
      'Navidrome verandert elke M3U Crately schrijft in een afspeellijst met zijn cover. Met deze op, Crately doet niet een tweede te maken door middel van de API.',
    discoverNavidromePlays: 'Navidrome-spellen gebruiken in Discover',
    discoverNavidromePlaysHint:
      'Wat deze Navidrome account speelt en sterren telt in Discover\'s suggesties, voor admins (Navidrome vertelt alleen de eigen toneelstukken van een account).',
    navidromeScanWhenIdle: 'Wacht op scans tot niemand luistert.',
    navidromeScanWhenIdleHint:
      'Terwijl een Navidrome app wordt afgespeeld, de scan Crately begint na downloads wacht, gecontroleerd elke minuut, dus afspelen wordt niet onderbroken. Nieuwe nummers verschijnen in Navidrome zodra het afspelen stopt.',
    navidromePublic: 'Afspeellijsten van Navidrome openbaar maken',
    primaryLibrary: 'Primaire bibliotheekmap',
    primaryLibraryHint:
      'Prefereer deze map voor bijpassende artiest, nummer en album. Bestanden en opgeslagen afspeellijstpaden worden bewaard; niets wordt verwijderd.',
    libraryGroup: 'Bibliotheek',
    coverCache: 'Hoezen in de cache bewaren',
    coverCacheHint:
      'Hou uitgepakt artwork op schijf zodat de bibliotheek sneller laadt. Gebruikt extra ruimte.',
    reconcile: 'Bibliotheekpaden herstellen',
    reconcileHint:
      'Verplaatste of hernoemde bestanden buiten Crately? Dit update de paden die het opgeslagen, en herschrijft M3U en Navidrome afspeellijsten wanneer deze op.',
    reconcileButton: 'Paden herstellen',
    reconcilePaths: {
      one: 'Bijgewerkt {count} pad.',
      other: 'Bijgewerkt {count} paden.',
    },
    reconcilePruned: {
      one: '{count}-item voor een ontbrekend bestand is verwijderd.',
      other: 'Verwijderde {count}-items voor ontbrekende bestanden.',
    },
    reconcileIndexed: {
      one: 'Geïndexeerd {count} spoor.',
      other: 'Geïndexeerde {count} sporen.',
    },
    reconcilePlaylists: 'Vernieuwde afspeellijsten: {playlists}.',
    reconcileNone: 'Alles was al up-to-date.',
    reconcileError: 'Kon de bibliotheekpaden niet repareren.',
    externalLibraryTitle: 'Bestaande muziekmappen',
    externalLibraryHint:
      'Mappen van audio die je al hebt. Bestanden blijven waar ze zijn. Synchroniseer leest tags, haalt teksten en een cover bij het missen van de zelfde extra\'s zou een download zou en bestanden ze onder bijpassende artiesten. In Docker, gebruik het pad in de container en mount de host map.',
    externalLibraryFolder: 'Map',
    externalLibraryFolderHint:
      'Het pad in de Crately container, niet op de gastheer.',
    externalLibraryPlaceholder: '/music/collection',
    externalLibraryAdd: 'Map toevoegen',
    externalLibraryRemove: 'Map verwijderen',
    externalLibrarySync: 'Mappen synchroniseren',
    externalLibrarySyncing: 'Mappen synchroniseren...',
    externalLibrarySyncProgress: '{done} van {total} tracks',
    externalLibraryUnmapError: 'Kon die map niet losmaken.',
    externalLibrarySynced: {
      one: 'Toegevoegd {count} track.',
      other: '{count} tracks toegevoegd.',
    },
    externalLibrarySkipped: {
      one: 'Ik heb {count} overgeslagen die al in de bibliotheek was.',
      other: 'Ik heb {count} overgeslagen die al in de bibliotheek was.',
    },
    externalLibraryMissing: {
      one: 'De map {count} kon niet worden gelezen.',
      other: '{count}-mappen konden niet worden gelezen.',
    },
    externalLibraryLyrics: {
      one: 'Ingebedde teksten op {count} track.',
      other: 'Ingesloten teksten op {count} tracks.',
    },
    externalLibraryCovers: {
      one: 'Ik heb een dekmantel voor {count}.',
      other: 'Haalde covers voor {count} tracks.',
    },
    externalLibrarySyncError: 'Kon die mappen niet synchroniseren.',
    externalLibraryErrors: {
      one: '{count} track had een fout.',
      other: '{count} sporen hadden fouten.',
    },
    externalLibraryLogTitle: 'Laatste synchronisatielog',
    externalLibraryLogImported: 'Geïmporteerd · {artist} {title}',
    externalLibraryLogDuplicate: 'Dubbel · {artist} — {title}',
    externalLibraryLogDuplicateFolder: 'Reeds vermeld · {artist} {title}',
    externalLibraryLogError: 'Fout · {artist} {title}',
    externalLibraryLogMissingFolder: 'Map niet gevonden · {file}',
    externalLibraryLogUnknownArtist: 'Onbekende artiest',
    externalLibraryLogNoteLyrics: 'tekst',
    externalLibraryLogNoteCover: 'dekking',
    externalLibraryLogNoteGenre: 'genre',
    externalLibraryLogNoteNoLyrics: 'geen tekst gevonden',
    version: 'Versie {version}',
    upToDate: 'Bijgewerkt',
    source: 'Broncode',
    sourceHint: 'Crately is opensource.',
    docs: 'Documentatie',
    docsHint: 'Instellingen, instellingen en de API-referentie.',
    openDocs: 'Documenten openen',
    users: 'Gebruikers',
    activity: 'Activiteit',
    personalHint:
      'Alleen de jouwe: ze volgen je account naar elke browser en veranderen niets voor iemand anders.',
    notifications: 'Kennisgevingen',
    server: 'Server',
    networkGroup: 'Netwerk',
    networkHint:
      'Hoe deze server bereikt kan worden. Alleen beheerders zien dit.',
    experimental: 'Experimenteel',
    experimentalHint:
      'Mobiele apps worden nog steeds gebouwd. De Android-app heeft nog geen release, en hoe koppeling en streaming werken kan nog veranderen tussen Crately versies.',
  },
  shortcuts: {
    title: 'Sneltoetsen',
    equalizer: 'Equalizer',
    playPause: 'Afspelen/pauzeren',
    seek: 'Zoek 5 seconden',
    next: 'Volgende nummer',
    previous: 'Vorig nummer',
    volume: 'Volume',
    mute: 'Dempen',
    shuffle: 'Willekeurig afspelen',
    repeat: 'Herhalen',
    lyrics: 'Songtekst',
    queue: 'Hierna',
    search: 'Zoeken',
    findInPlaylist: 'De afspeellijst doorzoeken (op de pagina)',
    goLibrary: 'Ga naar de bibliotheek',
    goQueue: 'Ga naar wachtrij',
    close: 'Speelt nu sluiten',
    help: 'Sneltoetsen tonen',
  },
  auth: {
    signInTitle: 'Aanmelden bij Crately',
    signInBody: 'Meld je aan met je gebruikersnaam en wachtwoord.',
    signInBodyOidcOnly: 'Meld je aan via je identiteitsprovider.',
    username: 'Gebruikersnaam',
    password: 'Wachtwoord',
    signIn: 'Aanmelden',
    oidcSignIn: 'Doorgaan met identiteitsprovider',
    or: 'of',
    oidcFailed:
      'Aanmelden via de identiteitsprovider is mislukt. Probeer het opnieuw.',
    wrongPassword: 'Onjuiste gebruikersnaam of wachtwoord',
    tooMany: 'Te veel pogingen. Wacht een paar minuten en probeer het opnieuw.',
    forgotHint:
      'Beheerderswachtwoord vergeten? Voer ‘python main.py auth-reset’ uit op de server.',
    noticeTitle: 'Crately heeft nu gebruikersaccounts',
    noticeBody:
      'Iedereen meldt zich nu aan met een gebruikersnaam en wachtwoord. Beheerders kunnen accounts toevoegen via Instellingen → Gebruikers. Meld je aan met:',
    noticeKeptPassword: 'het wachtwoord dat je eerder hebt ingesteld',
    noticeChange: 'Wijzig daarna het wachtwoord via Instellingen → Algemeen.',
    noticeOk: 'Begrepen',
  },
  companion: {
    title: 'Spotify-medewerker',
    hint:
      'Laat horloges volgen je eigen versie van Spotify\'s persoonlijke mixen (Daily Mix, Discover Weekly, stemmingsmixen...), niet de generische die Crately ziet uitgeschreven. De metgezel is een browser extensie die leest ze in een browser die je bent aangemeld in Spotify in, op je computer of in een browser container op je server. Je Spotify-aanmelder blijft in die browser.',
    enable: 'Lees persoonlijke mixen met de metgezel',
    enableHint:
      'Persoonlijke mixen worden nooit uitgeschreven: als de metgezel ze niet kan lezen, wachten ze.',
    status: 'Status',
    status_off: 'Uit',
    status_never_connected: 'Wachten op de extensie',
    status_ready: 'Klaar',
    status_signed_out: 'Ondertekend uit Spotify',
    status_no_player: 'Geen Spotify-tabblad',
    status_other_account: 'Een andere account',
    status_away: 'Niets gehoord van',
    status_error: 'Er is iets misgegaan.',
    signedInAs: 'Aangemeld als {name}',
    lastSeen: 'laatste check-in {when}',
    counts: '{mixes} personal mixes · {due} due · {reads} lees vandaag',
    readingNow: '{name} aan het lezen...',
    nextSlot: 'Volgende slot: {name}, {time}',
    otherAccount:
      'De browser van de metgezel is aangemeld in {name}, niet {expected}. Je persoonlijke mix horloges zijn in de wacht totdat u zich weer aanmelden, of schakel hier.',
    useAccount: 'Lees in plaats daarvan voor {name}',
    slots: 'Tijdslots',
    slotsHint:
      'Mixes worden alleen gelezen in deze slots, een voor een en verspreid over de sleuf. Stoelen is hoeveel mixen een sleuf kan lezen.',
    slotName: 'Naam',
    slotNamePlaceholder: 'Slot {n}',
    start: 'Van',
    end: 'Tot',
    seats: 'Stoelen',
    days: 'Dagen',
    removeSlot: 'Deze sleuf verwijderen',
    addSlot: 'Een tijdslot toevoegen',
    seatsUsed: 'Nu openen: {used} van {seats} stoelen gebruikt',
    kind_daily: 'Dagelijkse mixen',
    kind_weekly: 'Ontdek Wekelijkse en Vrijgave Radar',
    kind_mixes: 'Andere mengsels en radio\'s',
    problemDays: 'Kies tenminste één dag.',
    problemKinds: 'Kies tenminste één soort mix.',
    problemTimes: 'Begin en einde moeten verschillen.',
    minGap: 'Kortste kloof tussen lezen',
    minGapHint: 'Seconden (20 tot 3600).',
    awayAlert: 'Vertel het me nadat het stil is geweest voor',
    awayAlertHint:
      'Uren. Verzonden als een Spotify metgezel notificatie (Instellingen > Notificaties), zoals sign-outs, account switches en wanneer het terug is.',
    save: 'Opslaan',
    saved: 'Opgeslagen',
    download: 'Download de metgezel',
    downloadHint:
      'De browserextensie als ZIP, met het adres van deze server en een nieuwe sleutel erin (vermeld onder Paired apps, waar je het kunt herroepen). Houd het privé. Laad de niet-geritste map in Chrome, Brave of Rand (Extensions > Developer mode > Uitgepakt laden), of in een browser container op je server.',
    guide: 'Hulplijn instellen',
    badgeYours: 'Je versie',
    badgeYoursHint:
      'Een Spotify mix gemaakt voor één luisteraar, gelezen door de Spotify metgezel als je versie.',
    badgeHeld: 'In de wacht',
    badgeHeldHint:
      'Een Spotify mix gemaakt voor één luisteraar. De Spotify metgezel kan het nu niet lezen, dus het wacht: zie Instellingen > Apps > Spotify metgezel.',
    agent: 'Instellen met een AI agent',
    agentHint:
      'Instructies voor een AI agent op je server (Hermes, OpenClaw, Claude Code...) om de metgezel te installeren in een browser daar, een browser container of een hoofdloze Chroom, en controleren of het werkt. Ze hebben een privé-link die werkt voor een dag: de agent downloadt de extensie met het en ziet hoe het gaat. Je nog steeds aanmelden bij Spotify zelf; de agent wordt verteld nooit om je wachtwoord te vragen.',
    agentAddress: 'Adres dat de browser zal gebruiken',
    agentAddressHint:
      'Optioneel. Laat leeg voor het adres van deze pagina. Gebruik vanuit een container het netwerkadres van de server, niet localhost.',
    agentMake: 'Maak instructies',
    agentReady:
      'Plak dit in je AI agent. De link werkt tot {time}; houd het privé.',
    agentCopy: 'Kopiëren',
    agentCopied: 'Gekopiëerd',
  },
  aurral: {
    title: 'Aurral',
    hint:
      'Laat Aurral muziek downloaden via Crately. Optioneel: er verandert niets totdat je het aanzet.',
    enable: 'Laat Aurral downloaden door Crately',
    enableHint:
      'Aurral\'s Crately plugin kan dan hier zoeken en liedjes en albums te krijgen. De downloads gaan naar een map van hun eigen, niet je bibliotheek, en worden verwijderd zodra Aurral ze heeft.',
    key: 'Sleutel voor Aurral',
    keyHint:
      'Plak het in de instellingen van de Crately-plugin in Aurral, met het adres van deze server. Het wordt weergegeven onder Paired-apps, waar je het kunt intrekken.',
    makeKey: 'Maak een sleutel',
    plugin: 'De Aurral-plugin',
    keyOnce: 'Kopieer het nu: het wordt niet meer getoond.',
    copy: 'Kopiëren',
    copied: 'Gekopiëerd',
  },
  apps: {
    serverGroup: 'Deze server',
    serverGroupHint: 'Zo zien de Crately-apps deze server.',
    serverName: 'Servernaam',
    serverNameHint:
      'Deze naam verschijnt in apps en bij het zoeken naar servers op je netwerk.',
    serverId: 'Server-ID {id}',
    save: 'Opslaan',
    saved: 'Opgeslagen',
    devicesGroup: 'Gekoppelde apps',
    devicesGroupHint:
      'Telefoons en andere apparaten die je bibliotheek kunnen afspelen.',
    deviceCount: {
      one: '{count} app gekoppeld',
      other: '{count} apps gekoppeld',
    },
    externalAccess: 'Externe toegang',
    externalAccessHint:
      'Gebruik voor het koppelen van je telefoon het HTTPS-adres van je reverse proxy, tunnel of privénetwerk. Laat het veld leeg om het huidige browseradres te gebruiken.',
    externalUrl: 'Extern HTTPS-adres',
    pair: 'Telefoon koppelen',
    revoke: 'Ontkoppelen',
    revokeTitle: '{name} ontkoppelen?',
    revokeBody:
      'De app verliest meteen toegang. Om weer toegang te krijgen, moet je de app opnieuw koppelen.',
    lastSeen: 'gezien {when}',
    signOutEverywhere: 'Overal uitloggen',
    signOutEverywhereButton: 'Overal uitloggen',
    signOutEverywhereTitle: 'Overal uittekenen?',
    pairTitle: 'Telefoon koppelen',
    pairBody:
      'Kies ‘Code scannen’ in de Crately-app en richt de camera op de QR-code.',
    qrLabel: 'QR-code om te koppelen',
    orTypeCode: 'of type deze code',
    expiresIn: 'Vervalt in {time}',
    paired: '{name} is gekoppeld',
    pairExpired: 'Deze code is verlopen.',
    newCode: 'Nieuwe code',
    devicesGroupAdminHint:
      'Telefoons en andere apparaten die de bibliotheek kunnen afspelen, voor alle gebruikers. Apps die je koppelt, horen bij jouw account.',
    ownedBy: 'Van {name}',
    signOutGroup: 'Afmelden',
    signOutEverywhereHint:
      'Verwijdert elke app van je en tekent elke browser die je hebt aangemeld, deze ook.',
    signOutEverywhereBody:
      'Je gekoppelde apps moeten weer gekoppeld worden, en je zult je opnieuw moeten aanmelden in elke browser.',
    androidGroup: 'Crately voor Android',
    androidHint:
      'Een app die direct vanaf deze server je bibliotheek bekijkt en afspeelt.',
    androidBody:
      'Scan een code op deze pagina om de app te koppelen. Daarna kun je door je bibliotheek bladeren, muziek in originele of lagere kwaliteit afspelen, nummers offline bewaren en naar een Chromecast casten. Op deze pagina beheer je de servernaam en gekoppelde apparaten.',
    androidUnreleased:
      'Er is nog geen versie gepubliceerd: de app is nog in ontwikkeling, dus er is voorlopig niets te installeren.',
    androidRepo: 'Zie de repository',
    iosGroup: 'Crately voor iOS',
    iosHint:
      'Een iPhone- en iPad-app die je bibliotheek rechtstreeks vanaf deze server bekijkt en afspeelt.',
    iosBody:
      'Meld je aan met je account of koppel de app met een code op deze pagina. Blader door je bibliotheek, speel muziek af, sla nummers offline op en bedien de speler vanaf het vergrendelscherm.',
    iosRepo: 'Zie de repository',
  },
  replace: {
    menu: 'Audio vervangen...',
    title: 'Geluid vervangen',
    body:
      'Verkeerde nummer of versie? Kies de juiste. Het bestand houdt zijn naam, tags, cover en teksten, en blijft in zijn afspeellijsten.',
    current: 'Nu',
    search: 'Zoeken',
    searchHint: 'Of plak een YouTube, YouTube Music of SoundCloud link.',
    searchButton: 'Zoeken',
    results: 'Te kiezen versies uit',
    none: 'Probeer andere woorden, of plak een link.',
    open: 'Openen op YouTube om te controleren',
    confirm: 'Geluid vervangen',
    running: 'De audio vervangen...',
    done: 'Audio vervangen',
    failed: 'Kon de audio niet vervangen',
    handReplaced:
      'Je hebt deze audio met de hand vervangen op {date}. Downloads verlaten dit bestand zoals het is.',
    unprotect: 'Laat downloads het vervangen',
    unprotected: 'Downloads kunnen dit bestand opnieuw vervangen',
    uploading: 'Het bestand uploaden...',
    fileTitle: 'Of gebruik een bestand van je apparaat',
    fileHint:
      'Een bestand in het eigen formaat ({format}) wordt gebruikt zoals het is. Andere audiobestanden (MP3, FLAC, M4A, WAV...) worden omgezet naar {format}.',
    fileChoose: 'Een bestand kiezen...',
    fileOther: 'Een ander bestand kiezen...',
    fileConverted: 'Omgezet naar {format}',
    source: {
      'youtube-music': 'YouTube Music',
      youtube: 'YouTube',
      link: 'Verband',
    },
  },
  backup: {
    title: 'Backups',
    hint:
      'Instellingen, elk horloge met zijn opties, en een lijst van elk nummer in de bibliotheek (kunstenaar, titel, album, waar het vandaan kwam). Niet de muziekbestanden: als die verloren zijn gegaan, weet een gerestaureerde installatie welke nummers het had en downloadt ze opnieuw.',
    schedule: 'Automatische back-ups',
    scheduleHint:
      'De nieuwste {keep} back-ups worden bewaard. Een nieuwe wordt geschreven en gecontroleerd voordat de oudste wordt verwijderd.',
    every0: 'Uit',
    every24: 'Dagelijks',
    every72: 'Elke 3 dagen',
    every168: 'Per week',
    saved: 'Opgeslagen reservekopieën',
    savedHint:
      'Bewaarde in de backups map naast instellingen.json. Download er een om een kopie van deze server te houden. Het bevat je instellingen zoals ze zijn, wachtwoorden en API sleutels inbegrepen: houd het privé.',
    now: 'Achteruit nu.',
    done: 'Reservekopie opgeslagen',
    failed: 'De laatste back-up is mislukt: {error}',
    none: 'Nog geen back-ups.',
    counts: 'Horloges: {watches} · Songs: {songs} · {size}',
    download: 'Downloaden',
    restore: 'Herstellen',
    fromFile: 'Een back-upbestand herstellen',
    fromFileHint:
      'Laad een back-up van deze of een andere Crately, bijvoorbeeld in een nieuwe installatie. Horloges die deze installatie al heeft laten staan.',
    part_settings: 'Instellingen',
    part_watches: 'horloges',
    part_songs: 'Nummers uit de bibliotheek opnieuw downloaden ontbreekt',
    chooseFile: 'Kies een reservekopiebestand...',
    confirmTitle: 'Deze back-up herstellen?',
    confirmBody:
      'Dit brengt terug: {parts}. Je huidige instellingen worden vervangen door de backups.',
    restored: 'Reservekopie hersteld',
    resultSettings: 'Instellingen hersteld',
    resultWatches: '{added} horloges toegevoegd, {present} al hier',
    resultSongs: '{missing} nummers ontbreken, {queued} wachtrij voor download',
    resultNoSongs: 'Er ontbraken geen nummers',
  },
  notify: {
    title: 'Kennisgevingen',
    hint:
      'Berichten over lange taken en downloads, verzonden naar Discord, ntfy, Gotify of een webhook. Uit totdat je het aanzet. Berichten zijn in het Engels.',
    enabled: 'Meldingen versturen',
    enabledHint:
      'De hoofdschakelaar. Elk kanaal hieronder heeft ook zijn eigen.',
    progressEvery: 'Vooruitgangsupdates',
    progressEveryHint:
      'Hoe vaak een lopende taak wordt bijgewerkt. Op Discord wordt een bericht per taak bewerkt; andere kanalen krijgen een lijn op elk kwartaal.',
    channel_discord: 'Discord',
    channel_discordHint:
      'Een webhook posts naar één kanaal. Een bot posts ook en beantwoordt ook commando\'s zoals /status.',
    channel_ntfy: 'ntfy',
    channel_ntfyHint:
      'Push meldingen naar de ntfy app, op ntfy.sh of je eigen server.',
    channel_gotify: 'Gotify',
    channel_gotifyHint: 'Push meldingen naar je Gotify server.',
    channel_webhook: 'Webhook',
    channel_webhookHint:
      'Een JSON POST naar elk adres. Een Apprise API /notify adres werkt zoals het is.',
    channelOn: 'Dit kanaal gebruiken',
    discordMode: 'Hoe Crately verbinding maakt',
    discordModeHint:
      'Webhook: alleen verzenden. Bot: commando\'s versturen en beantwoorden; een bot van de Discord Developer Portal nodig heeft die op je server is uitgenodigd.',
    modeWebhook: 'Webhook (alleen verzenden)',
    modeBot: 'Bot (verzenden + commando\'s)',
    webhookUrl: 'Webhook-URL',
    webhookUrlHint:
      'Discord: kanaalinstellingen → Integraties → Webhooks → Kopieer webhook URL. Gehield op de server; het wordt nooit meer getoond.',
    botToken: 'Bot token',
    botTokenHint:
      'Discord Developer Portal → je toepassing → Bot → Reset token. Gehield op de server; het wordt nooit meer getoond.',
    channelId: 'Kanaal-ID',
    channelIdHint:
      'Waar de bot berichten en antwoorden. In Discord, zet Developer Mode, dan met de rechtermuisknop op het kanaal → Kopieer kanaal ID.',
    commands: 'Antwoordopdrachten',
    commandsHint:
      'De commando\'s alleen lezen: niemand in Discord kan starten, stoppen of iets veranderen in Crately.',
    allowedUsers: 'Toegestaan gebruikers',
    allowedUsersHint:
      'Discord-gebruikers-ID\'s die de commando\'s kunnen gebruiken, gescheiden door spaties. Leeg: iedereen in het kanaal.',
    botState: 'Bot',
    bot_off: 'Uit',
    bot_connecting: 'Verbinden...',
    bot_connected: 'Verbonden',
    bot_error: 'Gestopt',
    invite: 'Nodig de bot uit naar je server',
    commandList: 'Commando\'s die je in het kanaal kunt verzenden:',
    server: 'Server',
    topic: 'Onderwerp',
    topicHint:
      'Iedereen die het onderwerp kent kan het lezen op een publieke server: kies iets moeilijk te raden.',
    accessToken: 'Toegangspenning',
    optional: 'Facultatief.',
    appToken: 'App token',
    appTokenHint:
      'Gotify → Apps → Toepassing maken. Op de server gehouden; het wordt nooit meer getoond.',
    genericHint:
      'Op de server gehouden; het wordt nooit meer getoond. Het lichaam heeft titel, lichaam, type, gebeurtenis en velden.',
    what: 'Wat te verzenden',
    whatHint:
      'Kies de taken, welke momenten van hen, en de andere gebeurtenissen.',
    group_tasks: 'Taken',
    group_phases: 'Wanneer',
    group_events: 'Andere gebeurtenissen',
    task_doctor: 'Dokter',
    task_upgrade: 'Bibliotheek upgrade (cover art, lyrics, tags)',
    task_ratings: 'Waarderingen van sterren',
    task_wanted: 'Gezocht inhaalactie',
    task_backup: 'Backups',
    phase_start: 'Gestart',
    phase_progress: 'Voortgang',
    phase_finish: 'Voltooid',
    phase_fail: 'Mislukt',
    event_download_failed: 'Downloaden is mislukt',
    event_download_done: 'Nummers gedownload',
    event_new_releases: 'Nieuwe releases gevonden',
    event_watch_done: 'Downloads bekijken',
    event_spotify_companion:
      'Spotify metgezel: uitgeschreven, andere rekening, rustig of terug',
    event_slskd_outage: 'slskd off Soulseek: downloads gepauzeerd of hervat',
    event_ytdlp:
      'yt-dlp: YouTube-downloads zijn defect of werken opnieuw, bijgewerkt, bijgewerkt',
    event_youtube_cookies: 'YouTube cookies aangemeld, of een aanmeld gezocht',
    event_watch_failing: 'Een horloge kan niet worden gelezen of werkt weer',
    event_disk_space: 'Schijf bijna vol: downloads gepauzeerd of hervat',
    event_spotify:
      'Spotify heeft zijn speler veranderd: zelf gemaakt, of gebroken',
    test: 'Test',
    testHint:
      'Stuurt nu één bericht met wat hierboven is ingevuld, opgeslagen of niet.',
    sendTest: 'Test versturen',
    testSent: 'Testbericht verzonden',
    testFailed: 'De test is mislukt: {error}',
    lastError: 'Het laatste bericht is mislukt: {error}',
    secretSaved: 'Opgeslagen (type te vervangen)',
    remove: 'Verwijderen',
    save: 'Notificaties opslaan',
    saved: 'Opgeslagen meldingen',
    unsaved: 'Niet opgeslagen wijzigingen',
  },
  port: {
    label: 'Serverpoort',
    hint:
      'De poort waarop Crately luistert. De wijziging gaat in bij de volgende start of meteen met Opslaan en opnieuw starten.',
    locked:
      'De interne luisterpoort wordt ingesteld via {source}. Gebruik bij Docker de poortkoppeling in Dockge om het externe poortnummer te wijzigen.',
    save: 'Opslaan',
    saveRestart: 'Opslaan en opnieuw starten',
    listening: 'Luisteren op poort {port}',
    nextStart: 'volgende start: {port}',
    saved: 'Port {port} opgeslagen voor de volgende start',
    invalid: 'Gebruik een poort van {min} naar {max}',
    dockerWarning:
      'Crately draait in Docker: verander de port mapping naar dezelfde poort (poorten: NIEUW:NIEUW) en maak de container opnieuw aan, of gebruik network_mode: host - anders wordt Crately onbereikbaar. DOWNTIFY_PORT zet de oude poort terug.',
    proxyWarning:
      'Je bereikt Crately via een ander adres (een omgekeerde proxy of port mapping): richt het ook op de nieuwe poort.',
    confirmTitle: 'Herstarten op poort {port}?',
    confirmBody:
      'Downloads in uitvoering worden gestopt, en elke pagina en app opnieuw verbinding op de nieuwe poort.',
    restartingTitle: 'Herstarten op poort {port}',
    restartingBody:
      'Wachten tot Crately terugkomt... Deze pagina opent het nieuwe adres zelf.',
    unreachable:
      'Crately heeft nog geen antwoord gegeven op de nieuwe poort. Probeer het nieuwe adres of controleer de logs van de server.',
    openNew: 'Crately start opnieuw op. Open het op het nieuwe adres:',
  },
  account: {
    title: 'Account',
    hint: 'Wie is aangemeld bij deze browser.',
    roleAdmin: 'Beheerder',
    roleUser: 'Gebruiker',
    signOut: 'Afmelden',
    defaultPasswordWarning:
      'U gebruikt nog steeds het standaard wachtwoord. Wijzig het hieronder zodat niemand anders zich kan aanmelden als je.',
    username: 'Gebruikersnaam',
    usernameHint:
      '3 tot 32 letters, cijfers, punten, streepjes of onderstrepingen.',
    password: 'Wachtwoord',
    passwordHint: 'Tenminste {count} karakters.',
    currentPassword: 'Huidig wachtwoord',
    newPassword: 'Nieuw wachtwoord',
    confirmPassword: 'Het nieuwe wachtwoord herhalen',
    passwordsDiffer: 'De nieuwe wachtwoorden komen niet overeen',
    wrongCurrentPassword: 'Het huidige wachtwoord is fout',
    passwordSaved: 'Wachtwoord gewijzigd',
    saved: 'Opgeslagen',
    needsAdmin: 'Alleen een admin kan dat doen',
    defaultPasswordTitle: 'Het standaard wachtwoord wijzigen',
    defaultPasswordBody:
      '{name} is aangemeld met het standaard wachtwoord, dat iedereen die Crately kent weet. Wijzig het in Instellingen → Algemeen.',
    later: 'Later',
    changePassword: 'Wachtwoord wijzigen',
  },
  visibility: {
    hide: 'Verbergen voor gebruikers',
    show: 'Aan gebruikers tonen',
    hiddenShort: 'Verborgen',
    hidden: {
      one: 'Verborgen voor gebruikers',
      other: '{count}-items verborgen voor gebruikers',
    },
    shown: {
      one: 'Aan gebruikers getoond',
      other: '{count}-items getoond aan gebruikers',
    },
    hiddenBy: {
      track: 'Verborgen voor gebruikers',
      album: 'Verborgen van gebruikers met zijn album',
      artist: 'Verborgen voor gebruikers met zijn artiest',
    },
    title: 'Verborgen voor gebruikers',
    hint:
      'Iedereen ziet elk nummer dat gedownload is. Wat je hier verbergt blijft buiten wat gebruikers zien; beheerders zien nog steeds alles. Verberg nummers, albums of artiesten uit de Bibliotheek.',
    none:
      'Niets is verborgen. Verberg je voor gebruikers op een lied, album of artiest in de bibliotheek.',
    group: {
      artists: 'Artiesten',
      albums: 'Albums',
      tracks: 'Nummers',
    },
  },
  users: {
    title: 'Gebruikers',
    hint:
      'Wie kan zich aanmelden bij deze server. Beheerders kunnen alles veranderen; gebruikers kunnen luisteren, zoeken, downloaden en hun eigen account wijzigen.',
    count: {
      one: '{count}-gebruiker',
      other: '{count}-gebruikers',
    },
    add: 'Gebruiker toevoegen',
    you: 'Jij',
    edit: '{name} bewerken',
    delete: '{name} verwijderen',
    everyoneGroup: 'Iedereen',
    signOutAll: 'Iedereen uittekenen',
    signOutAllHint:
      'Verwijdert elke app en tekent elke browser, van elke gebruiker - de jouwe ook.',
    signOutAllTitle: 'Iedereen uitschrijven?',
    signOutAllBody:
      'Elke gebruiker moet zich opnieuw aanmelden en zijn apps opnieuw koppelen.',
    editTitle: '{name} bewerken',
    addTitle: 'Een gebruiker toevoegen',
    newPassword: 'Nieuw wachtwoord',
    newPasswordHint:
      'Laat leeg om de huidige te behouden. Een nieuw wachtwoord signeert ze uit hun browsers.',
    role: 'Rol',
    roleAdminHint:
      'Alles: elke instelling, elke gebruiker en het activiteitenlogboek.',
    roleUserHint:
      'Luisteren, zoeken, downloaden en dergelijke; in Instellingen alleen Algemeen, Apps en Over.',
    lastSignIn: 'ondertekend in {when}',
    neverSignedIn: 'nooit aangemeld',
    defaultPassword: 'standaard wachtwoord',
    tracksStat: {
      one: '{count} nummer',
      other: '{count} nummers',
    },
    likesStat: {
      one: '{count} zoals',
      other: '{count} houdt van',
    },
    playlistsStat: {
      one: '{count}-afspeellijst',
      other: 'Afspeellijsten van {count}',
    },
    trafficStat: 'in {down} · uit {up}',
    usageTotal: 'Bibliotheektotaal',
    deleteTitle: '{name} verwijderen?',
    deleteBody:
      'Hun apps zijn ongepaard en hun browsers uitgeschreven. Hun bestanden blijven in de bibliotheek; hun lievelingen, afspeellijsten en horloges gaan mee.',
    deleteConfirm: 'Verwijderen',
  },
  activity: {
    nowTitle: 'Nu aan het spelen',
    nowHint:
      'Wat elke browser en app wordt afgespeeld. Updates om de paar seconden.',
    nowEmpty: 'Er is nu niets aan de hand.',
    paused: 'Gepauzeerd',
    logTitle: 'Historie',
    logHint:
      'Wat iedereen deed: sign-ins, liedjes gespeeld, downloads, veranderingen. 90 dagen bewaard.',
    filterUser: 'Gebruiker',
    filterKind: 'Wat?',
    logEmpty: 'Nog niets hier.',
    someone: 'Iemand',
    more: 'Meer tonen',
    allUsers: 'Elke gebruiker',
    allKinds: 'Alles',
    kinds: {
      login: 'Aanmelden',
      login_failed: 'Fout bij aanmelden',
      logout: 'Afmelden',
      playback: 'Afgespeelde nummers',
      download: 'Downloads',
      like: 'Houdt ervan.',
      unlike: 'In tegenstelling tot',
      delete: 'Verwijderde bestanden',
      audio_replaced: 'Audio vervangen',
      album_compilation: 'Compilaties gemarkeerd',
      lyrics_offset: 'Teksttijd aangepast',
      library_hidden: 'Items verborgen voor gebruikers',
      library_shown: 'Aan gebruikers getoonde items',
      device_paired: 'Apps gekoppeld',
      device_unpaired: 'Apps ongepaard',
      user_created: 'Gebruikers toegevoegd',
      user_updated: 'Gebruikers gewijzigd',
      user_deleted: 'Gebruikers verwijderd',
      password_changed: 'Wachtwoorden gewijzigd',
      settings_changed: 'Instellingen gewijzigd',
    },
    did: {
      login: 'ondertekend in',
      login_failed: 'kon niet aanmelden (fout wachtwoord)',
      logout: 'uitgeschreven',
      playback: 'gespeeld {what}',
      download: '{what} gedownload',
      like: 'vond {what} leuk',
      unlike: 'anders dan {what}',
      delete: '{what} verwijderd',
      audio_replaced: 'vervangen van de audio van {what}',
      album_compilation:
        'veranderd of {what} een diverse artiesten compilatie is',
      lyrics_offset: 'aangepast de tekst timing van {what}',
      library_hidden: '{what} verborgen voor gebruikers',
      library_shown: '{what} aan gebruikers tonen',
      device_paired: 'gekoppeld {what}',
      device_unpaired: 'unpaired {what}',
      user_created: 'gebruiker {what} toegevoegd',
      user_updated: 'gebruiker {what} wijzigen',
      user_deleted: 'verwijderde gebruiker {what}',
      password_changed: 'het wachtwoord van {what} wijzigen',
      settings_changed: 'veranderde instellingen: {what}',
    },
  },
  discover: {
    title: 'Ontdekken',
    subtitle:
      'Artiesten die je nog niet hebt, gekozen uit je bibliotheek en wat je speelt.',
    refresh: 'Vernieuwen',
    hiddenButton: 'Verborgen kunstenaars ({count})',
    emptyLibraryTitle: 'Er is nog niets om mee door te gaan.',
    emptyLibraryBody:
      'Discover suggereert artiesten op basis van die in je bibliotheek. Download eerst wat muziek.',
    findMusic: 'Muziek zoeken',
    failed: 'Kon suggesties niet laden',
    noneTitle: 'Geen nieuwe suggesties',
    noneBody:
      'Elke kunstenaar die wordt voorgesteld voor je bibliotheek is al in het of verborgen. Download of speel meer om nieuwe te krijgen.',
    partial:
      'Sommige van je artiesten kon nu niet worden gecontroleerd, dus deze lijst is korter dan normaal. Probeer het later nog eens.',
    because: 'Omdat je {names} leuk vindt.',
    moreFor: 'Meer opties voor {name}',
    findSongs: 'Nummers zoeken',
    openDeezer: 'Openen op Deezer',
    notInterested: 'Geen interesse',
    hidden: '{name} zal niet opnieuw worden voorgesteld',
    undo: 'Ongedaan maken',
    actionFailed: 'Er is iets misgegaan.',
    hiddenTitle: 'Verborgen kunstenaars',
    hiddenBody: 'Deze kunstenaars worden nooit voorgesteld in Discover.',
    hideByName: 'Een artiest verbergen',
    hideByNamePlaceholder: 'Naam artiest',
    hide: 'Verbergen',
    unhide: 'Opnieuw tonen',
    hiddenEmpty: 'Geen verborgen artiesten.',
    listensBody:
      'Luisteren naar een nummer telt in de richting van Discover eenmaal de helft ervan (of vier minuten) heeft gespeeld.',
    clearListens: 'Afluistergeschiedenis wissen',
    clearListensTitle: 'Een duidelijke luistergeschiedenis?',
    clearListensBody:
      'Ontdek vergeet wat je hebt gespeeld. Je bibliotheek en graag liedjes blijven zoals ze zijn.',
    listensCleared: 'Luistergeschiedenis is gewist',
    artistsTitle: 'Artiesten voor u',
    showAll: 'Alles tonen ({count})',
    showLess: 'Minder tonen',
    albumsTitle: 'Albums voor jou',
    albumsBody:
      'Het bekendste album van artiesten die je misschien wel leuk vindt.',
    moreAlbumsTitle: 'Meer van je kunstenaars',
    moreAlbumsBody:
      'Populaire albums van artiesten die je al hebt, nog niet in je bibliotheek.',
    playlistsTitle: 'Speellijsten voor u',
    playlistsBody:
      'De bekendste nummers van artiesten die je misschien leuk vindt, in de ‘100%’-lijsten van Deezer en de ‘This Is’-lijsten van Spotify.',
    onPlatform: 'Op {name}',
    essentialsOf: 'De essentie van {name}',
    collectionsFailed:
      'Albums en afspeellijsten konden nu niet geladen worden. Probeer het later nog eens.',
    poweredBy:
      'Artiesten komen van Deezer... soortgelijke artiesten; albums van Deezer en Spotify; afspeellijsten van elk.',
  },
  podcasts: {
    title: 'Podcasts',
    subtitle:
      'Abonneer je op een show en de nieuwe afleveringen downloaden op hun eigen.',
    addTitle: 'Podcast toevoegen',
    addBody:
      'Plak een RSS-feed-URL, een Spotify-show of afleveringslink, of typ een naam om te zoeken.',
    findPlaceholder: 'RSS-feed, Spotify-link of een shownaam',
    find: 'Zoeken',
    noResults: 'Geen shows gevonden',
    findFailed: 'Die link of zoekopdracht werkte niet. Probeer het opnieuw.',
    alreadySubscribed: 'Je bent al ingeschreven voor deze show.',
    keep: 'Houden',
    retentionAll: 'Elke nieuwe aflevering',
    retentionCount: {
      one: 'Laatste aflevering',
      other: 'Laatste afleveringen van {count}',
    },
    subscribe: 'Abonneren',
    subscribed: 'Geplaatst aan {name}',
    emptyTitle: 'Nog geen podcasts',
    emptyBody:
      'Schrijf je in op een show hierboven en de afleveringen verschijnen hier.',
    kicker: 'Podcast',
    notFound: 'Deze show is niet langer ingeschreven op',
    noEpisodesTitle: 'Nog geen afleveringen',
    noEpisodesBody: 'Crately controleert deze feed volgens zijn eigen schema.',
    download: 'Aflevering downloaden',
    downloadFailed: 'De aflevering kon niet worden gedownload',
    played: 'Afgespeeld',
    markPlayed: 'Markeren als afgespeeld',
    markUnplayed: 'Markeren als niet afgespeeld',
    removeDownload: 'Download verwijderen',
    resumeAt: 'Hervatten bij {time}',
    unsubscribe: 'Abonnement opzeggen',
    unsubscribeKeepFiles: 'Afmelden, gedownloade afleveringen behouden',
    skipBack: 'Terug 15 seconden',
    skipForward: '30 seconden vooruit',
    playbackSpeed: 'Afspeelsnelheid',
  },
  confirm: {
    stopWatchingManyTitle: {
      one: 'Stop met kijken naar {count} horloge?',
      other: 'Stop met kijken naar {count} horloges?',
    },
    deleteTrackTitle: '{title} verwijderen?',
    deleteTracksTitle: '{count}-sporen verwijderen?',
    deleteTracksBody:
      'De bestanden worden verwijderd van de schijf. Afspeellijsten die ze bevatten worden bijgewerkt.',
    deletePlaylistTitle: 'De afspeellijst ‘{name}’ verwijderen?',
    deletePlaylistBody:
      'De tracks worden verwijderd van de schijf met inbegrip van die andere afspeellijsten ook gebruik maken van de M3U-bestand.',
    deleteManualPlaylistBody:
      'De afspeellijst is verwijderd. De nummers blijven in je bibliotheek.',
    clearQueueTitle: 'De wachtrij ontruimen?',
    clearQueueBody:
      'Wachtende en voltooide items worden verwijderd uit de lijst. Gedownloade bestanden blijven.',
    stopWatchingTitle: 'Stop met kijken naar {name}?',
    stopWatchingBody: 'Gedownloade nummers blijven in je bibliotheek.',
    removeEpisodeTitle: 'De download van {name}?',
    removeEpisodeBody:
      'Het zal niet opnieuw automatisch worden gedownload . . download het opnieuw op elk moment van de show pagina.',
    unsubscribeTitle: 'Afmelden voor {name}?',
    unsubscribeBody: 'Zijn gedownloade afleveringen worden ook verwijderd.',
    unsubscribeKeepBody:
      'Gedownloade afleveringen blijven; alleen het abonnement wordt verwijderd.',
    removeArtistPhotoTitle: '{name}s foto verwijderen?',
    removeArtistBannerTitle: '{name}s banner verwijderen?',
    removeArtistArtBody:
      'Dit verwijdert alleen het opgeslagen afbeeldingsbestand, niets anders wordt beïnvloed.',
  },
  toast: {
    playingNext: {
      one: 'Volgende spelen',
      other: '{count} nummers spelen volgende',
    },
    addedToQueue: {
      one: 'Aan wachtrij toegevoegd',
      other: '{count}-tracks toegevoegd aan wachtrij',
    },
    deleted: {
      one: 'Track verwijderd',
      other: '{count}-tracks verwijderd',
    },
    releasedShared: {
      one:
        '{count} lied blijft in de gedeelde bibliotheek (iemand anders heeft het ook gedownload)',
      other:
        '{count} nummers blijven in de gedeelde bibliotheek (iemand anders heeft ze ook gedownload)',
    },
    deletePartial: {
      one: '{count}-bestand kon niet worden verwijderd',
      other: '{count}-bestanden konden niet worden verwijderd',
    },
    deleteFailed: 'Kon niet verwijderen',
    zipStarted: {
      one: 'Je download voorbereiden...',
      other: '{count}-tracks als ZIP aan het voorbereiden...',
    },
    zipFailed: 'Kon de ZIP niet voorbereiden',
    queuedTracks: {
      one: '{name} in de wachtrij',
      other: 'Wachtwoorden {count} tracks van {name}',
    },
    queuedMissing: {
      one: '{count} ontbreekt nummer in de wachtrij',
      other: '{count} in de wachtrij missende nummers',
    },
    playlistComplete: 'Er ontbreekt niets aan de afspeellijst',
    playlistDeleted: 'Verwijderde {name}',
    csvQueued: {
      one: '{count} track in de wachtrij van de CSV',
      other: '{count} tracks in de wachtrij van de CSV',
    },
    watching: '{name} bekijken',
    actionFailed: 'Er is iets misgegaan.',
  },
  source: {
    from: 'Gedownload van {source}',
  },
  doctor: {
    formatsTitle: 'Te converteren formaten',
    formatsHint:
      'Bibliotheek bestanden in formaten die je niet wilt, zoals FLACs van voordat je format regels werden ingesteld. Elk wordt een MP3 op je Downloads kwaliteit die de afspeellijsten neemt, houdt en horloges, zoals een dubbele merge doet.',
    formatsPick: 'Formaten',
    formatsPickHint:
      'Kies de formaten om naar te zoeken. Een verliesloos formaat (FLAC, WAV, AIFF, APE, WavPack) geconverteerd naar MP3 320 klinkt hetzelfde; een verliesloze (M4A, OGG, Opus) geconverteerd weer verliest een beetje.',
    formatsFind: 'Bestanden zoeken',
    formatsNone: 'Geen {formats} bestanden in de bibliotheek.',
    formatsFound: 'Bestanden in {formats}: {count}, {size} in totaal.',
    formatsEstimate: 'Zoals MP3 {bitrate}k: over {size}, sparen over {saved}.',
    formatsDuplicatesFirst:
      'Voeg eerst dubbele nummers samen, zodat elk nummer maar één keer geconverteerd wordt.',
    formatsListLabel: 'Bestanden om te converteren',
    formatsAbout: 'over {size}',
    formatsConvert: 'Omzetten naar MP3 {bitrate}k ({count})',
    formatsConvertTitle: 'Deze bestanden omzetten?',
    formatsConvertBody:
      'Bestanden om te converteren: {count}. Elk wordt een MP3 op {bitrate}k met dezelfde tags, cover en teksten, neemt de afspeellijsten, houdt en horloges, en het origineel gaat {where}. Dit kan een tijdje duren; je kunt stoppen tussen bestanden.',
    formatsConvertConfirm: 'Omzetten',
    formatsConverted: 'Converted: {count}. Opgeslagen: {saved}.',
    formatsStopped: 'Stopte en ging weg zoals ze waren: {count}.',
    formatsInTrash: 'De originelen zitten 30 dagen in de prullenbak.',
    formatsDeleted: 'De originelen zijn verwijderd.',
    formatsFailed: 'Kon niet worden omgezet, links als ze waren: {count}',
    broken: {
      title: 'Gebroken liedjes',
      hint:
        'Nummers die niet afspelen: lege bestanden, of bestanden die niet kunnen worden gelezen als audio, vaak wat een download gestopt part-way links. Elk kan opnieuw worden gedownload op de manier waarop elk nummer downloadt, en het nieuwe bestand neemt zijn afspeellijsten, houdt en horloges. Ook vindt de stukken onafgemaakte downloads links (.part, .ytdl, .webm).',
      find: 'Gebroken nummers zoeken',
      none: 'Geen gebroken liedjes.',
      found: 'Gebroken liedjes: {count}.',
      unknownNote:
        'Crately kan niet zeggen welk lied dit zijn (geen plaat, tags of artiest - naam titel), dus ze kunnen niet opnieuw worden gedownload: {count}.',
      reasonEmpty: 'leeg bestand',
      reasonUnreadable: 'niet leesbaar als audio',
      unknown: 'onbekend nummer',
      listLabel: 'Gebroken liedjes',
      again: 'Opnieuw downloaden ({count})',
      againTitle: 'Deze nummers opnieuw downloaden?',
      againBody:
        'Liedjes om opnieuw te downloaden: {count}. Elke downloads van je bronnen in je bestelling, het nieuwe bestand neemt de kapotte een-s afspeellijsten, houdt en horloges, en het gebroken bestand gaat {where}. Een lied dat niet download houdt zijn bestand zoals het was. Dit kan een tijdje duren; je kunt stoppen tussen nummers.',
      againConfirm: 'Opnieuw downloaden',
      replaced: 'Weer gedownload: {count}.',
      stopped: 'Stopte en ging weg zoals ze waren: {count}.',
      failed: 'Kon niet opnieuw worden gedownload, links als ze waren: {count}',
      leftovers: 'Restjes onafgemaakte downloads: {count} · {size}',
      leftoversNone: 'Geen restjes van onafgemaakte downloads.',
      leftoversRemove: 'Restjes verwijderen',
      leftoversTitle: 'Deze restjes verwijderen?',
      leftoversBody:
        'Bestanden te verwijderen voorgoed: {count} ({size}). Het zijn stukjes downloads die nooit voltooid (.part, .ytdl, .webm...), geen liedjes.',
      leftoversConfirm: 'Verwijderen',
      leftoversRemoved: 'Verwijderd: {count} · {size}.',
      badge: 'Te repareren: {count}',
      error: {
        missing: 'het bestand is weg',
        broken_plays: 'het speelt nu',
        broken_unknown: 'Crately kan niet zeggen welk nummer het is',
        broken_download_failed: 'Geen van je bronnen had het.',
      },
    },
    convertError: {
      missing: 'het bestand is weg',
      convert_failed: 'ffmpeg kon het niet lezen',
      convert_length: 'de MP3 kwam uit een andere lengte',
      convert_exists: 'een MP3 met die naam is er al',
      convert_no_ffmpeg: 'ffmpeg is niet geïnstalleerd',
      convert_trash: 'de muziek prullenbak dekt de map niet',
      convert_remove:
        'het origineel kon niet worden verwijderd, dus beide worden bewaard',
      dedupe_missing: 'het bestand is weg',
      dedupe_invalid: 'geen bibliotheekbestand',
      dedupe_replacement_pending: 'Vervang audio is nog steeds bezig met het',
    },
    title: 'Dokter',
    intro:
      'Nieuwere versies van Crately oplossen problemen vanaf dan, maar bestanden en afspeellijsten geschreven door een oudere versie houden de oude vorm. De Doctor vindt dat overgebleven toestand en reparaties wat het kan bewijzen is veilig.',
    checkup: 'Gezondheidscontrole',
    checkupHint:
      'Kijkt naar slskd restjes, dubbele nummers en afspeellijsten, en wat Navidrome laat zien. Verandert niets.',
    lastCheckup: 'Laatst gecontroleerd {when}',
    runCheckup: 'Gezondheidscontrole uitvoeren',
    stop: 'Stoppen',
    step: {
      convert: 'Bestanden worden omgezet...',
      convert_publish: 'Bijwerken van de bibliotheek...',
      broken_list: 'De bestanden van de bibliotheek tonen...',
      broken_read: 'Elk nummer controleren...',
      redownload: 'Opnieuw nummers downloaden...',
      leftovers_clean: 'Restjes verwijderen...',
      starting: 'Starten...',
      library: 'De bibliotheek lezen...',
      playlists: 'Afspeellijsten worden gelezen...',
      duplicates: 'Op zoek naar dubbele nummers...',
      monitor: 'Gecontroleerde afspeellijsten controleren...',
      navidrome: 'Navidrome vragen...',
      pausing: 'Wachten op het uitvoeren van downloads om af te maken...',
      listing: 'Map van slskd...',
      verifying: 'Geluid vergelijken met de bibliotheek...',
      deleting: 'Verwijderen...',
      navidrome_scan: 'Wachten op Navidrome om te herscannen...',
      dedupe_check: 'Ik controleer de kopieën...',
      dedupe_relink: 'Afspeellijsten verplaatsen, houdt en horloges...',
      dedupe_remove: 'De andere kopieën verwijderen...',
      merging: 'Speellijsten samenvoegen...',
    },
    slskdTitle: 'slskd-resten',
    slskdHint:
      'Oudere versies verlieten elk Soulseek bestand in de map slskd. Alleen een bestand waarvan de audio identiek is aan een bibliotheeknummer wordt ooit aangeboden voor verwijdering.',
    slskdLeftovers: 'Bestanden in de map slskd',
    slskdNotChecked: 'Doe de gezondheidscontrole om ze te tellen.',
    slskdInPlace:
      'De bestanden staan nog in de slskd map, dus het is een deel van de bibliotheek.',
    slskdFound: 'Geen bibliotheekliedjes: {files} · {size}',
    slskdCheck: 'Downloads pauzeren en controleren',
    slskdCheckTitle: 'slskd restjes controleren?',
    slskdCheckBody:
      'Downloads worden eerst gepauzeerd en het uitvoeren van degenen die mogen eindigen, zodat er niets wordt geschreven terwijl de bestanden worden vergeleken. Niets wordt verwijderd totdat u bevestigt.',
    queueHeld:
      'Downloads worden gepauzeerd terwijl u beslist. Ze hervatten zelf na een uur.',
    slskdKeepResume: 'Hou ze en hervat downloads',
    status: {
      verified: 'Identiek in de bibliotheek',
      different: 'Gelijkaardig, niet identiek',
      unmatched: 'Niet in de bibliotheek',
      unreadable: 'Onleesbaar',
      recent: 'Recent gewijzigd',
      missing: 'Weg',
    },
    slskdVerifiedHint:
      'Elk van deze heeft bit-identieke audio in de bibliotheek bestand weergegeven onder.',
    showMore: 'Meer tonen',
    slskdDelete: 'Dezelfde kopieën verwijderen ({files} · {size})',
    slskdDeleteTitle: 'De identieke kopieën verwijderen?',
    slskdDeleteBody:
      'Bestanden die uit de slskd-map worden verwijderd: {files} ({size}). Vlak voor verwijdering controleert Crately elk bestand opnieuw. Het bestand moet ongewijzigd zijn en de kopie in de bibliotheek moet er nog staan. Daarna worden de downloads hervat.',
    slskdDeleteConfirm: 'Verwijderen',
    slskdCleaned: 'Verwijderd: {files} · bevrijd: {size}',
    slskdKeptChanged:
      'Gehield omdat ze veranderd waren of hun bibliotheekkopie weg was: {files}',
    checkGone: 'De bestanden zijn weg van schijf',
    checkQueueResumed: 'Downloads hervat',
    checkNavidromeScan: 'Navidrome opnieuw gescand',
    playlistsTitle: 'Speellijsten dupliceren',
    playlistsHint:
      'Twee M3U-bestanden voor één afspeellijst, bijvoorbeeld één links waar een oudere versie het schreef. Samenvoegen houdt elk nummer één keer, de cover en één bestand. De originelen worden eerst geback-upt.',
    playlistsOk: 'Elke afspeellijst heeft één M3U-bestand.',
    groupReason: {
      name: 'Zelfde naam',
      songs: 'Zelfde nummers',
      manual: 'Jouw keuze.',
      assistant: 'Geselecteerd door de assistent',
    },
    songsCount: 'Nummers: {count}',
    hasCover: 'Heeft een cover',
    keeps: 'Gestopt',
    ai: {
      title: 'AI-hulp',
      hint:
        'Laat een AI-assistent zoals Claude met u meegaan door de bevindingen van de Dokter. Vertel het in duidelijke woorden wat je wilt: het legt elke groep uit en suggereert wat je moet doen, en u beslist.',
      helper: 'AI-hulp',
      offHint:
        'Uit. Start het wanneer je hulp wilt. Het stopt vanzelf na 2 uur zonder gebruik, en wanneer Crately herstart.',
      connected:
        'Aan · {client} is verbonden · stopt na {minutes} min zonder gebruik',
      waitingForAi:
        'Op · wachten tot een assistent verbinding maakt · stopt na {minutes} min zonder gebruik',
      start: 'AI-helper starten',
      stop: 'Stoppen',
      on: 'Aan',
      waitingBadge: '{count} om te beoordelen',
      whoTitle: 'Welke AI-apps kunnen verbinden',
      whoCode:
        'Claude Code (in een terminal of de Claude desktop app) op een computer die deze server kan bereiken, op je thuisnetwerk of Tailscale.',
      whoDesktop:
        'Claude Desktop, door een kleine brug (nodig Node.js op die computer).',
      whoWeb:
        'Claude op het web of je telefoon: alleen als deze server via HTTPS bereikbaar is via het internet (bijvoorbeeld met Tailscale Funnel of Cloudflare Tunnel).',
      whoChatgpt:
        'ChatGPT: heeft zijn ontwikkelaar modus (niet op elk plan) en dezelfde internet toegang nodig.',
      scope:
        'Het werkt op elke Doctor sectie: dupliceren afspeellijsten, dupliceren liedjes (ook remixes en andere versies de check doet niet groep), nummers opnieuw gedownload onder een nieuwe Spotify ID, slskd restjes en Navidrome. Het ziet er en suggereert; niets verandert totdat een suggestie wordt toegepast.',
      connectTitle: 'Verbind je assistent',
      clientCode: 'Claude Code',
      clientDesktop: 'Claude Bureaublad',
      clientOther: 'Andere apps',
      codeHint:
        'Voer dit één keer uit in een terminal, start dan Claude Code en plak het eerste bericht hieronder.',
      desktopHint:
        'Voeg dit toe aan claude_desktop_config.json (Settings › Developer › Bewerken Config), sla het op en herstart Claude Desktop.',
      otherHint:
        'Elke app die MCP over HTTP spreekt: geef het dit adres en header.',
      keyHint:
        'De sleutel verandert elke keer als je de helper start en stopt met werken als je hem stopt. Houd hem voor jezelf: terwijl de helper draait, kan degene die hem heeft, je afspeellijsten veranderen.',
      copy: 'Kopiëren',
      copied: 'Gekopiëerd',
      copyFailed:
        'Kon niet kopiëren. Selecteer de tekst en kopieer deze met de hand.',
      firstTitle: 'Eerste bericht voor je assistent',
      firstHint:
        'Plak dit om te beginnen, zeg dan wat je wilt in je eigen woorden.',
      firstMessage:
        'Gebruik de downtify-doctor tools om me te helpen opruimen mijn Crately bibliotheek. Begin met get_overview (run een gezondheidscontrole als het oud is), dan vertel me in gewone woorden wat de Doctor vond in elke sectie. Ga door een sectie tegelijk: voor elke vondst, leg uit wat er in, wat verschilt, en wat je aanraadt. Niet iets toepassen: maak suggesties zodat ik ze kan beoordelen in Crately.',
      canApply:
        'Laat de assistent toepassen waar je mee akkoord gaat in de chat',
      canApplyHint:
        'Uit: u drukt hier Solliciteer. Op: zodra u ja zegt in de chat, kan de assistent deze suggesties zelf toepassen. Schakelt opnieuw uit wanneer de helper start.',
      suggestionsTitle: 'De assistent suggesties',
      none: 'Nog geen suggesties.',
      decisionMerge: 'Samenvoegen',
      decisionApart: 'Verschillende afspeellijsten',
      why: 'Waarom:',
      apply: 'Toepassen',
      dismiss: 'Ingetrokken',
      applyAll: 'Alles toepassen ({count})',
      clear: 'Voltooid wissen',
      state: {
        queued: 'In de wachtrij',
        waiting: 'Ik wacht op jou.',
        applying: 'Toepassen...',
        applied: 'Klaar',
        failed: 'Mislukt',
      },
      decisionKeep: 'Bewaar één kopie',
      decisionSongsApart: 'Verschillende nummers',
      decisionClean: 'Restjes verwijderen',
      decisionNavidrome: 'Navidrome opruimen',
      songsTrash:
        'De andere exemplaren gaan naar het muziekafval, waar ze 30 dagen gerestaureerd kunnen worden. Hun afspeellijsten, liefhebbers en horloges bewegen zich eerst naar het bewaarde exemplaar.',
      songsForGood:
        'De muziek prullenbak is uitgeschakeld: de andere exemplaren worden voorgoed verwijderd. Hun afspeellijsten, liefhebbers en horloges verplaatsen zich eerst naar de bewaarde kopie.',
      slskdSummary:
        '{count} bestanden · {size}, elk hetzelfde geluid als een bibliotheekbestand',
      andMore: 'en {count} meer',
      ndRemoved: 'Verwijderd',
      ndImport:
        'Laat Navidrome ook de M3U afspeellijsten importeren. Crately stopt dus met het maken van een tweede kopie.',
      lockedHint:
        'Een reparatie veranderde deze sectie. Voer de gezondheid opnieuw controleren voordat u deze toepast.',
      section: {
        playlists: 'Speellijsten dupliceren',
        songs: 'Nummers dupliceren',
        slskd: 'slskd-resten',
        navidrome: 'Navidrome',
      },
      ndKind: {
        import: 'Geïmporteerd uit een M3U',
        downtify: 'Kopie Crately',
        other: 'Overige gevallen',
      },
    },
    outOfDate: 'Verouderd',
    staleHint:
      'Een reparatie in een andere sectie kan hebben veranderd wat hier werd gevonden. Controleer opnieuw voordat het veranderen van iets hier.',
    checkAgain: 'Opnieuw controleren',
    coverOf: 'Deksel van {name}',
    noCover: 'Geen dekking',
    decideMerge: 'Samenvoegen',
    decideApart: 'Verschillende afspeellijsten',
    decideHint:
      'Kies voor elke groep en breng ze vervolgens allemaal tegelijk aan.',
    kindLabel: 'Tonen',
    kindAll: 'Alles',
    applyCounts: '{merge} naar samenvoegen · {apart} gescheiden gehouden',
    applyChanges: 'Wijzigingen toepassen',
    clearChoices: 'Duidelijke keuzes',
    applyTitle: 'Deze wijzigingen toepassen?',
    applyBody:
      'Voeg {merge} groepen samen en houd {apart} uit elkaar. De originele M3U bestanden worden eerst geback-upt, en Navidrome wordt eenmaal opnieuw gescand aan het einde.',
    appliedMerged: 'Groepen samengevoegd: {count}.',
    appliedApart:
      'Uit elkaar gehouden: {count}. Ze zullen niet meer vermeld worden.',
    appliedFailed: 'Kon niet samenvoegen: {names}',
    playlistsKeptApart:
      'Gemarkeerd als verschillende afspeellijsten: {count} (niet vermeld)',
    folder: {
      title: 'Wat is er aan de hand in slskd?',
      total: '{files} bestanden · {size}',
      files: '{count}-bestanden',
      library: 'Bibliotheekliederen',
      libraryHint: 'Wat de opslag pagina telt als slskd nummers.',
      leftover: 'Resten',
      leftoverHint:
        'Kopieert de slskd check hierboven vergelijkt met de bibliotheek.',
      unlisted_audio: 'Audio Crately weet het niet',
      unlisted_audioHint:
        'Nooit geïmporteerd of bewaard na een mislukt importeren. Niet in de bibliotheek en nergens anders geteld.',
      other: 'Andere bestanden',
      otherHint: 'Covers, teksten en alles wat geen liedje is.',
      otherKinds: 'Andere bestanden per type:',
      unlisted_audioList: 'Grootste audiobestanden die Crately niet weet',
      otherList: 'Grootste andere bestanden',
      units:
        'De grootte telt 1 GB als 10243 bytes; sommige bestandsbrowsers tellen 10003, zodat dezelfde map daar een groter getal kan tonen.',
    },
    badge: {
      toConvert: '{count} · {size}',
      notChecked: 'Niet aangevinkt',
      allGood: 'Alles is goed.',
      toDelete: 'Te verwijderen {count}',
      leftovers: '{size} links',
      off: 'Uit',
      unreachable: 'Kan niet bereiken',
      toFix: '{count} te repareren',
      toMerge: '{count} om te samenvoegen',
      toReview: '{count} om te beoordelen',
      songsFound: '{count} nummers',
    },
    mergePlan:
      'Samengevoegd: {songs} nummers. Ze delen {overlap}% van hun nummers.',
    mergeUnsafe:
      'Alleen {overlap}% van de nummers komt overeen, dus dit kunnen verschillende afspeellijsten zijn. Niet samengevoegd.',
    merge: 'Samenvoegen',
    mergeTitle: 'Deze afspeellijsten samenvoegen?',
    mergeBody:
      '{keeper} zal alle {songs} songs en de cover; de andere bestanden worden verwijderd na een back-up.',
    merged: '{path} heeft nu {songs} liedjes.',
    checkOthersGone: 'De andere M3U bestanden zijn weg',
    checkCover: 'De cover is ernaast.',
    checkNavidromeOne:
      'Navidrome toont deze afspeellijst ooit (gevonden: {count})',
    backupAt: 'Backup: {path}',
    manualTitle: 'Zelf afspeellijsten kiezen',
    manualHint:
      'Kies twee of meer M3U-bestanden die één afspeellijst moeten zijn. Ze worden alleen samengevoegd als de meeste nummers overeenkomen.',
    manualFilter: 'Afspeellijsten filteren',
    manualCompare: 'Vergelijken',
    navidromeHint:
      'Wat Navidrome, en elke app die ermee verbonden is, laat zien.',
    navidromeOff: 'Navidrome is niet opgezet.',
    navidromeDown: 'Navidrome antwoordde niet.',
    navidromeNoAdmin:
      'Voeg een Navidrome admin login in Instellingen → Navidrome zodat de Doctor kan zien geïmporteerde afspeellijsten en de bestanden die ze vandaan komen.',
    navidromeSummary: 'Afspeellijsten',
    navidromeCounts:
      'Duplicaten: {duplicates} · M3U verdwenen: {orphans} · Ontbrekende liederen: {incomplete}',
    navidromeFix: 'Repareren',
    navidromeFixTitle: 'Navidrome afspeellijsten repareren?',
    navidromeFixBody:
      'De afspeellijsten die zijn gemarkeerd met de naam "{count}" worden verwijderd, waarna Navidrome opnieuw wordt gescand.',
    navidromeFixImport:
      'Crately stopt ook het maken van een eigen kopie van playlists Navidrome import.',
    navidromeSuggestImport:
      'Navidrome importeert Crately zijn M3U bestanden (met hun covers) en Crately maakt ook dezelfde afspeellijsten via de API, zodat elk verschijnt twee keer.',
    reason: {
      m3u_and_api: 'Geïmporteerde M3U en Crately',
      imports: 'Tweemaal geïmporteerd',
      api: 'Tweemaal aangemaakt',
      name: 'Zelfde naam',
      orphan: 'De M3U is weg.',
    },
    kind: {
      import: 'Geïmporteerd uit M3U',
      downtify: 'Gemaakt door Crately',
      other: 'Overige gevallen',
    },
    willRemove: 'zal worden verwijderd',
    wouldLoseSongs: 'bewaard: heeft nummers die de import missen',
    incomplete: 'Navidrome toont {songs} van de {m3u} songs in zijn M3U.',
    incompleteOutside: 'Nummers buiten de muziekmap van Navidrome: {count}.',
    navidromeSongDupes: 'Nummers dupliceren in Navidrome',
    songDupesCounts:
      'Liedjes die meer dan eens vermeld staan: {groups} · extra kopieën: {extra} · in een slskd map: {slskd}',
    ndRemoved: 'Speellijsten verwijderd: {count}',
    ndRemaining: 'Links: dupliceert {duplicates}, M3U verdwenen {orphans}',
    duplicatesTitle: 'Nummers dupliceren',
    duplicatesHint:
      'Bibliotheekbestanden die hetzelfde nummer bevatten. Luister naar elke kopie en houd de beste: de afspeellijsten, houdt en horloges nemen de anderen over. Dus niets ontbreekt of downloadt weer. Kopieën die echt verschillende versies kunnen allemaal worden gehouden.',
    duplicatesExact: 'Zelfde bestand',
    duplicatesLikely: 'Waarschijnlijk hetzelfde liedje',
    duplicatesCounts: 'Nummers: {groups} · extra bestanden: {files} · {size}',
    dupeKeep: 'Bewaar deze kopie',
    dupeIn: 'In {playlists}',
    dupeInNone: 'In geen afspeellijst',
    dupeTags: 'Tags: {title} · {album}',
    dupeMerge: 'De geselecteerde kopie bewaren',
    dupeKeepAll: 'Hou alles, ze zijn anders',
    dupeMergeTitle: 'Alleen dit exemplaar bewaren?',
    dupeMergeBody:
      '{keep} blijft. De andere exemplaren ({count}) worden verwijderd {where}. Elke afspeellijst, zoals en horloge dat ze gebruikt nu gebruikt degene die je houdt, dus niets wordt weer gedownload.',
    dupeToTrash: 'naar het muziekafval, gedurende 30 dagen',
    dupeForGood: 'voorgoed',
    dupeMergeConfirm: 'Houden en verwijderen van de anderen',
    dupeMerged: 'Hield {keep} · kopieën verwijderd: {count}',
    dupeMergedPlaylists: 'Speellijsten bijgewerkt: {playlists}',
    dupeCheckClean: 'Niets wijst meer op de verwijderde kopieën',
    dupeLeftovers:
      'Iets wijst nog steeds op een verwijderde kopie ({where}). Controleer de gezondheid opnieuw.',
    dupeFailed: 'Niet verwijderd: {files}',
    dupeKeptApart: 'Gehield als verschillende nummers: {count}',
    dupeListAgain: 'Noteer ze nog eens.',
    dupeKeptAllDone:
      'Hield ze allemaal. Ze worden niet opnieuw vermeld tenzij een ander exemplaar verschijnt.',
    relinkedTitle: 'Weer gedownload onder een nieuwe Spotify ID',
    relinkedHint:
      'Spotify wisselt soms een afspeellijstnummer voor hetzelfde nummer onder een nieuwe ID. Een bewaakte afspeellijst downloadt het dan opnieuw.',
    relinkedLabel: 'Zelfde nummer, verschillende ID\'s',
    relinkedCounts: 'Nummers: {songs} · extra bestanden: {extra}',
    error: {
      formats_none: 'Kies tenminste één formaat.',
      convert_no_ffmpeg:
        'ffmpeg is niet geïnstalleerd op de server, dus niets kan worden omgezet.',
      ai_not_running: 'De AI-helper is uit, start het eerst.',
      doctor_busy: 'De dokter is al aan het werk.',
      rescan_first:
        'Een reparatie elders veranderde dit gedeelte. Controleer het eerst nog eens.',
      m3u_twice:
        'Een afspeellijst is in twee van de groepen om samen te voegen. Voer de gezondheidscontrole opnieuw uit.',
      doctor_failed: 'De dokter stopte met een fout. Zie het serverlogboek.',
      queue_busy:
        'Het uitvoeren van downloads eindigde niet op tijd. Probeer het later nog eens.',
      scan_first: 'Controleer eerst de restjes nog eens.',
      m3u_not_found: 'Dat M3U-bestand is weg.',
      m3u_manual:
        'Speellijsten die je hebt gemaakt in de Bibliotheek zijn niet samengevoegd.',
      need_two: 'Kies minstens twee afspeellijsten.',
      playlists_differ:
        'Te weinig nummers komen overeen; deze zien eruit als verschillende afspeellijsten.',
      not_flagged: 'Doe eerst de gezondheidscontrole nog eens.',
      dedupe_rescan: 'De lijst is verouderd.',
      dedupe_missing:
        'Een van de dossiers is weg, controleer de gezondheid opnieuw.',
      dedupe_invalid: 'Kies één kopie om te bewaren.',
      dedupe_trash:
        'De muziek prullenbak kan niet nemen een van de kopieën (de map is niet bedekt, of het speelt). Er is niets veranderd.',
      dedupe_replacement_pending:
        'Het vervangen van audio werkt nog steeds aan een van deze bestanden.',
      doctor_not_ready: 'Crately begint nog steeds. Probeer het zo opnieuw.',
      navidrome_off: 'Navidrome is niet opgezet.',
    },
  },
  quota: {
    title: 'Opslag',
    used: '{used} van {limit} gebruikt',
    usedUnlimited: '{used} gedownload',
    left: '{left} links',
    unlimited: 'Geen limiet',
    full:
      'Je bent uit de ruimte: nieuwe downloads worden geweigerd totdat u een aantal van je downloads of een admin geeft u meer.',
    fullBadge: 'Uit de ruimte',
    groupTitle: 'Opslagquota',
    groupHint:
      'Hoeveel elke gebruiker kan downloaden. Beheerders zijn nooit beperkt. Een nummer twee gebruikers gedownload telt voor beide.',
    defaultLabel: 'Standaardquotum',
    defaultHint:
      'Voor elke gebruiker zonder eigen quota. Laat leeg voor geen limiet.',
    quotaLabel: 'Opslagquota',
    modeDefault: 'Standaard',
    modeUnlimited: 'Onbeperkt',
    modeCustom: 'Aangepast',
    modeDefaultHint: 'Volgt de standaard quota ({limit}).',
    modeDefaultNone: 'Volgt de standaard: geen limiet.',
    modeUnlimitedHint: 'Geen limiet voor deze gebruiker.',
    modeCustomHint: 'Een eigen quotum, in GB.',
    adminHint: 'Beheerders zijn nooit beperkt.',
    usageOf: 'quota {used} van {limit}',
    resetUsage: 'Gebruik resetten',
    resetTitle: '{name}s gebruik resetten?',
    resetBody:
      'Vergeet welke nummers ze gedownload hebben, dus hun gebruik begint vanaf nul. Geen enkel bestand wordt verwijderd, maar ze kunnen die nummers niet langer verwijderen als degene die ze gedownload heeft.',
    resetDone: 'Gebruiksherstel',
    invalid: 'Voer een grootte in GB groter dan 0 in',
  },
  lowBitrate: {
    title: 'Rapport met lage bitrate',
    subtitle:
      'Bestanden onder een bitrate, en betere kopieën van Soulseek om ze te vervangen.',
    backToUpgrade: 'Bibliotheek upgrade',
    adminOnly: 'Alleen beheerders kunnen dit zien',
    howItWorks:
      'Niets verandert totdat u een kopie goed te keuren. Zoek kijkt op Soulseek (slskd) en schrijft niets. Vervangt de downloads van de kopie die je hebt gekozen, geeft het de oude bestand tags, cover en teksten, beweegt elke afspeellijst, zoals en waardering op het, en zet het oude bestand in de muziek prullenbak, waar je het kunt herstellen.',
    slskdOff:
      'Soulseek (slskd) is niet ingesteld, dus geen betere kopieën kunnen worden gevonden. Zet het aan in Instellingen → Bronnen.',
    trashOff:
      'De muziek prullenbak is uitgeschakeld op deze server. Vervangen heeft het nodig, zodat elke vervanging ongedaan kan worden gemaakt.',
    threshold: 'Bestanden tonen',
    under: 'Onder {kbps} kbps',
    includeLossless: 'Bied ook verliesloos (FLAC)',
    includeLosslessHint:
      'Uit: alleen losse kopieën (MP3 320 eerst, 256 kbps en hoger). Geldt voor de volgende zoekopdracht.',
    selectShown: 'Selecteer alle getoonde',
    findSelected: {
      one: 'Betere kopieën zoeken ({count})',
      other: 'Betere kopieën zoeken ({count})',
    },
    replaceSelected: {
      one: '{count}-bestand vervangen',
      other: '{count}-bestanden vervangen',
    },
    summary: {
      one: '{count} bestand onder {kbps} kbps · {size}',
      other: '{count} bestanden onder {kbps} kbps · {size}',
    },
    empty: 'Geen bestanden onder {kbps} kbps',
    emptyHint:
      'Elk lossy bestand in de bibliotheek is op of boven deze bitrate.',
    select: 'Selecteer {title}',
    kbps: '{kbps} kbps',
    sources: {
      youtube: 'Van YouTube',
      'youtube-music': 'Van YouTube Music',
      soundcloud: 'Van SoundCloud',
      slskd: 'Van Soulseek',
      deemix: 'Van Deemix',
      folder: 'Van een muziekmap',
    },
    states: {
      queued: 'Wachten',
      downloading: 'Downloaden',
      replacing: 'Vervangen',
      done: 'Vervangen',
      error: 'Mislukt',
    },
    searching: 'Bezig met zoeken…',
    searchAgain: 'Opnieuw zoeken',
    find: 'Zoeken',
    replace: 'Vervang',
    noneFound: 'Geen betere kopie gevonden op Soulseek nu.',
    candidatesFor: 'Kopieën voor {title}',
    quality: '{kbps} kbps {format}',
    qualityVbr: 'VBR ~{kbps} kbps {format}',
    noBitrate: '{format}, bitrate niet vermeld',
    best: 'Beste',
    peer: 'van {name}',
    queued: {
      one: '{count} in hun wachtrij',
      other: '{count} in hun wachtrij',
    },
    showMore: {
      one: '{count} meer tonen',
      other: '{count} meer tonen',
    },
    finishedTitle: 'Voltooid',
    finishedHint:
      'De oude bestanden zitten in de prullenbak. Herstel er een om de vervanger ongedaan te maken.',
    replacedWith: '{before} → {after} kbps · nu {file}',
    openTrash: 'Prullenbak openen',
    clearFinished: 'Deze lijst wissen',
    confirmTitle: {
      one: '{count}-bestand vervangen?',
      other: '{count}-bestanden vervangen?',
    },
    confirmBody:
      'Elk bestand wordt vervangen door de kopie die je hebt gekozen. Het oude bestand gaat naar de prullenbak, zodat u het kunt herstellen.',
    refused: {
      one: '{count}-bestand werd niet gestart: {reason}',
      other: '{count} bestanden werden niet gestart: {reason}',
    },
    panelTitle: 'Rapport met lage bitrate',
    panelHint:
      'List bestanden onder 256 kbps en vervangen door betere kopieën van Soulseek, één goedkeuring per keer.',
    open: 'Open het rapport',
    errors: {
      slskd_off: 'Soulseek (slskd) is uitgeschakeld of niet opgezet.',
      slskd_unreachable: 'Soulseek (slskd) antwoordde niet.',
      no_tags: 'Het bestand heeft geen titel of artiest om naar te zoeken.',
      search_failed: 'De zoektocht is mislukt.',
      search_again: 'Opnieuw zoeken: dat resultaat is niet meer bekend.',
      missing: 'Het bestand is niet meer in de bibliotheek.',
      already_running: 'Dit bestand wordt al vervangen.',
      trash_off: 'Het muziekafval is uit.',
      trash_refused:
        'De muziek prullenbak kan dit bestand niet nemen (het heeft een titel, artiest en album, of een ID nodig).',
      enqueue_failed: 'De peer weigerde de download.',
      transfer_failed: 'De download is niet compleet.',
      tag_mismatch: 'Het gedownloade bestand is een ander nummer.',
      unreadable: 'Het gedownloade bestand is niet leesbaar audio.',
      length_mismatch: 'Het gedownloade bestand heeft een andere lengte.',
      not_better:
        'Het gedownloade bestand is niet beter dan degene die je hebt.',
      target_exists: 'Een bestand met de nieuwe naam is er al.',
      write_failed: 'Het nieuwe exemplaar kon niet geschreven worden.',
      cancelled: 'Van de wachtrij gehaald.',
      dedupe_replacement_pending:
        'Een andere vervanging van dit bestand is nog niet klaar.',
      dedupe_missing: 'Er ontbreekt een dossier van de vervanging.',
      dedupe_invalid: 'De vervanging is niet geldig.',
      failed: 'Er ging iets mis.',
    },
  },
}
