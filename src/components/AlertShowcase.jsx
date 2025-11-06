const TOAST_VARIANTS = [
  {
    label: 'Success Toast',
    description: 'Toast hijau dengan icon centang dan aksi singkat.',
    className: 'toast-sample toast-success',
  },
  {
    label: 'Info Toast',
    description: 'Toast biru dengan detail singkat dan tautan.',
    className: 'toast-sample toast-info',
  },
  {
    label: 'Warning Toast',
    description: 'Toast oranye untuk peringatan penting dengan countdown.',
    className: 'toast-sample toast-warning',
  },
  {
    label: 'Stacked Toast',
    description: 'Dua toast muncul bersusun untuk notifikasi beruntun.',
    className: 'toast-sample toast-stacked',
  },
]

const ALERT_VARIANTS = [
  {
    label: 'Alert Success',
    description: 'Alert penuh untuk konfirmasi aksi yang berhasil.',
    className: 'alert-sample alert-success',
  },
  {
    label: 'Alert Info',
    description: 'Alert informatif dengan tombol aksi tambahan.',
    className: 'alert-sample alert-info',
  },
  {
    label: 'Alert Warning',
    description: 'Alert peringatan dengan icon dan daftar rinci.',
    className: 'alert-sample alert-warning',
  },
  {
    label: 'Alert Error',
    description: 'Alert kritis dengan opsi retry dan help.',
    className: 'alert-sample alert-error',
  },
]

const BADGE_VARIANTS = [
  {
    label: 'Badge Solid Primary',
    description: 'Badge utama untuk status aktif atau label penting.',
    className: 'badge-sample badge-primary',
    text: 'Aktif',
  },
  {
    label: 'Badge Outline Info',
    description: 'Badge outline dengan aksen biru untuk informasi ringan.',
    className: 'badge-sample badge-outline',
    text: 'Info',
  },
  {
    label: 'Badge Ghost Success',
    description: 'Badge transparan dengan nuansa hijau lembut.',
    className: 'badge-sample badge-ghost',
    text: 'Sukses',
  },
  {
    label: 'Badge Gradient Pill',
    description: 'Badge pil dengan gradasi hangat untuk highlight kategori.',
    className: 'badge-sample badge-gradient',
    text: 'Highlight',
  },
  {
    label: 'Badge Neon Pulse',
    description: 'Badge animasi pulse untuk menandai status live atau siaran.',
    className: 'badge-sample badge-neon',
    text: 'Live',
  },
  {
    label: 'Badge Soft Warning',
    description: 'Badge dengan warna oranye soft dan border halus.',
    className: 'badge-sample badge-soft-warning',
    text: 'Perhatian',
  },
]

const BADGE_PRESET_STYLES = `
  .alert-badge-scope .badge-sample {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.28rem 0.9rem;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.015em;
    border: 1px solid transparent;
    background: rgba(148, 163, 184, 0.12);
    color: #0f172a;
    box-shadow: 0 12px 24px rgba(15, 23, 42, 0.12);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    position: relative;
    z-index: 0;
  }

  .alert-badge-scope .badge-sample:hover {
    transform: translateY(-1px);
    box-shadow: 0 18px 32px rgba(15, 23, 42, 0.2);
  }

  .alert-badge-scope .badge-sample:focus-visible {
    outline: 3px solid rgba(59, 130, 246, 0.4);
    outline-offset: 1px;
  }

  .alert-badge-scope .badge-sample.badge-primary {
    background: linear-gradient(135deg, #1d4ed8, #3b82f6);
    color: #f8fafc;
  }

  .alert-badge-scope .badge-sample.badge-outline {
    background: rgba(191, 219, 254, 0.45);
    color: #1d4ed8;
    border-color: rgba(37, 99, 235, 0.45);
  }

  .alert-badge-scope .badge-sample.badge-ghost {
    background: rgba(34, 197, 94, 0.22);
    color: #166534;
    border-color: rgba(34, 197, 94, 0.3);
  }

  .alert-badge-scope .badge-sample.badge-gradient {
    background: linear-gradient(135deg, #f97316, #fb7185);
    color: #fff7ed;
  }

  .alert-badge-scope .badge-sample.badge-neon {
    background: rgba(14, 165, 233, 0.18);
    color: #0f172a;
    box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.45), 0 18px 38px rgba(14, 165, 233, 0.35);
  }

  .alert-badge-scope .badge-sample.badge-soft-warning {
    background: rgba(251, 191, 36, 0.24);
    color: #92400e;
    border-color: rgba(245, 158, 11, 0.38);
  }

  .alert-badge-scope .badge-sample.badge-neon::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(circle at center, rgba(56, 189, 248, 0.35), rgba(14, 165, 233, 0));
    opacity: 0.75;
    pointer-events: none;
    z-index: -1;
  }
`

