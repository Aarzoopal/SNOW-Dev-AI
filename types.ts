
export type View = 'script-generator' | 'code-analyzer' | 'ticket-analyzer';

export enum ScriptType {
  BUSINESS_RULE = 'Business Rule',
  SCRIPT_INCLUDE = 'Script Include',
  CLIENT_SCRIPT = 'Client Script',
  UI_ACTION = 'UI Action',
  TRANSFORM_MAP = 'Transform Map',
}

export interface AnalysisResult {
  potentialIssues: string[];
  performanceOptimizations: string[];
  securityGaps: string[];
  codingStandards: string[];
}

export interface TicketAnalysis {
  ticketType: string;
  suggestedResolution: string[];
}
