import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Loader2, Sparkles } from 'lucide-react';
import {
  ALL_SKILLS_SUGGESTIONS,
  ASSESSMENT_QUESTIONS,
  calculateRecommendations,
} from '../data/careerData';
import { AssessmentAnswers, CareerRecommendation, CareerRoleId, PageId } from '../types/career';

interface AssessmentPageProps {
  initialAnswers: AssessmentAnswers;
  profileSkills: string[];
  existingRecommendations: CareerRecommendation[];
  onCompleteAssessment: (
    answers: AssessmentAnswers,
    recommendations: CareerRecommendation[]
  ) => void;
  onSelectGoal: (roleId: CareerRoleId) => void;
  onNavigate: (page: PageId) => void;
}

export const AssessmentPage: React.FC<AssessmentPageProps> = ({
  initialAnswers,
  profileSkills,
  existingRecommendations,
  onCompleteAssessment,
  onSelectGoal,
  onNavigate,
}) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>({
    ...initialAnswers,
    currentSkills:
      initialAnswers.currentSkills.length > 0 ? initialAnswers.currentSkills : profileSkills,
  });
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResults, setShowResults] = useState(Boolean(initialAnswers.completedAt));
  const [results, setResults] = useState<CareerRecommendation[]>(existingRecommendations);
  const [errorMsg, setErrorMsg] = useState('');

  const totalSteps = 6;

  const toggleMultiItem = (
    field: 'favouriteSubjects' | 'technicalInterests' | 'currentSkills',
    value: string
  ) => {
    setErrorMsg('');
    setAnswers((prev) => {
      const list = prev[field];
      const exists = list.includes(value);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== value) : [...list, value],
      };
    });
  };

  const handleNext = () => {
    setErrorMsg('');
    if (step === 0 && answers.favouriteSubjects.length === 0) {
      setErrorMsg('Please pick at least one favourite subject.');
      return;
    }
    if (step === 1 && answers.technicalInterests.length === 0) {
      setErrorMsg('Please pick at least one technical interest.');
      return;
    }
    if (step === 3 && !answers.problemSolvingStyle) {
      setErrorMsg('Please choose the problem-solving style you enjoy most.');
      return;
    }
    if (step === 4 && !answers.workStyle) {
      setErrorMsg('Please choose your preferred work style.');
      return;
    }
    if (step === 5 && !answers.careerGoalPreference) {
      setErrorMsg('Please choose your main career goal.');
      return;
    }

    if (step < totalSteps - 1) {
      setStep((s) => s + 1);
      return;
    }

    // Final calculation
    setIsCalculating(true);
    setTimeout(() => {
      const completedAnswers: AssessmentAnswers = {
        ...answers,
        completedAt: new Date().toLocaleDateString(),
      };
      const computed = calculateRecommendations(completedAnswers, profileSkills);
      setResults(computed);
      onCompleteAssessment(completedAnswers, computed);
      setIsCalculating(false);
      setShowResults(true);
    }, 350);
  };

  const handleRetake = () => {
    setShowResults(false);
    setStep(0);
    setErrorMsg('');
  };

  if (showResults && results.length > 0) {
    const topMatch = results[0];
    return (
      <div className="max-w-4xl space-y-6">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-indigo-100 text-xs font-semibold">
                Personalized Career Assessment Result
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold">
                Your Top Career Match: {topMatch.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-indigo-100 max-w-2xl">
                {topMatch.whyItSuits}
              </p>
            </div>
            <div className="bg-white/15 border border-white/25 rounded-2xl px-6 py-4 text-center shrink-0">
              <p className="text-3xl font-extrabold tabular-nums">{topMatch.matchScore}%</p>
              <p className="text-xs text-indigo-100 mt-0.5">Fit Score</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectGoal(topMatch.roleId);
                onNavigate('roadmap');
              }}
              className="px-5 py-2.5 bg-white text-indigo-700 font-semibold text-sm rounded-xl hover:bg-indigo-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Set as My Career Goal & Open Roadmap
            </button>
            <button
              type="button"
              onClick={handleRetake}
              className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Retake Assessment
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-base font-bold text-slate-900">Your Top 3 Career Matches</h2>
            <button
              type="button"
              onClick={() => onNavigate('recommendations')}
              className="text-sm font-semibold text-indigo-600 hover:text-violet-700 cursor-pointer whitespace-nowrap"
            >
              Compare All 7 Roles →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {results.slice(0, 3).map((rec, index) => (
              <div
                key={rec.roleId}
                className="border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-indigo-600">
                    <span>#{index + 1} Match</span>
                    <span className="font-mono tabular-nums">{rec.matchScore}%</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">{rec.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{rec.whyItSuits}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    Skills to learn:{' '}
                    {rec.missingSkills.length > 0
                      ? rec.missingSkills.slice(0, 3).join(', ')
                      : 'Core skills matched!'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectGoal(rec.roleId);
                    onNavigate('skill-gap');
                  }}
                  className="mt-4 w-full py-2 px-3 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Choose {rec.title}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const stepProgress = Math.round(((step + 1) / totalSteps) * 100);

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Career Assessment</h1>
              <p className="text-sm text-slate-600">
                Answer 6 quick questions to discover the best tech careers for you.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-semibold text-indigo-600 tabular-nums whitespace-nowrap">
            Step {step + 1} of {totalSteps}
          </span>
        </div>

        <div className="mt-5 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-violet-600 rounded-full transition-all duration-300"
            style={{ width: `${stepProgress}%` }}
          />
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

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        {isCalculating ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            <p className="mt-3 text-base font-semibold text-slate-900">
              Finding your best career matches...
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Comparing your answers and skills across 7 career paths.
            </p>
          </div>
        ) : (
          <>
            {step === 0 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  1. Which subjects do you enjoy most?
                </h2>
                <p className="text-sm text-slate-500 mt-1">Select one or more subjects.</p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ASSESSMENT_QUESTIONS.favouriteSubjects.map((subject) => {
                    const active = answers.favouriteSubjects.includes(subject);
                    return (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => toggleMultiItem('favouriteSubjects', subject)}
                        className={`p-4 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        <span>{subject}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  2. What technical activities sound exciting to you?
                </h2>
                <p className="text-sm text-slate-500 mt-1">Select all that interest you.</p>
                <div className="mt-5 grid grid-cols-1 gap-3">
                  {ASSESSMENT_QUESTIONS.technicalInterests.map((item) => {
                    const active = answers.technicalInterests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleMultiItem('technicalInterests', item)}
                        className={`p-4 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        <span>{item}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  3. Which skills do you already know (even basics)?
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  It is completely fine if you are just starting—skip or pick any you know.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {ALL_SKILLS_SUGGESTIONS.map((skill) => {
                    const active = answers.currentSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleMultiItem('currentSkills', skill)}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-indigo-600 border-indigo-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        {active ? `✓ ${skill}` : skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  4. How do you like solving problems?
                </h2>
                <p className="text-sm text-slate-500 mt-1">Choose the option that sounds most like you.</p>
                <div className="mt-5 space-y-3">
                  {ASSESSMENT_QUESTIONS.problemSolvingStyles.map((opt) => {
                    const active = answers.problemSolvingStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setAnswers({ ...answers, problemSolvingStyle: opt.id });
                        }}
                        className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  5. What kind of daily work do you prefer?
                </h2>
                <p className="text-sm text-slate-500 mt-1">Pick one preferred work style.</p>
                <div className="mt-5 space-y-3">
                  {ASSESSMENT_QUESTIONS.workStyles.map((opt) => {
                    const active = answers.workStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setAnswers({ ...answers, workStyle: opt.id });
                        }}
                        className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  6. What is your biggest goal for your future career?
                </h2>
                <p className="text-sm text-slate-500 mt-1">Choose the goal that excites you most.</p>
                <div className="mt-5 space-y-3">
                  {ASSESSMENT_QUESTIONS.careerGoals.map((opt) => {
                    const active = answers.careerGoalPreference === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setErrorMsg('');
                          setAnswers({ ...answers, careerGoalPreference: opt.id });
                        }}
                        className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => {
                  setErrorMsg('');
                  setStep((s) => Math.max(0, s - 1));
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
              >
                {step === totalSteps - 1 ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    See My Career Matches
                  </>
                ) : (
                  <>
                    Next Question
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
