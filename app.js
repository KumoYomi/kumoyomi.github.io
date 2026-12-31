const AUTOLAUNCH_KEY = 'kumoyomi:portal_autolaunch';
const LANG_KEY = 'kumoyomi:portal_lang';
const THEME_KEY = 'kumoyomi:portal_theme';
const ACCENT_KEY = 'kumoyomi:portal_accent';

const OFFICIAL_SOURCES_REPO = 'https://github.com/KumoYomi-Sources/extensions-source';
const RELEASES_API_URL = 'https://api.github.com/repos/KumoYomi/kumoyomi/releases/latest';
const DEFAULT_VERSION = '0.6.0';

const TRANSLATIONS = {
  fr: {
    pageTitle: 'KumoYomi — Vos mangas en local, dans le navigateur',
    pageDesc:
      'Extension open source pour Firefox et Chrome. Sources JSON externes, lecture hors ligne et synchro Google Drive',
    skipToContent: 'Aller au contenu',
    navOverview: 'Aperçu',
    navThemes: 'Thèmes',
    navInstall: 'Installer',
    toggleTheme: 'Basculer entre Midnight et Paper',
    langAria: 'Choisir la langue',
    menuToggle: 'Ouvrir le menu',
    headerInstall: 'Installer',
    headerOpen: 'Ouvrir',
    repoInviteLabel: 'Dépôt prêt à ajouter',
    repoInviteOpen: 'Ouvrir dans KumoYomi',
    heroTitle: 'Vos mangas en local, dans le navigateur',
    heroSubhead:
      'Extension open source pour Firefox et Chrome. Sources JSON externes, lecture hors ligne et synchro Google Drive',
    heroInstallCta: 'Installer KumoYomi',
    heroGithubCta: 'Voir sur GitHub',
    heroOpenCta: 'Ouvrir KumoYomi',
    heroOpenRepoCta: 'Ouvrir et ajouter le dépôt',
    heroAddSourcesCta: 'Ajouter les sources',
    autoLaunchLabel: 'Ouvrir automatiquement au chargement',
    countdownMsg: 'Ouverture dans {{sec}} s',
    cancelAutoLaunch: 'Annuler',
    openFullscreen: 'Afficher la capture en plein écran',
    showcaseTitle: 'Conçu pour lire sans bruit',
    tabReader: 'Lecteur',
    tabLibrary: 'Bibliothèque',
    tabExplore: 'Explorer',
    tabDetail: 'Fiche & cache',
    tabSources: 'Sources',
    tabSync: 'Sync Drive',
    descReader: 'Webtoon continu, manga droite à gauche, zoom molette et raccourcis clavier',
    descLibrary: 'Catégories, badges de chapitres non lus et suivi des nouvelles sorties',
    descExplore: 'Recherche parallèle sur vos sources, compteur de chapitres et mode grille ou liste',
    descDetail: "Téléchargement hors ligne, cache persistant jusqu'à 5 Go et changement de source",
    descSources: "Dépôts JSON externes, vue en grille d'icônes et import depuis le catalogue Keiyoushi",
    descSync: 'Synchronisation bidirectionnelle via votre espace privé Google Drive, sans serveur',
    descPaper: 'Bibliothèque en thème Paper chaud pour la lecture en plein jour',
    themesTitle: 'Nuit profonde ou papier chaud',
    themesLead: "Basculez entre les deux ambiances et choisissez votre couleur d'accent",
    surfaceLabel: 'Ambiance',
    accentLabel: "Couleur d'accent",
    surfaceMidnight: 'Midnight',
    surfacePaper: 'Paper',
    compareAria: 'Comparer les thèmes Midnight et Paper',
    pillar1Title: '100 % local',
    pillar1Desc: 'Bibliothèque, historique et cache restent dans votre navigateur, sans compte ni suivi',
    pillar2Title: 'Sources externes',
    pillar2Desc: 'Aucun site intégré par défaut. Ajoutez un dépôt JSON communautaire ou écrivez le vôtre',
    pillar3Title: 'Lecture hors ligne',
    pillar3Desc: "Cache persistant réglable jusqu'à 5 Go, préchargement des pages et nettoyage auto",
    pillar4Title: 'Synchro Google Drive',
    pillar4Desc: 'Sauvegarde directe entre vos appareils via appDataFolder, zéro serveur intermédiaire',
    installTitle: 'Installer KumoYomi',
    firefoxStatus: 'En cours de validation sur AMO',
    firefoxAmoBtn: 'Page Firefox Add-ons',
    firefoxZipBtn: 'Télécharger le ZIP Firefox',
    firefoxStepsTitle: 'Test rapide depuis le ZIP',
    firefoxStep1: 'Ouvrez',
    firefoxStep2: 'Cliquez sur Ce Firefox puis Charger un module temporaire',
    firefoxStep3: 'Sélectionnez le fichier ZIP téléchargé',
    chromeTitle: 'Chrome, Brave & Edge',
    chromeStatus: 'Installation manuelle gratuite',
    chromeZipBtn: 'Télécharger le ZIP Chrome',
    chromeStepsTitle: 'Installation en 3 étapes',
    chromeStep1: "Décompressez l'archive dans un dossier fixe",
    chromeStep2Before: 'Ouvrez',
    chromeStep2Mid: 'et activez',
    chromeStep2Term: 'Mode développeur',
    chromeStep3Before: 'Cliquez sur',
    chromeStep3Term: "Charger l'extension non empaquetée",
    copyPath: 'Copier le chemin',
    sourcesLead: "KumoYomi démarre vide. Ajoutez le dépôt officiel des sources après l'installation",
    copyBtn: 'Copier',
    copiedBtn: 'Copié',
    addInKumoyomi: 'Ajouter dans KumoYomi',
    viewSourcesGithub: 'Voir les sources sur GitHub',
    builderToggle: 'Générer un lien de partage ?add-repo=',
    builderInputAria: 'URL du dépôt JSON',
    builderCopyBtn: 'Copier le lien',
    footerMeta: 'Open source · MIT',
    footerPrivacy: 'Confidentialité',
    footerSourcesGuide: 'Guide des sources',
    footerReleases: 'Releases',
    closeModal: 'Fermer',
    prevImage: 'Capture précédente',
    nextImage: 'Capture suivante',
  },
  en: {
    pageTitle: 'KumoYomi — Read manga locally in your browser',
    pageDesc:
      'Open-source extension for Firefox and Chrome with external JSON sources, offline reading, and Google Drive sync',
    skipToContent: 'Skip to content',
    navOverview: 'Overview',
    navThemes: 'Themes',
    navInstall: 'Install',
    toggleTheme: 'Switch between Midnight and Paper',
    langAria: 'Choose language',
    menuToggle: 'Open menu',
    headerInstall: 'Install',
    headerOpen: 'Open',
    repoInviteLabel: 'Repository ready to add',
    repoInviteOpen: 'Open in KumoYomi',
    heroTitle: 'Read manga locally in your browser',
    heroSubhead:
      'Open-source extension for Firefox and Chrome with external JSON sources, offline reading, and Google Drive sync',
    heroInstallCta: 'Install KumoYomi',
    heroGithubCta: 'View on GitHub',
    heroOpenCta: 'Open KumoYomi',
    heroOpenRepoCta: 'Open and add repository',
    heroAddSourcesCta: 'Add sources',
    autoLaunchLabel: 'Auto-open on page load',
    countdownMsg: 'Opening in {{sec}}s',
    cancelAutoLaunch: 'Cancel',
    openFullscreen: 'Open screenshot in fullscreen',
    showcaseTitle: 'Built for quiet reading sessions',
    tabReader: 'Reader',
    tabLibrary: 'Library',
    tabExplore: 'Explore',
    tabDetail: 'Detail & cache',
    tabSources: 'Sources',
    tabSync: 'Drive Sync',
    descReader: 'Continuous webtoon scroll, right-to-left manga spreads, wheel zoom, and keyboard shortcuts',
    descLibrary: 'Categories, unread chapter counts, and background release checks',
    descExplore: 'Parallel search across your sources, chapter counts, and grid or list view',
    descDetail: 'Offline chapter downloads, persistent cache up to 5 GB, and source switching',
    descSources: 'External JSON repositories, icon grid view, and import from the Keiyoushi catalog',
    descSync: 'Two-way sync through your private Google Drive appDataFolder with no middle server',
    descPaper: 'Library in warm Paper theme for daytime reading',
    themesTitle: 'Midnight dark or warm paper',
    themesLead: 'Switch between both reading surfaces and pick your accent color',
    surfaceLabel: 'Surface',
    accentLabel: 'Accent color',
    surfaceMidnight: 'Midnight',
    surfacePaper: 'Paper',
    compareAria: 'Compare Midnight and Paper themes',
    pillar1Title: '100% local',
    pillar1Desc: 'Your library, reading history, and cache stay inside your browser with no account or tracking',
    pillar2Title: 'External sources',
    pillar2Desc: 'No sites bundled by default. Add a community JSON repository or write your own',
    pillar3Title: 'Offline reading',
    pillar3Desc: 'Persistent cache up to 5 GB, page preloading, and automatic cleanup',
    pillar4Title: 'Google Drive sync',
    pillar4Desc: 'Direct sync between your devices via appDataFolder with zero intermediary servers',
    installTitle: 'Install KumoYomi',
    firefoxStatus: 'Pending review on AMO',
    firefoxAmoBtn: 'Firefox Add-ons page',
    firefoxZipBtn: 'Download Firefox ZIP',
    firefoxStepsTitle: 'Quick test from ZIP',
    firefoxStep1: 'Open',
    firefoxStep2: 'Select This Firefox then Load Temporary Add-on',
    firefoxStep3: 'Choose the downloaded ZIP archive',
    chromeTitle: 'Chrome, Brave & Edge',
    chromeStatus: 'Free manual install',
    chromeZipBtn: 'Download Chrome ZIP',
    chromeStepsTitle: 'Install in 3 steps',
    chromeStep1: 'Extract the archive into a permanent folder',
    chromeStep2Before: 'Open',
    chromeStep2Mid: 'and turn on',
    chromeStep2Term: 'Developer mode',
    chromeStep3Before: 'Click',
    chromeStep3Term: 'Load unpacked',
    copyPath: 'Copy path',
    sourcesLead: 'KumoYomi starts empty. Add the official sources repository after installing',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    addInKumoyomi: 'Add in KumoYomi',
    viewSourcesGithub: 'View sources on GitHub',
    builderToggle: 'Generate a ?add-repo= share link',
    builderInputAria: 'JSON repository URL',
    builderCopyBtn: 'Copy link',
    footerMeta: 'Open source · MIT',
    footerPrivacy: 'Privacy',
    footerSourcesGuide: 'Sources guide',
    footerReleases: 'Releases',
    closeModal: 'Close',
    prevImage: 'Previous screenshot',
    nextImage: 'Next screenshot',
  },
  es: {
    pageTitle: 'KumoYomi — Lee manga en local desde tu navegador',
    pageDesc:
      'Extensión open source para Firefox y Chrome con fuentes JSON externas, lectura sin conexión y sincronización con Google Drive',
    skipToContent: 'Ir al contenido',
    navOverview: 'Vista general',
    navThemes: 'Temas',
    navInstall: 'Instalar',
    toggleTheme: 'Cambiar entre Midnight y Paper',
    langAria: 'Elegir idioma',
    menuToggle: 'Abrir menú',
    headerInstall: 'Instalar',
    headerOpen: 'Abrir',
    repoInviteLabel: 'Repositorio listo para añadir',
    repoInviteOpen: 'Abrir en KumoYomi',
    heroTitle: 'Lee manga en local desde tu navegador',
    heroSubhead:
      'Extensión open source para Firefox y Chrome con fuentes JSON externas, lectura sin conexión y sincronización con Google Drive',
    heroInstallCta: 'Instalar KumoYomi',
    heroGithubCta: 'Ver en GitHub',
    heroOpenCta: 'Abrir KumoYomi',
    heroOpenRepoCta: 'Abrir y añadir repositorio',
    heroAddSourcesCta: 'Añadir fuentes',
    autoLaunchLabel: 'Abrir automáticamente al cargar',
    countdownMsg: 'Abriendo en {{sec}} s',
    cancelAutoLaunch: 'Cancelar',
    openFullscreen: 'Ver captura en pantalla completa',
    showcaseTitle: 'Diseñado para leer sin distracciones',
    tabReader: 'Lector',
    tabLibrary: 'Biblioteca',
    tabExplore: 'Explorar',
    tabDetail: 'Ficha y caché',
    tabSources: 'Fuentes',
    tabSync: 'Sync Drive',
    descReader: 'Webtoon continuo, manga de derecha a izquierda, zoom con rueda y atajos de teclado',
    descLibrary: 'Categorías, contadores de capítulos sin leer y seguimiento de novedades',
    descExplore: 'Búsqueda paralela en tus fuentes, recuento de capítulos y vista en cuadrícula o lista',
    descDetail: 'Descargas sin conexión, caché persistente de hasta 5 GB y cambio de fuente',
    descSources: 'Repositorios JSON externos, cuadrícula de iconos e importación desde Keiyoushi',
    descSync: 'Sincronización bidireccional mediante tu espacio privado en Google Drive, sin servidores',
    descPaper: 'Biblioteca en tema Paper cálido para lectura diurna',
    themesTitle: 'Noche profunda o papel cálido',
    themesLead: 'Alterna entre ambos ambientes y elige tu color de acento',
    surfaceLabel: 'Ambiente',
    accentLabel: 'Color de acento',
    surfaceMidnight: 'Midnight',
    surfacePaper: 'Paper',
    compareAria: 'Comparar los temas Midnight y Paper',
    pillar1Title: '100 % local',
    pillar1Desc: 'Tu biblioteca, historial y caché permanecen en tu navegador, sin cuentas ni rastreo',
    pillar2Title: 'Fuentes externas',
    pillar2Desc: 'Sin sitios integrados por defecto. Añade un repositorio JSON comunitario o crea el tuyo',
    pillar3Title: 'Lectura sin conexión',
    pillar3Desc: 'Caché persistente de hasta 5 GB, precarga de páginas y limpieza automática',
    pillar4Title: 'Sync Google Drive',
    pillar4Desc: 'Respaldo directo entre tus dispositivos vía appDataFolder, cero servidores intermedios',
    installTitle: 'Instalar KumoYomi',
    firefoxStatus: 'En revisión en AMO',
    firefoxAmoBtn: 'Página Firefox Add-ons',
    firefoxZipBtn: 'Descargar ZIP Firefox',
    firefoxStepsTitle: 'Prueba rápida con el ZIP',
    firefoxStep1: 'Abre',
    firefoxStep2: 'Pulsa Este Firefox y luego Cargar complemento temporal',
    firefoxStep3: 'Selecciona el archivo ZIP descargado',
    chromeTitle: 'Chrome, Brave y Edge',
    chromeStatus: 'Instalación manual gratuita',
    chromeZipBtn: 'Descargar ZIP Chrome',
    chromeStepsTitle: 'Instalación en 3 pasos',
    chromeStep1: 'Descomprime el archivo en una carpeta fija',
    chromeStep2Before: 'Abre',
    chromeStep2Mid: 'y activa',
    chromeStep2Term: 'Modo de desarrollador',
    chromeStep3Before: 'Pulsa',
    chromeStep3Term: 'Cargar extensión sin empaquetar',
    copyPath: 'Copiar ruta',
    sourcesLead: 'KumoYomi empieza vacío. Añade el repositorio oficial de fuentes tras la instalación',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    addInKumoyomi: 'Añadir en KumoYomi',
    viewSourcesGithub: 'Ver fuentes en GitHub',
    builderToggle: 'Generar un enlace para compartir ?add-repo=',
    builderInputAria: 'URL del repositorio JSON',
    builderCopyBtn: 'Copiar enlace',
    footerMeta: 'Open source · MIT',
    footerPrivacy: 'Privacidad',
    footerSourcesGuide: 'Guía de fuentes',
    footerReleases: 'Versiones',
    closeModal: 'Cerrar',
    prevImage: 'Captura anterior',
    nextImage: 'Captura siguiente',
  },
  zh: {
    pageTitle: 'KumoYomi — 在浏览器本地阅读漫画与条漫',
    pageDesc: '开源 Firefox 与 Chrome 扩展，支持外部 JSON 源、离线缓存与 Google Drive 同步。',
    skipToContent: '跳至主要内容',
    navOverview: '功能预览',
    navThemes: '主题配色',
    navInstall: '安装扩展',
    toggleTheme: '切换暗色与暖纸主题',
    langAria: '选择语言',
    menuToggle: '打开菜单',
    headerInstall: '安装',
    headerOpen: '打开',
    repoInviteLabel: '仓库链接已就绪',
    repoInviteOpen: '在 KumoYomi 中打开',
    heroTitle: '在浏览器本地阅读漫画与条漫',
    heroSubhead: '开源 Firefox 与 Chrome 扩展，支持外部 JSON 源、离线缓存与 Google Drive 同步。',
    heroInstallCta: '安装 KumoYomi',
    heroGithubCta: '访问 GitHub',
    heroOpenCta: '打开 KumoYomi',
    heroOpenRepoCta: '打开并添加仓库',
    heroAddSourcesCta: '添加书源仓库',
    autoLaunchLabel: '访问本页时自动打开',
    countdownMsg: '{{sec}} 秒后打开',
    cancelAutoLaunch: '取消',
    openFullscreen: '全屏查看截图',
    showcaseTitle: '安静专注的本地阅读体验',
    tabReader: '阅读器',
    tabLibrary: '书架',
    tabExplore: '发现',
    tabDetail: '详情与缓存',
    tabSources: '书源',
    tabSync: '云同步',
    descReader: '支持条漫连续滚动、漫画从右到左翻页、滚轮缩放与键盘快捷键。',
    descLibrary: '按分类管理收藏、显示未读章节数并后台检查更新。',
    descExplore: '多书源并行搜索、显示章节数量，并可切换网格或列表视图。',
    descDetail: '支持离线章节缓存、最高 5 GB 持久存储与一键切换书源。',
    descSources: '支持外部 JSON 仓库、图标网格视图，并可导入 Keiyoushi 目录。',
    descSync: '通过个人 Google Drive 私有空间双向同步，无需中间服务器。',
    descPaper: '暖纸浅色主题书架，适合白天长时间阅读。',
    themesTitle: '深夜暗色或暖纸浅色',
    themesLead: '在两种阅读氛围间切换，并自由挑选强调色。',
    surfaceLabel: '界面氛围',
    accentLabel: '强调色',
    surfaceMidnight: 'Midnight',
    surfacePaper: 'Paper',
    compareAria: '对比 Midnight 与 Paper 主题',
    pillar1Title: '完全本地运行',
    pillar1Desc: '书架、阅读记录与缓存均保存在本地浏览器中，无需账号与追踪。',
    pillar2Title: '外部书源架构',
    pillar2Desc: '默认不内置任何站点，可按需添加社区 JSON 仓库或自行编写。',
    pillar3Title: '离线阅读缓存',
    pillar3Desc: '最高可调 5 GB 持久缓存，支持页面预加载与自动清理。',
    pillar4Title: 'Google Drive 同步',
    pillar4Desc: '通过 appDataFolder 在多设备间直接同步，零中间服务器。',
    installTitle: '安装 KumoYomi',
    firefoxStatus: 'AMO 审核中',
    firefoxAmoBtn: 'Firefox 附加组件页',
    firefoxZipBtn: '下载 Firefox ZIP',
    firefoxStepsTitle: '使用 ZIP 快速体验',
    firefoxStep1: '打开',
    firefoxStep2: '进入“此 Firefox”并点击“临时载入附加组件”',
    firefoxStep3: '选择刚下载的 ZIP 压缩包',
    chromeTitle: 'Chrome、Brave 与 Edge',
    chromeStatus: '免费手动安装',
    chromeZipBtn: '下载 Chrome ZIP',
    chromeStepsTitle: '三步完成安装',
    chromeStep1: '将压缩包解压至固定文件夹',
    chromeStep2Before: '打开',
    chromeStep2Mid: '并开启',
    chromeStep2Term: '开发者模式',
    chromeStep3Before: '点击',
    chromeStep3Term: '加载已解压的扩展程序',
    copyPath: '复制地址',
    sourcesLead: 'KumoYomi 安装后默认为空，请按需添加官方书源仓库。',
    copyBtn: '复制',
    copiedBtn: '已复制',
    addInKumoyomi: '添加到 KumoYomi',
    viewSourcesGithub: '在 GitHub 查看书源',
    builderToggle: '生成 ?add-repo= 分享链接',
    builderInputAria: 'JSON 仓库地址',
    builderCopyBtn: '复制链接',
    footerMeta: '开源项目 · MIT',
    footerPrivacy: '隐私说明',
    footerSourcesGuide: '书源指南',
    footerReleases: '版本发布',
    closeModal: '关闭',
    prevImage: '上一张截图',
    nextImage: '下一张截图',
  },
};

