const AUTOLAUNCH_KEY = 'kumoyomi:portal_autolaunch';
const LANG_KEY = 'kumoyomi:portal_lang';

const TRANSLATIONS = {
  en: {
    skipToContent: 'Skip to content',
    navFormats: 'Formats',
    navStory: '4-Koma',
    navThemes: 'Themes',
    navScreens: 'Showcase',
    pauseMotion: 'Pause or resume background motion',
    pauseMotionShort: 'Pause',
    playMotionShort: 'Play',
    heroBadge: '100% Local · Firefox & Chrome',
    heroTitle: 'Your Manga & Webtoon Universe, Inside Your Browser.',
    heroSubtitle:
      'Bookmark kumoyomi.github.io as your clean home portal. No backend servers, no tracking — plug in external JSON sources, clear Cloudflare seamlessly, and read anywhere offline.',
    repoInviteTitle: 'Repository Link Ready',
    repoInviteDesc: 'Open KumoYomi with this repository prefilled in Sources & Repos.',
    statusChecking: 'Detecting KumoYomi browser extension...',
    statusInstalled: 'KumoYomi v{{version}} detected and ready',
    statusMissing: 'KumoYomi extension not detected yet in this browser',
    launchBtn: 'Open KumoYomi Reader',
    launchRepoBtn: 'Open & Prefill Repository',
    releaseNotesBtn: 'v0.4.2 Releases',
    autoLaunchLabel: 'Auto-open KumoYomi whenever I visit this bookmark',
    countdownMsg: 'Opening KumoYomi in {{sec}}s...',
    cancelAutoLaunch: 'Stay on website',
    installFirefoxBtn: 'Install for Firefox',
    installChromeBtn: 'Install for Chrome',
    sourceGuideBtn: 'Source Guide ↗',
    installHint:
      'Already installed? Refresh once after enabling the extension — this page will automatically become your 1-click launcher.',
    spreadBubble1: 'Zero ads. Pure local speed!',
    formatsTitle: 'Interactive Webtoon Scroll & Manga Page Simulator',
    formatsLead:
      'Play with both reading styles right here: scroll inside the vertical Webtoon phone, or click left & right sides of the Manga canvas to turn inked spreads.',
    simWebtoonBadge: 'Webtoon Strip · Vertical',
    simWebtoonHint: 'Scroll inside ↓',
    wtScene1: 'Seamless vertical strips with custom width, gap spacing & smart preload.',
    simMangaBadge: 'Manga Double / Single Page · RTL & LTR',
    simPrevPage: '← Left / Prev',
    simTapTip: 'Click left or right edge of the page',
    simNextPage: 'Right / Next →',
    comicTitle: 'How KumoYomi Works in 4 Panels',
    comicLead: 'Zero central servers. Everything runs straight inside your own Firefox or Chrome browser.',
    koma1Title: 'Too Many Tabs & Popups',
    koma1Desc: 'Scattered scan sites, lost reading progress, aggressive ads and forgotten chapters.',
    koma2Title: 'Plug Any JSON Repository',
    koma2Desc: 'Add community GitHub repos or your own source templates — even convert Mihon repos.',
    koma3Title: 'Native Cloudflare Unlock',
    koma3Desc: 'Compact popup verification auto-closes once passed and keeps cookies cleanly isolated.',
    koma4Title: 'Read Offline & Customize',
    koma4Desc: 'Download chapters to IndexedDB, switch 4 themes × 6 color accents, export JSON anytime.',
    studioTitle: 'Paint Your Own Reading Atmosphere',
    studioLead:
      'Click any surface theme or gradient accent below to transform this website and preview KumoYomi’s built-in customization studio.',
    studioSurfaceLabel: 'Surfaces',
    studioAccentLabel: 'Color Accents',
    surfaceMidnight: 'Midnight',
    surfaceObsidian: 'AMOLED',
    surfaceTwilight: 'Twilight',
    surfacePaper: 'Warm Paper',
    galleryTitle: 'Inside the Extension',
    galleryLead: 'Click any panel to inspect the full interface up close.',
    galExplore: 'Unified Multi-Source Search',
    galDetails: 'Chapters & Offline Downloads',
    galSources: 'Repositories & Live Inspector',
    galSettings: 'Backup, Intervals & Preferences',
    builderTitle: 'Share a 1-Click Repository Link',
    builderDesc:
      'Paste any raw GitHub repository JSON URL below to create a bookmarkable link that opens KumoYomi directly with the repository prefilled.',
    builderCopyBtn: 'Copy Smart Link',
    builderCopiedBtn: 'Copied!',
    footerPrivacy: 'Privacy',
    footerAddSource: 'Create a Source',
  },
  fr: {
    skipToContent: 'Aller au contenu',
    navFormats: 'Formats',
    navStory: '4-Cases',
    navThemes: 'Thèmes',
    navScreens: 'Aperçus',
    pauseMotion: 'Mettre en pause ou relancer l’animation d’arrière-plan',
    pauseMotionShort: 'Pause',
    playMotionShort: 'Lire',
    heroBadge: '100 % Local · Firefox & Chrome',
    heroTitle: 'Votre Univers Manga & Webtoon, Directement Dans Votre Navigateur.',
    heroSubtitle:
      'Ajoutez kumoyomi.github.io à vos favoris comme portail d’accès propre. Zéro serveur, zéro pistage : branchez vos sources JSON, débloquez Cloudflare en douceur et lisez hors-ligne.',
    repoInviteTitle: 'Lien de dépôt détecté',
    repoInviteDesc: 'Ouvre KumoYomi avec ce dépôt pré-rempli dans Sources & Dépôts.',
    statusChecking: 'Détection de l’extension KumoYomi...',
    statusInstalled: 'Extension KumoYomi v{{version}} détectée et prête',
    statusMissing: 'Extension KumoYomi non détectée dans ce navigateur',
    launchBtn: 'Ouvrir le lecteur KumoYomi',
    launchRepoBtn: 'Ouvrir & pré-remplir le dépôt',
    releaseNotesBtn: 'Releases v0.4.2',
    autoLaunchLabel: 'Lancer KumoYomi automatiquement à l’ouverture de ce favori',
    countdownMsg: 'Ouverture de KumoYomi dans {{sec}} s...',
    cancelAutoLaunch: 'Rester sur le site',
    installFirefoxBtn: 'Installer sur Firefox',
    installChromeBtn: 'Installer sur Chrome',
    sourceGuideBtn: 'Créer une source ↗',
    installHint:
      'Déjà installée ? Actualisez la page une fois après activation : ce site deviendra automatiquement votre lanceur en 1 clic.',
    spreadBubble1: 'Zéro pub. Vitesse pure en local !',
    formatsTitle: 'Simulateur Interactif : Défilement Webtoon & Pages Manga',
    formatsLead:
      'Testez les deux modes ici même : faites défiler la bande Webtoon verticale à gauche, ou cliquez à gauche/droite sur la double-page Manga à droite.',
    simWebtoonBadge: 'Bande Webtoon · Vertical',
    simWebtoonHint: 'Défiler ici ↓',
    wtScene1: 'Lecture verticale fluide avec largeur, espacement et préchargement réglables.',
    simMangaBadge: 'Manga Page / Double-page · Gauche & Droite',
    simPrevPage: '← Gauche / Préc.',
    simTapTip: 'Cliquez sur le côté gauche ou droit de la page',
    simNextPage: 'Droite / Suiv. →',
    comicTitle: 'Comment Fonctionne KumoYomi en 4 Cases',
    comicLead: 'Zéro serveur central : tout tourne localement dans votre propre navigateur Firefox ou Chrome.',
    koma1Title: 'Trop d’onglets & de popups',
    koma1Desc: 'Sites dispersés, progression perdue, publicités invasives et chapitres oubliés.',
    koma2Title: 'Branchez N’importe Quel Dépôt JSON',
    koma2Desc: 'Ajoutez des dépôts GitHub ou vos propres modèles — et convertissez depuis Mihon.',
    koma3Title: 'Déblocage Cloudflare Natif',
    koma3Desc: 'Petite fenêtre dédiée qui se referme seule dès validation avec sessions isolées.',
    koma4Title: 'Lecture Hors-Ligne & Thèmes',
    koma4Desc: 'Téléchargez dans IndexedDB, choisissez parmi 4 thèmes × 6 couleurs et sauvegardez en JSON.',
    studioTitle: 'Peignez Votre Propre Ambiance de Lecture',
    studioLead:
      'Cliquez sur un thème de fond ou une couleur d’accentuation ci-dessous pour transformer ce site en direct et tester les palettes de KumoYomi.',
    studioSurfaceLabel: 'Fonds',
    studioAccentLabel: 'Couleurs d’accentuation',
    surfaceMidnight: 'Indigo Minuit',
    surfaceObsidian: 'AMOLED',
    surfaceTwilight: 'Crépuscule',
    surfacePaper: 'Papier Clair',
    galleryTitle: 'À l’Intérieur de l’Extension',
    galleryLead: 'Cliquez sur une capture pour l’ouvrir en plein écran.',
    galExplore: 'Recherche Multi-Sources Unifiée',
    galDetails: 'Chapitres & Téléchargements Hors-Ligne',
    galSources: 'Dépôts & Inspecteur en Direct',
    galSettings: 'Sauvegarde, Fréquence & Préférences',
    builderTitle: 'Partager un Lien Dépôt en 1 Clic',
    builderDesc:
      'Collez l’URL brute JSON d’un dépôt GitHub ci-dessous pour générer un lien partageable ouvrant directement KumoYomi avec le dépôt pré-rempli.',
    builderCopyBtn: 'Copier le lien',
    builderCopiedBtn: 'Copié !',
    footerPrivacy: 'Confidentialité',
    footerAddSource: 'Créer une source',
  },
  es: {
    skipToContent: 'Ir al contenido',
    navFormats: 'Formatos',
    navStory: '4-Koma',
    navThemes: 'Temas',
    navScreens: 'Galería',
    pauseMotion: 'Pausar o reanudar animación de fondo',
    pauseMotionShort: 'Pausa',
    playMotionShort: 'Reanudar',
    heroBadge: '100 % Local · Firefox y Chrome',
    heroTitle: 'Tu Universo Manga y Webtoon, Dentro de Tu Navegador.',
    heroSubtitle:
      'Guarda kumoyomi.github.io en favoritos como portal limpio. Sin servidores ni rastreo: conecta repositorios JSON externos, supera Cloudflare y lee sin conexión.',
    repoInviteTitle: 'Enlace de repositorio listo',
    repoInviteDesc: 'Abre KumoYomi con este repositorio prellenado en Fuentes y Repos.',
    statusChecking: 'Detectando la extensión KumoYomi...',
    statusInstalled: 'Extensión KumoYomi v{{version}} detectada',
    statusMissing: 'Extensión KumoYomi aún no detectada en este navegador',
    launchBtn: 'Abrir Lector KumoYomi',
    launchRepoBtn: 'Abrir y prellenar repositorio',
    releaseNotesBtn: 'Versiones v0.4.2',
    autoLaunchLabel: 'Abrir KumoYomi automáticamente al visitar este marcador',
    countdownMsg: 'Abriendo KumoYomi en {{sec}} s...',
    cancelAutoLaunch: 'Quedarse aquí',
    installFirefoxBtn: 'Instalar en Firefox',
    installChromeBtn: 'Instalar en Chrome',
    sourceGuideBtn: 'Guía de fuentes ↗',
    installHint:
      '¿Ya la instalaste? Recarga una vez tras activarla y esta página se convertirá en tu lanzador en 1 clic.',
    spreadBubble1: 'Sin anuncios. ¡Velocidad local!',
    formatsTitle: 'Simulador Interactivo: Scroll Webtoon y Páginas Manga',
    formatsLead:
      'Prueba ambos modos aquí: desplaza el Webtoon vertical o haz clic en los lados izquierdo y derecho del lienzo Manga.',
    simWebtoonBadge: 'Webtoon · Vertical',
    simWebtoonHint: 'Desplaza aquí ↓',
    wtScene1: 'Tiras verticales continuas con ancho, espaciado y precarga configurables.',
    simMangaBadge: 'Manga Doble / Página · Izquierda y Derecha',
    simPrevPage: '← Izq. / Ant.',
    simTapTip: 'Haz clic en el borde izquierdo o derecho',
    simNextPage: 'Der. / Sig. →',
    comicTitle: 'Cómo Funciona KumoYomi en 4 Viñetas',
    comicLead: 'Cero servidores centrales. Todo se ejecuta localmente en tu Firefox o Chrome.',
    koma1Title: 'Demasiadas pestañas',
    koma1Desc: 'Webs dispersas, progreso perdido, anuncios intrusivos y capítulos olvidados.',
    koma2Title: 'Conecta Repositorios JSON',
    koma2Desc: 'Añade repositorios de GitHub o plantillas propias, o convierte fuentes de Mihon.',
    koma3Title: 'Desbloqueo Cloudflare Nativo',
    koma3Desc: 'Ventana compacta automática que se cierra al validar el desafío.',
    koma4Title: 'Lectura Sin Conexión y Temas',
    koma4Desc: 'Descarga capítulos en IndexedDB, elige 4 temas × 6 acentos y exporta en JSON.',
    studioTitle: 'Pinta Tu Propia Atmósfera de Lectura',
    studioLead: 'Pulsa cualquier tema o color abajo para transformar esta web en vivo.',
    studioSurfaceLabel: 'Fondos',
    studioAccentLabel: 'Acentos',
    surfaceMidnight: 'Medianoche',
    surfaceObsidian: 'AMOLED',
    surfaceTwilight: 'Crepúsculo',
    surfacePaper: 'Papel Claro',
    galleryTitle: 'Dentro de la Extensión',
    galleryLead: 'Haz clic en cualquier captura para verla en detalle.',
    galExplore: 'Búsqueda Multi-Fuente Unificada',
    galDetails: 'Capítulos y Descargas Sin Conexión',
    galSources: 'Repositorios e Inspector en Vivo',
    galSettings: 'Copias de Seguridad y Preferencias',
    builderTitle: 'Comparte un Enlace de Repositorio',
    builderDesc: 'Pega una URL JSON de GitHub abajo para crear un enlace directo para KumoYomi.',
    builderCopyBtn: 'Copiar enlace',
    builderCopiedBtn: '¡Copiado!',
    footerPrivacy: 'Privacidad',
    footerAddSource: 'Crear fuente',
  },
  zh: {
    skipToContent: '跳至主要内容',
    navFormats: '阅读模式',
    navStory: '四格漫画',
    navThemes: '主题工坊',
    navScreens: '界面预览',
    pauseMotion: '暂停或恢复背景动画',
    pauseMotionShort: '暂停',
    playMotionShort: '播放',
    heroBadge: '100% 本地运行 · Firefox 与 Chrome',
    heroTitle: '属于你的漫画与条漫世界，就在浏览器中。',
    heroSubtitle:
      '将 kumoyomi.github.io 收藏为简洁主页入口。无后台服务器、零追踪——接入外部 JSON 书源，流畅通过 Cloudflare 验证，随时离线畅读。',
    repoInviteTitle: '仓库快捷链接已就绪',
    repoInviteDesc: '打开 KumoYomi 并在“书源与仓库”中自动填入该链接。',
    statusChecking: '正在检测 KumoYomi 浏览器扩展...',
    statusInstalled: '已检测到 KumoYomi v{{version}} 扩展',
    statusMissing: '当前浏览器尚未检测到 KumoYomi 扩展',
    launchBtn: '打开 KumoYomi 阅读器',
    launchRepoBtn: '打开并填入仓库链接',
    releaseNotesBtn: 'v0.4.2 发布页',
    autoLaunchLabel: '访问此书签时自动打开 KumoYomi',
    countdownMsg: '{{sec}} 秒后自动打开 KumoYomi...',
    cancelAutoLaunch: '留在本页',
    installFirefoxBtn: '安装 Firefox 版',
    installChromeBtn: '安装 Chrome 版',
    sourceGuideBtn: '书源编写指南 ↗',
    installHint: '已安装但未检测到？启用扩展后刷新一次本页，这里将自动成为一键启动入口。',
    spreadBubble1: '无广告 · 纯本地极速加载！',
    formatsTitle: '互动体验：条漫滚动 与 漫画双页翻页',
    formatsLead: '在这里直接试用两种阅读体验：上下滚动左侧条漫，或点击右侧漫画页面左右两侧翻页。',
    simWebtoonBadge: '条漫 · 纵向无缝滚动',
    simWebtoonHint: '在此滚动 ↓',
    wtScene1: '支持自定义宽度、页间距与智能预加载的顺滑条漫体验。',
    simMangaBadge: '单页 / 双页 · 左右方向自适应',
    simPrevPage: '← 左侧 / 上一页',
    simTapTip: '点击画布左侧或右侧区域即可翻页',
    simNextPage: '右侧 / 下一页 →',
    comicTitle: '四格漫画看懂 KumoYomi',
    comicLead: '无需中心服务器，一切都在您本地的 Firefox 或 Chrome 中运行。',
    koma1Title: '告别杂乱网页与弹窗',
    koma1Desc: '网站分散、进度丢失、广告干扰、忘记追更章节。',
    koma2Title: '接入任意 JSON 书源',
    koma2Desc: '导入 GitHub 社区仓库或自定义模板，还支持转换 Mihon 书源。',
    koma3Title: '原生 Cloudflare 解锁',
    koma3Desc: '独立小窗口验证后自动关闭，Cookie 隔离稳定保存。',
    koma4Title: '离线缓存与主题定制',
    koma4Desc: '章节缓存至 IndexedDB，4 种背景 × 6 种主题色，支持 JSON 备份。',
    studioTitle: '定制专属你的阅读配色氛围',
    studioLead: '点击下方任意背景与主题色，即刻预览网站与扩展内的视觉切换效果。',
    studioSurfaceLabel: '背景主题',
    studioAccentLabel: '主题强调色',
    surfaceMidnight: '午夜靛蓝',
    surfaceObsidian: 'AMOLED 黑',
    surfaceTwilight: '暮光紫',
    surfacePaper: '暖纸浅色',
    galleryTitle: '扩展界面实景展示',
    galleryLead: '点击任意卡片即可查看大图。',
    galExplore: '多源统一搜索与浏览',
    galDetails: '章节管理与离线下载',
    galSources: '书源仓库与实时解析调试',
    galSettings: '本地备份与自动追更设置',
    builderTitle: '生成一键书源分享链接',
    builderDesc: '粘贴任意 GitHub Raw 仓库 JSON 链接，生成可直接呼起 KumoYomi 的快捷网址。',
    builderCopyBtn: '复制链接',
    builderCopiedBtn: '已复制！',
    footerPrivacy: '隐私说明',
    footerAddSource: '开发书源',
  },
};

