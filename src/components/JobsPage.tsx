import React, { useState } from 'react';
import { ExternalLink, Info, MapPin, Search } from 'lucide-react';
import { CAREER_ROLES, SAMPLE_OPPORTUNITIES, getRoleById } from '../data/careerData';
import { CareerRoleId } from '../types/career';

interface JobsPageProps {
  careerGoal: CareerRoleId;
  studentSkills: string[];
}

export const JobsPage: React.FC<JobsPageProps> = ({ careerGoal, studentSkills }) => {
  const [roleFilter, setRoleFilter] = useState<'all' | CareerRoleId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeRole = getRoleById(careerGoal);

  const filtered = SAMPLE_OPPORTUNITIES.filter((job) => {
    const matchesRole = roleFilter === 'all' || job.roleId === roleFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      job.role.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q) ||
      job.requiredSkills.some((s) => s.toLowerCase().includes(q));
    return matchesRole && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Sample Opportunity Disclaimer */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-indigo-950">
            Sample Opportunities & Trusted Job-Search Links
          </p>
          <p className="text-xs text-indigo-800 mt-0.5 leading-relaxed">
            The cards below are sample examples showing what internships and entry-level roles ask
            for. Click any LinkedIn Jobs, Indeed, or Internshala button to search real, live
            openings safely.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Job & Internship Finder</h1>
            <p className="text-sm text-slate-600 mt-1">
              Explore sample role requirements and jump directly to real job boards for{' '}
              <span className="font-semibold text-indigo-700">{activeRole.title}</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRoleFilter(careerGoal)}
            className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold cursor-pointer whitespace-nowrap self-start md:self-center"
          >
            Filter by My Goal ({activeRole.shortTitle})
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by skill, role, or city (e.g. React, Python, Remote)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | CareerRoleId)}
            aria-label="Filter opportunities by career role"
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="all">All 7 Career Roles</option>
            {CAREER_ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <p className="text-base font-bold text-slate-800">No sample roles matched your search</p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing the search box or choosing &quot;All 7 Career Roles&quot;.
          </p>
          <button
            type="button"
            onClick={() => {
              setRoleFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((job) => {
            const matchedCount = job.requiredSkills.filter((req) =>
              studentSkills.some((s) => s.toLowerCase() === req.toLowerCase())
            ).length;

            return (
              <article
                key={job.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-300 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-indigo-600">
                        {job.type} · {job.company}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-slate-900">{job.role}</h2>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums shrink-0">
                      {matchedCount}/{job.requiredSkills.length} skills match
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{job.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>Eligibility: {job.eligibility}</span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-700">Required Skills</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {job.requiredSkills.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-700 mb-2.5">
                    Search Live Openings on Real Job Portals:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={job.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      LinkedIn Jobs
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={job.indeedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Indeed
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={job.internshalaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Internshala
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
