import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Ticket, Calendar, MapPin, ArrowRight, User, Hash } from 'lucide-react';

interface AIRegistrationCardProps {
  data: {
    ticketNumber: string;
    studentName: string;
    enrolmentId?: string;
    eventTitle: string;
    eventSlug?: string;
    date?: string;
    venue?: string;
    teamName?: string;
    hackathonName?: string;
  };
  onCloseWidget?: () => void;
}

export const AIRegistrationCard: React.FC<AIRegistrationCardProps> = ({
  data,
  onCloseWidget,
}) => {
  const navigate = useNavigate();

  const handleViewPass = () => {
    if (data.eventSlug) {
      navigate(`/events/${data.eventSlug}`);
    } else {
      navigate('/events');
    }
    if (onCloseWidget && window.innerWidth < 640) {
      onCloseWidget();
    }
  };

  return (
    <div className="mt-3 p-3.5 rounded-2xl bg-gradient-to-br from-emerald-950/90 via-slate-900 to-slate-900 text-white border-2 border-emerald-500/40 shadow-xl shadow-emerald-950/40 animate-fade-in">
      {/* Header status */}
      <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-2.5">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Registration Confirmed
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/30">
          <Ticket className="w-3 h-3 text-emerald-400" />
          <span>{data.ticketNumber}</span>
        </div>
      </div>

      {/* Event Title */}
      <div className="mt-2.5">
        <h4 className="font-bold text-sm text-white line-clamp-1">
          {data.eventTitle || data.hackathonName || 'MS Club UWU Event'}
        </h4>
        {data.teamName && (
          <p className="text-xs text-emerald-300 mt-0.5 font-medium">
            Squad: {data.teamName}
          </p>
        )}
      </div>

      {/* Student info */}
      <div className="mt-2.5 bg-slate-950/60 rounded-xl p-2 space-y-1 text-xs text-slate-300 border border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-slate-400">
            <User className="w-3 h-3 text-emerald-400" />
            <span>Attendee:</span>
          </div>
          <span className="font-semibold text-white truncate max-w-[170px]">{data.studentName}</span>
        </div>

        {data.enrolmentId && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-slate-400">
              <Hash className="w-3 h-3 text-emerald-400" />
              <span>Enrolment ID:</span>
            </div>
            <span className="font-mono text-emerald-300 font-semibold">{data.enrolmentId}</span>
          </div>
        )}

        {data.date && (
          <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
            <div className="flex items-center gap-1 text-slate-400">
              <Calendar className="w-3 h-3 text-emerald-400" />
              <span>Date:</span>
            </div>
            <span className="text-slate-200">{data.date}</span>
          </div>
        )}

        {data.venue && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-slate-400">
              <MapPin className="w-3 h-3 text-emerald-400" />
              <span>Venue:</span>
            </div>
            <span className="text-slate-200 truncate max-w-[170px]">{data.venue}</span>
          </div>
        )}
      </div>

      {/* CTA Button */}
      <button
        onClick={handleViewPass}
        className="mt-3 w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/40 transition-all group"
      >
        <span>View Event Details & Gate Pass</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
};
