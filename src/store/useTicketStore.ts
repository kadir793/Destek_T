import { create } from 'zustand';
import { Ticket, Status } from '@/types';

interface TicketState {
  tickets: Ticket[];
  addTicket: (ticket: Ticket) => void;
  updateStatus: (id: string, status: Status) => void;
}

export const useTicketStore = create<TicketState>((set) => ({
  tickets: [], // Başlangıçta boş
  addTicket: (ticket) => set((state) => ({ tickets: [ticket, ...state.tickets] })),
  updateStatus: (id, status) => set((state) => ({
    tickets: state.tickets.map((t) => t.id === id ? { ...t, status } : t)
  })),
}));