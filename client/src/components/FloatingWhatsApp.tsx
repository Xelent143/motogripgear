import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

/**
 * FloatingWhatsApp - A premium, non-intrusive B2B conversion anchor.
 * Optimized for Sialkot Sample Masters' international B2B audience.
 */
export default function FloatingWhatsApp() {
    const [isOpen, setIsOpen] = useState(false);
    const [showDot, setShowDot] = useState(false);

    // Show a notification dot after 5 seconds to draw attention
    useEffect(() => {
        const timer = setTimeout(() => setShowDot(true), 5000);
        return () => clearTimeout(timer);
    }, []);

    const phoneNumber = "923022922242"; // Professional B2B line
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
        "Hello Sialkot Sample Masters team, I'm interested in custom apparel manufacturing. Can we discuss my requirements?"
    )}`;

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10, x: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10, x: 10 }}
                        className="pointer-events-auto bg-card border border-border shadow-2xl rounded-2xl w-[300px] overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-[#25D366] p-4 text-white">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                                        <MessageCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm leading-none">B2B Consultation</h4>
                                        <p className="text-[10px] opacity-90 mt-1 flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                            Online — Sialkot, PK
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 hover:bg-white/20 rounded-full transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-4 bg-card">
                            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                                Discuss MOQs, Tech Packs, and Bulk Export directly with our manufacturing specialists.
                            </p>

                            <div className="space-y-2.5 mb-4">
                                <div className="flex items-center gap-2 text-[11px] text-foreground font-medium">
                                    <Clock className="w-3.5 h-3.5 text-gold" />
                                    <span>Avg. response: <span className="text-gold">Under 15 mins</span></span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-foreground font-medium">
                                    <Phone className="w-3.5 h-3.5 text-gold" />
                                    <span>Direct Factory Support</span>
                                </div>
                            </div>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackWhatsAppClick("floating_widget")}
                                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-condensed font-bold tracking-widest uppercase text-xs py-3 rounded-lg transition-all shadow-lg shadow-[#25D366]/20"
                            >
                                Start WhatsApp FAQ
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Toggle Button */}
            <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                    setIsOpen(!isOpen);
                    setShowDot(false);
                }}
                className="pointer-events-auto relative w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 group"
            >
                <MessageCircle className={`w-7 h-7 transition-transform ${isOpen ? "rotate-90 opacity-0 scale-0" : "opacity-100 scale-100"}`} />
                <X className={`absolute w-7 h-7 transition-transform ${isOpen ? "rotate-0 opacity-100 scale-100" : "rotate-[-90deg] opacity-0 scale-0"}`} />

                {/* Notification Dot */}
                {showDot && !isOpen && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 border-2 border-white rounded-full flex items-center justify-center">
                        <span className="w-full h-full bg-red-500 rounded-full animate-ping opacity-75" />
                    </span>
                )}

                {/* Tooltip */}
                {!isOpen && (
                    <div className="absolute right-full mr-4 px-3 py-1.5 bg-card border border-border shadow-lg rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <p className="text-[10px] font-condensed font-bold uppercase tracking-widest text-[#25D366]">Chat with Sialkot Factory</p>
                    </div>
                )}
            </motion.button>
        </div>
    );
}
