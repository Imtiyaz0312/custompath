# export_data.py
import csv
from services.db import (
    get_profile_leads_collection,
    get_user_leads_collection,
    get_feedback_collection
)

def _flatten(val) -> str:
    """Flattens lists into comma-separated strings to match spreadsheet expectations."""
    if isinstance(val, list):
        return ", ".join(str(v) for v in val)
    if val is None:
        return ""
    return str(val)

def export_feedback():
    collection = get_feedback_collection()
    cursor = collection.find().sort("timestamp", -1) # Newest first
    
    filename = "export_feedback.csv"
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["Date (IST)", "Name", "Licence Key", "Rating", "Feedback"])
        
        for doc in cursor:
            p = doc.get("profile", {})
            writer.writerow([
                doc.get("timestamp", ""),
                p.get("name", ""),
                doc.get("licence_key", ""),
                doc.get("rating", ""),
                doc.get("feedback", "")
            ])
    print(f"✅ Generated {filename}")

def export_profile_leads():
    collection = get_profile_leads_collection()
    cursor = collection.find().sort("created_at", -1)
    
    filename = "export_profile_leads.csv"
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([
            "Date Created (IST)", "Date Updated (IST)", "Is Paid?", "Licence Key", 
            "Name", "Age", "Gender", "Occupation", "Education", "Strengths", 
            "Weekly Hours", "Industries", "Business Model", "Business Idea", 
            "Capital", "Income Target", "Timeline", "Risk Level", "Location", 
            "Assets", "Challenges", "Extra Context", "Strategy Focus", 
            "Preference", "Problem", "Experience", "Restriction", 
            "Price Zone", "Language"
        ])
        
        for doc in cursor:
            p = doc.get("profile", {})
            is_paid = "Yes" if doc.get("payment") else "No"
            
            writer.writerow([
                doc.get("created_at", ""),
                doc.get("updated_at", ""),
                is_paid,
                _flatten(doc.get("licence_key", "")),
                _flatten(p.get("name")), 
                _flatten(p.get("age")), 
                _flatten(p.get("gender")), 
                _flatten(p.get("occupation")), 
                _flatten(p.get("education")), 
                _flatten(p.get("strengths")), 
                _flatten(p.get("weekly_hours")), 
                _flatten(p.get("industries")), 
                _flatten(p.get("business_model")), 
                _flatten(p.get("business_idea")), 
                _flatten(p.get("capital")), 
                _flatten(p.get("income_target")), 
                _flatten(p.get("timeline")), 
                _flatten(p.get("risk_level")), 
                _flatten(p.get("location")), 
                _flatten(p.get("assets")), 
                _flatten(p.get("challenges")), 
                _flatten(p.get("extra_context")), 
                _flatten(p.get("strategy_focus")),
                _flatten(p.get("preference")), 
                _flatten(p.get("problem")), 
                _flatten(p.get("experience")), 
                _flatten(p.get("restriction")), 
                _flatten(p.get("price_zone")), 
                _flatten(p.get("language"))
            ])
    print(f"✅ Generated {filename}")

def export_users():
    collection = get_user_leads_collection()
    cursor = collection.find().sort("created_at", -1)
    
    filename = "export_users.csv"
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["Date Created (IST)", "Date Updated (IST)", "Is Paid?", "Name", "Age", "Occupation", "Email"])
        
        for doc in cursor:
            is_paid = "Yes" if doc.get("paid_user") else "No"
            writer.writerow([
                doc.get("created_at", ""),
                doc.get("updated_at", ""),
                is_paid,
                _flatten(doc.get("name")),
                _flatten(doc.get("age")),
                _flatten(doc.get("occupation")),
                _flatten(doc.get("email"))
            ])
    print(f"✅ Generated {filename}")

if __name__ == "__main__":
    print("Initiating MongoDB Export...\n" + "-"*30)
    export_feedback()
    export_profile_leads()
    export_users()
    print("-"*30 + "\n🎉 All exports completed successfully!")