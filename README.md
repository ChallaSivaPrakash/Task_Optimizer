# Smart Task Optimizer (Python + Logic Engine)

A professional task prioritization system that uses mathematical properties (Primes, Strong Numbers) and algorithmic efficiency to calculate workload priority.

## 🚀 Features
* [cite_start]**Priority Algorithm**: Calculates priority based on $Energy / DaysLeft$ with safety guard clauses. [cite: 358, 363]
* **Mathematical Verification**: 
    * [cite_start]**Prime Check**: Efficient $O(\sqrt{n})$ implementation to flag high-intensity tasks. 
    * [cite_start]**Strong Number Check**: Logic to identify unique numeric properties using digit factorials. [cite: 45, 49]
* [cite_start]**Data Persistence**: Automatic saving and loading of tasks using JSON and Python Context Managers. [cite: 586]
* [cite_start]**Error Resilience**: Implements `try...except` blocks to handle missing or corrupted data files. [cite: 372, 660]

## 🛠️ Technical Stack
* [cite_start]**Language**: Python 3.12+ [cite: 193]
* [cite_start]**Concepts**: Object-Oriented Programming (OOP), Lambda Functions, List Comprehensions, and File I/O. [cite: 136, 181, 510, 635]

## 📁 Project Structure
smart_task_optimizer/
├── Core/               # Logic Engine (Classes & Math)
│   └── task_logic.py
├── data/               # Persistent Storage (JSON)
└── main.py             # Entry Point & CLI