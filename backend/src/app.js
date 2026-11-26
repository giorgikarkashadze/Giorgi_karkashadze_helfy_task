const express = require('express')
const cors = require('cors')
const tasksRoutes = require('./routes/tasksRoutes')
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler')

const app = express();

app.use(cors())
app.use(express.json())
app.use('/api/tasks', tasksRoutes)
app.use(notFoundHandler)
app.use(errorHandler)

module.exports = app;