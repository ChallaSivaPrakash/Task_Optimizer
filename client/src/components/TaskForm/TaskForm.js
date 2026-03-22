import React, { useState } from 'react';
import './TaskForm.css'; // Separate CSS file

function TaskForm({ onTaskAdded }) {
  const [formData, setFormData] = useState({ title: '', days_left: '', energy: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Logic: Sending data to your Node.js server [cite: 1470, 1569]
    const res = await fetch('/api/tasks/process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([formData]) // Sending as a "flock" (array) [cite: 121, 609]
    });
    const data = await res.json();
    onTaskAdded(data[0]); // Update the UI with the new sorted task [cite: 686, 765]
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Task Title" 
        onChange={(e) => setFormData({...formData, title: e.target.value})} 
      />
      <input 
        type="number" 
        placeholder="Days Left" 
        onChange={(e) => setFormData({...formData, days_left: e.target.value})} 
      />
      <input 
        type="number" 
        placeholder="Energy (1-100)" 
        onChange={(e) => setFormData({...formData, energy: e.target.value})} 
      />
      <button type="submit">Add Smart Task</button>
    </form>
  );
}

export default TaskForm;