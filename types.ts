
export interface GroundingSource {
  uri: string;
  title: string;
}

export interface TradeAnalysisResult {
  text: string;
  sources: GroundingSource[];
  timestamp: string;
}

export interface LeadResult {
  companyName: string;
  region: string;
  focus: string;
  matchScore: number;
  description: string;
}

export enum AppTab {
  QUERY = 'QUERY',
  ANALYSIS = 'ANALYSIS',
  HS_LIBRARY = 'HS_LIBRARY',
  POLICY = 'POLICY',
  LINKEDIN_TRENDS = 'LINKEDIN_TRENDS',
  CUSTOMER_SEARCH = 'CUSTOMER_SEARCH',
  COMMUNITY = 'COMMUNITY'
}
