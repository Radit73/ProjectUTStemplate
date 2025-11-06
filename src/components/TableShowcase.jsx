const TABLE_VARIANTS = [
  {
    label: 'Task Overview Table',
    description: 'Tabel kompak untuk daftar tugas dengan status dan deadline.',
    className: 'table-sample table-overview',
  },
  {
    label: 'Team Assignment Table',
    description: 'Tabel tim Catatan dengan avatar, peran, dan kapasitas.',
    className: 'table-sample table-team',
  },
  {
    label: 'Sprint Progress Table',
    description: 'Tabel progres sprint dengan indikator visual dan label.',
    className: 'table-sample table-progress',
  },
  {
    label: 'Pinned Rows & Columns Table',
    description: 'Tabel catatan dengan kolom tim terkunci dan ringkasan tetap terlihat.',
    className: 'table-sample table-pinned',
  },
  {
    label: 'Table with Search & Pagination',
    description: 'Tabel backlog yang mendukung pencarian dan navigasi page.',
    className: 'table-sample table-search',
    hasControls: true,
  },
]

export default function TableShowcase() {
  return (
    <section className="component-section">
      <h2 className="component-heading">Table Presets</h2>
      <p className="component-description">
        Gunakan preset tabel ini untuk mencatat tugas, memonitor tim, dan mengelola backlog Catatan.
      </p>

      <div className="table-grid">
        {TABLE_VARIANTS.map((variant) => (
          <article key={variant.label} className="table-card">
            <header className="layout-card-header">
              <span className="component-label">{variant.label}</span>
              <p className="component-meta">{variant.description}</p>
            </header>

            <div className={variant.className}>
              {variant.hasControls && (
                <div className="table-controls">
                  <div className="table-search">
                    <input type="text" placeholder="Cari backlog..." />
                  </div>
                  <button type="button" className="btn-sample btn-gradient">
                    Tambah Backlog
                  </button>
                </div>
              )}

              {renderTable(variant.className)}
            </div>

            <code className="component-code">{variant.className}</code>
          </article>
        ))}
      </div>
    </section>
  )
}

