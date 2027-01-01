import type { LanguageCode } from '../types';

export interface Translations {
  navHome: string;
  navTV: string;
  navMovies: string;
  navNew: string;
  navMyList: string;
  navReels: string;
  navYouTube: string;
  searchPlaceholder: string;
  notifications: string;
  switchProfile: string;
  customizeProfile: string;
  helpCenter: string;
  signIn: string;
  signOut: string;
  guestMode: string;
  play: string;
  resume: string;
  moreInfo: string;
  playYouTubeLink: string;
  youtubeShort: string;
  original: string;
  myList: string;
  addedToList: string;
  addToList: string;
  like: string;
  liked: string;
  share: string;
  copied: string;
  continueWatching: string;
  top10Today: string;
  trendingNow: string;
  originals: string;
  actionThrillers: string;
  indianCinema: string;
  comedyFeelGood: string;
  episodes: string;
  moreLikeThis: string;
  cast: string;
  director: string;
  genres: string;
  searchResultsFor: string;
  noResultsTitle: string;
  noResultsBody: string;
  clearSearch: string;
  emptyListTitle: string;
  emptyListBody: string;
  browseHome: string;
  saveChanges: string;
  cancel: string;
  profileName: string;
  avatarColor: string;
  uploadPhoto: string;
  removePhoto: string;
  kidsProfile: string;
  addProfile: string;
  whoIsWatching: string;
  watchFullTitle: string;
  ytTitle: string;
  ytSubtitle: string;
  ytInputLabel: string;
  ytPlayWithIntro: string;
  ytRecentTitle: string;
  ytPresetsTitle: string;
  ytLabelOptional: string;
  mute: string;
  unmute: string;
  pause: string;
  subtitles: string;
  nextEpisode: string;
  allCategories: string;
  close: string;
  installApp: string;
}

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: {
    navHome: 'Home',
    navTV: 'TV Shows',
    navMovies: 'Movies',
    navNew: 'New & Popular',
    navMyList: 'My List',
    navReels: 'Reels',
    navYouTube: 'YouTube',
    searchPlaceholder: 'Titles, genres, cast...',
    notifications: 'Notifications',
    switchProfile: 'Switch Profile',
    customizeProfile: 'Customize Profile',
    helpCenter: 'Help Center',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    guestMode: 'Guest Mode',
    play: 'Play',
    resume: 'Resume',
    moreInfo: 'More Info',
    playYouTubeLink: 'Play YouTube Link',
    youtubeShort: 'YouTube',
    original: 'Original',
    myList: 'My List',
    addedToList: 'In My List',
    addToList: 'Add to My List',
    like: 'Like',
    liked: 'Liked',
    share: 'Share',
    copied: 'Link Copied',
    continueWatching: 'Continue Watching',
    top10Today: 'Top 10 in India Today',
    trendingNow: 'Trending Now',
    originals: 'FILMFLIX Originals',
    actionThrillers: 'Action & Sci-Fi Thrillers',
    indianCinema: 'Indian Cinema & Dramas',
    comedyFeelGood: 'Comedy & Feel-Good',
    episodes: 'Episodes',
    moreLikeThis: 'More Like This',
    cast: 'Cast',
    director: 'Director',
    genres: 'Genres',
    searchResultsFor: 'Search results for',
    noResultsTitle: 'No titles matched your search',
    noResultsBody: 'Try searching for a movie title, genre like Thriller or Sci-Fi, or a cast member.',
    clearSearch: 'Clear Search',
    emptyListTitle: 'Your list is empty',
    emptyListBody: 'Save movies and series to watch later by selecting Add to My List on any title.',
    browseHome: 'Browse Catalog',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    profileName: 'Profile Name',
    avatarColor: 'Avatar Color',
    uploadPhoto: 'Upload Photo',
    removePhoto: 'Remove Photo',
    kidsProfile: 'Kids Profile (PG & U titles only)',
    addProfile: 'Add Profile',
    whoIsWatching: "Who's watching?",
    watchFullTitle: 'Watch Full Title',
    ytTitle: 'YouTube Link Player',
    ytSubtitle: 'Paste any YouTube watch, Shorts, or share link to launch it after the FILMFLIX intro.',
    ytInputLabel: 'YouTube URL',
    ytPlayWithIntro: 'Play with Intro',
    ytRecentTitle: 'Recently Played',
    ytPresetsTitle: 'Quick Cinema Picks',
    ytLabelOptional: 'Display Title (optional)',
    mute: 'Mute',
    unmute: 'Unmute',
    pause: 'Pause',
    subtitles: 'Subtitles',
    nextEpisode: 'Next Episode',
    allCategories: 'All',
    close: 'Close',
    installApp: 'Install App',
  },
  hi: {
    navHome: 'होम',
    navTV: 'टीवी शोज़',
    navMovies: 'फ़िल्में',
    navNew: 'नया और लोकप्रिय',
    navMyList: 'मेरी सूची',
    navReels: 'रील्स',
    navYouTube: 'यूट्यूब',
    searchPlaceholder: 'शीर्षक, शैली, कलाकार...',
    notifications: 'सूचनाएँ',
    switchProfile: 'प्रोफ़ाइल बदलें',
    customizeProfile: 'प्रोफ़ाइल कस्टमाइज़ करें',
    helpCenter: 'सहायता केंद्र',
    signIn: 'साइन इन',
    signOut: 'साइन आउट',
    guestMode: 'गेस्ट मोड',
    play: 'चलाएँ',
    resume: 'आगे देखें',
    moreInfo: 'अधिक जानकारी',
    playYouTubeLink: 'यूट्यूब लिंक चलाएँ',
    youtubeShort: 'यूट्यूब',
    original: 'ओरिजिनल',
    myList: 'मेरी सूची',
    addedToList: 'सूची में है',
    addToList: 'सूची में जोड़ें',
    like: 'पसंद',
    liked: 'पसंद किया',
    share: 'शेयर',
    copied: 'लिंक कॉपी हुआ',
    continueWatching: 'देखना जारी रखें',
    top10Today: 'भारत में आज टॉप 10',
    trendingNow: 'अभी ट्रेंडिंग',
    originals: 'FILMFLIX ओरिजिनल्स',
    actionThrillers: 'एक्शन और साइंस-फिक्शन',
    indianCinema: 'भारतीय सिनेमा और ड्रामा',
    comedyFeelGood: 'कॉमेडी और मनोरंजन',
    episodes: 'एपिसोड',
    moreLikeThis: 'इस जैसे और',
    cast: 'कलाकार',
    director: 'निर्देशक',
    genres: 'शैलियाँ',
    searchResultsFor: 'खोज परिणाम:',
    noResultsTitle: 'कोई शीर्षक नहीं मिला',
    noResultsBody: 'किसी अन्य नाम, शैली या कलाकार के साथ दोबारा खोजें।',
    clearSearch: 'खोज साफ़ करें',
    emptyListTitle: 'आपकी सूची खाली है',
    emptyListBody: 'बाद में देखने के लिए किसी भी फ़िल्म या सीरीज़ को अपनी सूची में जोड़ें।',
    browseHome: 'कैटलॉग देखें',
    saveChanges: 'सहेजें',
    cancel: 'रद्द करें',
    profileName: 'प्रोफ़ाइल नाम',
    avatarColor: 'अवतार रंग',
    uploadPhoto: 'फ़ोटो अपलोड करें',
    removePhoto: 'फ़ोटो हटाएँ',
    kidsProfile: 'किड्स प्रोफ़ाइल',
    addProfile: 'प्रोफ़ाइल जोड़ें',
    whoIsWatching: 'कौन देख रहा है?',
    watchFullTitle: 'पूरा देखें',
    ytTitle: 'यूट्यूब लिंक प्लेयर',
    ytSubtitle: 'FILMFLIX इंट्रो के साथ चलाने के लिए कोई भी यूट्यूब लिंक पेस्ट करें।',
    ytInputLabel: 'यूट्यूब URL',
    ytPlayWithIntro: 'इंट्रो के साथ चलाएँ',
    ytRecentTitle: 'हाल ही में चलाए गए',
    ytPresetsTitle: 'त्वरित विकल्प',
    ytLabelOptional: 'शीर्षक (वैकल्पिक)',
    mute: 'म्यूट',
    unmute: 'अनम्यूट',
    pause: 'रोकें',
    subtitles: 'सबटाइटल',
    nextEpisode: 'अगला एपिसोड',
    allCategories: 'सभी',
    close: 'बंद करें',
    installApp: 'ऐप इंस्टॉल करें',
  },
  es: {
    navHome: 'Inicio',
    navTV: 'Series',
    navMovies: 'Películas',
    navNew: 'Novedades',
    navMyList: 'Mi lista',
    navReels: 'Reels',
    navYouTube: 'YouTube',
    searchPlaceholder: 'Títulos, géneros, reparto...',
    notifications: 'Notificaciones',
    switchProfile: 'Cambiar perfil',
    customizeProfile: 'Personalizar perfil',
    helpCenter: 'Centro de ayuda',
    signIn: 'Iniciar sesión',
    signOut: 'Cerrar sesión',
    guestMode: 'Modo invitado',
    play: 'Reproducir',
    resume: 'Reanudar',
    moreInfo: 'Más información',
    playYouTubeLink: 'Reproducir YouTube',
    youtubeShort: 'YouTube',
    original: 'Original',
    myList: 'Mi lista',
    addedToList: 'En mi lista',
    addToList: 'Añadir a mi lista',
    like: 'Me gusta',
    liked: 'Te gusta',
    share: 'Compartir',
    copied: 'Enlace copiado',
    continueWatching: 'Seguir viendo',
    top10Today: 'Top 10 hoy',
    trendingNow: 'Tendencias',
    originals: 'Originales de FILMFLIX',
    actionThrillers: 'Acción y ciencia ficción',
    indianCinema: 'Cine y dramas',
    comedyFeelGood: 'Comedia',
    episodes: 'Episodios',
    moreLikeThis: 'Más títulos similares',
    cast: 'Reparto',
    director: 'Dirección',
    genres: 'Géneros',
    searchResultsFor: 'Resultados para',
    noResultsTitle: 'Sin resultados',
    noResultsBody: 'Prueba con otro título, género o actor.',
    clearSearch: 'Limpiar búsqueda',
    emptyListTitle: 'Tu lista está vacía',
    emptyListBody: 'Guarda películas y series para verlas más tarde.',
    browseHome: 'Explorar catálogo',
    saveChanges: 'Guardar',
    cancel: 'Cancelar',
    profileName: 'Nombre del perfil',
    avatarColor: 'Color del avatar',
    uploadPhoto: 'Subir foto',
    removePhoto: 'Quitar foto',
    kidsProfile: 'Perfil infantil',
    addProfile: 'Nuevo perfil',
    whoIsWatching: '¿Quién está viendo?',
    watchFullTitle: 'Ver título completo',
    ytTitle: 'Reproductor de YouTube',
    ytSubtitle: 'Pega cualquier enlace de YouTube para reproducirlo con la intro de FILMFLIX.',
    ytInputLabel: 'URL de YouTube',
    ytPlayWithIntro: 'Reproducir con intro',
    ytRecentTitle: 'Recientes',
    ytPresetsTitle: 'Selecciones rápidas',
    ytLabelOptional: 'Título (opcional)',
    mute: 'Silenciar',
    unmute: 'Activar sonido',
    pause: 'Pausar',
    subtitles: 'Subtítulos',
    nextEpisode: 'Siguiente episodio',
    allCategories: 'Todo',
    close: 'Cerrar',
    installApp: 'Instalar app',
  },
  fr: {
    navHome: 'Accueil',
    navTV: 'Séries',
    navMovies: 'Films',
    navNew: 'Nouveautés',
    navMyList: 'Ma liste',
    navReels: 'Reels',
    navYouTube: 'YouTube',
    searchPlaceholder: 'Titres, genres, casting...',
    notifications: 'Notifications',
    switchProfile: 'Changer de profil',
    customizeProfile: 'Personnaliser le profil',
    helpCenter: "Centre d'aide",
    signIn: 'Se connecter',
    signOut: 'Se déconnecter',
    guestMode: 'Mode invité',
    play: 'Lecture',
    resume: 'Reprendre',
    moreInfo: "Plus d'infos",
    playYouTubeLink: 'Lien YouTube',
    youtubeShort: 'YouTube',
    original: 'Original',
    myList: 'Ma liste',
    addedToList: 'Dans ma liste',
    addToList: 'Ajouter à ma liste',
    like: "J'aime",
    liked: 'Aimé',
    share: 'Partager',
    copied: 'Lien copié',
    continueWatching: 'Reprendre la lecture',
    top10Today: "Top 10 aujourd'hui",
    trendingNow: 'Tendances',
    originals: 'Créations FILMFLIX',
    actionThrillers: 'Action et science-fiction',
    indianCinema: 'Cinéma et drames',
    comedyFeelGood: 'Comédies',
    episodes: 'Épisodes',
    moreLikeThis: 'Titres similaires',
    cast: 'Casting',
    director: 'Réalisation',
    genres: 'Genres',
    searchResultsFor: 'Résultats pour',
    noResultsTitle: 'Aucun résultat',
    noResultsBody: 'Essayez un autre titre, genre ou nom d’acteur.',
    clearSearch: 'Effacer',
    emptyListTitle: 'Votre liste est vide',
    emptyListBody: 'Ajoutez des films et séries pour les retrouver ici.',
    browseHome: 'Parcourir',
    saveChanges: 'Enregistrer',
    cancel: 'Annuler',
    profileName: 'Nom du profil',
    avatarColor: "Couleur d'avatar",
    uploadPhoto: 'Importer une photo',
    removePhoto: 'Retirer la photo',
    kidsProfile: 'Profil enfants',
    addProfile: 'Ajouter un profil',
    whoIsWatching: 'Qui regarde ?',
    watchFullTitle: 'Regarder',
    ytTitle: 'Lecteur YouTube',
    ytSubtitle: "Collez un lien YouTube pour le lancer après l'intro FILMFLIX.",
    ytInputLabel: 'URL YouTube',
    ytPlayWithIntro: "Lancer avec l'intro",
    ytRecentTitle: 'Récents',
    ytPresetsTitle: 'Sélections rapides',
    ytLabelOptional: 'Titre (optionnel)',
    mute: 'Muet',
    unmute: 'Activer le son',
    pause: 'Pause',
    subtitles: 'Sous-titres',
    nextEpisode: 'Épisode suivant',
    allCategories: 'Tous',
    close: 'Fermer',
    installApp: 'Installer',
  },
};
