import React, { useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  Filter,
  Plus,
  RefreshCcw,
  Search,
  Upload,
} from 'lucide-react';
import { DailyUACRecord } from '../types';

interface DatasetExplorerProps {
  data: DailyUACRecord[];
  onUploadCustomData: (newData: DailyUACRecord[]) => void;
  onResetData: () => void;
}

export const DatasetExplorer: React.FC<DatasetExplorerProps> = ({
  data,
  onUploadCustomData,
  onResetData,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterNetPressureOnly, setFilterNetPressureOnly] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);

  const filteredData = data.filter((rec) => {
    const matchesSearch = rec.date.includes(searchTerm);
    const matchesFilter = filterNetPressureOnly ? rec.netPressure > 50 : true;
    return matchesSearch && matchesFilter;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split('\n').filter((l) => l.trim().length > 0);
        if (lines.length < 2) {
          throw new Error('CSV file must contain a header and at least one data row.');
        }

        const newRecords: DailyUACRecord[] = [];
        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(',').map((p) => p.trim());
          if (parts.length >= 6) {
            newRecords.push({
              date: parts[0],
              apprehendedCBP: parseInt(parts[1], 10) || 0,
              inCBPCustody: parseInt(parts[2], 10) || 0,
              transferredOutCBP: parseInt(parts[3], 10) || 0,
              inHHSCare: parseInt(parts[4], 10) || 0,
              dischargedHHS: parseInt(parts[5], 10) || 0,
              netPressure: (parseInt(parts[3], 10) || 0) - (parseInt(parts[5], 10) || 0),
            });
          }
        }

        if (newRecords.length === 0) {
          throw new Error('No valid rows found in uploaded CSV.');
        }

        onUploadCustomData(newRecords);
        setUploadMessage(`Successfully imported ${newRecords.length} records!`);
        setTimeout(() => setUploadMessage(null), 4000);
      } catch (err: any) {
        setUploadMessage(`Error parsing CSV: ${err.message}`);
      }
    };
    reader.readAsText(file);
  };

  const handleExportCSV = () => {
    const headers = [
      'Date',
      'Children apprehended and placed in CBP custody',
      'Children in CBP custody',
      'Children transferred out of CBP custody',
      'Children in HHS Care',
      'Children discharged from HHS Care',
    ];

    const rows = data.map((d) => [
      d.date,
      d.apprehendedCBP,
      d.inCBPCustody,
      d.transferredOutCBP,
      d.inHHSCare,
      d.dischargedHHS,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `HHS_UAC_CareLoad_Dataset_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg mb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-slate-100">
              Dataset Explorer & CSV Upload Hub
            </h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
              {data.length} Observations
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Inspect raw time-series metrics, export dataset files, or upload custom CSV records.
          </p>
        </div>

        {/* File Actions */}
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Upload Custom CSV
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            Export CSV
          </button>

          <button
            onClick={onResetData}
            title="Reset to default dataset"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {uploadMessage && (
        <div className="mb-4 p-3 rounded-lg bg-cyan-950/60 border border-cyan-800 text-cyan-300 text-xs font-medium">
          {uploadMessage}
        </div>
      )}

      {/* Table Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4 bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by date (YYYY-MM-DD)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-full sm:w-64"
          />
        </div>

        <label className="flex items-center gap-2 text-slate-300 font-medium cursor-pointer self-start sm:self-auto">
          <input
            type="checkbox"
            checked={filterNetPressureOnly}
            onChange={(e) => setFilterNetPressureOnly(e.target.checked)}
            className="rounded bg-slate-900 border-slate-700 text-blue-500 w-3.5 h-3.5 cursor-pointer"
          />
          <span>Show High Net Flow Pressure Days (&gt; 50 children/day)</span>
        </label>
      </div>

      {/* Dataset Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-800 max-h-[420px] overflow-y-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 sticky top-0 z-10">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">CBP Apprehensions</th>
              <th className="p-3">CBP Custody</th>
              <th className="p-3">Transferred to HHS</th>
              <th className="p-3 font-bold text-slate-200">Children in HHS Care</th>
              <th className="p-3">HHS Discharges</th>
              <th className="p-3 text-right">Net Flow Pressure</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
            {filteredData.slice(0, 50).map((rec, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                <td className="p-3 font-sans font-medium text-slate-200">{rec.date}</td>
                <td className="p-3">{rec.apprehendedCBP}</td>
                <td className="p-3">{rec.inCBPCustody}</td>
                <td className="p-3 text-cyan-300">{rec.transferredOutCBP}</td>
                <td className="p-3 font-bold text-emerald-400">{rec.inHHSCare.toLocaleString()}</td>
                <td className="p-3 text-blue-300">{rec.dischargedHHS}</td>
                <td className="p-3 text-right font-bold">
                  <span className={rec.netPressure > 0 ? 'text-amber-400' : 'text-emerald-400'}>
                    {rec.netPressure > 0 ? `+${rec.netPressure}` : rec.netPressure}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
