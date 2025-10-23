import { motion } from "framer-motion";
import { Building2, MapPin, Users, TrendingUp, Eye, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CompanyCardProps {
  company: {
    id: number;
    name: string;
    industry: string;
    description: string;
    location: string;
    employees: string;
    funding: number;
    score: number;
    aiReadiness: number;
    strategicFit: number;
    email?: string;
    phone?: string;
    website?: string;
    linkedin?: string;
  };
  onViewDetails?: () => void;
  onContact?: () => void;
  index?: number;
}

function getScoreBadgeVariant(score: number) {
  if (score >= 80) return "default";
  if (score >= 60) return "secondary";
  return "outline";
}

export default function CompanyCard({ company, onViewDetails, onContact, index = 0 }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="p-6 hover-elevate active-elevate-2 transition-all" data-testid={`card-company-${company.id}`}>
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-lg">{company.name}</h3>
                <p className="truncate text-sm text-muted-foreground">{company.industry}</p>
              </div>
            </div>
            <Badge variant={getScoreBadgeVariant(company.score)} className="shrink-0">
              Score: {company.score}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {company.description}
          </p>

          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{company.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{company.employees} employees</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              <span>{company.funding}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="flex gap-4 text-xs">
              <div>
                <p className="text-muted-foreground">AI Readiness</p>
                <p className="font-semibold">{company.aiReadiness}%</p>
              </div>
              <div>
                <p className="text-muted-foreground">Strategic Fit</p>
                <p className="font-semibold">{company.strategicFit}%</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={onContact}
                className="gap-2"
              >
                <Mail className="h-4 w-4" />
                Contact
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={onViewDetails}
                className="gap-2"
                data-testid={`button-view-details-${company.id}`}
              >
                <Eye className="h-4 w-4" />
                Details
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
