(() => {
  const T = {"es": {"nav.home": "Inicio", "nav.atrapo": "Atrapo", "nav.alargo": "Alargo", "dl.forMac": "Descargar para Mac", "dl.forWin": "Descargar para Windows", "dl.default": "Descargar", "dl.mobile": "Son apps de ordenador. Ábrela desde tu Mac o PC.", "dl.meta": "Versión {v} · {size}", "dl.others": "¿Otro sistema? Mac con Intel, Mac con Apple Silicon o Windows, abajo.", "dl.title": "Descargas", "dl.macArm": "Mac con Apple Silicon (M1 o posterior)", "dl.macIntel": "Mac con Intel", "dl.win": "Windows 10 y 11 (64 bits)", "dl.soon": "Disponible muy pronto.", "dl.version": "Versión {v}, {date}.", "inst.title": "La primera vez que la abres", "inst.mac1": "Abre el archivo <code>.dmg</code> y arrastra la app a la carpeta Aplicaciones.", "inst.mac2": "Ábrela desde Aplicaciones. macOS dirá que no puede verificarla: pulsa <b>Hecho</b>. (En macOS 14 o anterior: clic derecho sobre la app, <b>Abrir</b>.)", "inst.mac3": "Ve a <b>Ajustes del Sistema, Privacidad y seguridad</b>, baja hasta el aviso de la app y pulsa <b>Abrir de todos modos</b>.", "inst.mac4": "Confirma con tu contraseña. Solo hace falta esta primera vez.", "inst.macCmd": "Sin ningún aviso: abre la app <b>Terminal</b>, pega esta línea y pulsa Intro. Descarga, comprueba e instala la app por ti.", "inst.win1": "Ejecuta el instalador <code>.exe</code> que has descargado.", "inst.win2": "Si aparece «Windows protegió su PC», pulsa <b>Más información</b> y luego <b>Ejecutar de todas formas</b>.", "inst.win3": "Si Windows 11 dice «Control Inteligente de Aplicaciones bloqueó una aplicación», ese aviso no tiene botón para continuar. Abre <b>Seguridad de Windows, Control de aplicaciones y navegador, Configuración del Control inteligente de aplicaciones</b> y elige <b>Desactivado</b>. Ojo: una vez desactivado no se puede volver a activar sin reinstalar Windows. Después ejecuta el instalador otra vez.", "inst.win4": "Sigue el instalador y abre la app desde el menú Inicio.", "inst.why": "Son proyectos independientes y gratuitos, y no pagan los certificados de Apple y Microsoft (cientos de euros al año). Por eso tu sistema pide una confirmación la primera vez. El aviso no significa que haya un virus, pero si prefieres no confiar, no las instales.", "foot.nobrand": "Atrapo y Alargo no tienen relación con Spotify, YouTube, Pinterest ni ninguna otra marca citada; sus nombres solo indican con qué enlaces funciona Atrapo.", "foot.code": "Código abierto (licencia MIT): <a href=\"https://github.com/gabirz74/atrapo\">Atrapo</a> y <a href=\"https://github.com/gabirz74/alargo\">Alargo</a> en GitHub. Los instaladores aún no están firmados.", "foot.privacy": "Privacidad: ninguna de las dos apps envía tus datos a ningún sitio. <a href=\"https://github.com/gabirz74/atrapo/blob/main/PRIVACY.md\">Más información</a>.", "hub.title": "Dos apps gratuitas para tu música.", "hub.lede": "Atrapo descarga. Alargo alarga. Para Mac y Windows, de código abierto, sin cuentas y sin pagar nada.", "hub.atrapo.kind": "Descarga música, vídeo e imágenes pegando un enlace.", "hub.atrapo.p": "Playlists enteras de Spotify en un .zip, YouTube en la calidad que quieras y Pinterest en su resolución original.", "hub.alargo.kind": "Crea versiones extended de tus canciones.", "hub.alargo.p": "Intro instrumental o progresiva, versión corta Quick Hitter, final en acapela u outro con ritmo y control total. Pensada para DJs.", "hub.more": "Saber más", "tl.intro": "<b>Intro</b> instrumental", "tl.song": "Tu canción, entera", "tl.acap": "<b>Acapela</b> final", "a.title": "Atrapo: descarga música, vídeo e imágenes pegando un enlace", "a.ph": "Pega un enlace", "a.lede": "Una app para Mac y Windows. Pega un enlace de Spotify, YouTube, Pinterest y más, y guarda los archivos originales en tu ordenador. Gratis, sin cuentas y sin el límite de 100 canciones.", "a.what.title": "Qué hace", "a.what.spotify.t": "Playlists enteras de Spotify", "a.what.spotify.p": "Pega una playlist de cualquier tamaño y recibe un solo .zip con todas las canciones, con título, artista, álbum y portada.", "a.what.youtube.t": "YouTube: vídeo o solo audio", "a.what.youtube.p": "Elige la calidad: hasta 4K en vídeo o el audio original sin recomprimir. También MP3, M4A, FLAC, subtítulos y recortes.", "a.what.pinterest.t": "Pinterest, en original", "a.what.pinterest.p": "Pines, tableros y perfiles con imágenes y vídeos a su resolución original y con el nombre que tenían.", "a.what.local.t": "Todo en tu ordenador", "a.what.local.p": "No hay servidor ni cuenta. Los archivos van directos a tu carpeta de descargas y nadie más ve lo que bajas.", "a.more": "y más", "a.update": "Atrapo actualiza solo su motor de descargas; cuando haya una versión nueva de la app te lo avisará dentro de ella.", "a.legal": "Descarga solo contenido que tengas derecho a usar: eres responsable de lo que descargas. Atrapo funciona en tu ordenador y no envía ni guarda tus enlaces ni tus archivos.", "l.title": "Alargo: crea versiones extended de tus canciones para DJ", "l.tag": "Convierte cualquier canción en un extended profesional.", "l.lede": "Una app para Mac y Windows (en español e inglés) con Modo Rápido en 3 pasos o Estudio Pro: intro progresiva, acapela final u outro instrumental, versión corta Quick Hitter y exportación por paquete DJ. Gratis, sin cuentas y con IA local.", "l.how.title": "Cómo funciona", "l.s1.t": "Suelta una canción o pega su enlace", "l.s1.p": "MP3, WAV, FLAC, M4A y más, o pega un enlace de Spotify (elige versión de YouTube antes si quieres; descarga temporal con portada). Puedes re-analizar temas de la biblioteca cambiando entre calidad Rápida y Alta.", "l.s2.t": "La IA la analiza", "l.s2.p": "Separa voz, batería y bajo, detecta tempo (con aviso de tempo variable), tonalidad Camelot, dónde entra cada frase y cuál es el último estribillo.", "l.s3.t": "Edita en Modo Rápido o Estudio", "l.s3.p": "Elige Modo Rápido en 3 tarjetas o la línea de tiempo completa con medidor estéreo L/R, balance LUFS y atajos de escucha por empalme.", "l.s4.t": "Expórtala o saca el paquete DJ", "l.s4.p": "MP3 a 320 kbps, WAV o FLAC —o exporta de golpe Extended, Quick Hitter, Instrumental y Acapela— con BPM, tonalidad Camelot, género, año y portada.", "l.feat.title": "Hecha para ajustarla a tu gusto", "l.f1.t": "Intro progresiva a tu medida", "l.f1.p": "Instrumental completo, solo batería o batería y bajo, o modo progresivo en 2 mitades (ritmo o filtro → entra todo). De 4 a 16 compases, con bucle y volumen automático.", "l.f2.t": "La voz entra donde quieras", "l.f2.p": "Elige dónde retoma la canción y afina al milisegundo. Si la canción oscila de tempo, te avisa y puedes ajustar la rejilla o mover sin imán.", "l.f3.t": "Acapela y outro instrumental", "l.f3.p": "Acaba en acapela del último estribillo (4–32 compases), añade un outro instrumental limpio con ritmo para mezclar en cabina, o combina ambos.", "l.f4.t": "Rejilla y medidor de niveles", "l.f4.p": "Compases estilo DJ sobre la onda, medidor estéreo L/R en vivo y comparación en dB (LUFS) entre intro y canción para nunca salir flojo ni saturar.", "l.f5.t": "Todo reversible y bilingüe", "l.f5.p": "Interfaz en Español e Inglés, deshacer/rehacer, volver a la sugerencia IA y aviso automático dentro de la app cuando salga nueva versión.", "l.f6.t": "Privada y sin límites", "l.f6.p": "Los modelos de IA son de código abierto y se ejecutan en tu ordenador. Sin cuentas, sin suscripción, sin subir nada.", "l.f7.t": "Efectos DJ con samples reales", "l.f7.p": "Impulso de club con samples WAV reales (CC0) en impacto, redoble, platillo invertido y riser, eco ping-pong estéreo tipo Pioneer DJM, estilos Suave/Intenso/Épico y tus presets guardados.", "l.f8.t": "Etiquetas DJ y portada", "l.f8.p": "Conserva la portada (con franja «EXTENDED» opcional) e incrusta BPM y Key Camelot listos para Rekordbox, Serato y VirtualDJ.", "l.f9.t": "Tú eliges el tramo y las capas", "l.f9.p": "Marca cualquier trozo para intro u outro, elige entre melodías repetidas o mezcla batería, bajo, melodía y voz de partes distintas.", "l.f10.t": "Versión corta Quick Hitter y cortes", "l.f10.p": "Activa Versión corta (Quick Hitter) en un clic para sets rápidos, o corta cualquier trozo y huecos mudos con zoom al milisegundo y buscador en la biblioteca.", "l.first.title": "Antes de empezar", "l.first.p": "La app pesa unos 170 MB. Al abrirla detecta tu equipo (Mac Apple Silicon, GPU NVIDIA CUDA o solo procesador) para recomendar la mejor calidad y descarga su motor de IA una sola vez: unos 1,5 GB en rápida o 2,1 GB en alta (algo más si instala CUDA para NVIDIA). Después funciona sin internet. Cada canción analizada guarda sus pistas (80–150 MB) hasta que la quitas de la biblioteca.", "l.first.p2": "En equipos sin GPU compatible (Windows con AMD/Intel o Mac Intel), Alargo selecciona automáticamente el modo Rápida para no ralentizar el análisis.", "l.req.title": "Requisitos y tiempos por canción", "l.req.min": "Requisitos mínimos: macOS 12+ o Windows 10/11 (64 bits), 8 GB de RAM (16 GB recomendados) y 4 GB libres de disco. Alargo detecta tu hardware al abrir.", "l.req.nv": "Windows con GPU NVIDIA (GTX 1060 / 1660 / RTX, ≥ 4 GB VRAM)", "l.req.nv.t": "~45–90 s (Alta) · ~15–30 s (Rápida)", "l.req.mac": "Mac con chip Apple Silicon (M1, M2, M3, M4, M5)", "l.req.mac.t": "~3–4 min (Alta) · ~30–60 s (Rápida)", "l.req.cpu": "PC sin NVIDIA (AMD / Intel / solo procesador) o Mac Intel", "l.req.cpu.t": "~3–8 min (Rápida recomendada) · ~15–40 min (Alta)"}, "en": {"nav.home": "Home", "nav.atrapo": "Atrapo", "nav.alargo": "Alargo", "dl.forMac": "Download for Mac", "dl.forWin": "Download for Windows", "dl.default": "Download", "dl.mobile": "These are computer apps. Open this page on your Mac or PC.", "dl.meta": "Version {v} · {size}", "dl.others": "Another system? Intel Mac, Apple Silicon Mac or Windows, below.", "dl.title": "Downloads", "dl.macArm": "Mac with Apple Silicon (M1 or later)", "dl.macIntel": "Mac with Intel", "dl.win": "Windows 10 and 11 (64-bit)", "dl.soon": "Coming very soon.", "dl.version": "Version {v}, {date}.", "inst.title": "The first time you open it", "inst.mac1": "Open the <code>.dmg</code> file and drag the app into the Applications folder.", "inst.mac2": "Open it from Applications. macOS will say it can't verify it: click <b>Done</b>. (On macOS 14 or earlier: right-click the app, <b>Open</b>.)", "inst.mac3": "Go to <b>System Settings, Privacy &amp; Security</b>, scroll to the app's notice and click <b>Open Anyway</b>.", "inst.mac4": "Confirm with your password. You only need to do this once.", "inst.macCmd": "With no warning at all: open the <b>Terminal</b> app, paste this line and press Enter. It downloads, verifies and installs the app for you.", "inst.win1": "Run the <code>.exe</code> installer you downloaded.", "inst.win2": "If you see “Windows protected your PC”, click <b>More info</b> and then <b>Run anyway</b>.", "inst.win3": "If Windows 11 says “Smart App Control blocked an app”, that notice has no button to continue. Open <b>Windows Security, App &amp; browser control, Smart App Control settings</b> and choose <b>Off</b>. Careful: once it's off it can't be turned back on without reinstalling Windows. Then run the installer again.", "inst.win4": "Follow the installer and open the app from the Start menu.", "inst.why": "These are independent, free projects and don't pay for Apple and Microsoft certificates (hundreds of euros a year). That's why your system asks for confirmation the first time. The warning doesn't mean there's a virus, but if you'd rather not trust them, don't install them.", "foot.nobrand": "Atrapo and Alargo are not affiliated with Spotify, YouTube, Pinterest or any other brand mentioned; their names only say which links Atrapo works with.", "foot.code": "Open source (MIT license): <a href=\"https://github.com/gabirz74/atrapo\">Atrapo</a> and <a href=\"https://github.com/gabirz74/alargo\">Alargo</a> on GitHub. The installers are not signed yet.", "foot.privacy": "Privacy: neither app sends your data anywhere. <a href=\"https://github.com/gabirz74/atrapo/blob/main/PRIVACY.md\">More</a>.", "hub.title": "Two free apps for your music.", "hub.lede": "Atrapo downloads. Alargo extends. For Mac and Windows, open source, no accounts and nothing to pay.", "hub.atrapo.kind": "Download music, video and images by pasting a link.", "hub.atrapo.p": "Whole Spotify playlists in a .zip, YouTube in the quality you want and Pinterest at original resolution.", "hub.alargo.kind": "Create extended versions of your songs.", "hub.alargo.p": "Beat-matched or 2-half progressive intro, 1-click Quick Hitter, acapella and/or outro ending, and pro control. Made for DJs.", "hub.more": "Learn more", "tl.intro": "Instrumental <b>intro</b>", "tl.song": "Your song, whole", "tl.acap": "Final <b>acapella</b>", "a.title": "Atrapo: download music, video and images by pasting a link", "a.ph": "Paste a link", "a.lede": "An app for Mac and Windows. Paste a link from Spotify, YouTube, Pinterest and more, and keep the original files on your computer. Free, no accounts, and no 100-song limit.", "a.what.title": "What it does", "a.what.spotify.t": "Whole Spotify playlists", "a.what.spotify.p": "Paste a playlist of any size and get a single .zip with every song, tagged with title, artist, album and cover art.", "a.what.youtube.t": "YouTube: video or audio only", "a.what.youtube.p": "Pick the quality: up to 4K video, or the original audio untouched. Also MP3, M4A, FLAC, subtitles and trimming.", "a.what.pinterest.t": "Pinterest, original size", "a.what.pinterest.p": "Pins, boards and profiles with images and videos at their original resolution and original names.", "a.what.local.t": "Everything on your computer", "a.what.local.p": "No server, no account. Files go straight to your downloads folder and nobody else sees what you download.", "a.more": "and more", "a.update": "Atrapo updates its download engine by itself; when there's a new version of the app it will tell you inside.", "a.legal": "Only download content you have the right to use: you are responsible for what you download. Atrapo runs on your computer and doesn't send or store your links or your files.", "l.title": "Alargo: create extended versions of your songs for DJing", "l.tag": "Turn any song into a pro extended edit.", "l.lede": "An app for Mac and Windows (English & Spanish) with 3-step Quick Mode or Studio Pro: progressive intro, final acapella and/or instrumental outro, 1-click Quick Hitter and DJ pack export. Free, no accounts, local AI.", "l.how.title": "How it works", "l.s1.t": "Drop a song or paste its link", "l.s1.p": "MP3, WAV, FLAC, M4A and more, or paste a Spotify track link (pick the YouTube version first if you like; temporary download with cover art). Re-analyze tracks anytime between Fast and High quality.", "l.s2.t": "The AI analyses it", "l.s2.p": "Separates vocals, drums and bass, detects tempo (with variable-tempo warning), Camelot key, vocal cues and final chorus.", "l.s3.t": "Edit in Quick Mode or Studio Pro", "l.s3.p": "Use the 3-card Quick Mode or full pro timeline with stereo L/R meter, LUFS intro balance and per-join audition.", "l.s4.t": "Export or batch DJ pack", "l.s4.p": "MP3 320 kbps, WAV or FLAC — or batch-export Extended, Quick Hitter, Instrumental & Acapella — tagged with BPM, Camelot key, genre, year and artwork.", "l.feat.title": "Built to be tweaked", "l.f1.t": "Progressive intro, your way", "l.f1.p": "Full instrumental, drums only, drums + bass, or 2-half progressive build (rhythm/filter → full mix). 4 to 16 bars, looping and auto loudness match.", "l.f2.t": "Vocals enter where you want", "l.f2.p": "Choose where the song resumes and fine-tune to the millisecond. Warns on drifting tempo and lets you nudge the grid or drag snap-free.", "l.f3.t": "Acapella & beat outro", "l.f3.p": "End on final chorus acapella (4–32 bars), add a clean beat-matched instrumental outro for live mixing, or combine both.", "l.f4.t": "Beatgrid & level meter", "l.f4.p": "DJ beatgrid over the waveform, live L/R VU meter and Intro vs. Track dB loudness readout so levels stay balanced.", "l.f5.t": "Reversible & bilingual", "l.f5.p": "English and Spanish UI, full undo/redo, reset to AI suggestion and automatic in-app update notifications.", "l.f6.t": "Private and unlimited", "l.f6.p": "The AI models are open source and run on your computer. No accounts, no subscription, nothing uploaded.", "l.f7.t": "DJ FX with real WAV samples", "l.f7.p": "Club FX powered by real CC0 WAV samples (impact, snare roll, reverse crash, riser), Pioneer-style stereo ping-pong echo, Soft/Club/Epic presets plus your own saved presets.", "l.f8.t": "DJ tags & cover art", "l.f8.p": "Keeps cover art (with optional “EXTENDED” strip) and embeds BPM + Camelot Key ready for Rekordbox, Serato and VirtualDJ.", "l.f9.t": "Pick bars & mix stems", "l.f9.p": "Pick any bars for intro or outro, choose repeated melodies or layer drums, bass, melody and vocal cues from different sections.", "l.f10.t": "1-click Quick Hitter & cuts", "l.f10.p": "Enable 1-click Quick Hitter for fast sets, or trim anything and silent gaps with ms zoom plus searchable library.", "l.first.title": "Before you start", "l.first.p": "The app is about 170 MB. On first launch it detects your hardware (Apple Silicon, NVIDIA CUDA GPU or CPU-only) to recommend the best mode and downloads its AI engine once: about 1.5 GB in fast mode or 2.1 GB in high quality (a bit more when installing NVIDIA CUDA). After that it works offline. Each analysed song keeps its stems (80–150 MB) until you remove it.", "l.first.p2": "On systems without a compatible GPU (Windows with AMD/Intel or Intel Mac), Alargo automatically selects Fast mode to keep analysis snappy.", "l.req.title": "Requirements and time per song", "l.req.min": "Minimum requirements: macOS 12+ or Windows 10/11 (64-bit), 8 GB RAM (16 GB recommended) and 4 GB free disk space. Alargo detects your hardware automatically.", "l.req.nv": "Windows with NVIDIA GPU (GTX 1060 / 1660 / RTX, ≥ 4 GB VRAM)", "l.req.nv.t": "~45–90 s (High) · ~15–30 s (Fast)", "l.req.mac": "Mac with Apple Silicon (M1, M2, M3, M4, M5)", "l.req.mac.t": "~3–4 min (High) · ~30–60 s (Fast)", "l.req.cpu": "PC without NVIDIA (AMD / Intel / CPU-only) or Intel Mac", "l.req.cpu.t": "~3–8 min (Fast recommended) · ~15–40 min (High)"}};
  const page = document.body.dataset.page;
  const TITLES = {
    hub: { es: "Atrapo y Alargo: apps gratuitas para tu música (Mac y Windows)", en: "Atrapo and Alargo: free apps for your music (Mac and Windows)" },
    atrapo: { es: T.es["a.title"], en: T.en["a.title"] },
    alargo: { es: T.es["l.title"], en: T.en["l.title"] },
  };
  const PRODUCTS = { atrapo: "/version.json", alargo: "/alargo/version.json" };
  const releases = {};
  const platform = { os: null, arch: "arm64" };
  let lang = new URLSearchParams(location.search).get("lang");
  try { lang = lang || localStorage.getItem("site-lang"); } catch { /* storage blocked */ }
  lang = lang || (navigator.language || "es").toLowerCase().slice(0, 2);
  if (!T[lang]) lang = "es";

  const fmt = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  const mb = (b) => (b >= 1e9 ? (b / 1e9).toFixed(1) + " GB" : Math.round(b / 1e6) + " MB");
  const keyFor = () => (platform.os === "win" ? "win-x64" : platform.os === "mac" ? (platform.arch === "x64" ? "mac-x64" : "mac-arm64") : null);

  function renderText() {
    document.documentElement.lang = lang;
    document.title = TITLES[page][lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = T[lang][el.dataset.i18n] ?? ""));
    document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = T[lang][el.dataset.i18nHtml] ?? ""));
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const ph = document.getElementById("ph");
    if (ph) ph.textContent = T[lang]["a.ph"];
    renderDownloads();
  }

  function renderDownloads() {
    const t = T[lang];
    document.querySelectorAll("[data-dl]").forEach((a) => {
      const [prod, key] = a.dataset.dl.split(":");
      const d = releases[prod]?.downloads?.[key];
      const size = document.querySelector(`[data-size="${a.dataset.dl}"]`);
      if (d?.url) {
        a.href = d.url;
        a.removeAttribute("aria-disabled");
        size.textContent = mb(d.size);
      } else {
        a.removeAttribute("href");
        a.setAttribute("aria-disabled", "true");
        size.textContent = releases[prod] ? t["dl.soon"] : "";
      }
    });
    document.querySelectorAll("[data-version]").forEach((el) => {
      const r = releases[el.dataset.version];
      el.textContent = r ? fmt(t["dl.version"], { v: r.version, date: r.date ?? "" }) : "";
    });
    document.querySelectorAll("[data-main]").forEach((main) => {
      const prod = main.dataset.main;
      const label = main.querySelector("[data-main-label]");
      const meta = document.querySelector(`[data-main-meta="${prod}"]`);
      const r = releases[prod];
      const k = keyFor();
      const d = k && r?.downloads?.[k];
      if (platform.os === "mobile") {
        if (meta) { main.style.display = "none"; meta.textContent = t["dl.mobile"]; }
        return;
      }
      label.textContent = platform.os === "win" ? t["dl.forWin"] : platform.os === "mac" ? t["dl.forMac"] : t["dl.default"];
      if (d?.url) {
        main.href = d.url;
        main.removeAttribute("aria-disabled");
        if (meta) meta.textContent = fmt(t["dl.meta"], { v: r.version, size: mb(d.size) });
      } else if (r) {
        main.removeAttribute("aria-disabled");
      }
    });
  }

  async function detect() {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|Android/i.test(ua)) platform.os = "mobile";
    else if (/Windows/i.test(ua)) platform.os = "win";
    else if (/Macintosh|Mac OS X/i.test(ua)) {
      platform.os = "mac";
      try {
        const hi = await navigator.userAgentData?.getHighEntropyValues?.(["architecture"]);
        if (hi?.architecture === "x86") platform.arch = "x64";
      } catch { /* keep the default: Apple Silicon */ }
    }
  }

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      try { localStorage.setItem("site-lang", lang); } catch { /* storage blocked */ }
      renderText();
      resetTyping();
    }),
  );

  // Atrapo: el titular escribe enlaces de ejemplo, como quien usa la app.
  const typed = document.getElementById("typed");
  const field = document.querySelector(".field");
  const EXAMPLES = ["open.spotify.com/playlist/37i9dQZF1DX", "youtube.com/watch?v=dQw4w9WgXcQ", "pinterest.com/pinterest/official-news"];
  let timer, run = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => (timer = setTimeout(r, ms)));
  function resetTyping() {
    if (!typed) return;
    run++;
    clearTimeout(timer);
    typed.textContent = "";
    field.classList.remove("has-text");
    document.getElementById("ph").style.display = "";
    if (!reduce) void loop(run);
  }
  async function loop(id) {
    await wait(1700);
    for (let i = 0; id === run; i = (i + 1) % EXAMPLES.length) {
      document.getElementById("ph").style.display = "none";
      field.classList.add("has-text");
      for (const ch of EXAMPLES[i]) {
        if (id !== run) return;
        typed.textContent += ch;
        await wait(38 + Math.random() * 40);
      }
      await wait(1700);
      while (typed.textContent && id === run) {
        typed.textContent = typed.textContent.slice(0, -2);
        await wait(14);
      }
      if (id !== run) return;
      document.getElementById("ph").style.display = "";
      field.classList.remove("has-text");
      await wait(900);
    }
  }

  renderText();
  void detect().then(renderDownloads);
  for (const [prod, url] of Object.entries(PRODUCTS)) {
    fetch(url, { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (j) { releases[prod] = j; renderDownloads(); } })
      .catch(() => undefined);
  }
  resetTyping();
})();