function renderTable(className) {
  if (className.includes('table-overview')) {
    return (
      <table>
        <thead>
          <tr>
            <th>Tugas</th>
            <th>Prioritas</th>
            <th>Deadline</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            { task: 'Rancang board sprint', priority: 'Tinggi', deadline: '12 Feb', status: 'Berjalan' },
            { task: 'Review backlog klien', priority: 'Sedang', deadline: '14 Feb', status: 'Menunggu' },
            { task: 'Integrasi kalender', priority: 'Rendah', deadline: '19 Feb', status: 'Selesai' },
          ].map((row) => (
            <tr key={row.task}>
              <td>{row.task}</td>
              <td>
                <span className={`table-chip chip-${row.priority.toLowerCase()}`}>{row.priority}</span>
              </td>
              <td>{row.deadline}</td>
              <td>
                <span className={`table-status status-${row.status.toLowerCase()}`}>{row.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  if (className.includes('table-team')) {
    return (
      <table>
        <thead>
          <tr>
            <th>Anggota</th>
            <th>Peran</th>
            <th>Kapabilitas</th>
            <th>Tugas Aktif</th>
          </tr>
        </thead>
        <tbody>
          {[
            { name: 'Nadia', role: 'PM', capacity: '80%', active: 5 },
            { name: 'Rafi', role: 'Desainer', capacity: '70%', active: 4 },
            { name: 'Dina', role: 'Engineer', capacity: '90%', active: 7 },
          ].map((row) => (
            <tr key={row.name}>
              <td>
                <div className="table-user">
                  <span className="avatar">{row.name.charAt(0)}</span>
                  <span>{row.name}</span>
                </div>
              </td>
              <td>{row.role}</td>
              <td>
                <div className="capacity-bar">
                  <div style={{ width: row.capacity }} />
                </div>
                <span className="capacity-label">{row.capacity}</span>
              </td>
              <td>{row.active} tugas</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  if (className.includes('table-progress')) {
    return (
      <table>
        <thead>
          <tr>
            <th>Task ID</th>
            <th>Judul</th>
            <th>Story Points</th>
            <th>Progress</th>
          </tr>
        </thead>
        <tbody>
          {[
            { id: 'CAT-102', title: 'Sinkronisasi meeting', points: 3, progress: 65 },
            { id: 'CAT-108', title: 'Optimasi board backlog', points: 5, progress: 45 },
            { id: 'CAT-115', title: 'Refaktor module catatan', points: 8, progress: 90 },
          ].map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.title}</td>
              <td>{row.points}</td>
              <td>
                <div className="progress-line">
                  <div style={{ width: `${row.progress}%` }} />
                </div>
                <span className="progress-label">{row.progress}%</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  if (className.includes('table-search')) {
    const entries = [
      { id: 'CAT-201', title: 'Rilis catatan v2', owner: 'Nadia', status: 'Tinggi' },
      { id: 'CAT-205', title: 'Integrasi Slack webhook', owner: 'Rafi', status: 'Sedang' },
      { id: 'CAT-211', title: 'Migrasi template board', owner: 'Dina', status: 'Rendah' },
      { id: 'CAT-218', title: 'Peluncuran kampanye', owner: 'Yoga', status: 'Tinggi' },
      { id: 'CAT-224', title: 'QC checklist modul', owner: 'Sari', status: 'Sedang' },
    ]

    const pages = ['1', '2', '3', 'Berikutnya']

    return (
      <>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Judul Backlog</th>
              <th>PIC</th>
              <th>Prioritas</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.title}</td>
                <td>{row.owner}</td>
                <td>
                  <span className={`table-chip chip-${row.status.toLowerCase()}`}>{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-pagination">
          <span>Menampilkan 1-5 dari 18 backlog</span>
          <div className="pagination-buttons">
            {pages.map((page) => (
              <button
                type="button"
                key={page}
                className={`pagination-btn ${page === '1' ? 'active' : ''}`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </>
    )
  }

  if (className.includes('table-pinned')) {
    const rows = [
      { team: 'Tim Produksi', active: 12, done: 28, review: 4, blocked: 1, progress: 76 },
      { team: 'Tim Marketing', active: 9, done: 18, review: 5, blocked: 0, progress: 63 },
      { team: 'Tim Support', active: 7, done: 24, review: 2, blocked: 2, progress: 58 },
      { team: 'Tim Riset', active: 5, done: 14, review: 1, blocked: 1, progress: 45 },
      { team: 'Tim Mobile', active: 11, done: 20, review: 3, blocked: 2, progress: 70 },
    ]

    const summary = rows.reduce(
      (acc, row) => ({
        active: acc.active + row.active,
        done: acc.done + row.done,
        review: acc.review + row.review,
        blocked: acc.blocked + row.blocked,
      }),
      { active: 0, done: 0, review: 0, blocked: 0 },
    )

    return (
      <div className="table-pinned-wrapper">
        <div className="table-pinned-scroll">
          <table>
            <thead>
              <tr>
                <th className="pinned-col">Tim</th>
                <th>Task Aktif</th>
                <th>Task Selesai</th>
                <th>Dalam Review</th>
                <th>Blokir</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const avatarInitial = (row.team.split(' ').pop() || row.team).charAt(0)

                return (
                  <tr key={row.team}>
                    <td className="pinned-col">
                      <div className="pinned-team">
                        <span className="team-avatar">{avatarInitial}</span>
                        <span>{row.team}</span>
                      </div>
                    </td>
                    <td>{row.active}</td>
                    <td>{row.done}</td>
                    <td>{row.review}</td>
                    <td>
                      <span className={`pinned-badge ${row.blocked ? 'badge-alert' : 'badge-safe'}`}>
                        {row.blocked ? `${row.blocked} issue` : '0 issue'}
                      </span>
                    </td>
                    <td>
                      <div className="pinned-progress">
                        <div style={{ width: `${row.progress}%` }} />
                      </div>
                      <span className="progress-label">{row.progress}%</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="pinned-summary">
                <td className="pinned-col">Total</td>
                <td>{summary.active}</td>
                <td>{summary.done}</td>
                <td>{summary.review}</td>
                <td>{summary.blocked}</td>
                <td>
                  <div className="summary-note">Dipantau otomatis</div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    )
  }

  return null
}
