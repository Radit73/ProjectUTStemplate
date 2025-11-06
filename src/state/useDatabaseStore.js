import { create } from 'zustand'
import initSqlJs from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import seedData from '../data/db.json'

const STORAGE_KEY = 'catatan-db-snapshot'

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_settings (
  user_id INTEGER PRIMARY KEY,
  language TEXT NOT NULL,
  theme TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_at TEXT NOT NULL,
  due_date TEXT,
  status TEXT NOT NULL,
  completed_at TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
`

function getRows(stmt) {
  const rows = []
  while (stmt.step()) {
    rows.push(stmt.getAsObject())
  }
  stmt.free()
  return rows
}

const useDatabaseStore = create((set, get) => ({
  db: null,
  loading: false,
  error: null,
  authError: null,
  ready: false,
  currentUser: null,
  dataVersion: 0,

  initialize: async () => {
    if (get().db || get().loading) return

    set({ loading: true, error: null })

    try {
      const SQL = await initSqlJs({ locateFile: () => wasmUrl })
      const snapshot = getSnapshot()
      let db

      if (snapshot) {
        db = new SQL.Database(snapshot)
      } else {
        db = new SQL.Database()
        db.exec(SCHEMA)

        db.run('DELETE FROM user_settings')
        db.run('DELETE FROM todos')
        db.run('DELETE FROM users')

        const insertUser = db.prepare(
          'INSERT INTO users (id, name, email, password, role, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        )
        seedData.users.forEach((user) => {
          insertUser.run([user.id, user.name, user.email, user.password, user.role, user.createdAt])
        })
        insertUser.free()

        const insertSettings = db.prepare(
          'INSERT INTO user_settings (user_id, language, theme) VALUES (?, ?, ?)',
        )
        seedData.userSettings.forEach((pref) => {
          insertSettings.run([pref.userId, pref.language, pref.theme])
        })
        insertSettings.free()

        const insertTodo = db.prepare(
          `INSERT INTO todos
            (id, user_id, title, description, created_at, due_date, status, completed_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        seedData.todos.forEach((todo) => {
          insertTodo.run([
            todo.id,
            todo.userId,
            todo.title,
            todo.description ?? '',
            todo.createdAt,
            todo.dueDate,
            todo.status,
            todo.completedAt,
          ])
        })
        insertTodo.free()
        persistSnapshot(db)
      }

      set({
        db,
        loading: false,
        ready: true,
        currentUser: null,
        authError: null,
        dataVersion: Date.now(),
      })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : String(error), loading: false })
    }
  },

  login: ({ email, password }) => {
    const db = get().db
    if (!db) return false
    const normalizedEmail = email.trim().toLowerCase()
    const stmt = db.prepare('SELECT * FROM users WHERE LOWER(email) = ?')
    stmt.bind([normalizedEmail])
    const rows = getRows(stmt)
    const user = rows[0]
    if (!user) {
      set({ authError: 'Email tidak ditemukan.' })
      return false
    }
    if (user.password !== password) {
      set({ authError: 'Password salah.' })
      return false
    }
    set({ currentUser: user, authError: null })
    return true
  },

  logout: () => {
    set({ currentUser: null, authError: null })
  },

  getUserPreferences: (userId) => {
    const db = get().db
    if (!db || !userId) return null
    const stmt = db.prepare('SELECT * FROM user_settings WHERE user_id = ?')
    stmt.bind([userId])
    const rows = getRows(stmt)
    return rows[0] ?? null
  },

  setUserPreferences: (userId, updates) => {
    const db = get().db
    if (!db || !userId) return
    const current = get().getUserPreferences(userId)
    const next = {
      language: updates.language ?? current?.language ?? 'id',
      theme: updates.theme ?? current?.theme ?? 'light',
    }
    db.run(
      `
      INSERT INTO user_settings (user_id, language, theme)
      VALUES (?, ?, ?)
      ON CONFLICT(user_id) DO UPDATE SET language = excluded.language, theme = excluded.theme
    `,
      [userId, next.language, next.theme],
    )
    persistSnapshot(db)
    set((state) => ({ ...state, dataVersion: state.dataVersion + 1 }))
  },

  getTodosByUser: (userId) => {
    const db = get().db
    if (!db || !userId) return []
    const stmt = db.prepare(
      'SELECT * FROM todos WHERE user_id = ? ORDER BY datetime(created_at) DESC',
    )
    stmt.bind([userId])
    return getRows(stmt)
  },

  getTodosWithoutDue: () => {
    const db = get().db
    if (!db) return []
    const stmt = db.prepare(
      `
        SELECT
          t.id,
          t.user_id,
          t.title,
          t.description,
          t.created_at,
          t.due_date,
          t.status,
          t.completed_at,
          u.name AS owner_name,
          u.email AS owner_email
        FROM todos t
        LEFT JOIN users u ON u.id = t.user_id
        WHERE t.due_date IS NULL
        ORDER BY datetime(t.created_at) DESC
      `,
    )
    return getRows(stmt).map((row) => ({
      id: Number(row.id),
      userId: Number(row.user_id),
      title: row.title,
      description: row.description ?? '',
      createdAt: row.created_at,
      dueDate: row.due_date,
      status: row.status,
      completedAt: row.completed_at,
      ownerName: row.owner_name ?? 'Pengguna',
      ownerEmail: row.owner_email ?? '',
    }))
  },

  getAllUsers: () => {
    const db = get().db
    if (!db) return []
    const stmt = db.prepare(
      `
        SELECT id, name, email, role, created_at
        FROM users
        ORDER BY datetime(created_at) ASC
      `,
    )
    return getRows(stmt).map((row) => ({
      id: Number(row.id),
      name: row.name,
      email: row.email,
      role: row.role,
      createdAt: row.created_at,
    }))
  },

  deleteTodo: (todoId) => {
    const db = get().db
    if (!db || !todoId) return
    const stmt = db.prepare('DELETE FROM todos WHERE id = ?')
    stmt.run([todoId])
    stmt.free()
    persistSnapshot(db)
    set((state) => ({ ...state, dataVersion: state.dataVersion + 1 }))
  },

  deleteUser: (userId) => {
    const db = get().db
    if (!db || !userId) return
    db.run('DELETE FROM user_settings WHERE user_id = ?', [userId])
    db.run('DELETE FROM todos WHERE user_id = ?', [userId])
    db.run('DELETE FROM users WHERE id = ?', [userId])
    persistSnapshot(db)
    set((state) => {
      const isCurrent = state.currentUser?.id === userId
      return {
        ...state,
        currentUser: isCurrent ? null : state.currentUser,
        authError: isCurrent ? null : state.authError,
        dataVersion: state.dataVersion + 1,
      }
    })
  },

  getMonthlyPostingStats: ({ year, userId } = {}) => {
    const db = get().db
    if (!db) return []
    const params = []
    let query = `
      SELECT strftime('%Y', created_at) AS year,
             strftime('%m', created_at) AS month,
             COUNT(*) AS total
      FROM todos
    `
    const clauses = []
    if (year) {
      clauses.push("strftime('%Y', created_at) = ?")
      params.push(String(year))
    }
    if (userId) {
      clauses.push('user_id = ?')
      params.push(userId)
    }
    if (clauses.length) {
      query += ` WHERE ${clauses.join(' AND ')}`
    }
    query += ' GROUP BY year, month ORDER BY month ASC'

    const stmt = db.prepare(query, params)
    return getRows(stmt).map((row) => ({
      year: Number(row.year),
      month: Number(row.month),
      total: Number(row.total),
    }))
  },

  getCompletionStats: (userId) => {
    const db = get().db
    if (!db || !userId) return []
    const stmt = db.prepare(
      `
        SELECT status, COUNT(*) AS total
        FROM todos
        WHERE user_id = ?
        GROUP BY status
      `,
      [userId],
    )
    return getRows(stmt).map((row) => ({
      status: row.status,
      total: Number(row.total),
    }))
  },

  getTodoDueSummary: (userId) => {
    const db = get().db
    if (!db || !userId) return { withDue: 0, withoutDue: 0 }
    const stmt = db.prepare(
      `
        SELECT
          SUM(CASE WHEN due_date IS NOT NULL THEN 1 ELSE 0 END) AS with_due,
          SUM(CASE WHEN due_date IS NULL THEN 1 ELSE 0 END) AS without_due
        FROM todos
        WHERE user_id = ?
      `,
      [userId],
    )
    const row = getRows(stmt)[0] ?? { with_due: 0, without_due: 0 }
    return {
      withDue: Number(row.with_due) || 0,
      withoutDue: Number(row.without_due) || 0,
    }
  },

  addTodo: ({ userId, title, description = '', dueDate = null }) => {
    const db = get().db
    const effectiveUserId = userId ?? get().currentUser?.id
    if (!db || !effectiveUserId) return null
    const stmt = db.prepare(
      `
        INSERT INTO todos (user_id, title, description, created_at, due_date, status)
        VALUES (?, ?, ?, ?, ?, 'pending')
      `,
    )
    const createdAt = new Date().toISOString()
    stmt.run([effectiveUserId, title, description, createdAt, dueDate])
    stmt.free()

    persistSnapshot(db)
    set((state) => ({ ...state, dataVersion: state.dataVersion + 1 }))
    const rows = getRows(db.prepare('SELECT last_insert_rowid() AS id'))
    return rows[0]?.id ?? null
  },

  updateTodoStatus: ({ todoId, status, completedAt = null }) => {
    const db = get().db
    if (!db) return
    const stmt = db.prepare(
      `
        UPDATE todos
        SET status = ?, completed_at = ?
        WHERE id = ?
      `,
    )
    stmt.run([status, completedAt, todoId])
    stmt.free()
    persistSnapshot(db)
    set((state) => ({ ...state, dataVersion: state.dataVersion + 1 }))
  },
}))

export default useDatabaseStore

function getSnapshot() {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    return base64ToUint8Array(stored)
  } catch {
    return null
  }
}

function persistSnapshot(db) {
  if (typeof window === 'undefined' || !db) return
  try {
    const bytes = db.export()
    const encoded = uint8ArrayToBase64(bytes)
    window.localStorage.setItem(STORAGE_KEY, encoded)
  } catch {
    // ignored
  }
}

function uint8ArrayToBase64(bytes) {
  let binary = ''
  const len = bytes.byteLength
  const chunkSize = 0x8000
  for (let i = 0; i < len; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize)
    binary += String.fromCharCode.apply(null, chunk)
  }
  return window.btoa(binary)
}

function base64ToUint8Array(base64) {
  const binaryString = window.atob(base64)
  const length = binaryString.length
  const bytes = new Uint8Array(length)
  for (let i = 0; i < length; i += 1) {
    bytes[i] = binaryString.charCodeAt(i)
  }
  return bytes
}



