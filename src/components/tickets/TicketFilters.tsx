"use client";
import { useTicketStore } from '@/store/useTicketStore';
import { cn } from '@/lib/utils';

export const TicketFilters = () => {
  const { filter, setFilter, tickets } = useTicketStore();
  
  const stats = {
    all: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
  };

  const tabs = [
    { id: 'all', label: 'Tümü', count: stats.all },
    { id: 'open', label: 'Açık', count: stats.open },
    { id: 'resolved', label: 'Çözüldü', count: stats.resolved },
  ];

  return (
    <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit mb-8">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setFilter(tab.id as any)}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
            filter === tab.id 
              ? "bg-white dark:bg-slate-700 text-blue-600 shadow-sm" 
              : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          )}
        >
          {tab.label}
          <span className="bg-slate-200 dark:bg-slate-600 px-2 py-0.5 rounded-md text-[10px]">
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
};