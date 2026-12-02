import React from 'react';
import { Bot, X, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface AIChatHeaderProps {
  onClose: () => void;
  onClear: () => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  voiceAvailable: boolean;
  voiceNotice?: string;
  isAudioPlaying?: boolean;
}

export const AIChatHeader: React.FC<AIChatHeaderProps> = ({
  onClose,
  onClear,
  voiceEnabled,
  onToggleVoice,
  voiceAvailable,
  voiceNotice,
  isAudioPlaying = false,
}) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#061324] text-white border-b border-sky-500/20 rounded-t-2xl select-none">
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-600 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <div className="w-full h-full bg-[#061324] rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#061324]" />
        </div>

        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="font-semibold text-sm tracking-wide text-white">MS Club AI</h3>
            <span className="text-[10px] font-semibold uppercase px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Live
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-tight">Jessica Voice &bull; MS Club UWU</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {/* Voice Toggle Button */}
        <button
          onClick={onToggleVoice}
          title={
            !voiceAvailable
              ? voiceNotice || 'Voice synthesis unavailable'
              : voiceEnabled
              ? 'Voice playback is ON (Jessica)'
              : 'Voice playback is OFF'
          }
          className={`p-1.5 rounded-lg transition-colors ${
            !voiceAvailable
              ? 'text-slate-600 hover:text-slate-500 cursor-not-allowed'
              : voiceEnabled
              ? 'text-cyan-400 hover:bg-sky-950/60'
              : 'text-slate-400 hover:text-slate-200 hover:bg-sky-950/60'
          }`}
        >
          {voiceEnabled && voiceAvailable ? (
            <Volume2 className={`w-4 h-4 ${isAudioPlaying ? 'animate-bounce' : ''}`} />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>

        {/* Clear Conversation */}
        <button
          onClick={onClear}
          title="Reset conversation"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-sky-950/60 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Close Widget */}
        <button
          onClick={onClose}
          title="Close chat"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-sky-950/60 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
