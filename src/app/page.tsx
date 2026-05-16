"use client";
import React, { useState, useEffect } from 'react';
import { CreateTicketForm } from '@/components/forms/CreateTicketForm';
import { TicketCard } from '@/components/tickets/TicketCard';
import { useTicketStore } from '@/store/useTicketStore';
import { Plus, X, Ticket as TicketIcon } from 'lucide-react';

export default function HomePage() {
  const { tickets } = useTicketStore();
  const [mounted, setMounted] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase italic">Destek <span className="text-blue-600">Paneli</span></h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all flex items-center gap-2">
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? 'Kapat' : 'Yeni Talep'}
          </button>
        </header>

        {showForm && (
          <div className="mb-12 p-8 bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900/30 rounded-[2rem] shadow-xl">
            <CreateTicketForm onSuccess={() => setShowForm(false)} />
          </div>
        )}

        {tickets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tickets.map((ticket) => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        ) : (
          <div className="text-center p-20 bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
             <TicketIcon size={48} className="mx-auto text-slate-300 mb-4" />
             <p className="text-slate-500 font-medium">Henüz bir talep oluşturulmamış.</p>
          </div>
        )}
      </div>
    </div>
  );
}