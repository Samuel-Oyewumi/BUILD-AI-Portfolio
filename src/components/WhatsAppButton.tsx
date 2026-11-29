import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/2349010658344?text=Hello%20BUILD%20AI%2C%20I%20would%20like%20to%20discuss%20a%20project";

  return (
    <motion.aside
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
      aria-label="WhatsApp quick contact"
      className="fixed bottom-6 right-6 z-50 flex items-center"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+234 901 065 8344)"
        className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-tech-card/95 backdrop-blur-md text-tech-text font-medium text-sm border border-tech-primary/50 hover:border-tech-accent/80 shadow-[0_10px_30px_-5px_rgba(124,111,240,0.35)] hover:shadow-[0_12px_32px_-5px_rgba(212,165,55,0.3)] transition-all duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-accent focus-visible:ring-offset-2 focus-visible:ring-offset-tech-bg whitespace-nowrap shrink-0"
      >
        <span className="w-8 h-8 rounded-full bg-tech-primary/20 border border-tech-primary/40 group-hover:bg-tech-primary/30 group-hover:border-tech-accent/60 flex items-center justify-center transition-colors duration-200">
          <MessageCircle className="w-4 h-4 text-tech-primary group-hover:text-tech-accent transition-colors duration-200" />
        </span>
        <span className="hidden sm:inline-block font-semibold tracking-wide text-tech-text group-hover:text-tech-accent transition-colors duration-200 pr-1">
          Chat on WhatsApp
        </span>
      </a>
    </motion.aside>
  );
}
