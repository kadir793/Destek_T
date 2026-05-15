"use client";
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTicketStore } from '@/store/useTicketStore';
import { 
  ArrowLeft, 
  Clock, 
  User, 
  Tag, 
  AlertCircle, 
  CheckCircle2,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { tickets, updateStatus } = useTicketStore();

  // URL'deki ID'ye sahip olan bileşeni buluyoruz
  const ticket = tickets.find((t) => t.id === params.id);

  // Eğer talep bulunamazsa ana sayfaya yönlendir veya uyarı ver
  if (!ticket) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-slate-500 mb-4">Talep bulunamadı.</p>
        <button onClick={() => router.push('/')} className="text-blue-600 font-bold">Panelle Geri Dön</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Üst Navigasyon */}
        <button 
          onClick={() => router.back()}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all mb-8"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Listeye Geri Dön</span>
        </button>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] overflow-hidden shadow-sm">
          
          {/* Header Kısmı */}
          <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start bg-slate-50/50 dark:bg-slate-800/30">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-slate-400">#{ticket.id}</span>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                  ticket.status === 'open' ? "bg-blue-50 text-blue-600 border-blue-100" : "bg-green-50 text-green-600 border-green-100"
                )}>
                  {ticket.status === 'open' ? 'AÇIK' : 'ÇÖZÜLDÜ'}
                </span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                {ticket.title}
              </h1>
            </div>
            
            {/* Durum Değiştirme Butonu (Senior Touch) */}
            {ticket.status === 'open' && (
              <button 
                onClick={() => updateStatus(ticket.id, 'resolved')}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-green-100 dark:shadow-none"
              >
                <CheckCircle2 size={18} />
                Çözüldü Olarak İşaretle
              </button>
            )}
          </div>

          {/* İçerik Kısmı */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Sol Taraf: Detaylar */}
              <div className="md:col-span-2">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Açıklama</h2>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg italic">
                  "{ticket.description}"
                </p>

                <div className="mt-12">
                   <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Yazışmalar</h2>
                   <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-center">
                      <MessageSquare className="mx-auto text-slate-300 mb-2" />
                      <p className="text-slate-400 text-sm">Henüz bir mesaj bulunmuyor.</p>
                   </div>
                </div>
              </div>

              {/* Sağ Taraf: Sidebar Bilgileri */}
              <div className="space-y-6">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl space-y-4">
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <User size={18} className="text-blue-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Oluşturan</p>
                      <p className="text-sm font-semibold dark:text-white">{ticket.requester}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <Tag size={18} className="text-purple-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Kategori</p>
                      <p className="text-sm font-semibold dark:text-white">{ticket.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <AlertCircle size={18} className="text-orange-500" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Öncelik</p>
                      <p className="text-sm font-semibold dark:text-white uppercase">{ticket.priority}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <Clock size={18} className="text-slate-400" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Tarih</p>
                      <p className="text-sm font-semibold dark:text-white">
                        {new Date(ticket.createdAt).toLocaleDateString('tr-TR')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}