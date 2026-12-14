import React, { useState, useEffect } from 'react';
import { getHackathonCountdown, parseHackathonDateTarget } from '../../utils/countdown';

interface CountdownTimerProps {
  /** ISO date/datetime string or parseable cutoff string to count down to live. */
  targetDate?: string;
  /** Fallback cutoff string when targetDate is absent. */
  fallbackCutoff?: string;
  initialDays?: number;
  initialHours?: number;
  initialMins?: number;
  initialSecs?: number;
  compact?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate,
  fallbackCutoff,
  initialDays = 12,
  initialHours = 14,
  initialMins = 37,
  initialSecs = 58,
  compact = false,
}) => {
  const computeSeconds = () => {
    const resolvedTarget = parseHackathonDateTarget(targetDate) ?? parseHackathonDateTarget(fallbackCutoff);
    if (resolvedTarget !== null) {
      return getHackathonCountdown({ registrationCloseDate: targetDate, registrationCutoff: fallbackCutoff }).totalSeconds;
    }
    return (
      Math.max(0, initialDays) * 86400 +
      Math.max(0, initialHours) * 3600 +
      Math.max(0, initialMins) * 60 +
      Math.max(0, initialSecs)
    );
  };

  const [secondsLeft, setSecondsLeft] = useState<number>(computeSeconds);

  useEffect(() => {
    const resolvedTarget = parseHackathonDateTarget(targetDate) ?? parseHackathonDateTarget(fallbackCutoff);

    if (resolvedTarget !== null) {
      const updateLive = () => {
        setSecondsLeft(Math.max(0, Math.floor((resolvedTarget - Date.now()) / 1000)));
      };
      updateLive();
      const timer = setInterval(updateLive, 1000);
      return () => clearInterval(timer);
    }

    setSecondsLeft(
      Math.max(0, initialDays) * 86400 +
        Math.max(0, initialHours) * 3600 +
        Math.max(0, initialMins) * 60 +
        Math.max(0, initialSecs)
    );
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, fallbackCutoff, initialDays, initialHours, initialMins, initialSecs]);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  const timeBlocks = [
    { label: 'Days', value: pad(days) },
    { label: 'Hours', value: pad(hours) },
    { label: 'Mins', value: pad(mins) },
    { label: 'Secs', value: pad(secs) },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {timeBlocks.map((block, idx) => (
        <React.Fragment key={block.label}>
          <div
            className={`flex flex-col items-center justify-center rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-inner ${
              compact ? 'px-2.5 py-1.5 min-w-[44px]' : 'px-3.5 py-2.5 min-w-[58px]'
            }`}
          >
            <span
              className={`font-mono font-black tracking-wider text-white ${
                compact ? 'text-base' : 'text-2xl sm:text-3xl'
              }`}
            >
              {block.value}
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#50E6FF] mt-0.5">
              {block.label}
            </span>
          </div>
          {idx < timeBlocks.length - 1 && (
            <span className="font-mono font-bold text-slate-500 text-lg select-none">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
