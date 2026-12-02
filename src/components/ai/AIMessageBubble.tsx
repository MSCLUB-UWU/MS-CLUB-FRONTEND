import React, { useState } from 'react';
import { Volume2, VolumeX, Loader2, Bot, User, ExternalLink } from 'lucide-react';
import { AIEventCard } from './AIEventCard';
import { AIHackathonCard } from './AIHackathonCard';
import { AIRegistrationCard } from './AIRegistrationCard';
import { ChatMessage } from '../../services/aiApi';

interface AIMessageBubbleProps {
  message: ChatMessage;
  onPlayVoice?: (text: string) => Promise<boolean>;
  isPlayingVoice?: boolean;
  voiceAvailable?: boolean;
  onCloseWidget?: () => void;
}

export const AIMessageBubble: React.FC<AIMessageBubbleProps> = ({
  message,
  onPlayVoice,
  isPlayingVoice = false,
  voiceAvailable = true,
  onCloseWidget,
}) => {
  const isUser = message.role === 'user';
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const handleVoicePlay = async () => {
    if (!onPlayVoice) return;
    setIsLoadingAudio(true);
    setVoiceNotice(null);
    try {
      const success = await onPlayVoice(message.content);
      if (!success) {
        setVoiceNotice('Voice unavailable (quota reached)');
        setTimeout(() => setVoiceNotice(null), 3500);
      }
    } catch (_) {
      setVoiceNotice('Voice error');
      setTimeout(() => setVoiceNotice(null), 3500);
    } finally {
      setIsLoadingAudio(false);
    }
  };

  // Helper to format basic markdown-style text safely without external heavyweight markdown library
  const renderFormattedText = (text: string) => {
    // Split into paragraphs or list items
    const lines = text.split('\n');

    return (
      <div className="space-y-1.5 leading-relaxed text-sm">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) {
            return <div key={idx} className="h-1" />;
          }

          // Bullet points
          if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
            const bulletContent = trimmed.slice(2);
            return (
              <div key={idx} className="flex items-start gap-1.5 ml-1">
                <span className="text-sky-400 mt-1.5 text-[8px] leading-none shrink-0">•</span>
                <span>{parseInlineFormatting(bulletContent)}</span>
              </div>
            );
          }

          // Numbered lists (1. 2. etc.)
          const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
          if (numMatch) {
            return (
              <div key={idx} className="flex items-start gap-1.5 ml-1">
                <span className="font-semibold text-sky-400 text-xs shrink-0">{numMatch[1]}.</span>
                <span>{parseInlineFormatting(numMatch[2])}</span>
              </div>
            );
          }

          return <p key={idx}>{parseInlineFormatting(trimmed)}</p>;
        })}
      </div>
    );
  };

  // Sanitize markdown/card URLs to prevent javascript: or data: XSS execution
  const sanitizeUrl = (rawUrl: string): string => {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) return '#';
    if (trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
        return trimmed;
      }
    } catch {
      return '#';
    }
    return '#';
  };

  // Helper to parse bold, code, and markdown links
  const parseInlineFormatting = (str: string): React.ReactNode => {
    // Parse markdown links [text](url)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = linkRegex.exec(str)) !== null) {
      if (match.index > lastIndex) {
        parts.push(parseBoldAndCode(str.slice(lastIndex, match.index), `${lastIndex}`));
      }
      const label = match[1];
      const href = sanitizeUrl(match[2]);
      const isInternal = href.startsWith('/') || href.startsWith('#');

      parts.push(
        <a
          key={`link-${match.index}`}
          href={href}
          target={isInternal ? '_self' : '_blank'}
          rel="noopener noreferrer"
          className="text-sky-500 hover:text-sky-600 underline font-medium inline-flex items-center gap-0.5"
        >
          <span>{label}</span>
          {!isInternal && <ExternalLink className="w-3 h-3 inline" />}
        </a>
      );
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < str.length) {
      parts.push(parseBoldAndCode(str.slice(lastIndex), `${lastIndex}`));
    }

    return parts.length > 0 ? parts : parseBoldAndCode(str, '0');
  };

  const parseBoldAndCode = (text: string, keyPrefix: string): React.ReactNode => {
    // Matches **bold** or `code`
    const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    const segments = text.split(regex);

    return segments.map((seg, i) => {
      if (seg.startsWith('**') && seg.endsWith('**')) {
        return <strong key={`${keyPrefix}-${i}`} className="font-semibold text-slate-900 dark:text-white">{seg.slice(2, -2)}</strong>;
      }
      if (seg.startsWith('`') && seg.endsWith('`')) {
        return (
          <code key={`${keyPrefix}-${i}`} className="text-xs bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-300 px-1 py-0.5 rounded font-mono">
            {seg.slice(1, -1)}
          </code>
        );
      }
      return seg;
    });
  };

  return (
    <div className={`flex gap-2.5 my-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-600 to-blue-500 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <Bot className="w-4 h-4 text-white" />
        </div>
      )}

      <div className={`max-w-[85%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-sm shadow-sm ${
            isUser
              ? 'bg-[#0078D4] text-white rounded-br-xs'
              : 'bg-white dark:bg-slate-850 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/60 rounded-bl-xs'
          }`}
        >
          {renderFormattedText(message.content)}

          {/* Cards attached to message */}
          {message.cards && message.cards.length > 0 && (
            <div className="mt-2 space-y-2">
              {message.cards.map((card, idx) => {
                if (card.type === 'event') {
                  return <AIEventCard key={idx} data={card.data} onCloseWidget={onCloseWidget} />;
                }
                if (card.type === 'hackathon') {
                  return <AIHackathonCard key={idx} data={card.data} onCloseWidget={onCloseWidget} />;
                }
                if (card.type === 'registration') {
                  return <AIRegistrationCard key={idx} data={card.data} onCloseWidget={onCloseWidget} />;
                }
                if (card.type === 'link') {
                  const safeLinkUrl = sanitizeUrl(card.data?.url || '');
                  const isExternal = safeLinkUrl.startsWith('http://') || safeLinkUrl.startsWith('https://');
                  return (
                    <a
                      key={idx}
                      href={safeLinkUrl}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="block mt-2 p-2.5 rounded-lg bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-sky-800/40 hover:border-sky-400 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300">
                        <span>{card.data.title}</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                      {card.data.description && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{card.data.description}</p>
                      )}
                    </a>
                  );
                }
                return null;
              })}
            </div>
          )}
        </div>

        {/* Voice read aloud control on assistant message */}
        {!isUser && onPlayVoice && (
          <div className="flex items-center gap-1.5 mt-1 ml-1 text-[11px] text-slate-400">
            <button
              onClick={handleVoicePlay}
              disabled={isLoadingAudio}
              title={voiceAvailable ? 'Read response aloud (ElevenLabs)' : 'Voice credits currently unavailable'}
              className="flex items-center gap-1 hover:text-sky-600 transition-colors py-0.5 px-1 rounded active:scale-95"
            >
              {isLoadingAudio ? (
                <>
                  <Loader2 className="w-3 h-3 animate-spin text-sky-500" />
                  <span className="text-[10px]">Loading voice...</span>
                </>
              ) : isPlayingVoice ? (
                <>
                  <VolumeX className="w-3 h-3 text-sky-500 animate-pulse" />
                  <span className="text-[10px] text-sky-500 font-medium">Playing...</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3 h-3" />
                  <span className="text-[10px]">Listen</span>
                </>
              )}
            </button>

            {voiceNotice && (
              <span className="text-[10px] text-amber-500 animate-fade-in font-medium">
                {voiceNotice}
              </span>
            )}
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
          <User className="w-3.5 h-3.5" />
        </div>
      )}
    </div>
  );
};
