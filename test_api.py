import requests
# You might need: pip install requests
import json

# The URL of your running Node.js server
url = "http://localhost:5123/api/tasks/process"

# Sample data to send
data = [
    {"title": "MERN Setup", "days_left": 2, "energy": 5},
    {"title": "Study Strong Numbers", "days_left": 1, "energy": 145}
]

try:
    # Logic: Send a POST request with JSON data [cite: 410, 502]
    response = requests.post(url, json=data)
    
    print("--- Server Response ---")
    print(json.dumps(response.json(), indent=4))
except Exception as e:
    print(f"Error connecting to server: {e}")