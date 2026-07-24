export interface TechnicalSection {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  bulletPoints?: string[];
  tableData?: { headers: string[]; rows: string[][] };
}

export const technicalDocSections: TechnicalSection[] = [
  {
    id: 'background',
    title: 'Background and Context',
    subtitle: 'U.S. Department of Health and Human Services (HHS) - Unaccompanied Alien Children (UAC) Program',
    content: `The UAC Program operates in a high-uncertainty environment, where sudden changes in border activity, policy enforcement, or regional crises can rapidly increase the number of children entering federal care.

While descriptive analytics explain what has already happened, HHS decision-makers require forward-looking intelligence to answer key strategic questions:
• How many children will be under HHS care in the coming days or weeks?
• Will discharge capacity be sufficient to offset incoming transfers?
• When should shelters, medical staff, and caseworkers be scaled up in advance?

This project introduces predictive modeling to enable proactive, rather than reactive, healthcare and child-welfare planning across federal facilities.`,
    bulletPoints: [
      'Transition from historical reactive logging to automated predictive intelligence.',
      'Proactive shelter bed allocation and medical staffing pre-positioning.',
      'Anticipation of border surge pressure to prevent facility overcrowding.',
    ],
  },
  {
    id: 'problem-statement',
    title: 'Problem Statement',
    subtitle: 'Operational Bottlenecks in Care Management',
    content: `Despite maintaining high-quality daily time-series records, the UAC Program previously lacked short-term care load forecasts, predictive discharge (sponsor placement) estimates, and automated early-warning capacity breach alerts.

As a result, operational responses were often delayed, leading to operational friction:`,
    bulletPoints: [
      'Overcrowding Risk: Sudden influxes exceeding temporary shelter bed limits.',
      'Staff Burnout: Overburdened caseworkers and healthcare personnel during unannounced surges.',
      'Extended Length of Stay: Sponsor verification delays causing unnecessary prolonged stay for children.',
    ],
  },
  {
    id: 'objectives',
    title: 'Project Objectives & Scope',
    content: `The primary objective is to implement an enterprise-grade time-series forecasting web portal to deliver short-term care load projections and placement demand intelligence.`,
    bulletPoints: [
      'Primary Objective 1: Forecast daily children in HHS care over 7, 14, 30, and 60-day horizons.',
      'Primary Objective 2: Estimate daily intake vs. exit net pressure imbalance.',
      'Primary Objective 3: Predict short-term discharge (sponsor placement) demand.',
      'Secondary Objective 1: Provide early-warning lead times for facility and healthcare planners.',
      'Secondary Objective 2: Quantify forecast uncertainty with 80% and 95% confidence bounds.',
      'Secondary Objective 3: Benchmarking statistical models (ARIMA, Holt-Winters) against machine learning ensembles (Random Forest, Gradient Boosting).',
    ],
  },
  {
    id: 'dataset-description',
    title: 'Dataset Schema & Column Mapping',
    content: `The dataset captures daily operational flows between CBP custody and HHS care facilities.`,
    tableData: {
      headers: ['Column Name', 'Data Type', 'Description & Operational Significance'],
      rows: [
        ['Date', 'Datetime', 'Daily reporting timestamp'],
        ['Children apprehended and placed in CBP custody', 'Integer', 'Daily border intake volume'],
        ['Children in CBP custody', 'Integer', 'Active CBP holding inventory (pre-HHS transfer)'],
        ['Children transferred out of CBP custody', 'Integer', 'Flow rate entering the HHS federal care system'],
        ['Children in HHS Care', 'Integer', 'Active total bed occupancy across HHS shelter networks'],
        ['Children discharged from HHS Care', 'Integer', 'Successful sponsor placements and family reunifications'],
      ],
    },
  },
  {
    id: 'methodology',
    title: 'Analytical Methodology (Step-by-Step)',
    content: `A rigorous multi-step time-series pipeline ensures maximum forecast reliability and validation:`,
    bulletPoints: [
      '1. Time-Series Preparation: Missing day interpolation, continuity validation, and additive/multiplicative decomposition into Trend, Seasonality, and Residuals.',
      '2. Feature Engineering: Construction of t-1, t-7, t-14 lag features, 7d/14d rolling means and variances, flow signals (Transfers - Discharges), and calendar day-of-week indicators.',
      '3. Train-Test Strategy: Strict chronologically sequential split (80% train, 20% test) with walk-forward expanding window validation.',
      '4. Multi-Model Architecture: Comparison of Naïve persistence, Moving Average, SARIMA, Holt-Winters Exponential Smoothing, Random Forest, and Gradient Boosting.',
      '5. Model Evaluation: Assessing MAE, RMSE, MAPE, and horizon degradation across 7, 14, and 30 days.',
    ],
  },
  {
    id: 'kpis',
    title: 'Key Performance Indicators (KPIs)',
    content: `The platform monitors four core operational KPIs:`,
    tableData: {
      headers: ['KPI Name', 'Formula / Concept', 'Target Goal'],
      rows: [
        ['Forecast Accuracy (%)', '100% - MAPE', 'Maintain > 98% accuracy across 14-day horizon'],
        ['Surge Lead Time (Days)', 'Days of advance notice before capacity threshold breach', 'Minimum 7-10 days of advance warning'],
        ['Capacity Breach Risk (%)', 'Probability of HHS care load exceeding licensed bed limit', 'Keep < 15% probability with proactive scaling'],
        ['Net Flow Pressure', 'Daily Transfers out of CBP - Daily Discharges from HHS', 'Equilibrium near 0 or negative during discharge ramp-ups'],
      ],
    },
  },
];
