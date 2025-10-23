import { useState } from "react";
import { Filter, Upload, Sparkles, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SidebarProps {
  onFilter?: (filters: any) => void;
  onScore?: () => void;
  onUpload?: (file: File) => void;
  onGenerateData?: () => void;
}

const industries = ["SaaS", "FinTech", "HealthTech", "E-commerce", "AI/ML", "Cybersecurity"];
const fundingStages = ["Seed", "Series A", "Series B", "Series C+", "IPO"];
const locations = ["San Francisco", "New York", "London", "Berlin", "Remote"];

export default function Sidebar({ onFilter, onScore, onUpload, onGenerateData }: SidebarProps) {
  const [scoreRange, setScoreRange] = useState([0, 100]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedFunding, setSelectedFunding] = useState<string[]>([]);
  const [employeeRange, setEmployeeRange] = useState("all");

  const handleIndustryToggle = (industry: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industry)
        ? prev.filter((i) => i !== industry)
        : [...prev, industry]
    );
  };

  const handleLocationToggle = (location: string) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
  };

  const handleFundingToggle = (funding: string) => {
    setSelectedFunding((prev) =>
      prev.includes(funding)
        ? prev.filter((f) => f !== funding)
        : [...prev, funding]
    );
  };

  return (
    <aside className="flex h-full w-64 flex-col gap-6 overflow-y-auto border-r bg-sidebar p-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-sidebar-foreground" />
          <h2 className="text-lg font-semibold">Filters</h2>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-3">
          <Label className="text-sm font-medium">Score Range</Label>
          <Slider
            value={scoreRange}
            onValueChange={setScoreRange}
            max={100}
            step={1}
            className="w-full"
            data-testid="slider-score-range"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{scoreRange[0]}</span>
            <span>{scoreRange[1]}</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Industry</Label>
          <div className="space-y-2">
            {industries.map((industry) => (
              <div key={industry} className="flex items-center space-x-2">
                <Checkbox
                  id={industry}
                  checked={selectedIndustries.includes(industry)}
                  onCheckedChange={() => handleIndustryToggle(industry)}
                  data-testid={`checkbox-industry-${industry.toLowerCase()}`}
                />
                <label
                  htmlFor={industry}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {industry}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Location</Label>
          <div className="space-y-2">
            {locations.map((location) => (
              <div key={location} className="flex items-center space-x-2">
                <Checkbox
                  id={location}
                  checked={selectedLocations.includes(location)}
                  onCheckedChange={() => handleLocationToggle(location)}
                  data-testid={`checkbox-location-${location.toLowerCase().replace(' ', '-')}`}
                />
                <label
                  htmlFor={location}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {location}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Funding Stage</Label>
          <div className="space-y-2">
            {fundingStages.map((funding) => (
              <div key={funding} className="flex items-center space-x-2">
                <Checkbox
                  id={funding}
                  checked={selectedFunding.includes(funding)}
                  onCheckedChange={() => handleFundingToggle(funding)}
                  data-testid={`checkbox-funding-${funding.toLowerCase().replace(' ', '-').replace('+', '')}`}
                />
                <label
                  htmlFor={funding}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {funding}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Employees</Label>
          <Select value={employeeRange} onValueChange={setEmployeeRange}>
            <SelectTrigger data-testid="select-employees">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sizes</SelectItem>
              <SelectItem value="1-10">1-10</SelectItem>
              <SelectItem value="11-50">11-50</SelectItem>
              <SelectItem value="51-200">51-200</SelectItem>
              <SelectItem value="201-500">201-500</SelectItem>
              <SelectItem value="500+">500+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {(selectedIndustries.length > 0 || selectedLocations.length > 0 || selectedFunding.length > 0) && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Active Filters</Label>
            <div className="flex flex-wrap gap-2">
              {selectedIndustries.map((industry) => (
                <Badge
                  key={industry}
                  variant="secondary"
                  className="gap-1"
                  data-testid={`badge-filter-${industry.toLowerCase()}`}
                >
                  {industry}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleIndustryToggle(industry)}
                  />
                </Badge>
              ))}
              {selectedLocations.map((location) => (
                <Badge
                  key={location}
                  variant="secondary"
                  className="gap-1"
                  data-testid={`badge-filter-${location.toLowerCase().replace(' ', '-')}`}
                >
                  {location}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleLocationToggle(location)}
                  />
                </Badge>
              ))}
              {selectedFunding.map((funding) => (
                <Badge
                  key={funding}
                  variant="secondary"
                  className="gap-1"
                  data-testid={`badge-filter-${funding.toLowerCase().replace(' ', '-').replace('+', '')}`}
                >
                  {funding}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleFundingToggle(funding)}
                  />
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <Button
          className="w-full gap-2"
          variant="default"
          onClick={() => onFilter?.({
            scoreRange,
            selectedIndustries,
            selectedLocations,
            selectedFunding,
            employeeRange
          })}
          data-testid="button-apply-filters"
        >
          <Filter className="h-4 w-4" />
          Apply Filters
        </Button>
        <Button
          className="w-full gap-2"
          variant="default"
          onClick={onScore}
          data-testid="button-run-scoring"
        >
          <Sparkles className="h-4 w-4" />
          Run AI Scoring
        </Button>
        <Button
          className="w-full gap-2"
          variant="outline"
          onClick={() => document.getElementById('csv-upload')?.click()}
          data-testid="button-upload-csv"
        >
          <Upload className="h-4 w-4" />
          Upload CSV
        </Button>
        <Button
          className="w-full gap-2"
          variant="outline"
          onClick={onGenerateData}
        >
          Generate Sample Data
        </Button>
        <input
          id="csv-upload"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload?.(file);
          }}
        />
      </div>
    </aside>
  );
}
