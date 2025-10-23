from fastapi import APIRouter
from sqlalchemy.orm import Session
from .database import SessionLocal
from .crud import create_lead, get_leads
from .schemas import LeadCreate
from .enrichment import generate_insight, scrape_contact_info
import random
import requests

router = APIRouter(prefix="/generate_data", tags=["generate"])

def fetch_github_repos(org_name: str) -> int:
    """Fetch number of public repos for a GitHub organization."""
    try:
        url = f"https://api.github.com/orgs/{org_name}"
        response = requests.get(url, headers={"Accept": "application/vnd.github.v3+json"})
        if response.status_code == 200:
            data = response.json()
            return data.get('public_repos', 0)
        else:
            return 0
    except:
        return 0

@router.post("")
def generate_data():
    generate_and_insert_leads()
    db: Session = SessionLocal()
    try:
        leads = get_leads(db)
        return {"message": "Sample data generated", "leads": leads}
    finally:
        db.close()

def generate_and_insert_leads(num_leads: int = 10):
    db: Session = SessionLocal()
    try:
        companies = [
            {"name": "stripe", "industry": "FinTech", "location": "San Francisco", "funding": 2000000000, "growth_rate": 50.0, "description": "Stripe is a leading payment processing platform that enables businesses to accept payments online and manage their finances."},
            {"name": "airbnb", "industry": "Hospitality", "location": "San Francisco", "funding": 6000000000, "growth_rate": 25.0, "description": "Airbnb is a global marketplace for accommodations, connecting travelers with unique homes and experiences."},
            {"name": "uber", "industry": "Transportation", "location": "San Francisco", "funding": 25000000000, "growth_rate": 15.0, "description": "Uber is a ride-sharing and delivery platform that provides on-demand transportation and logistics services."},
            {"name": "slack", "industry": "SaaS", "location": "San Francisco", "funding": 1200000000, "growth_rate": 30.0, "description": "Slack is a team communication platform that facilitates collaboration and messaging in workplaces."},
            {"name": "notion", "industry": "Productivity", "location": "San Francisco", "funding": 275000000, "growth_rate": 100.0, "description": "Notion is an all-in-one workspace tool for notes, tasks, and project management."},
            {"name": "zoom", "industry": "Communication", "location": "San Jose", "funding": 100000000, "growth_rate": 200.0, "description": "Zoom is a video conferencing platform that enables remote meetings and collaboration."},
            {"name": "shopify", "industry": "E-commerce", "location": "Ottawa", "funding": 100000000, "growth_rate": 40.0, "description": "Shopify is an e-commerce platform that helps businesses create online stores and sell products."},
            {"name": "gitlab", "industry": "DevOps", "location": "San Francisco", "funding": 268000000, "growth_rate": 35.0, "description": "GitLab is a DevOps platform for version control, CI/CD, and project management."},
            {"name": "databricks", "industry": "Data Analytics", "location": "San Francisco", "funding": 1000000000, "growth_rate": 60.0, "description": "Databricks is an analytics platform for big data processing and machine learning."},
            {"name": "coinbase", "industry": "Cryptocurrency", "location": "San Francisco", "funding": 547000000, "growth_rate": 45.0, "description": "Coinbase is a cryptocurrency exchange platform for buying, selling, and storing digital assets."},
            {"name": "twilio", "industry": "Communication", "location": "San Francisco", "funding": 250000000, "growth_rate": 20.0, "description": "Twilio is a cloud communications platform for SMS, voice, and messaging services."},
            {"name": "atlassian", "industry": "Software", "location": "Sydney", "funding": 100000000, "growth_rate": 15.0, "description": "Atlassian provides collaboration tools like Jira and Confluence for software development teams."},
            {"name": "snowflake", "industry": "Data Warehousing", "location": "Bozeman", "funding": 1450000000, "growth_rate": 70.0, "description": "Snowflake is a data warehousing platform for cloud-based data storage and analytics."},
            {"name": "mongodb", "industry": "Database", "location": "New York", "funding": 311000000, "growth_rate": 25.0, "description": "MongoDB is a NoSQL database platform for scalable and flexible data management."},
            {"name": "docker", "industry": "Containerization", "location": "San Francisco", "funding": 250000000, "growth_rate": 30.0, "description": "Docker is a containerization platform for packaging and deploying applications."}
        ]
        
        selected_companies = random.sample(companies, min(num_leads, len(companies)))
        for company in selected_companies:
            repos = fetch_github_repos(company["name"])
            if repos == 0:
                repos = random.randint(10, 100)
            insight = generate_insight(company["name"].title(), company["industry"], company["funding"], company["growth_rate"], repos, company["description"])
            website = f"https://{company['name']}.com"
            contact = scrape_contact_info(website)
            lead_data = {
                "company_name": company["name"].title(),
                "industry": company["industry"],
                "location": company["location"],
                "funding": company["funding"],
                "growth_rate": company["growth_rate"],
                "github_repos": repos,
                "insight": insight,
                "email": contact.get('email', f"contact@{company['name']}.com"),
                "phone": contact.get('phone', "+1-555-123-4567"),
                "website": website,
                "linkedin": contact.get('linkedin', f"https://linkedin.com/company/{company['name']}")
            }
            lead = LeadCreate(**lead_data)
            create_lead(db, lead)
    finally:
        db.close()
