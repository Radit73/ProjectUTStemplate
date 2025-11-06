import { useState } from 'react'

const HEADER_VARIANTS = [
  {
    label: 'Skyline Header',
    description: 'Transparan dengan gradien malam kota dan tombol aksi menonjol.',
    className: 'layout-sample header-sample header-skyline',
  },
  {
    label: 'Editorial Header',
    description: 'Header terang dengan garis tipis dan navigasi klasik.',
    className: 'layout-sample header-sample header-editorial',
  },
  {
    label: 'Tech Header',
    description: 'Header gelap sticky dengan pill navigation.',
    className: 'layout-sample header-sample header-tech',
  },
  {
    label: 'Glass Header',
    description: 'Header blur dengan panel melayang dan aksen neon.',
    className: 'layout-sample header-sample header-glass',
  },
  {
    label: 'Compact Header',
    description: 'Header ringkas dengan ikon pencarian dan switch mode.',
    className: 'layout-sample header-sample header-compact',
  },
]

const MAIN_VARIANTS = [
  {
    label: 'Split Highlights',
    description: 'Hero dua kolom menyoroti tugas prioritas dan progres harian.',
    className: 'layout-sample main-sample main-split',
  },
  {
    label: 'Feature Grid',
    description: 'Tiga kolom papan tugas dengan statistik ringkas.',
    className: 'layout-sample main-sample main-grid',
  },
  {
    label: 'Timeline Focus',
    description: 'Timeline progres kerja dengan catatan milestone.',
    className: 'layout-sample main-sample main-timeline',
  },
  {
    label: 'Mosaic Gallery',
    description: 'Grid kartu tugas asimetris untuk memisahkan tipe pekerjaan.',
    className: 'layout-sample main-sample main-mosaic',
  },
  {
    label: 'Spotlight Hero',
    description: 'Hero to-do dengan highlight target besar tim.',
    className: 'layout-sample main-sample main-spotlight',
  },
]

const HERO_VARIANTS = [
  {
    label: 'Centered Hero',
    description: 'Hero terfokus di tengah dengan call-to-action Catatan.',
    className: 'layout-sample hero-sample hero-centered',
  },
  {
    label: 'Hero with Figure',
    description: 'Hero menampilkan figure status tim Catatan di samping konten.',
    className: 'layout-sample hero-sample hero-figure',
  },
  {
    label: 'Hero Overlay',
    description: 'Hero dengan background overlay untuk kampanye Catatan.',
    className: 'layout-sample hero-sample hero-overlay',
  },
]

const FOOTER_VARIANTS = [
  {
    label: 'Minimal Footer',
    description: 'Footer ringkas dengan info status workspace.',
    className: 'layout-sample footer-sample footer-minimal',
  },
  {
    label: 'Layered Footer',
    description: 'Footer bertingkat dengan ajakan membuat workspace.',
    className: 'layout-sample footer-sample footer-layered',
  },
  {
    label: 'Grid Footer',
    description: 'Footer gelap dengan tautan produktivitas dan kanal komunitas.',
    className: 'layout-sample footer-sample footer-grid',
  },
  {
    label: 'Centered Footer',
    description: 'Footer pusat dengan form berlangganan update to-do.',
    className: 'layout-sample footer-sample footer-centered',
  },
  {
    label: 'Wave Footer',
    description: 'Footer bergelombang dengan informasi singkat tim.',
    className: 'layout-sample footer-sample footer-wave',
  },
]

const NAVBAR_VARIANTS = [
  {
    label: 'Floating Navbar',
    description: 'Navbar melayang dengan status tugas terakses cepat.',
    className: 'layout-sample navbar-sample navbar-floating',
  },
  {
    label: 'Segmented Navbar',
    description: 'Navbar segmented untuk filter board dan backlog.',
    className: 'layout-sample navbar-sample navbar-segmented',
  },
  {
    label: 'Minimal Navbar',
    description: 'Navbar minimal untuk fokus pada daftar tugas.',
    className: 'layout-sample navbar-sample navbar-minimal',
  },
  {
    label: 'Gradient Navbar',
    description: 'Navbar gradien dengan badge status realtime.',
    className: 'layout-sample navbar-sample navbar-gradient',
  },
]

const SIDEBAR_VARIANTS = [
  {
    label: 'Sidebar Classic',
    description: 'Sidebar tradisional dengan daftar to-do, filter, dan tombol aksi.',
    className: 'layout-sample sidebar-sample sidebar-classic',
  },
  {
    label: 'Sidebar Compact',
    description: 'Sidebar sempit dengan ikon, badge tugas, dan tooltip.',
    className: 'layout-sample sidebar-sample sidebar-compact',
  },
  {
    label: 'Sidebar Gradient',
    description: 'Sidebar penuh warna dengan highlight prioritas dan statistik.',
    className: 'layout-sample sidebar-sample sidebar-gradient',
  },
  {
    label: 'Sidebar Minimal',
    description: 'Sidebar minimalis menggunakan typography tegas dan outline.',
    className: 'layout-sample sidebar-sample sidebar-minimal',
  },
]

