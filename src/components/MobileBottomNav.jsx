import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

export default function MobileBottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-terracotta/20 bg-white/95 pb-safe pt-2 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-around px-2 pb-2">
        <button className="flex min-w-16 flex-col items-center justify-center p-2 text-forest transition-colors hover:text-terracotta">
          <Phone size={24} strokeWidth={1.5} />
          <span className="mt-1 text-[11px] font-medium">Call</span>
        </button>
        
        <button className="flex min-w-16flex-col items-center justify-center p-2 text-forest transition-colors hover:text-terracotta">
          <MessageCircle size={24} strokeWidth={1.5} />
          <span className="mt-1 text-[11px] font-medium">WhatsApp</span>
        </button>

        <button className="flex flex-col items-center justify-center rounded bg-forest px-4 py-2 text-sand shadow-sm transition-transform active:scale-95">
          <Calendar size={20} strokeWidth={1.5} className="mb-1" />
          <span className="text-[11px] font-medium">Book Audit</span>
        </button>
      </div>
    </div>
  );
}