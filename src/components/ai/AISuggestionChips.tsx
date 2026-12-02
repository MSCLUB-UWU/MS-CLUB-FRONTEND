import React from 'react';
import { Sparkles } from 'lucide-react';

interface AISuggestionChipsProps {
  suggestions: string[];
  onSelectSuggestion: (question: string) => void;
  disabled?: boolean;
}

export const AISuggestionChips: React.FC<AISuggestionChipsProps> = ({
  suggestions,
  onSelectSuggestion,
  disabled = false,
}) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-1.5 pb-2">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelectSuggestion(suggestion)}
          disabled={disabled}
          className="text-left text-xs bg-sky-500/10 hover:bg-sky-500/20 active:scale-98 text-sky-700 dark:text-sky-300 border border-sky-500/25 rounded-full px-3 py-1 transition-all flex items-center gap-1.5 group disabled:opacity-50 disabled:pointer-events-none"
        >
          <Sparkles className="w-3 h-3 text-sky-500 group-hover:rotate-12 transition-transform" />
          <span>{suggestion}</span>
        </button>
      ))}
    </div>
  );
};
