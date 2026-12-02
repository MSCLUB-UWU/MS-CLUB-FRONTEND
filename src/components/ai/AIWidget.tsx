import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X } from 'lucide-react';
import { AIChatHeader } from './AIChatHeader';
import { AIMessageList } from './AIMessageList';
import { AIChatInput } from './AIChatInput';
import { aiApi, ChatMessage, HealthResponseData } from '../../services/aiApi';

export const AIWidget: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceAvailable, setVoiceAvailable] = useState(true);
  const [voiceNotice, setVoiceNotice] = useState<string | undefined>();
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [hasUnreadAlert, setHasUnreadAlert] = useState(true);

  // Track if first greeting has already spoken automatically
  const [hasPlayedFirstGreeting, setHasPlayedFirstGreeting] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Check health on mount and warm up speech synthesis voices
  useEffect(() => {
    let isMounted = true;
    aiApi.checkHealth().then((health: HealthResponseData) => {
      if (!isMounted) return;
      setVoiceAvailable(health.features.voiceOutput);
      setVoiceNotice(health.voiceNotice);
    });

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Cleanup audio & speech synthesis on unmount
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

  // Fallback voice playback using Web Speech Synthesis API
  const speakWithBrowserVoice = (rawText: string): boolean => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }

    try {
      window.speechSynthesis.cancel();

      // Clean markdown, links, and cards so spoken audio is natural
      const cleanText = rawText
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/https?:\/\/\S+/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/[*_#`~>]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 350);

      if (!cleanText) return false;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.02;
      utterance.pitch = 1.08; // Sweet, youthful female voice tone

      // Select sweet natural female voice
      const voices = window.speechSynthesis.getVoices();
      const femaleVoiceNames = [
        'Jenny',
        'Aria',
        'Natural',
        'Samantha',
        'Karen',
        'Victoria',
        'Google US English',
        'Zira',
      ];

      // Prioritize natural female voices and filter out male voices
      const selectedFemaleVoice = voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          !v.name.toLowerCase().includes('david') &&
          !v.name.toLowerCase().includes('mark') &&
          !v.name.toLowerCase().includes('george') &&
          !v.name.toLowerCase().includes('male') &&
          femaleVoiceNames.some((name) => v.name.includes(name))
      ) || voices.find((v) => v.lang.startsWith('en') && !v.name.toLowerCase().includes('david'));

      if (selectedFemaleVoice) {
        utterance.voice = selectedFemaleVoice;
      }

      utterance.onstart = () => setIsAudioPlaying(true);
      utterance.onend = () => setIsAudioPlaying(false);
      utterance.onerror = () => setIsAudioPlaying(false);

      window.speechSynthesis.speak(utterance);
      return true;
    } catch (err) {
      console.warn('Browser speech synthesis error:', err);
      setIsAudioPlaying(false);
      return false;
    }
  };

  // Play the official recorded Jessica welcome voice
  const playWelcomeAudio = async (): Promise<boolean> => {
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsAudioPlaying(false);

      const audio = new Audio('/welcome-voice.mp3');
      audioRef.current = audio;

      audio.onplay = () => setIsAudioPlaying(true);
      audio.onended = () => {
        setIsAudioPlaying(false);
        audioRef.current = null;
      };
      audio.onerror = () => {
        console.warn('Welcome audio load error, using browser speech fallback');
        setIsAudioPlaying(false);
        audioRef.current = null;
        speakWithBrowserVoice(
          "Hello! Welcome to the Microsoft Student Club at Uva Wellassa University, MS Club UWU. I'm MS Club AI, your digital assistant."
        );
      };

      await audio.play();
      return true;
    } catch (err) {
      console.warn('Could not auto-play welcome audio directly:', err);
      return speakWithBrowserVoice(
        "Hello! Welcome to the Microsoft Student Club at Uva Wellassa University, MS Club UWU. I'm MS Club AI, your digital assistant."
      );
    }
  };

  // Play voice speech safely via ElevenLabs (Jessica voice ID) with browser voice fallback
  const handlePlayVoice = async (text: string): Promise<boolean> => {
    // If the text is the club welcome greeting, play the exact Jessica voice recording!
    const cleanLower = text.toLowerCase();
    if (
      cleanLower.includes('welcome to the microsoft student club') ||
      cleanLower.includes('welcome to ms club of uva wellassa university')
    ) {
      return playWelcomeAudio();
    }

    try {
      // Stop currently playing audio or browser synthesis
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsAudioPlaying(false);

      // 1. Attempt ElevenLabs synthesis with Jessica voice (r1KmysJdVYZjJCm4mL3b)
      const res = await aiApi.synthesizeVoice(text);

      if (res.success && res.audio) {
        const audio = new Audio(res.audio);
        audioRef.current = audio;

        audio.onplay = () => setIsAudioPlaying(true);
        audio.onended = () => {
          setIsAudioPlaying(false);
          audioRef.current = null;
        };
        audio.onerror = () => {
          setIsAudioPlaying(false);
          audioRef.current = null;
          // Fall back to browser voice on audio load error
          speakWithBrowserVoice(text);
        };

        await audio.play();
        return true;
      } else {
        // 2. ElevenLabs key missing permission or quota: use browser sweet voice immediately
        return speakWithBrowserVoice(text);
      }
    } catch (err) {
      // 3. Exception fallback
      return speakWithBrowserVoice(text);
    }
  };

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const pageContext = {
        pathname: location.pathname,
        title: document.title,
      };

      const res = await aiApi.sendMessage(text, messages, pageContext);

      const assistantMsg: ChatMessage = {
        role: 'assistant',
        content: res.reply,
        cards: res.cards,
        suggestedQuestions: res.suggestedQuestions,
        timestamp: Date.now(),
      };

      setMessages([...newHistory, assistantMsg]);

      // RULE: When user sends "hi" (or greeting / first message):
      // Automatically play Jessica's welcome voice with response!
      // Other messages: user clicks "Listen" button on the message bubble.
      const lower = text.toLowerCase().trim();
      const isGreeting =
        lower === 'hi' ||
        lower === 'hello' ||
        lower === 'hey' ||
        lower.startsWith('hi ') ||
        lower.startsWith('hello ');
      const isFirst = !hasPlayedFirstGreeting;

      if (isGreeting || isFirst) {
        playWelcomeAudio();
        setHasPlayedFirstGreeting(true);
      }
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        role: 'assistant',
        content:
          err.message ||
          "Sorry, I couldn't reach MS Club AI services right now. Please check your connection or try again in a moment.",
        timestamp: Date.now(),
      };
      setMessages([...newHistory, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearMessages = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsAudioPlaying(false);
    setHasPlayedFirstGreeting(false);
    setMessages([]);
  };

  const handleToggleVoice = () => {
    const nextState = !voiceEnabled;
    setVoiceEnabled(nextState);
    if (!nextState) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsAudioPlaying(false);
    }
  };

  const handleToggleOpen = () => {
    setIsOpen((prev) => !prev);
    setHasUnreadAlert(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end pointer-events-none select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto relative mb-3 w-[380px] sm:w-[410px] max-w-[calc(100vw-1.5rem)] h-[520px] sm:h-[560px] max-h-[calc(100vh-5.5rem)] flex flex-col rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl border border-sky-500/25 overflow-hidden"
          >
            {/* Header */}
            <AIChatHeader
              onClose={() => setIsOpen(false)}
              onClear={handleClearMessages}
              voiceEnabled={voiceEnabled}
              onToggleVoice={handleToggleVoice}
              voiceAvailable={voiceAvailable}
              voiceNotice={voiceNotice}
              isAudioPlaying={isAudioPlaying}
            />

            {/* Message List */}
            <AIMessageList
              messages={messages}
              isLoading={isLoading}
              onSelectSuggestion={handleSendMessage}
              onPlayVoice={handlePlayVoice}
              voiceAvailable={voiceAvailable}
              onCloseWidget={() => setIsOpen(false)}
              currentPath={location.pathname}
            />

            {/* Input Bar */}
            <AIChatInput
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circular Launcher Button - Robot Face Icon ONLY */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={handleToggleOpen}
        className="pointer-events-auto group relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#005a9e] via-[#0078D4] to-[#50E6FF] text-white shadow-2xl shadow-sky-600/40 border-2 border-sky-300/40 flex items-center justify-center transition-all duration-300 hover:shadow-sky-500/60"
        aria-label="MS Club AI Assistant"
        title="MS Club AI Assistant"
      >
        <div className="relative flex items-center justify-center">
          {isOpen ? (
            <X className="w-6 h-6 text-white transition-transform duration-200" />
          ) : (
            <Bot className="w-7 h-7 text-white drop-shadow-md group-hover:scale-110 transition-transform duration-200" />
          )}
          {hasUnreadAlert && !isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-300 ring-2 ring-[#0078D4] animate-ping" />
          )}
        </div>

        {/* Outer glowing pulse ring */}
        <div className="absolute inset-0 rounded-full bg-sky-400/30 blur-md -z-10 group-hover:bg-sky-400/50 transition-all animate-pulse" />
      </motion.button>
    </div>
  );
};
