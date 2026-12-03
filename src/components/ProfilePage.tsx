import React, { useState } from 'react';
import { CheckCircle2, Plus, Save, User, X } from 'lucide-react';
import { ALL_SKILLS_SUGGESTIONS, CAREER_ROLES, INTEREST_OPTIONS } from '../data/careerData';
import { CareerRoleId, StudentProfile } from '../types/career';

interface ProfilePageProps {
  profile: StudentProfile;
  onSaveProfile: (updated: StudentProfile) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, onSaveProfile }) => {
  const [form, setForm] = useState<StudentProfile>(profile);
  const [customSkill, setCustomSkill] = useState('');
  const [customInterest, setCustomInterest] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');
  const [avatarFailed, setAvatarFailed] = useState(false);

  const toggleSkill = (skill: string) => {
    setForm((prev) => {
      const exists = prev.skills.some((s) => s.toLowerCase() === skill.toLowerCase());
      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((s) => s.toLowerCase() !== skill.toLowerCase())
          : [...prev.skills, skill],
      };
    });
    setSavedMsg('');
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!form.skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setForm((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    }
    setCustomSkill('');
    setSavedMsg('');
  };

  const toggleInterest = (interest: string) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
    setSavedMsg('');
  };

  const addCustomInterest = () => {
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (!form.interests.includes(trimmed)) {
      setForm((prev) => ({ ...prev, interests: [...prev.interests, trimmed] }));
    }
    setCustomInterest('');
    setSavedMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSavedMsg('');

    if (!form.name.trim()) {
      setErrorMsg('Please enter your full name before saving.');
      return;
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address (for example, name@college.edu).');
      return;
    }

    onSaveProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      college: form.college.trim(),
      branch: form.branch.trim(),
      bio: form.bio.trim(),
    });
    setSavedMsg('Your student profile has been saved to this browser.');
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden border border-indigo-200 bg-indigo-50 shrink-0 flex items-center justify-center">
            {!avatarFailed ? (
              <img
                src="/src/assets/images/student_profile_avatar_1796281621202.jpg"
                alt="Student avatar"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-6 h-6 text-indigo-600" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Student Profile</h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Keep your education details, skills, and career goal updated so recommendations stay
              accurate.
            </p>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl px-4 py-3 text-sm font-medium"
        >
          {errorMsg}
        </div>
      )}

      {savedMsg && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          {savedMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Academic & Contact Details */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900">Basic & Academic Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="profile-name" className="block text-sm font-medium text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                id="profile-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Maya Patel"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="profile-email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="e.g. maya@university.edu"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="profile-college" className="block text-sm font-medium text-slate-700 mb-1">
                College / University
              </label>
              <input
                id="profile-college"
                type="text"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
                placeholder="e.g. National Institute of Technology"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="profile-degree" className="block text-sm font-medium text-slate-700 mb-1">
                Degree
              </label>
              <select
                id="profile-degree"
                value={form.degree}
                onChange={(e) => setForm({ ...form, degree: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="B.Tech">B.Tech / B.E.</option>
                <option value="B.Sc">B.Sc</option>
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
                <option value="M.Tech">M.Tech</option>
                <option value="B.Com / BBA">B.Com / BBA</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="profile-branch" className="block text-sm font-medium text-slate-700 mb-1">
                Branch / Major
              </label>
              <input
                id="profile-branch"
                type="text"
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
                placeholder="e.g. Computer Science"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="profile-year" className="block text-sm font-medium text-slate-700 mb-1">
                Current Year
              </label>
              <select
                id="profile-year"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year / Final Year</option>
                <option value="Recent Graduate">Recent Graduate</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="profile-goal" className="block text-sm font-medium text-slate-700 mb-1">
              Target Career Goal
            </label>
            <select
              id="profile-goal"
              value={form.careerGoal}
              onChange={(e) => setForm({ ...form, careerGoal: e.target.value as CareerRoleId })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {CAREER_ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-bio" className="block text-sm font-medium text-slate-700 mb-1">
              Short Bio / Career Note
            </label>
            <textarea
              id="profile-bio"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Write 1-2 short sentences about what you are learning or aiming for..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </section>

        {/* Current Skills */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">Current Skills</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Click skills you know or add your own below ({form.skills.length} selected).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALL_SKILLS_SUGGESTIONS.map((skill) => {
              const selected = form.skills.some((s) => s.toLowerCase() === skill.toLowerCase());
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {selected ? `✓ ${skill}` : `+ ${skill}`}
                </button>
              );
            })}
            {form.skills
              .filter(
                (s) =>
                  !ALL_SKILLS_SUGGESTIONS.some(
                    (preset) => preset.toLowerCase() === s.toLowerCase()
                  )
              )
              .map((custom) => (
                <button
                  key={custom}
                  type="button"
                  onClick={() => toggleSkill(custom)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-600 text-white border border-violet-600 cursor-pointer whitespace-nowrap"
                >
                  <span>✓ {custom}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomSkill();
                }
              }}
              placeholder="Add another skill (e.g. C++, Bootstrap, Next.js)"
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={addCustomSkill}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add Skill
            </button>
          </div>
        </section>

        {/* Interests */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Your Interests</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select topics you enjoy exploring ({form.interests.length} selected).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const selected = form.interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {selected ? `✓ ${interest}` : `+ ${interest}`}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomInterest();
                }
              }}
              placeholder="Add another interest (e.g. Mobile App Development)"
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="button"
              onClick={addCustomInterest}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Save className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};
