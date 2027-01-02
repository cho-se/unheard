import { STORAGE_LANG_KEY } from "./config.js?v=20270102a";

export const SUPPORTED_LANGS = ["es", "en", "pt", "id", "ru"];

export const TRANSLATIONS = {
  es: {
    pageTitle: "Unheard: música para Android, simple y sin anuncios",
    metaDesc: "Reproductor de YouTube Music para Android, sin anuncios y ligero. Letras palabra por palabra, listas propias y temas a tu gusto.",
    slogan: "Simple, para Todos.",
    langLabel: "Idioma",
    btnCreateAccount: "Crear cuenta",
    heroLead: "Escucha YouTube Music en tu Android sin anuncios, incluso en un teléfono sencillo.",
    heroDownloadBtn: "Descargar para Android",
    heroMoreBtn: "Ver qué hace",
    heroFacts: "Gratis. Android 8 o superior. 21 MB.",
    demoSong: "Canción de ejemplo",
    demoArtist: "Tu artista favorito",
    demoLine1: "Así se ven",
    demoLine2: "las letras",
    demoLine3: "palabra por palabra",
    demoHint: "Prueba los tres estilos",
    demoAria: "Estilo del reproductor de ejemplo",
    featTitle: "Lo que hace",
    feat1Title: "Tu música, completa",
    feat1Text: "Busca canciones, álbumes, artistas y listas. Crea tus propias listas y sigue escuchando con la pantalla apagada.",
    feat2Title: "Letras que cantan contigo",
    feat2Text: "Avanzan palabra por palabra. Si falta una, la comunidad puede subirla en Unheard Lyrics.",
    feat3Title: "Se ve como quieras",
    feat3Text: "Tres estilos y todos los colores. Crea un tema, impórtalo o toma uno de la comunidad.",
    feat4Title: "IA, solo si la quieres",
    feat4Text: "Conecta la tuya para traducir letras a cualquier idioma o crear temas con una frase.",
    stepsTitle: "Instálala en tres pasos",
    step1Title: "Descarga",
    step1Text: "Toca el botón y elige el archivo que termina en .apk.",
    step2Title: "Permite",
    step2Text: "Android pregunta si confías en tu navegador. Acepta; después puedes quitar ese permiso.",
    step3Title: "Escucha",
    step3Text: "Abre Unheard y busca una canción. No hace falta ninguna cuenta.",
    faqTitle: "Preguntas",
    faq1Q: "¿Necesito una cuenta?",
    faq1A: "No. Puedes buscar y escuchar sin registrarte. La cuenta Unheard solo sirve para subir letras, votarlas y compartir temas.",
    faq2Q: "¿Puedo usar mi biblioteca de YouTube Music?",
    faq2A: "Sí. En la app entra a Ajustes, Cuentas y conecta YouTube Music. Tu sesión se guarda cifrada en tu teléfono.",
    faq3Q: "¿Va bien en un teléfono lento?",
    faq3A: "Sí. Si notas tirones, entra a Ajustes, Animación y toca Ahorrar recursos.",
    faq4Q: "¿Qué datos recoge?",
    faq4A: "No tiene anuncios ni analíticas. Para encontrar una letra, la app envía el título y el artista a Unheard Lyrics y a otros catálogos de letras.",
    faq5Q: "¿Cómo conecto una IA?",
    faq5A: "En Ajustes, Inteligencia artificial. Pega una clave gratuita de Google AI Studio o entra con tu cuenta de OpenRouter. La clave se queda cifrada en tu teléfono.",
    faq6Q: "¿Hay versión para iPhone?",
    faq6A: "No, solo para Android.",
    famTitle: "También de Unheard",
    famLyrics: "Un catálogo de letras sincronizadas que escribe la comunidad. La app las muestra al sonar la canción.",
    famUnwritten: "Un estudio en tu navegador para escribir y sincronizar la letra que nadie ha escrito.",
    famOpen: "Abrir",
    endTitle: "Dale play.",
    footerNote: "Hecho por cho-se. El código es público.",
    footerRepo: "Código de la web",
    footerAppRepo: "Código de la app",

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
  },

  en: {
    pageTitle: "Unheard: simple, ad-free music for Android",
    metaDesc: "A light, ad-free YouTube Music player for Android. Word by word lyrics, your own playlists and themes to your taste.",
    slogan: "Simple, for Everyone.",
    langLabel: "Language",
    btnCreateAccount: "Create account",
    heroLead: "Listen to YouTube Music on your Android without ads, even on a modest phone.",
    heroDownloadBtn: "Download for Android",
    heroMoreBtn: "See what it does",
    heroFacts: "Free. Android 8 or later. 21 MB.",
    demoSong: "Sample song",
    demoArtist: "Your favourite artist",
    demoLine1: "This is how",
    demoLine2: "lyrics look",
    demoLine3: "word by word",
    demoHint: "Try the three styles",
    demoAria: "Style of the sample player",
    featTitle: "What it does",
    feat1Title: "All of your music",
    feat1Text: "Find songs, albums, artists and playlists. Make your own playlists and keep listening with the screen off.",
    feat2Title: "Lyrics that sing along",
    feat2Text: "They move word by word. If one is missing, the community can add it on Unheard Lyrics.",
    feat3Title: "It looks the way you like",
    feat3Text: "Three styles and every colour. Create a theme, import one or take one from the community.",
    feat4Title: "AI, only if you want it",
    feat4Text: "Connect your own to translate lyrics into any language or create themes from a sentence.",
    stepsTitle: "Install it in three steps",
    step1Title: "Download",
    step1Text: "Tap the button and choose the file that ends in .apk.",
    step2Title: "Allow",
    step2Text: "Android asks whether you trust your browser. Accept; you can remove that permission afterwards.",
    step3Title: "Listen",
    step3Text: "Open Unheard and search for a song. You do not need any account.",
    faqTitle: "Questions",
    faq1Q: "Do I need an account?",
    faq1A: "No. You can search and listen without signing up. The Unheard account is only for uploading lyrics, voting for them and sharing themes.",
    faq2Q: "Can I use my YouTube Music library?",
    faq2A: "Yes. In the app go to Settings, Accounts and connect YouTube Music. Your session is stored encrypted on your phone.",
    faq3Q: "Does it run well on a slow phone?",
    faq3A: "Yes. If it stutters, go to Settings, Motion and tap Save resources.",
    faq4Q: "What data does it collect?",
    faq4A: "It has no ads and no analytics. To find lyrics, the app sends the title and the artist to Unheard Lyrics and other lyrics catalogues.",
    faq5Q: "How do I connect an AI?",
    faq5A: "In Settings, Artificial intelligence. Paste a free Google AI Studio key or sign in with your OpenRouter account. The key stays encrypted on your phone.",
    faq6Q: "Is there an iPhone version?",
    faq6A: "No, only Android.",
    famTitle: "Also from Unheard",
    famLyrics: "A catalogue of synced lyrics written by the community. The app shows them when the song plays.",
    famUnwritten: "A studio in your browser to write and sync the lyrics nobody has written yet.",
    famOpen: "Open",
    endTitle: "Press play.",
    footerNote: "Made by cho-se. The code is public.",
    footerRepo: "Website code",
    footerAppRepo: "App code",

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
  },

  pt: {
    pageTitle: "Unheard: música para Android, simples e sem anúncios",
    metaDesc: "Player de YouTube Music para Android, leve e sem anúncios. Letras palavra por palavra, playlists próprias e temas do seu jeito.",
    slogan: "Simples, para Todos.",
    langLabel: "Idioma",
    btnCreateAccount: "Criar conta",
    heroLead: "Ouça YouTube Music no seu Android sem anúncios, mesmo em um celular simples.",
    heroDownloadBtn: "Baixar para Android",
    heroMoreBtn: "Ver o que faz",
    heroFacts: "Grátis. Android 8 ou superior. 21 MB.",
    demoSong: "Música de exemplo",
    demoArtist: "Seu artista favorito",
    demoLine1: "É assim que",
    demoLine2: "a letra aparece",
    demoLine3: "palavra por palavra",
    demoHint: "Teste os três estilos",
    demoAria: "Estilo do player de exemplo",
    featTitle: "O que faz",
    feat1Title: "Sua música, completa",
    feat1Text: "Busque músicas, álbuns, artistas e playlists. Crie suas playlists e continue ouvindo com a tela apagada.",
    feat2Title: "Letras que cantam com você",
    feat2Text: "Avançam palavra por palavra. Se faltar uma, a comunidade pode enviar no Unheard Lyrics.",
    feat3Title: "Com a sua cara",
    feat3Text: "Três estilos e todas as cores. Crie um tema, importe ou pegue um da comunidade.",
    feat4Title: "IA, só se você quiser",
    feat4Text: "Conecte a sua para traduzir letras para qualquer idioma ou criar temas com uma frase.",
    stepsTitle: "Instale em três passos",
    step1Title: "Baixe",
    step1Text: "Toque no botão e escolha o arquivo que termina em .apk.",
    step2Title: "Permita",
    step2Text: "O Android pergunta se você confia no navegador. Aceite; depois você pode tirar essa permissão.",
    step3Title: "Ouça",
    step3Text: "Abra o Unheard e busque uma música. Nenhuma conta é necessária.",
    faqTitle: "Perguntas",
    faq1Q: "Preciso de uma conta?",
    faq1A: "Não. Você pode buscar e ouvir sem cadastro. A conta Unheard serve só para enviar letras, votar nelas e compartilhar temas.",
    faq2Q: "Posso usar minha biblioteca do YouTube Music?",
    faq2A: "Sim. No app, vá em Ajustes, Contas e conecte o YouTube Music. Sua sessão fica criptografada no celular.",
    faq3Q: "Funciona bem em um celular lento?",
    faq3A: "Sim. Se travar, vá em Ajustes, Animação e toque em Economizar recursos.",
    faq4Q: "Que dados ele coleta?",
    faq4A: "Não tem anúncios nem análise de uso. Para achar uma letra, o app envia o título e o artista ao Unheard Lyrics e a outros catálogos de letras.",
    faq5Q: "Como conecto uma IA?",
    faq5A: "Em Ajustes, Inteligência artificial. Cole uma chave grátis do Google AI Studio ou entre com sua conta OpenRouter. A chave fica criptografada no celular.",
    faq6Q: "Tem versão para iPhone?",
    faq6A: "Não, só para Android.",
    famTitle: "Também do Unheard",
    famLyrics: "Um catálogo de letras sincronizadas escrito pela comunidade. O app mostra quando a música toca.",
    famUnwritten: "Um estúdio no navegador para escrever e sincronizar a letra que ninguém escreveu.",
    famOpen: "Abrir",
    endTitle: "Dá o play.",
    footerNote: "Feito por cho-se. O código é público.",
    footerRepo: "Código do site",
    footerAppRepo: "Código do app",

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
  },

  id: {
    pageTitle: "Unheard: musik untuk Android, simpel dan tanpa iklan",
    metaDesc: "Pemutar YouTube Music untuk Android yang ringan dan tanpa iklan. Lirik kata demi kata, playlist sendiri, dan tema sesuai selera.",
    slogan: "Simpel, untuk Semua.",
    langLabel: "Bahasa",
    btnCreateAccount: "Buat akun",
    heroLead: "Dengarkan YouTube Music di Android tanpa iklan, bahkan di ponsel sederhana.",
    heroDownloadBtn: "Unduh untuk Android",
    heroMoreBtn: "Lihat fiturnya",
    heroFacts: "Gratis. Android 8 atau lebih baru. 21 MB.",
    demoSong: "Lagu contoh",
    demoArtist: "Artis favoritmu",
    demoLine1: "Begini tampilan",
    demoLine2: "liriknya",
    demoLine3: "kata demi kata",
    demoHint: "Coba ketiga gayanya",
    demoAria: "Gaya pemutar contoh",
    featTitle: "Yang bisa dilakukan",
    feat1Title: "Semua musikmu",
    feat1Text: "Cari lagu, album, artis, dan playlist. Buat playlist sendiri dan tetap dengarkan saat layar mati.",
    feat2Title: "Lirik yang ikut bernyanyi",
    feat2Text: "Bergerak kata demi kata. Jika belum ada, komunitas bisa mengunggahnya di Unheard Lyrics.",
    feat3Title: "Tampil sesukamu",
    feat3Text: "Tiga gaya dan semua warna. Buat tema, impor, atau ambil dari komunitas.",
    feat4Title: "AI, hanya jika kamu mau",
    feat4Text: "Hubungkan AI milikmu untuk menerjemahkan lirik ke bahasa apa pun atau membuat tema dari satu kalimat.",
    stepsTitle: "Pasang dalam tiga langkah",
    step1Title: "Unduh",
    step1Text: "Ketuk tombolnya lalu pilih berkas yang berakhiran .apk.",
    step2Title: "Izinkan",
    step2Text: "Android bertanya apakah kamu memercayai browser. Setujui; izin itu bisa dicabut setelahnya.",
    step3Title: "Dengarkan",
    step3Text: "Buka Unheard dan cari lagu. Tidak perlu akun apa pun.",
    faqTitle: "Pertanyaan",
    faq1Q: "Apakah perlu akun?",
    faq1A: "Tidak. Kamu bisa mencari dan mendengarkan tanpa mendaftar. Akun Unheard hanya untuk mengunggah lirik, memberi suara, dan berbagi tema.",
    faq2Q: "Bisakah memakai koleksi YouTube Music saya?",
    faq2A: "Bisa. Di aplikasi buka Setelan, Akun, lalu hubungkan YouTube Music. Sesimu disimpan terenkripsi di ponsel.",
    faq3Q: "Lancar di ponsel lambat?",
    faq3A: "Ya. Jika tersendat, buka Setelan, Animasi, lalu ketuk Hemat sumber daya.",
    faq4Q: "Data apa yang dikumpulkan?",
    faq4A: "Tidak ada iklan atau analitik. Untuk mencari lirik, aplikasi mengirim judul dan artis ke Unheard Lyrics dan katalog lirik lain.",
    faq5Q: "Bagaimana menghubungkan AI?",
    faq5A: "Di Setelan, Kecerdasan buatan. Tempel kunci gratis Google AI Studio atau masuk dengan akun OpenRouter. Kuncinya tersimpan terenkripsi di ponsel.",
    faq6Q: "Ada versi iPhone?",
    faq6A: "Tidak, hanya Android.",
    famTitle: "Juga dari Unheard",
    famLyrics: "Katalog lirik tersinkron yang ditulis komunitas. Aplikasi menampilkannya saat lagu diputar.",
    famUnwritten: "Studio di browser untuk menulis dan menyinkronkan lirik yang belum ditulis siapa pun.",
    famOpen: "Buka",
    endTitle: "Putar sekarang.",
    footerNote: "Dibuat oleh cho-se. Kodenya publik.",
    footerRepo: "Kode situs",
    footerAppRepo: "Kode aplikasi",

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
  },

  ru: {
    pageTitle: "Unheard: простая музыка для Android без рекламы",
    metaDesc: "Лёгкий плеер YouTube Music для Android без рекламы. Текст слово за словом, свои плейлисты и темы на ваш вкус.",
    slogan: "Просто, для Всех.",
    langLabel: "Язык",
    btnCreateAccount: "Создать аккаунт",
    heroLead: "Слушайте YouTube Music на Android без рекламы, даже на простом телефоне.",
    heroDownloadBtn: "Скачать для Android",
    heroMoreBtn: "Что умеет",
    heroFacts: "Бесплатно. Android 8 или новее. 21 МБ.",
    demoSong: "Пример песни",
    demoArtist: "Ваш любимый артист",
    demoLine1: "Вот так",
    demoLine2: "выглядит текст",
    demoLine3: "слово за словом",
    demoHint: "Попробуйте три стиля",
    demoAria: "Стиль плеера в примере",
    featTitle: "Что умеет",
    feat1Title: "Вся ваша музыка",
    feat1Text: "Ищите песни, альбомы, артистов и плейлисты. Собирайте свои плейлисты и слушайте с выключенным экраном.",
    feat2Title: "Текст поёт вместе с вами",
    feat2Text: "Он движется слово за словом. Если текста нет, сообщество может добавить его в Unheard Lyrics.",
    feat3Title: "Выглядит как вам нравится",
    feat3Text: "Три стиля и любые цвета. Создайте тему, импортируйте или возьмите из сообщества.",
    feat4Title: "ИИ, только если нужен",
    feat4Text: "Подключите свой, чтобы переводить тексты на любой язык или создавать темы одной фразой.",
    stepsTitle: "Установка в три шага",
    step1Title: "Скачайте",
    step1Text: "Нажмите кнопку и выберите файл с окончанием .apk.",
    step2Title: "Разрешите",
    step2Text: "Android спросит, доверяете ли вы браузеру. Согласитесь, потом это разрешение можно убрать.",
    step3Title: "Слушайте",
    step3Text: "Откройте Unheard и найдите песню. Аккаунт не нужен.",
    faqTitle: "Вопросы",
    faq1Q: "Нужен ли аккаунт?",
    faq1A: "Нет. Искать и слушать можно без регистрации. Аккаунт Unheard нужен только чтобы загружать тексты, голосовать за них и делиться темами.",
    faq2Q: "Можно ли подключить мою библиотеку YouTube Music?",
    faq2A: "Да. В приложении откройте Настройки, Аккаунты и подключите YouTube Music. Сессия хранится на телефоне в зашифрованном виде.",
    faq3Q: "Работает ли на медленном телефоне?",
    faq3A: "Да. Если тормозит, откройте Настройки, Анимация и нажмите Экономить ресурсы.",
    faq4Q: "Какие данные собирает?",
    faq4A: "Рекламы и аналитики нет. Чтобы найти текст, приложение отправляет название и артиста в Unheard Lyrics и другие каталоги текстов.",
    faq5Q: "Как подключить ИИ?",
    faq5A: "Настройки, Искусственный интеллект. Вставьте бесплатный ключ Google AI Studio или войдите через OpenRouter. Ключ хранится на телефоне в зашифрованном виде.",
    faq6Q: "Есть ли версия для iPhone?",
    faq6A: "Нет, только для Android.",
    famTitle: "Ещё от Unheard",
    famLyrics: "Каталог синхронизированных текстов, которые пишет сообщество. Приложение показывает их во время песни.",
    famUnwritten: "Студия в браузере, чтобы написать и синхронизировать текст, который ещё никто не написал.",
    famOpen: "Открыть",
    endTitle: "Нажмите play.",
    footerNote: "Сделал cho-se. Код открыт для просмотра.",
    footerRepo: "Код сайта",
    footerAppRepo: "Код приложения",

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
