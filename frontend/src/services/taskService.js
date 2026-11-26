const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })
  } catch {
    throw new Error('Unable to connect to the server. Make sure the backend is running on port 4000.')
  }

  if (response.status === 204) return null

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.message || data?.error || `Request failed (${response.status})`)
  }

  return data?.data ?? data
  
}

export const taskService = {
  getAll: () => request('/tasks'),
  create: (task) => request('/tasks', {
    method: 'POST',
    body: JSON.stringify(task),
  }),
  update: (id, task) => request(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(task),
  }),
  remove: (id) => request(`/tasks/${id}`, {
    method: 'DELETE',
  }),
  toggle: (id) => request(`/tasks/${id}/toggle`, {
    method: 'PATCH',
  }),
}