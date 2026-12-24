import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsAppWidget() {
  const handleScrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.pushState(null, "", "#contact");
  };

  return (
    <aside
      aria-label="Contact and booking actions"
      className="fixed bottom-20 right-3 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 select-none"
    >
      {/* Authentic WhatsApp Icon Circle Button */}
      <a
        href="https://wa.me/919176902918"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#E5F7EE] border-2 border-[#1EAA5D]/30 text-[#1EAA5D] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer group"
      >
        <WhatsAppIcon className="w-6 h-6 fill-[#1EAA5D] group-hover:scale-105 transition-transform" />
      </a>
    </aside>
  );
}
