import React, { useState } from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Calendar,
  Eye,
  Filter,
  Info,
  Layers,
  Settings2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ForecastPoint, ModelType } from '../types';

interface CareLoadForecastChartProps {
  forecastPoints: ForecastPoint[];
  selectedModel: ModelType;
  setSelectedModel: (model: ModelType) => void;
  horizonDays: number;
  setHorizonDays: (horizon: number) => void;
  licensedCapacity: number;
  onOpenBriefing?: () => void;
}

const MODEL_COLOR_MAP: Record<ModelType, { name: string; color: string; dash?: string }> = {
  sarima: { name: 'SARIMA (Weekly Seasonal)', color: '#3b82f6' }, // Blue
  holt_winters: { name: 'Holt-Winters Exp Smoothing', color: '#06b6d4' }, // Cyan
  gradient_boosting: { name: 'Gradient Boosting (ML)', color: '#10b981' }, // Emerald
  random_forest: { name: 'Random Forest (ML)', color: '#a855f7' }, // Purple
  moving_average: { name: '7-Day Moving Avg', color: '#f59e0b', dash: '4 4' }, // Amber
  naive: { name: 'Naïve Persistence', color: '#64748b', dash: '2 2' }, // Slate
};

export const CareLoadForecastChart: React.FC<CareLoadForecastChartProps> = ({
  forecastPoints,
  selectedModel,
  setSelectedModel,
  horizonDays,
  setHorizonDays,
  licensedCapacity,
  onOpenBriefing,
}) => {
  const [showCI, setShowCI] = useState<'95' | '80' | 'none'>('95');
  const [showOverlays, setShowOverlays] = useState<Record<ModelType, boolean>>({
    sarima: true,
    holt_winters: false,
    gradient_boosting: true,
    random_forest: false,
    moving_average: false,
    naive: false,
  });

  const toggleOverlay = (modelKey: ModelType) => {
    setShowOverlays((prev) => ({ ...prev, [modelKey]: !prev[modelKey] }));
  };

  // Find demarcation date (last historical record)
  const lastHistoricalPoint = forecastPoints.filter((p) => p.isHistorical).slice(-1)[0];
  const demarcationDate = lastHistoricalPoint ? lastHistoricalPoint.date : '';

  // Peak forecast calculation
  const futurePoints = forecastPoints.filter((p) => !p.isHistorical);
  const maxProjected = futurePoints.reduce((max, p) => Math.max(max, p.predictedHHS), 0);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg mb-8">
      {/* Header & Tool Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            <h2 className="text-base font-bold text-slate-100">
              Future Care Load Forecast ({horizonDays}-Day Projection)
            </h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
              Interactive Time-Series
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Predictive modeling of children in HHS federal care with dynamic confidence bounds and multi-model comparison.
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Horizon Selector */}
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
            <span className="text-[11px] font-medium text-slate-400 px-2 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-400" /> Horizon:
            </span>
            {[7, 14, 30, 60].map((days) => (
              <button
                key={days}
                onClick={() => setHorizonDays(days)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  horizonDays === days
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {days}d
              </button>
            ))}
          </div>

          {/* Primary Model Selector */}
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
            <span className="text-[11px] font-medium text-slate-400 px-2 flex items-center gap-1">
              <Settings2 className="w-3 h-3 text-slate-400" /> Model:
            </span>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value as ModelType)}
              className="bg-slate-900 text-slate-200 text-xs font-medium rounded-md px-2.5 py-1 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              <option value="sarima">SARIMA (Weekly Seasonal)</option>
              <option value="gradient_boosting">Gradient Boosting (ML)</option>
              <option value="holt_winters">Holt-Winters Exp Smoothing</option>
              <option value="random_forest">Random Forest (ML)</option>
              <option value="moving_average">7-Day Moving Avg</option>
              <option value="naive">Naïve Persistence</option>
            </select>
          </div>

          {/* Confidence Band Selector */}
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
            <span className="text-[11px] font-medium text-slate-400 px-2 flex items-center gap-1">
              <Eye className="w-3 h-3 text-slate-400" /> Confidence:
            </span>
            {(['95', '80', 'none'] as const).map((ci) => (
              <button
                key={ci}
                onClick={() => setShowCI(ci)}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  showCI === ci
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {ci === 'none' ? 'Off' : `${ci}% CI`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Model Overlay Toggles */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 bg-slate-950/60 p-3 rounded-lg border border-slate-800 text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-medium">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>Multi-Model Overlay Comparison:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(MODEL_COLOR_MAP) as ModelType[]).map((key) => {
            const isChecked = showOverlays[key];
            const info = MODEL_COLOR_MAP[key];
            return (
              <label
                key={key}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded border transition-all cursor-pointer ${
                  isChecked
                    ? 'bg-slate-800 border-slate-600 text-slate-100'
                    : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:text-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleOverlay(key)}
                  className="rounded bg-slate-900 border-slate-700 text-blue-500 focus:ring-0 w-3 h-3 cursor-pointer"
                />
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: info.color }}
                ></span>
                <span className="font-medium text-[11px]">{info.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Recharts Main Time-Series Forecast Plot */}
      <div className="w-full h-[420px] pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={forecastPoints} margin={{ top: 10, right: 30, left: 10, bottom: 25 }}>
            <defs>
              <linearGradient id="ciGrad95" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="ciGrad80" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              dy={8}
              tickFormatter={(tick) => {
                const parts = tick.split('-');
                return parts.length >= 3 ? `${parts[1]}/${parts[2]}` : tick;
              }}
            />
            <YAxis
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              domain={['auto', 'auto']}
              tickFormatter={(val) => `${(val / 1000).toFixed(1)}k`}
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload || !payload.length) return null;
                const dataPoint = payload[0].payload as ForecastPoint;
                return (
                  <div className="bg-slate-950 border border-slate-700 p-3 rounded-lg shadow-xl text-xs text-slate-200 min-w-[220px]">
                    <div className="font-bold border-b border-slate-800 pb-1 mb-2 flex items-center justify-between">
                      <span>Date: {label}</span>
                      <span
                        className={`px-1.5 py-0.5 text-[10px] rounded font-medium ${
                          dataPoint.isHistorical ? 'bg-slate-800 text-slate-300' : 'bg-blue-500/20 text-blue-300'
                        }`}
                      >
                        {dataPoint.isHistorical ? 'Historical Record' : 'Forecasted Value'}
                      </span>
                    </div>

                    {dataPoint.isHistorical ? (
                      <div className="flex justify-between items-center py-1 font-mono text-emerald-400">
                        <span>Actual Children in HHS Care:</span>
                        <span className="font-bold">{dataPoint.actualHHS?.toLocaleString()}</span>
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-center py-1 font-mono text-blue-400 font-bold border-b border-slate-800/80">
                          <span>{MODEL_COLOR_MAP[selectedModel]?.name}:</span>
                          <span>{dataPoint.predictedHHS?.toLocaleString()}</span>
                        </div>

                        {showCI !== 'none' && (
                          <div className="text-[11px] text-slate-400 py-1 flex justify-between font-mono">
                            <span>{showCI}% Confidence Interval:</span>
                            <span>
                              [{showCI === '95' ? dataPoint.ci95Lower : dataPoint.ci80Lower} -{' '}
                              {showCI === '95' ? dataPoint.ci95Upper : dataPoint.ci80Upper}]
                            </span>
                          </div>
                        )}

                        <div className="mt-2 pt-2 border-t border-slate-800 space-y-1">
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">Overlay Models:</span>
                          {(Object.keys(showOverlays) as ModelType[]).map((mKey) => {
                            if (!showOverlays[mKey]) return null;
                            const val = dataPoint.modelPredictions[mKey];
                            return (
                              <div key={mKey} className="flex justify-between text-[11px] font-mono text-slate-300">
                                <span>{MODEL_COLOR_MAP[mKey].name}:</span>
                                <span>{val?.toLocaleString()}</span>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                );
              }}
            />

            {/* Capacity Limit Line */}
            <ReferenceLine
              y={licensedCapacity}
              stroke="#ef4444"
              strokeDasharray="5 5"
              strokeWidth={1.5}
              label={{
                value: `Licensed Bed Capacity Threshold (${licensedCapacity.toLocaleString()})`,
                fill: '#f87171',
                fontSize: 11,
                position: 'insideTopLeft',
              }}
            />

            {/* Demarcation line for Forecast Horizon */}
            {demarcationDate && (
              <ReferenceLine
                x={demarcationDate}
                stroke="#3b82f6"
                strokeWidth={2}
                label={{
                  value: 'Historical Baseline | Forecast Horizon ➔',
                  fill: '#60a5fa',
                  fontSize: 11,
                  position: 'top',
                }}
              />
            )}

            {/* Confidence Interval Shading */}
            {showCI === '95' && (
              <Area
                type="monotone"
                dataKey="ci95Upper"
                stroke="none"
                fill="url(#ciGrad95)"
                name="95% CI Upper"
              />
            )}
            {showCI === '95' && (
              <Area
                type="monotone"
                dataKey="ci95Lower"
                stroke="none"
                fill="#0f172a"
                name="95% CI Lower"
              />
            )}

            {showCI === '80' && (
              <Area
                type="monotone"
                dataKey="ci80Upper"
                stroke="none"
                fill="url(#ciGrad80)"
                name="80% CI Upper"
              />
            )}

            {/* Actual Historical Line */}
            <Line
              type="monotone"
              dataKey="actualHHS"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={{ r: 2, fill: '#10b981' }}
              name="Historical Actual Care Load"
              connectNulls
            />

            {/* Overlay Models */}
            {(Object.keys(showOverlays) as ModelType[]).map((mKey) => {
              if (!showOverlays[mKey]) return null;
              const info = MODEL_COLOR_MAP[mKey];
              return (
                <Line
                  key={mKey}
                  type="monotone"
                  dataKey={(d) => (d.isHistorical ? undefined : d.modelPredictions[mKey])}
                  stroke={info.color}
                  strokeWidth={mKey === selectedModel ? 3 : 1.8}
                  strokeDasharray={info.dash}
                  dot={false}
                  name={info.name}
                />
              );
            })}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Footer Insight Callout */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>
            Forecast projected using <strong className="text-slate-200">{MODEL_COLOR_MAP[selectedModel]?.name}</strong> across{' '}
            <strong className="text-slate-200">{horizonDays} days</strong>. Peak forecast care load:{' '}
            <span className="text-cyan-300 font-mono font-bold">{maxProjected.toLocaleString()} children</span>.
          </span>
        </div>

        {onOpenBriefing && (
          <button
            onClick={onOpenBriefing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/30 font-medium transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            Generate AI Risk Briefing
          </button>
        )}
      </div>
    </div>
  );
};
