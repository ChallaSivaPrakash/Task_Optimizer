const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { spawn } = require('child_process');

// Logic: Create and Save Task
router.post('/', async (req, res) => {
    try {
        const { title, days_left, energy } = req.body;

        // 1. Run Python Logic Bridge to get Priority
        const pythonProcess = spawn('python3', ['../Core/task_logic.py', JSON.stringify([req.body])]);
        
        pythonProcess.stdout.on('data', async (data) => {
            const processedTask = JSON.parse(data.toString())[0];

            // 2. Save the result to MongoDB
            const newTask = new Task({
                title: processedTask.title,
                days_left: processedTask.days_left,
                energy: processedTask.energy,
                priority: processedTask.priority
            });

            const savedTask = await newTask.save();
            res.json(savedTask);
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// Logic: Delete a specific task by ID
router.delete('/:id', async (req, res) => {
    try {
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) return res.status(404).json({ message: "Task not found" });
        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;