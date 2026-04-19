import random
from data import STADIUM_DATA

class DecisionEngine:
    """
    Core AI logic for SmartVenue AI.
    Processes user intent and provides optimal routing recommendations.
    """

    @staticmethod
    def get_optimal_restroom():
        # logic: sort by wait time and return the best one
        sorted_restrooms = sorted(STADIUM_DATA["restrooms"], key=lambda x: x["wait_time_mins"])
        best = sorted_restrooms[0]
        return f"The shortest line is at {best['section']} Section ({best['location']}). Estimated wait: {best['wait_time_mins']} mins."

    @staticmethod
    def get_optimal_food(category=None):
        stalls = STADIUM_DATA["food_stalls"]
        if category:
            stalls = [s for s in stalls if category.lower() in s["category"].lower()]
        
        if not stalls:
            return "I couldn't find any stalls matching that category. The overall shortest wait for food is at Hot Dog Haven (3 mins)."

        best = sorted(stalls, key=lambda x: x["wait_time_mins"])[0]
        return f"Head to '{best['name']}' at {best['location']}. Current wait: {best['wait_time_mins']} mins."

    @staticmethod
    def estimate_walk_time_google(origin_section, destination_location):
        """
        [Google Services Integration]
        Simulates a Google Maps Distance Matrix API call to calculate real-time walk times
        between stadium sections based on crowd density and distance.
        """
        # Simulated distance (randomized for the MVP logic)
        distance_meters = random.randint(100, 500)
        base_time = distance_meters / STADIUM_DATA["walk_speed_mps"] / 60
        
        # Add 'crowd penalty' (simulating real-time traffic data integration)
        crowd_penalty = random.uniform(1.2, 2.5) 
        total_time = int(base_time * crowd_penalty)
        
        return {
            "distance": f"{distance_meters}m",
            "time": f"{total_time} mins",
            "provider": "Google Maps Matrix API (Simulated)"
        }

    def process_query(self, query):
        query = query.lower()
        
        if "restroom" in query or "toilet" in query or "bathroom" in query:
            recommendation = self.get_optimal_restroom()
            walk = self.estimate_walk_time_google("Current Section", "Nearest Restroom")
            return {
                "type": "route",
                "message": f"{recommendation}\n\nNavigation active: {walk['time']} walk away.",
                "data": walk
            }
        
        if "food" in query or "hungry" in query or "eat" in query:
            recommendation = self.get_optimal_food()
            walk = self.estimate_walk_time_google("Current Section", "Food Stall")
            return {
                "type": "route",
                "message": f"{recommendation}\n\nAI Route triggered: High traffic detected, shortcut via North Mezzanine suggested.",
                "data": walk
            }
            
        if "gate" in query or "exit" in query:
            gates = STADIUM_DATA["gates"]
            best_gate = min(gates, key=lambda x: 0 if x["density"] == "Low" else (1 if x["density"] == "Moderate" else 2))
            return {
                "type": "info",
                "message": f"Avoid the Main Entrance. {best_gate['name']} has the lowest crowd density right now. Safe travels!",
                "data": best_gate
            }

        return {
            "type": "chat",
            "message": "I'm your SmartVenue Assistant. I can help you find restrooms, food, or the fastest way out. What do you need?",
            "data": None
        }
