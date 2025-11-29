
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  MessageSquare, 
  TrendingUp, 
  FileText, 
  Target, 
  Users, 
  Play, 
  Star,
  MessageCircle,
  Zap,
  BarChart,
  Brain
} from 'lucide-react';

import { Navbar } from './components/Navbar';
import { Logo } from './components/Logo';
import { ScrollReveal } from './components/ScrollReveal';
import { PricingPlan, Testimonial, ViewState } from './types';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { ChatSupport } from './components/ChatSupport';
import { Blog } from './components/Blog';
import { About } from './components/About';

// ==========================================
// LANDING PAGE COMPONENTS
// ==========================================

// --- HERO SECTION ---
const HeroSection: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-light/30 dark:bg-gray-900 transition-colors">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-brand-violet/5 to-transparent dark:from-brand-violet/10 -z-10" />
      <div className="absolute top-40 left-10 w-64 h-64 bg-brand-teal/5 dark:bg-brand-teal/10 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <ScrollReveal>
              <h1 className="font-display font-bold text-5xl lg:text-7xl leading-[1.1] mb-6 text-brand-gray dark:text-white transition-colors">
                Maîtrisez vos <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-midViolet to-brand-teal pb-2">
                  entretiens d'embauche
                </span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={0.1}>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed transition-colors">
                Entraînez-vous avec notre simulateur IA personnalisé qui reproduit fidèlement les conditions réelles d'entretien et vous offre un feedback détaillé pour maximiser vos chances de réussite.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onStart}
                  className="group bg-brand-violet hover:bg-brand-midViolet text-white px-8 py-4 rounded-xl font-medium transition-all shadow-lg shadow-brand-violet/25 flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  Commencer gratuitement
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group px-8 py-4 rounded-xl font-medium text-brand-violet dark:text-brand-teal border border-brand-violet/20 dark:border-brand-teal/20 hover:border-brand-violet dark:hover:border-brand-teal hover:bg-brand-violet/5 dark:hover:bg-brand-teal/5 transition-all flex items-center justify-center gap-2">
                  <Play size={20} className="fill-current" />
                  Voir une démo
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="mt-8 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 overflow-hidden">
                       <img src={`https://picsum.photos/32/32?random=${i+10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p>Déjà utilisé par +10,000 candidats</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Image / Chat UI */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
             <ScrollReveal delay={0.2} width="100%">
               <div className="relative z-10 w-full max-w-md mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-2xl shadow-brand-dark/10 dark:shadow-black/20 border border-gray-100 dark:border-gray-700 overflow-hidden animate-float transition-colors">
                 {/* Header of fake phone */}
                 <div className="bg-brand-dark p-4 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                     <span className="font-bold">IA</span>
                   </div>
                   <div>
                     <p className="text-white font-medium">Recruteur Senior</p>
                     <p className="text-brand-teal text-xs">En ligne</p>
                   </div>
                 </div>

                 {/* Body of fake phone */}
                 <div className="p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50 h-[350px] overflow-hidden transition-colors">
                   {/* Message 1 */}
                   <div className="flex gap-3">
                     <div className="w-8 h-8 rounded-full bg-brand-dark flex-shrink-0 flex items-center justify-center text-white text-xs">IA</div>
                     <div className="bg-white dark:bg-gray-700 p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] transition-colors">
                       <p className="text-sm text-gray-700 dark:text-gray-200">Bonjour! Je vois que vous postulez pour le poste de Product Manager. Pouvez-vous me parler d'une situation où vous avez dû gérer un conflit ?</p>
                     </div>
                   </div>

                   {/* Message 2 */}
                   <div className="flex gap-3 justify-end">
                     <div className="bg-brand-violet p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
                       <p className="text-sm text-white">Bien sûr. Dans mon poste précédent, deux développeurs étaient en désaccord sur l'architecture...</p>
                     </div>
                     <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                        <img src="https://picsum.photos/32/32?random=99" alt="Me" />
                     </div>
                   </div>

                   {/* Typing indicator */}
                   <div className="flex gap-3">
                     <div className="w-8 h-8 rounded-full bg-brand-dark flex-shrink-0 flex items-center justify-center text-white text-xs">IA</div>
                     <div className="bg-white dark:bg-gray-700 p-4 rounded-2xl rounded-tl-none shadow-sm w-16 flex items-center gap-1 transition-colors">
                       <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                       <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                       <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                     </div>
                   </div>
                 </div>

                 {/* Input Area */}
                 <div className="p-3 border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex gap-2 transition-colors">
                   <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full px-4 py-2 text-sm text-gray-400 dark:text-gray-300">Écrivez votre réponse...</div>
                   <div className="w-9 h-9 bg-brand-teal rounded-full flex items-center justify-center text-brand-dark">
                     <ArrowRight size={16} />
                   </div>
                 </div>
               </div>
               
               {/* Floating Badges */}
               <div className="absolute top-20 -right-4 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-[float_4s_ease-in-out_infinite] delay-100 z-20 border border-gray-100 dark:border-gray-700 transition-colors">
                 <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                   <CheckCircle size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Confiance</p>
                   <p className="text-brand-dark dark:text-white font-bold">+45%</p>
                 </div>
               </div>

               <div className="absolute bottom-20 -left-8 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-[float_5s_ease-in-out_infinite] delay-700 z-20 border border-gray-100 dark:border-gray-700 transition-colors">
                 <div className="w-10 h-10 rounded-full bg-brand-light dark:bg-gray-700 flex items-center justify-center text-brand-violet dark:text-brand-midViolet">
                   <MessageSquare size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Feedback</p>
                   <p className="text-brand-dark dark:text-white font-bold">Instantané</p>
                 </div>
               </div>
             </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- COMPANIES LOGO SCROLL ---
const CompaniesSection: React.FC = () => {
  const companies = [
    "Dassault Systèmes", "Capgemini", "Orange", "BNP Paribas", "Société Générale", 
    "Carrefour", "L'Oréal", "Airbus", "Google", "Microsoft", "Amazon"
  ];

  return (
    <section className="py-12 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-gray-500 dark:text-gray-400 font-medium uppercase tracking-widest text-sm">Préparez-vous pour les leaders du marché</p>
      </div>
      <div className="relative w-full overflow-hidden group">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-gray-800 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-gray-800 to-transparent z-10" />
        
        <div className="flex w-[200%] animate-scroll group-hover:[animation-play-state:paused]">
          {[...companies, ...companies].map((company, index) => (
            <div key={index} className="flex-1 min-w-[200px] flex items-center justify-center px-8 opacity-40 hover:opacity-80 transition-opacity grayscale hover:grayscale-0 dark:invert dark:opacity-50 dark:hover:opacity-90">
              <span className="font-display font-bold text-xl text-gray-800 dark:text-white">{company}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center mt-6 text-xs text-gray-400">
        Siment.ai n'est pas affilié à ces entreprises
      </div>
    </section>
  );
};

// --- HOW IT WORKS SECTION ---
const HowItWorksSection: React.FC = () => {
  const steps = [
    { num: 1, title: "Importez votre CV", icon: FileText, desc: "Notre IA analyse votre parcours pour personnaliser les questions." },
    { num: 2, title: "Sélectionnez le poste", icon: Target, desc: "Indiquez l'intitulé du poste et l'entreprise visée." },
    { num: 3, title: "Pratiquez l'entretien", icon: MessageCircle, desc: "Échangez vocalement ou par écrit avec le recruteur virtuel." },
    { num: 4, title: "Analysez vos résultats", icon: TrendingUp, desc: "Recevez un score détaillé et des conseils d'amélioration." },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-brand-light dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal width="100%">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-dark dark:text-white mb-4">Un processus simple en 4 étapes</h2>
            <p className="text-gray-600 dark:text-gray-400">De l'inscription à votre premier feedback, tout est conçu pour être fluide et efficace.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <ScrollReveal key={step.num} delay={idx * 0.1}>
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-full hover:shadow-lg transition-all hover:-translate-y-1 relative group">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-600 flex items-center justify-center font-bold text-brand-teal shadow-sm text-xl z-10">
                  {step.num}
                </div>
                <div className="mt-6 mb-6 flex justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-light to-white dark:from-gray-700 dark:to-gray-800 flex items-center justify-center text-brand-violet dark:text-brand-midViolet group-hover:scale-110 transition-transform duration-300">
                    <step.icon size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3 text-center">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center text-sm leading-relaxed">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-16 text-center">
           <ScrollReveal>
            <button className="bg-brand-violet hover:bg-brand-midViolet text-white px-10 py-4 rounded-full font-medium transition-colors shadow-lg shadow-brand-violet/20">
              Démarrer maintenant
            </button>
           </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

// --- DEMO SECTION ---
const DemoSection: React.FC = () => {
  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-white to-brand-light/50 dark:from-gray-800 dark:to-gray-900 overflow-hidden transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand-violet/10 dark:bg-brand-violet/20 text-brand-violet dark:text-brand-midViolet font-semibold text-sm mb-6">
                Démonstration Interactive
              </div>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-brand-dark dark:text-white mb-6">
                Expérimentez un véritable entretien virtuel
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
                Plus besoin d'attendre un vrai entretien pour s'entraîner. Notre IA s'adapte à vos réponses en temps réel, rebondit sur vos propos et détecte vos points faibles.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Adaptation dynamique aux réponses",
                  "Analyse du langage corporel (mode caméra)",
                  "Suggestions de reformulations instantanées"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 flex-shrink-0">
                      <CheckCircle size={14} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>

              <button className="bg-brand-violet text-white px-8 py-3 rounded-lg font-medium hover:bg-brand-midViolet transition-colors">
                Essayer avec votre CV
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700 max-w-md mx-auto lg:ml-auto transition-colors">
              {/* Fake Browser Top */}
              <div className="bg-gray-100 dark:bg-gray-700 p-3 flex gap-2 border-b dark:border-gray-600">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              
              {/* Video Call Interface */}
              <div className="relative bg-gray-900 aspect-[4/3] flex items-center justify-center overflow-hidden">
                {/* Avatar Recruiter */}
                <img 
                  src="https://picsum.photos/800/600?random=1" 
                  alt="AI Recruiter" 
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-white text-xs flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  REC 04:12
                </div>

                {/* Captions */}
                <div className="absolute bottom-20 left-4 right-4 text-center">
                  <div className="bg-black/60 backdrop-blur-sm text-white p-3 rounded-xl inline-block text-sm">
                    "Décrivez-moi votre plus grande réussite professionnelle."
                  </div>
                </div>

                {/* User Camera PIP */}
                <div className="absolute bottom-4 right-4 w-28 h-20 bg-gray-800 rounded-lg border-2 border-white/20 overflow-hidden shadow-lg">
                  <img src="https://picsum.photos/200/200?random=2" alt="User" className="w-full h-full object-cover" />
                </div>
                
                {/* Controls */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                   <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white hover:bg-brand-violet transition-colors cursor-pointer">
                     <Users size={18} />
                   </div>
                   <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition-colors cursor-pointer">
                     <ArrowRight size={18} className="rotate-180" /> {/* Simulating hangup icon */}
                   </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

// --- FEATURES SECTION ---
const FeaturesSection: React.FC = () => {
  const features = [
    { 
      title: "Questions personnalisées", 
      desc: "L'IA analyse votre CV et la fiche de poste pour générer des questions ultra-pertinentes.",
      icon: Brain 
    },
    { 
      title: "Feedback en temps réel", 
      desc: "Recevez des conseils instantanés sur la qualité de vos réponses, votre clarté et votre débit.",
      icon: Zap
    },
    { 
      title: "Analyse détaillée", 
      desc: "Obtenez un rapport complet après chaque simulation avec vos points forts et axes d'amélioration.",
      icon: BarChart
    }
  ];

  return (
    <section id="features" className="py-24 bg-white dark:bg-gray-800 transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-dark dark:text-white mb-4">Une préparation complète</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Tout ce dont vous avez besoin pour transformer le stress de l'entretien en confiance absolue.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="group p-8 rounded-2xl bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-light to-white dark:from-gray-600 dark:to-gray-700 mb-6 flex items-center justify-center text-brand-violet dark:text-brand-midViolet group-hover:scale-110 transition-transform">
                  <feature.icon size={28} />
                </div>
                <h3 className="font-display font-bold text-xl text-brand-dark dark:text-white mb-3 group-hover:text-brand-violet dark:group-hover:text-brand-midViolet transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- AVATAR USP SECTION ---
const AvatarSection: React.FC = () => {
  const [activeAvatar, setActiveAvatar] = useState(0);
  const avatars = [
    { id: 0, name: "Sarah", role: "RH Tech", img: "https://picsum.photos/150/150?random=10" },
    { id: 1, name: "David", role: "Directeur Financier", img: "https://picsum.photos/150/150?random=11" },
    { id: 2, name: "Elena", role: "Marketing Lead", img: "https://picsum.photos/150/150?random=12" },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-brand-dark to-brand-midViolet text-white">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal width="100%">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <div className="order-2 lg:order-1 flex flex-col items-center">
                <div className="flex gap-4 mb-8">
                  {avatars.map((avatar, idx) => (
                    <button 
                      key={avatar.id}
                      onClick={() => setActiveAvatar(idx)}
                      className={`relative rounded-full transition-all duration-300 ${activeAvatar === idx ? 'scale-110 ring-4 ring-brand-teal' : 'opacity-60 hover:opacity-100'}`}
                    >
                      <img src={avatar.img} alt={avatar.name} className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-white/20" />
                    </button>
                  ))}
                </div>
                
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 w-full max-w-md text-center">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-brand-teal mb-4 relative">
                    <img src={avatars[activeAvatar].img} alt="Active" className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{avatars[activeAvatar].name}</h3>
                  <p className="text-brand-teal text-sm font-medium uppercase tracking-wider mb-4">{avatars[activeAvatar].role}</p>
                  <div className="bg-white/5 rounded-xl p-3 text-sm text-gray-200">
                    "Je vais me concentrer sur vos compétences techniques et votre capacité à résoudre des problèmes complexes."
                  </div>
                </div>
             </div>

             <div className="order-1 lg:order-2">
               <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">
                 Pratiquez avec un recruteur virtuel personnalisé
               </h2>
               <p className="text-lg text-white/80 mb-8 leading-relaxed">
                 Choisissez parmi plusieurs profils de recruteurs pour vous préparer à différents styles d'entretien. Adaptez l'expérience selon le secteur, l'entreprise, et le niveau d'expérience recherché.
               </p>
               <button className="bg-white text-brand-violet px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                 Créer votre entretien personnalisé
               </button>
             </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

// --- PRICING SECTION ---
const PricingSection: React.FC<{ onSelect: () => void }> = ({ onSelect }) => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans: PricingPlan[] = [
    {
      title: "Découverte",
      price: isAnnual ? "29€" : "39€",
      credits: 8,
      minutes: 60,
      features: ["Simulation d'entretien", "Feedback de base", "Accès à 3 avatars", "Support email"],
      buttonVariant: 'primary'
    },
    {
      title: "Professionnel",
      price: isAnnual ? "49€" : "59€",
      credits: 20,
      minutes: 150,
      features: ["Tout du pack Découverte", "Analyses avancées", "Tous les avatars", "Analyse vocale & vidéo", "Export PDF"],
      isPopular: true,
      buttonVariant: 'primary'
    },
    {
      title: "Organisation",
      price: "Sur mesure",
      credits: 999,
      minutes: 999,
      features: ["Pour écoles & entreprises", "Dashboard administrateur", "Marque blanche", "API Access"],
      buttonVariant: 'outline'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-brand-light dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal width="100%">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-dark dark:text-white mb-4">Des forfaits adaptés à vos besoins</h2>
            <div className="flex items-center justify-center gap-2 text-brand-violet dark:text-brand-midViolet font-medium bg-brand-violet/10 dark:bg-brand-violet/20 px-4 py-2 rounded-full inline-block mx-auto mb-6">
              <Star size={16} />
              <span>1 crédit = 7,5 minutes d'entretien</span>
            </div>
            
            {/* Toggle */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <span className={`text-sm font-medium ${!isAnnual ? 'text-brand-dark dark:text-white' : 'text-gray-400'}`}>Mensuel</span>
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                className="w-14 h-7 bg-brand-violet rounded-full relative transition-colors duration-300"
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${isAnnual ? 'left-8' : 'left-1'}`} />
              </button>
              <span className={`text-sm font-medium ${isAnnual ? 'text-brand-dark dark:text-white' : 'text-gray-400'}`}>
                Annuel <span className="text-green-500 text-xs font-bold ml-1">-20%</span>
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <ScrollReveal key={plan.title} delay={idx * 0.1}>
              <div className={`h-full bg-white dark:bg-gray-800 rounded-2xl p-8 border flex flex-col relative transition-transform hover:-translate-y-2 hover:shadow-xl ${plan.isPopular ? 'border-brand-teal shadow-lg' : 'border-gray-100 dark:border-gray-700 shadow-sm'}`}>
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-teal text-brand-dark font-bold text-xs uppercase px-4 py-1 rounded-full">
                    Plus populaire
                  </div>
                )}
                <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2">{plan.title}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-brand-gray dark:text-white">{plan.price}</span>
                  {plan.price !== "Sur mesure" && <span className="text-gray-400 text-sm"> / mois</span>}
                </div>
                
                {plan.minutes < 900 && (
                  <div className="mb-6 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-brand-violet dark:text-brand-midViolet">{plan.credits} Crédits</span>
                      <span className="text-sm text-gray-500 dark:text-gray-300">~{plan.minutes} min</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-violet" style={{ width: `${(plan.credits / 20) * 100}%` }}></div>
                    </div>
                  </div>
                )}

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle size={16} className="text-brand-teal shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={onSelect}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    plan.buttonVariant === 'primary' 
                    ? 'bg-brand-violet text-white hover:bg-brand-midViolet shadow-lg shadow-brand-violet/20' 
                    : 'border-2 border-brand-violet dark:border-brand-midViolet text-brand-violet dark:text-brand-midViolet hover:bg-brand-violet/5'
                  }`}
                >
                  Choisir ce forfait
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- TESTIMONIALS SECTION ---
const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    { id: 1, name: "Thomas L.", role: "Chef de Projet", company: "Capgemini", quote: "Grâce à Siment.ai, j'ai pu anticiper 80% des questions techniques. J'ai eu le poste !", image: "https://picsum.photos/100/100?random=20" },
    { id: 2, name: "Marie D.", role: "UX Designer", company: "Freelance", quote: "Le feedback sur mon débit de parole m'a énormément aidée à paraître plus calme.", image: "https://picsum.photos/100/100?random=21" },
    { id: 3, name: "Karim B.", role: "Data Analyst", company: "Orange", quote: "L'interface est incroyable, on a vraiment l'impression de parler à quelqu'un.", image: "https://picsum.photos/100/100?random=22" },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-brand-light to-white dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-dark dark:text-white mb-4">Ce qu'en disent nos utilisateurs</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <ScrollReveal key={t.id} delay={idx * 0.1}>
              <div className="bg-white dark:bg-gray-700 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-600 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-brand-dark dark:text-white">{t.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-300">{t.role}</p>
                  </div>
                  <div className="ml-auto bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide">
                    Poste obtenu
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic flex-1">"{t.quote}"</p>
                <div className="flex text-yellow-400 mt-4 gap-1">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- STATS & FOOTER ---
const Footer: React.FC<{ onNavigate: (view: ViewState) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-brand-dark dark:bg-gray-950 text-white pt-20 pb-10 transition-colors">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Logo className="text-white mb-6 bg-white/10 p-2 rounded-xl inline-flex w-fit" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              La première plateforme d'entraînement aux entretiens propulsée par l'intelligence artificielle générative.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-violet transition-colors"></div>
              <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-violet transition-colors"></div>
              <div className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-violet transition-colors"></div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Produit</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-teal transition-colors">Fonctionnalités</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Tarifs</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Témoignages</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Entreprises</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Ressources</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><button onClick={() => onNavigate('ABOUT')} className="hover:text-brand-teal transition-colors">Qui sommes-nous</button></li>
              <li><button onClick={() => onNavigate('BLOG')} className="hover:text-brand-teal transition-colors">Blog Carrière</button></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Guide d'entretien</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Questions fréquentes</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Légal</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-teal transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">CGV</a></li>
              <li><a href="#" className="hover:text-brand-teal transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Siment.ai. Tous droits réservés.</p>
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>Made in France</span>
            <span className="w-4 h-3 bg-gradient-to-r from-blue-600 via-white to-red-600 border border-white/20 inline-block"></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CTASection: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <section className="py-20 bg-white dark:bg-gray-800 transition-colors">
      <div className="container mx-auto px-4 text-center">
        <ScrollReveal width="100%">
          <div className="max-w-4xl mx-auto bg-brand-light dark:bg-gray-700 rounded-3xl p-12 relative overflow-hidden transition-colors">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="font-display font-bold text-3xl md:text-5xl text-brand-dark dark:text-white mb-6 relative z-10">
              Prêt à décrocher votre prochain emploi ?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 relative z-10">
              Commencez gratuitement et voyez la différence dès le premier essai.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button 
                onClick={onStart}
                className="bg-gradient-to-r from-brand-dark to-brand-violet text-white px-8 py-4 rounded-xl font-medium shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
              >
                Essayer gratuitement
              </button>
              <button className="px-8 py-4 rounded-xl font-medium text-brand-violet dark:text-brand-midViolet border border-brand-violet dark:border-brand-midViolet hover:bg-brand-violet/5 dark:hover:bg-brand-violet/20 transition-colors">
                Voir les forfaits
              </button>
            </div>
            <p className="mt-4 text-xs text-gray-400 dark:text-gray-500 relative z-10">Aucune carte de crédit requise pour l'essai</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

const StatsBar: React.FC = () => {
  const stats = [
    { label: "Taux de satisfaction", value: "93%" },
    { label: "Confiance après usage", value: "+45%" },
    { label: "Recommandation", value: "9/10" },
    { label: "Entretiens simulés", value: "10k+" },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-brand-dark via-brand-indigo to-brand-midViolet text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
          {stats.map((stat, i) => (
             <ScrollReveal key={i} delay={i * 0.1} width="100%">
               <div>
                 <div className="font-display font-bold text-3xl md:text-5xl mb-2">{stat.value}</div>
                 <div className="text-white/70 text-sm uppercase tracking-wider">{stat.label}</div>
               </div>
             </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}


// --- MAIN APP COMPONENT ---
function App() {
  const [currentView, setCurrentView] = useState<ViewState>('LANDING');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Initialize dark mode and user session from local storage
  useEffect(() => {
    // Theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }

    // User Session
    const session = localStorage.getItem('siment_user_session');
    if (session) {
      try {
        const parsedUser = JSON.parse(session);
        setUser(parsedUser);
        // Optionally redirect to Dashboard if already logged in and on Landing
        // if (currentView === 'LANDING') setCurrentView('DASHBOARD'); 
      } catch (e) {
        console.error("Failed to restore user session", e);
      }
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleLogin = (userData: any) => {
    setUser(userData);
    setCurrentView('DASHBOARD');
  };

  const handleLogout = () => {
    localStorage.removeItem('siment_user_session');
    setUser(null);
    setCurrentView('LANDING');
  };

  // Simple router function
  const navigateTo = (view: ViewState) => {
    window.scrollTo(0, 0);
    setCurrentView(view);
  };

  return (
    <div className="font-sans antialiased text-brand-gray dark:text-white bg-white dark:bg-gray-900 selection:bg-brand-teal/30 transition-colors duration-300">
      
      {/* Show Navbar on LANDING, BLOG and ABOUT - Dashboard handles its own navbar */}
      {(currentView === 'LANDING' || currentView === 'BLOG' || currentView === 'ABOUT') && (
        <Navbar 
          onLoginClick={() => navigateTo('LOGIN')} 
          onTryClick={() => navigateTo('LOGIN')} 
          user={user} // Pass user state to Navbar
          onLogout={handleLogout}
          onNavigate={(section) => {
            if (section === 'BLOG') {
              navigateTo('BLOG');
            } else if (section === 'ABOUT') {
              navigateTo('ABOUT');
            } else if (section === 'profile' || section === 'settings') {
              navigateTo('DASHBOARD');
            } else {
              if (currentView !== 'LANDING') {
                 navigateTo('LANDING');
                 // Defer scrolling slightly to allow rendering
                 setTimeout(() => {
                   const el = document.querySelector(section);
                   if (el) el.scrollIntoView({ behavior: 'smooth' });
                 }, 100);
              }
            }
          }}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
        />
      )}

      <main>
        {currentView === 'LANDING' && (
          <>
            <HeroSection onStart={() => user ? navigateTo('DASHBOARD') : navigateTo('LOGIN')} />
            <CompaniesSection />
            <FeaturesSection />
            <HowItWorksSection />
            <DemoSection />
            <AvatarSection />
            <StatsBar />
            <PricingSection onSelect={() => navigateTo('LOGIN')} />
            <TestimonialsSection />
            <CTASection onStart={() => navigateTo('LOGIN')} />
          </>
        )}

        {currentView === 'BLOG' && (
          <Blog onNavigateHome={() => navigateTo('LANDING')} />
        )}

        {currentView === 'ABOUT' && (
          <About onNavigate={navigateTo} />
        )}

        {currentView === 'LOGIN' && (
          <Login 
            onLogin={handleLogin}
            onBack={() => navigateTo('LANDING')}
          />
        )}

        {currentView === 'DASHBOARD' && (
          <Dashboard 
            user={user}
            onLogout={handleLogout} 
            isDarkMode={isDarkMode}
            onToggleTheme={toggleTheme}
          />
        )}
      </main>

      {/* Show Footer on LANDING, BLOG and ABOUT */}
      {(currentView === 'LANDING' || currentView === 'BLOG' || currentView === 'ABOUT') && (
        <>
          <Footer onNavigate={navigateTo} />
          <ChatSupport /> {/* Integrated Chat Support */}
          {currentView === 'LANDING' && (
            <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 z-40 transform translate-y-full animate-[slideUp_1s_ease-out_2s_forwards]">
              <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center md:text-left">
                  Nous utilisons des cookies pour améliorer votre expérience. En continuant, vous acceptez notre politique de confidentialité.
                </p>
                <div className="flex gap-4">
                  <button className="text-sm text-gray-500 hover:text-brand-dark dark:hover:text-white">Refuser</button>
                  <button className="bg-brand-dark text-white px-4 py-2 rounded-lg text-sm hover:bg-brand-violet transition-colors">Accepter</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <style>{`
        @keyframes slideUp {
          to { transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes messageEnter {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes typingAnimation {
          0%, 60%, 100% { opacity: 0.4; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
}

export default App;
