import { STORAGE_LANG_KEY } from "./config.js?v=20261228d";

export const SUPPORTED_LANGS = ["es", "en", "pt", "id", "ru"];

export const TRANSLATIONS = {
  es: {
    pageTitle: "Unheard — Simple, para Todos.",
    metaDesc: "Cliente ligero de YouTube Music sin anuncios, pensado para funcionar fluido incluso en teléfonos sencillos. Sin rastreo y con código abierto para cualquiera.",
    slogan: "Simple, para Todos.",
    settingsLabel: "Configuración",
    langLabel: "Idioma",
    themeLabel: "Modo visual",
    themeSimple: "Simple",
    themeM3: "M3 Expressive",
    themeToggleAria: "Cambiar estilo visual",
    btnCreateAccount: "Crear cuenta",

    heroTag: "ANDROID · LIGERO · SIN ANUNCIOS",
    heroTitle: "Tu música, sin ruido ni peso extra.",
    heroLead: "Unheard es un reproductor ligero de YouTube Music sin anuncios, diseñado para sentirse rápido incluso en teléfonos sencillos. No rastrea lo que escuchas y cualquier persona puede revisar cómo está hecha la app línea por línea.",
    heroDownloadBtn: "Descargar APK para Android",
    heroGuideBtn: "Ver guía rápida",
    heroPillLight: "Funciona fluido en teléfonos modestos",
    heroPillPrivacy: "Sin rastreadores ni cuentas forzadas",
    heroPillTransparent: "Código público: cualquiera puede revisarlo",

    ecoSectionTag: "01 / ECOSISTEMA",
    ecoSectionTitle: "Tres herramientas, una misma filosofía.",
    ecoSectionSub: "Cada parte de Unheard hace una sola cosa bien y comparte tu misma llave opcional si decides participar.",

    ecoAppBadge: "APP ANDROID",
    ecoAppDesc: "Reproductor diario de YouTube Music sin anuncios, con modo ahorro de recursos, reproducción en segundo plano y letras sincronizadas.",
    ecoAppLink: "Ir a descargas APK",

    ecoLyricsBadge: "CATÁLOGO WEB",
    ecoLyricsDesc: "Catálogo comunitario de letras sincronizadas compartidas por oyentes reales, conectadas directamente con tu cuenta Unheard.",
    ecoLyricsLink: "Abrir Unheard Lyrics",

    ecoUnwrittenBadge: "ESTUDIO WEB",
    ecoUnwrittenDesc: "Estudio ligero en tu navegador que escucha el audio real de una canción para transcribir y sincronizar su letra cuando nadie más la escribió.",
    ecoUnwrittenLink: "Abrir Unwritten",

    guideSectionTag: "02 / GUÍA RÁPIDA",
    guideSectionTitle: "Todo listo en tres pasos sencillos.",
    guideSectionSub: "Sin configuraciones complicadas. Elige lo que necesites saber antes de empezar.",

    guide1Num: "PASO 01",
    guide1Title: "Cómo instalar el APK de forma segura en Android",
    guide1Intro: "Unheard se distribuye directamente desde su página oficial en GitHub para evitar intermediarios o tiendas con publicidad.",
    guide1Step1: "Toca «Descargar APK para Android» arriba y baja el archivo `.apk` de la versión más reciente.",
    guide1Step2: "Al abrir el archivo descargado, Android te pedirá permiso por única vez para instalar desde tu navegador. Actívalo con tranquilidad y puedes desactivarlo justo después.",
    guide1Step3: "Abre Unheard y empieza a escuchar al instante: no hace falta iniciar sesión para buscar y reproducir música.",

    guide2Num: "PASO 02",
    guide2Title: "Conectar YouTube Music o traer tus playlists de Spotify",
    guide2Intro: "Si quieres conservar tu biblioteca personal o migrar tus listas favoritas, puedes conectarlas en segundos.",
    guide2Step1: "Para YouTube Music: entra a Ajustes → Cuenta en la app e inicia sesión. Tu sesión se guarda únicamente dentro de tu teléfono; nunca pasa por servidores nuestros.",
    guide2Step2: "Para playlists de Spotify: copia el enlace público de tu playlist o usa la opción de importación dentro de la app para emparejar cada canción automáticamente.",
    guide2Step3: "Si algún día cierras sesión o borras la app, tus credenciales desaparecen por completo de tu dispositivo.",

    guide3Num: "PASO 03",
    guide3Title: "Activar funciones opcionales de IA (Google AI Studio u OpenRouter)",
    guide3Intro: "Las funciones inteligentes (como traducción contextual o ayuda con letras) son 100 % opcionales y usan tu propia llave gratuita.",
    guide3Step1: "Opción recomendada — Google AI Studio: entra a aistudio.google.com, inicia sesión con Google, pulsa «Get API key» → «Create API key» y copia la clave gratuita.",
    guide3Step2: "Alternativa — OpenRouter: crea una cuenta en openrouter.ai, ve a la sección «Keys», genera una clave nueva y elige cualquiera de sus modelos gratuitos.",
    guide3Step3: "Pega tu clave en Ajustes → Inteligencia Artificial dentro de Unheard (o en Unwritten). Esa clave también se queda guardada solo en tu dispositivo.",

    modalTitle: "Cuenta Unheard",
    modalCloseAria: "Cerrar ventana de cuenta",
    modalSubtitle: "Sin correo ni contraseña. Una sola llave ligera para firmar letras en el ecosistema Unheard.",
    tabRegister: "Crear cuenta",
    tabRestore: "Ya tengo un código",

    labelUsername: "Elige tu @usuario",
    usernamePlaceholder: "tu_nombre",
    usernameHint: "De 3 a 20 caracteres: letras, números o guion bajo (_).",
    labelAvatar: "Elige un ícono o sube tu foto",
    avatarStarGuitar: "Guitarra estrella",
    avatarVinyl: "Vinilo",
    avatarCassette: "Casete",
    avatarHeadphones: "Audífonos",
    avatarWaveform: "Onda de audio",
    avatarNote: "Nota musical",
    btnUploadPhoto: "Subir foto propia",
    photoReadyNote: "Foto comprimida en tu navegador (128×128 WebP, {size} KB).",
    btnSubmitRegister: "Generar mi cuenta y código",
    btnSubmitting: "Procesando...",

    labelTokenInput: "Tu código de respaldo",
    tokenPlaceholder: "UNH-XXXX-XXXX",
    tokenRestoreHint: "Pega el código `UNH-XXXX-XXXX` que guardaste al crear tu cuenta.",
    btnSubmitRestore: "Restaurar sesión",

    keyCreatedBadge: "CUENTA CREADA · GUARDA TU LLAVE",
    keyCreatedTitle: "Este es tu único código de acceso",
    keyCreatedDesc: "Como no pedimos correo ni contraseña, no tenemos forma de recuperar este código si lo pierdes. Guárdalo en un lugar seguro.",
    btnCopyKey: "Copiar código",
    btnCopiedKey: "¡Copiado!",
    btnDownloadKey: "Descargar unheard-key.txt",
    btnContinueAccount: "Listo, ya lo guardé",

    profileSignedInAs: "Sesión activa en este navegador",
    profileChangePhoto: "Cambiar foto de perfil (WebP < 50 KB)",
    profileBackupLabel: "Tu código de respaldo actual",
    profileLogoutBtn: "Cerrar sesión en este navegador",
    profileLogoutWarn: "Asegúrate de haber guardado tu código UNH antes de cerrar sesión.",

    errInvalidUsername: "Usa entre 3 y 20 caracteres (solo letras, números y guion bajo).",
    errUsernameTaken: "Ese @usuario ya está en uso. Prueba con otro.",
    errInvalidToken: "El código no es válido o no existe. Revisa que tenga el formato UNH-XXXX-XXXX.",
    errPhotoProcess: "No se pudo procesar esa imagen. Prueba con otra foto.",
    errPhotoTooLarge: "La imagen supera los 50 KB incluso comprimida. Prueba con una imagen más sencilla.",
    errNetwork: "No pudimos conectar con el servidor de Unheard. Intenta de nuevo en unos segundos.",
    msgAvatarUpdated: "Foto de perfil actualizada correctamente.",

    footerTransparency: "Sin anuncios, sin rastreadores ocultos. Cualquier persona puede abrir el repositorio en GitHub y revisar exactamente cómo funciona todo.",
    footerRepoLink: "Revisar código en GitHub",
    footerVersion: "Versión web v1.0",
    footerCredits: "Creado por cho-se para el ecosistema Unheard.",
  },

  en: {
    pageTitle: "Unheard — Simple, for Everyone.",
    metaDesc: "A lightweight, ad-free YouTube Music client built to run smoothly even on modest phones. No tracking, with transparent code anyone can inspect.",
    slogan: "Simple, for Everyone.",
    settingsLabel: "Settings",
    langLabel: "Language",
    themeLabel: "Appearance",
    themeSimple: "Simple",
    themeM3: "M3 Expressive",
    themeToggleAria: "Switch visual theme",
    btnCreateAccount: "Create account",

    heroTag: "ANDROID · LIGHTWEIGHT · AD-FREE",
    heroTitle: "Your music, without noise or extra weight.",
    heroLead: "Unheard is a lightweight, ad-free YouTube Music player crafted to feel fast even on everyday, modest phones. It never tracks what you listen to, and anyone can inspect how the app is built line by line.",
    heroDownloadBtn: "Download APK for Android",
    heroGuideBtn: "Quick start guide",
    heroPillLight: "Runs smoothly on modest phones",
    heroPillPrivacy: "No trackers or forced sign-ups",
    heroPillTransparent: "Public code: anyone can inspect it",

    ecoSectionTag: "01 / ECOSYSTEM",
    ecoSectionTitle: "Three tools, one shared philosophy.",
    ecoSectionSub: "Each piece of Unheard does one job cleanly and shares your optional account key whenever you choose to contribute.",

    ecoAppBadge: "ANDROID APP",
    ecoAppDesc: "Everyday ad-free YouTube Music player with low-resource mode, background playback, and synchronized lyrics.",
    ecoAppLink: "Go to APK releases",

    ecoLyricsBadge: "WEB CATALOG",
    ecoLyricsDesc: "Community catalog of synchronized lyrics shared by real listeners, linked straight to your Unheard account.",
    ecoLyricsLink: "Open Unheard Lyrics",

    ecoUnwrittenBadge: "WEB STUDIO",
    ecoUnwrittenDesc: "Lightweight browser studio that listens directly to a song's audio to transcribe and sync lyrics when nobody else has written them.",
    ecoUnwrittenLink: "Open Unwritten",

    guideSectionTag: "02 / QUICK GUIDE",
    guideSectionTitle: "Up and running in three simple steps.",
    guideSectionSub: "No complicated setup. Check only what you need before getting started.",

    guide1Num: "STEP 01",
    guide1Title: "How to safely install the APK on Android",
    guide1Intro: "Unheard is distributed directly from its official GitHub page so there are no middlemen or ad-filled app stores.",
    guide1Step1: "Tap “Download APK for Android” above and save the latest `.apk` file.",
    guide1Step2: "When opening the file, Android will ask once for permission to install from your browser. Allow it—you can turn that permission right back off afterward.",
    guide1Step3: "Open Unheard and start listening right away: you don't need an account to search and play music.",

    guide2Num: "STEP 02",
    guide2Title: "Connect YouTube Music or import Spotify playlists",
    guide2Intro: "If you want your personal library or want to bring your favorite playlists over, it only takes a moment.",
    guide2Step1: "For YouTube Music: open Settings → Account inside the app and sign in. Your session stays strictly on your phone and never touches our servers.",
    guide2Step2: "For Spotify playlists: paste your public playlist link or use the in-app importer to match tracks automatically.",
    guide2Step3: "If you ever sign out or uninstall the app, your session credentials are wiped directly from your phone.",

    guide3Num: "STEP 03",
    guide3Title: "Set up optional AI features (Google AI Studio or OpenRouter)",
    guide3Intro: "Smart helpers (like contextual lyric translation or transcription) are 100% optional and run on your own free key.",
    guide3Step1: "Recommended — Google AI Studio: visit aistudio.google.com, sign in with Google, click “Get API key” → “Create API key”, and copy your free key.",
    guide3Step2: "Alternative — OpenRouter: create a free account at openrouter.ai, open “Keys”, create a new key, and pick any of their free models.",
    guide3Step3: "Paste the key under Settings → Artificial Intelligence in Unheard (or inside Unwritten). That key stays stored only on your own device.",

    modalTitle: "Unheard Account",
    modalCloseAria: "Close account dialog",
    modalSubtitle: "No email, no password. Just one lightweight key to sign lyrics across the Unheard ecosystem.",
    tabRegister: "Create account",
    tabRestore: "I already have a code",

    labelUsername: "Choose your @username",
    usernamePlaceholder: "your_name",
    usernameHint: "3 to 20 characters: letters, numbers, or underscore (_).",
    labelAvatar: "Pick an icon or upload your photo",
    avatarStarGuitar: "Star guitar",
    avatarVinyl: "Vinyl",
    avatarCassette: "Cassette",
    avatarHeadphones: "Headphones",
    avatarWaveform: "Audio wave",
    avatarNote: "Music note",
    btnUploadPhoto: "Upload custom photo",
    photoReadyNote: "Compressed right in your browser (128×128 WebP, {size} KB).",
    btnSubmitRegister: "Create account & get key",
    btnSubmitting: "Working...",

    labelTokenInput: "Your backup code",
    tokenPlaceholder: "UNH-XXXX-XXXX",
    tokenRestoreHint: "Paste the `UNH-XXXX-XXXX` code you saved when creating your account.",
    btnSubmitRestore: "Restore session",

    keyCreatedBadge: "ACCOUNT CREATED · SAVE YOUR KEY",
    keyCreatedTitle: "This is your only access code",
    keyCreatedDesc: "Because we never ask for an email or password, we cannot recover this code if you lose it. Save a copy somewhere safe.",
    btnCopyKey: "Copy code",
    btnCopiedKey: "Copied!",
    btnDownloadKey: "Download unheard-key.txt",
    btnContinueAccount: "Done, I saved it",

    profileSignedInAs: "Signed in on this browser",
    profileChangePhoto: "Change profile photo (WebP < 50 KB)",
    profileBackupLabel: "Your current backup code",
    profileLogoutBtn: "Sign out on this browser",
    profileLogoutWarn: "Make sure you have saved your UNH code before signing out.",

    errInvalidUsername: "Use 3 to 20 characters (letters, numbers, and underscores only).",
    errUsernameTaken: "That @username is already taken. Try another one.",
    errInvalidToken: "Invalid or unknown code. Check that it matches UNH-XXXX-XXXX.",
    errPhotoProcess: "Could not process that image. Please try a different photo.",
    errPhotoTooLarge: "Image is still over 50 KB after compression. Try a simpler image.",
    errNetwork: "Could not reach the Unheard server. Please try again in a moment.",
    msgAvatarUpdated: "Profile photo updated.",

    footerTransparency: "No ads, no hidden trackers. Anyone can open the GitHub repository and inspect how everything works.",
    footerRepoLink: "Inspect code on GitHub",
    footerVersion: "Web release v1.0",
    footerCredits: "Crafted by cho-se for the Unheard ecosystem.",
  },

  pt: {
    pageTitle: "Unheard — Simples, para Todos.",
    metaDesc: "Cliente leve do YouTube Music sem anúncios, feito para rodar rápido até em celulares simples. Sem rastreamento e com código aberto para qualquer pessoa conferir.",
    slogan: "Simples, para Todos.",
    settingsLabel: "Configurações",
    langLabel: "Idioma",
    themeLabel: "Aparência",
    themeSimple: "Simple",
    themeM3: "M3 Expressive",
    themeToggleAria: "Alternar tema visual",
    btnCreateAccount: "Criar conta",

    heroTag: "ANDROID · LEVE · SEM ANÚNCIOS",
    heroTitle: "Sua música, sem ruído nem peso extra.",
    heroLead: "O Unheard é um reprodutor leve do YouTube Music sem anúncios, pensado para funcionar fluido até em celulares mais simples. Ele não rastreia o que você ouve e qualquer pessoa pode revisar como o app foi feito.",
    heroDownloadBtn: "Baixar APK para Android",
    heroGuideBtn: "Ver guia rápido",
    heroPillLight: "Roda leve em celulares básicos",
    heroPillPrivacy: "Sem rastreadores nem cadastro obrigatório",
    heroPillTransparent: "Código público: qualquer um pode conferir",

    ecoSectionTag: "01 / ECOSSISTEMA",
    ecoSectionTitle: "Três ferramentas, a mesma filosofia.",
    ecoSectionSub: "Cada parte do Unheard faz uma coisa bem feita e compartilha sua mesma chave opcional se você quiser participar.",

    ecoAppBadge: "APP ANDROID",
    ecoAppDesc: "Reprodutor diário do YouTube Music sem anúncios, com economia de recursos, reprodução em segundo plano e letras sincronizadas.",
    ecoAppLink: "Ir para downloads do APK",

    ecoLyricsBadge: "CATÁLOGO WEB",
    ecoLyricsDesc: "Catálogo comunitário de letras sincronizadas enviadas por ouvintes reais, conectado direto à sua conta Unheard.",
    ecoLyricsLink: "Abrir Unheard Lyrics",

    ecoUnwrittenBadge: "ESTÚDIO WEB",
    ecoUnwrittenDesc: "Estúdio leve no navegador que escuta o áudio real da música para transcrever e sincronizar a letra quando ninguém mais escreveu.",
    ecoUnwrittenLink: "Abrir Unwritten",

    guideSectionTag: "02 / GUIA RÁPIDO",
    guideSectionTitle: "Tudo pronto em três passos simples.",
    guideSectionSub: "Sem configurações complicadas. Veja apenas o que você precisa antes de começar.",

    guide1Num: "PASSO 01",
    guide1Title: "Como instalar o APK com segurança no Android",
    guide1Intro: "O Unheard é distribuído direto pela página oficial no GitHub, sem intermediários nem lojas cheias de propaganda.",
    guide1Step1: "Toque em «Baixar APK para Android» acima e salve o arquivo `.apk` da versão mais recente.",
    guide1Step2: "Ao abrir o arquivo, o Android pedirá permissão uma única vez para instalar pelo navegador. Pode autorizar tranquilo e desativar logo depois se preferir.",
    guide1Step3: "Abra o Unheard e comece a ouvir na hora: não é preciso criar conta para buscar e tocar músicas.",

    guide2Num: "PASSO 02",
    guide2Title: "Conectar o YouTube Music ou importar playlists do Spotify",
    guide2Intro: "Se quiser acessar sua biblioteca pessoal ou trazer suas playlists favoritas, leva só alguns segundos.",
    guide2Step1: "Para o YouTube Music: vá em Configurações → Conta no app e entre. Sua sessão fica salva apenas dentro do seu próprio celular; nunca passa pelos nossos servidores.",
    guide2Step2: "Para playlists do Spotify: cole o link público da sua playlist ou use a opção de importação no app para encontrar as faixas automaticamente.",
    guide2Step3: "Se um dia você sair da conta ou apagar o app, esses dados somem completamente do aparelho.",

    guide3Num: "PASSO 03",
    guide3Title: "Ativar recursos opcionais de IA (Google AI Studio ou OpenRouter)",
    guide3Intro: "As funções inteligentes (como tradução contextual ou ajuda com letras) são 100% opcionais e usam sua própria chave gratuita.",
    guide3Step1: "Recomendado — Google AI Studio: acesse aistudio.google.com, entre com sua conta Google, clique em «Get API key» → «Create API key» e copie a chave grátis.",
    guide3Step2: "Alternativa — OpenRouter: crie uma conta em openrouter.ai, abra «Keys», gere uma nova chave e escolha qualquer modelo gratuito.",
    guide3Step3: "Cole sua chave em Configurações → Inteligência Artificial no Unheard (ou no Unwritten). Ela também fica guardada somente no seu dispositivo.",

    modalTitle: "Conta Unheard",
    modalCloseAria: "Fechar janela de conta",
    modalSubtitle: "Sem e-mail nem senha. Apenas uma chave leve para assinar letras no ecossistema Unheard.",
    tabRegister: "Criar conta",
    tabRestore: "Já tenho um código",

    labelUsername: "Escolha seu @usuario",
    usernamePlaceholder: "seu_nome",
    usernameHint: "De 3 a 20 caracteres: letras, números ou sublinhado (_).",
    labelAvatar: "Escolha um ícone ou envie sua foto",
    avatarStarGuitar: "Guitarra estrela",
    avatarVinyl: "Vinil",
    avatarCassette: "Cassete",
    avatarHeadphones: "Fones",
    avatarWaveform: "Onda sonora",
    avatarNote: "Nota musical",
    btnUploadPhoto: "Enviar foto própria",
    photoReadyNote: "Foto comprimida no navegador (128×128 WebP, {size} KB).",
    btnSubmitRegister: "Criar conta e gerar código",
    btnSubmitting: "Processando...",

    labelTokenInput: "Seu código de backup",
    tokenPlaceholder: "UNH-XXXX-XXXX",
    tokenRestoreHint: "Cole o código `UNH-XXXX-XXXX` que você guardou ao criar sua conta.",
    btnSubmitRestore: "Restaurar sessão",

    keyCreatedBadge: "CONTA CRIADA · GUARDE SUA CHAVE",
    keyCreatedTitle: "Este é o seu único código de acesso",
    keyCreatedDesc: "Como não pedimos e-mail nem senha, não temos como recuperar este código se você perdê-lo. Guarde-o em um local seguro.",
    btnCopyKey: "Copiar código",
    btnCopiedKey: "Copiado!",
    btnDownloadKey: "Baixar unheard-key.txt",
    btnContinueAccount: "Pronto, já guardei",

    profileSignedInAs: "Sessão ativa neste navegador",
    profileChangePhoto: "Trocar foto de perfil (WebP < 50 KB)",
    profileBackupLabel: "Seu código de backup atual",
    profileLogoutBtn: "Sair neste navegador",
    profileLogoutWarn: "Confirme que salvou seu código UNH antes de sair.",

    errInvalidUsername: "Use entre 3 e 20 caracteres (apenas letras, números e sublinhado).",
    errUsernameTaken: "Esse @usuario já está em uso. Tente outro.",
    errInvalidToken: "Código inválido ou não encontrado. Confira o formato UNH-XXXX-XXXX.",
    errPhotoProcess: "Não foi possível processar essa imagem. Tente outra foto.",
    errPhotoTooLarge: "A imagem passou de 50 KB mesmo comprimida. Tente uma imagem mais simples.",
    errNetwork: "Não foi possível conectar ao servidor do Unheard. Tente novamente em instantes.",
    msgAvatarUpdated: "Foto de perfil atualizada com sucesso.",

    footerTransparency: "Sem anúncios, sem rastreadores escondidos. Qualquer pessoa pode abrir o repositório no GitHub e ver exatamente como tudo funciona.",
    footerRepoLink: "Revisar código no GitHub",
    footerVersion: "Versão web v1.0",
    footerCredits: "Criado por cho-se para o ecossistema Unheard.",
  },

  id: {
    pageTitle: "Unheard — Simpel, untuk Semua.",
    metaDesc: "Pemutar YouTube Music ringan tanpa iklan, dirancang agar tetap lancar bahkan di ponsel sederhana. Tanpa pelacak dan kodenya terbuka untuk diperiksa siapa saja.",
    slogan: "Simpel, untuk Semua.",
    settingsLabel: "Pengaturan",
    langLabel: "Bahasa",
    themeLabel: "Tampilan",
    themeSimple: "Simple",
    themeM3: "M3 Expressive",
    themeToggleAria: "Ganti tampilan tema",
    btnCreateAccount: "Buat akun",

    heroTag: "ANDROID · RINGAN · TANPA IKLAN",
    heroTitle: "Musikmu, tanpa gangguan dan tanpa beban.",
    heroLead: "Unheard adalah pemutar YouTube Music ringan bebas iklan yang dibuat agar terasa cepat bahkan di ponsel sederhana sehari-hari. Aplikasi ini tidak melacak apa yang kamu dengarkan, dan siapa pun bisa memeriksa langsung bagaimana aplikasinya dibuat.",
    heroDownloadBtn: "Unduh APK untuk Android",
    heroGuideBtn: "Panduan singkat",
    heroPillLight: "Lancar di ponsel spesifikasi ringan",
    heroPillPrivacy: "Tanpa pelacak atau wajib daftar",
    heroPillTransparent: "Kode terbuka: siapa pun bisa memeriksa",

    ecoSectionTag: "01 / EKOSISTEM",
    ecoSectionTitle: "Tiga alat, satu filosofi yang sama.",
    ecoSectionSub: "Setiap bagian Unheard fokus melakukan satu hal dengan rapi dan memakai kunci akun opsional yang sama.",

    ecoAppBadge: "APLIKASI ANDROID",
    ecoAppDesc: "Pemutar harian YouTube Music tanpa iklan dengan mode hemat daya, putar di latar belakang, dan lirik tersinkronisasi.",
    ecoAppLink: "Lihat rilis APK",

    ecoLyricsBadge: "KATALOG WEB",
    ecoLyricsDesc: "Katalog lirik tersinkronisasi dari komunitas pendengar, terhubung langsung dengan akun Unheard milikmu.",
    ecoLyricsLink: "Buka Unheard Lyrics",

    ecoUnwrittenBadge: "STUDIO WEB",
    ecoUnwrittenDesc: "Studio ringan di browser yang mendengarkan audio asli lagu untuk menyalin dan menyinkronkan lirik yang belum pernah ditulis orang lain.",
    ecoUnwrittenLink: "Buka Unwritten",

    guideSectionTag: "02 / PANDUAN SINGKAT",
    guideSectionTitle: "Siap digunakan dalam tiga langkah mudah.",
    guideSectionSub: "Tanpa pengaturan rumit. Pilih panduan yang kamu perlukan sebelum mulai.",

    guide1Num: "LANGKAH 01",
    guide1Title: "Cara memasang APK dengan aman di Android",
    guide1Intro: "Unheard dibagikan langsung lewat halaman resmi GitHub agar bebas dari perantara atau toko aplikasi penuh iklan.",
    guide1Step1: "Ketuk «Unduh APK untuk Android» di atas lalu simpan file `.apk` versi terbaru.",
    guide1Step2: "Saat membuka file tersebut, Android akan meminta izin satu kali untuk memasang dari browser. Izinkan saja—kamu bisa mematikannya lagi setelah selesai.",
    guide1Step3: "Buka Unheard dan langsung putar musik: kamu tidak perlu membuat akun untuk mencari dan mendengarkan lagu.",

    guide2Num: "LANGKAH 02",
    guide2Title: "Hubungkan YouTube Music atau impor playlist Spotify",
    guide2Intro: "Kalau ingin membuka koleksi pribadimu atau memindahkan playlist favorit, prosesnya hanya sebentar.",
    guide2Step1: "Untuk YouTube Music: buka Pengaturan → Akun di aplikasi lalu masuk. Sesi akunmu hanya tersimpan di dalam ponselmu sendiri, tidak pernah dikirim ke server kami.",
    guide2Step2: "Untuk playlist Spotify: tempel tautan playlist publikmu atau gunakan fitur impor di aplikasi untuk mencocokkan lagu secara otomatis.",
    guide2Step3: "Jika suatu saat kamu keluar atau menghapus aplikasi, data sesi tersebut ikut terhapus bersih dari ponselmu.",

    guide3Num: "LANGKAH 03",
    guide3Title: "Aktifkan fitur AI opsional (Google AI Studio atau OpenRouter)",
    guide3Intro: "Fitur pintar (seperti terjemahan lirik atau bantuan transkripsi) bersifat 100% opsional dan memakai kunci gratis milikmu sendiri.",
    guide3Step1: "Disarankan — Google AI Studio: buka aistudio.google.com, masuk dengan akun Google, klik «Get API key» → «Create API key», lalu salin kunci gratisnya.",
    guide3Step2: "Alternatif — OpenRouter: daftar gratis di openrouter.ai, buka menu «Keys», buat kunci baru, dan pilih model gratis yang tersedia.",
    guide3Step3: "Tempel kunci tersebut di Pengaturan → AI dalam Unheard (atau di Unwritten). Kunci itu juga hanya disimpan di perangkatmu sendiri.",

    modalTitle: "Akun Unheard",
    modalCloseAria: "Tutup jendela akun",
    modalSubtitle: "Tanpa email, tanpa kata sandi. Cukup satu kode ringan untuk berbagi lirik di ekosistem Unheard.",
    tabRegister: "Buat akun",
    tabRestore: "Saya sudah punya kode",

    labelUsername: "Pilih @username kamu",
    usernamePlaceholder: "nama_kamu",
    usernameHint: "3 sampai 20 karakter: huruf, angka, atau garis bawah (_).",
    labelAvatar: "Pilih ikon atau unggah fotomu",
    avatarStarGuitar: "Gitar bintang",
    avatarVinyl: "Piringan hitam",
    avatarCassette: "Kaset",
    avatarHeadphones: "Headphone",
    avatarWaveform: "Gelombang suara",
    avatarNote: "Nada musik",
    btnUploadPhoto: "Unggah foto sendiri",
    photoReadyNote: "Dikompres langsung di browser (128×128 WebP, {size} KB).",
    btnSubmitRegister: "Buat akun & ambil kode",
    btnSubmitting: "Memproses...",

    labelTokenInput: "Kode cadanganmu",
    tokenPlaceholder: "UNH-XXXX-XXXX",
    tokenRestoreHint: "Tempel kode `UNH-XXXX-XXXX` yang kamu simpan saat membuat akun.",
    btnSubmitRestore: "Pulihkan sesi",

    keyCreatedBadge: "AKUN DIBUAT · SIMPAN KODEMU",
    keyCreatedTitle: "Ini satu-satunya kode aksesmu",
    keyCreatedDesc: "Karena kami tidak meminta email atau kata sandi, kode ini tidak bisa dipulihkan jika hilang. Simpan salinannya di tempat aman.",
    btnCopyKey: "Salin kode",
    btnCopiedKey: "Tersalin!",
    btnDownloadKey: "Unduh unheard-key.txt",
    btnContinueAccount: "Siap, sudah disimpan",

    profileSignedInAs: "Aktif di browser ini",
    profileChangePhoto: "Ganti foto profil (WebP < 50 KB)",
    profileBackupLabel: "Kode cadanganmu saat ini",
    profileLogoutBtn: "Keluar dari browser ini",
    profileLogoutWarn: "Pastikan kamu sudah menyimpan kode UNH sebelum keluar.",

    errInvalidUsername: "Gunakan 3–20 karakter (hanya huruf, angka, dan garis bawah).",
    errUsernameTaken: "@username tersebut sudah dipakai. Coba nama lain.",
    errInvalidToken: "Kode tidak valid atau tidak ditemukan. Pastikan formatnya UNH-XXXX-XXXX.",
    errPhotoProcess: "Gambar tidak dapat diproses. Coba foto yang lain.",
    errPhotoTooLarge: "Ukuran gambar masih di atas 50 KB. Coba gambar yang lebih sederhana.",
    errNetwork: "Gagal terhubung ke server Unheard. Coba lagi sebentar lagi.",
    msgAvatarUpdated: "Foto profil berhasil diperbarui.",

    footerTransparency: "Tanpa iklan, tanpa pelacak tersembunyi. Siapa saja dapat membuka repositori GitHub kami dan memeriksa cara kerjanya.",
    footerRepoLink: "Periksa kode di GitHub",
    footerVersion: "Rilis web v1.0",
    footerCredits: "Dibuat oleh cho-se untuk ekosistem Unheard.",
  },

  ru: {
    pageTitle: "Unheard — Просто, для Каждого.",
    metaDesc: "Лёгкий клиент YouTube Music без рекламы, созданный для быстрой работы даже на простых телефонах. Без слежки и с открытым кодом, который может проверить каждый.",
    slogan: "Просто, для Каждого.",
    settingsLabel: "Настройки",
    langLabel: "Язык",
    themeLabel: "Оформление",
    themeSimple: "Simple",
    themeM3: "M3 Expressive",
    themeToggleAria: "Переключить тему оформления",
    btnCreateAccount: "Создать аккаунт",

    heroTag: "ANDROID · ЛЁГКИЙ · БЕЗ РЕКЛАМЫ",
    heroTitle: "Ваша музыка без шума и лишнего веса.",
    heroLead: "Unheard — это лёгкий плеер для YouTube Music без рекламы, который работает быстро даже на самых простых телефонах. Приложение не следит за тем, что вы слушаете, а любой человек может сам посмотреть, как оно устроено.",
    heroDownloadBtn: "Скачать APK для Android",
    heroGuideBtn: "Краткий гид",
    heroPillLight: "Плавно работает на простых телефонах",
    heroPillPrivacy: "Без трекеров и обязательной регистрации",
    heroPillTransparent: "Открытый код: каждый может проверить",

    ecoSectionTag: "01 / ЭКОСИСТЕМА",
    ecoSectionTitle: "Три инструмента, одна философия.",
    ecoSectionSub: "Каждая часть Unheard решает свою задачу просто и аккуратно, используя один необязательный ключ аккаунта.",

    ecoAppBadge: "ANDROID-ПРИЛОЖЕНИЕ",
    ecoAppDesc: "Ежедневный плеер YouTube Music без рекламы с бережным расходом батареи, фоновым воспроизведением и синхронными текстами.",
    ecoAppLink: "Перейти к загрузке APK",

    ecoLyricsBadge: "ВЕБ-КАТАЛОГ",
    ecoLyricsDesc: "Общий каталог синхронизированных текстов песен от слушателей, напрямую связанный с вашим профилем Unheard.",
    ecoLyricsLink: "Открыть Unheard Lyrics",

    ecoUnwrittenBadge: "ВЕБ-СТУДИЯ",
    ecoUnwrittenDesc: "Лёгкая студия в браузере, которая слушает живое аудио песни и создаёт синхронный текст там, где его ещё никто не написал.",
    ecoUnwrittenLink: "Открыть Unwritten",

    guideSectionTag: "02 / БЫСТРЫЙ СТАРТ",
    guideSectionTitle: "Всё готово за три простых шага.",
    guideSectionSub: "Никаких сложных настроек. Загляните только в тот пункт, который вам нужен.",

    guide1Num: "ШАГ 01",
    guide1Title: "Как безопасно установить APK на Android",
    guide1Intro: "Unheard загружается напрямую с официальной страницы на GitHub — без посредников и магазинов с навязчивой рекламой.",
    guide1Step1: "Нажмите «Скачать APK для Android» выше и сохраните свежий файл `.apk`.",
    guide1Step2: "При открытии файла Android один раз попросит разрешение на установку из браузера. Включите его — сразу после установки его можно выключить обратно.",
    guide1Step3: "Откройте Unheard и слушайте музыку сразу: для поиска и воспроизведения аккаунт не требуется.",

    guide2Num: "ШАГ 02",
    guide2Title: "Подключение YouTube Music и перенос плейлистов из Spotify",
    guide2Intro: "Если вы хотите открыть свою медиатеку или перенести любимые подборки, это займёт пару минут.",
    guide2Step1: "Для YouTube Music: откройте Настройки → Аккаунт в приложении и войдите. Ваша сессия хранится только на вашем телефоне и никогда не передаётся на наши серверы.",
    guide2Step2: "Для плейлистов Spotify: вставьте публичную ссылку на плейлист или воспользуйтесь импортом внутри приложения для автоматического подбора треков.",
    guide2Step3: "Если вы выйдете из аккаунта или удалите приложение, данные входа полностью удалятся с вашего устройства.",

    guide3Num: "ШАГ 03",
    guide3Title: "Дополнительные функции ИИ (Google AI Studio или OpenRouter)",
    guide3Intro: "Умные функции (перевод смысла строк или помощь с текстами) полностью необязательны и работают через ваш собственный бесплатный ключ.",
    guide3Step1: "Рекомендуем — Google AI Studio: откройте aistudio.google.com, войдите через Google, нажмите «Get API key» → «Create API key» и скопируйте бесплатный ключ.",
    guide3Step2: "Альтернатива — OpenRouter: создайте бесплатный аккаунт на openrouter.ai, откройте раздел «Keys», выпустите ключ и выберите любую бесплатную модель.",
    guide3Step3: "Вставьте ключ в разделе Настройки → Искусственный интеллект в Unheard (или в Unwritten). Ключ также хранится только на вашем устройстве.",

    modalTitle: "Аккаунт Unheard",
    modalCloseAria: "Закрыть окно аккаунта",
    modalSubtitle: "Без почты и пароля. Один компактный код для публикации текстов в экосистеме Unheard.",
    tabRegister: "Создать аккаунт",
    tabRestore: "У меня уже есть код",

    labelUsername: "Выберите @имя_пользователя",
    usernamePlaceholder: "vashe_imya",
    usernameHint: "От 3 до 20 символов: латинские буквы, цифры или подчёркивание (_).",
    labelAvatar: "Выберите значок или загрузите своё фото",
    avatarStarGuitar: "Звезда-гитара",
    avatarVinyl: "Винил",
    avatarCassette: "Кассета",
    avatarHeadphones: "Наушники",
    avatarWaveform: "Звуковая волна",
    avatarNote: "Музыкальная нота",
    btnUploadPhoto: "Загрузить своё фото",
    photoReadyNote: "Сжато прямо в браузере (128×128 WebP, {size} КБ).",
    btnSubmitRegister: "Создать аккаунт и получить код",
    btnSubmitting: "Обработка...",

    labelTokenInput: "Ваш резервный код",
    tokenPlaceholder: "UNH-XXXX-XXXX",
    tokenRestoreHint: "Вставьте код `UNH-XXXX-XXXX`, который вы сохранили при создании аккаунта.",
    btnSubmitRestore: "Восстановить сессию",

    keyCreatedBadge: "АККАУНТ СОЗДАН · СОХРАНИТЕ КЛЮЧ",
    keyCreatedTitle: "Это ваш единственный код доступа",
    keyCreatedDesc: "Мы не просим почту или пароль, поэтому не сможем восстановить этот код при потере. Сохраните его в надёжном месте.",
    btnCopyKey: "Скопировать код",
    btnCopiedKey: "Скопировано!",
    btnDownloadKey: "Скачать unheard-key.txt",
    btnContinueAccount: "Готово, я сохранил",

    profileSignedInAs: "Активная сессия в этом браузере",
    profileChangePhoto: "Сменить фото профиля (WebP < 50 КБ)",
    profileBackupLabel: "Ваш текущий резервный код",
    profileLogoutBtn: "Выйти в этом браузере",
    profileLogoutWarn: "Убедитесь, что вы сохранили свой код UNH перед выходом.",

    errInvalidUsername: "Используйте от 3 до 20 символов (латинские буквы, цифры и _).",
    errUsernameTaken: "Это @имя уже занято. Попробуйте другое.",
    errInvalidToken: "Код недействителен или не найден. Проверьте формат UNH-XXXX-XXXX.",
    errPhotoProcess: "Не удалось обработать изображение. Попробуйте другой файл.",
    errPhotoTooLarge: "Даже после сжатия файл больше 50 КБ. Выберите другое фото.",
    errNetwork: "Не удалось связаться с сервером Unheard. Повторите попытку чуть позже.",
    msgAvatarUpdated: "Фото профиля обновлено.",

    footerTransparency: "Без рекламы и скрытых трекеров. Каждый может открыть репозиторий на GitHub и проверить, как всё работает.",
    footerRepoLink: "Проверить код на GitHub",
    footerVersion: "Веб-версия v1.0",
    footerCredits: "Создано cho-se для экосистемы Unheard.",
  },
};

