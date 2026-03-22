const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true // Similar to Python's .strip()
    },
    days_left: {
        type: Number,
        required: true,
        min: 0 // Guard Logic: Cannot have negative days
    },
    energy: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Task', TaskSchema);