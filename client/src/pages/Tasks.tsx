import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

type Task = {
  _id: string
  title: string
  description?: string
  status: 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  tags?: string[]
}

export default function Tasks() {
  const [items, setItems] = useState<Task[]>([])
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [totalPages, setTotalPages] = useState(1)
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [stats, setStats] = useState<any>(null)

  const query = useMemo(() => ({ page, limit, q, status, priority }), [page, limit, q, status, priority])

  useEffect(() => {
    const params = new URLSearchParams()
    Object.entries(query).forEach(([k, v]) => {
      if (v) params.set(k, String(v))
    })
    api.get(`/tasks?${params.toString()}`).then((res) => {
      setItems(res.data.items)
      setTotalPages(res.data.totalPages)
    })
    api.get('/stats/overview').then((res) => setStats(res.data))
  }, [query.page, query.limit, query.q, query.status, query.priority])

  return (
    <div style={{ padding: 16 }}>
      <h2>Tasks</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={() => setPage(1)}>Apply</button>
      </div>

      {stats && (
        <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
          <div>Overdue: {stats.overdue}</div>
          <div>Todo: {stats.byStatus?.['todo'] || 0}</div>
          <div>In-Progress: {stats.byStatus?.['in-progress'] || 0}</div>
          <div>Done: {stats.byStatus?.['done'] || 0}</div>
        </div>
      )}

      <ul>
        {items.map((t) => (
          <li key={t._id}>
            <Link to={`/tasks/${t._id}`}>{t.title}</Link> — {t.status} — {t.priority}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>
    </div>
  )
}


