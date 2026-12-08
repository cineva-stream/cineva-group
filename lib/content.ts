// Konten situs Cineva Group (2 bahasa: Indonesia & English)
// Semua teks tampilan ada di sini. Struktur `en` HARUS sama dengan `id`.

import {
  ORG_URL,
  STREAM_SITE_URL,
  STREAM_REPO_URL,
  STREAM_RELEASES_URL,
  STREAM_CONTRIBUTING_URL,
  STREAM_DISCUSSIONS_URL,
} from "./site";

export type Locale = "id" | "en";

export type IconName =
  | "code"
  | "unlock"
  | "book"
  | "users"
  | "layers"
  | "rocket"
  | "globe"
  | "heart"
  | "flask"
  | "pen"
  | "bug"
  | "language"
  | "shield"
  | "lock"
  | "github"
  | "branch"
  | "terminal";

export interface TechItem {
  name: string;
  mono: string;
}

export const techGroups = {
  mobileDesktop: [
    { name: "Flutter", mono: "Fl" },
    { name: "Dart", mono: "Da" },
    { name: "Kotlin", mono: "Kt" },
    { name: "Figma", mono: "Fg" },
  ] as TechItem[],
  webFrontend: [
    { name: "Next.js", mono: "Nx" },
    { name: "React", mono: "Re" },
    { name: "TypeScript", mono: "TS" },
    { name: "Node.js", mono: "No" },
  ] as TechItem[],
  backendInfra: [
    { name: "Python", mono: "Py" },
    { name: "PostgreSQL", mono: "Pg" },
    { name: "Git", mono: "Gi" },
    { name: "GitHub", mono: "Gh" },
    { name: "Docker", mono: "Dk" },
    { name: "Linux", mono: "Lx" },
  ] as TechItem[],
};

export const techStack: TechItem[] = [
  ...techGroups.mobileDesktop,
  ...techGroups.webFrontend,
  ...techGroups.backendInfra,
];

