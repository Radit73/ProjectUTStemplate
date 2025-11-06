const FONT_CATEGORIES = [
  {
    category: 'Font Family',
    description: 'Pilih jenis font sesuai karakter konten yang ingin ditonjolkan.',
    variants: [
      { label: 'Sans Serif', className: 'font-sample font-family-sans' },
      { label: 'Serif', className: 'font-sample font-family-serif' },
      { label: 'Mono', className: 'font-sample font-family-mono' },
      { label: 'Display', className: 'font-sample font-family-display' },
      { label: 'Handwriting', className: 'font-sample font-family-handwriting' },
    ],
  },
  {
    category: 'Style',
    description: 'Gunakan style untuk menyorot informasi penting secara visual.',
    variants: [
      { label: 'Italic', className: 'font-sample font-style-italic' },
      { label: 'Bold', className: 'font-sample font-style-bold' },
      { label: 'Uppercase', className: 'font-sample font-style-uppercase' },
      { label: 'Underline', className: 'font-sample font-style-underline' },
      { label: 'Drop Shadow', className: 'font-sample font-style-shadow' },
    ],
  },
  {
    category: 'Size',
    description: 'Contoh variasi ukuran teks dari kecil, besar, hingga dinamis.',
    variants: [
      { label: 'Extra Kecil', className: 'font-sample font-size-xs' },
      { label: 'Standar', className: 'font-sample font-size-md' },
      { label: 'Besar', className: 'font-sample font-size-xl' },
      { label: 'Dinamis', className: 'font-sample font-size-dynamic' },
      { label: 'Hero', className: 'font-sample font-size-hero' },
    ],
  },
  {
    category: 'Animasi',
    description: 'Beragam animasi teks untuk menambah interaksi dan perhatian.',
    variants: [
      { label: 'Shimmer', className: 'font-sample font-animate-shimmer' },
      { label: 'Bounce', className: 'font-sample font-animate-bounce' },
      { label: 'Wave', className: 'font-sample font-animate-wave' },
      { label: 'Typing', className: 'font-sample font-animate-typing' },
      { label: 'Glow Trail', className: 'font-sample font-animate-glow' },
    ],
  },
  {
    category: 'Tooltip',
    description: 'Tooltip berbeda untuk menjelaskan istilah atau aksi tertentu.',
    variants: [
      {
        label: 'Primary',
        className: 'font-sample font-tooltip font-tooltip-primary',
        tooltip: 'Tooltip utama dengan warna dasar.',
      },
      {
        label: 'Glass',
        className: 'font-sample font-tooltip font-tooltip-glass',
        tooltip: 'Tooltip transparan dengan efek blur.',
      },
      {
        label: 'Gradient',
        className: 'font-sample font-tooltip font-tooltip-gradient',
        tooltip: 'Tooltip dengan latar warna gradien.',
      },
      {
        label: 'Outline',
        className: 'font-sample font-tooltip font-tooltip-outline',
        tooltip: 'Tooltip border tipis dengan aksen.',
      },
      {
        label: 'Accent',
        className: 'font-sample font-tooltip font-tooltip-accent',
        tooltip: 'Tooltip dengan aksen icon kecil.',
      },
    ],
  },
]

export default function FontShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Referensi Font</h2>
      <p className="component-description">
        Terapkan kelas berikut pada elemen teks untuk variasi tipografi yang konsisten.
      </p>

      <div className="component-grid font-category-grid">
        {FONT_CATEGORIES.map((group) => (
          <div key={group.category} className="component-card font-category-card">
            <div>
              <span className="component-label">{group.category}</span>
              <p className="component-meta">{group.description}</p>
            </div>

            <div className="variant-grid font-variant-grid">
              {group.variants.map((variant) => (
                <div key={variant.label} className="variant-card font-variant-card">
                  <p
                    className={variant.className}
                    data-tooltip={variant.tooltip}
                  >
                    Contoh teks {variant.label}
                  </p>
                  <code className="component-code">
                    {variant.className.replace('font-sample ', '')}
                  </code>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
