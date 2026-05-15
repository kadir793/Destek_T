export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'open' | 'in-progress' | 'resolved' | 'closed';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  category: string;
  requester: string;
  assignedTo?: string;
  createdAt: Date;
}
import { z } from 'zod';

export const ticketSchema = z.object({
  title: z.string().min(5, "Başlık en az 5 karakter olmalıdır"),
  description: z.string().min(20, "Lütfen sorunu daha detaylı açıklayın (en az 20 karakter)"),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  category: z.string().min(1, "Lütfen bir kategori seçin"),
});
"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ticketSchema, TicketFormValues } from '@/types';
import { useTicketStore } from '@/store/useTicketStore';
import { cn } from '@/lib/utils';
import { Send, AlertCircle } from 'lucide-react';

export const CreateTicketForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const addTicket = useTicketStore((state) => state.addTicket);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: { priority: 'medium' }
  });

  const onSubmit = async (data: TicketFormValues) => {
    // API simülasyonu
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    addTicket({
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'open',
      requester: 'Kadir İnce', // Örnek kullanıcı
      createdAt: new Date(),
    });

    reset();
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-2">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Talep Başlığı</label>
        <input
          {...register('title')}
          placeholder="Örn: Outlook Bağlantı Sorunu"
          className={cn(
            "w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all",
            errors.title && "border-red-500 focus:ring-red-500"
          )}
        />
        {errors.title && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/> {errors.title.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Öncelik</label>
          <select
            {...register('priority')}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="low">Düşük</option>
            <option value="medium">Orta</option>
            <option value="high">Yüksek</option>
            <option value="urgent">Acil</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Kategori</label>
          <select
            {...register('category')}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Seçiniz</option>
            <option value="Donanım">Donanım</option>
            <option value="Yazılım">Yazılım</option>
            <option value="Ağ/Network">Ağ/Network</option>
            <option value="Hesap İşlemleri">Hesap İşlemleri</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Açıklama</label>
        <textarea
          {...register('description')}
          rows={4}
          placeholder="Sorunu detaylıca açıklayın..."
          className={cn(
            "w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none",
            errors.description && "border-red-500 focus:ring-red-500"
          )}
        />
        {errors.description && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/> {errors.description.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-100"
      >
        {isSubmitting ? "Gönderiliyor..." : <><Send size={18} /> Talep Oluştur</>}
      </button>
    </form>
  );
};
export type TicketFormValues = z.infer<typeof ticketSchema>;