import React, { useState, useEffect } from 'react';
import './App.css'; // Make sure this file exists for styling

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // Load tasks when the page opens
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch('http://localhost:5123/api/tasks'); // Updated to your port 5123
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // THE MISSING PIECE: Function to add tasks
  const handleAddTask = async () => {
    const title = document.getElementById('title').value;
    const days_left = parseInt(document.getElementById('days').value);
    const energy = parseInt(document.getElementById('energy').value);

    if (!title || isNaN(days_left) || isNaN(energy)) {
      alert("Please fill in all fields correctly!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5123/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, days_left, energy }),
      });

      if (response.ok) {
        // Clear inputs
        document.getElementById('title').value = '';
        document.getElementById('days').value = '';
        document.getElementById('energy').value = '';
        fetchTasks(); // Refresh list
      }
    } catch (err) {
      console.error("Add task error:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:5123/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(task => task._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Task Optimizer</h1>
      </header>
      
      <div className="container">
        <div className="add-task-form">
          <input type="text" placeholder="Task Title" id="title" />
          <input type="number" placeholder="Days Left" id="days" />
          <input type="number" placeholder="Energy (1-150)" id="energy" />
          <button onClick={handleAddTask} disabled={loading}>
            {loading ? "Optimizing..." : "Add & Optimize"}
          </button>
        </div>

        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search your tasks..." 
            className="search-bar"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>

        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li key={task._id} className={task.priority > 50 ? "priority-high" : "priority-normal"}>
              <div className="task-info">
                <span className="task-title">{task.title}</span>
                <div className="task-meta">
                  <span>Days: {task.days_left}</span> | <span>Energy: {task.energy}</span>
                </div>
                <span className="priority-badge">
                  Priority: {task.priority ? task.priority.toFixed(2) : "0.00"}
                </span>
              </div>
              <button className="delete-btn" onClick={() => deleteTask(task._id)}>Delete</button>
            </li>
          ))}
        </ul>
        
        {filteredTasks.length === 0 && !loading && <p className="no-tasks">No tasks found. Add one above!</p>}
      </div>
    </div>
  );
}

export default App;