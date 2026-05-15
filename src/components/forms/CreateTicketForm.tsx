import { Ticket } from '@/types';
import { cn } from '@/lib/utils';
import { Clock, AlertCircle, User } from 'lucide-react';

export const TicketCard = ({ ticket }: { ticket: Ticket }) => {
  const priorityStyles = {
    low: "bg-blue-50 text-blue-700 border-blue-100",
    medium: "bg-yellow-50 text-yellow-700 border-yellow-100",
    high: "bg-orange-50 text-orange-700 border-orange-100",
    urgent: "bg-red-50 text-red-700 border-red-100 animate-pulse",
  };

  return (
    <div className="bg-white border border-slate-200 p-5 rounded-2xl hover:shadow-xl transition-all group">
      <div className="flex justify-between items-start mb-4">
        <span className={cn("px-3 py-1 rounded-full text-xs font-bold border", priorityStyles[ticket.priority])}>
          {ticket.priority.toUpperCase()}
        </span>
        <span className="text-slate-400 text-xs font-mono">#{ticket.id.slice(0, 8)}</span>
      </div>
      
      <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600 transition-colors mb-2">
        {ticket.title}
      </h3>
      
      <p className="text-slate-500 text-sm line-clamp-2 mb-4 leading-relaxed">
        {ticket.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex items-center gap-2 text-slate-600">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
            <User size={14} />
          </div>
          <span className="text-xs font-medium">{ticket.requester}</span>
        </div>
        <div className="flex items-center gap-1 text-slate-400 text-xs">
          <Clock size={14} />
          <span>Yeni</span>
        </div>
      </div>
    </div>
  );
};