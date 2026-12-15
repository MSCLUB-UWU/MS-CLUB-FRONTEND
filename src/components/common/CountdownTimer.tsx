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
  compactOnMobile?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate,
  fallbackCutoff,
  initialDays = 12,
  initialHours = 14,
  initialMins = 37,
  initialSecs = 58,
  compact = false,
  compactOnMobile = false,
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
    <div
      className={`flex max-w-full items-center ${
        compactOnMobile ? 'gap-1 sm:gap-1.5 xl:gap-3' : 'gap-1 sm:gap-3'
      }`}
    >
      {timeBlocks.map((block, idx) => (
        <React.Fragment key={block.label}>
          <div
            className={`flex shrink-0 flex-col items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 shadow-inner ${
              compact
                ? 'min-w-[44px] px-2.5 py-1.5'
                : compactOnMobile
                  ? 'min-w-[34px] px-0.5 py-1.5 sm:min-w-[44px] sm:px-2 sm:py-2 xl:min-w-[58px] xl:px-3.5 xl:py-2.5'
                  : 'min-w-[40px] px-1.5 py-2 sm:min-w-[58px] sm:px-3.5 sm:py-2.5'
            }`}
          >
            <span
              className={`font-mono font-black tracking-wider text-white ${
                compact
                  ? 'text-base'
                  : compactOnMobile
                    ? 'text-sm sm:text-xl xl:text-3xl'
                    : 'text-xl sm:text-3xl'
              }`}
            >
              {block.value}
            </span>
            <span
              className={`mt-0.5 font-mono uppercase tracking-[0.04em] text-[#50E6FF] ${
                compactOnMobile ? 'text-[8px] sm:text-[9px] xl:text-[10px] xl:tracking-widest' : 'text-[10px] tracking-widest'
              }`}
            >
              {block.label}
            </span>
          </div>
          {idx < timeBlocks.length - 1 && (
            <span
              className={`shrink-0 select-none font-mono font-bold text-slate-500 ${
                compactOnMobile ? 'text-sm sm:text-base xl:text-lg' : 'text-base sm:text-lg'
              }`}
            >
              :
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
