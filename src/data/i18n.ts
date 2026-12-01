import { CONTACT_LINKS, EXPERIENCE_LEVELS, PROFILE, SKILLS, type ExperienceLevel, type SkillCoin } from './portfolio';

export type Language = 'en' | 'id';

export interface ArchFlowItem {
  id: string;
  tabLabel: string;
  title: string;
  company: string;
  nodes: { step: string; label: string; tech: string }[];
  metrics: string;
  latencyTag: string;
}

export interface ExperienceItemExtended extends ExperienceLevel {
  summary: string;
  tags: string[];
  latencySpan: string;
  spanOffsetPct: number;
  spanWidthPct: number;
}

export interface PortfolioI18n {
  lang: Language;
  profile: {
    name: string;
    wordmark: string;
    role: string;
    location: string;
    bio: string;
    email: string;
    blogUrl: string;
    footerText: string;
  };
  nav: { id: string; label: string; count: string; href: string; external?: boolean }[];
  ui: {
    skipToContent: string;
    wireLabel: string;
    payloadLabel: string;
    themeLight: string;
    themeDark: string;
    hoverWordmarkHint: string;
    ctaExperience: string;
    ctaContact: string;
    tokensLabel: string;
    hueLabel: string;
    radiusLabel: string;
    stats: { value: string; label: string }[];
    experience: {
      heading: string;
      subtitle: string;
      hint: string;
      expandAll: string;
      collapseAll: string;
      tasksUnit: string;
      hoverToReveal: string;
      pinnedLabel: string;
      clickToPin: string;
      activeBadge: string;
    };
    systems: {
      heading: string;
      subtitle: string;
      statusLabel: string;
    };
    stack: {
      heading: string;
      subtitle: string;
      allFilter: string;
      inspectorHint: string;
    };
    contact: {
      bottomPrompt: string;
      subtitle: string;
      copyEmail: string;
      copiedEmail: string;
    };
  };
  experiences: ExperienceItemExtended[];
  archFlows: ArchFlowItem[];
  skills: SkillCoin[];
  contactLinks: typeof CONTACT_LINKS;
}

const EXPERIENCES_EN: ExperienceItemExtended[] = [
  {
    ...EXPERIENCE_LEVELS[3],
    summary: 'Core loan rewrite (Python → Golang), ISO security compliance, and idempotent financial disbursement & settlement services.',
    tags: ['Golang', 'Microservices', 'Python → Go', 'ISO Compliance', 'Settlement'],
    latencySpan: '11ms · active',
    spanOffsetPct: 0,
    spanWidthPct: 48
  },
  {
    ...EXPERIENCE_LEVELS[2],
    summary: 'Crypto exchange re-architecture to Kafka event-driven pipelines, PHP → Golang migration, Google Spanner & Redis.',
    tags: ['Golang', 'Kafka', 'Google Spanner', 'Redis', 'PHP → Go'],
    latencySpan: '4ms · exchange',
    spanOffsetPct: 16,
    spanWidthPct: 42
  },
  {
    ...EXPERIENCE_LEVELS[1],
    summary: 'Ruby on Rails → Golang migration, enterprise RBAC system in Go, and high-availability banking mortgage features.',
    tags: ['Golang', 'RBAC', 'Rails → Go', 'Banking API'],
    latencySpan: '8ms · rbac',
    spanOffsetPct: 32,
    spanWidthPct: 36
  },
  {
    ...EXPERIENCE_LEVELS[0],
    summary: 'Digital investment products, microservice inter-service communication, CleverTap & SaaS core banking integrations.',
    tags: ['Microservices', 'Core Banking', 'CleverTap', 'Agile'],
    latencySpan: '14ms · invest',
    spanOffsetPct: 48,
    spanWidthPct: 32
  }
];

