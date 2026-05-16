import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // Verilerin kaybolmaması için
import { Ticket, Status } from '@/types';

interface TicketState {
  tickets: Ticket[];
  // Yeni eklenen biletin id ve tarih gibi alanlarını otomatik üretmek için Partial veya Omit kullanabiliriz
  addTicket: (ticket: Omit<Ticket, 'id' | 'createdAt'>) => void;
  updateStatus: (id: string, status: Status) => void;
  deleteTicket: (id: string) => void; // Ekstra: Silme özelliği
}

export const useTicketStore = create<TicketState>()(
  persist(
    (set) => ({
      tickets: [
        // Test amaçlı başlangıç verisi (isteğe bağlı)
        {
          id: '1',
          title: 'Sistem Giriş Hatası',
          description: 'Kullanıcılar panel üzerinden giriş yaparken 403 hatası alıyor.',
          requester: 'Sistem Yöneticisi',
          priority: 'urgent',
          status: 'open',
          category: 'Yazılım',
          createdAt: new Date().toISOString(),
        }
      ],

      addTicket: (ticketData) => set((state) => ({
        tickets: [
          {
            ...ticketData,
            id: Math.random().toString(36).substring(2, 9), // Basit ve benzersiz ID üretimi
            createdAt: new Date().toISOString(), // Gerçek zamanlı tarih
          },
          ...state.tickets
        ]
      })),

      updateStatus: (id, status) => set((state) => ({
        tickets: state.tickets.map((t) => 
          String(t.id) === String(id) ? { ...t, status } : t
        )
      })),

      deleteTicket: (id) => set((state) => ({
        tickets: state.tickets.filter((t) => String(t.id) !== String(id))
      })),
    }),
    {
      name: 'ticket-storage', // Tarayıcı kapansa bile veriler localStorage'da saklanır
    }
  )
);