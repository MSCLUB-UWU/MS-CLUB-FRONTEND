import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, Check, Sparkles } from 'lucide-react';

export interface VoiceOption {
  id: string;
  name: string;
  gender: string;
  accent: string;
  desc: string;
  badge?: string;
}

export const PRESET_VOICES: VoiceOption[] = [
  {
    id: 'r1KmysJdVYZjJCm4mL3b',
    name: 'Jessica',
    gender: 'Female',
    accent: 'American',
    desc: 'Bright, sweet, friendly young girl voice',
    badge: 'Default',
  },
  {
    id: 'EXAVITQu4vr4xnSDxMaL',
    name: 'Bella',
    gender: 'Female',
    accent: 'American',
    desc: 'Soft, youthful, and pleasant girl voice',
  },
  {
    id: '21m00Tcm4TlvDq8ikWAM',
    name: 'Rachel',
    gender: 'Female',
    accent: 'American',
    desc: 'Calm, friendly, and professional female voice',
  },
  {
    id: 'MF3mGyEYCl7XYWbV9V6O',
    name: 'Elli',
    gender: 'Female',
    accent: 'American',
    desc: 'Clear, lively, emotional young female voice',
  },
  {
    id: 'XB0fDUnXU5ikFXWhCArf',
    name: 'Charlotte',
    gender: 'Female',
    accent: 'British',
    desc: 'Charming, sweet, and articulate British voice',
  },
];

export const PRESET_MODELS = [
  { id: 'eleven_multilingual_v2', name: 'Multilingual v2', desc: 'Highest natural quality and warmth' },
  { id: 'eleven_flash_v2_5', name: 'Flash v2.5', desc: 'Ultra-fast speech response' },
  { id: 'eleven_turbo_v2_5', name: 'Turbo v2.5', desc: 'Optimized low latency' },
];

interface AIVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVoiceId: string;
  onSelectVoiceId: (id: string) => void;
  selectedModelId: string;
  onSelectModelId: (id: string) => void;
  onTestVoice: () => void;
}

export const AIVoiceModal: React.FC<AIVoiceModalProps> = ({
  isOpen,
  onClose,
  selectedVoiceId,
  onSelectVoiceId,
  selectedModelId,
  onSelectModelId,
  onTestVoice,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-40 bg-black/60 backdrop-blur-xs flex flex-col justify-end"
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="bg-white dark:bg-slate-900 rounded-t-2xl border-t border-sky-500/30 p-4 max-h-[85%] overflow-y-auto shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-500">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Voice & Model Settings
                </h4>
                <p className="text-[11px] text-slate-400">Choose ElevenLabs voice & synthesis model</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Voice Selection */}
          <div className="mt-3">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">
              Select Voice (ElevenLabs)
            </span>
            <div className="space-y-1.5">
              {PRESET_VOICES.map((voice) => {
                const isSelected = selectedVoiceId === voice.id;
                return (
                  <button
                    key={voice.id}
                    onClick={() => onSelectVoiceId(voice.id)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${isSelected
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-950 dark:text-sky-100 ring-1 ring-sky-500'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                      }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold">{voice.name}</span>
                        <span className="text-[10px] text-slate-400">({voice.accent})</span>
                        {voice.badge && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20">
                            {voice.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{voice.desc}</p>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-sky-500 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Model Selection */}
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">
              Synthesis Model
            </span>
            <div className="grid grid-cols-1 gap-1.5">
              {PRESET_MODELS.map((model) => {
                const isSelected = selectedModelId === model.id;
                return (
                  <button
                    key={model.id}
                    onClick={() => onSelectModelId(model.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-all flex items-center justify-between ${isSelected
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40 text-sky-950 dark:text-sky-100'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                      }`}
                  >
                    <div>
                      <span className="font-semibold block">{model.name}</span>
                      <span className="text-[10px] text-slate-400">{model.desc}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-sky-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <button
              onClick={onTestVoice}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-500" />
              <span>Test Sample</span>
            </button>
            <button
              onClick={onClose}
              className="py-2 px-5 rounded-xl bg-[#0078D4] hover:bg-[#006cc1] text-white text-xs font-medium transition-colors"
            >
              Save & Done
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

