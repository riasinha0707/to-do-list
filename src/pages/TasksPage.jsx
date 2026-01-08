import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import BottomNav from '../components/BottomNav'

const emptyTask = {
  title: '',
  description: '',
  due_date: '',
  status: 'pending',
}

export default function TasksPage() {
  const { user, signOut } = useAuth()
  const [tasks, setTasks] = useState([])
  const [activeTask, setActiveTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const fetchTasks = async () => {
    setLoading(true)
    setError('')
    const { data, error: fetchError } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('due_date', { nullsFirst: true })
      .order('inserted_at', { ascending: false })

    if (fetchError) {
      setError(fetchError.message)
    } else {
      setTasks(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    if (user) {
      fetchTasks()
    }
  }, [user])

  const handleSave = async (form) => {
    if (!form.title.trim()) {
      setError('Title is required.')
      return
    }
    setSaving(true)
    setError('')

    const payload = {
      title: form.title.trim(),
      description: form.description?.trim() || null,
      due_date: form.due_date || null,
      status: form.status || 'pending',
    }

    const isEditing = Boolean(activeTask?.id)

    const { error: upsertError } = isEditing
      ? await supabase
          .from('tasks')
          .update(payload)
          .eq('id', activeTask.id)
          .eq('user_id', user.id)
      : await supabase.from('tasks').insert([{ ...payload, user_id: user.id }])

    if (upsertError) {
      setError(upsertError.message)
    } else {
      setActiveTask(null)
      setSaving(false)
      fetchTasks()
      return
    }
    setSaving(false)
  }

  const handleToggle = async (task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed'
    const { error: toggleError } = await supabase
      .from('tasks')
      .update({ status: nextStatus })
      .eq('id', task.id)
      .eq('user_id', user.id)

    if (toggleError) {
      setError(toggleError.message)
    } else {
      fetchTasks()
    }
  }

  const handleDelete = async (task) => {
    const { error: deleteError } = await supabase
      .from('tasks')
      .delete()
      .eq('id', task.id)
      .eq('user_id', user.id)

    if (deleteError) {
      setError(deleteError.message)
    } else {
      fetchTasks()
    }
  }

  const startNewTask = () => {
    setActiveTask(null)
    setError('')
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h2>Your tasks</h2>
        </div>
        <div className="user-email">{user?.email}</div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <TaskForm
        initialTask={activeTask || emptyTask}
        onSave={handleSave}
        onCancel={() => setActiveTask(null)}
        submitting={saving}
      />

      <TaskList
        tasks={tasks}
        loading={loading}
        onToggle={handleToggle}
        onEdit={(task) => setActiveTask(task)}
        onDelete={handleDelete}
      />

      <BottomNav onAdd={startNewTask} onLogout={signOut} />
    </div>
  )
}


