import { useEffect, useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import useDatabaseStore from "../state/useDatabaseStore"

const HOME_TABS = [
  { key: "auth", labelKey: "home.tabs.auth" },
  { key: "personal", labelKey: "home.tabs.personal" },
  { key: "create", labelKey: "home.tabs.create" },
]

const KNOWN_STATUSES = ["completed", "in_progress", "pending", "overdue"]

function formatDate(value, locale) {
  if (!value) return ""
  try {
    return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
      dateStyle: "medium",
    }).format(new Date(value))
  } catch (error) {
    return value
  }
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const initialize = useDatabaseStore((state) => state.initialize)
  const ready = useDatabaseStore((state) => state.ready)
  const loading = useDatabaseStore((state) => state.loading)
  const getTodosByUser = useDatabaseStore((state) => state.getTodosByUser)
  const getCompletionStats = useDatabaseStore((state) => state.getCompletionStats)
  const addTodo = useDatabaseStore((state) => state.addTodo)
  const login = useDatabaseStore((state) => state.login)
  const logoutStore = useDatabaseStore((state) => state.logout)
  const authError = useDatabaseStore((state) => state.authError)
  const currentUser = useDatabaseStore((state) => state.currentUser)
  const dataVersion = useDatabaseStore((state) => state.dataVersion)

  const [activeTab, setActiveTab] = useState("auth")
  const [newTodo, setNewTodo] = useState({ title: "", description: "", dueDate: "" })
  const [submissionMessage, setSubmissionMessage] = useState("")
  const [loginForm, setLoginForm] = useState({ email: "", password: "" })
  const [authTab, setAuthTab] = useState("login")

  useEffect(() => {
    initialize()
  }, [initialize])

  const selectedUserId = currentUser?.id ?? null

  const todos = useMemo(() => {
    if (!ready || !selectedUserId) return []
    return getTodosByUser(selectedUserId)
  }, [ready, getTodosByUser, selectedUserId, dataVersion])

  const completionStats = useMemo(() => {
    if (!ready || !selectedUserId) return []
    return getCompletionStats(selectedUserId)
  }, [ready, getCompletionStats, selectedUserId, dataVersion])

  const homeTabs = useMemo(() => HOME_TABS.map((tab) => ({ ...tab, label: t(tab.labelKey) })), [t])

  const handleInputChange = (field, value) => {
    setNewTodo((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCreateTodo = (event) => {
    event.preventDefault()
    if (!currentUser) {
      setSubmissionMessage(t("home.notifications.loginRequired"))
      return
    }

    if (!newTodo.title.trim()) {
      setSubmissionMessage(t("home.notifications.titleRequired"))
      return
    }

    const dueDate = newTodo.dueDate ? new Date(newTodo.dueDate).toISOString() : null
    const description = newTodo.description.trim()

    addTodo({
      userId: selectedUserId,
      title: newTodo.title.trim(),
      description,
      dueDate,
    })

    setSubmissionMessage(t("home.notifications.createSuccess"))
    setNewTodo({ title: "", description: "", dueDate: "" })
  }

  const handleLogin = (event) => {
    event.preventDefault()
    const success = login({ email: loginForm.email, password: loginForm.password })
    if (success) {
      setActiveTab("personal")
      setAuthTab("login")
      setSubmissionMessage("")
    }
  }

  const handleLogout = () => {
    logoutStore()
    setAuthTab("login")
  }

  const selectAuthTab = (tabKey) => {
    setAuthTab(tabKey)
  }

  const statusLabel = (status) => {
    if (!KNOWN_STATUSES.includes(status)) return status
    return t(`home.status.${status}`)
  }

  const renderAuthTab = () => (
    <div className="auth-tabs-layout home-auth-panel">
      <div className="auth-tab-header" role="tablist">
        <button
          type="button"
          className={`auth-tab${authTab === "login" ? " active" : ""}`}
          onClick={() => selectAuthTab("login")}
          role="tab"
          aria-selected={authTab === "login"}
          aria-controls="home-auth-login"
          id="home-auth-tab-login"
        >
          {t("home.auth.loginTab")}
        </button>
        <button
          type="button"
          className={`auth-tab${authTab === "register" ? " active" : ""}`}
          onClick={() => selectAuthTab("register")}
          role="tab"
          aria-selected={authTab === "register"}
          aria-controls="home-auth-register"
          id="home-auth-tab-register"
        >
          {t("home.auth.registerTab")}
        </button>
      </div>
      <div className="auth-tab-body auth-tab-preview-body">
        <div
          className={`auth-tab-form${authTab === "login" ? " is-active" : ""}`}
          id="home-auth-login"
          role="tabpanel"
          aria-labelledby="home-auth-tab-login"
          hidden={authTab !== "login"}
        >
          {currentUser ? (
            <div className="auth-info-card">
              <div>
                <span>{t("home.auth.loggedIn")}</span>
                <strong>{currentUser.name}</strong>
                <span className="auth-info-email">{currentUser.email}</span>
              </div>
              <button type="button" className="btn-sample btn-minimal" onClick={handleLogout}>
                {t("home.auth.logout")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin}>
              <h4>{t("home.auth.loginTitle")}</h4>
              <p>{t("home.auth.loginSubtitle")}</p>
              <label className="label-sample label-end auth-field">
                <input
                  type="email"
                  placeholder={t("home.auth.fields.emailPlaceholder")}
                  value={loginForm.email}
                  onChange={(event) => setLoginForm((prev) => ({ ...prev, email: event.target.value }))}
                  required
                />
                <span>{t("home.auth.fields.emailLabel")}</span>
              </label>
              <label className="label-sample label-end auth-field">
                <input
                  type="password"
                  placeholder="********"
                  value={loginForm.password}
                  onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))}
                  required
                />
                <span>{t("home.auth.fields.passwordLabel")}</span>
              </label>
              <div className="auth-actions">
                <label className="auth-checkbox">
                  <input type="checkbox" defaultChecked />
                  <span>{t("home.auth.rememberMe")}</span>
                </label>
                <a href="#">{t("home.auth.forgotPassword")}</a>
              </div>
              {authError && <p className="home-error">{authError}</p>}
              <button type="submit" className="btn-sample btn-outline-neon">
                {t("home.auth.loginButton")}
              </button>
            </form>
          )}
        </div>
        <div
          className={`auth-tab-form ghost${authTab === "register" ? " is-active" : ""}`}
          id="home-auth-register"
          role="tabpanel"
          aria-labelledby="home-auth-tab-register"
          hidden={authTab !== "register"}
        >
          <h4>{t("home.auth.registerTitle")}</h4>
          <p>{t("home.auth.registerSubtitle")}</p>
          <label className="label-sample label-floating auth-field">
            <input type="text" placeholder=" " />
            <span>{t("home.auth.fields.teamLabel")}</span>
          </label>
          <label className="label-sample label-floating auth-field">
            <input type="email" placeholder=" " />
            <span>{t("home.auth.fields.emailLabel")}</span>
          </label>
          <label className="label-sample label-end auth-field">
            <input type="password" placeholder=" ********" />
            <span>{t("home.auth.fields.passwordLabel")}</span>
          </label>
          <button type="button" className="btn-sample btn-border-dashed">
            {t("home.auth.registerButton")}
          </button>
        </div>
      </div>
    </div>
  )

  const renderPersonalTab = () => (
    <div className="home-panel home-personal-panel">
      <header className="home-panel-header">
        <h4>{t("home.personal.heading")}</h4>
        <p>
          {t("home.personal.description", {
            name: currentUser ? currentUser.name : t("home.personal.guestName"),
          })}
        </p>
      </header>
      {!currentUser ? (
        <p className="home-empty">{t("home.personal.loginPrompt")}</p>
      ) : (
        <>
          <div className="home-actions">
            <button type="button" className="btn-sample btn-minimal" onClick={handleLogout}>
              {t("home.auth.logout")}
            </button>
          </div>
          <section className="home-stats-grid">
            {completionStats.length === 0 ? (
              <p className="home-empty">{t("home.personal.noStats")}</p>
            ) : (
              completionStats.map((stat) => (
                <div key={stat.status} className="home-stat-card">
                  <span className="home-stat-label">{statusLabel(stat.status)}</span>
                  <strong>{stat.total}</strong>
                </div>
              ))
            )}
          </section>
          <section className="home-todo-list">
            {loading && <p className="home-empty">{t("home.personal.loading")}</p>}
            {!loading && todos.length === 0 && <p className="home-empty">{t("home.personal.noTodos")}</p>}
            {!loading &&
              todos.map((todo) => (
                <article key={todo.id} className="home-todo-card">
                  <header>
                    <h5>{todo.title}</h5>
                    <span className={`home-status status-${todo.status}`}>{statusLabel(todo.status)}</span>
                  </header>
                  <p className="home-todo-description">{todo.description}</p>
                  <footer>
                    <span>
                      {t("home.todo.createdLabel")}: {formatDate(todo.created_at, i18n.language)}
                    </span>
                    <span>
                      {t("home.todo.dueLabel")}: {todo.due_date ? formatDate(todo.due_date, i18n.language) : t("home.todo.noDue")}
                    </span>
                  </footer>
                </article>
              ))}
          </section>
        </>
      )}
    </div>
  )

  const renderCreateTab = () => (
    <form className="home-panel home-create-form" onSubmit={handleCreateTodo}>
      <header className="home-panel-header">
        <h4>{t("home.create.heading")}</h4>
        <p>{t("home.create.description")}</p>
      </header>
      {!currentUser && (
        <NeutralAlert title={t("home.alerts.loginTitle")} message={t("home.alerts.loginMessage")} />
      )}
      <label className="input-sample input-text-basic auth-field">
        {t("home.create.titleLabel")}
        <input
          type="text"
          placeholder={t("home.create.titlePlaceholder")}
          value={newTodo.title}
          onChange={(event) => handleInputChange("title", event.target.value)}
        />
      </label>
      <label className="label-sample label-floating auth-field">
        <textarea
          rows="3"
          placeholder=" "
          value={newTodo.description}
          onChange={(event) => handleInputChange("description", event.target.value)}
        />
        <span>{t("home.create.descriptionLabel")}</span>
      </label>
      <label className="label-sample label-date auth-field">
        {t("home.create.dueLabel")}
        <input
          type="date"
          value={newTodo.dueDate}
          onChange={(event) => handleInputChange("dueDate", event.target.value)}
        />
      </label>
      <button type="submit" className="btn-sample btn-gradient home-submit">
        {t("home.create.submitButton")}
      </button>
      {submissionMessage && <p className="home-submission-msg">{submissionMessage}</p>}
    </form>
  )

  const renderActiveTab = () => {
    switch (activeTab) {
      case "auth":
        return renderAuthTab()
      case "personal":
        return renderPersonalTab()
      case "create":
        return renderCreateTab()
      default:
        return null
    }
  }

  return (
    <section className="component-section home-section">
      <header className="home-header">
        <h2 className="component-heading">{t("home.heading")}</h2>
        <p className="component-description">{t("home.description")}</p>
      </header>

      <nav className="home-tab-nav tabs-sample tabs-lift">
        {homeTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`home-tab-trigger${tab.key === activeTab ? ' is-active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="home-tab-panel">{renderActiveTab()}</div>
    </section>
  )
}

function NeutralAlert({ title, message }) {
  return (
    <div className="alert-sample alert-info home-inline-alert" role="alert">
      <div className="alert-icon" aria-hidden="true">
        <span>?</span>
      </div>
      <div className="alert-body">
        <strong>{title}</strong>
        <p>{message}</p>
      </div>
    </div>
  )
}