let currentLang = "es";
const listeners = new Set();

export function detectInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_LANG_KEY);
  if (saved && SUPPORTED_LANGS.includes(saved)) {
    return saved;
  }

  const browserLangs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "es"];

  for (const raw of browserLangs) {
    const base = String(raw).toLowerCase().split("-")[0];
    if (base === "in") return "id"; // legacy Indonesian code
    if (SUPPORTED_LANGS.includes(base)) {
      return base;
    }
  }

  return "es";
}

export function getLang() {
  return currentLang;
}

export function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
  let str = dict[key] ?? TRANSLATIONS.es[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replace(`{${k}}`, String(v));
  }
  return str;
}

export function applyTranslations(lang = currentLang) {
  if (!SUPPORTED_LANGS.includes(lang)) {
    lang = "es";
  }
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, lang);

  document.documentElement.lang = lang;
  document.title = t("pageTitle");

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", t("metaDesc"));
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      el.setAttribute("placeholder", t(key));
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key) {
      el.setAttribute("aria-label", t(key));
    }
  });

  const select = document.getElementById("lang-select");
  if (select && select.value !== lang) {
    select.value = lang;
  }

  listeners.forEach((fn) => fn(lang));
}

export function onLanguageChange(fn) {
  listeners.add(fn);
}
