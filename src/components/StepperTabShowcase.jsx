import { useState } from 'react'

const STEPPER_VARIANTS = [
  {
    label: 'Horizontal Stepper',
    description: 'Stepper mendatar dengan status lengkap untuk proses Catatan.',
    className: 'stepper-sample stepper-horizontal',
  },
  {
    label: 'Vertical Stepper',
    description: 'Stepper vertikal untuk alur detail onboarding Catatan.',
    className: 'stepper-sample stepper-vertical',
  },
  {
    label: 'Scrollable Stepper',
    description: 'Stepper mendatar dalam wrapper gulir untuk banyak tahapan.',
    className: 'stepper-sample stepper-scrollable',
  },
]

const TAB_VARIANTS = [
  {
    label: 'Tabs Border',
    description: 'Tabs dengan border tegas dan konten preview.',
    className: 'tabs-sample tabs-border',
  },
  {
    label: 'Tabs Lift',
    description: 'Tabs dengan efek mengangkat saat aktif.',
    className: 'tabs-sample tabs-lift',
  },
  {
    label: 'Radio Tabs Border',
    description: 'Tabs radio bergaris dengan konten terhubung.',
    className: 'tabs-sample tabs-border-radio',
  },
  {
    label: 'Radio Tabs Lift',
    description: 'Tabs radio dengan efek lift dan area konten.',
    className: 'tabs-sample tabs-lift-radio',
  },
]

const BREADCRUMB_VARIANTS = [
  {
    label: 'Breadcrumb Linear',
    description: 'Breadcrumb sederhana dengan pemisah garis miring.',
    className: 'breadcrumb-sample breadcrumb-linear',
  },
  {
    label: 'Breadcrumb Chevron',
    description: 'Breadcrumb dengan separator chevron untuk hierarki jelas.',
    className: 'breadcrumb-sample breadcrumb-chevron',
  },
  {
    label: 'Breadcrumb Pill',
    description: 'Breadcrumb bergaya pill cocok untuk UI modern.',
    className: 'breadcrumb-sample breadcrumb-pill',
  },
  {
    label: 'Breadcrumb Dot Trail',
    description: 'Breadcrumb dengan konektor titik minimalis.',
    className: 'breadcrumb-sample breadcrumb-dot',
  },
]

export default function StepperTabShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Stepper &amp; Tabs Presets</h2>
      <p className="component-description">
        Pilih preset stepper untuk alur Catatan bertahap serta tabs untuk navigasi konten yang rapi dan konsisten.
      </p>

      <div className="stepper-grid">
        <h3 className="subheading">Stepper Preset</h3>
        <div className="stepper-card-grid">
          {STEPPER_VARIANTS.map((variant) => (
            <article key={variant.label} className="stepper-card">
              <header className="layout-card-header">
                <span className="component-label">{variant.label}</span>
                <p className="component-meta">{variant.description}</p>
              </header>
              <div className={variant.className}>{renderStepper(variant.className)}</div>
              <code className="component-code">{variant.className}</code>
            </article>
          ))}
        </div>

        <h3 className="subheading">Tabs Preset</h3>
        <div className="stepper-card-grid">
          {TAB_VARIANTS.map((variant) => (
            <article key={variant.label} className="stepper-card">
              <header className="layout-card-header">
                <span className="component-label">{variant.label}</span>
                <p className="component-meta">{variant.description}</p>
              </header>
              <TabsPreview className={variant.className} />
              <code className="component-code">{variant.className}</code>
            </article>
          ))}
        </div>

        <h3 className="subheading">Breadcrumb Preset</h3>
        <div className="stepper-card-grid">
          {BREADCRUMB_VARIANTS.map((variant) => (
            <article key={variant.label} className="stepper-card">
              <header className="layout-card-header">
                <span className="component-label">{variant.label}</span>
                <p className="component-meta">{variant.description}</p>
              </header>
              <div className={variant.className}>{renderBreadcrumb(variant.className)}</div>
              <code className="component-code">{variant.className}</code>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function renderStepper(className) {
  const steps = [
    { label: 'Draft', desc: 'Susun catatan utama' },
    { label: 'Review', desc: 'Kumpulkan feedback tim' },
    { label: 'Publish', desc: 'Bagikan ke workspace' },
    { label: 'Archive', desc: 'Simpan arsip' },
  ]

  if (className.includes('stepper-vertical')) {
    return (
      <ol className="stepper-list vertical">
        {steps.map((step, index) => (
          <li key={step.label} className={index === 3 ? 'muted' : index > 1 ? 'active' : 'completed'}>
            <div className="stepper-bullet" aria-hidden="true">
              <span>{index + 1}</span>
            </div>
            <div className="stepper-content">
              <strong>{step.label}</strong>
              <span>{step.desc}</span>
            </div>
          </li>
        ))}
      </ol>
    )
  }

  if (className.includes('stepper-scrollable')) {
    const longSteps = [
      'Brief',
      'Draft',
      'Review',
      'Sync',
      'Publish',
      'Feedback',
      'Archive',
      'Report',
    ]
    return (
      <div className="stepper-scroll">
        {longSteps.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`stepper-chip${index === 2 ? ' is-active' : index < 2 ? ' is-done' : ''}`}
          >
            <span className="chip-index">{index + 1}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <ol className="stepper-list horizontal">
      {steps.map((step, index) => (
        <li key={step.label} className={index === 3 ? 'muted' : index > 1 ? 'active' : 'completed'}>
          <div className="stepper-bullet" aria-hidden="true">
            <span>{index + 1}</span>
          </div>
          <div className="stepper-content">
            <strong>{step.label}</strong>
            <span>{step.desc}</span>
          </div>
        </li>
      ))}
    </ol>
  )
}

function TabsPreview({ className }) {
  const initialIndex = 0
  const [activeIndex, setActiveIndex] = useState(initialIndex)

  const tabs = [
    { label: 'Catatan', content: 'Susun agenda, checklist, dan catatan penting dalam satu ruang.' },
    { label: 'Progress', content: 'Pantau perkembangan tugas tim Catatan secara realtime.' },
    { label: 'Integrasi', content: 'Hubungkan workspace dengan Slack, Drive, atau calendar.' },
  ]

  const isRadio = className.includes('radio')

  return (
    <div className={className}>
      <div className="tabs-header">
        {tabs.map((tab, index) => {
          const active = index === activeIndex
          const type = isRadio ? 'button' : 'button'
          return (
            <button
              key={tab.label}
              type={type}
              className={`tab-trigger${active ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div className="tabs-panel">
        <p>{tabs[activeIndex].content}</p>
      </div>
    </div>
  )
}

function renderBreadcrumb(className) {
  const trail = ['Workspace', 'Komponen', 'Navigasi', 'Breadcrumbs']
  const variantClass =
    className
      .split(' ')
      .find((token) => token.startsWith('breadcrumb-') && token !== 'breadcrumb-sample') ?? ''

  const separatorMap = {
    'breadcrumb-linear': '/',
    'breadcrumb-chevron': '›',
    'breadcrumb-pill': null,
    'breadcrumb-dot': '',
  }

  const separator = separatorMap[variantClass] ?? '/'

  return (
    <nav className={`breadcrumb-trail ${variantClass}`} aria-label="Breadcrumb">
      {trail.map((item, index) => {
        const isLast = index === trail.length - 1
        return (
          <span key={item} className={`breadcrumb-item${isLast ? ' current' : ''}`}>
            {item}
            {!isLast && separator !== null && (
              <span className="breadcrumb-separator" aria-hidden="true">
                {separator}
              </span>
            )}
          </span>
        )
      })}
    </nav>
  )
}

