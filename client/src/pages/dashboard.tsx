import { useState, useEffect } from "react";
import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import Leaderboard from "@/components/Leaderboard";
import CompanyCard from "@/components/CompanyCard";
import DetailsModal from "@/components/DetailsModal";
import ChartsPanel from "@/components/ChartsPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/ThemeContext";

export default function Dashboard() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [chatQuery, setChatQuery] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [filters, setFilters] = useState<any>({});
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();

  const fetchLeads = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/leads');
      const data = await res.json();
        const mapped = data.map((lead: any) => ({
          id: lead.id,
          name: lead.company_name,
          industry: lead.industry,
          location: lead.location,
          funding: lead.funding,
          score: lead.fit_score,
          aiReadiness: lead.growth_rate,
          strategicFit: lead.fit_score,
          githubRepos: lead.github_repos,
          growthRate: lead.growth_rate,
          insight: lead.insight,
          description: lead.insight || 'No description',
          employees: 'N/A',
          email: lead.email,
          phone: lead.phone,
          website: lead.website,
          linkedin: lead.linkedin
        }));
      setLeads(mapped);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleViewDetails = (company: any) => {
    setSelectedCompany(company);
    setIsModalOpen(true);
  };

  const handleContact = (company: any) => {
    setSelectedContact(company);
    setIsContactModalOpen(true);
  };

  const handleFilter = (newFilters: any) => {
    setFilters(newFilters);
    toast({
      title: "Filters Applied",
      description: "Lead list updated based on your filters.",
    });
  };

  const handleMyAccount = () => {
    setIsAccountModalOpen(true);
  };

  const handleSettings = () => {
    setIsSettingsModalOpen(true);
  };

  const handleScore = async () => {
    try {
      await fetch('http://localhost:8000/api/score', { method: 'POST' });
      await fetchLeads();
      toast({
        title: "AI Scoring Complete",
        description: "All leads have been analyzed and scored.",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('http://localhost:8000/api/leads/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        await fetchLeads();
        toast({
          title: "CSV Uploaded",
          description: `${file.name} has been processed successfully.`,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerateData = async () => {
    try {
      await fetch('http://localhost:8000/api/generate_data', { method: 'POST' });
      await fetchLeads();
      toast({
        title: "Sample Data Generated",
        description: "Leads have been populated successfully.",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenChat = () => {
    setIsChatOpen(true);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      handleChat(newMessage);
      setNewMessage("");
    }
  };

  const handleChatSubmit = (query: string) => {
    setChatQuery(query);
    handleChat(query);
  };

  const handleChat = async (query?: string) => {
    const q = query || chatQuery;
    if (!q.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', content: q }]);
    try {
      const res = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q })
      });
      const data = await res.json();
      if (data.leads) {
        const mapped = data.leads.map((lead: any) => ({
          id: lead.id,
          name: lead.company_name,
          industry: lead.industry,
          location: lead.location,
          funding: lead.funding,
          score: lead.fit_score,
          aiReadiness: lead.growth_rate,
          strategicFit: lead.fit_score,
          githubRepos: lead.github_repos,
          growthRate: lead.growth_rate,
          insight: lead.insight,
          description: lead.insight || 'No description',
          employees: 'N/A',
          email: lead.email,
          phone: lead.phone,
          website: lead.website,
          linkedin: lead.linkedin
        }));
        setLeads(mapped);
        setChatMessages(prev => [...prev, { role: 'assistant', content: `Found ${mapped.length} matching leads: ${mapped.map((l: any) => l.name).join(', ')}` }]);
        toast({
          title: "Chat Results",
          description: `Found ${mapped.length} matching leads.`,
        });
      } else if (data.response) {
        setChatMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        toast({
          title: "AI Response",
          description: data.response,
        });
      }
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Error occurred.' }]);
    }
  };

  const filteredLeads = leads.filter((lead: any) => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.industry.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesScore = filters.scoreRange ? 
      lead.score >= filters.scoreRange[0] && lead.score <= filters.scoreRange[1] : true;

    const matchesIndustry = filters.selectedIndustries ?
      filters.selectedIndustries.length === 0 || filters.selectedIndustries.some((ind: string) => lead.industry.toLowerCase().includes(ind.toLowerCase())) : true;

    const matchesLocation = filters.selectedLocations ?
      filters.selectedLocations.length === 0 || filters.selectedLocations.some((loc: string) => lead.location.toLowerCase().includes(loc.toLowerCase())) : true;

    const matchesFunding = filters.selectedFunding ?
      filters.selectedFunding.length === 0 || filters.selectedFunding.some((fund: string) => String(lead.funding).toLowerCase().includes(fund.toLowerCase())) : true;

    const matchesEmployees = filters.employeeRange ? 
      filters.employeeRange === "all" || lead.employees === filters.employeeRange : true;

    return matchesSearch && matchesScore && matchesIndustry && matchesLocation && matchesFunding && matchesEmployees;
  });

  const readinessData = leads.reduce((acc: any[], lead: any) => {
    const score = lead.score;
    const range = `${Math.floor(score / 20) * 20}-${Math.floor(score / 20) * 20 + 19}`;
    const existing = acc.find((r: any) => r.range === range);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ range, count: 1 });
    }
    return acc;
  }, []);

  const industryData = leads.reduce((acc: any[], lead: any) => {
    const existing = acc.find((i: any) => i.name === lead.industry);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: lead.industry, value: 1 });
    }
    return acc;
  }, []);

  const onDownloadPDF = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/pdf_report');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'report.pdf';
      a.click();
      toast({
        title: "PDF Generated",
        description: "Your report is ready for download.",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const exportCompany = (company: any) => {
    const csv = `Name,Industry,Location,Funding,Score,AI Readiness,Strategic Fit,Description,Employees,Email,Phone,Website,LinkedIn,GitHub Repos,Growth Rate,Insight\n${company.name},${company.industry},${company.location},${company.funding},${company.score},${company.aiReadiness},${company.strategicFit},"${company.description}",${company.employees},${company.email},${company.phone},${company.website},${company.linkedin},${company.githubRepos},${company.growthRate},"${company.insight}"`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${company.name}_details.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Export Complete",
      description: `${company.name} details exported as CSV.`,
    });
  };

  return (
    <div className="flex h-screen flex-col">
      <TopNav onSearch={setSearchQuery} onChat={handleOpenChat} onMyAccount={handleMyAccount} onSettings={handleSettings} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          onFilter={handleFilter}
          onScore={handleScore}
          onUpload={handleUpload}
          onGenerateData={handleGenerateData}
        />
        <main className="flex flex-1 gap-6 overflow-hidden p-6">
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto">
            <Leaderboard
              leads={filteredLeads}
              onSelectLead={handleViewDetails}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {filteredLeads.map((lead: any, index: number) => (
                <CompanyCard
                  key={lead.id}
                  company={lead}
                  onViewDetails={() => handleViewDetails(lead)}
                  onContact={() => handleContact(lead)}
                  index={index}
                />
              ))}
            </div>
          </div>
          <aside className="w-96 shrink-0 overflow-y-auto">
            <ChartsPanel
              readinessData={readinessData}
              industryData={industryData}
              onExportCSV={() => {
                console.log("Exporting CSV...");
                toast({
                  title: "Export Started",
                  description: "Your CSV file is being prepared.",
                });
              }}
              onDownloadPDF={onDownloadPDF}
              onGenerateInsights={() => {
                console.log("Generating insights...");
                toast({
                  title: "AI Insights Generated",
                  description: "Strategic recommendations are ready.",
                });
              }}
            />
          </aside>
        </main>
      </div>
      <DetailsModal
        company={selectedCompany}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onContact={() => handleContact(selectedCompany)}
        onExport={() => exportCompany(selectedCompany)}
      />
      {/* Contact Modal */}
      {selectedContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Contact {selectedContact.name}</h2>
            <div className="space-y-2 text-black">
              <p><strong>Email:</strong> {selectedContact.email || 'N/A'}</p>
              <p><strong>Phone:</strong> {selectedContact.phone || 'N/A'}</p>
              <p><strong>Website:</strong> <a href={selectedContact.website} target="_blank" rel="noopener noreferrer" className="text-blue-500">{selectedContact.website || 'N/A'}</a></p>
              <p><strong>LinkedIn:</strong> <a href={selectedContact.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-500">{selectedContact.linkedin || 'N/A'}</a></p>
            </div>
            <button
              onClick={() => {
                setSelectedContact(null);
                setIsContactModalOpen(false);
              }}
              className="mt-4 px-4 py-2 bg-gray-500 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* My Account Modal */}
      {isAccountModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-background p-6 rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">My Account</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsAccountModalOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Name</label>
                <Input value="John Doe" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <Input value="john@example.com" readOnly />
              </div>
              <div>
                <label className="block text-sm font-medium">Role</label>
                <Input value="Lead Analyst" readOnly />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-background p-6 rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Settings</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsSettingsModalOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Dark Mode</label>
                <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Notifications</label>
                <Switch checked={true} onCheckedChange={() => {}} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Chat Overlay */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-background p-6 rounded-lg shadow-lg w-full max-w-md h-3/4 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">AI Chat</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsChatOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto mb-4 space-y-2">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs p-3 rounded-lg ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Ask about leads..."
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Button onClick={handleSendMessage}>Send</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
