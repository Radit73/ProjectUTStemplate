const CHART_VARIANTS = [
  {
    label: 'Line Chart',
    className: 'chart chart-line',
    description: 'Menampilkan tren data dalam bentuk garis halus.',
  },
  {
    label: 'Area Chart',
    className: 'chart chart-area',
    description: 'Menekankan volume dengan area bergradasi.',
  },
  {
    label: 'Column Chart',
    className: 'chart chart-column',
    description: 'Perbandingan kategori dengan batang vertikal.',
  },
  {
    label: 'Pie Chart',
    className: 'chart chart-pie',
    description: 'Proporsi data dalam bentuk irisan lingkaran.',
  },
  {
    label: 'Donut Chart',
    className: 'chart chart-donut',
    description: 'Variasi pie dengan ruang tengah untuk metrik.',
  },
]

export default function ChartShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Chart Components</h2>
      <p className="component-description">
        Gunakan chart berikut sebagai dasar styling untuk visualisasi data interaktif di aplikasi Anda.
      </p>

      <div className="chart-grid">
        {CHART_VARIANTS.map((variant) => (
          <div key={variant.label} className="chart-card">
            <span className="component-label">{variant.label}</span>
            <p className="component-meta">{variant.description}</p>
            {renderChartVisual(variant)}
            <code className="component-code">{variant.className}</code>
          </div>
        ))}
      </div>
    </section>
  )
}

function renderChartVisual(variant) {
  if (variant.className.includes('chart-line')) {
    return (
      <div className={variant.className} role="img" aria-label={variant.label}>
        <span className="chart-line-path" />
      </div>
    )
  }

  if (variant.className.includes('chart-column')) {
    return (
      <div className={variant.className} role="img" aria-label={variant.label}>
        <span className="column column-1" />
        <span className="column column-2" />
        <span className="column column-3" />
        <span className="column column-4" />
      </div>
    )
  }

  return <div className={variant.className} role="img" aria-label={variant.label} />
}
