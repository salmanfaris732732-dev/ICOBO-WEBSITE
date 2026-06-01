import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const WHATSAPP_NUMBER = "918136970738";
const DEFAULT_MESSAGE = "Hello Icobo Group, I am interested in your products and services. Please share more details.";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip / Mini Card */}
      {isOpen && (
        <div className="bg-[#1a1a2e] border border-border/30 shadow-2xl w-72 overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="bg-[#25D366] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Icobo Group</div>
                <div className="text-white/80 text-xs">Typically replies within minutes</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#0d1117]">
            <div className="bg-[#1a1a2e] border border-border/20 p-3 text-sm text-steel max-w-[85%]">
              <p className="text-white/90 font-medium mb-1">Hi there! 👋</p>
              <p className="text-steel text-xs leading-relaxed">
                Welcome to Icobo Group. How can we help you today? Click below to start a WhatsApp conversation with our sales team.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="px-4 pb-4 bg-[#0d1117]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-4 transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Start Conversation
            </a>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] rounded-full shadow-lg shadow-[#25D366]/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}

        {/* Pulse ring */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        )}
      </button>
    </div>
  );
}
