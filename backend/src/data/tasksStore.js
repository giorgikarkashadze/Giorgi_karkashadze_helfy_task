const VALID_PRIORITIES = ["low", "medium", "high"];

let nextId = 3;
let tasks = [
  {
    id: 1,
    title: "Set up Express server",
    description: "Configure cors, json middleware, and base routes",
    completed: true,
    createdAt: new Date("2026-11-25T10:00:00.000Z"),
    priority: "high",
  },
  {
    id: 2,
    title: 'Connect Next.js frontend',
    description: 'Fetch and display tasks from port 4000',
    completed: false,
    createdAt: new Date('2026-11-26T09:30:00.000Z'),
    priority: 'medium',
  },
];

function getNextId() {
    return nextId++;
}

function getAllTasks() {
    return tasks;
}

function setTasks(updatedTasks) {
    tasks = updatedTasks
}

module.exports = {
    getAllTasks,
    getNextId,
    setTasks,
    VALID_PRIORITIES
};