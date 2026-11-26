const express = require('express');

const {
    parseTaskId,
    validateCreateTask,
    validateUpdateTask
} = require('../middleware/validateTask')

const {
    getTasks,
    createTask,
    updateTask,
    toggleTask,
    deleteTask
} = require('../controllers/tasksController')

const router = express.Router()

router.get('/', getTasks)
router.post('/', validateCreateTask, createTask)
router.put('/', parseTaskId, validateUpdateTask, updateTask)
router.patch('/', parseTaskId, toggleTask)
router.delete('/', parseTaskId, deleteTask)

module.exports = router;