const MANGA_SPREADS = [
  {
    left: {
      num: 'P.01',
      label: 'ACT I',
      artBg: 'linear-gradient(140deg, #1e1b4b, #4338ca)',
      title: 'KUMO-YOMI',
      sfx: 'バサッ!!',
    },
    right: {
      num: 'P.02',
      label: 'OPEN',
      artBg: 'linear-gradient(140deg, #be185d, #6366f1)',
      title: 'CLICK SIDES TO TURN PAGES',
      sfx: 'めくり!',
    },
  },
  {
    left: {
      num: 'P.03',
      label: 'SPEED',
      artBg: 'linear-gradient(140deg, #0369a1, #06b6d4)',
      title: 'ANTI-HOTLINK DNR + TABPROXY',
      sfx: 'シュッ!!',
    },
    right: {
      num: 'P.04',
      label: 'CLEAR',
      artBg: 'linear-gradient(140deg, #047857, #10b981)',
      title: 'CLOUDFLARE POPUP AUTO-HIDE',
      sfx: 'ピカッ!',
    },
  },
  {
    left: {
      num: 'P.05',
      label: 'VAULT',
      artBg: 'linear-gradient(140deg, #6d28d9, #d946ef)',
      title: 'INDEXEDDB OFFLINE CACHE',
      sfx: 'ドン!',
    },
    right: {
      num: 'P.06',
      label: 'FIN',
      artBg: 'linear-gradient(140deg, #b45309, #f43f5e)',
      title: 'BOOKMARK & LAUNCH ANYTIME',
      sfx: '完 ★',
    },
  },
];