const EXPERIENCES_ID: ExperienceItemExtended[] = [
  {
    id: 'level-1-4',
    levelCode: 'Level 1-4',
    isFinalCastle: true,
    role: 'Software Engineer',
    company: 'PT GDC Multi Sarana',
    location: 'Jakarta',
    period: 'Okt 2025 – Sekarang',
    badgeColor: '#E52521',
    summary: 'Penulisan ulang sistem core loan (Python → Golang), kepatuhan keamanan ISO, dan layanan pencairan dana & settlement yang idempotent.',
    tags: ['Golang', 'Microservices', 'Python → Go', 'Standar ISO', 'Settlement'],
    latencySpan: '11ms · aktif',
    spanOffsetPct: 0,
    spanWidthPct: 48,
    highlights: [
      'Menyusun desain sistem tingkat tinggi secara rinci bersama tim produk dan engineering lintas fungsi untuk mempercepat peluncuran produk finansial baru',
      'Memimpin perancangan ulang menyeluruh dan penulisan ulang end-to-end sistem pinjaman inti (core loan), memigrasikan layanan legacy Python ke arsitektur microservices Golang berperforma tinggi dan skalabel',
      'Menyelesaikan technical debt kritis secara sistematis melalui refactoring codebase inti, meningkatkan maintainability, performa, dan efisiensi operasional sistem',
      'Memperkuat keamanan platform dan kepatuhan data dengan menerapkan kontrol ketat yang selaras dengan standar ISO serta praktik terbaik industri',
      'Bermitra dengan stakeholder lintas departemen untuk menyelaraskan spesifikasi teknis dengan kebutuhan produk yang dinamis demi siklus deployment yang mulus',
      'Merancang dan memelihara layanan transaksi keuangan mission-critical—termasuk pencairan dana (disbursement), pengecekan status transaksi, dan settlement—dengan akurasi data tinggi, idempotency, dan rekonsiliasi yang andal'
    ]
  },
  {
    id: 'level-1-3',
    levelCode: 'Level 1-3',
    role: 'Software Backend Engineer',
    company: 'PT Indodax Nasional Indonesia',
    location: 'Jakarta',
    period: 'Mei 2024 – Okt 2025',
    badgeColor: '#C84C0C',
    summary: 'Re-arsitektur bursa kripto ke event-driven Kafka, migrasi PHP → Golang, optimasi Google Spanner & Redis.',
    tags: ['Golang', 'Kafka', 'Google Spanner', 'Redis', 'PHP → Go'],
    latencySpan: '4ms · exchange',
    spanOffsetPct: 16,
    spanWidthPct: 42,
    highlights: [
      'Berkontribusi dalam merancang ulang sistem bursa kripto legacy menjadi arsitektur event-driven berbasis Kafka, meningkatkan throughput sistem dan pemrosesan real-time secara signifikan untuk fitur trading kritikal',
      'Memimpin migrasi layanan backend inti dari PHP ke Golang, memangkas latensi endpoint secara drastis sekaligus meningkatkan maintainability dan skalabilitas sistem',
      'Mengoptimalkan performa database pada endpoint bertrafik tinggi dengan mengimplementasikan Google Spanner untuk konsistensi data ketat dan Redis untuk caching berlatensi ultra-rendah',
      'Meningkatkan keandalan messaging Kafka dan pipeline stream processing demi menjamin pengiriman data mulus untuk operasional kritikal tanpa kehilangan data (zero data loss)',
      'Mengintegrasikan REST API eksternal dan Webhook secara aman untuk mengotomatisasi alur bisnis kompleks dan meningkatkan efisiensi operasional lintas platform'
    ]
  },
  {
    id: 'level-1-2',
    levelCode: 'Level 1-2',
    role: 'Software Engineer',
    company: 'PT Privy Identitas Digital (PrivyID)',
    location: 'Yogyakarta',
    period: 'Jan 2023 – Mei 2024',
    badgeColor: '#5C94FC',
    summary: 'Migrasi Ruby on Rails → Golang, sistem manajemen RBAC enterprise di Go, dan layanan KPR perbankan.',
    tags: ['Golang', 'RBAC', 'Rails → Go', 'API Perbankan'],
    latencySpan: '8ms · rbac',
    spanOffsetPct: 32,
    spanWidthPct: 36,
    highlights: [
      'Berkontribusi pada keberhasilan migrasi sistem legacy Ruby on Rails ke Golang, menghasilkan peningkatan signifikan pada performa aplikasi dan skalabilitas horizontal',
      'Mengembangkan fitur backend yang aman dan high-availability untuk layanan KPR (mortgage) klien, memastikan pengalaman tanda tangan digital yang mulus bagi institusi perbankan',
      'Merancang dan membangun sistem manajemen Role-Based Access Control (RBAC) menyeluruh di Go guna memperkuat keamanan platform enterprise dengan kontrol akses granular',
      'Membangun dan mengoptimalkan layanan manajemen aset otomatis untuk menyederhanakan pelacakan aset internal dan efisiensi operasional klien korporat'
    ]
  },
  {
    id: 'level-1-1',
    levelCode: 'Level 1-1',
    role: 'Junior Software Engineer',
    company: 'PT Lunaria Annua Teknologi (KoinWorks)',
    location: 'Jakarta',
    period: 'Jan 2022 – Jan 2023',
    badgeColor: '#00A800',
    summary: 'Produk investasi digital, komunikasi antar-layanan microservices, serta integrasi CleverTap & core banking SaaS.',
    tags: ['Microservices', 'Core Banking', 'CleverTap', 'Agile'],
    latencySpan: '14ms · invest',
    spanOffsetPct: 48,
    spanWidthPct: 32,
    highlights: [
      'Mempercepat pengembangan dan iterasi berbagai produk investasi digital dengan menjaga pengalaman pengguna tetap mulus serta stabilitas platform yang kuat',
      'Membangun keahlian langsung dalam arsitektur microservices, merancang protokol komunikasi antar-layanan yang ringan dan andal di sistem terdistribusi',
      'Mengintegrasikan platform pihak ketiga yang kompleks, termasuk automasi pemasaran CleverTap dan sistem cloud core banking SaaS untuk memperluas kapabilitas inti platform',
      'Memaksimalkan uptime produk dengan memantau metrik aplikasi secara proaktif, men-debug kendala produksi dengan cepat, dan menyelesaikan bug prioritas tinggi',
      'Berkolaborasi aktif dalam tim Agile lintas fungsi untuk merancang, mengestimasi, dan menghadirkan solusi perangkat lunak berkualitas tinggi dalam siklus sprint yang cepat'
    ]
  }
];

