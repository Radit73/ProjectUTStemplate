import { useEffect, useRef, useState } from 'react'

const BUTTON_CATEGORIES = [
  {
    category: 'Button Border',
    description: 'Variasi garis dan transparansi untuk memberi aksen berbeda pada tombol.',
    variants: [
      { label: 'Garis Lurus', className: 'btn-sample btn-border-solid' },
      { label: 'Garis Patah-Patah', className: 'btn-sample btn-border-dashed' },
      { label: 'Garis Titik', className: 'btn-sample btn-border-dotted' },
      { label: 'Garis Transparan', className: 'btn-sample btn-border-glass' },
    ],
  },
  {
    category: 'Animasi',
    description: 'Animasi hover yang dapat digunakan untuk menarik perhatian pengguna.',
    variants: [
      { label: 'Slide Gradient', className: 'btn-sample btn-animate-slide' },
      { label: 'Pulse Glow', className: 'btn-sample btn-animate-pulse' },
      { label: 'Outline Fill', className: 'btn-sample btn-animate-outline' },
      { label: 'Ripple Soft', className: 'btn-sample btn-animate-ripple' },
    ],
  },
  {
    category: 'Bentuk',
    description: 'Pilih bentuk tombol sesuai konteks dan hierarki informasi.',
    variants: [
      { label: 'Persegi Panjang', className: 'btn-sample btn-shape-rectangle' },
      { label: 'Kotak', className: 'btn-sample btn-shape-square' },
      { label: 'Sudut Rounded', className: 'btn-sample btn-shape-rounded' },
      { label: 'Bulat Sempurna', className: 'btn-sample btn-shape-circle' },
    ],
  },
  {
    category: 'Gaya',
    description: 'Atur gaya dasar tombol untuk berbagai kebutuhan antar-muka.',
    variants: [
      { label: 'Elevated', className: 'btn-sample btn-elevated' },
      { label: 'Minimal', className: 'btn-sample btn-minimal' },
      { label: 'Ghost', className: 'btn-sample btn-ghost' },
      { label: 'Neumorphic', className: 'btn-sample btn-neumorphic' },
    ],
  },
  {
    category: 'Variasi',
    description: 'Kumpulan tambahan yang dapat dipakai sebagai aksen visual.',
    variants: [
      { label: 'Gradient Multi', className: 'btn-sample btn-gradient' },
      { label: 'Outline Neon', className: 'btn-sample btn-outline-neon' },
      { label: 'Iconic', className: 'btn-sample btn-iconic' },
      { label: 'Split Primary', className: 'btn-sample btn-split' },
    ],
  },
  {
    category: 'Checkbox',
    description: 'Variasi kontrol centang untuk status dan preferensi.',
    variants: [
      {
        label: 'Checkbox Glow',
        type: 'checkbox',
        className: 'checkbox-glow',
        code: 'control-checkbox checkbox-glow',
      },
      {
        label: 'Checkbox Outline',
        type: 'checkbox',
        className: 'checkbox-outline',
        code: 'control-checkbox checkbox-outline',
      },
      {
        label: 'Checkbox Pill',
        type: 'checkbox',
        className: 'checkbox-pill',
        code: 'control-checkbox checkbox-pill',
      },
    ],
  },
  {
    category: 'Dropdown',
    description: 'Pilihan menu yang menyesuaikan gaya dan mood interface.',
    variants: [
      {
        label: 'Dropdown Soft',
        type: 'dropdown',
        className: 'dropdown-soft',
        code: 'control-dropdown dropdown-soft',
      },
      {
        label: 'Dropdown Outline',
        type: 'dropdown',
        className: 'dropdown-outline',
        code: 'control-dropdown dropdown-outline',
      },
      {
        label: 'Dropdown Gradient',
        type: 'dropdown',
        className: 'dropdown-gradient',
        code: 'control-dropdown dropdown-gradient',
      },
    ],
  },
  {
    category: 'Toggle',
    description: 'Switch interaktif untuk mengganti mode dengan cepat.',
    variants: [
      {
        label: 'Toggle Aurora',
        type: 'toggle',
        className: 'toggle-aurora',
        code: 'control-toggle toggle-aurora',
      },
      {
        label: 'Toggle Minimal',
        type: 'toggle',
        className: 'toggle-minimal',
        code: 'control-toggle toggle-minimal',
      },
      {
        label: 'Toggle Sunrise',
        type: 'toggle',
        className: 'toggle-sunrise',
        code: 'control-toggle toggle-sunrise',
      },
    ],
  },
  {
    category: 'Collapse',
    description:
      'Preset panel ringkas untuk menyembunyikan detail catatan. Variasi border, animasi, dan ukuran untuk berbagai konteks.',
    variants: [
      {
        label: 'Border Solid',
        type: 'collapse',
        className: 'collapse-sample collapse-outline',
        heading: 'Ringkasan Sprint Catatan',
        meta: 'Sprint #12',
        body: 'Soroti prioritas catatan mingguan dan simpulkan progres yang telah dicapai tim Catatan.',
        points: ['Checklist prioritas tuntas 80%', 'Review harian terselesaikan'],
        defaultOpen: false,
        code: 'collapse-sample collapse-outline',
      },
      {
        label: 'Border Dashed',
        type: 'collapse',
        className: 'collapse-sample collapse-dashed',
        heading: 'Checklist Rilis Fitur',
        meta: 'Rilis 1.2.0',
        body: 'Daftar verifikasi sebelum rilis: QA, dokumentasi, dan komunikasi internal.',
        points: ['QA regression lengkap', 'Copywriting changelog siap'],
        defaultOpen: false,
        code: 'collapse-sample collapse-dashed',
      },
      {
        label: 'Tanpa Background',
        type: 'collapse',
        className: 'collapse-sample collapse-ghost',
        heading: 'Ide Fitur Cepat',
        body: 'Kurasi ide spontan dari tim tanpa mengganggu fokus visual halaman utama.',
        points: ['Integrasi reminder WhatsApp', 'Mode ringkas untuk mobile'],
        defaultOpen: false,
        code: 'collapse-sample collapse-ghost',
      },
      {
        label: 'Animasi Glow',
        type: 'collapse',
        className: 'collapse-sample collapse-glow',
        heading: 'Pengingat Tenggat Penting',
        meta: 'Due 24 Okt',
        body: 'Pastikan catatan overdue diprioritaskan kembali dan beri eskalasi bila diperlukan.',
        defaultOpen: false,
        code: 'collapse-sample collapse-glow',
      },
      {
        label: 'Ukuran Compact',
        type: 'collapse',
        className: 'collapse-sample collapse-compact',
        heading: 'Log Aktivitas Harian',
        body: 'Catatan singkat mengenai update harian dan insight dari tim Catatan.',
        points: ['Standup selesai 09.00', 'Bug kritikal terselesaikan'],
        defaultOpen: false,
        code: 'collapse-sample collapse-compact',
      },
      {
        label: 'Ukuran Luas',
        type: 'collapse',
        className: 'collapse-sample collapse-spacious',
        heading: 'Dokumentasi Fitur Besar',
        meta: 'Epic: Catatan Kolaboratif',
        body: 'Tampilkan ringkasan dokumentasi lebih panjang dengan ruang baca yang lapang dan nyaman.',
        points: ['Struktur folder siap', 'Wireframe final diunggah', 'Timeline implementasi disetujui'],
        defaultOpen: false,
        code: 'collapse-sample collapse-spacious',
      },
    ],
  },
  {
    category: 'FAB',
    description: 'Floating action button dan speed dial untuk aksi utama aplikasi Catatan.',
    variants: [
      {
        label: 'FAB + Speed Dial (Vertical)',
        type: 'fab',
        className: 'fab-preview fab-vertical',
        trigger: '+',
        items: [
          { icon: 'N', label: 'Catatan' },
          { icon: 'T', label: 'Tugas' },
          { icon: 'R', label: 'Reminder' },
        ],
        code: 'fab-preview fab-vertical',
      },
      {
        label: 'FAB + Speed Dial (Labeled)',
        type: 'fab',
        className: 'fab-preview fab-labeled',
        trigger: '+',
        items: [
          { icon: 'A', label: 'Agenda' },
          { icon: 'S', label: 'Sprint' },
          { icon: 'M', label: 'Mention' },
        ],
        showClose: true,
        code: 'fab-preview fab-labeled',
      },
      {
        label: 'FAB Flower Dial',
        type: 'fab',
        className: 'fab-preview fab-flower',
        trigger: '*',
        items: [
          { icon: '1', label: 'Prioritas' },
          { icon: '2', label: 'Checklist' },
          { icon: '3', label: 'Lampiran' },
          { icon: '4', label: 'Highlight' },
        ],
        layout: 'flower',
        code: 'fab-preview fab-flower',
      },
    ],
  },
  {
    category: 'Modal',
    description: 'Template dialog modal untuk kebutuhan konfirmasi atau detail catatan.',
    variants: [
      {
        label: 'Dialog Modal',
        type: 'modal',
        className: 'modal-preview modal-default',
        title: 'Tambahkan Catatan',
        body: 'Isi ringkas agenda dan tetapkan due date agar tim mendapat notifikasi.',
        code: 'modal-preview modal-default',
      },
      {
        label: 'Dialog + Corner Close',
        type: 'modal',
        className: 'modal-preview modal-corner-close',
        title: 'Detail Sprint',
        body: 'Review backlog, update status, dan atur prioritas langsung dari modal.',
        showCornerClose: true,
        code: 'modal-preview modal-corner-close',
      },
      {
        label: 'Modal Anchor Link',
        type: 'modal',
        className: 'modal-preview modal-anchor',
        title: 'Lihat Panduan',
        body: 'Modal ini dapat dibuka menggunakan link anchor pada section dokumentasi.',
        showAnchor: true,
        code: 'modal-preview modal-anchor',
      },
    ],
  },
  {
    category: 'Swap',
    description: 'Swap button untuk berpindah antar state konten atau ikon secara instan.',
    variants: [
      {
        label: 'Swap Slide',
        type: 'swap',
        className: 'swap-preview swap-slide',
        states: ['ON', 'OFF'],
        code: 'swap-preview swap-slide',
      },
      {
        label: 'Swap Flip',
        type: 'swap',
        className: 'swap-preview swap-flip',
        states: ['PLAN', 'DONE'],
        code: 'swap-preview swap-flip',
      },
      {
        label: 'Swap Iconic',
        type: 'swap',
        className: 'swap-preview swap-icon',
        states: ['<>', '</>'],
        code: 'swap-preview swap-icon',
      },
    ],
  },
]

