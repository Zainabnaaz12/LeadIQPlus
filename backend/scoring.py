def calculate_fit_score(lead):
    """
    Calculate fit score based on industry, github_repos, funding, growth_rate.
    Simple weighted formula.
    """
    industry_weights = {
        "AI/ML": 1.0,
        "SaaS": 0.9,
        "FinTech": 0.8,
        "HealthTech": 0.8,
        "Cybersecurity": 0.7,
        # Add more as needed
    }
    industry_score = industry_weights.get(lead.industry, 0.5)
    
    github_score = min(lead.github_repos / 100, 1.0)  # Normalize to 0-1
    funding_score = min(lead.funding / 100, 1.0)  # Assume funding in millions
    growth_score = min(lead.growth_rate / 100, 1.0)  # Assume percentage
    
    fit_score = (industry_score * 0.4 + github_score * 0.3 + funding_score * 0.2 + growth_score * 0.1) * 100
    return round(fit_score, 2)