const ARCH_FLOWS_EN: ArchFlowItem[] = [
  {
    id: 'gdc',
    tabLabel: 'GDC Loan Core',
    title: 'Core Loan Rewrite & Settlement Engine',
    company: 'PT GDC Multi Sarana',
    nodes: [
      { step: '01', label: 'API Gateway', tech: 'ISO Controls' },
      { step: '02', label: 'Go Loan Core', tech: 'Python → Go' },
      { step: '03', label: 'Disbursement', tech: 'Idempotent' },
      { step: '04', label: 'Settlement', tech: 'Reconciliation' }
    ],
    metrics: 'End-to-end Python → Golang rewrite · ISO compliance · Zero duplicate payouts',
    latencyTag: '11ms p95'
  },
  {
    id: 'indodax',
    tabLabel: 'Indodax Kafka',
    title: 'Real-Time Exchange Event Pipeline',
    company: 'PT Indodax Nasional Indonesia',
    nodes: [
      { step: '01', label: 'Trading API', tech: 'PHP → Go' },
      { step: '02', label: 'Kafka Stream', tech: 'Event-Driven' },
      { step: '03', label: 'Redis Cache', tech: 'Ultra-Low Latency' },
      { step: '04', label: 'Cloud Spanner', tech: 'Strict Consistency' }
    ],
    metrics: 'High-throughput trading stream · Zero data loss · OpenTelemetry observability',
    latencyTag: '4ms p95'
  },
  {
    id: 'privy',
    tabLabel: 'PrivyID RBAC',
    title: 'Enterprise RBAC & Banking Mortgage Engine',
    company: 'PT Privy Identitas Digital',
    nodes: [
      { step: '01', label: 'Bank Portal', tech: 'Mortgage Flow' },
      { step: '02', label: 'Go RBAC Guard', tech: 'Granular Policy' },
      { step: '03', label: 'Sign Service', tech: 'Rails → Go' },
      { step: '04', label: 'Asset Tracker', tech: 'Automated' }
    ],
    metrics: 'Ruby on Rails → Golang migration · High-availability banking digital signatures',
    latencyTag: '8ms p95'
  }
];

