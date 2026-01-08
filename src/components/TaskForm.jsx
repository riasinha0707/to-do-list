import { useEffect, useState } from 'react'
import { FiCalendar, FiCheckCircle, FiEdit3, FiPlusCircle } from 'react-icons/fi'

const emptyTask = {
  title: '',
  description: '',
  due_date: '',
  status: 'pending',
}

export default function TaskForm({ initialTask, onSave, onCancel, submitting }) {
  const [form, setForm] = useState(initialTask || emptyTask)

  useEffect(() => {
    setForm(initialTask || emptyTask)
  }, [initialTask])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(form)
  }

  const isEditing = Boolean(initialTask?.id)

  return (
    <form className="card form task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label className="input-label">
          <span>Title *</span>
          <input
            name="title"
            type="text"
            required
            value={form.title}
            onChange={handleChange}
            placeholder="What do you need to do?"
          />
        </label>
      </div>

      <div className="form-row">
        <label className="input-label">
          <span>Description</span>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Optional details"
            rows={3}
          />
        </label>
      </div>

      <div className="form-grid">
        <label className="input-label">
          <span>Due date</span>
          <div className="input-with-icon">
            <FiCalendar />
            <input
              type="date"
              name="due_date"
              value={form.due_date || ''}
              onChange={handleChange}
            />
          </div>
        </label>

        <label className="input-label">
          <span>Status</span>
          <div className="input-with-icon">
            <FiCheckCircle />
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </label>
      </div>

      <div className="form-actions">
        <button className="btn primary" type="submit" disabled={submitting}>
          {isEditing ? (
            <>
              <FiEdit3 />
              {submitting ? 'Updating...' : 'Update task'}
            </>
          ) : (
            <>
              <FiPlusCircle />
              {submitting ? 'Adding...' : 'Add task'}
            </>
          )}
        </button>
        {isEditing && (
          <button
            className="btn ghost"
            type="button"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}


