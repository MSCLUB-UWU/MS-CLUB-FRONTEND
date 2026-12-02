import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Users, Calendar, ArrowRight } from 'lucide-react';

interface AIHackathonCardProps {
  data: {
    id: string;
    name: string;
    theme?: string;
    timeline?: string;
    teamSize?: string | number;
    teamSizeMin?: number;
    teamSizeMax?: number;
    grandPrize?: string;
    totalPool?: string;
    url?: string;
  };
  onCloseWidget?: () => void;
}

export const AIHackathonCard: React.FC<AIHackathonCardProps> = ({ data, onCloseWidget }) => {
  const navigate = useNavigate();
  const hackathonUrl = data.url || `/hackathons/${data.id}`;

  const teamDisplay =
    data.teamSize ||
    (data.teamSizeMin && data.teamSizeMax
      ? `${data.teamSizeMin}–${data.teamSizeMax} Members`
      : 'Teams or Solo');

  const handleClick = () => {
    navigate(hackathonUrl);
    if (onCloseWidget && window.innerWidth < 640) {
      onCloseWidget();
    }
  };

  return (
    <div className="mt-2.5 p-3 rounded-xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white border border-indigo-500/30 shadow-md hover:border-indigo-400 transition-all">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-semibold tracking-wider uppercase text-cyan-400">
            Hackathon
          </span>
          <h4 className="font-semibold text-sm text-white line-clamp-1">{data.name}</h4>
        </div>
        {(data.grandPrize || data.totalPool) && (
          <div className="flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
            <Trophy className="w-3 h-3 text-amber-400" />
            <span>{data.grandPrize || data.totalPool}</span>
          </div>
        )}
      </div>

      {data.theme && (
        <p className="mt-1 text-xs text-slate-300 line-clamp-2 italic">
          "{data.theme}"
        </p>
      )}

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-300">
        {data.timeline && (
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-indigo-400" />
            <span>{data.timeline}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Users className="w-3 h-3 text-indigo-400" />
          <span>{teamDisplay}</span>
        </div>
      </div>

      <button
        onClick={handleClick}
        className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-all group"
      >
        <span>Explore Hackathon & Tracks</span>
        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
};
