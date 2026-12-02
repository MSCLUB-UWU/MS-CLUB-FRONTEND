import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, ExternalLink } from 'lucide-react';

interface AIEventCardProps {
  data: {
    id?: string;
    slug?: string;
    title: string;
    category?: string;
    date?: string;
    venue?: string;
    status?: string;
    url?: string;
  };
  onCloseWidget?: () => void;
}

export const AIEventCard: React.FC<AIEventCardProps> = ({ data, onCloseWidget }) => {
  const navigate = useNavigate();
  const eventUrl = data.url || (data.slug ? `/events/${data.slug}` : '/events');

  const handleClick = () => {
    navigate(eventUrl);
    if (onCloseWidget && window.innerWidth < 640) {
      onCloseWidget();
    }
  };

  return (
    <div className="mt-2.5 p-3 rounded-xl bg-slate-900/90 text-white border border-sky-500/30 shadow-md hover:border-sky-400 transition-all">
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-semibold text-sm text-sky-100 line-clamp-1">{data.title}</h4>
        {data.status && (
          <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
            {data.status}
          </span>
        )}
      </div>

      <div className="mt-2 space-y-1 text-xs text-slate-300">
        {data.date && (
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">{data.date}</span>
          </div>
        )}
        {data.venue && (
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">{data.venue}</span>
          </div>
        )}
      </div>

      <button
        onClick={handleClick}
        className="mt-2.5 w-full py-1.5 px-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors group"
      >
        <span>View Event & Register</span>
        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
};
