const express = require("express");
const cors = require('cors');
const taskRoutes = require('./src/routes/tasksRoutes');
const { notFoundHandler, errorHandler } = require('./src/middleware/errorHandler');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use('/api/tasks', taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Task API listening on http://localhost:${PORT}`)
})