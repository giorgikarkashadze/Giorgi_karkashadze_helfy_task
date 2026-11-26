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

router.get('/', getTasks);
router.post('/', validateCreateTask, createTask);
router.put('/:id', parseTaskId, validateUpdateTask, updateTask);
router.patch('/:id/toggle', parseTaskId, toggleTask);
router.delete('/:id', parseTaskId, deleteTask);

module.exports = router;