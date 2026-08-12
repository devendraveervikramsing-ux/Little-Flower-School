import React from 'react';
import { Bell, ArrowRight, Sparkles } from 'lucide-react';
import { Notice } from '../types';

interface NoticeMarqueeProps {
  notices: Notice[];
  onSelectNotice: (notice: Notice) => void;
  onViewAllNotices: () => void;
}

export const NoticeMarquee: React.FC<NoticeMarqueeProps> = ({
  notices,
  onSelectNotice,
  onViewAllNotices
}) => {
  if (!notices.length) return null;

  return (
    <div className="bg-amber-500 text-slate-950 border-b border-amber-600/40 text-xs font-medium py-2 px-4 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 overflow-hidden">
        
        <div className="flex items-center gap-2 flex-shrink-0 bg-slate-950 text-amber-400 font-bold px-2.5 py-1 rounded text-[11px] uppercase tracking-wider">
          <Bell className="w-3.5 h-3.5 animate-pulse text-amber-400" />
          <span>Announcements</span>
        </div>

        <div className="flex-1 overflow-hidden relative h-5 flex items-center">
          <div className="inline-flex items-center gap-8 whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
            {notices.map((notice) => (
              <button
                key={notice.id}
                onClick={() => onSelectNotice(notice)}
                className="inline-flex items-center gap-2 hover:underline text-slate-950 font-semibold cursor-pointer group"
              >
                <span className="bg-amber-600/30 text-slate-950 text-[10px] px-1.5 py-0.5 rounded font-bold">
                  {notice.date}
                </span>
                <span>{notice.title}</span>
                <Sparkles className="w-3 h-3 text-amber-900 group-hover:scale-125 transition" />
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={onViewAllNotices}
          className="flex-shrink-0 text-[11px] font-bold text-slate-950 hover:text-slate-900 flex items-center gap-1 hover:underline bg-amber-400/80 px-2 py-0.5 rounded transition"
        >
          <span>View All</span>
          <ArrowRight className="w-3 h-3" />
        </button>

      </div>
    </div>
  );
};
