'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingBag, User, Instagram, Search } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/category/camisetas', label: 'Camisetas' },
    { href: '/category/buzos', label: 'Buzos' },
    { href: '/category/jeans', label: 'Jeans' },
    { href: '/category/joggers', label: 'Joggers' },
    { href: '/category/tenis', label: 'Tenis' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/95 backdrop-blur-md border-b border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <ShoppingBag className="w-8 h-8 text-white" />
            <span className="font-display text-xl md:text-2xl font-bold text-white tracking-wider uppercase">
              Street<span className="text-dark-400">Wear</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-dark-300 hover:text-white transition-colors duration-200 text-sm uppercase tracking-wide font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-dark-400 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-dark-400 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <Link
              href="/admin"
              className="p-2 text-dark-400 hover:text-white transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-dark-400 hover:text-white transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-dark-300 hover:text-white transition-colors duration-200 text-lg uppercase tracking-wide font-medium py-2"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center space-x-4 pt-4 border-t border-dark-800">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-dark-400 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-dark-400 hover:text-white transition-colors"
                >
                  <User className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

//comentsrios
//comentario de prueba 2
//comentario de prueba 3
//comentario de prueba 4
//comentario de prueba 5
//comentario de prueba 6  
//comentario de prueba 7

const prueba = 42;