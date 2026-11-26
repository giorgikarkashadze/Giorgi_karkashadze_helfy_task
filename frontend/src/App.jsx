import { useEffect, useMemo, useState } from 'react'
import TaskFilter from './components/TaskFilter'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { taskService } from './services/taskService'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    setLoading(true)
    setError('')
    try {
      const result = await taskService.getAll()
      setTasks(Array.isArray(result) ? result : result?.tasks || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    if (filter === 'pending') return tasks.filter((task) => !task.completed)
    return tasks
  }, [tasks, filter])

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  async function handleSave(taskData) {
    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      if (editingTask) {
        const updated = await taskService.update(editingTask.id, taskData)
        setTasks((current) => current.map((task) =>
          task.id === editingTask.id ? (updated || { ...task, ...taskData }) : task,
        ))
        setEditingTask(null)
        setNotice('Task updated successfully.')
      } else {
        const created = await taskService.create(taskData)
        if (created?.id !== undefined) setTasks((current) => [...current, created])
        else await loadTasks()
        setNotice('New task added.')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggle(id) {
    setError('')
    try {
      const updated = await taskService.toggle(id)
      setTasks((current) => current.map((task) =>
        task.id === id
          ? (updated || { ...task, completed: !task.completed })
          : task,
      ))
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(task) {
    const confirmed = window.confirm(`Delete "${task.title}"? This action cannot be undone.`)
    if (!confirmed) return
    setError('')
    try {
      await taskService.remove(task.id)
      setTasks((current) => current.filter((item) => item.id !== task.id))
      if (editingTask?.id === task.id) setEditingTask(null)
      setNotice('Task deleted.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app-background">
      <div className="app-container">
        <header className="topbar">
          <a className="brand" href="/" aria-label="Taskflow home">
            <span className="brand-mark">t.</span>
            <span>taskflow<span className="brand-period">.</span></span>
          </a>
          <span className="topbar-note"><span className="topbar-dot" /> YOUR PERSONAL WORKSPACE</span>
        </header>

        <section className="hero">
          <div>
            <span className="eyebrow">PLAN LESS. DO MORE.</span>
            <h1>Make room for<br /><span>what matters.</span></h1>
            <p>A little clarity goes a long way. Keep your tasks moving, one at a time.</p>
          </div>
          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core">✳</div>
            <span className="orbit-spark spark-one">✦</span>
            <span className="orbit-spark spark-two">·</span>
          </div>
        </section>

        <section className="stats-grid" aria-label="Task statistics">
          <div className="stat-card">
            <span className="stat-label">TOTAL TASKS</span>
            <strong>{tasks.length.toString().padStart(2, '0')}</strong>
            <span className="stat-foot">Everything on your plate</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">IN PROGRESS</span>
            <strong>{pendingCount.toString().padStart(2, '0')}</strong>
            <span className="stat-foot">One step at a time</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">COMPLETED</span>
            <strong>{completedCount.toString().padStart(2, '0')}</strong>
            <span className="stat-foot">Look at you go <span className="stat-check">✓</span></span>
          </div>
        </section>

        <div className="content-grid">
          <section className="tasks-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE BIG PICTURE</span>
                <h2>Your tasks<span className="heading-count">{filteredTasks.length}</span></h2>
              </div>
              <TaskFilter value={filter} onChange={setFilter} />
            </div>

            {error && <div className="alert alert-error"><span>!</span>{error}<button onClick={() => setError('')} aria-label="Dismiss error">×</button></div>}
            {notice && <div className="alert alert-success"><span>✓</span>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message">×</button></div>}

            {loading ? (
              <div className="loading-state"><span className="spinner" />Loading your tasks...</div>
            ) : (
              <TaskList
                tasks={filteredTasks}
                onToggle={handleToggle}
                onEdit={setEditingTask}
                onDelete={handleDelete}
              />
            )}
          </section>

          <aside className="form-panel">
            <TaskForm
              editingTask={editingTask}
              onSubmit={handleSave}
              onCancel={() => setEditingTask(null)}
              submitting={submitting}
            />
          </aside>
        </div>

        <footer className="footer">
          <span>MADE FOR YOUR MOMENTUM</span>
          <span>© {new Date().getFullYear()} TASKFLOW</span>
        </footer>
      </div>
    </main>
  )
}

export default App
