import { useState } from 'react';
import DetailsModal from '../DetailsModal';
import { Button } from '@/components/ui/button';

const mockCompany = {
  id: 1,
  name: "TechCorp AI",
  industry: "AI/ML",
  description: "TechCorp AI is a leading provider of enterprise machine learning solutions, specializing in automated model deployment, real-time monitoring, and AI-driven analytics. Their platform enables businesses to integrate cutting-edge AI capabilities seamlessly into existing workflows.",
  location: "San Francisco, CA",
  employees: "150",
  funding: "Series B - $25M",
  score: 92,
  aiReadiness: 95,
  strategicFit: 88,
  githubRepos: 23,
  growthRate: "45% YoY",
  insight: "High AI readiness with strong technical foundation. Active open-source community and proven track record in enterprise deployments. Perfect fit for AI-RaaS expansion.",
  outreachMessage: "Hi [Name], I noticed TechCorp AI's impressive ML infrastructure. Our AI-RaaS platform could accelerate your deployment pipeline by 3x. Would love to discuss how we can support your enterprise expansion."
};

export default function DetailsModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6 bg-background">
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <DetailsModal 
        company={mockCompany}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
