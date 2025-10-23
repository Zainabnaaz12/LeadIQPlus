import { motion, AnimatePresence } from "framer-motion";
import { X, Building2, MapPin, Users, DollarSign, Github, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import CountUp from "react-countup";

interface Company {
  id: number;
  name: string;
  industry: string;
  description: string;
  location: string;
  employees: string;
  funding: string;
  score: number;
  aiReadiness: number;
  strategicFit: number;
  githubRepos?: number;
  growthRate?: string;
  insight?: string;
  outreachMessage?: string;
}

interface DetailsModalProps {
  company: Company | null;
  isOpen: boolean;
  onClose: () => void;
  onContact?: () => void;
  onExport?: () => void;
}

export default function DetailsModal({ company, isOpen, onClose, onContact, onExport }: DetailsModalProps) {
  if (!company) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            data-testid="modal-overlay"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-screen w-full max-w-2xl overflow-y-auto bg-background shadow-2xl"
            data-testid="modal-details"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-background/95 p-6 backdrop-blur">
              <h2 className="text-2xl font-bold">Company Details</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                data-testid="button-close-modal"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold">{company.name}</h3>
                  <p className="text-muted-foreground">{company.industry}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant="secondary">{company.funding}</Badge>
                    <Badge variant="outline">{company.location}</Badge>
                  </div>
                </div>
              </div>

              <Card className="p-6">
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Final Score</p>
                    <p className="text-3xl font-bold text-primary">
                      <CountUp end={company.score} duration={2} />
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">AI Readiness</p>
                    <p className="text-3xl font-bold text-blue-500">
                      {company.aiReadiness}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Strategic Fit</p>
                    <p className="text-3xl font-bold text-accent">
                      {company.strategicFit}%
                    </p>
                  </div>
                </div>
              </Card>

              <div className="space-y-3">
                <h4 className="font-semibold">Company Overview</h4>
                <p className="text-sm text-muted-foreground">{company.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 rounded-lg border p-4">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Employees</p>
                    <p className="font-semibold">{company.employees}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border p-4">
                  <DollarSign className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Funding Stage</p>
                    <p className="font-semibold">{company.funding}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border p-4">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-semibold">{company.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border p-4">
                  <Github className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">GitHub Repos</p>
                    <p className="font-semibold">{company.githubRepos || 'N/A'}</p>
                  </div>
                </div>
              </div>

              {company.insight && (
                <Card className="border-primary/20 bg-primary/5 p-4">
                  <div className="flex gap-2">
                    <Sparkles className="h-5 w-5 shrink-0 text-primary" />
                    <div className="space-y-1">
                      <p className="font-semibold">AI-Generated Insight</p>
                      <p className="text-sm text-muted-foreground">{company.insight}</p>
                    </div>
                  </div>
                </Card>
              )}

              {company.outreachMessage && (
                <Card className="border-accent/20 bg-accent/5 p-4">
                  <div className="flex gap-2">
                    <Send className="h-5 w-5 shrink-0 text-accent" />
                    <div className="space-y-1">
                      <p className="font-semibold">Recommended Outreach</p>
                      <p className="text-sm text-muted-foreground">{company.outreachMessage}</p>
                    </div>
                  </div>
                </Card>
              )}

              <div className="flex gap-3">
                <Button className="flex-1 gap-2" onClick={onContact} data-testid="button-contact">
                  <Send className="h-4 w-4" />
                  Contact Lead
                </Button>
                <Button variant="outline" className="flex-1" onClick={onExport} data-testid="button-export">
                  Export Details
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
