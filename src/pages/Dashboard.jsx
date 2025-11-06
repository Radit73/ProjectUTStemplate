import { useCallback, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import useDatabaseStore from '../state/useDatabaseStore'

const DASHBOARD_LOCAL_STYLES = `
  .dashboard-gallery-scope .dashboard-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
  }

  .dashboard-gallery-scope .dashboard-card {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: 100%;
  }

  .dashboard-gallery-scope .dashboard-card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 14px;
  }

  .dashboard-gallery-scope .dashboard-card-header h3 {
    margin: 0;
    font-size: 1.05rem;
    color: #0f172a;
  }

  .dashboard-gallery-scope .dashboard-card-meta {
    display: block;
    margin-top: 6px;
    font-size: 0.83rem;
    color: #64748b;
  }

  .dashboard-gallery-scope .dashboard-status {
    display: inline-flex;
    align-items: center;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    background: rgba(148, 163, 184, 0.18);
    color: #0f172a;
    border: 1px solid transparent;
  }

  .dashboard-gallery-scope .dashboard-status.status-completed {
    background: rgba(34, 197, 94, 0.18);
    border-color: rgba(34, 197, 94, 0.24);
    color: #15803d;
  }

  .dashboard-gallery-scope .dashboard-status.status-in_progress {
    background: rgba(59, 130, 246, 0.18);
    border-color: rgba(59, 130, 246, 0.24);
    color: #1d4ed8;
  }

  .dashboard-gallery-scope .dashboard-status.status-pending {
    background: rgba(251, 191, 36, 0.22);
    border-color: rgba(245, 158, 11, 0.28);
    color: #92400e;
  }

  .dashboard-gallery-scope .dashboard-status.status-overdue {
    background: rgba(248, 113, 113, 0.22);
    border-color: rgba(220, 38, 38, 0.28);
    color: #b91c1c;
  }

  .dashboard-gallery-scope .dashboard-card-body {
    margin: 0;
    color: #1f2937;
    font-size: 0.92rem;
    line-height: 1.55;
  }

  .dashboard-gallery-scope .dashboard-card-body--empty {
    color: #94a3b8;
    font-style: italic;
  }

  .dashboard-gallery-scope .dashboard-card-footer {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .dashboard-gallery-scope .dashboard-card-meta-block {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.82rem;
    color: #64748b;
  }

  .dashboard-gallery-scope .dashboard-card-id {
    font-weight: 600;
    letter-spacing: 0.05em;
    color: #0f172a;
  }

  .dashboard-gallery-scope .dashboard-badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(59, 130, 246, 0.18);
    color: #1d4ed8;
    font-size: 0.75rem;
    font-weight: 600;
  }

  .dashboard-gallery-scope .dashboard-card--placeholder .dashboard-placeholder {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #475569;
  }

  .dashboard-gallery-scope .dashboard-card--placeholder strong {
    color: #0f172a;
    font-size: 0.95rem;
  }

  .dashboard-page .dashboard-action-button {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-decoration: none;
    white-space: nowrap;
  }

  .dashboard-page .dashboard-action-button:disabled,
  .dashboard-page .dashboard-action-button[aria-disabled='true'] {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  .dashboard-user-scope .dashboard-users {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 20px;
  }

  .dashboard-user-scope .dashboard-user-card {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: 100%;
  }

  .dashboard-user-scope .dashboard-user-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 14px;
  }

  .dashboard-user-scope .dashboard-user-header h3 {
    margin: 0;
    font-size: 1.02rem;
    color: #0f172a;
  }

  .dashboard-user-scope .dashboard-user-email {
    display: block;
    margin-top: 6px;
    font-size: 0.84rem;
    color: #64748b;
  }

  .dashboard-user-scope .dashboard-role-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    border: 1px solid transparent;
  }

  .dashboard-user-scope .dashboard-role-badge.is-admin {
    background: linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(59, 130, 246, 0.3));
    border-color: rgba(59, 130, 246, 0.4);
    color: #1d4ed8;
    box-shadow: 0 12px 26px rgba(59, 130, 246, 0.25);
  }

  .dashboard-user-scope .dashboard-role-badge.is-user {
    background: rgba(148, 163, 184, 0.18);
    border-color: rgba(148, 163, 184, 0.28);
    color: #475569;
  }

  .dashboard-user-scope .dashboard-user-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }

  .dashboard-user-scope .dashboard-user-joined {
    font-size: 0.82rem;
    color: #64748b;
  }

  .dashboard-user-scope .dashboard-user-card--empty .dashboard-placeholder {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #475569;
  }

  .dashboard-user-scope .dashboard-user-card--empty strong {
    color: #0f172a;
    font-size: 0.95rem;
  }

  @media (max-width: 720px) {
    .dashboard-gallery-scope .dashboard-card-header {
      flex-direction: column;
      align-items: stretch;
    }

    .dashboard-gallery-scope .dashboard-card-footer {
      flex-direction: column;
      align-items: stretch;
    }

    .dashboard-page .dashboard-action-button {
      width: 100%;
    }

    .dashboard-user-scope .dashboard-user-header {
      flex-direction: column;
      align-items: stretch;
    }

    .dashboard-user-scope .dashboard-user-footer {
      flex-direction: column;
      align-items: stretch;
    }
  }
`

export default function Dashboard() {
  const { t, i18n } = useTranslation()
  const initialize = useDatabaseStore((state) => state.initialize)
  const ready = useDatabaseStore((state) => state.ready)
  const loading = useDatabaseStore((state) => state.loading)
  const dataVersion = useDatabaseStore((state) => state.dataVersion)
  const getTodosWithoutDue = useDatabaseStore((state) => state.getTodosWithoutDue)
  const getAllUsers = useDatabaseStore((state) => state.getAllUsers)
  const deleteTodo = useDatabaseStore((state) => state.deleteTodo)
  const deleteUser = useDatabaseStore((state) => state.deleteUser)
  const currentUser = useDatabaseStore((state) => state.currentUser)

  useEffect(() => {
    initialize()
  }, [initialize])

  const statusLabels = useMemo(() => {
    const raw = t('dashboard.status.labels', { returnObjects: true })
    return raw && typeof raw === 'object' ? raw : {}
  }, [t, i18n.language])

  const dateFormatter = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(i18n.language || 'id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      })
    } catch {
      return new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      })
    }
  }, [i18n.language])

  const formatDate = useCallback(
    (value) => {
      if (!value) return t('dashboard.unknownDate')
      try {
        return dateFormatter.format(new Date(value))
      } catch {
        return value
      }
    },
    [dateFormatter, t],
  )

  const isAdmin = currentUser?.role === 'admin'

  const todos = useMemo(() => {
    if (!ready || !currentUser) return []
    return getTodosWithoutDue()
  }, [ready, getTodosWithoutDue, dataVersion, currentUser])

  const users = useMemo(() => {
    if (!ready || !isAdmin) return []
    return getAllUsers()
  }, [ready, isAdmin, getAllUsers, dataVersion])

  const totalTodos = todos.length
  const contributorCount = new Set(todos.map((todo) => todo.userId)).size
  const statusCounts = todos.reduce(
    (acc, todo) => {
      acc[todo.status] = (acc[todo.status] ?? 0) + 1
      return acc
    },
    {},
  )
  const completedCount = statusCounts.completed ?? 0
  const activeCount = (statusCounts.in_progress ?? 0) + (statusCounts.pending ?? 0)
  const latestTodo = todos[0] ?? null

  const galleryDescription = useMemo(() => {
    if (!currentUser) return t('dashboard.gallery.description.guest')
    if (totalTodos > 0) {
      return t('dashboard.gallery.description.populated', { count: totalTodos })
    }
    return t('dashboard.gallery.description.empty')
  }, [currentUser, totalTodos, t, i18n.language])

  const galleryGuestTitle = t('dashboard.gallery.guestToast.title')
  const galleryGuestMessage = t('dashboard.gallery.guestToast.message')
  const galleryLoading = t('dashboard.gallery.loading')
  const galleryEmptyTitle = t('dashboard.gallery.emptyState.title')
  const galleryEmptyMessage = t('dashboard.gallery.emptyState.message')
  const noDescriptionText = t('dashboard.gallery.noDescription')
  const latestBadgeLabel = t('dashboard.gallery.badgeNew')
  const deleteTodoLabel = t('dashboard.gallery.delete')

  const heroEyebrow = t('dashboard.hero.eyebrow')
  const heroTitle = t('dashboard.hero.title')
  const heroDescription = t('dashboard.hero.description')
  const heroActionsExplore = t('dashboard.hero.actions.explore')
  const heroActionsShare = t('dashboard.hero.actions.share')
  const recapTitle = t('dashboard.hero.recap.title')
  const recapContributors = t('dashboard.hero.recap.metrics.contributors')
  const recapCompleted = t('dashboard.hero.recap.metrics.completed')
  const recapActive = t('dashboard.hero.recap.metrics.active')

  const galleryTitle = t('dashboard.gallery.title')

  const adminTitle = t('dashboard.admin.title')
  const adminDescription = t('dashboard.admin.description')
  const adminEmptyTitle = t('dashboard.admin.empty.title')
  const adminEmptyMessage = t('dashboard.admin.empty.message')
  const deleteUserLabel = t('dashboard.admin.delete')
  const deleteDisabledTooltip = t('dashboard.admin.deleteDisabledTooltip')
  const adminJoined = useCallback(
    (date) => t('dashboard.admin.joined', { date }),
    [t],
  )

  const adminRoleLabels = useMemo(() => {
    const raw = t('dashboard.admin.role', { returnObjects: true })
    return raw && typeof raw === 'object' ? raw : {}
  }, [t, i18n.language])

  const handleDeleteTodo = useCallback(
    (todo) => {
      if (!todo) return
      const message = t('dashboard.actions.deleteTodoConfirm', { title: todo.title })
      if (window.confirm(message)) {
        deleteTodo(todo.id)
      }
    },
    [deleteTodo, t],
  )

  const handleDeleteUser = useCallback(
    (user) => {
      if (!user) return
      if (currentUser?.id === user.id) {
        window.alert(t('dashboard.actions.deleteUserSelf'))
        return
      }
      const message = t('dashboard.actions.deleteUserConfirm', {
        name: user.name,
        email: user.email,
      })
      if (window.confirm(message)) {
        deleteUser(user.id)
      }
    },
    [deleteUser, currentUser, t],
  )

  return (
    <>
      <style>{DASHBOARD_LOCAL_STYLES}</style>
      <section className="component-section dashboard-page">
      <header className="dashboard-hero hero-base hero-with-figure">
        <div className="hero-body">
          <div className="hero-copy">
            <span className="hero-eyebrow">{heroEyebrow}</span>
            <h3>{heroTitle}</h3>
            <p>{heroDescription}</p>
            <div className="hero-actions">
              <button type="button" className="btn-sample btn-outline-neon">
                {heroActionsExplore}
              </button>
              <button type="button" className="btn-sample btn-minimal">
                {heroActionsShare}
              </button>
            </div>
          </div>
          <div className="hero-figure-card" aria-hidden="true">
            <header>
              <span>{recapTitle}</span>
              <strong>{totalTodos}</strong>
            </header>
            <dl>
              <div>
                <dt>{recapContributors}</dt>
                <dd>{contributorCount}</dd>
              </div>
              <div>
                <dt>{recapCompleted}</dt>
                <dd>{completedCount}</dd>
              </div>
              <div>
                <dt>{recapActive}</dt>
                <dd>{activeCount}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <section className="dashboard-section dashboard-gallery-scope">
        <header className="dashboard-section-header">
          <h2>{galleryTitle}</h2>
          <p>{galleryDescription}</p>
        </header>

        <div className="dashboard-list alert-card-grid">
          {!currentUser && (
            <article className="alert-card dashboard-card dashboard-card--placeholder">
              <div className="dashboard-placeholder dashboard-placeholder-toast">
                <div className="toast-sample toast-info dashboard-toast" role="status" aria-live="polite">
                  <div className="toast-item">
                    <div className="toast-icon" aria-hidden="true">
                      <span>?</span>
                    </div>
                    <div className="toast-content">
                      <strong>{galleryGuestTitle}</strong>
                      <span>{galleryGuestMessage}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
          {currentUser && loading && !ready && (
            <article className="alert-card dashboard-card dashboard-card--placeholder">
              <div className="dashboard-placeholder">{galleryLoading}</div>
            </article>
          )}
          {currentUser && ready && !loading && totalTodos === 0 && (
            <article className="alert-card dashboard-card dashboard-card--placeholder">
              <div className="dashboard-placeholder">
                <strong>{galleryEmptyTitle}</strong>
                <p>{galleryEmptyMessage}</p>
              </div>
            </article>
          )}
          {currentUser &&
            todos.map((todo) => (
              <article key={todo.id} className="alert-card dashboard-card">
                <header className="dashboard-card-header">
                  <div>
                    <h3>{todo.title}</h3>
                  <span className="dashboard-card-meta">
                      {todo.ownerName} - {formatDate(todo.createdAt)}
                    </span>
                  </div>
                  <span className={`dashboard-status status-${todo.status}`}>
                    {statusLabels[todo.status] ?? todo.status}
                  </span>
                </header>
                {todo.description ? (
                  <p className="dashboard-card-body">{todo.description}</p>
                ) : (
                  <p className="dashboard-card-body dashboard-card-body--empty">
                    {noDescriptionText}
                  </p>
                )}
                <footer className="dashboard-card-footer">
                  <div className="dashboard-card-meta-block">
                    <span className="dashboard-card-id">#{todo.id.toString().padStart(3, '0')}</span>
                    {latestTodo?.id === todo.id && <span className="dashboard-badge">{latestBadgeLabel}</span>}
                  </div>
                  {isAdmin && (
                    <button
                      type="button"
                      className="btn-sample btn-animate-outline dashboard-action-button"
                      onClick={() => handleDeleteTodo(todo)}
                    >
                      {deleteTodoLabel}
                    </button>
                  )}
                </footer>
              </article>
            ))}
        </div>
      </section>

      {isAdmin && (
        <section className="dashboard-section dashboard-user-scope">
          <header className="dashboard-section-header">
            <h2>{adminTitle}</h2>
            <p>{adminDescription}</p>
          </header>
          <div className="dashboard-users">
            {users.length === 0 ? (
              <article className="alert-card dashboard-user-card dashboard-user-card--empty">
                <div className="dashboard-placeholder">
                  <strong>{adminEmptyTitle}</strong>
                  <p>{adminEmptyMessage}</p>
                </div>
              </article>
            ) : (
              users.map((user) => {
                const isCurrent = currentUser?.id === user.id
                return (
                  <article key={user.id} className="alert-card dashboard-user-card">
                    <header className="dashboard-user-header">
                      <div>
                        <h3>{user.name}</h3>
                        <span className="dashboard-user-email">{user.email}</span>
                      </div>
                      <span
                        className={`dashboard-role-badge ${
                          user.role === 'admin' ? 'is-admin' : 'is-user'
                        }`}
                      >
                        {adminRoleLabels[user.role] ?? user.role}
                      </span>
                    </header>
                    <footer className="dashboard-user-footer">
                      <span className="dashboard-user-joined">{adminJoined(formatDate(user.createdAt))}</span>
                      <button
                        type="button"
                        className="btn-sample btn-border-solid dashboard-action-button"
                        onClick={() => handleDeleteUser(user)}
                        disabled={isCurrent}
                        aria-disabled={isCurrent}
                        title={isCurrent ? deleteDisabledTooltip : ''}
                      >
                        {deleteUserLabel}
                      </button>
                    </footer>
                  </article>
                )
              })
            )}
          </div>
        </section>
      )}
      </section>
    </>
  )
}
