import aiohttp
import requests
from bs4 import BeautifulSoup
from typing import Optional
import logging
import os
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

HUGGINGFACE_API_KEY = os.getenv("HUGGINGFACE_API_KEY")

async def get_github_repos(company_name: str) -> int:
    """
    Fetch number of public repos for a company from GitHub API.
    Assumes company has GitHub org.
    """
    url = f"https://api.github.com/orgs/{company_name.lower().replace(' ', '')}"
    async with aiohttp.ClientSession() as session:
        try:
            async with session.get(url) as response:
                if response.status == 200:
                    data = await response.json()
                    return data.get('public_repos', 0)
                else:
                    logger.warning(f"GitHub API error for {company_name}: {response.status}")
                    return 0
        except Exception as e:
            logger.error(f"Error fetching GitHub repos for {company_name}: {e}")
            return 0

def get_sec_filings(company_name: str) -> Optional[str]:
    """
    Basic SEC EDGAR search for company filings.
    This is simplified; real implementation would use EDGAR API or scraping.
    """
    # Placeholder: In reality, use requests to EDGAR search
    # For now, return a mock insight
    return f"Recent SEC filings for {company_name} indicate growth in AI investments."

async def scrape_company_website(url: str) -> Optional[str]:
    """
    Scrape company website for key data, e.g., employees.
    """
    async with aiohttp.ClientSession() as session:
        try:
            async with session.get(url) as response:
                if response.status == 200:
                    html = await response.text()
                    soup = BeautifulSoup(html, 'html.parser')
                    # Simple extraction, e.g., find 'employees' in text
                    text = soup.get_text()
                    if 'employees' in text.lower():
                        # Extract number, simplified
                        return "Employees info found on website."
                    return "No specific employee data found."
                else:
                    return None
        except Exception as e:
            logger.error(f"Error scraping {url}: {e}")
            return None

def scrape_contact_info(url: str) -> dict:
    """
    Scrape company website for contact information: email, phone, linkedin.
    """
    try:
        response = requests.get(url, timeout=10)
        if response.status_code == 200:
            soup = BeautifulSoup(response.text, 'html.parser')
            contact = {}

            # Find email
            email_links = soup.find_all('a', href=lambda href: href and 'mailto:' in href)
            if email_links:
                contact['email'] = email_links[0]['href'].replace('mailto:', '')

            # Find phone (simple regex)
            import re
            text = soup.get_text()
            phone_match = re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
            if phone_match:
                contact['phone'] = phone_match.group()

            # Find LinkedIn
            linkedin_links = soup.find_all('a', href=lambda href: href and 'linkedin.com' in href)
            if linkedin_links:
                contact['linkedin'] = linkedin_links[0]['href']

            return contact
        else:
            return {}
    except Exception as e:
        logger.error(f"Error scraping contact info from {url}: {e}")
        return {}

