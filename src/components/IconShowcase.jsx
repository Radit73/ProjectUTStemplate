const EMOJI_SET = [
  { symbol: '\uD83D\uDE00', label: 'Grinning Face' },
  { symbol: '\uD83D\uDE01', label: 'Beaming Face' },
  { symbol: '\uD83D\uDE02', label: 'Face With Tears of Joy' },
  { symbol: '\uD83D\uDE0A', label: 'Smiling With Smiling Eyes' },
  { symbol: '\uD83D\uDE0D', label: 'Smiling Face With Hearts' },
  { symbol: '\uD83E\uDD29', label: 'Star-Struck' },
  { symbol: '\uD83D\uDE0E', label: 'Smiling Face With Sunglasses' },
  { symbol: '\uD83E\uDD14', label: 'Thinking Face' },
  { symbol: '\uD83D\uDE34', label: 'Sleeping Face' },
  { symbol: '\uD83E\uDD2F', label: 'Mind Blown' },
  { symbol: '\uD83D\uDE07', label: 'Smiling Face With Halo' },
  { symbol: '\uD83E\uDD17', label: 'Hugging Face' },
  { symbol: '\uD83E\uDD1D', label: 'Handshake' },
  { symbol: '\uD83D\uDE4C', label: 'Raising Hands' },
  { symbol: '\uD83D\uDC4F', label: 'Clapping Hands' },
  { symbol: '\uD83D\uDC4D', label: 'Thumbs Up' },
  { symbol: '\uD83D\uDD25', label: 'Fire' },
  { symbol: '\uD83D\uDCA1', label: 'Light Bulb' },
  { symbol: '\u2705', label: 'Check Mark' },
  { symbol: '\uD83D\uDCCC', label: 'Pushpin' },
  { symbol: '\uD83D\uDCCE', label: 'Paperclip' },
  { symbol: '\uD83D\uDCDD', label: 'Memo' },
  { symbol: '\uD83D\uDCC5', label: 'Calendar' },
  { symbol: '\u23F0', label: 'Alarm Clock' },
  { symbol: '\uD83D\uDE80', label: 'Rocket' },
  { symbol: '\uD83C\uDF1F', label: 'Glowing Star' },
  { symbol: '\uD83C\uDF08', label: 'Rainbow' },
  { symbol: '\uD83D\uDCBC', label: 'Briefcase' },
  { symbol: '\uD83D\uDCC8', label: 'Bar Chart' },
  { symbol: '\uD83E\uDDE0', label: 'Brain' },
  { symbol: '\uD83E\uDDE9', label: 'Puzzle Piece' },
  { symbol: '\uD83C\uDF40', label: 'Four Leaf Clover' },
  { symbol: '\uD83C\uDF4E', label: 'Red Apple' },
  { symbol: '\uD83C\uDF55', label: 'Pizza Slice' },
  { symbol: '\uD83C\uDF69', label: 'Doughnut' },
  { symbol: '\uD83C\uDF7F', label: 'Popcorn' },
  { symbol: '\uD83C\uDFC6', label: 'Gold Medal' },
  { symbol: '\uD83E\uDD73', label: 'Partying Face' },
  { symbol: '\uD83E\uDD50', label: 'Croissant' },
  { symbol: '\uD83E\uDD64', label: 'Soft Drink' },
  { symbol: '\uD83D\uDEE0', label: 'Hammer and Wrench' },
  { symbol: '\uD83D\uDCE6', label: 'Package' },
  { symbol: '\uD83D\uDCE3', label: 'Megaphone' },
  { symbol: '\uD83D\uDD0D', label: 'Magnifying Glass' },
  { symbol: '\uD83E\uDDF1', label: 'Compass' },
  { symbol: '\uD83E\uDDFE', label: 'Receipt' },
  { symbol: '\uD83D\uDCAC', label: 'Speech Balloon' },
  { symbol: '\uD83D\uDECE', label: 'Bellhop Bell' },
  { symbol: '\uD83E\uDDF9', label: 'Broom' },
  { symbol: '\uD83E\uDDEA', label: 'Test Tube' },
  { symbol: '\uD83E\uDDF0', label: 'Toolbox' },
]

export default function IconShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Icon (Emoji) Presets</h2>
      <p className="component-description">
        Gunakan emoji berikut untuk memberi konteks visual pada Catatan, status tugas, atau interaksi pengguna.
      </p>

      <div className="icon-grid">
        {EMOJI_SET.map((emoji) => (
          <button key={emoji.label} type="button" className="icon-card" aria-label={emoji.label}>
            <span className="icon-emoji" role="img" aria-hidden="true">
              {emoji.symbol}
            </span>
            <span className="icon-label">{emoji.label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
