import json
import sys
# Ensuring the directory is in the path so 'Core' can be found
sys.path.insert(0, '/Users/prakashchalla/Desktop/smart_task_optimizer')
from Core.task_logic import Task


# 1. Create a list of Task objects
my_tasks = [
    Task("MERN Backend Setup", days_left=2, energy=5),  # 5 is Prime
    Task("LinkedIn Networking", days_left=5, energy=2), # 2 is Prime
    Task("Fix CSS Bugs", days_left=3, energy=4),        # 4 is NOT Prime
    Task("Linked List Study", days_left=0, energy=8)    # 0 days = Priority 999
]

# 2. Filter: Get only High-Intensity tasks (Prime Energy)
# This uses List Comprehension 
high_intensity = [t for t in my_tasks if t.is_high_intensity()]

# 3. Sort: Highest priority first (Descending order)
# We use a lambda to point to our 'get_priority' method 
my_tasks.sort(key=lambda t: t.get_priority(), reverse=True)

# Display the results
print("--- All Tasks (Sorted by Priority) ---")
for t in my_tasks:
    print(f"{t.title}: Priority {t.get_priority():.2f}")

print("\n--- High Intensity Tasks Only ---")
print([t.title for t in high_intensity])

def save_tasks(tasks_list, filename="data/tasks.json"):
    # Convert list of Objects to list of Dictionaries using List Comprehension
    # This is the "Lambda-like" one-liner logic [cite: 635, 638]
    dict_tasks = [t.to_dict() for t in tasks_list]
    
    # Using the Guarded Block 'with' to ensure the file closes properly [cite: 583, 586]
    with open(filename, "w") as f:
        json.dump(dict_tasks, f, indent=4) # 'indent' makes it look neat
    print(f"Logic saved successfully to {filename}")

# Usage
my_tasks = [Task("Study Python", 2, 10), Task("Mettle Prep", 1, 5)]
save_tasks(my_tasks)

def search_tasks(tasks: list, keyword: str) -> list:
    """
    Topic: Membership Testing and Case Conversion.
    Logic: Returns a list of tasks where the keyword is in the title.
    """
    # Using List Comprehension for efficiency [cite: 635]
    return [t for t in tasks if keyword.lower() in t.title.lower()]

# --- Display Results ---
print("--- All Tasks (Sorted by Priority) ---")
for t in my_tasks: 
    print(f"{t.title}: Priority {t.get_priority():.2f}")

print("\n--- High Intensity Tasks Only ---")
for t in high_intensity:
    print(f"- {t.title}")
#Usage of search function
found = search_tasks(my_tasks, "MERN")
print(f"\nSearch result for 'MERN':")
for f in found:
    print(f"- {f.title}")
    
def load_tasks(filename="data/tasks.json"):
    try:
        # Step 1: Attempt to open the file
        with open(filename, "r") as f:
            data = json.load(f)
            # Convert the dictionaries back into Task objects
            return [Task(d['title'], d['days_left'], d['energy']) for d in data]
            
    except FileNotFoundError:
        # Step 2: Handle the specific "Missing File" error
        print(f"Warning: {filename} not found. Starting with default tasks.")
        return [
            Task("Default MERN Task", 7, 3),
            Task("Default Python Task", 5, 2)
        ]
        
    except json.JSONDecodeError:
        # Step 3: Handle a "Corrupted File" error
        print("Error: The task file is corrupted. Using empty list.")
        return []
    

# Usage in your project
my_tasks = load_tasks()