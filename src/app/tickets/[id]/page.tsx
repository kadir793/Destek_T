"use client";
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTicketStore } from '@/store/useTicketStore';
import { ArrowLeft, CheckCircle2, AlertCircle, Clock, User } from 'lucide-react';

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { tickets, updateStatus } = useTicketStore();
  const [mounted, setMounted] = useState(false);

  // Hydration hatasını önlemek için (Zustand Persist kullandığın için şart)
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

  // ID Karşılaştırması (String yaparak garantiliyoruz)
  const ticket = tickets.find((t) => String(t.id) === String(params.id));

  // EĞER TICKET BULUNAMAZSA BU GÖRÜNÜR
  if (!ticket) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] text-center shadow-2xl border border-slate-200 dark:border-slate-800 max-w-md w-full">
          <AlertCircle size={48} className="mx-auto text-orange-500 mb-4" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Talep Bulunamadı</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">Aradığınız ID ile eşleşen bir bilet bulunamadı. Store henüz yüklenmemiş olabilir.</p>
          <button 
            onClick={() => router.push('/')} 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            Panele Geri Dön
          </button>
        </div>
      </div>
    );
  }

  // EĞER TICKET BULUNURSA BU GÖRÜNÜR (CSS BURADA)
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => router.push('/')} 
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8 font-bold transition-colors"
        >
          <ArrowLeft size={20} /> LİSTEYE DÖN
        </button>

        <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl">
          <div className="p-8 md:p-12 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start gap-4 bg-slate-50/10 dark:bg-slate-800/20">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Talep ID: #{ticket.id}</span>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic mt-1 leading-tight">
                {ticket.title}
              </h1>
            </div>
            {ticket.status === 'open' && (
              <button 
                onClick={() => updateStatus(ticket.id, 'resolved')}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-green-500/20"
              >
                <CheckCircle2 size={18} /> Çözüldü İşaretle
              </button>
            )}
          </div>

          <div className="p-8 md:p-12 space-y-10">
            <div>
              <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Açıklama</h2>
              <p className="text-xl text-slate-700 dark:text-slate-300 italic leading-relaxed font-medium">
                "{ticket.description}"
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Oluşturan</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{ticket.requester}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Öncelik</p>
                <p className="text-sm font-bold text-orange-500 uppercase">{ticket.priority}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Kategori</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{ticket.category}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Durum</p>
                <p className="text-sm font-bold text-blue-600 uppercase">{ticket.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}