import { motion } from "framer-motion";
import { TrendingUp, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CountUp from "react-countup";

interface Lead {
  id: number;
  name: string;
  industry: string;
  score: number;
  aiReadiness: number;
  strategicFit: number;
}

interface LeaderboardProps {
  leads: Lead[];
  onSelectLead?: (lead: Lead) => void;
}

function getScoreColor(score: number) {
  if (score >= 80) return "text-green-500";
  if (score >= 60) return "text-blue-500";
  if (score >= 40) return "text-yellow-500";
  return "text-red-500";
}

export default function Leaderboard({ leads, onSelectLead }: LeaderboardProps) {
  const topLeads = leads.slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">Top Leads</h2>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
        {topLeads.map((lead, index) => (
          <motion.div
            key={lead.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="snap-start"
          >
            <Card
              className="min-w-[280px] cursor-pointer p-6 hover-elevate active-elevate-2 transition-all"
              onClick={() => onSelectLead?.(lead)}
              data-testid={`card-leader-${lead.id}`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{lead.name}</p>
                        <p className="text-sm text-muted-foreground">{lead.industry}</p>
                      </div>
                    </div>
                  </div>
                  <Badge className="shrink-0" variant="secondary">
                    #{index + 1}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-muted-foreground">Final Score</span>
                    <span className={`text-2xl font-bold ${getScoreColor(lead.score)}`}>
                      <CountUp end={lead.score} duration={2} />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">AI Readiness</span>
                      <span className="font-medium">{lead.aiReadiness}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Strategic Fit</span>
                      <span className="font-medium">{lead.strategicFit}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
