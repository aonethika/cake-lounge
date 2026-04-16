"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function StickyFooter({ hidden }: { hidden?: boolean }) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const callNumber = process.env.NEXT_PUBLIC_CALL_NUMBER;

  if (hidden) return null;

  return (
    <div
      className="fixed bottom-0 left-0 w-full z-50
                 backdrop-blur-xl bg-black/40
                 border-t border-white/10
                 shadow-[0_-10px_30px_rgba(0,0,0,0.4)]
                 animate-[fadeIn_0.4s_ease]"
    >
      <div className="flex">

        {/* CALL */}
        <a
          href={`tel:${callNumber}`}
          className="flex-1 flex items-center justify-center gap-2
                     py-3 text-white
                     hover:bg-white/10 active:scale-95
                     transition"
        >
          <Phone size={18} />
          <span className="text-sm font-medium">Call</span>
        </a>

        {/* WHATSAPP */}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2
                     py-3 text-green-300
                     hover:bg-white/10 active:scale-95
                     transition"
        >
          <MessageCircle size={18} />
          <span className="text-sm font-medium">WhatsApp</span>
        </a>

      </div>
    </div>
  );
}