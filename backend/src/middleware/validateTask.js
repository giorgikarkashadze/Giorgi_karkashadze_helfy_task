const { VALID_PRIORITIES } = require('../data/tasksStore')

function parseTaskId(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid task ID'})
    }

    req.taskId = id;
    return next();
}

function validateTaskPayload(body, { isPartial = false } = {}) {
    const errors = [];
    const { title, description, completed, priority } = body ?? {};

    if (!isPartial || title !== undefined) {
        if (typeof title !== 'string' || title.trim().length === 0) {
            errors.push('title must be a non-empty string')
        }
    }
    
    if (!isPartial || description !== undefined) {
        if (typeof description !== 'string') {
            errors.push('description must be a string')
        }
    }

    if (!isPartial || completed !== undefined) {
        if (typeof completed !== 'boolean') {
            errors.push('completed must be a boolean')
        }
    }

    if (!isPartial || priority !== undefined) {
        if (typeof title !== 'string' || !VALID_PRIORITIES.includes(priority)) {
            errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}`)
        }
    }

    return errors;
}

function validateCreateTask(req, res, next) {
    const normalizedInput = {
        title: req.body?.title,
        description: req.body?.description ?? '',
        completed: req.body?.completed ?? false,
        priority: req.body?.priority ?? 'medium'
    }

    const errors = validateTaskPayload(normalizedInput, { isPartial: false })
    console.log('Normalized input:', normalizedInput);
    console.log('Validation errors:', errors);

    if(errors.length > 0) {
        return res.status(400).json({
            error: 'Validation failed',
            details: errors
        })
    }

    req.validatedTask = {
        title: normalizedInput.title.trim(),
        description: normalizedInput.description.trim(),
        completed: normalizedInput.completed,
        priority: normalizedInput.priority,
    }

    return next();
}

function validateUpdateTask(req, res, next) {
    const errors = validateTaskPayload(req.body, { isPartial: true });

    if(errors.length > 0) {
        return res.status(400).json({
            error: 'Validation failed',
            details: errors
        })
    }
    
    return next();
} 

module.exports = {
    parseTaskId,
    validateCreateTask,
    validateUpdateTask
}