export default function AlertShowcase() {
  return (
    <>
      <style>{BADGE_PRESET_STYLES}</style>
      <section className="component-section alert-badge-scope">
        <h2 className="component-heading">Alert &amp; Notif</h2>
        <p className="component-description">
          Gunakan preset toast dan alert ini untuk menghadirkan notifikasi real-time pada aplikasi Catatan.
        </p>

        <div className="alert-grid">
          <h3 className="subheading">Toast Preset</h3>
          <div className="alert-card-grid">
            {TOAST_VARIANTS.map((variant) => (
              <article key={variant.label} className="alert-card">
                <header className="layout-card-header">
                  <span className="component-label">{variant.label}</span>
                  <p className="component-meta">{variant.description}</p>
                </header>
                <div className={variant.className} role="status" aria-live="polite">
                  {renderToast(variant.className)}
                </div>
                <code className="component-code">{variant.className}</code>
              </article>
            ))}
          </div>

          <h3 className="subheading">Alert Preset</h3>
          <div className="alert-card-grid">
            {ALERT_VARIANTS.map((variant) => (
              <article key={variant.label} className="alert-card">
                <header className="layout-card-header">
                  <span className="component-label">{variant.label}</span>
                  <p className="component-meta">{variant.description}</p>
                </header>
                <div className={variant.className} role="alert">
                  {renderAlert(variant.className)}
                </div>
                <code className="component-code">{variant.className}</code>
              </article>
            ))}
          </div>
          <h3 className="subheading">Badge Preset</h3>
          <div className="alert-card-grid">
            {BADGE_VARIANTS.map((variant) => (
              <article key={variant.label} className="alert-card badge-card">
                <header className="layout-card-header">
                  <span className="component-label">{variant.label}</span>
                  <p className="component-meta">{variant.description}</p>
                </header>
                <div className="badge-preview">{renderBadge(variant)}</div>
                <code className="component-code">{variant.className}</code>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function renderToast(className) {
  if (className.includes('toast-stacked')) {
    return (
      <div className="toast-stack">
        <div className="toast-item toast-success">
          <div className="toast-icon" aria-hidden="true">
            <span>?</span>
          </div>
          <div className="toast-content">
            <strong>Checklist tersimpan</strong>
            <span>Update sprint Catatan berhasil disimpan.</span>
          </div>
        </div>
        <div className="toast-item toast-info">
          <div className="toast-icon" aria-hidden="true">
            <span>?</span>
          </div>
          <div className="toast-content">
            <strong>Sinkronisasi aktif</strong>
            <span>Catatan tim akan diperbarui otomatis.</span>
          </div>
        </div>
      </div>
    )
  }

  if (className.includes('toast-success')) {
    return (
      <div className="toast-item">
        <div className="toast-icon" aria-hidden="true">
          <span>?</span>
        </div>
        <div className="toast-content">
          <strong>Catatan selesai</strong>
          <span>Checklist harian berhasil diselesaikan tepat waktu.</span>
        </div>
        <button type="button" className="toast-action">
          Lihat
        </button>
      </div>
    )
  }

  if (className.includes('toast-warning')) {
    return (
      <div className="toast-item">
        <div className="toast-icon" aria-hidden="true">
          <span>!</span>
        </div>
        <div className="toast-content">
          <strong>Deadline mendekat</strong>
          <span>Agenda review backlog akan berakhir dalam 4 jam lagi.</span>
          <div className="toast-countdown">
            <span style={{ width: '60%' }} />
          </div>
        </div>
        <button type="button" className="toast-action ghost">
          Ingatkan lagi
        </button>
      </div>
    )
  }

  return (
    <div className="toast-item">
      <div className="toast-icon" aria-hidden="true">
        <span>?</span>
      </div>
      <div className="toast-content">
        <strong>Info catatan</strong>
        <span>Mode fokus aktif, notifikasi lain akan diredam.</span>
      </div>
      <button type="button" className="toast-action link">
        Detail
      </button>
    </div>
  )
}

function renderAlert(className) {
  if (className.includes('alert-success')) {
    return (
      <>
        <div className="alert-icon" aria-hidden="true">
          <span>?</span>
        </div>
        <div className="alert-body">
          <strong>Workspace tersinkronisasi</strong>
          <p>Seluruh catatan tim kini selaras dan dapat diakses bersama.</p>
        </div>
        <button type="button" className="alert-action">
          Bagikan
        </button>
      </>
    )
  }

  if (className.includes('alert-info')) {
    return (
      <>
        <div className="alert-icon" aria-hidden="true">
          <span>?</span>
        </div>
        <div className="alert-body">
          <strong>Update fitur Catatan</strong>
          <p>Template baru tersedia untuk board kolaborasi lintas tim.</p>
          <div className="alert-actions">
            <button type="button" className="btn-sample btn-minimal">
              Pelajari
            </button>
            <button type="button" className="btn-sample btn-border-dashed">
              Coba sekarang
            </button>
          </div>
        </div>
      </>
    )
  }

  if (className.includes('alert-warning')) {
    const items = ['Periksa backlog prioritas', 'Validasi checklist QA', 'Konfirmasi scope revisi']

    return (
      <>
        <div className="alert-icon" aria-hidden="true">
          <span>!</span>
        </div>
        <div className="alert-body">
          <strong>Peringatan sebelum sprint berakhir</strong>
          <p>Selesaikan item penting berikut untuk menjaga ritme Catatan.</p>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <button type="button" className="alert-action ghost">
          Tandai selesai
        </button>
      </>
    )
  }

  return (
    <>
      <div className="alert-icon" aria-hidden="true">
        <span>×</span>
      </div>
      <div className="alert-body">
        <strong>Gagal menyimpan catatan</strong>
        <p>Terjadi kendala koneksi. Coba simpan ulang atau hubungi tim support.</p>
        <div className="alert-actions">
          <button type="button" className="btn-sample btn-animate-pulse">
            Coba lagi
          </button>
          <button type="button" className="btn-sample btn-minimal">
            Hubungi support
          </button>
        </div>
      </div>
    </>
  )
}
function renderBadge(variant) {
  return <span className={variant.className}>{variant.text}</span>
}

