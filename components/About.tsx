
import React, { useEffect, useState } from 'react';
import { 
  Users, Target, Shield, Zap, Mail, MapPin, Linkedin, Twitter, 
  ArrowRight, CheckCircle, Award, Globe, Heart
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const About: React.FC<{ onNavigate: (view: any) => void }> = ({ onNavigate }) => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Simple counter hook logic
  const Counter = ({ target, duration = 2000 }: { target: number, duration?: number }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      let start = 0;
      const end = parseInt(String(target).substring(0, 3)); // Simplify for animation
      if (start === end) return;

      let totalMilSec = duration;
      let incrementTime = (totalMilSec / end) * 2;

      let timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }, [target, duration]);

    return <span>{target > 1000 ? count + 'k+' : count}{target === 95 || target === 35 ? '%' : ''}</span>;
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen font-sans transition-colors duration-300">
      
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 overflow-hidden">
         {/* Background Elements */}
         <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-light/50 to-transparent dark:from-brand-violet/5"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl"></div>

         <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
               <div className="lg:w-1/2">
                 <ScrollReveal>
                   <span className="inline-block py-1 px-3 rounded-full bg-brand-violet/10 text-brand-violet text-xs font-bold uppercase tracking-widest mb-6 border border-brand-violet/20">
                      Notre Mission
                   </span>
                   <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight text-brand-dark dark:text-white">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark via-brand-violet to-brand-teal">
                        Révolutionner
                      </span> la préparation aux entretiens
                   </h1>
                   <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                      Nous combinons technologie de pointe et expertise RH humaine pour permettre à chaque candidat de révéler son véritable potentiel, sans stress ni barrière.
                   </p>
                   <div className="flex flex-col sm:flex-row gap-4">
                      <button className="bg-gradient-to-r from-brand-dark to-brand-violet text-white px-8 py-4 rounded-xl font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                        Découvrir notre solution <ArrowRight size={20} />
                      </button>
                      <button className="px-8 py-4 rounded-xl font-medium text-brand-dark dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Voir les carrières
                      </button>
                   </div>
                 </ScrollReveal>
               </div>
               <div className="lg:w-1/2 relative">
                 <ScrollReveal delay={0.2}>
                   <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-700">
                      <img 
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                        alt="Team Siment.ai" 
                        className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent flex items-end p-8">
                         <div className="text-white">
                            <p className="font-bold text-lg">L'Humain au cœur de la Tech</p>
                            <p className="text-sm opacity-80">Paris, HQ Siment.ai</p>
                         </div>
                      </div>
                   </div>
                   {/* Floating Badge */}
                   <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-3 animate-float">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                         <Heart fill="currentColor" size={24} />
                      </div>
                      <div>
                         <p className="font-bold text-brand-dark dark:text-white text-lg">Passionnés</p>
                         <p className="text-xs text-gray-500 dark:text-gray-400">par votre réussite</p>
                      </div>
                   </div>
                 </ScrollReveal>
               </div>
            </div>
         </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-12 border-y border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { val: 10000, label: "Utilisateurs" },
                 { val: 95, label: "Satisfaction" },
                 { val: 35, label: "Performance accrue" },
                 { val: 500, label: "Entreprises" }
               ].map((stat, i) => (
                 <ScrollReveal key={i} delay={i * 0.1} width="100%">
                    <div className="text-center">
                       <div className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-dark to-brand-violet mb-2">
                          <Counter target={stat.val} />
                       </div>
                       <p className="text-gray-500 dark:text-gray-400 font-medium uppercase text-sm tracking-wider">{stat.label}</p>
                    </div>
                 </ScrollReveal>
               ))}
            </div>
         </div>
      </section>

      {/* STORY / TIMELINE SECTION */}
      <section className="py-20 bg-[#f5f6fa] dark:bg-gray-800/50">
        <div className="container mx-auto px-4">
           <ScrollReveal width="100%">
             <div className="text-center mb-16">
               <h2 className="text-3xl font-display font-bold text-brand-dark dark:text-white mb-4">Notre Histoire</h2>
               <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                 D'une simple idée née d'une frustration à une plateforme utilisée par des milliers de candidats.
               </p>
             </div>
           </ScrollReveal>

           <div className="max-w-4xl mx-auto">
              {[
                { year: "2023", title: "L'Étincelle", desc: "Julien (ex-DRH) et Sophie (Expert IA) font le même constat : les candidats échouent par manque de préparation, pas de compétence. Le projet Siment est lancé." },
                { year: "2024", title: "Le Prototype", desc: "Développement de notre moteur d'IA émotionnelle unique. Premiers tests avec 500 bêta-testeurs. Les résultats dépassent les espérances." },
                { year: "2025", title: "Lancement & Impact", desc: "Ouverture au grand public. Intégration des avatars vidéo réalistes. Siment.ai devient l'outil de référence pour les écoles et les chercheurs d'emploi." },
                { year: "Futur", title: "Vision", desc: "Devenir le coach de carrière personnel de chaque professionnel, tout au long de sa vie." }
              ].map((item, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1} width="100%">
                  <div className="flex gap-6 mb-12 relative group">
                     {/* Line */}
                     {idx !== 3 && <div className="absolute left-[19px] top-10 bottom-[-48px] w-0.5 bg-gradient-to-b from-brand-violet to-brand-teal opacity-30 group-hover:opacity-100 transition-opacity"></div>}
                     
                     {/* Dot */}
                     <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border-4 border-brand-violet flex-shrink-0 flex items-center justify-center z-10 shadow-md">
                        <div className="w-3 h-3 bg-brand-violet rounded-full"></div>
                     </div>
                     
                     {/* Content */}
                     <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex-1 hover:shadow-md transition-shadow">
                        <span className="text-brand-violet font-bold text-sm mb-1 block">{item.year}</span>
                        <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2">{item.title}</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{item.desc}</p>
                     </div>
                  </div>
                </ScrollReveal>
              ))}
           </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
           <ScrollReveal width="100%">
             <div className="text-center mb-16">
               <h2 className="text-3xl font-display font-bold text-brand-dark dark:text-white mb-4">L'équipe derrière Siment.ai</h2>
               <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                 Des passionnés de Tech, de Psychologie et de Ressources Humaines unis par une même mission.
               </p>
             </div>
           </ScrollReveal>

           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Julien Martin", role: "CEO & Co-fondateur", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80", bio: "Ex-DRH Tech, obsédé par l'égalité des chances." },
                { name: "Sophie Lambert", role: "CTO & AI Lead", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5cd?auto=format&fit=crop&w=400&q=80", bio: "PhD en NLP. Elle donne une âme aux algorithmes." },
                { name: "Thomas Dubois", role: "Head of Product", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80", bio: "Expert UX. Simplifie le complexe pour vous." },
                { name: "Camille Leroy", role: "Psychologue RH", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80", bio: "Garantit la bienveillance de nos feedbacks." },
              ].map((member, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                     <div className="h-64 overflow-hidden relative">
                        <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-4">
                           <a href="#" className="text-white hover:text-brand-teal transition-colors"><Linkedin size={20} /></a>
                           <a href="#" className="text-white hover:text-brand-teal transition-colors"><Twitter size={20} /></a>
                           <a href="#" className="text-white hover:text-brand-teal transition-colors"><Mail size={20} /></a>
                        </div>
                     </div>
                     <div className="p-6 text-center">
                        <h3 className="font-bold text-lg text-brand-dark dark:text-white">{member.name}</h3>
                        <p className="text-brand-violet text-sm font-medium mb-3">{member.role}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{member.bio}</p>
                     </div>
                  </div>
                </ScrollReveal>
              ))}
           </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="py-20 bg-gradient-to-br from-brand-dark to-brand-violet text-white">
         <div className="container mx-auto px-4">
            <ScrollReveal width="100%">
               <h2 className="text-3xl font-display font-bold text-center mb-16">Nos Valeurs Fondamentales</h2>
            </ScrollReveal>
            
            <div className="grid md:grid-cols-4 gap-8">
               {[
                 { icon: Zap, title: "Innovation", desc: "Nous repoussons les limites de l'IA pour créer des outils utiles." },
                 { icon: Users, title: "Accessibilité", desc: "La préparation de qualité ne doit pas être un luxe." },
                 { icon: Shield, title: "Confidentialité", desc: "Vos données et votre parcours vous appartiennent. Point final." },
                 { icon: Target, title: "Impact", desc: "Nous mesurons notre succès à vos résultats concrets." },
               ].map((val, i) => (
                 <ScrollReveal key={i} delay={i * 0.1}>
                   <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors text-center h-full">
                      <div className="w-14 h-14 bg-gradient-to-br from-brand-teal to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-6 text-brand-dark">
                         <val.icon size={28} strokeWidth={2.5} />
                      </div>
                      <h3 className="font-bold text-xl mb-3">{val.title}</h3>
                      <p className="text-white/80 text-sm leading-relaxed">{val.desc}</p>
                   </div>
                 </ScrollReveal>
               ))}
            </div>
         </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 bg-white dark:bg-gray-900">
         <div className="container mx-auto px-4 max-w-5xl">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-12">
               
               <div className="md:w-1/2">
                  <h2 className="text-3xl font-display font-bold text-brand-dark dark:text-white mb-6">Contactez-nous</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-8">
                    Une question sur nos offres ? Envie d'un partenariat ? Ou simplement pour dire bonjour. Notre équipe vous répond sous 24h.
                  </p>
                  
                  <div className="space-y-6">
                     <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-brand-violet/10 rounded-lg flex items-center justify-center text-brand-violet shrink-0">
                           <Mail size={20} />
                        </div>
                        <div>
                           <h4 className="font-bold text-brand-dark dark:text-white text-sm">Email</h4>
                           <a href="mailto:hello@siment.ai" className="text-gray-600 dark:text-gray-400 hover:text-brand-violet">hello@siment.ai</a>
                        </div>
                     </div>
                     <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-brand-violet/10 rounded-lg flex items-center justify-center text-brand-violet shrink-0">
                           <MapPin size={20} />
                        </div>
                        <div>
                           <h4 className="font-bold text-brand-dark dark:text-white text-sm">Bureaux</h4>
                           <p className="text-gray-600 dark:text-gray-400">Station F, 5 Parvis Alan Turing<br/>75013 Paris, France</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="md:w-1/2 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nom complet</label>
                        <input type="text" className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-brand-violet outline-none transition-all dark:text-white" placeholder="Jean Dupont" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                        <input type="email" className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-brand-violet outline-none transition-all dark:text-white" placeholder="jean@example.com" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Message</label>
                        <textarea rows={4} className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 focus:border-brand-violet outline-none transition-all dark:text-white" placeholder="Votre message..."></textarea>
                     </div>
                     <button className="w-full bg-brand-dark text-white py-3 rounded-lg font-bold hover:bg-brand-violet transition-colors">
                        Envoyer le message
                     </button>
                  </form>
               </div>
            </div>
         </div>
      </section>

      {/* JOIN US CTA */}
      <section className="py-20 text-center">
         <div className="container mx-auto px-4">
            <h2 className="text-3xl font-display font-bold text-brand-dark dark:text-white mb-6">Rejoignez l'aventure</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
               Nous recrutons des talents audacieux pour construire le futur du recrutement.
            </p>
            <button className="border-2 border-brand-violet text-brand-violet dark:text-brand-midViolet dark:border-brand-midViolet px-8 py-3 rounded-xl font-bold hover:bg-brand-violet hover:text-white transition-colors">
               Voir les offres d'emploi
            </button>
            <div className="mt-6 text-sm text-gray-500">
               Ou candidature spontanée à <a href="mailto:jobs@siment.ai" className="text-brand-dark dark:text-white font-bold underline">jobs@siment.ai</a>
            </div>
         </div>
      </section>

    </div>
  );
};
