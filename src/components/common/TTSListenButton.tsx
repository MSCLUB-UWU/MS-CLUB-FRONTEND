import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Loader2, Play, Square } from 'lucide-react';
import { aiApi } from '../../services/aiApi';

interface TTSListenButtonProps {
  /** The text to read aloud using Jessica voice */
  text: string;
  /** Optional button label (default: "Listen") */
  label?: string;
  /** Additional custom classes */
  className?: string;
  /** Maximum character limit to send to backend to protect credits (default: 500) */
  maxChars?: number;
}

export const TTSListenButton: React.FC<TTSListenButtonProps> = ({
  text,
  label = 'Listen',
  className = '',
  maxChars = 500,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsLoading(false);
  };

  const handleListen = async () => {
    // If currently playing, clicking again stops the audio
    if (isPlaying) {
      handleStop();
      return;
    }

    if (!text || !text.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    // Limit text length to protect ElevenLabs account credits
    const sanitizedText = text
      .replace(/<[^>]*>/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxChars);

    try {
      // Call secure backend endpoint (API key remains safe on server)
      const result = await aiApi.synthesizeVoice(sanitizedText);

      if (result.success && result.audio) {
        const audio = new Audio(result.audio);
        audioRef.current = audio;

        audio.onplay = () => {
          setIsPlaying(true);
          setIsLoading(false);
        };

        audio.onended = () => {
          setIsPlaying(false);
          audioRef.current = null;
        };

        audio.onerror = () => {
          setIsPlaying(false);
          audioRef.current = null;
          // Fallback to browser voice if audio tag fails
          fallbackBrowserVoice(sanitizedText);
        };

        await audio.play();
      } else {
        // Fallback to browser sweet female voice if credits/permissions unavailable
        fallbackBrowserVoice(sanitizedText);
      }
    } catch (err: any) {
      console.warn('TTS request error:', err);
      fallbackBrowserVoice(sanitizedText);
    } finally {
      setIsLoading(false);
    }
  };

  const fallbackBrowserVoice = (cleanText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMessage('Audio unavailable');
      setTimeout(() => setErrorMessage(null), 3500);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText.slice(0, 300));
      utterance.rate = 1.02;
      utterance.pitch = 1.08;

      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          !v.name.toLowerCase().includes('david') &&
          !v.name.toLowerCase().includes('male') &&
          (v.name.includes('Jenny') ||
            v.name.includes('Samantha') ||
            v.name.includes('Aria') ||
            v.name.includes('Zira') ||
            v.name.includes('Google US English'))
      );

      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      window.speechSynthesis.speak(utterance);
    } catch (_) {
      setErrorMessage('Playback failed');
      setTimeout(() => setErrorMessage(null), 3500);
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        onClick={handleListen}
        disabled={isLoading}
        title={isPlaying ? 'Stop voice playback' : 'Listen with Jessica voice (ElevenLabs)'}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95 ${
          isPlaying
            ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-sm'
            : isLoading
            ? 'bg-sky-50 dark:bg-slate-800 text-sky-600 border border-sky-300 dark:border-sky-800'
            : 'bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-400 shadow-xs'
        } ${className}`}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
            <span>Loading...</span>
          </>
        ) : isPlaying ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Stop</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5 text-sky-500" />
            <span>{label}</span>
          </>
        )}
      </button>

      {errorMessage && (
        <span className="text-[11px] text-amber-500 animate-fade-in font-medium">
          {errorMessage}
        </span>
      )}
    </div>
  );
};
