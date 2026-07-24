import React from 'react';
import {
  AlertTriangle,
  Bed,
  Building,
  CheckCircle2,
  Clock,
  Layers,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Sliders,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ScenarioConfig, ScenarioResult } from '../types';

interface ScenarioSimulatorProps {
  config: ScenarioConfig;
  setConfig: React.Dispatch<React.SetStateAction<ScenarioConfig>>;
  results: ScenarioResult;
  onReset: () => void;
}

export const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({
  config,
  setConfig,
  results,
  onReset,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg mb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-slate-100">
              Scenario Simulator & What-If Stress Testing
            </h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              Policy Stress Testing
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Simulate border apprehension surges, policy enforcement shifts, and discharge bottlenecks to calculate capacity breach risk.
          </p>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-all cursor-pointer self-start md:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
          Reset to Baseline Parameters
        </button>
      </div>

      {/* Main Grid: Controls vs Live Outcome Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Parameter Sliders (7 Cols) */}
        <div className="lg:col-span-7 space-y-5 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-indigo-400" /> Scenario Parameters
          </h3>

          {/* 1. Border Intake Surge */}
          <div>
            <div className="flex justify-between items-center mb-1.5 text-xs">
              <label className="font-semibold text-slate-300">
                Border Apprehension Intake Surge:
              </label>
              <span className="font-mono font-bold text-amber-400">
                {config.intakeSurgePercent > 0 ? `+${config.intakeSurgePercent}% Surge` : 'Baseline (0%)'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={config.intakeSurgePercent}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, intakeSurgePercent: Number(e.target.value) }))
              }
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>0% (Standard)</span>
              <span>+25% (Moderate)</span>
              <span>+50% (High Surge)</span>
              <span>+100% (Crisis Influx)</span>
            </div>
          </div>

          {/* 2. Discharge Capacity Bottleneck */}
          <div>
            <div className="flex justify-between items-center mb-1.5 text-xs">
              <label className="font-semibold text-slate-300">
                Discharge & Sponsor Vetting Throughput:
              </label>
              <span
                className={`font-mono font-bold ${
                  config.dischargeBottleneckPercent < 0 ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {config.dischargeBottleneckPercent > 0
                  ? `+${config.dischargeBottleneckPercent}% Speedup`
                  : config.dischargeBottleneckPercent < 0
                  ? `${config.dischargeBottleneckPercent}% Bottleneck`
                  : 'Normal Capacity (0%)'}
              </span>
            </div>
            <input
              type="range"
              min="-50"
              max="50"
              step="5"
              value={config.dischargeBottleneckPercent}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  dischargeBottleneckPercent: Number(e.target.value),
                }))
              }
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>-50% (Severely Delayed)</span>
              <span>Baseline (0%)</span>
              <span>+50% (Ramped Up)</span>
            </div>
          </div>

          {/* 3. Licensed Bed Capacity Threshold */}
          <div>
            <div className="flex justify-between items-center mb-1.5 text-xs">
              <label className="font-semibold text-slate-300">System Licensed Bed Capacity Limit:</label>
              <span className="font-mono font-bold text-cyan-400">
                {config.licensedCapacity.toLocaleString()} Beds
              </span>
            </div>
            <input
              type="range"
              min="8000"
              max="18000"
              step="500"
              value={config.licensedCapacity}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, licensedCapacity: Number(e.target.value) }))
              }
              className="w-full accent-cyan-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>8,000 (Tight)</span>
              <span>12,000 (Current Standard)</span>
              <span>18,000 (Expanded Network)</span>
            </div>
          </div>

          {/* 4. Policy Enforcement Factor */}
          <div>
            <div className="flex justify-between items-center mb-1.5 text-xs">
              <label className="font-semibold text-slate-300">Policy & Legal Enforcement Intensity:</label>
              <span className="font-mono font-bold text-indigo-400">
                {config.policyEnforcementFactor.toFixed(2)}x Factor
              </span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.5"
              step="0.05"
              value={config.policyEnforcementFactor}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, policyEnforcementFactor: Number(e.target.value) }))
              }
              className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
          </div>
        </div>

        {/* Right Column: Dynamic Simulation Outcomes (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
              <span>Simulated Operational Risk Outcomes</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/20 text-indigo-300">
                Real-Time Recalculated
              </span>
            </h3>

            {/* Days to Breach Indicator */}
            <div className={`p-4 rounded-xl border ${results.daysToBreach !== null ? 'bg-rose-950/40 border-rose-800/80' : 'bg-emerald-950/40 border-emerald-800/80'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">Days Until Capacity Breach:</span>
                {results.daysToBreach !== null ? (
                  <ShieldAlert className="w-5 h-5 text-rose-400 animate-bounce" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                )}
              </div>
              <div className="text-2xl font-black font-mono mt-1">
                {results.daysToBreach !== null ? (
                  <span className="text-rose-400">{results.daysToBreach} Days</span>
                ) : (
                  <span className="text-emerald-400">No Breach Projected</span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {results.daysToBreach !== null
                  ? `Capacity limit reached on or before ${results.peakCareLoadDate}`
                  : 'Facility beds sufficient for current scenario parameters'}
              </p>
            </div>

            {/* KPI grid for outcomes */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Peak Care Load:</span>
                <span className="text-base font-bold text-slate-100 font-mono mt-0.5 block">
                  {results.peakCareLoad.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block mt-1">
                  Target Max: {config.licensedCapacity.toLocaleString()}
                </span>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[11px]">Breach Probability:</span>
                <span
                  className={`text-base font-bold font-mono mt-0.5 block ${
                    results.capacityBreachProbability > 50
                      ? 'text-rose-400'
                      : results.capacityBreachProbability > 25
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {results.capacityBreachProbability}%
                </span>
                <span className="text-[10px] text-slate-500 block mt-1">
                  Advance Warning: {results.surgeLeadTimeDays}d
                </span>
              </div>
            </div>

            {/* Bed Expansion Required Callout */}
            {results.requiredBedExpansion > 0 && (
              <div className="p-3.5 rounded-lg bg-amber-950/30 border border-amber-800/60 text-xs flex items-center gap-3">
                <Bed className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <span className="font-bold text-amber-300 block">
                    Bed Expansion Required: +{results.requiredBedExpansion.toLocaleString()} Beds
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    Deploy emergency influx care facility expansion to maintain child safety standards.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
