import React from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Briefcase,
  Calendar,
  FileSpreadsheet,
  HelpCircle,
  Layers,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export type TabType =
  | 'dashboard'
  | 'forecast'
  | 'discharge'
  | 'comparison'
  | 'scenario'
  | 'documentation'
  | 'faqs'
  | 'jobs'
  | 'dataset';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenAIBriefing: () => void;
  onOpenAIChat: () => void;
  capacityBreachRisk: number;
  currentCareLoad: number;
  licensedCapacity: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAIBriefing,
  onOpenAIChat,
  capacityBreachRisk,
  currentCareLoad,
  licensedCapacity,
}) => {
  const utilization = Math.round((currentCareLoad / licensedCapacity) * 100);

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Activity className="w-4 h-4" /> },
    { id: 'forecast', label: 'Care Load Forecast', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'discharge', label: 'Discharge Demand', icon: <Calendar className="w-4 h-4" /> },
    { id: 'comparison', label: 'Model Evaluation', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'scenario', label: 'Scenario Simulator', icon: <Layers className="w-4 h-4" /> },
    { id: 'documentation', label: 'Technical Docs', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'dataset', label: 'Dataset Explorer', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'jobs', label: 'Job Portal', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'faqs', label: 'FAQs', icon: <HelpCircle className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-xl">
      {/* Top Banner / Ticker */}
      <div className="bg-slate-950 px-4 py-1.5 text-xs border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-slate-300">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            HHS LIVE SYSTEM DATA ACTIVE
          </div>
          <span className="text-slate-600">|</span>
          <span>Unified Mentor & U.S. Department of Health and Human Services (HHS)</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">UAC Program Intelligence Division</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Licensed Bed Occupancy:</span>
            <span className="font-mono font-medium text-amber-300">
              {currentCareLoad.toLocaleString()} / {licensedCapacity.toLocaleString()} ({utilization}%)
            </span>
          </div>

          {capacityBreachRisk > 25 ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[11px] font-semibold animate-pulse">
              <ShieldAlert className="w-3 h-3 text-rose-400" /> Surge Risk: {capacityBreachRisk}%
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
              Capacity Stable
            </span>
          )}
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Branding & Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-2 ring-blue-400/30">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                Predictive Care Load & Placement Demand
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                v2.4 Production
              </span>
            </div>
            <p className="text-xs text-slate-400">
              UAC Program Decision-Support & Time-Series Forecasting Engine
            </p>
          </div>
        </div>

        {/* Action Buttons: AI Executive Briefing & Chat Support */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenAIBriefing}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs shadow-md shadow-blue-900/40 transition-all border border-blue-400/30 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
            AI Executive Briefing
          </button>

          <button
            onClick={onOpenAIChat}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-medium border border-slate-700 transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
            AI Assistant
          </button>
        </div>
      </div>

      {/* Nav Tabs Bar */}
      <div className="bg-slate-950/80 border-t border-slate-800/80 px-4 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex items-center gap-1 py-1 min-w-max">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600/90 text-white shadow-sm ring-1 ring-blue-400/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
