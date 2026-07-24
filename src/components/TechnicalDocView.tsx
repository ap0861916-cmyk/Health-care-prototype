import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Code,
  FileSpreadsheet,
  FileText,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import { technicalDocSections } from '../data/docData';

export const TechnicalDocView: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('background');

  const selectedDoc = technicalDocSections.find((s) => s.id === activeSection) || technicalDocSections[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-8">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-800">
        <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">
            Technical Documentation & System Requirements Guide
          </h2>
          <p className="text-xs text-slate-400">
            Predictive Forecasting of Care Load & Placement Demand - HHS UAC Program
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Sidebar Nav (4 Cols) */}
        <div className="md:col-span-4 space-y-1 bg-slate-950 p-3 rounded-xl border border-slate-800 self-start">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 py-1.5 block">
            Documentation Index
          </span>
          {technicalDocSections.map((sec) => {
            const isActive = sec.id === activeSection;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <span className="truncate">{sec.title}</span>
                <ChevronRight className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>

        {/* Main Section Content Area (8 Cols) */}
        <div className="md:col-span-8 bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-5 text-xs text-slate-300 leading-relaxed">
          <div>
            <h3 className="text-base font-bold text-slate-100">{selectedDoc.title}</h3>
            {selectedDoc.subtitle && (
              <p className="text-xs text-blue-400 font-semibold mt-0.5">{selectedDoc.subtitle}</p>
            )}
          </div>

          <div className="whitespace-pre-line text-slate-300 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            {selectedDoc.content}
          </div>

          {selectedDoc.bulletPoints && (
            <div className="space-y-2">
              <h4 className="font-bold text-slate-200">Key Takeaways & Protocol Rules:</h4>
              <ul className="space-y-2">
                {selectedDoc.bulletPoints.map((bp, i) => (
                  <li key={i} className="flex items-start gap-2 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {selectedDoc.tableData && (
            <div className="space-y-2 pt-2">
              <h4 className="font-bold text-slate-200">Schema Specification:</h4>
              <div className="overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-slate-800">
                    <tr>
                      {selectedDoc.tableData.headers.map((h, i) => (
                        <th key={i} className="p-2.5">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 font-mono text-[11px]">
                    {selectedDoc.tableData.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-900/40 text-slate-300">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-2.5">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
