const { spawn } = require('child_process');

/**
 * Logic: This function "spawns" a Python process, sends task data, 
 * and waits for the calculated priorities to come back.
 */
const getTaskPriority = (taskData) => {
    return new Promise((resolve, reject) => {
        // Calling your specific Python file [cite: 194]
        const pythonProcess = spawn('python3', ['../Core/task_logic.py', JSON.stringify(taskData)]);

        pythonProcess.stdout.on('data', (data) => {
            resolve(JSON.parse(data.toString()));
        });

        pythonProcess.stderr.on('data', (data) => {
            reject(data.toString());
        });
    });
};