let currentLang = detectInitialLang();
let currentSpread = 0;
let autoLaunchTimer = null;
let installedVersion = null;

function detectInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // Ignore storage errors
  }
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('zh')) return 'zh';
  return 'en';
}

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replaceAll(`{{${k}}}`, String(v));
  }
  return text;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key) el.setAttribute('title', t(key));
  });
  document.querySelectorAll('.lang-switcher button').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
  });
  updatePortalUI();
}

const urlParams = new URLSearchParams(window.location.search);
const pendingRepoUrl = urlParams.get('add-repo') || urlParams.get('repo') || '';
const targetRouteHash = pendingRepoUrl
  ? `#/sources?add-repo=${encodeURIComponent(pendingRepoUrl)}`
  : '#/library';

function getLaunchBtnLabel() {
  return pendingRepoUrl ? t('launchRepoBtn') : t('launchBtn');
}

function updatePortalUI() {
  const dock = document.getElementById('portal-dock');
  const statusEl = document.getElementById('portal-status-text');
  const installedBox = document.getElementById('portal-installed');
  const missingBox = document.getElementById('portal-missing');
  const launchBtnText = document.querySelector('#launch-ext-btn [data-i18n="launchBtn"]');

  if (installedVersion) {
    dock.dataset.state = 'installed';
    statusEl.textContent = t('statusInstalled', { version: installedVersion });
    installedBox.hidden = false;
    missingBox.hidden = true;
    if (launchBtnText) launchBtnText.textContent = getLaunchBtnLabel();
  } else {
    dock.dataset.state = 'missing';
    statusEl.textContent = t('statusMissing');
    installedBox.hidden = true;
    missingBox.hidden = false;
  }
}

