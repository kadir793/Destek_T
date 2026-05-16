"use client";
import { Ticket } from '@/types';
import { cn } from '@/lib/utils';
import { Clock, User, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export const TicketCard = ({ ticket }: { ticket: Ticket }) => {
  const priorityStyles = {
    low: "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800",
    medium: "bg-yellow-50 text-yellow-700 border-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800",
    high: "bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800",
    urgent: "bg-red-50 text-red-700 border-red-100 animate-pulse dark:bg-red-900/20 dark:text-red-400 dark:border-red-800",
  };

  return (
    <Link href={`/ticket/${ticket.id}`}>
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] hover:shadow-2xl hover:shadow-blue-500/10 transition-all group relative overflow-hidden">
        
        {/* Dekoratif Arka Plan Efekti */}
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />

        <div className="flex justify-between items-start mb-5">
          <span className={cn(
            "px-3 py-1 rounded-lg text-[10px] font-black tracking-widest border uppercase", 
            priorityStyles[ticket.priority]
          )}>
            {ticket.priority}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 dark:text-slate-600 text-[10px] font-mono">
              #{String(ticket.id).slice(0, 8)}
            </span>
            <ArrowUpRight size={14} className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 line-clamp-1">
          {ticket.title}
        </h3>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-6 leading-relaxed font-medium">
          {ticket.description}
        </p>

        <div className="flex items-center justify-between pt-5 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
            <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <User size={14} />
            </div>
            <span className="text-xs font-bold truncate max-w-[100px]">{ticket.requester}</span>
          </div>
          
          <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 text-[11px] font-semibold">
            <Clock size={14} />
            <span>{new Date(ticket.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