const CARD_VARIANTS = [
  {
    label: 'Catatan Singkat',
    description: 'Card ringkas dengan tag dan pratinjau konten catatan.',
    className: 'card-sample card-note-simple',
  },
  {
    label: 'Catatan Kolaborasi',
    description: 'Card dengan avatar tim, checklist mini, dan label status.',
    className: 'card-sample card-note-collab',
  },
  {
    label: 'Catatan Agenda',
    description: 'Card agenda dengan jadwal, indikator prioritas, dan lampiran.',
    className: 'card-sample card-note-agenda',
  },
  {
    label: 'Card Kanban',
    description: 'Card gaya kanban dengan progress ringkas untuk sprint.',
    className: 'card-sample card-note-kanban',
  },
]

const CARD_TEMPLATE_VARIANTS = [
  {
    label: 'Landscape Lancip',
    description: 'Kartu lanskap tajam dengan hero di kiri dan teks di kanan.',
    className: 'card-template-sample template-landscape template-sharp',
  },
  {
    label: 'Persegi Lancip',
    description: 'Kartu persegi tajam dengan hero di atas dan teks pusat.',
    className: 'card-template-sample template-square template-sharp',
  },
  {
    label: 'Landscape Rounded',
    description: 'Kartu lanskap rounded dengan konten bertumpuk rapi.',
    className: 'card-template-sample template-landscape template-rounded',
  },
  {
    label: 'Persegi Rounded',
    description: 'Kartu persegi rounded dengan hero kanan dan teks kiri.',
    className: 'card-template-sample template-square template-rounded',
  },
]

const AUTH_VARIANTS = [
  {
    label: 'Login Split',
    description: 'Halaman login dengan hero visual di sebelah kiri.',
    className: 'auth-sample auth-split',
  },
  {
    label: 'Register Highlight',
    description: 'Form register dengan highlight statistik di samping form.',
    className: 'auth-sample auth-register',
  },
  {
    label: 'Auth Minimal',
    description: 'Tampilan login sederhana fokus pada form.',
    className: 'auth-sample auth-minimal',
  },
  {
    label: 'Auth With Tabs',
    description: 'Form login/register dengan switch tab.',
    className: 'auth-sample auth-tabs',
  },
]

const AUTH_TABS_FORMS = [
  {
    key: 'login',
    title: 'Masuk',
    subtitle: 'Gunakan akun Catatan Anda',
    fields: [
      { key: 'login-email', variant: 'label-end', label: 'Email', type: 'email', placeholder: 'nama@catatan.com' },
      { key: 'login-password', variant: 'label-end', label: 'Password', type: 'password', placeholder: '********' },
    ],
    action: { label: 'Masuk', className: 'btn-sample btn-outline-neon' },
  },
  {
    key: 'register',
    title: 'Daftar',
    subtitle: 'Mulai ruang Catatan baru',
    ghost: true,
    fields: [
      { key: 'register-team', variant: 'label-floating', label: 'Nama tim', type: 'text', placeholder: ' ' },
      {
        key: 'register-focus',
        variant: 'label-select',
        label: 'Fokus utama',
        options: [
          { value: 'produk', label: 'Pengembangan Produk' },
          { value: 'desain', label: 'Desain & UI' },
          { value: 'operasional', label: 'Operasional' },
        ],
        defaultValue: 'produk',
      },
      { key: 'register-email', variant: 'label-end', label: 'Email', type: 'email', placeholder: 'tim@catatan.com' },
    ],
    range: {
      label: 'Jumlah anggota',
      min: 1,
      max: 20,
      defaultValue: 8,
      marks: [1, 5, 10, 15, 20],
    },
    action: { label: 'Daftar', className: 'btn-sample btn-border-dashed' },
  },
]

const ERROR_VARIANTS = [
  {
    label: 'Error 404 Not Found',
    description: 'Tampilan error 404 dengan visual angka besar dan aksi kembali.',
    className: 'layout-sample error-sample error-404',
  },
  {
    label: 'Error 500 Server',
    description: 'Layout error 500 dengan log singkat dan tombol support.',
    className: 'layout-sample error-sample error-500',
  },
  {
    label: 'Error 501 Unavailable',
    description: 'Halaman error 501 yang menawarkan roadmap dan navigasi alternatif.',
    className: 'layout-sample error-sample error-501',
  },
]

const MASK_VARIANTS = [
  {
    label: 'Mask Squircle',
    description: 'Mask squircle lembut untuk avatar atau thumbnail.',
    className: 'layout-sample mask-sample mask-squircle',
  },
  {
    label: 'Mask Heart',
    description: 'Mask berbentuk hati untuk menonjolkan highlight penting.',
    className: 'layout-sample mask-sample mask-heart',
  },
  {
    label: 'Mask Hexagon',
    description: 'Mask heksagon modern untuk kartu statistik.',
    className: 'layout-sample mask-sample mask-hexagon',
  },
  {
    label: 'Mask Decagon',
    description: 'Mask decagon memberi sentuhan futuristik.',
    className: 'layout-sample mask-sample mask-decagon',
  },
  {
    label: 'Mask Diamond',
    description: 'Mask berbentuk berlian untuk tampilan tajam dan fokus.',
    className: 'layout-sample mask-sample mask-diamond',
  },
  {
    label: 'Mask Square',
    description: 'Mask persegi klasik serbaguna untuk konten.',
    className: 'layout-sample mask-sample mask-square',
  },
  {
    label: 'Mask Circle',
    description: 'Mask lingkaran yang umum dipakai untuk avatar tim.',
    className: 'layout-sample mask-sample mask-circle',
  },
  {
    label: 'Mask Triangle Down',
    description: 'Mask segitiga menghadap bawah untuk indikator progres.',
    className: 'layout-sample mask-sample mask-triangle-down',
  },
]