function launchExtension() {
  window.postMessage(
    { type: 'KUMOYOMI_LAUNCH', routeHash: targetRouteHash },
    window.location.origin,
  );
}

function markInstalled(version) {
  if (installedVersion === version) return;
  installedVersion = version || '0.4.2';
  updatePortalUI();

  const autoCheckbox = document.getElementById('autolaunch-checkbox');
  let autoEnabled = false;
  try {
    autoEnabled = localStorage.getItem(AUTOLAUNCH_KEY) === '1';
  } catch {
    // Ignore storage errors
  }
  if (autoCheckbox) autoCheckbox.checked = autoEnabled;

  if (autoEnabled && !window.location.hash.includes('stay') && !autoLaunchTimer) {
    startAutoLaunchCountdown();
  }
}

function startAutoLaunchCountdown() {
  const banner = document.getElementById('autolaunch-countdown');
  const textEl = document.getElementById('countdown-text');
  let remaining = 2;
  banner.hidden = false;
  textEl.textContent = t('countdownMsg', { sec: remaining });

  autoLaunchTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(autoLaunchTimer);
      autoLaunchTimer = null;
      banner.hidden = true;
      launchExtension();
    } else {
      textEl.textContent = t('countdownMsg', { sec: remaining });
    }
  }, 1000);
}

