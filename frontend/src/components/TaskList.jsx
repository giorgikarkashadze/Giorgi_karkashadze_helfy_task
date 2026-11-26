import { useEffect, useMemo, useRef, useState } from 'react'
import TaskItem from './TaskItem'


export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  const [activeIndex, setActiveIndex] = useState(tasks.length)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef(null)
  const safeTasks = useMemo(() => tasks || [], [tasks])
  const count = safeTasks.length
  const loopTasks = useMemo(
    () => count ? [...safeTasks, ...safeTasks, ...safeTasks] : [],
    [safeTasks, count],
  )

  useEffect(() => {
    setAnimate(false)
    setActiveIndex(count)
    requestAnimationFrame(() => setAnimate(true))
  }, [count, tasks])

  useEffect(() => {
    if (count < 2 || paused) return undefined
    const timer = window.setInterval(() => {
      setAnimate(true)
      setActiveIndex((index) => index + 1)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [count, paused])

  function handleTransitionEnd() {
    if (!count) return
    if (activeIndex >= count * 2) {
      setAnimate(false)
      setActiveIndex(count)
    } else if (activeIndex < count) {
      setAnimate(false)
      setActiveIndex(count * 2 - 1)
    }
  }

  function move(direction) {
    if (count < 2) return
    setAnimate(true)
    setActiveIndex((index) => index + direction)
  }

  useEffect(() => {
    if (!animate) {
      const frame = requestAnimationFrame(() => setAnimate(true))
      return () => cancelAnimationFrame(frame)
    }
    return undefined
  }, [animate])

  if (!count) {
    return (
      <div className="empty-state">
        <div className="empty-icon">✦</div>
        <h3>No tasks here yet</h3>
        <p>Create your first task and it will appear in your carousel.</p>
      </div>
    )
  }

  return (
    <section
      className="carousel-shell"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
      aria-label="Task carousel"
    >
      <div className="carousel-toolbar">
        <span className="carousel-hint"><span className="live-dot" /> AUTO-PLAYING TASKS</span>
        <div className="carousel-controls">
          <button type="button" className="carousel-arrow" onClick={() => move(-1)} aria-label="Previous task">←</button>
          <button type="button" className="carousel-arrow" onClick={() => move(1)} aria-label="Next task">→</button>
        </div>
      </div>

      <div className="carousel-window">
        <div
          ref={trackRef}
          className={`carousel-track ${animate ? 'with-transition' : ''}`}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {loopTasks.map((task, index) => (
            <div className="carousel-slide" key={`${task.id}-${index}`}>
              <TaskItem
                task={task}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-footer">
        <span>Showing {((activeIndex % count) + count) % count + 1} of {count} tasks</span>
        <div className="carousel-progress">
          <span style={{ width: `${(((activeIndex % count) + count) % count + 1) / count * 100}%` }} />
        </div>
        <span className="loop-label">INFINITE LOOP <span>↻</span></span>
      </div>
    </section>
  )
}