const ARCH_FLOWS_ID: ArchFlowItem[] = [
  {
    id: 'gdc',
    tabLabel: 'GDC Loan Core',
    title: 'Penulisan Ulang Core Loan & Engine Settlement',
    company: 'PT GDC Multi Sarana',
    nodes: [
      { step: '01', label: 'API Gateway', tech: 'Kontrol ISO' },
      { step: '02', label: 'Go Loan Core', tech: 'Python → Go' },
      { step: '03', label: 'Disbursement', tech: 'Idempotent' },
      { step: '04', label: 'Settlement', tech: 'Rekonsiliasi' }
    ],
    metrics: 'Migrasi end-to-end Python → Golang · Kepatuhan ISO · Bebas transaksi ganda',
    latencyTag: '11ms p95'
  },
  {
    id: 'indodax',
    tabLabel: 'Indodax Kafka',
    title: 'Pipeline Event Bursa Real-Time',
    company: 'PT Indodax Nasional Indonesia',
    nodes: [
      { step: '01', label: 'Trading API', tech: 'PHP → Go' },
      { step: '02', label: 'Kafka Stream', tech: 'Event-Driven' },
      { step: '03', label: 'Redis Cache', tech: 'Latensi Rendah' },
      { step: '04', label: 'Cloud Spanner', tech: 'Konsistensi Ketat' }
    ],
    metrics: 'Streaming trading throughput tinggi · Zero data loss · Monitoring OpenTelemetry',
    latencyTag: '4ms p95'
  },
  {
    id: 'privy',
    tabLabel: 'PrivyID RBAC',
    title: 'Engine RBAC Enterprise & KPR Perbankan',
    company: 'PT Privy Identitas Digital',
    nodes: [
      { step: '01', label: 'Portal Bank', tech: 'Alur KPR' },
      { step: '02', label: 'Go RBAC Guard', tech: 'Akses Granular' },
      { step: '03', label: 'Layanan Sign', tech: 'Rails → Go' },
      { step: '04', label: 'Asset Tracker', tech: 'Otomatis' }
    ],
    metrics: 'Migrasi Ruby on Rails → Golang · Tanda tangan digital perbankan high-availability',
    latencyTag: '8ms p95'
  }
];

