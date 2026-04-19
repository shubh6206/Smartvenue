# Simulated Stadium Telemetry Data
# In-memory dictionary to mimic a real-time NoSQL database.

STADIUM_DATA = {
    "restrooms": [
        {"id": "R1", "section": "North", "status": "Low Crowded", "wait_time_mins": 2, "location": "Gate A"},
        {"id": "R2", "section": "East", "status": "Busy", "wait_time_mins": 12, "location": "Gate B"},
        {"id": "R3", "section": "West", "status": "Moderate", "wait_time_mins": 5, "location": "Gate C"},
        {"id": "R4", "section": "South", "status": "Full", "wait_time_mins": 18, "location": "Gate D"},
    ],
    "food_stalls": [
        {"id": "F1", "name": "Classic Burgers", "category": "Fast Food", "wait_time_mins": 15, "location": "Section 102"},
        {"id": "F2", "name": "Stadium Pizza", "category": "Italian", "wait_time_mins": 8, "location": "Section 105"},
        {"id": "F3", "name": "Nacho Average Stall", "category": "Mexican", "wait_time_mins": 25, "location": "Section 110"},
        {"id": "F4", "name": "Hot Dog Haven", "category": "Snacks", "wait_time_mins": 3, "location": "Section 115"},
    ],
    "gates": [
        {"id": "G1", "name": "North Gate", "status": "Open", "density": "High"},
        {"id": "G2", "name": "Main Entrance", "status": "Open", "density": "Moderate"},
        {"id": "G3", "name": "VIP Gate", "status": "Open", "density": "Low"},
    ],
    "walk_speed_mps": 1.4  # Meters per second (standard walking speed)
}

# Mock Analytics Data for the Operator Dashboard
ANALYTICS_DATA = {
    "top_queries": {
        "North": {"hot_dogs": 500, "restrooms": 320, "exits": 150},
        "South": {"pizza": 410, "restrooms": 280, "medical": 12},
        "East": {"merchandise": 300, "restrooms": 210, "drinks": 180},
        "West": {"hot_dogs": 450, "restrooms": 400, "security": 45}
    },
    "active_alerts": [
        {"id": 1, "severity": "high", "message": "High restroom congestion in South section"},
        {"id": 2, "severity": "medium", "message": "Food stall 'Hot Dog Haven' running low on supplies in West section"},
        {"id": 3, "severity": "low", "message": "Unusual volume of medical queries in South section"}
    ],
    "recent_alerts": [],
    "total_active_users": 15420
}
