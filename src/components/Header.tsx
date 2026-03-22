import { useState } from 'react';
import { COMPANY_CONFIG } from '../config';

interface HeaderProps {
  onOpenModal: () => void;
}

export default function Header({ onOpenModal }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">О</span>
            </div>
            <div>
              <div className="font-bold text-gray-900 text-lg leading-tight">{COMPANY_CONFIG.name}</div>
              <div className="text-xs text-gray-500 hidden sm:block">Аренда и продажа опалубки</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollTo('catalog')} className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              Каталог
            </button>
            <button onClick={() => scrollTo('regions')} className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              Регионы
            </button>
            <button onClick={() => scrollTo('advantages')} className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              Преимущества
            </button>
            <button onClick={() => scrollTo('gallery')} className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              Галерея
            </button>
            <button onClick={() => scrollTo('reviews')} className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              Отзывы
            </button>
            <button onClick={() => scrollTo('faq')} className="text-gray-600 hover:text-orange-500 transition-colors font-medium">
              FAQ
            </button>
          </nav>

          {/* Phone & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <a href={`tel:${COMPANY_CONFIG.phoneClean}`} className="font-bold text-gray-900 hover:text-orange-500 transition-colors">
                {COMPANY_CONFIG.phone}
              </a>
              <div className="text-xs text-gray-500">{COMPANY_CONFIG.workHours}</div>
            </div>
            <button
              onClick={onOpenModal}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
            >
              Заявка
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col gap-3">
              <button onClick={() => scrollTo('catalog')} className="text-left text-gray-600 hover:text-orange-500 py-2">Каталог</button>
              <button onClick={() => scrollTo('regions')} className="text-left text-gray-600 hover:text-orange-500 py-2">Регионы</button>
              <button onClick={() => scrollTo('advantages')} className="text-left text-gray-600 hover:text-orange-500 py-2">Преимущества</button>
              <button onClick={() => scrollTo('gallery')} className="text-left text-gray-600 hover:text-orange-500 py-2">Галерея</button>
              <button onClick={() => scrollTo('reviews')} className="text-left text-gray-600 hover:text-orange-500 py-2">Отзывы</button>
              <button onClick={() => scrollTo('faq')} className="text-left text-gray-600 hover:text-orange-500 py-2">FAQ</button>
            </nav>
            <div className="mt-4 pt-4 border-t flex flex-col gap-3">
              <a href={`tel:${COMPANY_CONFIG.phoneClean}`} className="font-bold text-orange-500 text-lg">
                {COMPANY_CONFIG.phone}
              </a>
              <button
                onClick={() => { onOpenModal(); setIsMenuOpen(false); }}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-5 py-3 rounded-lg font-semibold w-full"
              >
                Оставить заявку
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
