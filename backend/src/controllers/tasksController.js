const { getNextId, getAllTasks, setTasks } = require('../data/tasksStore');

function getTasks(req, res) {
  const tasks = getAllTasks();
  return res.status(200).json({
    data: tasks,
    count: tasks.length,
  });
}

function createTask(req, res) {
  const tasks = getAllTasks();

  const newTask = {
    id: getNextId(),
    ...req.validatedTask,
    createdAt: new Date(),
  };

  tasks.push(newTask);

  return res.status(201).json({
    data: newTask,
  });
}

function updateTask(req, res) {
  const tasks = getAllTasks();
  const taskIndex = tasks.findIndex((task) => task.id === req.taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task with id ${req.taskId} not found` });
  }

  const existing = tasks[taskIndex];
  const updatedTask = {
    ...existing,
    title: req.body.title !== undefined ? req.body.title.trim() : existing.title,
    description:
      req.body.description !== undefined
        ? req.body.description.trim()
        : existing.description,
    completed:
      req.body.completed !== undefined ? req.body.completed : existing.completed,
    priority: req.body.priority !== undefined ? req.body.priority : existing.priority,
  };

  tasks[taskIndex] = updatedTask;

  return res.status(200).json({
    data: updatedTask,
  });
}

function toggleTask(req, res) {
  const tasks = getAllTasks();
  const task = tasks.find((item) => item.id === req.taskId);

  if (!task) {
    return res.status(404).json({ error: `Task with id ${req.taskId} not found` });
  }

  task.completed = !task.completed;

  return res.status(200).json({
    data: task,
  });
}

function deleteTask(req, res) {
  const tasks = getAllTasks();
  const taskIndex = tasks.findIndex((task) => task.id === req.taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task with id ${req.taskId} not found` });
  }

  const [deletedTask] = tasks.splice(taskIndex, 1);
  setTasks(tasks);

  return res.status(200).json({
    message: 'Task deleted',
    data: deletedTask,
  });
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
};