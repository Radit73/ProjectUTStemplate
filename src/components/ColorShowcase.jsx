import { useMemo, useState } from 'react'

const DEFAULT_PALETTES = [
  { name: 'Oceanic', primary: '#2563eb', accent: '#38bdf8', neutral: '#0f172a' },
  { name: 'Tropis', primary: '#f97316', accent: '#10b981', neutral: '#1f2937' },
  { name: 'Sunset', primary: '#fb7185', accent: '#fbbf24', neutral: '#1e293b' },
  { name: 'Galaxy', primary: '#8b5cf6', accent: '#ec4899', neutral: '#111827' },
]

export default function ColorShowcase() {
  const [primaryColor, setPrimaryColor] = useState('#2563eb')
  const [accentColor, setAccentColor] = useState('#f97316')
  const [neutralColor, setNeutralColor] = useState('#0f172a')

  const gradientPreview = useMemo(
    () => `linear-gradient(135deg, ${primaryColor}, ${accentColor})`,
    [primaryColor, accentColor],
  )

  const readableHex = (value) => value.toUpperCase()

  return (
    <section className="component-section">
      <h2 className="component-heading">Color Picker</h2>
      <p className="component-description">
        Sesuaikan warna utama, aksen, dan latar gelap terang untuk konsistensi brand. Setiap warna
        disajikan bersama kode HEX yang mudah disalin.
      </p>

      <div className="color-grid">
        <div className="color-card">
          <div className="color-card-header">
            <span className="component-label">Palet Aktif</span>
            <span className="component-meta">Pilih warna untuk melihat pratinjau langsung</span>
          </div>

          <div className="color-config">
            <ColorInput
              label="Primary"
              value={primaryColor}
              onChange={setPrimaryColor}
              helper="Warna utama untuk tombol dan highlight"
            />

            <ColorInput
              label="Accent"
              value={accentColor}
              onChange={setAccentColor}
              helper="Warna pendukung seperti badge dan link"
            />

            <ColorInput
              label="Neutral"
              value={neutralColor}
              onChange={setNeutralColor}
              helper="Latar belakang gelap atau teks kuat"
            />
          </div>

          <div className="color-preview">
            <div className="color-preview-sample" style={{ background: gradientPreview }}>
              <span>Gradient Sample</span>
              <span className="color-preview-hex">
                {readableHex(primaryColor)} → {readableHex(accentColor)}
              </span>
            </div>

            <div className="color-preview-tags">
              {[primaryColor, accentColor, neutralColor].map((hex) => (
                <div key={hex} className="color-tag">
                  <span className="color-tag-swatch" style={{ backgroundColor: hex }} />
                  <span className="color-tag-text">{readableHex(hex)}</span>
                </div>
              ))}
            </div>

            <div
              className="color-preview-card"
              style={{
                backgroundColor: neutralColor,
                borderColor: accentColor,
              }}
            >
              <h3 style={{ color: primaryColor }}>Catatan Harian</h3>
              <p style={{ color: '#f8fafc' }}>
                Gunakan kombinasi warna ini untuk menjaga konsistensi identitas visual dan aksesibilitas.
              </p>
              <button
                type="button"
                className="btn-sample btn-gradient"
                style={{
                  background: gradientPreview,
                  boxShadow: `0 12px 26px ${accentColor}30`,
                }}
              >
                Coba Aksi
              </button>
            </div>
          </div>
        </div>

        <div className="color-card">
          <div className="color-card-header">
            <span className="component-label">Palet Rekomendasi</span>
            <span className="component-meta">Klik apply untuk menggunakan kombinasi warna</span>
          </div>

          <div className="palette-grid">
            {DEFAULT_PALETTES.map((palette) => (
              <div key={palette.name} className="palette-card">
                <div className="palette-swatches">
                  <span className="palette-swatch" style={{ backgroundColor: palette.primary }} />
                  <span className="palette-swatch" style={{ backgroundColor: palette.accent }} />
                  <span className="palette-swatch" style={{ backgroundColor: palette.neutral }} />
                </div>
                <div className="palette-info">
                  <span className="palette-name">{palette.name}</span>
                  <div className="palette-hex">
                    <span>{readableHex(palette.primary)}</span>
                    <span>{readableHex(palette.accent)}</span>
                    <span>{readableHex(palette.neutral)}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-sample btn-minimal palette-apply"
                    onClick={() => {
                      setPrimaryColor(palette.primary)
                      setAccentColor(palette.accent)
                      setNeutralColor(palette.neutral)
                    }}
                  >
                    Apply Palet
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ColorInput({ label, value, onChange, helper }) {
  return (
    <label className="color-input">
      <span className="color-input-label">{label}</span>
      <div className="color-input-control">
        <input
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="color-input-picker"
          aria-label={`Pilih warna untuk ${label}`}
        />
        <input
          type="text"
          value={value.toUpperCase()}
          onChange={(event) => onChange(event.target.value)}
          className="color-input-hex"
          aria-label={`Masukkan kode HEX untuk ${label}`}
        />
      </div>
      <span className="color-input-helper">{helper}</span>
    </label>
  )
}