const SHOWCASE_TABS = [
  {
    id: 'reader',
    src: './assets/screenshots/02-reader-webtoon.webp',
    captionKey: 'descReader',
    keycaps: ['←', '→', 'F', '?'],
  },
  {
    id: 'library',
    src: './assets/screenshots/01-library-midnight.webp',
    captionKey: 'descLibrary',
    keycaps: ['Ctrl K'],
  },
  {
    id: 'explore',
    src: './assets/screenshots/03-explore.webp',
    captionKey: 'descExplore',
    keycaps: [],
  },
  {
    id: 'detail',
    src: './assets/screenshots/04-manga-detail.webp',
    captionKey: 'descDetail',
    keycaps: [],
  },
  {
    id: 'sources',
    src: './assets/screenshots/05-sources-grid.webp',
    captionKey: 'descSources',
    keycaps: [],
  },
  {
    id: 'sync',
    src: './assets/screenshots/06-settings-sync.webp',
    captionKey: 'descSync',
    keycaps: [],
  },
];

const LIGHTBOX_ITEMS = [
  ...SHOWCASE_TABS.map((item) => ({ src: item.src, captionKey: item.captionKey })),
  { src: './assets/screenshots/07-library-paper.webp', captionKey: 'descPaper' },
];

const VALID_THEMES = new Set(['dark', 'paper']);
const VALID_ACCENTS = new Set(['crimson', 'indigo', 'sky', 'emerald', 'amber', 'violet']);

