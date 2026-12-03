import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Lightbulb, Save } from 'lucide-react';
import { CAREER_ROLES, INTERVIEW_QUESTIONS } from '../data/careerData';
import { CareerRoleId, InterviewPracticeAnswer } from '../types/career';

interface InterviewPageProps {
  defaultRole: CareerRoleId;
  savedAnswers: Record<string, InterviewPracticeAnswer>;
  onSaveAnswer: (questionId: string, answer: string) => void;
}

export const InterviewPage: React.FC<InterviewPageProps> = ({
  defaultRole,
  savedAnswers,
  onSaveAnswer,
}) => {
  const [selectedRole, setSelectedRole] = useState<CareerRoleId>(defaultRole);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [draftAnswer, setDraftAnswer] = useState('');
  const [showSample, setShowSample] = useState(false);
  const [savedToast, setSavedToast] = useState('');

  const roleQuestions = INTERVIEW_QUESTIONS.filter((q) => q.roleId === selectedRole);
  const currentQuestion = roleQuestions[questionIndex] || roleQuestions[0];

  useEffect(() => {
    setQuestionIndex(0);
    setShowSample(false);
    setSavedToast('');
  }, [selectedRole]);

  useEffect(() => {
    if (currentQuestion) {
      setDraftAnswer(savedAnswers[currentQuestion.id]?.answer || '');
      setSavedToast('');
    }
  }, [currentQuestion, savedAnswers]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;
    if (!draftAnswer.trim()) {
      setSavedToast('Please write a short answer before saving.');
      return;
    }
    onSaveAnswer(currentQuestion.id, draftAnswer.trim());
    setSavedToast('Practice answer saved to your browser!');
  };

  const handleNextQuestion = () => {
    setShowSample(false);
    setSavedToast('');
    setQuestionIndex((prev) => (prev + 1) % roleQuestions.length);
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header & Role Picker */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Interview Preparation</h1>
          <p className="text-sm text-slate-600 mt-1">
            Select a job role, write your own answer in simple words, and compare with a sample
            answer.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="interview-role" className="text-xs font-medium text-slate-600 whitespace-nowrap">
            Select Role:
          </label>
          <select
            id="interview-role"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value as CareerRoleId)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            {CAREER_ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-indigo-600 tabular-nums">
              Question {questionIndex + 1} of {roleQuestions.length} · {currentQuestion.difficulty}
            </span>
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Next Question
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <h2 className="text-lg font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
            <span>
              <span className="font-semibold text-slate-800">Tip:</span> {currentQuestion.tip}
            </span>
          </p>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label
                htmlFor="interview-answer"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Your Practice Answer
              </label>
              <textarea
                id="interview-answer"
                rows={5}
                value={draftAnswer}
                onChange={(e) => {
                  setDraftAnswer(e.target.value);
                  setSavedToast('');
                }}
                placeholder="Type how you would explain this clearly in an interview..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {savedToast && (
              <p
                role="status"
                className={`text-xs font-semibold flex items-center gap-1.5 ${
                  savedToast.includes('Please') ? 'text-rose-600' : 'text-emerald-700'
                }`}
              >
                {!savedToast.includes('Please') && <CheckCircle2 className="w-4 h-4" />}
                {savedToast}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowSample((s) => !s)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                {showSample ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showSample ? 'Hide Sample Answer' : 'Show Sample Answer'}
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Save className="w-4 h-4" />
                  Save Answer
                </button>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  Next Question
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          {showSample && (
            <div className="mt-4 p-4 rounded-xl bg-indigo-50/70 border border-indigo-200">
              <p className="text-xs font-bold text-indigo-900">Simple Sample Answer</p>
              <p className="mt-1.5 text-sm text-indigo-950 leading-relaxed">
                {currentQuestion.sampleAnswer}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Question Switcher List */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-slate-900 mb-3">All Questions for This Role</h3>
        <div className="space-y-2">
          {roleQuestions.map((q, idx) => {
            const hasSaved = Boolean(savedAnswers[q.id]?.answer);
            const active = idx === questionIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setQuestionIndex(idx);
                  setShowSample(false);
                }}
                className={`w-full text-left p-3 rounded-xl border text-sm flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  active
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-semibold'
                    : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-white'
                }`}
              >
                <span className="truncate">
                  {idx + 1}. {q.question}
                </span>
                <span
                  className={`text-xs font-medium shrink-0 ${
                    hasSaved ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  {hasSaved ? 'Practiced' : 'Not answered'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
