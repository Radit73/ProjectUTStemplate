const INPUT_VARIANTS = [
  {
    label: 'Fieldset Variants',
    description: 'Fieldset mentah dengan legend, surface, multi input, dan item gabung.',
    className: 'input-sample input-fieldset',
  },
  {
    label: 'Label Variants',
    description: 'Label dasar untuk input, select, tanggal, dan gaya floating.',
    className: 'input-sample input-label',
  },
  {
    label: 'Input Field Variants',
    description: 'Input text mentah: standar, inline label, ghost, fieldset, animasi.',
    className: 'input-sample input-text-field',
  },
  {
    label: 'Select Variants',
    description: 'Preset select default, ghost, dalam fieldset, serta warna animasi.',
    className: 'input-sample input-select',
  },
  {
    label: 'Textarea Variants',
    description: 'Textarea mentah untuk berbagai size, helper, ghost, dan animasi border.',
    className: 'input-sample input-textarea',
  },
  {
    label: 'Range Variants',
    description: 'Slider dengan langkah terskala dan pengukur durasi.',
    className: 'input-sample input-range',
  },
]

export default function InputShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Input Presets</h2>
      <p className="component-description">
        Komponen input mentah untuk membangun form Catatan: fieldset, label, select, range, input text, dan textarea.
      </p>

      <div className="layout-grid">
        {INPUT_VARIANTS.map((variant) => (
          <article key={variant.label} className="layout-card">
            <header className="layout-card-header">
              <span className="component-label">{variant.label}</span>
              <p className="component-meta">{variant.description}</p>
            </header>

            <div className={variant.className} role="presentation">
              {renderInputContent(variant.className)}
            </div>

            <code className="component-code">{variant.className}</code>
          </article>
        ))}
      </div>
    </section>
  )
}

