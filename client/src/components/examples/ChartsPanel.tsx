import ChartsPanel from '../ChartsPanel';

const mockReadinessData = [
  { range: "0-20", count: 2 },
  { range: "21-40", count: 5 },
  { range: "41-60", count: 8 },
  { range: "61-80", count: 12 },
  { range: "81-100", count: 15 }
];

const mockIndustryData = [
  { name: "SaaS", value: 30 },
  { name: "FinTech", value: 25 },
  { name: "HealthTech", value: 20 },
  { name: "AI/ML", value: 15 },
  { name: "Other", value: 10 }
];

export default function ChartsPanelExample() {
  return (
    <div className="p-6 bg-background max-w-md">
      <ChartsPanel
        readinessData={mockReadinessData}
        industryData={mockIndustryData}
        onExportCSV={() => console.log('Export CSV')}
        onDownloadPDF={() => console.log('Download PDF')}
        onGenerateInsights={() => console.log('Generate Insights')}
      />
    </div>
  );
}
