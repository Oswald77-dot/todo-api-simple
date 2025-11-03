require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// First middleware to parse JSON bodies
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000

let todos = [
    { id: 1, task: 'Buy groceries', completed: false, dueDate: null },
    { id: 2, task: 'Walk the dog', completed: true, dueDate: '2024-06-10' }
];

app.get('/todos', (req, res) => res.status(200).json(todos));



app.post('/todos', (req, res) => {
    if (!req.body || typeof req.body.task !== 'string') {
        return res.status(400).json({ error: 'task is required' });
    }

    const newTodo = {
        id: todos.length + 1,
        task: req.body.task,
        completed: false,
        dueDate: req.body.dueDate || null
    };

    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// Get one todo by ID
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    res.status(200).json(todo);
});

// Update a todo by ID
app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

// Delete a todo by ID
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const lenBefore = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === lenBefore) {
        return res.status(404).json({ error: 'Todo not found' });}
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`API is running on port ${PORT}`);
});