const id = {
  meta: {
    title: "Cineva Group — Komunitas Open-Source Software Development & Engineering",
    description:
      "Cineva Group adalah komunitas open-source di bidang Software Development dan Software Engineering. Kenali karya kami saat ini: Cineva Stream, aplikasi streaming Film dan Serial TV.",
  },
  nav: {
    brandAria: "Cineva Group, kembali ke atas",
    mainNavAria: "Navigasi utama",
    mobileNavAria: "Navigasi seluler",
    langAria: "Pilih bahasa",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    cta: "Cineva Stream",
    links: [
      { label: "Tentang", href: "#tentang" },
      { label: "Fokus", href: "#fokus" },
      { label: "Karya", href: "#karya" },
      { label: "Teknologi", href: "#teknologi" },
      { label: "Kontribusi", href: "#kontribusi" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  hero: {
    eyebrow: "Cineva Group · Komunitas open-source",
    line1: "Software open-source,",
    line2: "dibangun bersama",
    sub: "Komunitas Software Development dan Software Engineering tempat developer belajar, berkolaborasi lewat pull request terbuka, dan merilis produk nyata.",
    primaryBtn: "Lihat Cineva Stream",
    secondaryBtn: "Mulai berkontribusi",
    selectViewAria: "Pilih layar Cineva Stream",
    showScreenPrefix: "Tampilkan layar",
    preview: {
      repo: "cineva-stream/Cineva",
      branch: "upstream/main",
      license: "GPL-3.0",
      platforms: "Android & Windows",
      activityLabel: "Alur kontribusi aktif",
      checksLabel: "CI · format · analyze · test",
      rows: [
        { id: "#48", text: "feat(search): tambah filter genre", status: "Merged", tone: "merged" as const },
        { id: "#51", text: "fix(player): sinkronisasi subtitle", status: "Review", tone: "review" as const },
        { id: "#54", text: "docs: panduan kontribusi awal", status: "Open", tone: "open" as const },
      ],
    },
  },
  heroScreens: [
    { src: "/screens/home.webp", alt: "Layar Beranda Cineva Stream dengan daftar film trending dan Top 10", label: "Beranda" },
    { src: "/screens/search.webp", alt: "Layar Pencarian Cineva Stream dengan filter genre dan platform", label: "Pencarian" },
    { src: "/screens/watchlist.webp", alt: "Layar Watchlist Cineva Stream dengan daftar tontonan tersimpan", label: "Watchlist" },
  ],
  stats: {
    sectionAria: "Fakta singkat Cineva Group",
    items: [
      { value: "100%", label: "Open-source di GitHub" },
      { value: "1", label: "Produk sudah dirilis" },
      { value: "GPL-3.0", label: "Lisensi Cineva Stream" },
      { value: "ID · EN", label: "Dukungan dua bahasa" },
      { value: "Gratis", label: "Dipakai dan dikontribusikan" },
    ],
  },
  reasons: {
    index: "01",
    eyebrow: "Tentang",
    title: "Enam alasan berkontribusi di Cineva Group",
    lead: "Setiap repositori dikelola dengan standar engineering yang jelas agar kontributor pemula maupun berpengalaman bisa langsung bekerja.",
    items: [
      { icon: "unlock", title: "Terbuka sejak hari pertama", sub: "Kode sumber, diskusi arsitektur, dan arah pengembangan dapat dilihat siapa saja" },
      { icon: "book", title: "Belajar dengan membangun", sub: "Praktik langsung pada aplikasi yang dipakai pengguna sungguhan, bukan proyek latihan" },
      { icon: "users", title: "Kolaborasi yang sehat", sub: "Issue terstruktur, pull request jelas, dan code review yang saling membangun" },
      { icon: "layers", title: "Engineering yang disiplin", sub: "Arsitektur terpisah rapi, pengujian otomatis, dan dokumentasi yang selalu diperbarui" },
      { icon: "heart", title: "Semua level diterima", sub: "Dari kontribusi dokumentasi pertama hingga optimasi inti pemutar media" },
      { icon: "rocket", title: "Produk yang benar-benar rilis", sub: "Cineva Stream sudah tersedia dan dapat diunduh langsung untuk Android dan Windows" },
    ] as { icon: IconName; title: string; sub: string }[],
  },
  bento: {
    index: "02",
    eyebrow: "Fokus",
    title: "Dua disiplin, satu komunitas",
    lead: "Perangkat lunak yang awet lahir dari keberanian membangun produk nyata dan kedisiplinan merawat kualitas kodenya.",
    dev: {
      tag: "Software Development",
      title: "Dari ide menjadi aplikasi yang berjalan",
      desc: "Membangun aplikasi web, mobile, dan desktop yang dipakai sehari-hari oleh pengguna nyata.",
      platforms: ["Web", "Mobile", "Desktop"],
    },
    eng: {
      tag: "Software Engineering",
      title: "Rapi di dalam, kokoh saat berkembang",
      desc: "Setiap perubahan melewati format, analisis statis, pengujian unit, dan peninjauan maintainer.",
      stages: [
        { name: "Commit", detail: "Conventional Commits", status: "Wajib" },
        { name: "Analyze", detail: "flutter analyze · 0 isu", status: "CI" },
        { name: "Test", detail: "Unit & widget tests", status: "CI" },
        { name: "Release", detail: "Build Android & Windows", status: "Tag" },
      ],
    },
    oss: {
      tag: "Open Source",
      title: "Kontribusi dimulai dari satu issue",
      desc: "Semua perubahan dikirim lewat pull request terbuka dan ditinjau bersama sebelum digabung.",
      note: "Contoh alur pull request",
      rows: [
        { text: "feat: tambah filter genre", status: "Merged", tone: "merged" as const },
        { text: "fix: sinkronisasi subtitle", status: "Review", tone: "review" as const },
        { text: "docs: panduan kontribusi", status: "Open", tone: "open" as const },
      ],
    },
    learn: {
      tag: "Belajar & Berbagi",
      title: "Tumbuh bersama lewat proyek nyata",
      desc: "Pilih jalur yang sesuai minatmu lalu mulai dari issue kecil bersama kontributor lain.",
      chipsAria: "Pilih jalur belajar",
      stackLabel: "Teknologi utama",
      starterLabel: "Ruang lingkup awal",
      tracks: [
        {
          name: "Frontend",
          detail: "Membangun antarmuka web yang cepat, responsif, dan mudah diakses menggunakan React dan TypeScript.",
          stack: ["React", "Next.js", "TypeScript"],
          starter: "Perbaikan tata letak responsif, aksesibilitas keyboard, dan komponen dokumentasi",
        },
        {
          name: "Mobile",
          detail: "Mengembangkan aplikasi Flutter lintas platform untuk Android dan Windows dengan performa konsisten.",
          stack: ["Flutter", "Dart", "Riverpod"],
          starter: "Peningkatan sinkronisasi subtitle, gestur pemutar, dan manajemen watchlist",
        },
        {
          name: "Backend",
          detail: "Merancang integrasi API, caching metadata, dan layanan pendukung yang andal.",
          stack: ["Node.js", "Python", "PostgreSQL"],
          starter: "Optimasi query metadata, penanganan error jaringan, dan sinkronisasi data",
        },
        {
          name: "DevOps",
          detail: "Menjaga alur Git, pengujian otomatis, dan proses rilis agar selalu dapat diulang tanpa hambatan.",
          stack: ["Git", "GitHub Actions", "Docker"],
          starter: "Otomatisasi build APK/Windows, pengecekan linter di CI, dan manajemen rilis",
        },
      ],
    },
  },
  work: {
    index: "03",
    eyebrow: "Karya kami saat ini",
    title: "Cineva Stream, sudah rilis",
    lead: "Produk open-source pertama dari Cineva Group yang sudah digunakan di Android dan Windows.",
    productName: "Cineva Stream",
    productTag: "Aplikasi streaming Film & Serial TV · GPL-3.0 · Android & Windows",
    heading: "Streaming film dan serial TV tanpa iklan",
    desc: "Cineva Stream adalah aplikasi open-source untuk menonton Film dan Serial TV secara gratis tanpa iklan. Dilengkapi terjemahan subtitle otomatis multi-bahasa, pemutar berkinerja tinggi, dan tersedia untuk Android serta Windows.",
    features: [
      { title: "Gratis dan tanpa iklan", desc: "Tanpa langganan dan tanpa paywall" },
      { title: "Subtitle otomatis", desc: "Diterjemahkan langsung saat bahasa tidak tersedia" },
      { title: "Pemutar responsif", desc: "Gestur sentuh dan kontrol kecepatan 0.5x–2.0x" },
      { title: "Watch Party (Beta)", desc: "Menonton bersama dengan pemutaran tersinkronisasi" },
    ],
    downloadBtn: "Unduh Cineva Stream",
    releasesBtn: "GitHub Releases",
    repoBtn: "Lihat kode sumber di GitHub",
    note: "Dirilis di bawah lisensi GPL-3.0. Cineva Stream tidak menyimpan atau meng-host konten media apa pun.",
    selectScreenAria: "Pilih layar Cineva Stream",
    screens: [
      { tag: "Beranda", src: "/screens/home.webp", alt: "Layar Beranda Cineva Stream" },
      { tag: "Pencarian", src: "/screens/search.webp", alt: "Layar Pencarian Cineva Stream" },
      { tag: "Watchlist", src: "/screens/watchlist.webp", alt: "Layar Watchlist Cineva Stream" },
      { tag: "Subtitle", src: "/screens/bahasa.webp", alt: "Pilihan bahasa subtitle Cineva Stream" },
      { tag: "Profil", src: "/screens/profil.webp", alt: "Pengaturan profil lokal Cineva Stream" },
    ],
  },
  marquee: {
    index: "04",
    eyebrow: "Teknologi",
    title: "Tumpukan teknologi yang kami gunakan",
    subtitle: "Framework, bahasa pemrograman, dan tooling harian yang dipilih untuk menjaga perangkat lunak tetap mudah dirawat.",
    groups: {
      mobileDesktop: "Mobile & Desktop",
      webFrontend: "Web & Frontend",
      backendInfra: "Backend & Infrastruktur",
    },
  },
  join: {
    index: "05",
    eyebrow: "Kontribusi",
    title: "Terbuka untuk kontribusi, mengikuti aturan proyek",
    lead: "Siapa saja dapat mengirim perbaikan atau fitur baru. Ikuti alur kerja dan aturan di CONTRIBUTING.md agar proses review berjalan lancar.",
    stepsTitle: "Alur kontribusi",
    steps: [
      { title: "Fork dan clone repositori", desc: "Fork ke akun GitHub milikmu, clone ke lokal, lalu tambahkan remote upstream" },
      { title: "Buat branch dari upstream/main", desc: "Gunakan prefix feature/, fix/, refactor/, docs/, atau perf/" },
      { title: "Commit dan jalankan pengecekan kode", desc: "Tulis pesan mengikuti Conventional Commits lalu jalankan format, analyze, dan test" },
      { title: "Buka pull request", desc: "Lengkapi template PR agar CI berjalan otomatis dan maintainer mudah meninjau" },
    ],
    terminalTitle: "Alur Git · cineva-stream/Cineva",
    copy: "Salin",
    copied: "Tersalin",
    rulesTitle: "Ringkasan aturan CONTRIBUTING.md",
    rulesLead: "Pastikan seluruh poin berikut terpenuhi sebelum membuka pull request.",
    rules: [
      { icon: "heart", title: "Patuhi Code of Conduct", desc: "Jaga komunikasi yang saling menghormati dengan kontributor, reviewer, dan pengguna" },
      { icon: "branch", title: "Branch dari upstream/main", desc: "Selalu mulai branch baru dari upstream/main terbaru dengan prefix yang sesuai" },
      { icon: "pen", title: "Conventional Commits", desc: "Gunakan format type(scope): subject pada setiap pesan commit" },
      { icon: "flask", title: "Lolos seluruh pengecekan kode", desc: "Wajib bersih pada dart format, flutter analyze, dan flutter test termasuk tes baru" },
      { icon: "github", title: "Lengkapi template pull request", desc: "Tautkan issue terkait dan sertakan screenshot untuk perubahan antarmuka" },
      { icon: "lock", title: "Jangan commit file .env", desc: "Simpan kunci API (TMDB, OpenSubtitles) secara lokal dan jangan pernah diunggah ke repositori" },
    ] as { icon: IconName; title: string; desc: string }[],
    readRules: "Baca CONTRIBUTING.md",
    discussions: "Tanya di Discussions",
    issues: "Laporkan bug",
  },
  faq: {
    index: "06",
    eyebrow: "FAQ",
    title: "Pertanyaan umum, jawaban langsung",
    regionAria: "Pertanyaan yang sering diajukan",
    linksLabel: "Tautan cepat",
    contribute: [
      { label: "Aturan kontribusi", href: STREAM_CONTRIBUTING_URL },
      { label: "GitHub Cineva Group", href: ORG_URL },
      { label: "Repositori Cineva Stream", href: STREAM_REPO_URL },
      { label: "GitHub Discussions", href: STREAM_DISCUSSIONS_URL },
    ],
    items: [
      {
        q: "Apa itu Cineva Group?",
        a: "Cineva Group adalah komunitas open-source yang berfokus pada Software Development dan Software Engineering. Kami membangun, merilis, dan merawat perangkat lunak secara terbuka di GitHub.",
      },
      {
        q: "Siapa yang boleh berkontribusi?",
        a: "Siapa pun, mulai dari pemula hingga engineer berpengalaman, selama kontribusi mengikuti panduan di CONTRIBUTING.md: mematuhi Code of Conduct, menggunakan alur branch dan Conventional Commits, serta lolos pengecekan kualitas kode.",
      },
      {
        q: "Bagaimana cara mulai berkontribusi?",
        a: "Fork repositori Cineva Stream di GitHub, buat branch baru dari upstream/main, tulis commit sesuai Conventional Commits, pastikan dart format, flutter analyze, dan flutter test lolos, lalu buka pull request dengan template lengkap. Jika butuh bantuan, ajukan pertanyaan di GitHub Discussions.",
      },
      {
        q: "Apa produk Cineva Group saat ini?",
        a: "Produk utama kami saat ini adalah Cineva Stream, aplikasi streaming Film dan Serial TV yang gratis, tanpa iklan, dan bersifat open-source di bawah lisensi GPL-3.0.",
      },
      {
        q: "Di mana saya bisa mengunduh Cineva Stream?",
        a: "Anda dapat mengunduhnya melalui situs resmi di cineva.primadev.id atau langsung dari halaman GitHub Releases di github.com/cineva-stream/Cineva/releases.",
      },
      {
        q: "Apakah Cineva Stream menyimpan atau meng-host film?",
        a: "Tidak. Cineva Stream tidak menyimpan atau meng-host konten media apa pun. Aplikasi ini hanya berfungsi sebagai antarmuka pencarian dan pemutar untuk jaringan P2P yang tersedia untuk publik. Pengguna bertanggung jawab mematuhi hukum setempat.",
      },
    ],
  },
  cta: {
    sectionAria: "Ajakan berkontribusi",
    eyebrow: "Mulai sekarang",
    title: "Punya perbaikan atau ide fitur",
    sub: "Fork repositori Cineva Stream, baca aturan kontribusi, lalu kirim pull request pertamamu.",
    primary: "Baca CONTRIBUTING.md",
    secondary: "Unduh Cineva Stream",
  },
  footer: {
    subtext: "Komunitas open-source untuk Software Development dan Software Engineering",
    navAria: "Tautan footer",
    colExplore: "Jelajahi",
    colProject: "Proyek",
    colCommunity: "Kontribusi",
    streamSite: "Situs Cineva Stream",
    repo: "Repositori",
    releases: "Rilis",
    issues: "Issues",
    license: "Lisensi GPL-3.0",
    github: "GitHub Cineva Group",
    report: "Laporkan bug",
    rules: "Aturan kontribusi",
    discussions: "Discussions",
    disclaimer:
      "Cineva Stream tidak menyimpan atau meng-host konten media apa pun. Aplikasi ini hanya berfungsi sebagai antarmuka pencarian dan pemutar untuk jaringan P2P yang tersedia untuk publik. Pengguna bertanggung jawab mematuhi hukum setempat. Metadata film disediakan oleh TMDB API, namun Cineva tidak didukung atau disertifikasi oleh TMDB.",
    credit: "Dikembangkan terbuka di GitHub",
  },
};

type Dict = typeof id;

const en: Dict = {
  meta: {
    title: "Cineva Group — Open-Source Software Development & Engineering Community",
    description:
      "Cineva Group is an open-source community for Software Development and Software Engineering. Meet our current work: Cineva Stream, an ad-free Movies and TV Series streaming app.",
  },
  nav: {
    brandAria: "Cineva Group, back to top",
    mainNavAria: "Main navigation",
    mobileNavAria: "Mobile navigation",
    langAria: "Choose language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    cta: "Cineva Stream",
    links: [
      { label: "About", href: "#tentang" },
      { label: "Focus", href: "#fokus" },
      { label: "Work", href: "#karya" },
      { label: "Stack", href: "#teknologi" },
      { label: "Contribute", href: "#kontribusi" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  hero: {
    eyebrow: "Cineva Group · Open-source community",
    line1: "Open-source software,",
    line2: "built in public",
    sub: "A Software Development and Software Engineering community where developers learn, collaborate through open pull requests, and ship real products.",
    primaryBtn: "Explore Cineva Stream",
    secondaryBtn: "Start contributing",
    selectViewAria: "Select Cineva Stream screen",
    showScreenPrefix: "Show screen",
    preview: {
      repo: "cineva-stream/Cineva",
      branch: "upstream/main",
      license: "GPL-3.0",
      platforms: "Android & Windows",
      activityLabel: "Open contribution workflow",
      checksLabel: "CI · format · analyze · test",
      rows: [
        { id: "#48", text: "feat(search): add genre filter", status: "Merged", tone: "merged" },
        { id: "#51", text: "fix(player): subtitle sync drift", status: "Review", tone: "review" },
        { id: "#54", text: "docs: starter contributor guide", status: "Open", tone: "open" },
      ],
    },
  },
  heroScreens: [
    { src: "/screens/home.webp", alt: "Cineva Stream home screen with trending movies and Top 10", label: "Home" },
    { src: "/screens/search.webp", alt: "Cineva Stream search screen with genre and platform filters", label: "Search" },
    { src: "/screens/watchlist.webp", alt: "Cineva Stream watchlist screen with saved titles", label: "Watchlist" },
  ],
  stats: {
    sectionAria: "Cineva Group at a glance",
    items: [
      { value: "100%", label: "Open-source on GitHub" },
      { value: "1", label: "Shipped product" },
      { value: "GPL-3.0", label: "Cineva Stream license" },
      { value: "ID · EN", label: "Bilingual support" },
      { value: "Free", label: "To use and contribute" },
    ],
  },
  reasons: {
    index: "01",
    eyebrow: "About",
    title: "Six reasons to contribute to Cineva Group",
    lead: "Every repository follows clear engineering standards so both first-time contributors and senior developers can participate smoothly.",
    items: [
      { icon: "unlock", title: "Open from day one", sub: "Source code, architectural decisions, and project direction are public to everyone" },
      { icon: "book", title: "Learn by shipping", sub: "Hands-on work on software used by real people instead of throwaway tutorials" },
      { icon: "users", title: "Constructive collaboration", sub: "Structured issues, clear pull requests, and practical peer code reviews" },
      { icon: "layers", title: "Disciplined engineering", sub: "Clear architecture, automated test suites, and maintained documentation" },
      { icon: "heart", title: "All experience levels welcome", sub: "From your first documentation fix to core media playback improvements" },
      { icon: "rocket", title: "Software that actually ships", sub: "Cineva Stream is available to download today for Android and Windows" },
    ],
  },
  bento: {
    index: "02",
    eyebrow: "Focus",
    title: "Two disciplines, one community",
    lead: "Durable software comes from shipping real applications and maintaining the engineering discipline behind them.",
    dev: {
      tag: "Software Development",
      title: "From idea to running software",
      desc: "Building web, mobile, and desktop applications designed for everyday use.",
      platforms: ["Web", "Mobile", "Desktop"],
    },
    eng: {
      tag: "Software Engineering",
      title: "Structured inside, reliable as it grows",
      desc: "Every change goes through formatting, static analysis, automated tests, and maintainer review.",
      stages: [
        { name: "Commit", detail: "Conventional Commits", status: "Required" },
        { name: "Analyze", detail: "flutter analyze · 0 issues", status: "CI" },
        { name: "Test", detail: "Unit & widget tests", status: "CI" },
        { name: "Release", detail: "Android & Windows builds", status: "Tag" },
      ],
    },
    oss: {
      tag: "Open Source",
      title: "Contribution starts with one issue",
      desc: "Every modification passes through an open pull request reviewed together before merge.",
      note: "Sample pull request flow",
      rows: [
        { text: "feat: add genre filter", status: "Merged", tone: "merged" },
        { text: "fix: subtitle sync drift", status: "Review", tone: "review" },
        { text: "docs: contributing guide", status: "Open", tone: "open" },
      ],
    },
    learn: {
      tag: "Learn & Share",
      title: "Grow together on real repositories",
      desc: "Pick the discipline that fits your goals and start with a focused issue alongside other contributors.",
      chipsAria: "Choose a learning track",
      stackLabel: "Core stack",
      starterLabel: "Starter scope",
      tracks: [
        {
          name: "Frontend",
          detail: "Build responsive, accessible web interfaces with React, Next.js, and TypeScript.",
          stack: ["React", "Next.js", "TypeScript"],
          starter: "Responsive layout refinements, keyboard accessibility, and documentation pages",
        },
        {
          name: "Mobile",
          detail: "Develop cross-platform Flutter applications for Android and Windows with consistent playback.",
          stack: ["Flutter", "Dart", "Riverpod"],
          starter: "Subtitle synchronization, player touch controls, and watchlist management",
        },
        {
          name: "Backend",
          detail: "Design metadata integrations, API caching, and reliable supporting services.",
          stack: ["Node.js", "Python", "PostgreSQL"],
          starter: "Metadata query optimization, network error handling, and data sync",
        },
        {
          name: "DevOps",
          detail: "Keep Git workflows, automated checks, and multi-platform release pipelines repeatable.",
          stack: ["Git", "GitHub Actions", "Docker"],
          starter: "Automated Android/Windows builds, CI lint gates, and release packaging",
        },
      ],
    },
  },
  work: {
    index: "03",
    eyebrow: "Current work",
    title: "Cineva Stream, shipped and open",
    lead: "The first open-source product from Cineva Group, available for Android and Windows.",
    productName: "Cineva Stream",
    productTag: "Movies & TV Series streaming app · GPL-3.0 · Android & Windows",
    heading: "Ad-free movie and TV streaming",
    desc: "Cineva Stream is an open-source application for watching Movies and TV Series free of ads. It includes automatic multi-language subtitle translation, a responsive player, and native builds for Android and Windows.",
    features: [
      { title: "Free and ad-free", desc: "No subscriptions and no paywalls" },
      { title: "Automatic subtitles", desc: "Translated on the fly when your language is missing" },
      { title: "Responsive player", desc: "Touch gestures and 0.5x–2.0x playback speed" },
      { title: "Watch Party (Beta)", desc: "Synchronized group playback across devices" },
    ],
    downloadBtn: "Download Cineva Stream",
    releasesBtn: "GitHub Releases",
    repoBtn: "View source code on GitHub",
    note: "Released under the GPL-3.0 license. Cineva Stream does not store or host any media content.",
    selectScreenAria: "Select a Cineva Stream screen",
    screens: [
      { tag: "Home", src: "/screens/home.webp", alt: "Cineva Stream home screen" },
      { tag: "Search", src: "/screens/search.webp", alt: "Cineva Stream search screen" },
      { tag: "Watchlist", src: "/screens/watchlist.webp", alt: "Cineva Stream watchlist screen" },
      { tag: "Subtitles", src: "/screens/bahasa.webp", alt: "Cineva Stream subtitle language picker" },
      { tag: "Profile", src: "/screens/profil.webp", alt: "Cineva Stream local profile settings" },
    ],
  },
  marquee: {
    index: "04",
    eyebrow: "Technology",
    title: "The stack we build with",
    subtitle: "Frameworks, languages, and everyday tools chosen to keep our projects maintainable over time.",
    groups: {
      mobileDesktop: "Mobile & Desktop",
      webFrontend: "Web & Frontend",
      backendInfra: "Backend & Infrastructure",
    },
  },
  join: {
    index: "05",
    eyebrow: "Contribute",
    title: "Open to contributions that follow project standards",
    lead: "Anyone can submit fixes or new features. Follow the workflow and rules in CONTRIBUTING.md so reviews stay fast and clear.",
    stepsTitle: "Contribution workflow",
    steps: [
      { title: "Fork and clone the repository", desc: "Fork to your GitHub account, clone locally, and add the upstream remote" },
      { title: "Branch from upstream/main", desc: "Use the feature/, fix/, refactor/, docs/, or perf/ prefix" },
      { title: "Commit and run quality checks", desc: "Follow Conventional Commits and run format, analyze, and test" },
      { title: "Open a pull request", desc: "Fill out the PR template so CI runs automatically and maintainers can review" },
    ],
    terminalTitle: "Git workflow · cineva-stream/Cineva",
    copy: "Copy",
    copied: "Copied",
    rulesTitle: "CONTRIBUTING.md summary",
    rulesLead: "Make sure these requirements are met before opening a pull request.",
    rules: [
      { icon: "heart", title: "Follow the Code of Conduct", desc: "Keep communication respectful with fellow contributors, reviewers, and users" },
      { icon: "branch", title: "Branch from upstream/main", desc: "Always start from the latest upstream/main with the matching branch prefix" },
      { icon: "pen", title: "Conventional Commits", desc: "Use the type(scope): subject format for every commit message" },
      { icon: "flask", title: "Pass all code checks", desc: "Must pass dart format, flutter analyze, and flutter test with tests for new changes" },
      { icon: "github", title: "Complete the pull request template", desc: "Reference related issues and include screenshots for visual changes" },
      { icon: "lock", title: "Never commit .env files", desc: "Keep API keys (TMDB, OpenSubtitles) local and never commit secrets to the repository" },
    ],
    readRules: "Read CONTRIBUTING.md",
    discussions: "Ask in Discussions",
    issues: "Report a bug",
  },
  faq: {
    index: "06",
    eyebrow: "FAQ",
    title: "Common questions, direct answers",
    regionAria: "Frequently asked questions",
    linksLabel: "Quick links",
    contribute: [
      { label: "Contribution rules", href: STREAM_CONTRIBUTING_URL },
      { label: "Cineva Group on GitHub", href: ORG_URL },
      { label: "Cineva Stream repository", href: STREAM_REPO_URL },
      { label: "GitHub Discussions", href: STREAM_DISCUSSIONS_URL },
    ],
    items: [
      {
        q: "What is Cineva Group?",
        a: "Cineva Group is an open-source community focused on Software Development and Software Engineering. We build, ship, and maintain software openly on GitHub.",
      },
      {
        q: "Who can contribute?",
        a: "Anyone, from beginners to experienced engineers, as long as contributions follow CONTRIBUTING.md: respect the Code of Conduct, use the branch and Conventional Commits workflow, and pass code quality checks.",
      },
      {
        q: "How do I start contributing?",
        a: "Fork the Cineva Stream repository on GitHub, create a branch from upstream/main, write commits using Conventional Commits, verify that dart format, flutter analyze, and flutter test pass, then open a pull request with a completed template. Questions can be posted in GitHub Discussions.",
      },
      {
        q: "What is Cineva Group's current product?",
        a: "Our current flagship product is Cineva Stream, a free, ad-free, open-source Movies and TV Series streaming app released under the GPL-3.0 license.",
      },
      {
        q: "Where can I download Cineva Stream?",
        a: "Download it from the official website at cineva.primadev.id or directly from GitHub Releases at github.com/cineva-stream/Cineva/releases.",
      },
      {
        q: "Does Cineva Stream store or host movies?",
        a: "No. Cineva Stream does not store or host any media content. The app serves solely as a search interface and media player for publicly available P2P networks. Users are responsible for complying with local laws.",
      },
    ],
  },
  cta: {
    sectionAria: "Call to contribute",
    eyebrow: "Get started",
    title: "Have a fix or feature idea",
    sub: "Fork the Cineva Stream repository, read the contribution rules, and open your first pull request.",
    primary: "Read CONTRIBUTING.md",
    secondary: "Download Cineva Stream",
  },
  footer: {
    subtext: "Open-source community for Software Development and Software Engineering",
    navAria: "Footer links",
    colExplore: "Explore",
    colProject: "Project",
    colCommunity: "Contribute",
    streamSite: "Cineva Stream site",
    repo: "Repository",
    releases: "Releases",
    issues: "Issues",
    license: "GPL-3.0 License",
    github: "Cineva Group on GitHub",
    report: "Report a bug",
    rules: "Contribution rules",
    discussions: "Discussions",
    disclaimer:
      "Cineva Stream does not store or host any media content. The app serves solely as a search interface and media player for publicly available P2P networks. Users are responsible for complying with local laws. Movie metadata is provided by the TMDB API, but Cineva is not endorsed or certified by TMDB.",
    credit: "Built in the open on GitHub",
  },
};

export const translations: Record<Locale, Dict> = { id, en };

export const downloadLinks = {
  site: STREAM_SITE_URL,
  releases: STREAM_RELEASES_URL,
};