function renderInputContent(variantClass) {
  const renderTags = (tags) => {
    if (!tags?.length) return null
    return (
      <div className="input-class-list">
        {tags.map((tag) => (
          <span key={tag} className="input-class-tag">
            {tag}
          </span>
        ))}
      </div>
    )
  }

  if (variantClass.includes('input-fieldset')) {
    const fieldsets = [
      {
        key: 'legend',
        tags: ['fieldset-sample', 'fieldset-basic', 'fieldset-label'],
        content: (
          <fieldset className="fieldset-sample fieldset-basic">
            <legend>Catatan Harian</legend>
            <label className="fieldset-label">
              Judul catatan
              <input type="text" placeholder="Review backlog desain" />
            </label>
          </fieldset>
        ),
      },
      {
        key: 'surface',
        tags: ['fieldset-sample', 'fieldset-soft', 'fieldset-helper'],
        content: (
          <fieldset className="fieldset-sample fieldset-soft">
            <legend>Ringkasan Tugas</legend>
            <p className="fieldset-helper">Simpan highlight untuk dibagikan ke tim.</p>
            <label>
              Highlight
              <textarea rows="3" placeholder="Daily standup, sync marketing..." />
            </label>
          </fieldset>
        ),
      },
      {
        key: 'multi',
        tags: ['fieldset-sample', 'fieldset-multi', 'fieldset-row'],
        content: (
          <fieldset className="fieldset-sample fieldset-multi">
            <legend>Detail Agenda</legend>
            <div className="fieldset-row">
              <label>
                Deadline
                <input type="date" defaultValue="2025-02-21" />
              </label>
              <label>
                Status
                <select defaultValue="ready">
                  <option value="ready">Siap</option>
                  <option value="progress">Berjalan</option>
                  <option value="hold">Ditunda</option>
                </select>
              </label>
            </div>
            <div className="fieldset-row">
              <label>
                PIC
                <input type="text" placeholder="Nama penanggung jawab" />
              </label>
              <label>
                Estimasi (jam)
                <input type="number" min="1" max="12" defaultValue="3" />
              </label>
            </div>
          </fieldset>
        ),
      },
      {
        key: 'joined',
        tags: ['fieldset-sample', 'fieldset-joined', 'joined-items', 'joined-input'],
        content: (
          <fieldset className="fieldset-sample fieldset-joined">
            <legend>Checklist Singkat</legend>
            <div className="joined-items">
              <input className="joined-input" type="text" placeholder="Buka board sprint" />
              <input className="joined-input" type="text" placeholder="Update status tugas" />
              <input className="joined-input" type="text" placeholder="Catat feedback klien" />
            </div>
            <p className="fieldset-footnote">Tekan enter untuk membuat item checklist baru.</p>
          </fieldset>
        ),
      },
    ]

    return (
      <div className="input-demo-grid">
        {fieldsets.map((item) => (
          <div key={item.key} className="input-demo-item">
            {item.content}
            {renderTags(item.tags)}
          </div>
        ))}
      </div>
    )
  }

  if (variantClass.includes('input-label')) {
    const labels = [
      {
        key: 'end',
        tags: ['label-sample', 'label-end'],
        content: (
          <label className="label-sample label-end">
            <input type="text" placeholder="Nama catatan" />
            <span>Nama catatan</span>
          </label>
        ),
      },
      {
        key: 'select',
        tags: ['label-sample', 'label-select-control'],
        content: (
          <label className="label-sample label-select-control">
            <span>Kategori</span>
            <select defaultValue="prioritas">
              <option value="prioritas">Prioritas</option>
              <option value="ringan">Ringan</option>
              <option value="arsip">Arsip</option>
            </select>
          </label>
        ),
      },
      {
        key: 'date',
        tags: ['label-sample', 'label-date', 'label-side-note'],
        content: (
          <label className="label-sample label-date">
            Deadline
            <input type="date" defaultValue="2025-02-25" />
            <span className="label-side-note">Timezone otomatis</span>
          </label>
        ),
      },
      {
        key: 'floating',
        tags: ['label-sample', 'label-floating'],
        content: (
          <label className="label-sample label-floating">
            <input type="text" placeholder=" " />
            <span>Owner catatan</span>
          </label>
        ),
      },
    ]

    return (
      <div className="input-demo-grid">
        {labels.map((item) => (
          <div key={item.key} className="input-demo-item">
            {item.content}
            {renderTags(item.tags)}
          </div>
        ))}
      </div>
    )
  }

  if (variantClass.includes('input-text-field')) {
    const inputs = [
      {
        key: 'basic',
        tags: ['input-sample', 'input-text-basic'],
        content: (
          <label className="input-sample input-text-basic">
            Judul catatan
            <input type="text" placeholder="Susun list prioritas" />
          </label>
        ),
      },
      {
        key: 'inline',
        tags: ['input-sample', 'input-text-inline', 'input-inline-label'],
        content: (
          <div className="input-sample input-text-inline">
            <span className="input-inline-label">#</span>
            <input type="text" placeholder="ID-catatan" />
          </div>
        ),
      },
      {
        key: 'ghost',
        tags: ['input-sample', 'input-text-ghost'],
        content: (
          <label className="input-sample input-text-ghost">
            Catatan ringkas
            <input type="text" placeholder="Tulis hal penting..." />
          </label>
        ),
      },
      {
        key: 'fieldset',
        tags: ['input-sample', 'input-text-fieldset', 'input-fieldset-legend'],
        content: (
          <fieldset className="input-sample input-text-fieldset">
            <legend>Metadata Catatan</legend>
            <label>
              Owner
              <input type="text" placeholder="Nama penanggung jawab" />
            </label>
          </fieldset>
        ),
      },
      {
        key: 'animated',
        tags: ['input-sample', 'input-text-animate', 'input-focus-glow'],
        content: (
          <label className="input-sample input-text-animate">
            Animasi fokus
            <input type="text" placeholder="Aktifkan efek glow saat fokus" />
          </label>
        ),
      },
    ]

    return (
      <div className="input-demo-grid">
        {inputs.map((item) => (
          <div key={item.key} className="input-demo-item">
            {item.content}
            {renderTags(item.tags)}
          </div>
        ))}
      </div>
    )
  }

  if (variantClass.includes('input-select')) {
    const selects = [
      {
        key: 'default',
        tags: ['select-sample', 'select-default'],
        content: (
          <div className="select-sample select-default">
            <label>
              Status tugas
              <select defaultValue="pending">
                <option value="pending">Pending</option>
                <option value="done">Selesai</option>
                <option value="hold">Ditunda</option>
              </select>
            </label>
          </div>
        ),
      },
      {
        key: 'ghost',
        tags: ['select-sample', 'select-ghost'],
        content: (
          <div className="select-sample select-ghost">
            <label>
              Pilih board
              <select defaultValue="planning">
                <option value="planning">Planning</option>
                <option value="execution">Execution</option>
                <option value="review">Review</option>
              </select>
            </label>
          </div>
        ),
      },
      {
        key: 'fieldset',
        tags: ['select-sample', 'select-fieldset', 'fieldset-shell'],
        content: (
          <fieldset className="select-sample select-fieldset">
            <legend>Assign ke tim</legend>
            <label>
              Tim
              <select defaultValue="design">
                <option value="product">Product</option>
                <option value="design">Design</option>
                <option value="engineering">Engineering</option>
              </select>
            </label>
          </fieldset>
        ),
      },
      {
        key: 'animated',
        tags: ['select-sample', 'select-color', 'select-pulse'],
        content: (
          <div className="select-sample select-color">
            <label>
              Mode tampilan
              <select defaultValue="vibrant">
                <option value="vibrant">Vibrant</option>
                <option value="calm">Calm</option>
                <option value="mono">Mono</option>
              </select>
            </label>
          </div>
        ),
      },
    ]

    return (
      <div className="input-demo-grid">
        {selects.map((item) => (
          <div key={item.key} className="input-demo-item">
            {item.content}
            {renderTags(item.tags)}
          </div>
        ))}
      </div>
    )
  }

  if (variantClass.includes('input-textarea')) {
    const textareas = [
      {
        key: 'default',
        tags: ['textarea-sample', 'textarea-default'],
        content: (
          <label className="textarea-sample textarea-default">
            Catatan rapat
            <textarea rows="3" placeholder="Tuliskan ringkasan rapat harian..." />
          </label>
        ),
      },
      {
        key: 'ghost',
        tags: ['textarea-sample', 'textarea-ghost'],
        content: (
          <label className="textarea-sample textarea-ghost">
            Insight pengguna
            <textarea rows="3" placeholder="Catat insight tanpa border..." />
          </label>
        ),
      },
      {
        key: 'control',
        tags: ['textarea-sample', 'textarea-control', 'textarea-helper'],
        content: (
          <label className="textarea-sample textarea-control">
            Detail aksi
            <textarea rows="4" placeholder="Rinci detail pekerjaan dan checklist..." />
            <span className="textarea-helper">Gunakan @mention untuk menandai anggota.</span>
          </label>
        ),
      },
      {
        key: 'animated',
        tags: ['textarea-sample', 'textarea-animated'],
        content: (
          <label className="textarea-sample textarea-animated">
            Deskripsi panjang
            <textarea rows="4" placeholder="Animasi border aktif saat fokus..." />
          </label>
        ),
      },
      {
        key: 'size',
        tags: ['textarea-sample', 'textarea-size', 'textarea-sm', 'textarea-lg'],
        content: (
          <div className="textarea-sample textarea-size">
            <label>
              Catatan singkat
              <textarea className="textarea-sm" rows="2" placeholder="Catatan 1-2 kalimat" />
            </label>
            <label>
              Catatan panjang
              <textarea className="textarea-lg" rows="5" placeholder="Detail backlog menyeluruh..." />
            </label>
          </div>
        ),
      },
    ]

    return (
      <div className="input-demo-grid">
        {textareas.map((item) => (
          <div key={item.key} className="input-demo-item">
            {item.content}
            {renderTags(item.tags)}
          </div>
        ))}
      </div>
    )
  }

  if (variantClass.includes('input-range')) {
    const ranges = [
      {
        key: 'steps',
        tags: ['range-sample', 'range-steps', 'range-step-labels'],
        content: (
          <div className="range-sample range-steps">
            <label>
              Progress harian
              <input type="range" min="0" max="5" step="1" defaultValue="3" />
            </label>
            <div className="range-step-labels">
              {[0, 1, 2, 3, 4, 5].map((step) => (
                <span key={step}>{step}</span>
              ))}
            </div>
          </div>
        ),
      },
      {
        key: 'measure',
        tags: ['range-sample', 'range-measure', 'measure-head', 'measure-output', 'measure-scale'],
        content: (
          <div className="range-sample range-measure">
            <div className="measure-head">
              <span>Estimasi durasi</span>
              <span className="measure-output">2h 45m</span>
            </div>
            <input type="range" min="0" max="8" step="0.5" defaultValue="2.5" className="measure-range" />
            <div className="measure-scale">
              <span>0h</span>
              <span>2h</span>
              <span>4h</span>
              <span>6h</span>
              <span>8h</span>
            </div>
          </div>
        ),
      },
    ]

    return (
      <div className="input-demo-grid">
        {ranges.map((item) => (
          <div key={item.key} className="input-demo-item">
            {item.content}
            {renderTags(item.tags)}
          </div>
        ))}
      </div>
    )
  }

  return null
}
