import Leaderboard from '../Leaderboard';

const mockLeads = [
  { id: 1, company: "TechCorp AI", industry: "AI/ML", score: 92, aiReadiness: 95, strategicFit: 88 },
  { id: 2, company: "DataFlow Systems", industry: "SaaS", score: 88, aiReadiness: 90, strategicFit: 85 },
  { id: 3, company: "CloudVenture", industry: "FinTech", score: 85, aiReadiness: 82, strategicFit: 89 },
  { id: 4, company: "SmartHealth Pro", industry: "HealthTech", score: 81, aiReadiness: 78, strategicFit: 85 },
  { id: 5, company: "CyberShield Inc", industry: "Cybersecurity", score: 79, aiReadiness: 75, strategicFit: 84 },
];

export default function LeaderboardExample() {
  return (
    <div className="p-6 bg-background">
      <Leaderboard 
        leads={mockLeads}
        onSelectLead={(l) => console.log('Selected:', l.company)}
      />
    </div>
  );
}
