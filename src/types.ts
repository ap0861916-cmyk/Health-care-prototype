export type ModelType =
  | 'sarima'
  | 'holt_winters'
  | 'random_forest'
  | 'gradient_boosting'
  | 'moving_average'
  | 'naive';

export interface DailyUACRecord {
  date: string; // YYYY-MM-DD
  apprehendedCBP: number; // Children apprehended and placed in CBP custody
  inCBPCustody: number; // Active CBP care load
  transferredOutCBP: number; // Children transferred out of CBP custody (Flow into HHS)
  inHHSCare: number; // Active HHS care load
  dischargedHHS: number; // Successful sponsor placements
  netPressure: number; // transferredOutCBP - dischargedHHS
}

export interface ForecastPoint {
  date: string;
  isHistorical: boolean;
  actualHHS?: number;
  actualDischarges?: number;
  // Predicted values for HHS Care Load
  predictedHHS: number;
  ci80Lower: number;
  ci80Upper: number;
  ci95Lower: number;
  ci95Upper: number;
  // Predicted Discharge Demand
  predictedDischargeDemand: number;
  dischargeCapacity: number;
  // Individual model predictions for overlay
  modelPredictions: Record<ModelType, number>;
}

export interface ModelMetrics {
  modelType: ModelType;
  modelName: string;
  category: 'Baseline' | 'Statistical' | 'Machine Learning';
  mae: number; // Mean Absolute Error
  rmse: number; // Root Mean Squared Error
  mape: number; // Mean Absolute Percentage Error (%)
  horizon7dError: number;
  horizon14dError: number;
  horizon30dError: number;
  description: string;
  strengths: string[];
}

export interface TimeSeriesDecompositionPoint {
  date: string;
  observed: number;
  trend: number;
  seasonality: number;
  residual: number;
}

export interface ScenarioConfig {
  intakeSurgePercent: number; // e.g. 0 to 100% surge
  dischargeBottleneckPercent: number; // -50% to +50% change in discharge processing capacity
  policyEnforcementFactor: number; // 0.8 to 1.5 multiplier
  licensedCapacity: number; // e.g., 12000 beds
  sponsorVerificationDays: number; // average days to verify sponsors
}

export interface ScenarioResult {
  daysToBreach: number | null; // null if no breach within horizon
  peakCareLoad: number;
  peakCareLoadDate: string;
  capacityBreachProbability: number;
  surgeLeadTimeDays: number;
  requiredBedExpansion: number;
  dailyDischargeDeficitPeak: number;
}

export interface KPISummary {
  currentCareLoad: number;
  careLoadTrendChange: number; // % change over 7 days
  dailyIntake: number;
  dailyDischarges: number;
  netFlowPressure: number;
  projected14dPeak: number;
  forecastAccuracyMAPE: number;
  surgeLeadTime: number; // days
  capacityBreachRisk: number; // %
  licensedCapacity: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Forecasting Methodology' | 'Operational Guidance' | 'Dataset & Metrics' | 'Capacity & Compliance';
}

export interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Contract' | 'Remote';
  clearance: string;
  experienceLevel: string;
  description: string;
  requirements: string[];
  postedDate: string;
}