def generate_insight(company_name: str, industry: str, funding: int, growth_rate: float, github_repos: int, description: str) -> str:
    """
    Generate a detailed, unique AI insight for the company based on its data using LLM.
    """
    import random

    funding_millions = funding // 1000000

    if HUGGINGFACE_API_KEY:
        try:
            prompt = f"""You are a professional lead data analyst specializing in AI strategy and business intelligence. Your task is to generate a unique, detailed strategic insight for the company {company_name}, which operates in the {industry} sector.

Based on the following data:
- Company Description: {description}
- Funding Amount: ${funding_millions}M
- Annual Growth Rate: {growth_rate}%
- GitHub Repositories: {github_repos}

As a lead data analyst, provide a comprehensive analysis that includes:
1. AI Readiness Assessment: Evaluate how prepared {company_name} is for AI integration based on their technical infrastructure (e.g., GitHub activity), funding availability, and industry context.
2. Strategic Fit: Analyze how AI aligns with {company_name}'s core business model and current growth trajectory.
3. Collaboration Potential: Identify opportunities for partnerships or integrations with AI-focused companies or technologies.
4. Unique Opportunities: Highlight specific AI applications tailored to {company_name}'s industry and metrics that could drive competitive advantage.
5. Risks and Challenges: Discuss potential risks such as regulatory compliance, data privacy, ethical AI concerns, or industry-specific hurdles.
6. Personalized Recommendations: Suggest actionable AI strategies that leverage their funding, growth rate, and technical capabilities.

Make your response professional, data-driven, and specific to {company_name}—avoid generic statements. Structure it as a cohesive strategic insight paragraph or short report, not a bullet-point list. Focus on insights that would be valuable for lead generation and business development."""

            response = requests.post(
                "https://api-inference.huggingface.co/models/microsoft/Phi-3-mini-4k-instruct",
                headers={"Authorization": f"Bearer {HUGGINGFACE_API_KEY}"},
                json={"inputs": prompt, "parameters": {"max_new_tokens": 150, "temperature": 0.7}}
            )
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and data:
                    generated_text = data[0].get("generated_text", "")
                    # Clean up the response to remove the prompt if repeated
                    if generated_text.startswith(prompt):
                        generated_text = generated_text[len(prompt):].strip()
                    return generated_text.strip()
            else:
                logger.error(f"HuggingFace API error: {response.status_code} - {response.text}")
        except Exception as e:
            logger.error(f"Error generating insight with HuggingFace API: {e}")

    # Enhanced fallback templates with more unique content per company
    if company_name.lower() == "stripe":
        return f"Stripe's dominance in payment processing, backed by ${funding_millions}M funding and {growth_rate}% growth, positions them uniquely for AI-driven fraud detection and personalized financial insights. Their {github_repos} GitHub repos suggest strong engineering culture, but risks include regulatory compliance in AI-powered lending decisions."
    elif company_name.lower() == "airbnb":
        return f"Airbnb's marketplace model, with ${funding_millions}M funding and {growth_rate}% growth, could leverage AI for dynamic pricing and personalized travel recommendations. Their {github_repos} repositories indicate robust tech infrastructure, but challenges include algorithmic bias in host-guest matching and data privacy concerns."
    elif company_name.lower() == "uber":
        return f"Uber's logistics network, fueled by ${funding_millions}M funding and {growth_rate}% growth, is ripe for AI optimization in route prediction and demand forecasting. With {github_repos} GitHub projects, they have the technical foundation, but must address ethical AI in autonomous vehicles and fair labor practices."
    elif company_name.lower() == "slack":
        return f"Slack's communication platform, with ${funding_millions}M funding and {growth_rate}% growth, can integrate AI for intelligent message summarization and productivity analytics. Their {github_repos} open-source contributions show innovation potential, but privacy risks in workplace AI monitoring are significant."
    elif company_name.lower() == "notion":
        return f"Notion's workspace tool, backed by ${funding_millions}M funding and {growth_rate}% growth, is ideal for AI-powered content generation and knowledge management. Their {github_repos} repositories demonstrate flexibility, but challenges include data security in collaborative AI features."
    elif company_name.lower() == "zoom":
        return f"Zoom's video platform, with ${funding_millions}M funding and {growth_rate}% growth, can enhance meetings with AI transcription and virtual backgrounds. Their {github_repos} projects show technical prowess, but must navigate privacy concerns in AI-powered meeting analytics."
    elif company_name.lower() == "shopify":
        return f"Shopify's e-commerce platform, fueled by ${funding_millions}M funding and {growth_rate}% growth, is positioned for AI-driven personalized shopping experiences. With {github_repos} GitHub repos, they have strong developer tools, but face competition in AI merchant analytics."
    elif company_name.lower() == "gitlab":
        return f"GitLab's DevOps platform, with ${funding_millions}M funding and {growth_rate}% growth, can integrate AI for code review automation and CI/CD optimization. Their {github_repos} repositories reflect deep technical expertise, but security risks in AI-assisted development are critical."
    elif company_name.lower() == "databricks":
        return f"Databricks' data platform, backed by ${funding_millions}M funding and {growth_rate}% growth, is central to AI model training and analytics. Their {github_repos} projects show advanced capabilities, but must address data governance in AI applications."
    elif company_name.lower() == "coinbase":
        return f"Coinbase's crypto exchange, with ${funding_millions}M funding and {growth_rate}% growth, can use AI for market prediction and fraud prevention. Their {github_repos} repositories indicate blockchain expertise, but regulatory challenges in AI-driven trading are substantial."
    elif company_name.lower() == "twilio":
        return f"Twilio's communication APIs, fueled by ${funding_millions}M funding and {growth_rate}% growth, are perfect for AI-powered customer service automation. With {github_repos} GitHub repos, they have developer-friendly tools, but must ensure ethical AI in automated messaging."
    elif company_name.lower() == "atlassian":
        return f"Atlassian tools like Jira, with ${funding_millions}M funding and {growth_rate}% growth, can incorporate AI for project management insights. Their {github_repos} contributions show collaborative focus, but privacy in AI team analytics is a concern."
    elif company_name.lower() == "snowflake":
        return f"Snowflake's data warehouse, backed by ${funding_millions}M funding and {growth_rate}% growth, enables AI-driven data insights and analytics. Their {github_repos} projects demonstrate scalability, but data sovereignty in AI processing is key."
    elif company_name.lower() == "mongodb":
        return f"MongoDB's NoSQL database, with ${funding_millions}M funding and {growth_rate}% growth, supports AI applications in flexible data management. Their {github_repos} repositories show innovation, but performance optimization for AI workloads is essential."
    elif company_name.lower() == "docker":
        return f"Docker's containerization, fueled by ${funding_millions}M funding and {growth_rate}% growth, is foundational for AI model deployment. With {github_repos} GitHub repos, they have container expertise, but security in AI container orchestration is critical."
    else:
        # Generic fallback for unknown companies
        templates = [
            f"{company_name}, {description}, with ${funding_millions}M in funding and {growth_rate}% annual growth, is rapidly expanding in the {industry} sector, making it a prime candidate for AI integration to optimize operations and drive innovation.",
            f"Boasting {github_repos} GitHub repositories, {company_name}, {description}, demonstrates strong technical expertise in {industry}, positioning them for AI-driven advancements in product development and customer engagement.",
            f"As a {industry} leader with {growth_rate}% growth and significant funding of ${funding_millions}M, {company_name}, {description}, is well-positioned to leverage AI technologies for enhanced scalability and market dominance.",
            f"{company_name}'s active GitHub presence with {github_repos} repositories, combined with {growth_rate}% growth in {industry}, indicates a tech-savvy approach that aligns perfectly with AI adoption strategies. {description}",
            f"With substantial funding of ${funding_millions}M and {growth_rate}% growth trajectory, {company_name}, {description}, in the {industry} space is ideally suited for AI implementations to accelerate product innovation and operational efficiency.",
            f"The {industry} company's {github_repos} GitHub projects and {growth_rate}% growth rate, backed by ${funding_millions}M funding, suggest {company_name}, {description}, is ready to embrace AI for competitive advantage.",
            f"{company_name}, {description}, a {industry} innovator with {growth_rate}% growth and ${funding_millions}M funding, can utilize AI to enhance their {github_repos} open-source contributions and market position.",
            f"Given {company_name}'s {growth_rate}% growth in {industry} and ${funding_millions}M funding, integrating AI could amplify their impact, especially with their active {github_repos} GitHub repositories. {description}",
        ]
        return random.choice(templates)
