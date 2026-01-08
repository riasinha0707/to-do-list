import { FiCheck, FiEdit2, FiTrash2, FiClock } from 'react-icons/fi'

export default function TaskList({ tasks, onToggle, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="card">Loading tasks...</div>
  }

  if (!tasks.length) {
    return <div className="card empty">No tasks yet. Add your first one!</div>
  }

  return (
    <div className="task-list">
      {tasks.map((task) => {
        const isDone = task.status === 'completed'
        return (
          <div
            key={task.id}
            className={`task-card card ${isDone ? 'completed' : ''}`}
          >
            <div className="task-main">
              <div className="task-title-row">
                <button
                  className={`status-pill ${isDone ? 'done' : 'pending'}`}
                  onClick={() => onToggle(task)}
                  title={isDone ? 'Mark as pending' : 'Mark as done'}
                >
                  <FiCheck />
                </button>
                <div>
                  <p className="task-title">{task.title}</p>
                  {task.description && (
                    <p className="task-desc">{task.description}</p>
                  )}
                </div>
              </div>

              <div className="task-meta">
                {task.due_date && (
                  <span className="due-date">
                    <FiClock />
                    Due {task.due_date}
                  </span>
                )}
              </div>
            </div>

            <div className="task-actions">
              <button className="icon-btn" onClick={() => onEdit(task)}>
                <FiEdit2 />
              </button>
              <button className="icon-btn danger" onClick={() => onDelete(task)}>
                <FiTrash2 />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}


