export interface ServiceModule {
  id: string;
  title: string;
  shortDescription: string;
  iconName: string;
  threatLevelTitle?: string;
  parameters: {
    label: string;
    min: number;
    max: number;
    default: number;
    unit: string;
  }[];
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Security" | "Cloud" | "IT Support" | "Custom Software" | "Web Design" | "Marketing";
  client: string;
  description: string;
  metrics: { label: string; value: string }[];
  threatOvercome: string;
  solution: string;
  imageUrl?: string;
}

export interface AssessmentForm {
  companyName: string;
  industry: string;
  employees: string;
  hasMFA: string;
  backupFrequency: string;
  securityTraining: string;
  hasFirewall: string;
  complianceNeeds: string[];
  additionalInfo: string;
}

export interface AssessmentResult {
  riskScore: number;
  riskLevel: "Critical" | "High" | "Medium" | "Low";
  executiveSummary: string;
  vulnerabilities: {
    title: string;
    description: string;
    severity: "High" | "Medium" | "Low";
  }[];
  recommendations: {
    priority: "Immediate" | "Phase 1" | "Phase 2";
    title: string;
    steps: string[];
  }[];
}
