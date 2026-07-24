import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { ForecastPoint } from '../types';

interface DischargeDemandPanelProps {
  forecastPoints: ForecastPoint[];
}

export const DischargeDemandPanel: React.FC<DischargeDemandPanelProps> = ({ forecastPoints }) => {
  const futurePoints = forecastPoints.filter((p) => !p.isHistorical);

  // Calculate totals and deficits over horizon
  const totalPredictedDischargeDemand = futurePoints.reduce(
    (sum, p) => sum + p.predictedDischargeDemand,
    0
  );
  const totalDischargeCapacity = futurePoints.reduce((sum, p) => sum + p.dischargeCapacity, 0);
  const netDischargeDeficit = Math.max(0, totalPredictedDischargeDemand - totalDischargeCapacity);

  // Deficit days count
  const deficitDaysCount = futurePoints.filter(
    (p) => p.predictedDischargeDemand > p.dischargeCapacity
  ).length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg mb-8">
      {/* Panel Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-slate-100">
              Discharge Demand & Sponsor Placement Capacity
            </h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              Flow Bottleneck Analysis
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Predictive estimation of sponsor placement demand vs. active field vetting and caseworker processing capacity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-xs flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <div>
              <span className="text-slate-400">Avg Sponsor Verification: </span>
              <span className="font-mono font-bold text-slate-100">28.4 Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-xs font-medium text-slate-400">Total Projected Placement Demand</span>
          <div className="text-xl font-bold text-emerald-400 font-mono mt-1">
            {totalPredictedDischargeDemand.toLocaleString()}{' '}
            <span className="text-xs font-normal text-slate-400">children</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Ready for sponsor reunification</p>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-xs font-medium text-slate-400">Available Discharge Processing Capacity</span>
          <div className="text-xl font-bold text-cyan-400 font-mono mt-1">
            {totalDischargeCapacity.toLocaleString()}{' '}
            <span className="text-xs font-normal text-slate-400">capacity units</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Caseworker background check throughput</p>
        </div>

        <div className={`p-3.5 rounded-xl border ${netDischargeDeficit > 0 ? 'bg-amber-950/30 border-amber-800/60' : 'bg-emerald-950/30 border-emerald-800/60'}`}>
          <span className="text-xs font-medium text-slate-400">Placement Capacity Deficit</span>
          <div className={`text-xl font-bold font-mono mt-1 ${netDischargeDeficit > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {netDischargeDeficit > 0 ? `-${netDischargeDeficit.toLocaleString()}` : 'Balanced (0)'}{' '}
            <span className="text-xs font-normal text-slate-400">placements</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {deficitDaysCount > 0 ? `${deficitDaysCount} bottleneck days detected` : 'No capacity bottlenecks detected'}
          </p>
        </div>
      </div>

      {/* Area Chart Comparing Discharge Demand vs Capacity */}
      <div className="w-full h-[320px] pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={futurePoints} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
            <defs>
              <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="capacityGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              tickFormatter={(t) => {
                const parts = t.split('-');
                return parts.length >= 3 ? `${parts[1]}/${parts[2]}` : t;
              }}
            />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload || !payload.length) return null;
                const d = payload[0].payload as ForecastPoint;
                const deficit = d.predictedDischargeDemand - d.dischargeCapacity;
                return (
                  <div className="bg-slate-950 border border-slate-700 p-3 rounded-lg shadow-xl text-xs text-slate-200">
                    <div className="font-bold border-b border-slate-800 pb-1 mb-2">
                      Date: {label}
                    </div>
                    <div className="flex justify-between gap-4 text-emerald-400 font-mono">
                      <span>Predicted Discharge Demand:</span>
                      <span className="font-bold">{d.predictedDischargeDemand} children/day</span>
                    </div>
                    <div className="flex justify-between gap-4 text-cyan-400 font-mono mt-1">
                      <span>Processing Capacity Limit:</span>
                      <span className="font-bold">{d.dischargeCapacity} placements/day</span>
                    </div>
                    <div className={`flex justify-between gap-4 font-mono mt-1 font-bold ${deficit > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                      <span>Net Balance:</span>
                      <span>{deficit > 0 ? `-${deficit} (Deficit)` : `+${Math.abs(deficit)} (Surplus)`}</span>
                    </div>
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="predictedDischargeDemand"
              stroke="#10b981"
              strokeWidth={2.5}
              fill="url(#demandGrad)"
              name="Predicted Discharge Demand"
            />
            <Area
              type="monotone"
              dataKey="dischargeCapacity"
              stroke="#06b6d4"
              strokeWidth={2}
              strokeDasharray="4 4"
              fill="url(#capacityGrad)"
              name="Available Sponsor Processing Capacity"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Actionable Recommendations Callout */}
      <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-slate-200">Operational Discharge Optimization Protocol</h4>
            <p className="text-slate-400 mt-0.5">
              To mitigate weekend discharge slowdowns and reduce average length of stay below 25 days, enable weekend fingerprinting hubs and deploy emergency remote case reviewers to high-pressure shelters.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2.5 py-1 rounded bg-blue-500/10 text-blue-300 font-medium border border-blue-500/20">
            Target Length of Stay: 21 Days
          </span>
        </div>
      </div>
    </div>
  );
};
