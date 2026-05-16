"use client";
import React, { useMemo } from 'react'; // useMemo ekledik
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

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { tickets, updateStatus } = useTicketStore();

  /**
   * Performance Tip: Bileşen her render olduğunda find işleminin 
   * gereksiz yere çalışmaması için useMemo kullanabilirsin.
   */
  const ticket = useMemo(() => {
    return tickets.find((t) => String(t.id) === String(params.id));
  }, [tickets, params.id]);

  if (!ticket) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 px-6">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl text-center border border-slate-200 dark:border-slate-800 max-w-md w-full">
          <div className="bg-orange-50 dark:bg-orange-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={32} className="text-orange-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Talep Bulunamadı</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
            Aradığınız destek talebi silinmiş olabilir veya erişim yetkiniz bulunmuyor.
          </p>
          <button 
            onClick={() => router.push('/')} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 dark:shadow-none active:scale-95"
          >
            Panele Geri Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Üst Navigasyon */}
        <button 
          onClick={() => router.back()}
          className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all mb-8 bg-white dark:bg-slate-900 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-semibold text-sm text-blue-600">Geri Dön</span>
        </button>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
          
          {/* Header Kısmı */}
          <div className="p-6 md:p-10 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start gap-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[11px] font-mono font-bold text-slate-500">
                  ID: {ticket.id}
                </span>
                <span className={cn(
                  "px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm",
                  ticket.status === 'open' 
                    ? "bg-blue-500 text-white border-blue-400" 
                    : "bg-emerald-500 text-white border-emerald-400"
                )}>
                  {ticket.status === 'open' ? 'Açık Talep' : 'Çözüldü'}
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight leading-none">
                {ticket.title}
              </h1>
            </div>
            
            {ticket.status === 'open' && (
              <button 
                onClick={() => updateStatus(ticket.id, 'resolved')}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-emerald-100 dark:shadow-none active:scale-95"
              >
                <CheckCircle2 size={18} />
                Çözüldü Olarak İşaretle
              </button>
            )}
          </div>

          <div className="p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              
              {/* Sol Taraf: Detaylar */}
              <div className="lg:col-span-2 space-y-10">
                <section>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
                    <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Açıklama</h2>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/40 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-medium italic">
                      "{ticket.description}"
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest mb-4 px-1">Yazışmalar</h2>
                  <div className="bg-white dark:bg-slate-900 p-12 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
                      <MessageSquare className="text-slate-300 dark:text-slate-600" size={28} />
                    </div>
                    <p className="text-slate-400 dark:text-slate-500 text-sm font-bold">Bu talep hakkında henüz bir etkileşim yok.</p>
                  </div>
                </section>
              </div>

              {/* Sağ Taraf: Sidebar */}
              <aside className="space-y-6">
                <div className="bg-slate-900 dark:bg-slate-800 p-8 rounded-[2.5rem] text-white shadow-xl shadow-slate-200 dark:shadow-none">
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-slate-400">Talep Künyesi</h2>
                  <div className="space-y-6">
                    <InfoItem 
                      icon={<User size={18} />} 
                      label="Oluşturan" 
                      value={ticket.requester} 
                      theme="dark"
                    />
                    <InfoItem 
                      icon={<Tag size={18} />} 
                      label="Kategori" 
                      value={ticket.category} 
                      theme="dark"
                    />
                    <InfoItem 
                      icon={<AlertCircle size={18} />} 
                      label="Öncelik" 
                      value={ticket.priority}
                      isUppercase 
                      theme="dark"
                    />
                    <InfoItem 
                      icon={<Clock size={18} />} 
                      label="Oluşturulma" 
                      value={new Date(ticket.createdAt).toLocaleDateString('tr-TR')} 
                      theme="dark"
                    />
                  </div>
                </div>
              </aside>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ 
  icon, 
  label, 
  value, 
  isUppercase = false, 
  theme = "light" 
}: { 
  icon: React.ReactNode, 
  label: string, 
  value: string, 
  isUppercase?: boolean,
  theme?: "light" | "dark"
}) {
  return (
    <div className="flex items-center gap-4 group">
      <div className={cn(
        "p-3 rounded-xl transition-all group-hover:scale-110",
        theme === "dark" ? "bg-white/10 text-white" : "bg-blue-50 text-blue-600"
      )}>
        {icon}
      </div>
      <div>
        <p className={cn(
          "text-[10px] uppercase font-black tracking-widest mb-0.5",
          theme === "dark" ? "text-slate-400" : "text-slate-500"
        )}>{label}</p>
        <p className={cn(
          "text-sm font-bold",
          theme === "dark" ? "text-white" : "text-slate-900",
          isUppercase && "uppercase"
        )}>{value}</p>
      </div>
    </div>
  );
}