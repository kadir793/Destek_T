"use client";
import { useState } from 'react';
import Link from 'next/link';
import { CreateTicketForm } from '../components/forms/CreateTicketForm';
import { TicketCard } from '../components/tickets/TicketCard';
import { TicketFilters } from '@/components/tickets/TicketFilters'; // Filtre bileşenini import et
import { useTicketStore } from '@/store/useTicketStore';
import { Plus, X, LayoutGrid } from 'lucide-react';

export default function Dashboard() {
  // 1. STORE'DAN VERİLERİ ÇEK
  const { tickets, filter } = useTicketStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 2. FİLTRELEME MANTIĞINI UYGULA (Süzgeçten Geçir)
  const filteredTickets = tickets.filter(t => {
    if (filter === 'all') return true; // Eğer 'Tümü' seçiliyse her şeyi göster
    return t.status === filter;        // Değilse, sadece seçili statüye uyanları göster
  });

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Alanı */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter italic">
              BT DESTEK SİSTEMİ
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
              Aktif talepleri yönetin ve teknik süreçleri takip edin.
            </p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-blue-200 dark:shadow-none"
          >
            <Plus size={22} strokeWidth={3} />
            YENİ TALEP OLUŞTUR
          </button>
        </header>

        {/* 3. FİLTRELEME BUTONLARI (5. Adım Entegrasyonu) */}
        <TicketFilters />

        {/* 4. TICKET LİSTESİ (5. Adım Entegrasyonu) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTickets.length > 0 ? (
            filteredTickets.map(ticket => (
              <Link href={`/tickets/${ticket.id}`} key={ticket.id} className="block transition-transform hover:-translate-y-1">
                <TicketCard ticket={ticket} />
              </Link>
            ))
          ) : (
            <div className="col-span-full py-24 text-center bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
              <LayoutGrid className="mx-auto text-slate-300 dark:text-slate-700 mb-4" size={56} />
              <p className="text-slate-400 dark:text-slate-500 font-medium">
                {filter === 'all' 
                  ? "Henüz hiç talep oluşturulmamış." 
                  : `"${filter.toUpperCase()}" durumunda talep bulunmuyor.`}
              </p>
            </div>
          )}
        </div>

        {/* Yeni Talep Modalı */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl relative animate-in fade-in zoom-in duration-300 overflow-hidden">
              <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Yeni Talep</h2>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                >
                  <X size={24} className="text-slate-400" />
                </button>
              </div>
              <div className="p-8">
                <CreateTicketForm onSuccess={() => setIsModalOpen(false)} />
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}