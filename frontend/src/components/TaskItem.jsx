function formatDate(value) {
  if (!value) return 'Just now'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Just now'
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <article className={`task-card ${task.completed ? 'is-completed' : ''}`}>
      <div className="task-card-top">
        <span className={`priority-badge priority-${task.priority || 'medium'}`}>
          <span className="priority-dot" />
          {task.priority || 'medium'} priority
        </span>
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>

      <div className="task-card-content">
        <button
          type="button"
          className={`completion-control ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? 'Mark task as pending' : 'Mark task as completed'}
          title={task.completed ? 'Mark as pending' : 'Mark as completed'}
        >
          {task.completed ? '✓' : ''}
        </button>
        <div className="task-copy">
          <h3>{task.title}</h3>
          <p>{task.description || 'No description added.'}</p>
        </div>
      </div>

      <div className="task-card-bottom">
        <span className={`status-label ${task.completed ? 'done' : ''}`}>
          {task.completed ? 'Completed' : 'In progress'}
        </span>
        <div className="task-actions">
          <button type="button" className="icon-button" onClick={() => onEdit(task)} aria-label="Edit task" title="Edit">✎</button>
          <button type="button" className="icon-button delete-button" onClick={() => onDelete(task)} aria-label="Delete task" title="Delete">⌫</button>
        </div>
      </div>
    </article>
  )
}