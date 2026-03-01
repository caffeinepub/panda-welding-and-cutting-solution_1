import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

interface WhatsAppButtonProps {
  whatsappNumber: string;
}

export default function WhatsAppButton({
  whatsappNumber,
}: WhatsAppButtonProps) {
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanNumber.startsWith("91") ? cleanNumber : `91${cleanNumber}`}`;

  if (!cleanNumber) return null;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-shadow duration-300"
    >
      <SiWhatsapp className="w-7 h-7 text-white" />

      {/* Ripple effect */}
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]"
        animate={{ scale: [1, 1.4, 1.4], opacity: [0.5, 0, 0] }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          duration: 2,
          ease: "easeOut",
        }}
      />
    </motion.a>
  );
}
