"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Ticket, 
  Settings, 
  Users, 
  LogOut,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: LayoutDashboard, label: 'Panel', href: '/' },
  { icon: Ticket, label: 'Taleplerim', href: '/tickets' },
  { icon: Users, label: 'Ekip', href: '/team' },
  { icon: Settings, label: 'Ayarlar', href: '/settings' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-50 transition-all">
      {/* Logo Alanı */}
      <div className="p-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <Sparkles size={20} />
        </div>
        <span className="font-black text-xl tracking-tighter uppercase italic hidden md:block dark:text-white">
          Stack<span className="text-blue-600">Soft</span>
        </span>
      </div>

      {/* Menü Linkleri */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-2xl font-bold transition-all group",
                isActive 
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" 
                  : "text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <item.icon size={22} className={cn("transition-transform group-hover:scale-110", isActive && "text-blue-600")} />
              <span className="hidden md:block text-sm uppercase tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Alt Çıkış Butonu */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/10 transition-all group">
          <LogOut size={22} />
          <span className="hidden md:block text-sm uppercase tracking-wide">Çıkış Yap</span>
        </button>
      </div>
    </aside>
  );
};