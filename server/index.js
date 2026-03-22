const cors = require('cors'); // Add this at the top
app.use(cors());              // Add this before your routes
const express = require('express');
const mongoose = require('mongoose');
const { spawn } = require('child_process');
const path = require('path');
const dotenv = require('dotenv');
const Task = require('./models/Task'); // Import your Mongoose model

dotenv.config();
const app = express();
app.use(express.json());

// Database Connection [cite: 1845]
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ Connection error:', err));

// 1. Logic + Save Route: Process and store new tasks
app.post('/api/tasks', async (req, res) => {
    const pythonScriptPath = path.join(__dirname, '../Core/task_logic.py');
    const pythonProcess = spawn(process.env.PYTHON_PATH, [pythonScriptPath, JSON.stringify([req.body])]);

    let pythonData = "";
    pythonProcess.stdout.on('data', (data) => pythonData += data.toString());

    pythonProcess.on('close', async () => {
        try {
            const processed = JSON.parse(pythonData)[0]; // Get calculated priority
            const newTask = new Task(processed); // Create Mongoose document
            const savedTask = await newTask.save(); // Save to MongoDB [cite: 1850]
            res.status(201).json(savedTask);
        } catch (error) {
            res.status(500).json({ error: "Logic processing failed" });
        }
    });
});

// 2. Read Route: Fetch all tasks from DB [cite: 1850]
app.get('/api/tasks', async (req, res) => {
    const tasks = await Task.find().sort({ priority: -1 }); // Sort by priority descending [cite: 415]
    res.json(tasks);
});

// 3. Delete Route [cite: 265]
app.delete('/api/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task removed" });
});

const PORT = process.env.PORT || 5123;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));