const urlParams = new URLSearchParams(window.location.search);
const pendingRepoUrl = (urlParams.get('add-repo') || urlParams.get('repo') || '').trim();
const targetRouteHash = pendingRepoUrl
  ? `#/sources?add-repo=${encodeURIComponent(pendingRepoUrl)}`
  : '#/library';
const officialSourcesRouteHash = `#/sources?add-repo=${encodeURIComponent(OFFICIAL_SOURCES_REPO)}`;

let currentLang = detectInitialLang();
let currentTheme = detectInitialTheme();
let currentAccent = detectInitialAccent();
let activeTabId = 'reader';
let activeLightboxIndex = 0;
let installedVersion = null;
let autoLaunchInterval = null;
let autoLaunchTimeout = null;
let splitPercent = 50;

function detectInitialLang() {
  const paramLang = (urlParams.get('lang') || '').toLowerCase();
  if (paramLang && TRANSLATIONS[paramLang]) return paramLang;
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // Ignore storage access errors
  }
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('zh')) return 'zh';
  return 'en';
}

function detectInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && VALID_THEMES.has(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function detectInitialAccent() {
  try {
    const saved = localStorage.getItem(ACCENT_KEY);
    if (saved && VALID_ACCENTS.has(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'crimson';
}

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  let value = dict[key] ?? TRANSLATIONS.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    value = value.replaceAll(`{{${k}}}`, String(v));
  }
  return value;
}

function applyTranslations() {
  document.documentElement.lang = currentLang === 'zh' ? 'zh-Hans' : currentLang;
  document.title = t('pageTitle');
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', t('pageDesc'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) el.setAttribute('aria-label', t(key));
  });

  const compareHandle = document.getElementById('compare-handle');
  if (compareHandle) compareHandle.setAttribute('aria-label', t('compareAria'));

  const langSelect = document.getElementById('lang-select');
  if (langSelect) langSelect.value = currentLang;

  renderActiveShowcaseCaption();
  updatePortalUI();
  updateLightboxCaption();
}

