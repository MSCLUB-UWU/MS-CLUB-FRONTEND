import React, { useEffect, useRef } from 'react';
import { Bot, Sparkles, Calendar, Trophy, Users, BookOpen } from 'lucide-react';
import { AIMessageBubble } from './AIMessageBubble';
import { AISuggestionChips } from './AISuggestionChips';
import { ChatMessage } from '../../services/aiApi';

interface AIMessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSelectSuggestion: (question: string) => void;
  onPlayVoice?: (text: string) => Promise<boolean>;
  voiceAvailable?: boolean;
  currentlyPlayingId?: number | null;
  onCloseWidget?: () => void;
  currentPath?: string;
}

export const AIMessageList: React.FC<AIMessageListProps> = ({
  messages,
  isLoading,
  onSelectSuggestion,
  onPlayVoice,
  voiceAvailable = true,
  onCloseWidget,
  currentPath = '/',
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Context-aware default starter suggestions
  const getContextStarters = () => {
    if (currentPath.includes('/hackathon')) {
      return [
        'What hackathons are currently open?',
        'What are the team size requirements?',
        'What prizes and tracks are offered?',
      ];
    }
    if (currentPath.includes('/event')) {
      return [
        'What upcoming workshops are scheduled?',
        'How do I register for an event?',
        'Are workshops hybrid or physical?',
      ];
    }
    if (currentPath.includes('/team')) {
      return [
        'Who is on the executive board?',
        'How can I join the club committee?',
        'Who are the faculty advisors?',
      ];
    }
    return [
      'What upcoming events are happening?',
      'Tell me about the annual hackathon',
      'How can I become a club member?',
      'Where can I read student tech articles?',
    ];
  };

  const starterSuggestions = getContextStarters();

  return (
    <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
      {messages.length === 0 ? (
        <div className="py-6 px-2 text-center flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 via-blue-600 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-sky-500/20 mb-3 animate-fade-in">
            <div className="w-full h-full bg-[#061324] rounded-2xl flex items-center justify-center">
              <Bot className="w-6 h-6 text-cyan-400" />
            </div>
          </div>

          <h3 className="font-semibold text-slate-800 dark:text-white text-base">
            Welcome to MS Club AI
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[280px]">
            Your guide to Microsoft Student Club activities, events, hackathons, and student programs at Uva Wellassa University.
          </p>

          <div className="mt-5 w-full text-left">
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 px-1">
              Suggested Topics
            </p>
            <div className="space-y-1.5">
              {starterSuggestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectSuggestion(question)}
                  className="w-full text-left text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60 hover:border-sky-400 transition-all flex items-center justify-between group"
                >
                  <span className="line-clamp-1">{question}</span>
                  <Sparkles className="w-3 h-3 text-sky-500 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          {messages.map((msg, index) => (
            <div key={index}>
              <AIMessageBubble
                message={msg}
                onPlayVoice={onPlayVoice}
                voiceAvailable={voiceAvailable}
                onCloseWidget={onCloseWidget}
              />
              {/* If this is the latest assistant message and it has suggestions, display them */}
              {index === messages.length - 1 &&
                msg.role === 'assistant' &&
                msg.suggestedQuestions &&
                msg.suggestedQuestions.length > 0 && (
                  <div className="ml-9 mt-1">
                    <AISuggestionChips
                      suggestions={msg.suggestedQuestions}
                      onSelectSuggestion={onSelectSuggestion}
                      disabled={isLoading}
                    />
                  </div>
                )}
            </div>
          ))}

          {/* Thinking / Typing indicator */}
          {isLoading && (
            <div className="flex items-center gap-2.5 my-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-600 to-blue-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Bot className="w-3.5 h-3.5 animate-pulse text-white" />
              </div>
              <div className="bg-white dark:bg-slate-850 px-3.5 py-2.5 rounded-2xl rounded-bl-xs border border-slate-200/80 dark:border-slate-700/60 shadow-sm flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce" />
                <span className="text-xs text-slate-400 ml-1">MS Club AI is thinking...</span>
              </div>
            </div>
          )}
        </>
      )}

      <div ref={bottomRef} />
    </div>
  );
};