function renderMangaSpread() {
  const book = document.getElementById('manga-book');
  const readout = document.getElementById('sim-page-readout');
  const spread = MANGA_SPREADS[currentSpread];
  if (!book || !spread) return;

  book.innerHTML = `
    <div class="manga-leaf">
      <div class="leaf-meta"><span>${spread.left.num}</span><span>${spread.left.label}</span></div>
      <div class="leaf-art-box" style="background:${spread.left.artBg}">${spread.left.title}</div>
      <div class="leaf-meta"><span>${spread.left.sfx}</span><span>KUMOYOMI</span></div>
    </div>
    <div class="manga-leaf">
      <div class="leaf-meta"><span>${spread.right.num}</span><span>${spread.right.label}</span></div>
      <div class="leaf-art-box" style="background:${spread.right.artBg}">${spread.right.title}</div>
      <div class="leaf-meta"><span>${spread.right.sfx}</span><span>SPREAD ${currentSpread + 1}</span></div>
    </div>
  `;
  if (readout) {
    readout.textContent = `${currentSpread + 1} / ${MANGA_SPREADS.length}`;
  }
}

function stepMangaSpread(delta) {
  currentSpread = (currentSpread + delta + MANGA_SPREADS.length) % MANGA_SPREADS.length;
  renderMangaSpread();
}