function setTheme(theme, { moveSlider = false } = {}) {
  if (!VALID_THEMES.has(theme)) return;
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === 'paper' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage access errors
  }

  document.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    const active = btn.getAttribute('data-theme-pick') === theme;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (moveSlider) {
    animateSplitTo(theme === 'dark' ? 76 : 24);
  }
}

function setAccent(accent) {
  if (!VALID_ACCENTS.has(accent)) return;
  currentAccent = accent;
  document.documentElement.dataset.accent = accent;
  try {
    localStorage.setItem(ACCENT_KEY, accent);
  } catch {
    // Ignore storage access errors
  }

  document.querySelectorAll('[data-accent-pick]').forEach((btn) => {
    const active = btn.getAttribute('data-accent-pick') === accent;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

/* ==========================================================================
   Live Extension Launcher Handshake
   ========================================================================== */

function launchExtension(routeHash = targetRouteHash) {
  window.postMessage(
    { type: 'KUMOYOMI_LAUNCH', routeHash },
    window.location.origin,
  );
}

function updatePortalUI() {
  const missingActions = document.getElementById('hero-actions-missing');
  const installedActions = document.getElementById('hero-actions-installed');
  const statusRow = document.getElementById('hero-status-row');
  const versionText = document.getElementById('hero-version-text');
  const launchBtn = document.getElementById('launch-ext-btn');
  const headerCta = document.getElementById('header-cta');
  const repoInviteLaunch = document.getElementById('repo-invite-launch');
  const repoInviteInstall = document.getElementById('repo-invite-install');
  const officialLaunch = document.getElementById('official-repo-launch');
  const officialGithub = document.getElementById('official-repo-github');

  if (installedVersion) {
    if (missingActions) missingActions.hidden = true;
    if (installedActions) installedActions.hidden = false;
    if (statusRow) statusRow.hidden = false;
    if (versionText) {
      const clean = String(installedVersion).replace(/^v/i, '');
      versionText.textContent = `v${clean}`;
    }
    if (launchBtn) {
      launchBtn.textContent = pendingRepoUrl ? t('heroOpenRepoCta') : t('heroOpenCta');
    }
    if (headerCta) {
      headerCta.textContent = t('headerOpen');
      headerCta.setAttribute('href', '#top');
    }
    if (repoInviteLaunch) repoInviteLaunch.hidden = false;
    if (repoInviteInstall) repoInviteInstall.hidden = true;
    if (officialLaunch) officialLaunch.hidden = false;
    if (officialGithub) officialGithub.hidden = true;
  } else {
    if (missingActions) missingActions.hidden = false;
    if (installedActions) installedActions.hidden = true;
    if (statusRow) statusRow.hidden = true;
    if (headerCta) {
      headerCta.textContent = t('headerInstall');
      headerCta.setAttribute('href', '#install');
    }
    if (repoInviteLaunch) repoInviteLaunch.hidden = true;
    if (repoInviteInstall) repoInviteInstall.hidden = false;
    if (officialLaunch) officialLaunch.hidden = true;
    if (officialGithub) officialGithub.hidden = false;
  }
}

function cancelAutoLaunch() {
  if (autoLaunchInterval) {
    clearInterval(autoLaunchInterval);
    autoLaunchInterval = null;
  }
  if (autoLaunchTimeout) {
    clearTimeout(autoLaunchTimeout);
    autoLaunchTimeout = null;
  }
  const countdownEl = document.getElementById('autolaunch-countdown');
  if (countdownEl) countdownEl.hidden = true;
}

function startAutoLaunchCountdown() {
  const countdownEl = document.getElementById('autolaunch-countdown');
  const textEl = document.getElementById('countdown-text');
  if (!countdownEl || !textEl) return;

  let remainingMs = 1500;
  const formatSec = (ms) => (ms / 1000).toFixed(1);

  countdownEl.hidden = false;
  textEl.textContent = t('countdownMsg', { sec: formatSec(remainingMs) });

  autoLaunchInterval = setInterval(() => {
    remainingMs = Math.max(0, remainingMs - 500);
    if (remainingMs > 0) {
      textEl.textContent = t('countdownMsg', { sec: formatSec(remainingMs) });
    }
  }, 500);

  autoLaunchTimeout = setTimeout(() => {
    cancelAutoLaunch();
    launchExtension(targetRouteHash);
  }, 1500);
}

function markInstalled(version) {
  const nextVersion = version || DEFAULT_VERSION;
  if (installedVersion === nextVersion) return;
  installedVersion = nextVersion;
  updatePortalUI();

  const autoCheckbox = document.getElementById('autolaunch-checkbox');
  let autoEnabled = false;
  try {
    autoEnabled = localStorage.getItem(AUTOLAUNCH_KEY) === '1';
  } catch {
    // Ignore storage access errors
  }
  if (autoCheckbox) autoCheckbox.checked = autoEnabled;

  if (autoEnabled && !window.location.hash.includes('stay') && !autoLaunchTimeout) {
    startAutoLaunchCountdown();
  }
}

/* ==========================================================================
   Showcase Tabs
   ========================================================================== */

function renderActiveShowcaseCaption() {
  const tab = SHOWCASE_TABS.find((item) => item.id === activeTabId) || SHOWCASE_TABS[0];
  const captionEl = document.getElementById('showcase-caption-text');
  const keycapsEl = document.getElementById('showcase-keycaps');

  if (captionEl) captionEl.textContent = t(tab.captionKey);
  if (keycapsEl) {
    keycapsEl.innerHTML = '';
    for (const key of tab.keycaps) {
      const kbd = document.createElement('kbd');
      kbd.textContent = key;
      keycapsEl.appendChild(kbd);
    }
    keycapsEl.hidden = tab.keycaps.length === 0;
  }
}

function selectShowcaseTab(tabId) {
  const tab = SHOWCASE_TABS.find((item) => item.id === tabId);
  if (!tab) return;
  activeTabId = tabId;

  document.querySelectorAll('.showcase-tab').forEach((btn) => {
    const isActive = btn.getAttribute('data-tab') === tabId;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  document.querySelectorAll('[data-stage-img]').forEach((img) => {
    img.classList.toggle('is-active', img.getAttribute('data-stage-img') === tabId);
  });

  const panel = document.getElementById('showcase-panel');
  if (panel) panel.setAttribute('aria-labelledby', `tab-${tabId}`);

  renderActiveShowcaseCaption();
}

/* ==========================================================================
   Pixel-Aligned Midnight / Paper Comparison Slider
   ========================================================================== */

let splitAnimFrame = null;

function setSplit(value) {
  splitPercent = Math.max(0, Math.min(100, value));
  const stage = document.getElementById('compare-stage');
  const handle = document.getElementById('compare-handle');
  const pillLeft = document.getElementById('compare-pill-left');
  const pillRight = document.getElementById('compare-pill-right');

  if (stage) stage.style.setProperty('--split', `${splitPercent.toFixed(2)}%`);
  if (handle) handle.setAttribute('aria-valuenow', String(Math.round(splitPercent)));
  if (pillLeft) pillLeft.classList.toggle('is-hidden', splitPercent < 18);
  if (pillRight) pillRight.classList.toggle('is-hidden', splitPercent > 82);
}

function animateSplitTo(target) {
  if (splitAnimFrame) cancelAnimationFrame(splitAnimFrame);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    setSplit(target);
    return;
  }
  const start = splitPercent;
  const delta = target - start;
  const startTime = performance.now();
  const duration = 260;

  function tick(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    setSplit(start + delta * eased);
    if (progress < 1) {
      splitAnimFrame = requestAnimationFrame(tick);
    } else {
      splitAnimFrame = null;
    }
  }
  splitAnimFrame = requestAnimationFrame(tick);
}

function initCompareSlider() {
  const stage = document.getElementById('compare-stage');
  const handle = document.getElementById('compare-handle');
  if (!stage || !handle) return;

  let dragging = false;

  const updateFromClientX = (clientX) => {
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(pct);
  };

  stage.addEventListener('pointerdown', (e) => {
    if (splitAnimFrame) {
      cancelAnimationFrame(splitAnimFrame);
      splitAnimFrame = null;
    }
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  const endDrag = () => {
    dragging = false;
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  handle.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 1 : 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit(splitPercent - step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit(splitPercent + step);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplit(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplit(100);
    }
  });

  setSplit(50);
}

/* ==========================================================================
   Lightbox Modal
   ========================================================================== */

function updateLightboxCaption() {
  const item = LIGHTBOX_ITEMS[activeLightboxIndex];
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  if (!item) return;
  if (caption) caption.textContent = t(item.captionKey);
  if (counter) counter.textContent = `${activeLightboxIndex + 1} / ${LIGHTBOX_ITEMS.length}`;
}

function showLightboxAt(index) {
  activeLightboxIndex = (index + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length;
  const item = LIGHTBOX_ITEMS[activeLightboxIndex];
  const img = document.getElementById('lightbox-img');
  if (img && item) {
    img.src = item.src;
    img.alt = t(item.captionKey);
  }
  updateLightboxCaption();
}

function openLightbox(index) {
  const dialog = document.getElementById('lightbox-dialog');
  if (!dialog) return;
  showLightboxAt(index);
  if (!dialog.open) dialog.showModal();
}

/* ==========================================================================
   GitHub Releases Latest Asset Refresh
   ========================================================================== */

async function refreshLatestRelease() {
  try {
    const response = await fetch(RELEASES_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!response.ok) return;
    const data = await response.json();
    if (!data || typeof data !== 'object') return;

    const tag = typeof data.tag_name === 'string' && data.tag_name.trim() ? data.tag_name.trim() : `v${DEFAULT_VERSION}`;
    const releaseMeta = document.getElementById('release-meta');
    if (releaseMeta) {
      releaseMeta.textContent = `${tag} · MIT`;
    }

    const assets = Array.isArray(data.assets) ? data.assets : [];
    const firefoxAsset = assets.find((a) => {
      const name = String(a?.name || '').toLowerCase();
      return name.includes('firefox') && (name.endsWith('.zip') || name.endsWith('.xpi'));
    });
    const chromeAsset = assets.find((a) => {
      const name = String(a?.name || '').toLowerCase();
      return (name.includes('chrome') || name.includes('chromium')) && name.endsWith('.zip');
    });

    const firefoxBtn = document.getElementById('download-firefox-zip');
    const chromeBtn = document.getElementById('download-chrome-zip');
    if (firefoxBtn && firefoxAsset?.browser_download_url) {
      firefoxBtn.href = firefoxAsset.browser_download_url;
    }
    if (chromeBtn && chromeAsset?.browser_download_url) {
      chromeBtn.href = chromeAsset.browser_download_url;
    }
  } catch {
    // Keep clean v0.6.0 + releases/latest fallback silently
  }
}

/* ==========================================================================
   Clipboard Helper
   ========================================================================== */

async function copyText(text) {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/* ==========================================================================
   Initialization
   ========================================================================== */

function initSite() {
  setTheme(currentTheme);
  setAccent(currentAccent);

  // ?add-repo= banner
  if (pendingRepoUrl) {
    const banner = document.getElementById('repo-invite-banner');
    const urlEl = document.getElementById('repo-invite-url');
    if (banner && urlEl) {
      urlEl.textContent = pendingRepoUrl;
      banner.hidden = false;
    }
  }

  // Header scroll border state
  const header = document.getElementById('site-header');
  const syncHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  // Mobile nav drawer
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const closeMobileMenu = () => {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
    header?.classList.remove('is-menu-open');
  };
  menuBtn?.addEventListener('click', () => {
    if (!mobileDrawer) return;
    const nextOpen = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(nextOpen));
    mobileDrawer.hidden = !nextOpen;
    header?.classList.toggle('is-menu-open', nextOpen);
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Language selector
  const langSelect = document.getElementById('lang-select');
  langSelect?.addEventListener('change', (e) => {
    const next = e.target?.value;
    if (next && TRANSLATIONS[next]) {
      currentLang = next;
      try {
        localStorage.setItem(LANG_KEY, currentLang);
      } catch {
        // Ignore storage access errors
      }
      applyTranslations();
    }
  });

  // Header theme toggle button
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    setTheme(currentTheme === 'dark' ? 'paper' : 'dark');
  });

  // Header CTA acts as direct launcher when extension is detected
  document.getElementById('header-cta')?.addEventListener('click', (e) => {
    if (installedVersion) {
      e.preventDefault();
      launchExtension(targetRouteHash);
    }
  });

  // Extension launcher protocol (100% compatible with launcher.content.ts)
  const alreadyAttr = document.documentElement.dataset.kumoyomiInstalled;
  if (alreadyAttr) {
    markInstalled(alreadyAttr);
  }
  window.addEventListener('kumoyomi:ready', (e) => {
    markInstalled(e?.detail?.version || DEFAULT_VERSION);
  });
  window.addEventListener('message', (event) => {
    if (event.source !== window || event.origin !== window.location.origin) return;
    if (event.data?.type === 'KUMOYOMI_PONG') {
      markInstalled(event.data.version || DEFAULT_VERSION);
    } else if (event.data?.type === 'KUMOYOMI_LAUNCHED') {
      cancelAutoLaunch();
    }
  });
  window.postMessage({ type: 'KUMOYOMI_PING' }, window.location.origin);

  // Launch buttons
  document.getElementById('launch-ext-btn')?.addEventListener('click', () => {
    launchExtension(targetRouteHash);
  });
  document.getElementById('launch-sources-btn')?.addEventListener('click', () => {
    launchExtension(officialSourcesRouteHash);
  });
  document.getElementById('repo-invite-launch')?.addEventListener('click', () => {
    launchExtension(targetRouteHash);
  });
  document.getElementById('official-repo-launch')?.addEventListener('click', () => {
    launchExtension(officialSourcesRouteHash);
  });

  // Auto-launch toggle & cancel
  document.getElementById('autolaunch-checkbox')?.addEventListener('change', (e) => {
    const checked = Boolean(e.target?.checked);
    try {
      localStorage.setItem(AUTOLAUNCH_KEY, checked ? '1' : '0');
    } catch {
      // Ignore storage access errors
    }
    if (!checked) cancelAutoLaunch();
  });
  document.getElementById('cancel-autolaunch')?.addEventListener('click', cancelAutoLaunch);

  // ?add-repo= copy button
  const repoInviteCopy = document.getElementById('repo-invite-copy');
  repoInviteCopy?.addEventListener('click', async () => {
    if (await copyText(pendingRepoUrl)) {
      repoInviteCopy.textContent = t('copiedBtn');
      setTimeout(() => {
        repoInviteCopy.textContent = t('copyBtn');
      }, 1600);
    }
  });

  // Showcase tabs + keyboard arrow navigation
  const tabsList = document.getElementById('showcase-tabs');
  tabsList?.querySelectorAll('.showcase-tab').forEach((btn, idx, allBtns) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tab');
      if (id) selectShowcaseTab(id);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const nextBtn = allBtns[(idx + delta + allBtns.length) % allBtns.length];
      nextBtn.focus();
      const id = nextBtn.getAttribute('data-tab');
      if (id) selectShowcaseTab(id);
    });
  });

  // Hero & Showcase lightbox triggers
  document.getElementById('hero-window-btn')?.addEventListener('click', () => {
    openLightbox(currentTheme === 'paper' ? LIGHTBOX_ITEMS.length - 1 : 1);
  });
  document.getElementById('showcase-stage-btn')?.addEventListener('click', () => {
    const idx = SHOWCASE_TABS.findIndex((item) => item.id === activeTabId);
    openLightbox(idx >= 0 ? idx : 0);
  });

  // Theme & Accent controls in #themes
  document.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-theme-pick');
      if (val) setTheme(val, { moveSlider: true });
    });
  });

  document.querySelectorAll('[data-accent-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-accent-pick');
      if (val) setAccent(val);
    });
  });

  initCompareSlider();

  // Inline micro copy buttons (about:debugging & chrome://extensions)
  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-text') || '';
      if (await copyText(value)) {
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.classList.remove('is-copied');
        }, 1600);
      }
    });
  });

  // Official sources copy button
  const copyOfficialBtn = document.getElementById('copy-official-repo');
  copyOfficialBtn?.addEventListener('click', async () => {
    if (await copyText(OFFICIAL_SOURCES_REPO)) {
      copyOfficialBtn.textContent = t('copiedBtn');
      setTimeout(() => {
        copyOfficialBtn.textContent = t('copyBtn');
      }, 1600);
    }
  });

  // Collapsible ?add-repo= link builder
  const repoInput = document.getElementById('repo-link-input');
  const linkPreview = document.getElementById('smart-link-preview');
  const copySmartBtn = document.getElementById('copy-smart-link');

  const updateLinkPreview = () => {
    const val = (repoInput?.value || '').trim();
    const full = val
      ? `https://kumoyomi.github.io/?add-repo=${encodeURIComponent(val)}`
      : 'https://kumoyomi.github.io/?add-repo=...';
    if (linkPreview) linkPreview.textContent = full;
    return val ? full : '';
  };

  repoInput?.addEventListener('input', updateLinkPreview);
  copySmartBtn?.addEventListener('click', async () => {
    const url = updateLinkPreview();
    if (!url) {
      repoInput?.focus();
      return;
    }
    if (await copyText(url)) {
      copySmartBtn.textContent = t('copiedBtn');
      setTimeout(() => {
        copySmartBtn.textContent = t('builderCopyBtn');
      }, 1600);
    }
  });

  // Lightbox controls & keyboard navigation
  const dialog = document.getElementById('lightbox-dialog');
  document.getElementById('lightbox-close')?.addEventListener('click', () => dialog?.close());
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    showLightboxAt(activeLightboxIndex - 1);
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    showLightboxAt(activeLightboxIndex + 1);
  });
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showLightboxAt(activeLightboxIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showLightboxAt(activeLightboxIndex + 1);
    }
  });

  applyTranslations();
  selectShowcaseTab(activeTabId);
  void refreshLatestRelease();
}

initSite();
