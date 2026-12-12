import { Router } from 'express';
import mongoose from 'mongoose';

import {
    addTask,
    listTasks,
    findTask,
    updateTask,
    deleteTask
} from '../services/taskService.js';

import {
    validateTask,
    rules,
    checkResults
} from '../middleware/validation.js';

const router = Router();

// Validate task ID
router.param('id', (req, res, next, id) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({
            message: 'Invalid task ID'
        });
    }

    next();
});

// Create a task
router.post('/', validateTask, rules, checkResults, async (req, res) => {
    const task = await addTask(req.body);

    res.location(`/api/tasks/${task.id}`)
        .status(201)
        .json(task);
});

// Retrieve all tasks
router.get('/', async (req, res) => {
    const { completed } = req.query;

    if (completed !== undefined &&
        !['true', 'false'].includes(completed)) {
        return res.status(400).json({
            message: 'Invalid completion status'
        });
    }

    res.json(await listTasks(completed));
});

// Retrieve an individual task
router.get('/:id', async (req, res) => {
    const task = await findTask(req.params.id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.json(task);
});

// Update a task
router.patch('/:id', validateTask, rules, checkResults, async (req, res) => {
    const task = await updateTask(req.params.id, req.body);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.status(200).json(task);
});

// Delete a task
router.delete('/:id', async (req, res) => {
    const task = await deleteTask(req.params.id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.status(204).end();
});

export default router;