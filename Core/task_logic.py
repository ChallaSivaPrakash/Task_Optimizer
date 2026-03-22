import sys
import json
from task import Task  # Adjust the module name/path as needed

class Task:
    """
    A class to represent a project task with priority logic.
    """
    def __init__(self, title: str, days_left: int, energy: int):
        # Assigning inputs to the instance (self) 
        self.title = title
        self.days_left = days_left
        self.energy = energy
        
    # This method turns the object into a Dictionary for JSON storage
    def to_dict(self) -> dict:
        return {
            "title": self.title,
            "days_left": self.days_left,
            "energy": self.energy,
            "priority": self.get_priority() # We save the logic result too!
        }
        
    def is_strong(self) -> bool:
        """Checks if the energy level is a Strong Number (Mettle Exam Topic)."""
        num_str = str(self.energy) # Convert to string to iterate [cite: 236, 459]
        total_sum = 0
        
        for digit_char in num_str:
            digit = int(digit_char) ## Convert back to int for math [cite: 215]
            
            # Reset factorial for EACH digit!
            factorial = 1 
            for i in range(1, digit + 1): 
                factorial *= i

            total_sum += factorial
            
        return total_sum == self.energy #[cite: 313] # Returns True if it matches [cite: 313]

    def get_priority(self) -> float:
        """
        Calculates priority. Higher energy and lower days = Higher Priority.
        Includes a Guard Clause to prevent ZeroDivisionError.
        """
        # if self.days_left <= 0:
        #     return 999.0  # Overdue tasks get maximum priority
        
        # return self.energy / self.days_left
        # Step 3: Conditional Logic [cite: 356, 357]
        base = 999.0 if self.days_left <= 0 else self.energy / self.days_left 
        # Adding "Bonus" priority for Mettle Exam properties [cite: 13, 48]
        if self.is_prime(self.energy): base += 2 
        if self.is_strong(self.energy): base += 5 
        
        return base #[cite: 513]
    
    @staticmethod
    def is_prime(n: int) -> bool:
        if n < 2: return False #[cite: 313, 357]
        for i in range(2, int(n**0.5) + 1): # Math optimization [cite: 351, 481, 484]
            if n % i == 0: return False #[cite: 313, 325]
        return True #[cite: 513]

   
    
    def is_high_intensity(self) -> bool:
        """Helper to check if current task energy is prime for filtering."""
        return self.is_prime(self.energy)
    
    # This part only runs when Node.js calls the script
    if __name__ == "__main__":
        try:
            input_data = json.loads(sys.argv[1])
            # Read the JSON string sent from Node.js [cite: 410, 412]
            input_data = json.loads(sys.argv[1])
            
            # Convert raw data into Task objects
            tasks = [Task(t['title'], t['days_left'], t['energy']) for t in input_data]
            
            # Calculate priorities and sort [cite: 415, 443]
            tasks.sort(key=lambda t: t.get_priority(), reverse=True)
            
            # Send back as JSON for Node.js to read
            print(json.dumps([t.to_dict() for t in tasks]))
            
        except Exception as e:
            print(json.dumps({"error": str(e)}))
            sys.exit(1)