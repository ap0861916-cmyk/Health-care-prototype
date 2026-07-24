import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  BarChart2,
  CheckCircle2,
  Cpu,
  GitBranch,
  Info,
  HelpCircle,
  Sparkles,
  Sliders,
} from 'lucide-react';
import { ModelMetrics, ModelType, TimeSeriesDecompositionPoint } from '../types';

interface ModelComparisonViewProps {
  modelMetricsList: ModelMetrics[];
  selectedModel: ModelType;
  setSelectedModel: (model: ModelType) => void;
  decompositionData: TimeSeriesDecompositionPoint[];
}

export const ModelComparisonView: React.FC<ModelComparisonViewProps> = ({
  modelMetricsList,
  selectedModel,
  setSelectedModel,
  decompositionData,
}) => {
  const [decompMode, setDecompMode] = useState<'all' | 'trend' | 'seasonality' | 'residual'>('all');

  // Generate synthetic residual distribution data for model comparison
  const residualHist = [
    { range: '-400 to -300', sarima: 3, gb: 1, hw: 4, rf: 2 },
    { range: '-300 to -200', sarima: 8, gb: 4, hw: 9, rf: 5 },
    { range: '-200 to -100', sarima: 18, gb: 12, hw: 22, rf: 15 },
    { range: '-100 to 0', sarima: 42, gb: 52, hw: 38, rf: 46 },
    { range: '0 to 100', sarima: 48, gb: 56, hw: 42, rf: 48 },
    { range: '100 to 200', sarima: 16, gb: 10, hw: 19, rf: 14 },
    { range: '200 to 300', sarima: 6, gb: 3, hw: 8, rf: 5 },
    { range: '300 to 400', sarima: 2, gb: 0, hw: 3, rf: 1 },
  ];

  return (
    <div className="space-y-8 mb-8">
      {/* 1. Head-to-Head Performance Matrix */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-blue-400" />
              <h2 className="text-base font-bold text-slate-100">
                Model Evaluation & Benchmarking Matrix
              </h2>
              <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Walk-Forward Validation
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Empirical forecast error evaluation comparing statistical time-series models against machine learning ensembles across multi-step horizons.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950 p-2 rounded-lg border border-slate-800">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Top Performing Horizon Model: <strong className="text-emerald-400">Gradient Boosting (1.34% MAPE)</strong></span>
          </div>
        </div>

        {/* Metrics Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
                <th className="p-3">Forecasting Model</th>
                <th className="p-3">Category</th>
                <th className="p-3">MAE (Abs Error)</th>
                <th className="p-3">RMSE</th>
                <th className="p-3">MAPE (%)</th>
                <th className="p-3">7-Day Horizon Error</th>
                <th className="p-3">14-Day Horizon Error</th>
                <th className="p-3">30-Day Horizon Error</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {modelMetricsList.map((m) => {
                const isSelected = selectedModel === m.modelType;
                return (
                  <tr
                    key={m.modelType}
                    className={`transition-colors ${
                      isSelected ? 'bg-blue-950/40 text-blue-100' : 'hover:bg-slate-800/40 text-slate-300'
                    }`}
                  >
                    <td className="p-3 font-sans font-medium">
                      <div className="flex items-center gap-2">
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />}
                        <span className={isSelected ? 'font-bold text-white' : ''}>{m.modelName}</span>
                      </div>
                    </td>
                    <td className="p-3 font-sans">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          m.category === 'Machine Learning'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : m.category === 'Statistical'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {m.category}
                      </span>
                    </td>
                    <td className="p-3">{m.mae} children</td>
                    <td className="p-3">{m.rmse}</td>
                    <td className="p-3">
                      <span className={`font-bold ${m.mape < 2.0 ? 'text-emerald-400' : m.mape < 3.0 ? 'text-amber-400' : 'text-slate-400'}`}>
                        {m.mape}%
                      </span>
                    </td>
                    <td className="p-3 text-slate-300">{m.horizon7dError}%</td>
                    <td className="p-3 text-slate-300">{m.horizon14dError}%</td>
                    <td className="p-3 text-slate-300">{m.horizon30dError}%</td>
                    <td className="p-3 text-right font-sans">
                      <button
                        onClick={() => setSelectedModel(m.modelType)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                        }`}
                      >
                        {isSelected ? 'Active Model' : 'Select'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Error & Residual Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-slate-100">Forecast Error Residual Distribution</h3>
            </div>
            <span className="text-[11px] text-slate-400">Zero-Centered Residual Analysis</span>
          </div>

          <div className="w-full h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={residualHist} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="range" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="gb" fill="#10b981" name="Gradient Boosting" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sarima" fill="#3b82f6" name="SARIMA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="hw" fill="#06b6d4" name="Holt-Winters" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            A tight zero-centered bell curve signifies minimal systematic bias and uniform forecast accuracy.
          </p>
        </div>

        {/* Methodological Strategy Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-slate-800">
              <GitBranch className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-slate-100">Model Architecture Comparison</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="font-bold text-blue-400 block mb-1">Statistical Models (SARIMA / Holt-Winters)</span>
                <p className="text-slate-300">
                  Explicitly models additive trend drift and 7-day cyclical seasonality. Best for long-horizon stability and providing statistical confidence bounds.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="font-bold text-purple-400 block mb-1">Machine Learning Ensembles (Gradient Boosting / Random Forest)</span>
                <p className="text-slate-300">
                  Evaluates multi-lag indicators (t-1, t-7, t-14) alongside net flow differential (Transfers - Discharges). Superior at capturing sudden border surge inflections.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Validation Protocol: Walk-Forward Expanding Window</span>
            <span className="text-emerald-400 font-semibold">100% Deterministic</span>
          </div>
        </div>
      </div>

      {/* 3. Time-Series Decomposition Component */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-slate-100">Time-Series Additive Decomposition</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Separating observed care load into underlying Trend, 7-day Weekly Seasonality, and Unstructured Residual noise.
            </p>
          </div>

          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            {(['all', 'trend', 'seasonality', 'residual'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setDecompMode(mode)}
                className={`px-2.5 py-1 capitalize rounded font-medium transition-all cursor-pointer ${
                  decompMode === mode
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={decompositionData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="date"
                stroke="#64748b"
                fontSize={10}
                tickFormatter={(t) => {
                  const p = t.split('-');
                  return p.length >= 3 ? `${p[1]}/${p[2]}` : t;
                }}
              />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip
                contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />

              {(decompMode === 'all' || decompMode === 'trend') && (
                <Line type="monotone" dataKey="trend" stroke="#10b981" strokeWidth={2.5} dot={false} name="Trend Component" />
              )}
              {(decompMode === 'all' || decompMode === 'seasonality') && (
                <Line type="monotone" dataKey="seasonality" stroke="#06b6d4" strokeWidth={1.8} dot={false} name="7-Day Seasonality" />
              )}
              {(decompMode === 'all' || decompMode === 'residual') && (
                <Line type="monotone" dataKey="residual" stroke="#a855f7" strokeWidth={1.2} dot={false} name="Residual Noise" />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
