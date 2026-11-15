import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
  initialDays?: number;
  initialHours?: number;
  initialMins?: number;
  initialSecs?: number;
  compact?: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  initialDays = 12,
  initialHours = 14,
  initialMins = 37,
  initialSecs = 58,
  compact = false,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(
    initialDays * 86400 + initialHours * 3600 + initialMins * 60 + initialSecs
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 font-mono text-sm text-cyan-400 font-bold">
        <span>{String(days).padStart(2, '0')}d</span>:
        <span>{String(hours).padStart(2, '0')}h</span>:
        <span>{String(mins).padStart(2, '0')}m</span>:
        <span>{String(secs).padStart(2, '0')}s</span>
      </div>
    );
  }

  const units = [
    { label: 'DAYS', value: days },
    { label: 'HOURS', value: hours },
    { label: 'MINS', value: mins },
    { label: 'SECS', value: secs },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="bg-[#0B172B]/90 border border-cyan-500/30 rounded-xl p-2.5 sm:p-3 text-center shadow-inner flex flex-col items-center justify-center backdrop-blur-sm"
        >
          <span className="text-xl sm:text-2xl md:text-3xl font-extrabold text-cyan-400 font-mono tracking-tight leading-none">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
};
