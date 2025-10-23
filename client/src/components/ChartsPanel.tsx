import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Sparkles } from "lucide-react";

interface ChartsPanelProps {
  readinessData?: Array<{ range: string; count: number }>;
  industryData?: Array<{ name: string; value: number }>;
  onExportCSV?: () => void;
  onDownloadPDF?: () => void;
  onGenerateInsights?: () => void;
}

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

export default function ChartsPanel({
  readinessData = [],
  industryData = [],
  onExportCSV,
  onDownloadPDF,
  onGenerateInsights
}: ChartsPanelProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Analytics & Export</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={onExportCSV}
            data-testid="button-export-csv"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={onDownloadPDF}
            data-testid="button-download-pdf"
          >
            <FileText className="h-4 w-4" />
            PDF Report
          </Button>
          <Button
            variant="default"
            size="sm"
            className="gap-2"
            onClick={onGenerateInsights}
            data-testid="button-generate-insights"
          >
            <Sparkles className="h-4 w-4" />
            AI Insights
          </Button>
        </div>
      </div>

      <Card className="p-4">
        <h4 className="mb-4 text-sm font-semibold">AI Readiness Distribution</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={readinessData}>
            <XAxis dataKey="range" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-4">
        <h4 className="mb-4 text-sm font-semibold">Industry Breakdown</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={industryData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {industryData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
