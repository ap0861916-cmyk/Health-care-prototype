import React from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BedDouble,
  CheckCircle2,
  Clock,
  Gauge,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { KPISummary } from '../types';

interface KPICardsProps {
  kpis: KPISummary;
  selectedModelName: string;
  horizonDays: number;
  onSelectTab: (tab: any) => void;
}

export const KPICards: React.FC<KPICardsProps> = ({
  kpis,
  selectedModelName,
  horizonDays,
  onSelectTab,
}) => {
  const utilization = Math.round((kpis.currentCareLoad / kpis.licensedCapacity) * 100);
  const netPressurePositive = kpis.netFlowPressure >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {/* 1. Active HHS Care Load */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400">Children in HHS Care</span>
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-slate-100 font-mono">
            {kpis.currentCareLoad.toLocaleString()}
          </span>
          <span
            className={`inline-flex items-center text-xs font-semibold ${
              kpis.careLoadTrendChange >= 0 ? 'text-amber-400' : 'text-emerald-400'
            }`}
          >
            {kpis.careLoadTrendChange >= 0 ? (
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
            )}
            {Math.abs(kpis.careLoadTrendChange)}% (7d)
          </span>
        </div>
        <p className="text-[11px] text-slate-400 mt-2">Active occupancy across HHS shelters</p>
      </div>

      {/* 2. Net Flow Pressure */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400">Net Flow Pressure</span>
          <div className={`p-2 rounded-lg ${netPressurePositive ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className={`text-2xl font-bold font-mono ${netPressurePositive ? 'text-amber-300' : 'text-emerald-300'}`}>
            {netPressurePositive ? `+${kpis.netFlowPressure}` : kpis.netFlowPressure}
          </span>
          <span className="text-[11px] font-medium text-slate-400">children/day</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-2">
          Transfers ({kpis.dailyIntake}) - Discharges ({kpis.dailyDischarges})
        </p>
      </div>

      {/* 3. Projected Horizon Peak */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400">{horizonDays}d Projected Peak</span>
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
            <Gauge className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-cyan-300 font-mono">
            {kpis.projected14dPeak.toLocaleString()}
          </span>
          <span className="text-[11px] font-medium text-slate-400">Peak Bed Load</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-2">
          Forecast model: <span className="text-slate-200 font-medium">{selectedModelName}</span>
        </p>
      </div>

      {/* 4. Forecast Accuracy (MAPE) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400">Forecast Accuracy</span>
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-emerald-400 font-mono">
            {(100 - kpis.forecastAccuracyMAPE).toFixed(1)}%
          </span>
          <span className="text-[11px] text-slate-400">MAPE: {kpis.forecastAccuracyMAPE}%</span>
        </div>
        <button
          onClick={() => onSelectTab('comparison')}
          className="text-[11px] text-blue-400 hover:underline mt-2 inline-block font-medium cursor-pointer"
        >
          View Model Evaluation &rarr;
        </button>
      </div>

      {/* 5. Surge Warning Lead Time */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400">Surge Lead Time</span>
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-indigo-300 font-mono">
            {kpis.surgeLeadTime} Days
          </span>
          <span className="text-[11px] text-indigo-400 font-medium">Advance Notice</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-2">Staff & shelter scaling buffer</p>
      </div>

      {/* 6. Capacity Breach Probability & Utilization */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-slate-400">Capacity Utilization</span>
            <span
              className={`text-xs font-bold font-mono ${
                utilization >= 90
                  ? 'text-rose-400'
                  : utilization >= 80
                  ? 'text-amber-400'
                  : 'text-emerald-400'
              }`}
            >
              {utilization}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                utilization >= 90
                  ? 'bg-rose-500'
                  : utilization >= 80
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, utilization)}%` }}
            ></div>
          </div>
        </div>

        <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">Breach Probability:</span>
          <span
            className={`font-semibold font-mono ${
              kpis.capacityBreachRisk > 30 ? 'text-rose-400' : 'text-slate-200'
            }`}
          >
            {kpis.capacityBreachRisk}%
          </span>
        </div>
      </div>
    </div>
  );
};
