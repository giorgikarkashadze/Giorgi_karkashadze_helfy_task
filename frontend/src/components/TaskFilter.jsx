const filters = [
  { value: 'all', label: 'All tasks' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
]

export default function TaskFilter({ value, onChange }) {
  return (
    <div className="filter-tabs" role="group" aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          className={`filter-tab ${value === filter.value ? 'active' : ''}`}
          key={filter.value}
          type="button"
          onClick={() => onChange(filter.value)}
          aria-pressed={value === filter.value}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}