import React, { useState } from 'react';
import { Bot, Info, Loader2, Send, Trash2, User } from 'lucide-react';
import { generateDemoMentorResponse, getRoleById } from '../data/careerData';
import { ChatMessage, StudentProfile } from '../types/career';

interface MentorPageProps {
  profile: StudentProfile;
  roadmapPct: number;
  messages: ChatMessage[];
  onAddMessages: (newMsgs: ChatMessage[]) => void;
  onClearChat: () => void;
}

const SUGGESTED_QUESTIONS = [
  'What skills should I learn next for my career goal?',
  'How do I prepare for internships and placements?',
  'What projects should I build for my portfolio?',
  'How can I make my student resume stronger?',
  'How should I prepare for beginner interviews?',
  'I feel confused about my roadmap. Where do I start?',
];

export const MentorPage: React.FC<MentorPageProps> = ({
  profile,
  roadmapPct,
  messages,
  onAddMessages,
  onClearChat,
}) => {
  const [input, setInput] = useState('');
  const [isReplying, setIsReplying] = useState(false);

  const activeRole = getRoleById(profile.careerGoal);

  const sendQuestion = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isReplying) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: now,
    };

    setInput('');
    setIsReplying(true);

    setTimeout(() => {
      const replyText = generateDemoMentorResponse(trimmed, profile, roadmapPct);
      const mentorMsg: ChatMessage = {
        id: `mentor-${Date.now() + 1}`,
        sender: 'mentor',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      onAddMessages([userMsg, mentorMsg]);
      setIsReplying(false);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="max-w-4xl space-y-5">
      {/* Demo Mode Notice */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-indigo-950">
              Demo Mode – Sample AI Responses
            </p>
            <p className="text-xs text-indigo-800 mt-0.5">
              This mentor runs locally in your browser using predefined sample answers connected to
              your <span className="font-semibold">{activeRole.title}</span> goal. No live AI
              backend is connected.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClearChat}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-indigo-200 text-xs font-semibold text-slate-700 hover:text-rose-600 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear Chat
        </button>
      </div>

      {/* Quick Prompts */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4">
        <p className="text-xs font-semibold text-slate-600 mb-2.5">
          Common questions you can click to ask:
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendQuestion(q)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 text-xs font-medium text-slate-700 hover:text-indigo-700 transition-colors cursor-pointer text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="bg-white border border-slate-200 rounded-2xl flex flex-col h-[460px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-indigo-600 text-white'
                      : 'bg-violet-100 text-violet-700'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  <p>{msg.text}</p>
                  <p
                    className={`text-[11px] mt-1.5 ${
                      isUser ? 'text-indigo-100' : 'text-slate-500'
                    }`}
                  >
                    {isUser ? 'You' : 'CareerOS Mentor (Demo)'} · {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}

          {isReplying && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-slate-100 rounded-2xl px-4 py-3 text-sm text-slate-600">
                Preparing a helpful response...
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-slate-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about ${activeRole.title} skills, projects, or internships...`}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isReplying}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 disabled:opacity-50 text-white text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
};
