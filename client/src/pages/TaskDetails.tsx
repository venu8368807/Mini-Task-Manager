import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api'

export default function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState<any>(null)
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState('todo')
  const [priority, setPriority] = useState('medium')

  useEffect(() => {
    if (!id) return
    api.get(`/tasks/${id}`).then((res) => {
      setTask(res.data.task)
      setTitle(res.data.task.title)
      setStatus(res.data.task.status)
      setPriority(res.data.task.priority)
    })
  }, [id])

  async function save() {
    if (!id) return
    await api.patch(`/tasks/${id}`, { title, status, priority })
    navigate('/tasks')
  }

  async function del() {
    if (!id) return
    await api.delete(`/tasks/${id}`)
    navigate('/tasks')
  }

  if (!task) return <div style={{ padding: 16 }}>Loading...</div>

  return (
    <div style={{ padding: 16 }}>
      <h2>Edit Task</h2>
      <div>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      <div>
        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={save}>Save</button>
        <button onClick={del}>Delete</button>
      </div>
    </div>
  )
}


