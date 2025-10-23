import CompanyCard from '../CompanyCard';

const mockCompany = {
  id: 1,
  name: "TechCorp AI",
  industry: "AI/ML",
  description: "Leading AI platform providing enterprise machine learning solutions with automated model deployment and monitoring capabilities.",
  location: "San Francisco, CA",
  employees: "150",
  funding: "Series B",
  score: 92,
  aiReadiness: 95,
  strategicFit: 88
};

export default function CompanyCardExample() {
  return (
    <div className="p-6 bg-background max-w-md">
      <CompanyCard 
        company={mockCompany}
        onViewDetails={() => console.log('View details clicked')}
      />
    </div>
  );
}
