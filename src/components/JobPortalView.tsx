import React, { useState } from 'react';
import {
  Briefcase,
  Building,
  CheckCircle2,
  Clock,
  Filter,
  MapPin,
  Search,
  Shield,
  X,
} from 'lucide-react';
import { jobListings } from '../data/jobData';
import { JobListing } from '../types';

export const JobPortalView: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<string>('All');

  const filteredJobs = jobListings.filter((job) => {
    if (filterType === 'All') return true;
    return job.type === filterType;
  });

  const handleApply = (jobId: string) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg mb-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-bold text-slate-100">
              HHS Care Load Analytics Job Portal & Career Opportunities
            </h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              Careers in Predictive Intelligence
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Join the HHS Division of Unaccompanied Children Operations & Unified Mentor analytics teams.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          {['All', 'Full-Time', 'Contract'].map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1 rounded font-medium transition-all cursor-pointer ${
                filterType === t
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredJobs.map((job) => {
          const isApplied = appliedJobs.includes(job.id);
          return (
            <div
              key={job.id}
              className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700 transition-all space-y-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-slate-100 text-sm leading-snug">{job.title}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-300 shrink-0">
                    {job.type}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-2">
                  <span className="flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-slate-500" /> {job.department}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Shield className="w-3.5 h-3.5 text-cyan-400" /> {job.clearance}
                  </span>
                </div>

                <p className="text-xs text-slate-300 mt-3 line-clamp-2">{job.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Posted: {job.postedDate}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="px-3 py-1.5 rounded text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={isApplied}
                    className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                      isApplied
                        ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
                    }`}
                  >
                    {isApplied ? 'Application Sent' : 'Apply Now'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl p-6 shadow-2xl relative space-y-4 text-xs text-slate-300">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-100">{selectedJob.title}</h3>
            <p className="text-blue-400 font-medium">{selectedJob.department}</p>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 leading-relaxed">
              {selectedJob.description}
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-200">Requirements & Qualifications:</h4>
              <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                {selectedJob.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleApply(selectedJob.id);
                  setSelectedJob(null);
                }}
                className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow cursor-pointer"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
