import { FAQItem } from '../types';

export const faqList: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Forecasting Methodology',
    question: 'How are the 80% and 95% confidence intervals calculated?',
    answer: 'Confidence intervals are derived from the root mean squared error (RMSE) of model residuals over historical walk-forward validation. The standard error expands proportional to the square root of the forecast horizon h (e.g. 1.28 * SE * sqrt(h) for 80% CI, and 1.96 * SE * sqrt(h) for 95% CI) to account for compounding uncertainty over time.',
  },
  {
    id: 'faq-2',
    category: 'Forecasting Methodology',
    question: 'Why does Gradient Boosting outperform SARIMA on short horizons?',
    answer: 'Gradient Boosting decision tree ensembles incorporate non-linear interactions between multi-lag border intake variables, 7-day rolling variance, and immediate net flow differentials (Transfers - Discharges). This allows ML models to react instantly to sudden border surge spikes, whereas linear SARIMA models adapt slightly slower.',
  },
  {
    id: 'faq-3',
    category: 'Operational Guidance',
    question: 'What triggers an Early Warning Capacity Alert?',
    answer: 'An Early Warning Capacity Alert is triggered when the 14-day projected care load exceeds 90% of licensed bed capacity, or when the estimated days-until-capacity-breach drops below 10 days under current intake trajectories.',
  },
  {
    id: 'faq-4',
    category: 'Operational Guidance',
    question: 'How should shelter managers utilize the Discharge Demand forecast?',
    answer: 'The Discharge Demand forecast estimates the number of children ready for sponsor reunification each day. Shelter managers use this signal to schedule case management reviews, coordinate background checks with HHS field specialists, and optimize facility bed turnaround velocity.',
  },
  {
    id: 'faq-5',
    category: 'Dataset & Metrics',
    question: 'What is the "Net Flow Pressure" metric?',
    answer: 'Net Flow Pressure equals (Children Transferred into HHS) minus (Children Discharged from HHS). A positive value indicates accumulating care load in facilities, while a negative value signifies net capacity relief.',
  },
  {
    id: 'faq-6',
    category: 'Capacity & Compliance',
    question: 'Can user data or custom dataset files be uploaded for stress testing?',
    answer: 'Yes! The Dataset Explorer module supports uploading custom CSV files formatted with standard reporting columns, enabling planners to simulate historical surges or specific regional facility metrics.',
  },
];
