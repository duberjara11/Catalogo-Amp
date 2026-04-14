'use client';

import { ProductType, generateWhatsAppLink } from '@/lib/types';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  product: ProductType;
  variant?: 'default' | 'large';
  className?: string;
}

const WhatsAppButton = ({ product, variant = 'default', className = '' }: WhatsAppButtonProps) => {
  const whatsappLink = generateWhatsAppLink(product);

  const handleClick = () => {
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  if (variant === 'large') {
    return (
      <button
        onClick={handleClick}
        className={`
          w-full py-4 px-6 
          bg-green-500 hover:bg-green-600 
          text-white font-bold text-lg 
          rounded-xl 
          flex items-center justify-center gap-3 
          transition-all duration-300 
          hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/25
          active:scale-[0.98]
          ${className}
        `}
      >
        <MessageCircle className="w-6 h-6" />
        <span>Comprar por WhatsApp</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`
        py-3 px-5 
        bg-green-500 hover:bg-green-600 
        text-white font-semibold text-sm 
        rounded-lg 
        flex items-center justify-center gap-2 
        transition-all duration-300 
        hover:scale-105
        active:scale-95
        ${className}
      `}
    >
      <MessageCircle className="w-5 h-5" />
      <span>WhatsApp</span>
    </button>
  );
};

export default WhatsAppButton;

// Floating WhatsApp Button for global use
export const FloatingWhatsAppButton = () => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573001234567';
  const generalMessage = encodeURIComponent(
    '¡Hola! 👋 Quiero más información sobre sus productos.'
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${generalMessage}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-6 right-6 z-50
        w-14 h-14 md:w-16 md:h-16
        bg-green-500 hover:bg-green-600
        rounded-full shadow-lg shadow-green-500/30
        flex items-center justify-center
        transition-all duration-300
        hover:scale-110
        animate-pulse hover:animate-none
      "
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
    </a>
  );
};