const LAYOUT_SECTIONS = [
  { title: 'Header Presets', variants: HEADER_VARIANTS },
  { title: 'Navbar Presets', variants: NAVBAR_VARIANTS },
  { title: 'Sidebar Presets', variants: SIDEBAR_VARIANTS },
  { title: 'Main Section Presets', variants: MAIN_VARIANTS },
  { title: 'Hero Presets', variants: HERO_VARIANTS },
  { title: 'Card Presets', variants: CARD_VARIANTS },
  { title: 'Card Template Presets', variants: CARD_TEMPLATE_VARIANTS },
  { title: 'Auth Presets', variants: AUTH_VARIANTS },
  { title: 'Error Boundary Presets', variants: ERROR_VARIANTS },
  { title: 'Mask Presets', variants: MASK_VARIANTS },
  { title: 'Footer Presets', variants: FOOTER_VARIANTS },
]

export default function LayoutShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Layout Template Catatan</h2>
      <p className="component-description">
        Siapkan tampilan modular untuk aplikasi to-do Catatan dengan memilih kombinasi header, navbar, section, dan footer berikut.
      </p>

      {LAYOUT_SECTIONS.map((section) => (
        <div key={section.title} className="layout-section">
          <header className="layout-section-header">
            <h3>{section.title}</h3>
          </header>

          <div
            className={`layout-grid${section.title === 'Hero Presets' ? ' layout-grid-hero' : ''}`}
          >
            {section.variants.map((variant) => (
              <article key={variant.label} className="layout-card">
                <header className="layout-card-header">
                  <span className="component-label">{variant.label}</span>
                  <p className="component-meta">{variant.description}</p>
                </header>

                <div className={variant.className} role="presentation">
                  {renderLayoutContent(variant.className)}
                </div>

                <code className="component-code">{variant.className.replace('layout-sample ', '')}</code>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

function renderLayoutContent(className) {
  if (className.includes('header-sample')) {
    const isCompact = className.includes('header-compact')
    const isGlass = className.includes('header-glass')
    return (
      <>
        <div className="header-top">
          <div className="header-left">
            <div className="header-logo">Catatan</div>
            {isGlass && <span className="header-pill">Workspace</span>}
          </div>
          <div className="header-controls">
            {isCompact && (
              <>
                <button type="button" className="header-icon" aria-label="Cari">
                  <span className="icon-search" />
                </button>
                <label className="header-toggle" aria-label="Ubah tema">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-indicator" />
                </label>
              </>
            )}
            <button type="button" className="header-menu" aria-label="Buka navigasi">
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        <nav className={`header-nav ${isCompact ? 'hidden-mobile' : ''}`}>
          <span>Dashboard</span>
          <span>Prioritas</span>
          <span>Selesai</span>
          <span>Tim</span>
        </nav>
        <div className="header-tagline">
          <h3>Kelola to-do harian tanpa repot</h3>
          <p>
            Rencanakan pekerjaan, tandai progres, dan tindak lanjuti tugas penting bersama tim Catatan
            Workspace.
          </p>
          <div className="header-actions">
            <button type="button" className="btn-sample btn-gradient">
              {isGlass ? 'Masuk' : 'Tambah Tugas'}
            </button>
            <button type="button" className="btn-sample btn-minimal">
              Lihat Board
            </button>
          </div>
        </div>
      </>
    )
  }

  if (className.includes('main-sample')) {
    if (className.includes('main-grid')) {
      return (
        <div className="main-grid-wrapper">
          {[
            { title: 'Daftar Prioritas', info: '5 tugas penting', accent: 'prioritas' },
            { title: 'Agenda Mingguan', info: '12 jadwal tersusun', accent: 'agenda' },
            { title: 'Progress Sprint', info: '72% selesai', accent: 'progress' },
          ].map((card) => (
            <div key={card.title} className={`grid-card grid-card-${card.accent}`}>
              <h4>{card.title}</h4>
              <p>{card.info}</p>
              <a href="#">Atur sekarang</a>
            </div>
          ))}
        </div>
      )
    }

    if (className.includes('main-timeline')) {
      return (
        <div className="timeline-wrapper">
          <div className="timeline-bar" />
          {['Direncanakan', 'Sedang dikerjakan', 'Selesai'].map((label, index) => (
            <div key={label} className="timeline-item">
              <span className="timeline-bullet" />
              <div>
                <h4>{label}</h4>
                <p>Milestone #{index + 1} menampilkan rangkuman tugas dan tenggat terkait.</p>
              </div>
            </div>
          ))}
        </div>
      )
    }

    if (className.includes('main-mosaic')) {
      return (
        <div className="mosaic-wrapper">
          <div className="mosaic-card tall">
            <h4>Dashboard Tim</h4>
            <p>Lacak pekerjaan lintas tim dalam satu ruang.</p>
          </div>
          <div className="mosaic-card wide">
            <h4>Agenda</h4>
            <p>Susun agenda mingguan dengan dua klik.</p>
          </div>
          <div className="mosaic-card">
            <h4>Checklist</h4>
            <p>Checklist interaktif untuk kebutuhan harian.</p>
          </div>
          <div className="mosaic-card">
            <h4>Integrasi</h4>
            <p>Hubungkan dengan platform favorit Anda.</p>
          </div>
        </div>
      )
    }

    if (className.includes('main-spotlight')) {
      return (
        <div className="spotlight-wrapper">
          <div className="spotlight-hero">
            <h3>Pantau to-do tanpa ketinggalan</h3>
            <p>
              Pusatkan pekerjaan, kirim notifikasi otomatis, dan rapikan seluruh daftar tugas dalam satu ruang.
            </p>
            <div className="spotlight-actions">
              <button type="button" className="btn-sample btn-gradient">
                Lihat Board
              </button>
              <button type="button" className="btn-sample btn-border-solid">
                Bagikan
              </button>
            </div>
          </div>
          <div className="spotlight-image" />
        </div>
      )
    }

    return (
      <div className="main-split-wrapper">
        <div className="split-text">
          <h3>Rencana harian terorganisir</h3>
          <p>Pilih prioritas utama hari ini dan pantau status selesai dalam satu tampilan.</p>
          <div className="task-list">
            {[
              { label: 'Review backlog desain', status: 'Prioritas' },
              { label: 'Sync harian tim', status: 'Berjalan' },
              { label: 'Kirimi ringkasan ke klien', status: 'Menunggu' },
            ].map((task) => (
              <div key={task.label} className="task-item">
                <span className="task-checkbox" />
                <span className="task-label">{task.label}</span>
                <span className="task-pill">{task.status}</span>
              </div>
            ))}
          </div>
          <button type="button" className="btn-sample btn-outline-neon">
            Tambah Agenda
          </button>
        </div>
        <div className="split-visual">
          <div className="split-card" />
          <div className="split-card" />
        </div>
      </div>
    )
  }

  if (className.includes('hero-sample')) {
    if (className.includes('hero-centered')) {
      const highlights = [
        { label: 'Kickoff sprint Catatan', time: '09:30' },
        { label: 'Review backlog klien', time: '13:00' },
        { label: 'Publish update tim', time: '16:00' },
      ]

      return (
        <section className="hero-base hero-centered">
          <div className="hero-centered-inner">
            <div className="hero-centered-copy">
              <span className="hero-eyebrow">Catatan Harian</span>
              <h3>Selaraskan fokus tim dengan ringkasan yang rapi</h3>
              <p>
                Susun prioritas, checklist, dan highlight tim hanya dalam satu hero Catatan. Cocok untuk kickoff
                mingguan.
              </p>
              <div className="hero-actions">
                <button type="button" className="btn-sample btn-gradient">
                  Mulai Catatan
                </button>
                <button type="button" className="btn-sample btn-border-dashed">
                  Lihat Agenda
                </button>
              </div>
            </div>
            <div className="hero-centered-visual" aria-hidden="true">
              <div className="hero-centered-panel">
                <header>
                  <strong>Agenda Fokus</strong>
                  <span>Hari Ini</span>
                </header>
                <ul>
                  {highlights.map((item) => (
                    <li key={item.label}>
                      <span className="panel-label">{item.label}</span>
                      <span className="panel-time">{item.time}</span>
                    </li>
                  ))}
                </ul>
                <footer>
                  <span>3 catatan prioritas</span>
                  <span className="hero-panel-pill">Aktif</span>
                </footer>
              </div>
            </div>
          </div>
        </section>
      )
    }

    if (className.includes('hero-figure')) {
      return (
        <section className="hero-base hero-with-figure">
          <div className="hero-body">
            <div className="hero-copy">
              <span className="hero-eyebrow">Status Sprint</span>
              <h3>Monitoring progres Catatan tanpa membuka board</h3>
              <p>
                Tampilkan poin penting sprint, anggota aktif, dan target harian dalam hero yang langsung siap dipakai.
              </p>
              <div className="hero-actions">
                <button type="button" className="btn-sample btn-outline-neon">
                  Sinkronkan Tim
                </button>
                <button type="button" className="btn-sample btn-minimal">
                  Bagikan
                </button>
              </div>
            </div>
            <div className="hero-figure-card" aria-hidden="true">
              <header>
                <span>Progress Sprint 05</span>
                <strong>76%</strong>
              </header>
              <dl>
                <div>
                  <dt>Task selesai</dt>
                  <dd>18</dd>
                </div>
                <div>
                  <dt>Dalam review</dt>
                  <dd>6</dd>
                </div>
                <div>
                  <dt>Owner</dt>
                  <dd>Tim Catatan</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      )
    }

    if (className.includes('hero-overlay')) {
      return (
        <section className="hero-base hero-overlay-sample">
          <div className="hero-overlay-inner">
            <span className="hero-eyebrow">Campaign Catatan</span>
            <h3>Rayakan produktivitas dengan tema visual yang hidup</h3>
            <p>
              Gunakan hero overlay untuk meluncurkan fitur baru Catatan sekaligus menghadirkan suasana inspiratif.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-sample btn-gradient">
                Eksplor Fitur
              </button>
              <button type="button" className="btn-sample btn-border-solid">
                Pelajari
              </button>
            </div>
          </div>
        </section>
      )
    }
  }

  if (className.includes('footer-sample')) {
    if (className.includes('footer-layered')) {
      return (
        <>
          <div className="footer-top">
            <h4>Naikkan produktivitas tim</h4>
            <button type="button" className="btn-sample btn-gradient">
              Buat Workspace
            </button>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2025 Catatan Workspace</span>
            <div className="footer-links">
              <span>Privasi</span>
              <span>Syarat</span>
              <span>Support</span>
            </div>
          </div>
        </>
      )
    }

    if (className.includes('footer-grid')) {
      return (
        <div className="footer-grid-wrapper">
          <div>
            <h4>Catatan</h4>
            <p>Modul to-do modular untuk tim dan individu.</p>
          </div>
          <div>
            <h5>Produk</h5>
            <span>Integrasi</span>
            <span>Automation</span>
            <span>Template Board</span>
          </div>
          <div>
            <h5>Perusahaan</h5>
            <span>Tentang</span>
            <span>Karier</span>
            <span>Press</span>
          </div>
          <div className="footer-badges">
            <span>Twitter</span>
            <span>Dribbble</span>
            <span>GitHub</span>
          </div>
        </div>
      )
    }

    if (className.includes('footer-centered')) {
      return (
        <div className="footer-centered-wrapper">
          <h4>Ikuti roadmap Catatan</h4>
          <p>Dapatkan tips manajemen to-do dan update fitur terbaru langsung di inbox.</p>
          <div className="footer-centered-actions">
            <input type="email" placeholder="Email kerja Anda" />
            <button type="button">Gabung</button>
          </div>
          <div className="footer-links">
            <span>Privasi</span>
            <span>Syarat</span>
            <span>Support</span>
          </div>
        </div>
      )
    }

    if (className.includes('footer-wave')) {
      return (
        <div className="footer-wave-wrapper">
          <div className="wave-top" />
          <div className="wave-content">
            <div>
              <h4>Catatan Workspace</h4>
              <p>Platform to-do modular untuk merangkum ide, tugas, dan progress.</p>
            </div>
            <div className="footer-links">
              <span>Blog</span>
              <span>Press</span>
              <span>Karier</span>
            </div>
          </div>
          <span className="wave-copy">&copy; 2025 Catatan Workspace</span>
        </div>
      )
    }

    return (
      <div className="footer-minimal-wrapper">
        <span>&copy; 2025 Catatan Workspace</span>
        <div className="footer-links">
          <span>Privasi</span>
          <span>Syarat</span>
          <span>Support</span>
        </div>
      </div>
    )
  }

  if (className.includes('navbar-sample')) {
    const isSegmented = className.includes('navbar-segmented')
    const isMinimal = className.includes('navbar-minimal')
    return (
      <>
        <div className="navbar-logo">Catatan</div>

        <button type="button" className="navbar-toggle" aria-label="Buka menu">
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-links ${isMinimal ? 'hidden-mobile' : ''}`}>
          <span className="navbar-link active">Semua</span>
          <span className="navbar-link">Prioritas</span>
          <span className="navbar-link">Selesai</span>
          <span className="navbar-link">Tim</span>
        </nav>

        <div className="navbar-actions">
          {isSegmented && (
            <div className="navbar-pill">
              <span className="pill-item active">Hari Ini</span>
              <span className="pill-item">Minggu Ini</span>
              <span className="pill-item">Backlog</span>
            </div>
          )}
          {!isMinimal && (
            <button type="button" className="navbar-btn">
              Tambah Tugas
            </button>
          )}
          <div className="navbar-menu">
            <span />
            <span />
            <span />
          </div>
        </div>
      </>
    )
  }

  if (className.includes('sidebar-sample')) {
    if (className.includes('sidebar-classic')) {
      return (
        <aside className="sidebar-body">
          <div className="sidebar-header">
            <div className="sidebar-logo">Catatan</div>
            <button type="button" className="btn-sample btn-gradient">
              Tambah Tugas
            </button>
          </div>
          <nav className="sidebar-menu">
            {['Dashboard', 'Prioritas', 'Agenda', 'Tim'].map((item) => (
              <button key={item} type="button" className="sidebar-link active">
                {item}
              </button>
            ))}
          </nav>
          <div className="sidebar-footer">
            <span>Progress hari ini</span>
            <div className="capacity-bar">
              <div style={{ width: '68%' }} />
            </div>
            <span className="capacity-label">68% selesai</span>
          </div>
        </aside>
      )
    }

    if (className.includes('sidebar-compact')) {
      return (
        <aside className="sidebar-body compact">
          <div className="sidebar-icon-logo">C</div>
          <nav className="sidebar-icon-menu">
            {[
              { label: 'Timeline', status: '5' },
              { label: 'To-do', status: '12' },
              { label: 'Inbox', status: '3' },
              { label: 'Setting' },
            ].map((item) => (
              <button key={item.label} type="button" className="sidebar-icon-btn">
                <span className="icon-dot" />
                <span>{item.label}</span>
                {item.status && <span className="icon-badge">{item.status}</span>}
              </button>
            ))}
          </nav>
          <div className="sidebar-tip">
            <p>Tips: gunakan tooltip untuk jelaskan ikon.</p>
          </div>
        </aside>
      )
    }

    if (className.includes('sidebar-gradient')) {
      return (
        <aside className="sidebar-body gradient">
          <div className="sidebar-stats">
            <span>Prioritas tinggi</span>
            <strong>7 tugas</strong>
          </div>
          <nav className="sidebar-menu gradient-menu">
            {['Sprint', 'Board', 'To-do', 'Calendar'].map((item) => (
              <button key={item} type="button" className="sidebar-link">
                {item}
              </button>
            ))}
          </nav>
          <div className="sidebar-reminder">
            <h4>Reminder</h4>
            <p>Kick-off sprint Catatan Workspace - 09.00 WIB</p>
            <button type="button" className="btn-sample btn-border-solid">
              Tinjau
            </button>
          </div>
        </aside>
      )
    }

    if (className.includes('sidebar-minimal')) {
      const minimalItems = [
        { label: 'Semua', count: 18 },
        { label: 'Prioritas', count: 7 },
        { label: 'Tim Marketing', count: 5 },
        { label: 'Archive', count: 12 },
      ]

      return (
        <aside className="sidebar-body minimal">
          <div className="sidebar-logo">Catatan</div>
          <nav className="sidebar-list">
            {minimalItems.map((item) => (
              <div key={item.label} className="sidebar-list-item">
                <span>{item.label}</span>
                <span className="list-count">{item.count}</span>
              </div>
            ))}
          </nav>
          <div className="sidebar-footer-minimal">
            <button type="button" className="btn-sample btn-minimal">
              + Buat Folder
            </button>
          </div>
        </aside>
      )
    }
  }

  if (className.includes('error-sample')) {
    if (className.includes('error-404')) {
      return (
        <div className="error-simple">
          <span className="error-code">404</span>
          <h3>Halaman tidak ditemukan</h3>
          <p>Catatan yang Anda cari sudah dipindah atau dihapus. Kembali ke dashboard untuk melanjutkan fokus.</p>
          <div className="error-actions">
            <button type="button" className="btn-sample btn-gradient">
              Ke dashboard
            </button>
            <button type="button" className="btn-sample btn-border-dashed">
              Cari catatan
            </button>
          </div>
        </div>
      )
    }

    if (className.includes('error-500')) {
      const notes = ['Coba muat ulang halaman', 'Periksa status koneksi', 'Hubungi tim support bila perlu']
      return (
        <div className="error-simple">
          <span className="error-code">500</span>
          <h3>Sedang ada gangguan server</h3>
          <p>Sistem Catatan mengalami kendala teknis. Tim kami telah diberi tahu dan sedang menanganinya.</p>
          <ul className="error-list">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <div className="error-actions">
            <button type="button" className="btn-sample btn-outline-neon">
              Coba lagi
            </button>
            <button type="button" className="btn-sample btn-minimal">
              Hubungi support
            </button>
          </div>
        </div>
      )
    }

    if (className.includes('error-501')) {
      return (
        <div className="error-simple">
          <span className="error-code">501</span>
          <h3>Fitur belum tersedia</h3>
          <p>Kami sedang menyiapkan pengalaman terbaik untuk bagian ini. Silakan kembali ke halaman sebelumnya.</p>
          <div className="error-actions">
            <button type="button" className="btn-sample btn-border-solid">
              Kembali
            </button>
            <button type="button" className="btn-sample btn-gradient">
              Lihat roadmap
            </button>
          </div>
        </div>
      )
    }
  }

  if (className.includes('card-template-sample')) {
    const templateConfig = (() => {
      if (className.includes('template-landscape') && className.includes('template-sharp')) {
        return {
          layoutClass: 'is-landscape',
          shapeClass: 'is-sharp',
          wrapperClass: 'layout-hero-left',
          structure: [
            { className: 'template-slot slot-hero hero-slot', label: 'Hero Visual' },
            { className: 'template-slot slot-title align-right title-slot', label: 'Title Text' },
            { className: 'template-slot slot-body align-right body-slot', label: 'Paragraf Text' },
            { className: 'template-slot slot-footer align-right action-slot', label: 'CTA' },
          ],
        }
      }

      if (className.includes('template-square') && className.includes('template-sharp')) {
        return {
          layoutClass: 'is-square',
          shapeClass: 'is-sharp',
          wrapperClass: 'layout-stack-center',
          structure: [
            { className: 'template-slot slot-title align-center title-slot', label: 'Title Text' },
            { className: 'template-slot slot-body align-center body-slot', label: 'Paragraf Text' },
            { className: 'template-slot slot-hero hero-slot', label: 'Hero / Media' },
          ],
        }
      }

      if (className.includes('template-landscape') && className.includes('template-rounded')) {
        return {
          layoutClass: 'is-landscape',
          shapeClass: 'is-rounded',
          wrapperClass: 'layout-title-spread',
          structure: [
            { className: 'template-slot slot-title align-left title-slot', label: 'Title Text' },
            { className: 'template-slot slot-hero hero-slot align-right', label: 'Hero Visual' },
            { className: 'template-slot slot-body span-two align-left body-slot', label: 'Paragraf & Konten' },
            { className: 'template-slot slot-footer align-left action-slot', label: 'CTA' },
          ],
        }
      }

      return {
        layoutClass: 'is-square',
        shapeClass: 'is-rounded',
        wrapperClass: 'layout-hero-right',
        structure: [
          { className: 'template-slot slot-title align-left title-slot', label: 'Title Text' },
          { className: 'template-slot slot-body align-left body-slot', label: 'Paragraf Text' },
          { className: 'template-slot slot-hero hero-slot align-right', label: 'Hero Visual' },
          { className: 'template-slot slot-footer align-left action-slot', label: 'CTA' },
        ],
      }
    })()

    return (
      <div
        className={`card-template-body ${templateConfig.layoutClass} ${templateConfig.shapeClass} ${templateConfig.wrapperClass}`}
      >
        {templateConfig.structure.map((slot) => (
          <div key={slot.className} className={slot.className}>
            <span>{slot.label}</span>
          </div>
        ))}
      </div>
    )
  }

  if (className.includes('auth-sample')) {
    if (className.includes('auth-split')) {
      return (
        <div className="auth-wrapper auth-split-layout">
          <aside className="auth-hero">
            <h3>Catatan Workspace</h3>
            <p>
              Susun prioritas, ajak tim berkolaborasi, dan sinkronkan catatan penting hanya dalam satu ruang terpusat.
            </p>
            <ul>
              <li>Checklist otomatis dan pengingat</li>
              <li>Kolaborasi realtime</li>
              <li>Integrasi kalender dan Slack</li>
            </ul>
          </aside>
          <form className="auth-form" aria-label="Form Login">
            <h4>Masuk</h4>
            <label className="label-sample label-end auth-field">
              <input type="email" placeholder="nama@catatan.com" />
              <span>Email</span>
            </label>
            <label className="label-sample label-end auth-field">
              <input type="password" placeholder="********" />
              <span>Password</span>
            </label>
            <div className="auth-actions">
              <label className="auth-checkbox">
                <input type="checkbox" defaultChecked />
                <span>Ingat saya</span>
              </label>
              <a href="#">Lupa password?</a>
            </div>
            <button type="submit" className="btn-sample btn-gradient">
              Masuk workspace
            </button>
            <p className="auth-switch">
              Belum punya akun? <a href="#">Daftar sekarang</a>
            </p>
          </form>
        </div>
      )
    }

    if (className.includes('auth-register')) {
      return (
        <div className="auth-wrapper auth-register-layout">
          <form className="auth-form" aria-label="Form Register">
            <h4>Buat Akun</h4>
            <fieldset className="fieldset-sample fieldset-soft auth-fieldset">
              <legend>Informasi akun</legend>
              <label className="label-sample label-floating auth-field">
                <input type="text" placeholder=" " />
                <span>Nama lengkap</span>
              </label>
              <label className="label-sample label-floating auth-field">
                <input type="email" placeholder=" " />
                <span>Email</span>
              </label>
              <label className="label-sample label-end auth-field">
                <input type="password" placeholder="********" />
                <span>Password</span>
              </label>
              <label className="label-sample label-select-control auth-field">
                <span>Fokus tim</span>
                <select defaultValue="produk">
                  <option value="produk">Pengembangan Produk</option>
                  <option value="desain">Desain &amp; UI</option>
                  <option value="support">Support &amp; Operasional</option>
                </select>
              </label>
            </fieldset>
            <div className="range-sample range-measure auth-range">
              <div className="measure-head">
                <span>Ukuran tim (orang)</span>
                <span className="measure-output">6 anggota</span>
              </div>
              <input type="range" min="1" max="20" step="1" defaultValue="6" className="measure-range" />
              <div className="measure-scale">
                <span>1</span>
                <span>5</span>
                <span>10</span>
                <span>15</span>
                <span>20</span>
              </div>
            </div>
            <button type="submit" className="btn-sample btn-border-solid">
              Daftar
            </button>
            <p className="auth-switch">
              Sudah bergabung? <a href="#">Masuk</a>
            </p>
          </form>
          <aside className="auth-highlight">
            <span className="auth-pill">Statistik tim</span>
            <h3>Kelola lebih dari 250 catatan proyek setiap bulan</h3>
            <div className="auth-cards">
              <div className="auth-card">
                <strong>96%</strong>
                <span>Checklist selesai tepat waktu</span>
              </div>
              <div className="auth-card">
                <strong>+12</strong>
                <span>Kolaborator baru tiap sprint</span>
              </div>
            </div>
          </aside>
        </div>
      )
    }

    if (className.includes('auth-minimal')) {
      return (
        <div className="auth-wrapper auth-minimal-layout">
          <form className="auth-form compact" aria-label="Form Login Minimal">
            <h4>Selamat datang kembali</h4>
            <p>Masuk untuk melihat daftar to-do terbaru dan update tim.</p>
            <label className="input-sample input-text-basic auth-field">
              Email
              <input type="email" placeholder="nama@catatan.com" />
            </label>
            <label className="input-sample input-text-basic auth-field">
              Password
              <input type="password" placeholder="********" />
            </label>
            <button type="submit" className="btn-sample btn-minimal">
              Masuk
            </button>
          </form>
        </div>
      )
    }

    if (className.includes('auth-tabs')) {
      return <AuthTabsPreview forms={AUTH_TABS_FORMS} />
    }
  }

  if (className.includes('mask-sample')) {
    const shapeClass =
      className
        .split(' ')
        .find((token) => token.startsWith('mask-') && token !== 'mask-sample') ?? 'mask-squircle'

    return (
      <div className="mask-preview">
        <div className={`mask-shape ${shapeClass}`} aria-hidden="true">
          <span>Catatan</span>
        </div>
        <p className="mask-caption">Gunakan bentuk mask ini untuk avatar, kartu, atau highlight konten.</p>
      </div>
    )
  }

  if (className.includes('card-sample')) {
    if (className.includes('card-note-simple')) {
      return (
        <article className="card-body">
          <header className="card-header">
            <span className="card-tag tag-priority">Prioritas</span>
            <span className="card-date">12 Feb 2025</span>
          </header>
          <h4>Kick-off Sprint Catatan</h4>
          <p>
            Rangkuman agenda sprint, susunan tugas utama, dan checklist validasi sebelum peluncuran modul baru.
          </p>
          <footer className="card-footer">
            <span>Ditandai oleh Nadia</span>
            <span className="card-meta">5 komentar</span>
          </footer>
        </article>
      )
    }

    if (className.includes('card-note-collab')) {
      const team = [
        { name: 'Rafi', role: 'Desainer' },
        { name: 'Dina', role: 'Engineer' },
        { name: 'Yoga', role: 'QA' },
      ]
      const checklist = ['Prototype UI', 'Review akses', 'Tes regresi']

      return (
        <article className="card-body collab">
          <header className="card-header">
            <span className="card-tag tag-collab">Kolaborasi</span>
          </header>
          <h4>Board Kolaborasi Onboarding</h4>
          <div className="card-avatars">
            {team.map((member) => (
              <div key={member.name} className="card-avatar" title={member.role}>
                {member.name.charAt(0)}
              </div>
            ))}
          </div>
          <ul className="card-checklist">
            {checklist.map((item) => (
              <li key={item}>
                <span className="check-bullet" />
                {item}
              </li>
            ))}
          </ul>
          <footer className="card-footer">
            <span>3/5 tugas selesai</span>
            <span className="card-meta">Update 2 jam lalu</span>
          </footer>
        </article>
      )
    }

    if (className.includes('card-note-agenda')) {
      const agenda = [
        { time: '09:00', title: 'Standup tim Catatan' },
        { time: '13:00', title: 'Review backlog klien' },
        { time: '16:00', title: 'Sync QA & Dev' },
      ]

      return (
        <article className="card-body agenda">
          <header className="card-header">
            <div>
              <span className="card-day">Rabu</span>
              <span className="card-date">19 Februari</span>
            </div>
            <span className="card-tag tag-agenda">Agenda</span>
          </header>
          <div className="agenda-list">
            {agenda.map((item) => (
              <div key={item.time} className="agenda-item">
                <span className="agenda-time">{item.time}</span>
                <span className="agenda-text">{item.title}</span>
              </div>
            ))}
          </div>
          <footer className="card-footer">
            <span>3 acara terjadwal</span>
            <button type="button" className="btn-sample btn-border-solid">
              Lihat lengkap
            </button>
          </footer>
        </article>
      )
    }

    if (className.includes('card-note-kanban')) {
      const items = [
        { title: 'Integrasi Slack', owner: 'Rafi', progress: 'Berjalan' },
        { title: 'Checklist QA', owner: 'Dina', progress: 'Menunggu' },
        { title: 'Update dokumen', owner: 'Sari', progress: 'Selesai' },
      ]

      return (
        <article className="card-body kanban">
          <header className="card-header">
            <span className="card-tag tag-kanban">Sprint 12</span>
            <span className="card-meta">Board Catatan</span>
          </header>
          <ul className="kanban-list">
            {items.map((item) => (
              <li key={item.title}>
                <div>
                  <strong>{item.title}</strong>
                  <span className="kanban-owner">{item.owner}</span>
                </div>
                <span className={`kanban-status status-${item.progress.toLowerCase()}`}>
                  {item.progress}
                </span>
              </li>
            ))}
          </ul>
          <footer className="card-footer">
            <span>Deadline 21 Feb</span>
            <button type="button" className="btn-sample btn-minimal">
              Lihat board
            </button>
          </footer>
        </article>
      )
    }
  }

  return null
}

function AuthTabsPreview({ forms }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const renderField = (field, index) => {
    if (field.variant === 'label-select') {
      return (
        <label key={field.key ?? `${field.label}-${index}`} className="label-sample label-select-control auth-field">
          <span>{field.label}</span>
          <select defaultValue={field.defaultValue}>
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      )
    }

    if (field.variant === 'label-floating') {
      return (
        <label key={field.key ?? `${field.label}-${index}`} className="label-sample label-floating auth-field">
          <input type={field.type} placeholder={field.placeholder ?? ' '} />
          <span>{field.label}</span>
        </label>
      )
    }

    return (
      <label key={field.key ?? `${field.label}-${index}`} className="label-sample label-end auth-field">
        <input type={field.type} placeholder={field.placeholder} />
        <span>{field.label}</span>
      </label>
    )
  }

  const renderRange = (range) => (
    <div key="range" className="range-sample range-steps auth-range">
      <label>
        {range.label}
        <input type="range" min={range.min} max={range.max} step="1" defaultValue={range.defaultValue} />
      </label>
      <div className="range-step-labels">
        {range.marks.map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </div>
    </div>
  )

  return (
    <div className="auth-wrapper auth-tabs-layout">
      <div className="auth-tab-header" role="tablist">
        {forms.map((form, index) => (
          <button
            key={form.key ?? form.title}
            type="button"
            className={`auth-tab${index === activeIndex ? ' active' : ''}`}
            onClick={() => setActiveIndex(index)}
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`auth-tab-panel-${index}`}
            id={`auth-tab-${index}`}
          >
            {form.title}
          </button>
        ))}
      </div>
      <div className="auth-tab-body auth-tab-preview-body">
        {forms.map((form, index) => {
          const isActive = index === activeIndex
          const panelClass = ['auth-tab-form']
          if (form.ghost) panelClass.push('ghost')
          if (isActive) panelClass.push('is-active')

          return (
            <div
              key={form.key ?? form.title}
              className={panelClass.join(' ')}
              id={`auth-tab-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`auth-tab-${index}`}
              hidden={!isActive}
            >
              <h4>{form.title}</h4>
              <p>{form.subtitle}</p>
              {form.fields.map((field, fieldIndex) => renderField(field, fieldIndex))}
              {form.range && renderRange(form.range)}
              <button type="submit" className={form.action.className}>
                {form.action.label}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