const SKILLS_ID: SkillCoin[] = [
  { id: 'golang', name: 'Golang', category: 'Bahasa', shortCode: 'GO', color: '#00ADD8', tooltip: 'Layanan backend concurrency tinggi & migrasi sistem legacy' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Basis Data', shortCode: 'PG', color: '#336791', tooltip: 'Pemodelan relasional, indexing & transaksi finansial presisi' },
  { id: 'kafka', name: 'Kafka', category: 'Streaming', shortCode: 'KF', color: '#E52521', tooltip: 'Messaging event-driven & pipeline throughput tinggi yang tangguh' },
  { id: 'gcp', name: 'GCP', category: 'Cloud', shortCode: 'GCP', color: '#4285F4', tooltip: 'Google Cloud Spanner, Compute Engine & operasional cloud-native' },
  { id: 'redis', name: 'Redis', category: 'Cache', shortCode: 'RD', color: '#DC382D', tooltip: 'Caching latensi ultra-rendah, distributed lock & rate limiting' },
  { id: 'docker', name: 'Docker', category: 'Kontainer', shortCode: 'DK', color: '#2496ED', tooltip: 'Multi-stage Go image & build yang konsisten di tiap environment' },
  { id: 'grpc', name: 'gRPC', category: 'RPC', shortCode: 'RPC', color: '#00A800', tooltip: 'Komunikasi antar-layanan berkecepatan tinggi dengan Protocol Buffers' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'Orkestrasi', shortCode: 'K8S', color: '#326CE5', tooltip: 'Orkestrasi workload berskala besar & rollout tanpa downtime' },
  { id: 'mysql', name: 'MySQL', category: 'Basis Data', shortCode: 'SQL', color: '#F29111', tooltip: 'Manajemen database produksi & penguatan keamanan query' },
  { id: 'linux', name: 'Linux', category: 'Infra', shortCode: 'LNX', color: '#C84C0C', tooltip: 'Operasional server, profiling & troubleshooting produksi' }
];

const DATA: Record<Language, PortfolioI18n> = {
  en: {
    lang: 'en',
    profile: {
      name: PROFILE.name,
      wordmark: 'arif.k',
      role: 'Backend Engineer · Golang & Distributed Systems',
      location: 'Jakarta, ID',
      bio: 'I design resilient backend architectures and write the Go services behind them — turning legacy Python, PHP, and Rails systems into clean, observable microservices built for scale.',
      email: 'Arifkurniawan98@outlook.com',
      blogUrl: PROFILE.blogUrl,
      footerText: '© 2026 Arif Kurniawan · Built lean & fast in Jakarta.'
    },
    nav: [
      { id: 'experience', label: 'experience', count: '04', href: '#experience' },
      { id: 'systems', label: 'systems', count: '03', href: '#systems' },
      { id: 'stack', label: 'stack', count: '10', href: '#stack' },
      { id: 'blog', label: 'blog', count: '↗', href: PROFILE.blogUrl, external: true },
      { id: 'contact', label: 'contact', count: '04', href: '#contact' }
    ],
    ui: {
      skipToContent: 'Skip to content',
      wireLabel: 'WIRE',
      payloadLabel: '~64kB',
      themeLight: 'Light',
      themeDark: 'Dark',
      hoverWordmarkHint: 'hover letters for a new OKLCH hue',
      ctaExperience: 'Explore experience',
      ctaContact: 'Say hello',
      tokensLabel: 'TOKENS',
      hueLabel: 'Hue',
      radiusLabel: 'Radius',
      stats: [
        { value: '5+', label: 'Years in Backend' },
        { value: '4', label: 'Fintech & Crypto Cos' },
        { value: '3', label: 'Legacy → Go Rewrites' },
        { value: '64kB', label: 'Zero-WebGL Bundle' }
      ],
      experience: {
        heading: 'experience',
        subtitle: 'Chronological career trace — hover or click any role to expand detailed tasks.',
        hint: 'hover or tap row to reveal tasks',
        expandAll: 'Expand all tasks',
        collapseAll: 'Collapse all',
        tasksUnit: 'tasks',
        hoverToReveal: 'hover / click',
        pinnedLabel: 'pinned',
        clickToPin: 'click to pin open',
        activeBadge: 'current'
      },
      systems: {
        heading: 'systems & migrations',
        subtitle: 'Interactive architecture flows (pure SVG + CSS, zero WebGL overhead).',
        statusLabel: 'PRODUCTION · VERIFIED'
      },
      stack: {
        heading: 'stack & tools',
        subtitle: 'Core technologies used across production distributed systems.',
        allFilter: 'All',
        inspectorHint: 'Click any item to inspect usage'
      },
      contact: {
        bottomPrompt: "that's the bottom. say hello?",
        subtitle: 'Available for backend engineering roles, architecture consulting, or technical collaborations.',
        copyEmail: 'Copy email',
        copiedEmail: 'Copied!'
      }
    },
    experiences: EXPERIENCES_EN,
    archFlows: ARCH_FLOWS_EN,
    skills: SKILLS,
    contactLinks: CONTACT_LINKS
  },
  id: {
    lang: 'id',
    profile: {
      name: PROFILE.name,
      wordmark: 'arif.k',
      role: 'Backend Engineer · Golang & Sistem Terdistribusi',
      location: 'Jakarta, ID',
      bio: 'Saya merancang arsitektur backend yang tangguh dan menulis layanan Go di baliknya — memigrasikan sistem legacy Python, PHP, dan Rails menjadi microservices yang bersih, cepat, dan mudah dipantau.',
      email: 'Arifkurniawan98@outlook.com',
      blogUrl: PROFILE.blogUrl,
      footerText: '© 2026 Arif Kurniawan · Dibuat ringan & cepat di Jakarta.'
    },
    nav: [
      { id: 'experience', label: 'pengalaman', count: '04', href: '#experience' },
      { id: 'systems', label: 'sistem', count: '03', href: '#systems' },
      { id: 'stack', label: 'keahlian', count: '10', href: '#stack' },
      { id: 'blog', label: 'blog', count: '↗', href: PROFILE.blogUrl, external: true },
      { id: 'contact', label: 'kontak', count: '04', href: '#contact' }
    ],
    ui: {
      skipToContent: 'Langsung ke konten',
      wireLabel: 'WIRE',
      payloadLabel: '~64kB',
      themeLight: 'Terang',
      themeDark: 'Gelap',
      hoverWordmarkHint: 'arahkan kursor ke huruf untuk ganti rona OKLCH',
      ctaExperience: 'Lihat pengalaman',
      ctaContact: 'Hubungi saya',
      tokensLabel: 'TOKEN',
      hueLabel: 'Rona',
      radiusLabel: 'Radius',
      stats: [
        { value: '5+', label: 'Tahun di Backend' },
        { value: '4', label: 'Perusahaan Fintech & Kripto' },
        { value: '3', label: 'Migrasi Legacy → Go' },
        { value: '64kB', label: 'Bundle Tanpa WebGL' }
      ],
      experience: {
        heading: 'pengalaman',
        subtitle: 'Jejak karier kronologis — arahkan kursor atau klik baris mana saja untuk melihat detail tugas.',
        hint: 'hover atau klik untuk buka detail tugas',
        expandAll: 'Buka semua tugas',
        collapseAll: 'Tutup semua',
        tasksUnit: 'tugas',
        hoverToReveal: 'hover / klik',
        pinnedLabel: 'terbuka',
        clickToPin: 'klik untuk kunci terbuka',
        activeBadge: 'saat ini'
      },
      systems: {
        heading: 'arsitektur & migrasi',
        subtitle: 'Alur sistem interaktif (SVG murni + CSS, tanpa beban WebGL).',
        statusLabel: 'PRODUKSI · TERVERIFIKASI'
      },
      stack: {
        heading: 'tech stack & tools',
        subtitle: 'Teknologi inti yang digunakan di sistem terdistribusi produksi.',
        allFilter: 'Semua',
        inspectorHint: 'Klik item untuk melihat detail penggunaan'
      },
      contact: {
        bottomPrompt: 'sudah sampai bawah. mau diskusi?',
        subtitle: 'Terbuka untuk posisi backend engineer, konsultasi arsitektur, atau kolaborasi teknis.',
        copyEmail: 'Salin email',
        copiedEmail: 'Tersalin!'
      }
    },
    experiences: EXPERIENCES_ID,
    archFlows: ARCH_FLOWS_ID,
    skills: SKILLS_ID,
    contactLinks: CONTACT_LINKS
  }
};

export function getPortfolioI18n(lang: Language): PortfolioI18n {
  return DATA[lang];
}

export function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('ak_portfolio_lang');
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}
