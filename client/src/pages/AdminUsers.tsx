import { useEffect, useState } from 'react'
import { api } from '../api'

type User = { id: string; name: string; email: string; role: 'admin' | 'member' }

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState('')

  async function load() {
    try {
      const res = await api.get('/users')
      setUsers(res.data.users.map((u: any) => ({ id: u._id, name: u.name, email: u.email, role: u.role })))
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load users (admin only)')
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function changeRole(id: string, role: 'admin' | 'member') {
    await api.patch(`/users/${id}/role`, { role })
    load()
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Users (Admin)</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} — {u.email} — {u.role}
            {u.role === 'member' ? (
              <button onClick={() => changeRole(u.id, 'admin')}>Promote</button>
            ) : (
              <button onClick={() => changeRole(u.id, 'member')}>Demote</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}


