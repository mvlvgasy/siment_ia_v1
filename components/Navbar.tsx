
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, User, Settings, LogOut, ChevronDown, Moon, Sun, BookOpen, MessageSquare, FileText, Zap, Play, Layers } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  onLoginClick?: () => void;
  onTryClick?: () => void;
  user?: {
    name: string;
    initials: string;
  };
  onLogout?: () => void;
  onNavigate?: (section: string) => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onLoginClick, 
  onTryClick, 
  user, 
  onLogout, 
  onNavigate,
  isDarkMode,
  onToggleTheme
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Dropdowns state
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false); // New Product Dropdown
  
  const profileRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(event.target as Node)) {
        setIsResourcesOpen(false);
      }
      if (productRef.current && !productRef.current.contains(event.target as Node)) {
        setIsProductOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setIsResourcesOpen(false);
    setIsProductOpen(false);
    
    // Check if it's the Blog link or About link
    if (href === 'BLOG' || href === 'ABOUT') {
       if (onNavigate) onNavigate(href);
       return;
    }
    
    // Standard section navigation
    if (onNavigate) {
      onNavigate(href);
    }
    
    // Smooth scroll if element exists (and we are on the page)
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-sm py-3 border-gray-100 dark:border-gray-800' 
          : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm py-5 border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          <a 
            href="#" 
            onClick={(e) => { 
              e.preventDefault(); 
              if (onNavigate) onNavigate('#'); // Reset to top/landing
              window.scrollTo({top: 0, behavior: 'smooth'}); 
            }} 
            className="z-50 relative flex-shrink-0 mr-8"
          >
            <Logo />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-6 xl:gap-8">
            
            {/* 1. PRODUIT DROPDOWN (Replaces individual links) */}
            <div className="relative" ref={productRef}>
              <button 
                onClick={() => setIsProductOpen(!isProductOpen)}
                className={`flex items-center gap-1 font-sans font-medium text-[15px] transition-colors tracking-tight whitespace-nowrap hover:text-brand-violet dark:hover:text-brand-teal ${isProductOpen ? 'text-brand-violet dark:text-brand-teal' : 'text-gray-600 dark:text-gray-300'}`}
              >
                Produit
                <ChevronDown size={14} className={`transition-transform duration-200 ${isProductOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProductOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden py-2 animate-fadeIn origin-top">
                  <a 
                    href="#features"
                    onClick={(e) => handleNavClick(e, '#features')}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Zap size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">Fonctionnalités</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Ce que Siment peut faire</p>
                    </div>
                  </a>
                  
                  <a 
                    href="#how-it-works"
                    onClick={(e) => handleNavClick(e, '#how-it-works')}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Layers size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">Comment ça marche</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Processus en 4 étapes</p>
                    </div>
                  </a>

                  <a 
                    href="#demo"
                    onClick={(e) => handleNavClick(e, '#demo')}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Play size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">Démonstration</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Voir l'outil en action</p>
                    </div>
                  </a>
                </div>
              )}
            </div>

            {/* 2. TARIFS (Direct Link) */}
            <a
              href="#pricing"
              onClick={(e) => handleNavClick(e, '#pricing')}
              className="font-sans font-medium text-[15px] text-gray-600 dark:text-gray-300 hover:text-brand-violet dark:hover:text-brand-teal transition-colors tracking-tight whitespace-nowrap hover:scale-105 transform duration-200"
            >
              Tarifs
            </a>

            {/* 3. RESSOURCES DROPDOWN */}
            <div className="relative" ref={resourcesRef}>
              <button 
                onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                className={`flex items-center gap-1 font-sans font-medium text-[15px] transition-colors tracking-tight whitespace-nowrap hover:text-brand-violet dark:hover:text-brand-teal ${isResourcesOpen ? 'text-brand-violet dark:text-brand-teal' : 'text-gray-600 dark:text-gray-300'}`}
              >
                Ressources
                <ChevronDown size={14} className={`transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`} />
              </button>

              {isResourcesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden py-2 animate-fadeIn origin-top">
                  <a 
                    href="BLOG"
                    onClick={(e) => handleNavClick(e, 'BLOG')}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-brand-violet/10 text-brand-violet flex items-center justify-center group-hover:bg-brand-violet group-hover:text-white transition-colors">
                      <BookOpen size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">Blog Carrière</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Conseils et actualités</p>
                    </div>
                  </a>
                  
                  <a 
                    href="#testimonials"
                    onClick={(e) => handleNavClick(e, '#testimonials')}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                      <MessageSquare size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-dark dark:text-white">Témoignages</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Ce qu'ils en pensent</p>
                    </div>
                  </a>

                   <div className="px-4 py-3 opacity-50 cursor-not-allowed flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 text-gray-400 flex items-center justify-center">
                      <FileText size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-400">Guide d'entretien</p>
                      <p className="text-xs text-gray-400">Bientôt disponible</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. QUI SOMMES NOUS (Direct Link) */}
            <a
              href="ABOUT"
              onClick={(e) => handleNavClick(e, 'ABOUT')}
              className="font-sans font-medium text-[15px] text-gray-600 dark:text-gray-300 hover:text-brand-violet dark:hover:text-brand-teal transition-colors tracking-tight whitespace-nowrap hover:scale-105 transform duration-200"
            >
              Qui sommes-nous
            </a>

          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-6 flex-shrink-0 ml-8">
            {/* Theme Toggle */}
            {onToggleTheme && (
              <button 
                onClick={onToggleTheme}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {user ? (
              <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 focus:outline-none group"
                >
                  <div className="text-right hidden xl:block">
                    <p className="text-sm font-bold text-brand-dark dark:text-white leading-tight">{user.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-brand-violet transition-colors">Membre Pro</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-dark to-brand-violet flex items-center justify-center text-white font-bold shadow-lg ring-2 ring-white dark:ring-gray-800 group-hover:ring-brand-violet/20 transition-all">
                    {user.initials}
                  </div>
                </button>

                {/* Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-4 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden py-1 animate-fadeIn origin-top-right">
                    <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-700 lg:hidden">
                      <p className="text-sm font-bold text-brand-dark dark:text-white">{user.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Membre Pro</p>
                    </div>
                    <button onClick={() => { onNavigate && onNavigate('profile'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-brand-violet flex items-center gap-2">
                      <User size={16} /> Mon profil
                    </button>
                    <button onClick={() => { onNavigate && onNavigate('settings'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-brand-violet flex items-center gap-2">
                      <Settings size={16} /> Paramètres
                    </button>
                    <div className="my-1 border-t border-gray-50 dark:border-gray-700"></div>
                    <button onClick={onLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                      <LogOut size={16} /> Déconnexion
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button 
                  onClick={onLoginClick}
                  className="font-medium text-[15px] text-brand-dark dark:text-white hover:text-brand-violet transition-colors whitespace-nowrap"
                >
                  Connexion
                </button>
                <button 
                  onClick={onTryClick}
                  className="bg-brand-dark dark:bg-brand-violet hover:bg-brand-violet dark:hover:bg-brand-midViolet text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-brand-dark/10 hover:shadow-brand-violet/20 flex items-center gap-2 whitespace-nowrap text-[15px]"
                >
                  Essayer gratuitement
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            {onToggleTheme && (
              <button 
                onClick={onToggleTheme}
                className="p-2 rounded-full text-brand-dark dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
              </button>
            )}
            <button
              className="z-50 p-2 text-brand-dark dark:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={`fixed inset-0 bg-white dark:bg-gray-900 z-40 transition-transform duration-500 ease-in-out lg:hidden flex flex-col justify-center px-8 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col gap-6 overflow-y-auto max-h-screen py-8">
          
          <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Produit</p>
          <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="font-display font-bold text-2xl text-brand-dark dark:text-white hover:text-brand-violet">
             Fonctionnalités
          </a>
          <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="font-display font-bold text-2xl text-brand-dark dark:text-white hover:text-brand-violet">
             Comment ça marche
          </a>
           <a href="#demo" onClick={(e) => handleNavClick(e, '#demo')} className="font-display font-bold text-2xl text-brand-dark dark:text-white hover:text-brand-violet">
             Démonstration
          </a>

          <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />

          <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')} className="font-display font-bold text-3xl text-brand-dark dark:text-white hover:text-brand-violet">
             Tarifs
          </a>

          <a href="ABOUT" onClick={(e) => handleNavClick(e, 'ABOUT')} className="font-display font-bold text-3xl text-brand-dark dark:text-white hover:text-brand-violet">
            Qui sommes-nous
          </a>

          <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />
          
          <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Ressources</p>
          <a href="BLOG" onClick={(e) => handleNavClick(e, 'BLOG')} className="font-display font-bold text-2xl text-brand-violet dark:text-brand-teal flex items-center gap-2">
            Blog <BookOpen size={20} />
          </a>
           <a href="#testimonials" onClick={(e) => handleNavClick(e, '#testimonials')} className="font-display font-bold text-2xl text-brand-dark dark:text-white">
            Témoignages
          </a>

          <div className="h-px bg-gray-100 dark:bg-gray-800 my-4" />
          
          {user ? (
            <>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-violet flex items-center justify-center text-white font-bold">
                  {user.initials}
                </div>
                <div>
                  <p className="font-bold text-brand-dark dark:text-white text-lg">{user.name}</p>
                  <p className="text-gray-500 dark:text-gray-400">Membre Pro</p>
                </div>
              </div>
              <button onClick={() => { setIsOpen(false); onNavigate && onNavigate('profile'); }} className="text-left font-medium text-gray-600 dark:text-gray-300 text-xl">Mon profil</button>
              <button onClick={() => { setIsOpen(false); onLogout && onLogout(); }} className="text-left font-medium text-red-500 text-xl">Déconnexion</button>
            </>
          ) : (
            <>
              <button onClick={() => { setIsOpen(false); if(onLoginClick) onLoginClick(); }} className="font-medium text-brand-violet text-xl text-left">
                Connexion
              </button>
              <button 
                onClick={() => { setIsOpen(false); if(onTryClick) onTryClick(); }}
                className="bg-brand-dark text-white px-6 py-4 rounded-xl font-medium text-center shadow-lg text-lg"
              >
                Essayer gratuitement
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
