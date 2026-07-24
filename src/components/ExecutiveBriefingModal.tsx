import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  FileText,
  Loader2,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { KPISummary, ModelType } from '../types';

interface ExecutiveBriefingModalProps {
  isOpen: boolean;
  onClose: () => void;
  kpis: KPISummary;
  modelName: string;
  horizonDays: number;
  surgePercent: number;
  capacityThreshold: number;
}

export const ExecutiveBriefingModal: React.FC<ExecutiveBriefingModalProps> = ({
  isOpen,
  onClose,
  kpis,
  modelName,
  horizonDays,
  surgePercent,
  capacityThreshold,
}) => {
  const [summaryText, setSummaryText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const generateBriefing = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/gemini/executive-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kpis,
          modelName,
          horizonDays,
          surgePercent,
          capacityThreshold,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to generate summary');
      }

      const data = await response.json();
      setSummaryText(data.summary || 'No briefing returned.');
    } catch (err: any) {
      console.error('Error in executive briefing:', err);
      setError(err.message || 'Failed to generate AI executive summary');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && !summaryText && !loading) {
      generateBriefing();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                HHS Executive Predictive Briefing
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  Gemini AI Synthesis
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Automated strategic intelligence note for HHS decision-makers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-200 leading-relaxed">
          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
              <p className="text-sm font-semibold text-slate-300">
                Synthesizing Real-Time Predictive Care Load Briefing...
              </p>
              <p className="text-xs text-slate-500">
                Evaluating SARIMA/ML forecasts, flow pressure, and bed capacity risk...
              </p>
            </div>
          ) : error ? (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/80 text-rose-300 text-xs flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Generation Error</p>
                <p className="mt-1 text-slate-400">{error}</p>
                <button
                  onClick={generateBriefing}
                  className="mt-3 px-3 py-1.5 rounded bg-rose-900/60 hover:bg-rose-800 text-white font-medium cursor-pointer"
                >
                  Retry Generation
                </button>
              </div>
            </div>
          ) : (
            <div className="prose prose-invert max-w-none text-slate-300 space-y-3">
              {summaryText.split('\n\n').map((paragraph, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 whitespace-pre-wrap">
                  {paragraph}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-950 px-6 py-3.5 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={generateBriefing}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Regenerate Summary
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              disabled={loading || !summaryText}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-all cursor-pointer disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy Briefing Text
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