function initSite() {
  // Show ?add-repo= invite card if URL carries one
  if (pendingRepoUrl) {
    const card = document.getElementById('repo-invite-card');
    const urlCode = document.getElementById('repo-invite-url');
    if (card && urlCode) {
      urlCode.textContent = pendingRepoUrl;
      card.hidden = false;
    }
  }

  // Language switcher
  document.querySelectorAll('.lang-switcher button').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLang = btn.dataset.lang || 'en';
      try {
        localStorage.setItem(LANG_KEY, currentLang);
      } catch {
        // Ignore storage errors
      }
      applyTranslations();
    });
  });

  // Pause / resume ambient motion button (WCAG 2.2.2)
  const motionBtn = document.getElementById('motion-toggle');
  const motionIcon = document.getElementById('motion-toggle-icon');
  const motionText = document.getElementById('motion-toggle-text');
  motionBtn?.addEventListener('click', () => {
    const paused = document.body.classList.toggle('motion-paused');
    if (motionIcon) motionIcon.textContent = paused ? '▶' : '⏸';
    if (motionText) motionText.textContent = t(paused ? 'playMotionShort' : 'pauseMotionShort');
  });

  // Extension launcher bridge detection
  const alreadyAttr = document.documentElement.dataset.kumoyomiInstalled;
  if (alreadyAttr) {
    markInstalled(alreadyAttr);
  }
  window.addEventListener('kumoyomi:ready', (e) => {
    const version = e?.detail?.version || '0.4.2';
    markInstalled(version);
  });
  window.addEventListener('message', (event) => {
    if (event.source !== window || event.origin !== window.location.origin) return;
    if (event.data?.type === 'KUMOYOMI_PONG') {
      markInstalled(event.data.version || '0.4.2');
    }
  });
  window.postMessage({ type: 'KUMOYOMI_PING' }, window.location.origin);

  // Fallback status update after ping timeout if not detected
  setTimeout(() => {
    if (!installedVersion) updatePortalUI();
  }, 350);

  document.getElementById('launch-ext-btn')?.addEventListener('click', launchExtension);

  document.getElementById('autolaunch-checkbox')?.addEventListener('change', (e) => {
    const checked = Boolean(e.target?.checked);
    try {
      localStorage.setItem(AUTOLAUNCH_KEY, checked ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  });

  document.getElementById('cancel-autolaunch')?.addEventListener('click', () => {
    if (autoLaunchTimer) {
      clearInterval(autoLaunchTimer);
      autoLaunchTimer = null;
    }
    const banner = document.getElementById('autolaunch-countdown');
    if (banner) banner.hidden = true;
  });

  // Manga Interactive Spread Simulator
  renderMangaSpread();
  document.getElementById('sim-prev')?.addEventListener('click', () => stepMangaSpread(-1));
  document.getElementById('sim-next')?.addEventListener('click', () => stepMangaSpread(1));
  document.getElementById('manga-stage')?.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = (e.clientX - rect.left) / Math.max(1, rect.width);
    if (rel < 0.5) stepMangaSpread(-1);
    else stepMangaSpread(1);
  });

  // Live Theme Studio Playground
  document.querySelectorAll('[data-surface-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-surface-pick') || 'midnight';
      document.documentElement.dataset.surface = val;
      document.documentElement.style.colorScheme = val === 'paper' ? 'light' : 'dark';
      document.querySelectorAll('[data-surface-pick]').forEach((b) =>
        b.classList.toggle('is-active', b === btn),
      );
    });
  });

  document.querySelectorAll('[data-accent-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-accent-pick') || 'aurora';
      document.documentElement.dataset.accent = val;
      document.querySelectorAll('[data-accent-pick]').forEach((b) =>
        b.classList.toggle('is-active', b === btn),
      );
    });
  });

  // Top-layer native Dialog Lightbox
  const dialog = document.getElementById('lightbox-dialog');
  const dialogImg = document.getElementById('lightbox-img');
  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-lightbox');
      if (src && dialogImg && dialog) {
        dialogImg.src = src;
        dialog.showModal();
      }
    });
  });
  document.getElementById('lightbox-close')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  // Smart Repo Link Builder
  const repoInput = document.getElementById('repo-link-input');
  const linkPreview = document.getElementById('smart-link-preview');
  const copyBtn = document.getElementById('copy-smart-link');

  function updateLinkPreview() {
    const val = (repoInput?.value || '').trim();
    const full = val
      ? `https://kumoyomi.github.io/?add-repo=${encodeURIComponent(val)}`
      : 'https://kumoyomi.github.io/?add-repo=...';
    if (linkPreview) linkPreview.textContent = full;
    return val ? full : '';
  }

  repoInput?.addEventListener('input', updateLinkPreview);
  copyBtn?.addEventListener('click', async () => {
    const url = updateLinkPreview();
    if (!url) {
      repoInput?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      const label = copyBtn.querySelector('[data-i18n]');
      if (label) {
        label.textContent = t('builderCopiedBtn');
        setTimeout(() => {
          label.textContent = t('builderCopyBtn');
        }, 1600);
      }
    } catch {
      // Clipboard blocked in non-focused context
    }
  });

  // Scroll-reveal fallback for browsers lacking native scroll-driven animation-timeline
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const els = document.querySelectorAll('.scroll-reveal');
    els.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 420ms ease-out, transform 420ms ease-out';
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
  }

  applyTranslations();
}

initSite();
