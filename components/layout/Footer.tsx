import Link from 'next/link';
import { Instagram, MessageCircle, MapPin, Mail, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG, WHATSAPP_NUMBER } from '@/lib/constants';

const CATEGORY_LINKS = ['Camisetas', 'Buzos', 'Jeans', 'Joggers', 'Tenis'] as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <ShoppingBag className="w-8 h-8 text-white" />
              <span className="font-display text-2xl font-bold text-white tracking-wider uppercase">
                {STORE_CONFIG.name.slice(0, 6)}
                <span className="text-dark-400">{STORE_CONFIG.name.slice(6)}</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed max-w-md">
              Tu destino de moda urbana. Prendas exclusivas con el mejor estilo streetwear 
              para quienes marcan tendencia en la ciudad.
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center text-dark-400 hover:text-green-400 hover:bg-dark-700 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-white uppercase tracking-wider text-sm mb-4">
              Categorías
            </h3>
            <ul className="space-y-2">
              {CATEGORY_LINKS.map((item) => (
                <li key={item}>
                  <Link
                    href={`/category/${item.toLowerCase()}`}
                    className="text-dark-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-white uppercase tracking-wider text-sm mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-dark-400 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{STORE_CONFIG.location}</span>
              </li>
              <li className="flex items-center space-x-3 text-dark-400 text-sm">
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                <span>WhatsApp disponible</span>
              </li>
              <li className="flex items-center space-x-3 text-dark-400 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{STORE_CONFIG.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-500 text-sm">
            © {currentYear} {STORE_CONFIG.name}. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-dark-500 hover:text-white text-sm transition-colors">
              Privacidad
            </Link>
            <Link href="/terms" className="text-dark-500 hover:text-white text-sm transition-colors">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
