function notFoundHandler(req, res) {
    res.status(404).json({ error: 'Route not found'})
}

function errorHandler(err, req, res, next) {
    if(err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON payload' })
    }

    console.error(err)
    const status = err.statusCode || err.status || 500;
    return res.status(status).json({
        error: err.message || 'Internal server error'
    })
}

module.exports = {
    notFoundHandler,
    errorHandler
}