export default function ButtonShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Koleksi Button</h2>
      <p className="component-description">
        Gunakan kelas berikut untuk membangun variasi button yang konsisten di seluruh halaman.
      </p>

      <div className="component-grid category-grid">
        {BUTTON_CATEGORIES.map((group) => (
          <div key={group.category} className="component-card category-card">
            <div>
              <span className="component-label">{group.category}</span>
              <p className="component-meta">{group.description}</p>
            </div>

            <div className="variant-grid">
            {group.variants.map((variant) => {
              const cardClass = `variant-card${variant.type === 'fab' ? ' variant-card-fab' : ''}`
              return (
                <div key={variant.label} className={cardClass}>
                  {renderVariant(variant)}
                  <code className="component-code">
                    {variant.code ??
                      (variant.className ? variant.className.replace('btn-sample ', '') : '')}
                  </code>
                </div>
              )
            })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function renderVariant(variant) {
  switch (variant.type) {
    case 'checkbox':
      return (
        <label className={`control-checkbox ${variant.className}`}>
          <input
            type="checkbox"
            className="control-checkbox-input"
            defaultChecked
            aria-label={variant.label}
          />
          <span className="checkbox-visual" aria-hidden />
          <span className="checkbox-text">{variant.label}</span>
        </label>
      )
    case 'dropdown':
      return <DropdownVariant variant={variant} />
    case 'toggle':
      return (
        <label className={`control-toggle ${variant.className}`}>
          <input
            type="checkbox"
            className="control-toggle-input"
            defaultChecked
            aria-label={variant.label}
          />
          <span className="toggle-track">
            <span className="toggle-thumb" />
          </span>
          <span className="toggle-label">{variant.label}</span>
        </label>
      )
    case 'fab':
      return <FabVariant variant={variant} />
    case 'modal':
      return <ModalVariant variant={variant} />
    case 'swap':
      return <SwapVariant variant={variant} />
    case 'collapse':
      return <CollapseVariant variant={variant} />
    default:
      return (
        <button type="button" className={variant.className}>
          {variant.label}
        </button>
      )
  }
}

function DropdownVariant({ variant }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const closeIfOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', closeIfOutside)
    return () => document.removeEventListener('mousedown', closeIfOutside)
  }, [])

  return (
    <div
      ref={containerRef}
      className={`control-dropdown ${variant.className} ${open ? 'open' : ''}`}
    >
      <button
        type="button"
        className="control-dropdown-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {variant.label}
        <span className="control-dropdown-icon">{open ? '\u25B4' : '\u25BE'}</span>
      </button>
      <div className="control-dropdown-menu" role="listbox">
        <span role="option">Pilihan A</span>
        <span role="option">Pilihan B</span>
        <span role="option">Pilihan C</span>
      </div>
    </div>
  )
}

function FabVariant({ variant }) {
  const { className, trigger, items = [], showClose, layout } = variant
  const showLabel = className.includes('fab-labeled')
  const [open, setOpen] = useState(false)

  return (
    <div className={`${className} ${open ? 'open' : ''}`}>
      <button
        type="button"
        className="fab-main"
        aria-label="Floating action button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {trigger ?? '+'}
      </button>
      <div className={`fab-dial ${layout === 'flower' ? 'fab-dial-flower' : ''}`}>
        {items.map((item) => (
          <button type="button" key={item.label} className="fab-action">
            <span className="fab-icon">{item.icon}</span>
            {showLabel && <span className="fab-label">{item.label}</span>}
          </button>
        ))}
      </div>
      {showClose && open && (
        <button
          type="button"
          className="fab-close"
          aria-label="Tutup dial"
          onClick={() => setOpen(false)}
        >
          x
        </button>
      )}
    </div>
  )
}

function ModalVariant({ variant }) {
  const { className, title, body, showCornerClose, showAnchor } = variant
  const [open, setOpen] = useState(false)

  return (
    <div className={className}>
      <button type="button" className="modal-trigger" onClick={() => setOpen(true)}>
        Open Modal
      </button>

      {open && (
        <div className="modal-portal">
          <div className="modal-overlay" onClick={() => setOpen(false)} aria-hidden />
          <div className="modal-window" role="dialog" aria-modal="true" aria-label={title}>
            {showCornerClose && (
              <button
                type="button"
                className="modal-close-corner"
                aria-label="Tutup modal"
                onClick={() => setOpen(false)}
              >
                x
              </button>
            )}
            <header className="modal-header">
              <h4>{title}</h4>
              {!showCornerClose && (
                <button type="button" className="modal-close" onClick={() => setOpen(false)}>
                  Tutup
                </button>
              )}
            </header>
            <p className="modal-body">{body}</p>
            <footer className="modal-footer">
              <button type="button" className="btn-sample btn-gradient">
                Simpan
              </button>
              <button type="button" className="btn-sample btn-minimal" onClick={() => setOpen(false)}>
                Batal
              </button>
            </footer>
          </div>
        </div>
      )}

      {showAnchor && (
        <a
          href="#modal-guide"
          className="modal-anchor-link"
          onClick={(event) => {
            event.preventDefault()
            setOpen(true)
          }}
        >
          Buka via anchor
        </a>
      )}
    </div>
  )
}

function SwapVariant({ variant }) {
  const { className, states = [] } = variant
  const [index, setIndex] = useState(0)

  const cycleState = () => {
    if (!states.length) return
    setIndex((prev) => (prev + 1) % states.length)
  }

  return (
    <div className={className}>
      <button type="button" className="swap-button" onClick={cycleState}>
        {states.map((state, idx) => (
          <span key={state} className="swap-state" data-active={idx === index}>
            {state}
          </span>
        ))}
      </button>
    </div>
  )
}

function CollapseVariant({ variant }) {
  const { className, heading, meta, body, points = [], defaultOpen = false } = variant
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={`${className} ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="collapse-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="collapse-caret" aria-hidden="true">
          {open ? '\u25BC' : '\u25B6'}
        </span>
        <span className="collapse-heading">{heading}</span>
        {meta ? <span className="collapse-meta">{meta}</span> : null}
      </button>
      <div className="collapse-content" aria-hidden={!open}>
        <div className="collapse-body">
          <p>{body}</p>
          {points.length > 0 && (
            <ul className="collapse-list">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
