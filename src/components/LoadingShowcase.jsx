const LOADING_GROUPS = [
  {
    title: 'Lazy Loading Indicators',
    description: 'Gunakan indikasi ini saat menunda render komponen atau data.',
    variants: [
      { label: 'Pulsing Dots', className: 'loader lazy-dots' },
      { label: 'Sliding Bar', className: 'loader lazy-bar' },
      { label: 'Fading Blocks', className: 'loader lazy-blocks' },
    ],
  },
  {
    title: 'Skeleton Loader',
    description: 'Mimic tata letak konten untuk mengurangi lompatan visual.',
    variants: [
      { label: 'Card Skeleton', className: 'skeleton card-skeleton' },
      { label: 'List Skeleton', className: 'skeleton list-skeleton' },
      { label: 'Profile Skeleton', className: 'skeleton profile-skeleton' },
    ],
  },
  {
    title: 'Progress Bar',
    description: 'Tampilkan status progres proses panjang dengan gaya unik.',
    variants: [
      { label: 'Gradient Progress', className: 'progress progress-gradient', helper: '62%' },
      { label: 'Striped Progress', className: 'progress progress-striped', helper: '45%' },
      { label: 'Dual Progress', className: 'progress progress-dual', helper: '30% / 70%' },
    ],
  },
]

export default function LoadingShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Loading Components</h2>
      <p className="component-description">
        Kombinasikan loader animatif ini untuk memberi feedback yang jelas saat data sedang diproses.
      </p>

      <div className="component-grid loading-grid">
        {LOADING_GROUPS.map((group) => (
          <div key={group.title} className="component-card loading-card">
            <div>
              <span className="component-label">{group.title}</span>
              <p className="component-meta">{group.description}</p>
            </div>

            <div className="loading-variant-grid">
              {group.variants.map((variant) => (
                <div key={variant.label} className="loading-variant">
                  <label className="loading-label">{variant.label}</label>
                  {renderLoadingVisual(variant)}
                  <code className="component-code">{variant.className}</code>
                  {variant.helper && <span className="loading-helper">{variant.helper}</span>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function renderLoadingVisual(variant) {
  if (variant.className.includes('lazy-dots')) {
    return (
      <div className={`${variant.className}`} aria-label={variant.label} role="status">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
    )
  }

  if (variant.className.includes('lazy-blocks')) {
    return (
      <div className={`${variant.className}`} aria-label={variant.label} role="status">
        <span />
        <span />
        <span />
      </div>
    )
  }

  return <div className={variant.className} aria-label={variant.label} role="status" />
}
