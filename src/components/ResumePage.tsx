import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Info, Loader2, Trash2, Upload } from 'lucide-react';
import { buildDemoResumeAnalysis } from '../data/careerData';
import { ResumeAnalysis, StudentProfile } from '../types/career';

interface ResumePageProps {
  profile: StudentProfile;
  analysis: ResumeAnalysis | null;
  onSaveAnalysis: (analysis: ResumeAnalysis | null) => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({
  profile,
  analysis,
  onSaveAnalysis,
}) => {
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    return () => {
      if (pdfPreviewUrl) {
        URL.revokeObjectURL(pdfPreviewUrl);
      }
    };
  }, [pdfPreviewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) return;

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setErrorMsg('Please upload a PDF file (.pdf). Other file formats are not supported.');
      return;
    }

    if (pdfPreviewUrl) {
      URL.revokeObjectURL(pdfPreviewUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setPdfPreviewUrl(objectUrl);

    setIsAnalyzing(true);
    setTimeout(() => {
      const sizeKB = Math.max(1, Math.round(file.size / 1024));
      const result = buildDemoResumeAnalysis(file.name, sizeKB, profile);
      onSaveAnalysis(result);
      setIsAnalyzing(false);
    }, 450);
  };

  const handleRemove = () => {
    if (pdfPreviewUrl) {
      URL.revokeObjectURL(pdfPreviewUrl);
      setPdfPreviewUrl(null);
    }
    onSaveAnalysis(null);
    setErrorMsg('');
  };

  return (
    <div className="space-y-6">
      {/* Demo Mode Notice */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-indigo-950">
            Demo Mode – Simulated Resume Analysis
          </p>
          <p className="text-xs text-indigo-800 mt-0.5">
            Upload your PDF resume to preview it in your browser and see sample feedback tailored to
            your selected career goal. This is a frontend-only Demo Mode check and does not send
            files to any server.
          </p>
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

      {/* Upload Box */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">AI Resume Analyzer (Demo Mode)</h1>
            <p className="text-sm text-slate-600 mt-1">
              Choose a PDF resume from your device to check readiness for{' '}
              <span className="font-semibold text-indigo-700">
                {analysis?.targetRoleTitle || 'your career goal'}
              </span>
              .
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap">
              <Upload className="w-4 h-4" />
              {analysis ? 'Upload Another PDF' : 'Upload PDF Resume'}
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {analysis && (
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {isAnalyzing ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          <p className="mt-3 text-base font-semibold text-slate-900">
            Preparing Demo Mode resume review...
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Matching your profile skills against your career goal checklist.
          </p>
        </div>
      ) : !analysis ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <FileText className="w-10 h-10 text-indigo-500 mx-auto" />
          <h2 className="mt-3 text-base font-bold text-slate-900">No PDF resume uploaded yet</h2>
          <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
            Click &quot;Upload PDF Resume&quot; above to preview your file and see a sample score,
            strengths, missing skills, and improvement tips.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Demo Feedback */}
          <div className="lg:col-span-6 space-y-5">
            {/* Score Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-indigo-600">
                    Demo Mode Resume Score
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 truncate">
                    {analysis.fileName}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {analysis.fileSizeKB} KB · Uploaded {analysis.uploadedAt}
                  </p>
                </div>
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-2xl font-extrabold tabular-nums">{analysis.score}</span>
                  <span className="text-[11px] text-indigo-100">/ 100</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                {analysis.scoreExplanation}
              </p>
            </div>

            {/* Strengths */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="text-base font-bold text-slate-900 mb-3">Strengths</h2>
              <ul className="space-y-2.5">
                {analysis.strengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Missing Skills */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="text-base font-bold text-slate-900 mb-2">
                Missing Skills for {analysis.targetRoleTitle}
              </h2>
              {analysis.missingSkills.length === 0 ? (
                <p className="text-sm text-emerald-700 font-medium">
                  Your profile includes all core skills for this target role!
                </p>
              ) : (
                <p className="text-sm text-violet-700 font-medium leading-relaxed">
                  {analysis.missingSkills.join(' · ')}
                </p>
              )}
            </div>

            {/* Improvement Suggestions */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="text-base font-bold text-slate-900 mb-3">
                Simple Improvement Suggestions
              </h2>
              <ul className="space-y-2.5 list-disc list-inside text-sm text-slate-700">
                {analysis.suggestions.map((tip, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: PDF Preview */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-bold text-slate-900">PDF Preview</h2>
              <span className="text-xs text-slate-500 truncate">{analysis.fileName}</span>
            </div>

            {pdfPreviewUrl ? (
              <iframe
                src={pdfPreviewUrl}
                title="Uploaded PDF Resume Preview"
                className="w-full h-[540px] rounded-xl border border-slate-200 bg-slate-50"
              />
            ) : (
              <div className="flex-1 min-h-[320px] rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 flex flex-col items-center justify-center text-center">
                <FileText className="w-10 h-10 text-slate-400" />
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Saved analysis loaded for {analysis.fileName}
                </p>
                <p className="mt-1 text-xs text-slate-500 max-w-sm">
                  Browsers do not keep raw PDF files after a page refresh for privacy. Re-upload the
                  PDF anytime if you want to view the live document preview again.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
