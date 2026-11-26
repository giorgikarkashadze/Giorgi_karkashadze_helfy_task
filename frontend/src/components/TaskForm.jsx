import { useEffect, useState } from 'react'

const emptyForm = {
  title: '',
  description: '',
  completed: false,
  priority: 'medium',
}

export default function TaskForm({ editingTask, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(emptyForm)
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    setForm(editingTask ? {
      title: editingTask.title || '',
      description: editingTask.description || '',
      priority: editingTask.priority || 'medium',
    } : emptyForm)
    setValidationError('')
  }, [editingTask])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const title = form.title.trim()

    if (!title) {
      setValidationError('Please enter a task title.')
      return
    }

    setValidationError('')
    await onSubmit({ ...form, title, description: form.description.trim() })
    if (!editingTask) setForm(emptyForm)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">{editingTask ? 'MAKE CHANGES' : 'GET IT OUT OF YOUR HEAD'}</span>
          <h2>{editingTask ? 'Edit task' : 'Create a task'}</h2>
        </div>
        {editingTask && (
          <button className="text-button" type="button" onClick={onCancel}>Cancel edit</button>
        )}
      </div>

      <label className="field-label" htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        name="title"
        value={form.title}
        onChange={updateField}
        placeholder="What needs to get done?"
        maxLength={100}
        required
      />

      <label className="field-label" htmlFor="task-description">Description <span>(optional)</span></label>
      <textarea
        id="task-description"
        name="description"
        value={form.description}
        onChange={updateField}
        placeholder="Add a few details..."
        rows="3"
        maxLength={500}
      />

      <label className="field-label" htmlFor="task-priority">Priority</label>
      <select id="task-priority" name="priority" value={form.priority} onChange={updateField}>
        <option value="low">Low priority</option>
        <option value="medium">Medium priority</option>
        <option value="high">High priority</option>
      </select>

      {validationError && <p className="form-error">{validationError}</p>}

      <button className="primary-button submit-button" type="submit" disabled={submitting}>
        {submitting ? 'Saving...' : editingTask ? 'Save changes' : '＋ Add task'}
      </button>
    </form>
  )
}