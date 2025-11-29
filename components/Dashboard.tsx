
import React, { useState, useEffect } from 'react';
import { 
  User, CreditCard, MessageSquare, TrendingUp, BookOpen, Settings, 
  Plus, Bell, ChevronRight, Download, Calendar, 
  CheckCircle, Clock, Edit2, Trash2, MoreVertical, Briefcase, MapPin, Mail, AlertTriangle, Dumbbell, Zap, Camera, Hash,
  Target, Award, Flame, Check
} from 'lucide-react';
import { Navbar } from './Navbar';
import { InterviewSetup } from './InterviewSetup';
import { InterviewChat } from './InterviewChat';
import { InterviewReport } from './InterviewReport';
import { TrainingCenter } from './TrainingCenter';

interface DashboardProps {
  user: any;
  onLogout: () => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

type DashboardView = 'overview' | 'profile' | 'subscription' | 'interviews' | 'stats' | 'resources' | 'settings' | 'interview-setup' | 'interview-chat' | 'report' | 'training';

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, isDarkMode, onToggleTheme }) => {
  const [currentView, setCurrentView] = useState<DashboardView>('overview');
  const [interviewConfig, setInterviewConfig] = useState<any>(null);
  const [reportData, setReportData] = useState<any>(null);
  
  // HISTORY STATE
  const [pastInterviews, setPastInterviews] = useState<any[]>([]);
  
  // STREAK STATE
  const [streak, setStreak] = useState(0);
  const [lastTrainingDate, setLastTrainingDate] = useState<string | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState<boolean[]>(new Array(7).fill(false)); // Mon-Sun

  // --- LOAD DATA & CLEANUP ---
  useEffect(() => {
    // 1. History
    const savedHistory = localStorage.getItem('siment_history');
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        const now = new Date();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const validHistory = parsed
          .map((item: any) => ({ ...item, date: new Date(item.date) }))
          .filter((item: any) => item.date > sevenDaysAgo);
        setPastInterviews(validHistory);
      } catch (e) { console.error(e); }
    }

    // 2. Streak
    const savedStreak = localStorage.getItem('siment_streak');
    const savedLastDate = localStorage.getItem('siment_last_training');
    const savedWeekly = localStorage.getItem('siment_weekly_progress');

    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedLastDate) setLastTrainingDate(savedLastDate);
    if (savedWeekly) setWeeklyProgress(JSON.parse(savedWeekly));
    
    // Check Date Logic for Reset
    const today = new Date().toDateString();
    if (savedLastDate) {
       const last = new Date(savedLastDate);
       const diffTime = Math.abs(new Date().getTime() - last.getTime());
       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
       
       // If missed more than 1 day (yesterday), reset streak
       if (diffDays > 2) {
         setStreak(0);
       }
       
       // Reset weekly progress if Monday
       const currentDay = new Date().getDay(); // 0 is Sunday
       if (currentDay === 1 && new Date().toDateString() !== savedLastDate) {
          // It's a new week (Monday), reset visual progress but keep streak if valid
          // Logic simplified for demo
       }
    }

  }, []);

  // --- SAVE DATA ON CHANGE ---
  useEffect(() => {
    localStorage.setItem('siment_history', JSON.stringify(pastInterviews));
  }, [pastInterviews]);

  const handleStartInterview = (config: any) => {
    // Inject the current user's name into the config so the AI knows who it's talking to
    const configWithUser = {
      ...config,
      userName: user?.name || "Candidat"
    };
    setInterviewConfig(configWithUser);
    setCurrentView('interview-chat');
  };

  const handleEndInterview = (data: any) => {
    const newInterviewId = Date.now().toString();
    const newInterview = {
      ...data,
      id: newInterviewId,
      date: new Date(),
      analysis: null
    };
    
    setPastInterviews(prev => [newInterview, ...prev]);
    setReportData(newInterview);
    setCurrentView('report');
    
    // An interview counts as training!
    handleTrainingComplete();
  };

  const handleTrainingComplete = () => {
    const today = new Date().toDateString();
    
    // If already done today, do nothing
    if (lastTrainingDate === today) return;

    // Update Streak
    const newStreak = streak + 1;
    setStreak(newStreak);
    setLastTrainingDate(today);
    
    // Update Weekly Visuals
    const dayIndex = new Date().getDay(); // 0=Sun, 1=Mon...
    // Map to 0=Mon, 6=Sun
    const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1;
    
    const newWeekly = [...weeklyProgress];
    newWeekly[adjustedIndex] = true;
    setWeeklyProgress(newWeekly);

    // Save
    localStorage.setItem('siment_streak', newStreak.toString());
    localStorage.setItem('siment_last_training', today);
    localStorage.setItem('siment_weekly_progress', JSON.stringify(newWeekly));
  };

  const handleReportAnalysisSaved = (analysis: any) => {
    if (reportData) {
      const updatedReportData = { ...reportData, analysis };
      setReportData(updatedReportData);
      setPastInterviews(prev => prev.map(item => 
        item.id === reportData.id ? { ...item, analysis } : item
      ));
    }
  };

  const deleteInterview = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(confirm("Supprimer ce rapport ? Cette action est définitive.")) {
      setPastInterviews(prev => prev.filter(item => item.id !== id));
    }
  };

  const openReport = (interview: any) => {
    setReportData(interview);
    setCurrentView('report');
  };

  // --- CONTENT COMPONENTS ---
  
  const OverviewContent = () => (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-brand-dark dark:text-white">Tableau de bord</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Bon retour, {user?.name?.split(' ')[0] || 'Alex'} ! Prêt pour votre prochain succès ?</p>
        </div>
        <button 
          onClick={() => setCurrentView('interview-setup')}
          className="bg-gradient-to-r from-brand-dark to-brand-violet text-white px-6 py-3 rounded-lg font-medium shadow-lg shadow-brand-violet/20 flex items-center gap-2 hover:opacity-95 transition-opacity"
        >
          <Plus size={20} />
          Commencer un entretien
        </button>
      </div>

      {/* DAILY CHALLENGE BANNER */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group hover:shadow-xl transition-all">
         {/* Decorator */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/20 transition-colors"></div>
         <div className="absolute bottom-0 left-20 w-32 h-32 bg-yellow-500/20 rounded-full blur-2xl"></div>
         
         <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex items-center gap-5">
               <div className="relative">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-inner">
                      <Flame size={32} className="text-yellow-300 fill-current animate-pulse" />
                  </div>
                  {lastTrainingDate === new Date().toDateString() && (
                    <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1 border-2 border-orange-500">
                      <Check size={12} strokeWidth={4} />
                    </div>
                  )}
               </div>
               <div>
                  <div className="flex items-center gap-3 mb-1">
                     <span className="font-display font-bold text-xl">Défi du Jour</span>
                     <span className="bg-black/20 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-white/10">
                        <Flame size={12} fill="currentColor" /> Série: {streak} jours
                     </span>
                  </div>
                  <p className="text-orange-50 text-lg font-medium">"Racontez-moi une situation où vous avez échoué."</p>
                  
                  {/* Weekly Progress Dots */}
                  <div className="flex gap-1.5 mt-3">
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${weeklyProgress[idx] ? 'bg-yellow-300' : 'bg-black/20'}`}></div>
                        <span className="text-[8px] uppercase opacity-60">{day}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
            <button 
              onClick={() => setCurrentView('training')} 
              className="bg-white text-orange-600 px-8 py-3 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors shadow-sm whitespace-nowrap flex items-center gap-2 group-hover:scale-105 transform duration-200"
            >
               {lastTrainingDate === new Date().toDateString() ? "Continuer l'entraînement" : "Relever le défi (2 min)"} <ChevronRight size={16} />
            </button>
         </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-brand-teal/10 dark:bg-brand-teal/20 flex items-center justify-center text-brand-teal">
              <TrendingUp size={24} />
            </div>
            <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-2 py-1 rounded-full">Calcul en cours</span>
          </div>
          <div className="text-3xl font-display font-bold text-brand-dark dark:text-white mb-1">
            {pastInterviews.length > 0 
              ? Math.round(pastInterviews.reduce((acc, curr) => acc + (curr.analysis?.score || 0), 0) / pastInterviews.filter(i => i.analysis).length || 0) + "/100" 
              : "--/100"}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Score moyen global</p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-brand-violet/10 dark:bg-brand-violet/20 flex items-center justify-center text-brand-violet dark:text-brand-midViolet">
              <MessageSquare size={24} />
            </div>
            <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-bold px-2 py-1 rounded-full">Total</span>
          </div>
          <div className="text-3xl font-display font-bold text-brand-dark dark:text-white mb-1">{pastInterviews.length}</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Entretiens réalisés</p>
        </div>

        <div 
          onClick={() => setCurrentView('training')}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 group cursor-pointer hover:border-brand-violet/30 dark:hover:border-brand-violet/50 transition-colors"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-xl bg-brand-indigo/10 dark:bg-brand-indigo/20 flex items-center justify-center text-brand-indigo dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <Dumbbell size={24} />
            </div>
            <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-bold px-2 py-1 rounded-full">Zone Entraînement</span>
          </div>
          <div className="text-lg font-display font-bold text-brand-dark dark:text-white mb-1">Le Gymnase</div>
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
            Pitch, Quiz & STAR <ChevronRight size={14} />
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8 transition-colors">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display font-bold text-xl text-brand-dark dark:text-white">Entretiens récents</h3>
          <button onClick={() => setCurrentView('interviews')} className="text-brand-violet dark:text-brand-midViolet text-sm font-medium hover:underline">Voir tout</button>
        </div>
        <div className="space-y-4">
          {pastInterviews.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              Aucun entretien récent. Lancez votre première simulation !
            </div>
          ) : (
            pastInterviews.slice(0, 3).map((item, i) => (
              <div key={item.id || i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group cursor-pointer" onClick={() => openReport(item)}>
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.config.selectedType === 'hr' ? 'bg-blue-100 text-blue-600' : item.config.selectedType === 'tech' ? 'bg-purple-100 text-purple-600' : 'bg-teal-100 text-teal-600'}`}>
                    {item.config.selectedType === 'hr' ? <User size={18} /> : item.config.selectedType === 'tech' ? <Settings size={18} /> : <TrendingUp size={18} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark dark:text-white text-sm md:text-base capitalize">
                      {item.config.selectedType} Interview
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <span className="bg-white dark:bg-gray-800 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-600 uppercase">{item.config.selectedMode}</span>
                      <span>• {item.date.toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {item.analysis && (
                    <span className="hidden md:inline-block px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                      {item.analysis.score}/100
                    </span>
                  )}
                  <button 
                    onClick={(e) => { e.stopPropagation(); openReport(item); }}
                    className="text-brand-violet dark:text-brand-midViolet hover:bg-brand-violet/10 dark:hover:bg-brand-violet/20 p-2 rounded-lg transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const ProfileContent = () => (
    <div className="animate-fadeIn max-w-7xl mx-auto pb-20">
      {/* Banner */}
      <div className="h-48 w-full rounded-3xl bg-gradient-to-r from-brand-dark to-brand-violet relative mb-[-4rem] shadow-lg overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <button className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white px-4 py-2 rounded-lg text-xs font-medium backdrop-blur-sm transition-colors flex items-center gap-2">
             <Camera size={14} /> Changer la couverture
         </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 px-4 sm:px-8">
         
         {/* MAIN COLUMN (EDIT INFO) */}
         <div className="lg:w-2/3 pt-4">
            {/* Header Profile */}
            <div className="flex items-end gap-6 mb-8">
               <div className="relative group">
                  <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-900 bg-gray-200 overflow-hidden shadow-xl">
                     <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=9a4db8&color=fff&size=256`} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <button className="absolute bottom-2 right-2 bg-brand-violet text-white p-1.5 rounded-full border-2 border-white dark:border-gray-900 shadow-sm hover:scale-110 transition-transform">
                     <Edit2 size={12} />
                  </button>
               </div>
               <div className="pb-2">
                  <h1 className="text-3xl font-display font-bold text-brand-dark dark:text-white">{user?.name || 'Utilisateur'}</h1>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Candidat @ Siment.ai</p>
               </div>
            </div>

            <div className="space-y-8">
               {/* SECTION 1: INFO PERSONNELLES */}
               <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="font-bold text-lg text-brand-dark dark:text-white flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"><User size={18} /></div>
                        Informations Personnelles
                     </h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Nom Complet</label>
                        <input type="text" defaultValue={user?.name || ''} className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Email</label>
                        <input type="email" defaultValue={user?.email || ''} className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Téléphone</label>
                        <input type="tel" placeholder="+33 6 12 34 56 78" className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Localisation</label>
                        <input type="text" placeholder="Paris, France" className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all" />
                     </div>
                  </div>
               </div>

               {/* SECTION 2: INFO PRO */}
               <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="font-bold text-lg text-brand-dark dark:text-white flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"><Briefcase size={18} /></div>
                        Profil Professionnel
                     </h3>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Poste Actuel</label>
                        <input type="text" placeholder="Ex: Product Manager" className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Expérience</label>
                        <select className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all">
                           <option>Junior (0-2 ans)</option>
                           <option>Intermédiaire (2-5 ans)</option>
                           <option>Senior (5+ ans)</option>
                           <option>Expert</option>
                        </select>
                     </div>
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Compétences Clés (Tags)</label>
                     <div className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded-xl flex flex-wrap gap-2">
                        <button className="text-brand-violet text-sm font-medium px-2 hover:bg-brand-violet/10 rounded">+ Ajouter</button>
                     </div>
                  </div>
               </div>

               {/* SECTION 3: OBJECTIFS */}
               <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="font-bold text-lg text-brand-dark dark:text-white flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400"><Target size={18} /></div>
                        Objectifs de Carrière
                     </h3>
                  </div>
                  <div className="space-y-6">
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Poste Visé</label>
                        <input type="text" placeholder="Ex: Senior Product Manager" className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">Mon Pitch (Bio courte)</label>
                        <textarea 
                           rows={4} 
                           placeholder="Décrivez votre objectif..." 
                           className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 text-brand-dark dark:text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all resize-none"
                        />
                     </div>
                  </div>
               </div>

               {/* SAVE BUTTON */}
               <div className="flex justify-end pt-4">
                  <button className="bg-brand-violet hover:bg-brand-midViolet text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-violet/20 transform hover:-translate-y-0.5 transition-all">
                     Enregistrer les modifications
                  </button>
               </div>
            </div>
         </div>

         {/* RIGHT SIDEBAR (MARKETING/STATS) */}
         <div className="lg:w-1/3 space-y-6 pt-4 lg:pt-24">
            
            {/* ABO CARD */}
            <div className="bg-gradient-to-br from-brand-dark to-brand-indigo rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
               <div className="flex justify-between items-start mb-6 relative z-10">
                  <div>
                     <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mb-1">Abonnement</p>
                     <h3 className="text-2xl font-display font-bold">{user?.plan || 'Free'} Plan</h3>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                     <Award size={24} className="text-yellow-300" />
                  </div>
               </div>
               <div className="space-y-3 mb-6 relative z-10">
                  <div className="flex items-center gap-2 text-sm text-blue-100">
                     <CheckCircle size={16} className="text-green-400" /> Analyses illimitées
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-100">
                     <CheckCircle size={16} className="text-green-400" /> Avatars Vidéo HD
                  </div>
               </div>
               <button className="w-full bg-white text-brand-dark py-3 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors relative z-10">
                  Gérer mon abonnement
               </button>
            </div>

            {/* CREDITS CARD */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
               <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Crédits Restants</p>
               <div className="relative w-32 h-32 mx-auto mb-4 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-100 dark:border-gray-700"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-brand-violet border-t-transparent transform -rotate-45 w-full h-full"></div>
                  <div className="text-center">
                     <span className="block text-4xl font-bold text-brand-dark dark:text-white">{user?.credits || 0}</span>
                     <span className="text-xs text-gray-400">/ 5</span>
                  </div>
               </div>
               <button className="text-brand-violet font-bold text-sm hover:underline">Recharger mes crédits</button>
            </div>

            {/* STATS MINI */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
               <h4 className="font-bold text-brand-dark dark:text-white mb-4">Statistiques Rapides</h4>
               <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg"><TrendingUp size={16}/></div>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Score Moyen</span>
                     </div>
                     <span className="font-bold text-brand-dark dark:text-white">--/100</span>
                  </div>
               </div>
            </div>

            {/* PREFERENCES */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
               <h4 className="font-bold text-brand-dark dark:text-white mb-4">Préférences</h4>
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                     <span className="text-sm text-gray-600 dark:text-gray-300">Mode Sombre</span>
                     <button onClick={onToggleTheme} className={`w-12 h-6 rounded-full p-1 transition-colors ${isDarkMode ? 'bg-brand-violet' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
                     </button>
                  </div>
               </div>
            </div>

         </div>
      </div>
    </div>
  );

  const SubscriptionContent = () => (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
       {/* ... (Existing code kept same) ... */}
       <h1 className="font-display font-bold text-3xl text-brand-dark dark:text-white mb-2">Mon Abonnement</h1>
       <p className="text-gray-500 dark:text-gray-400 mb-8">Gérez votre plan et vos crédits.</p>
       {/* (Assuming content is same as before, abbreviated for brevity) */}
       <div className="bg-gradient-to-br from-brand-dark to-brand-indigo rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-3xl font-display font-bold mt-2">{user?.plan || 'Free'}</h2>
          <p className="text-blue-100 text-sm">Compte actif</p>
       </div>
    </div>
  );

  const InterviewsContent = () => (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
       <div className="flex justify-between items-center">
          <h1 className="font-display font-bold text-3xl text-brand-dark dark:text-white">Mes Entretiens</h1>
          <button onClick={() => setCurrentView('interview-setup')} className="bg-brand-violet text-white px-4 py-2 rounded-lg font-medium shadow-md hover:bg-brand-midViolet flex items-center gap-2">
             <Plus size={18} /> Nouveau
          </button>
       </div>

       {pastInterviews.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700">
             <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare size={40} className="text-gray-300 dark:text-gray-500" />
             </div>
             <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2">Aucun historique</h3>
             <p className="text-gray-500 dark:text-gray-400 mb-8">Vous n'avez pas encore réalisé d'entretien simulé.</p>
             <button onClick={() => setCurrentView('interview-setup')} className="bg-brand-dark text-white px-6 py-3 rounded-xl font-bold">
                Lancer ma première simulation
             </button>
          </div>
       ) : (
          <div className="grid gap-4">
             {pastInterviews.map((item) => (
               <div 
                 key={item.id} 
                 onClick={() => openReport(item)}
                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
               >
                 <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${
                       item.config.selectedType === 'hr' ? 'bg-blue-100 text-blue-600' : 
                       item.config.selectedType === 'tech' ? 'bg-purple-50 text-purple-600' : 'bg-teal-50 text-teal-600'
                    }`}>
                       {item.config.selectedType === 'hr' ? <User /> : item.config.selectedType === 'tech' ? <Settings /> : <TrendingUp />}
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-lg text-brand-dark dark:text-white capitalize">{item.config.selectedType} Interview</span>
                          <span className="px-2 py-0.5 rounded text-xs font-bold uppercase bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300">{item.config.selectedMode}</span>
                       </div>
                       <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-4">
                          <span className="flex items-center gap-1"><Calendar size={14}/> {item.date.toLocaleDateString()}</span>
                          <span className="flex items-center gap-1"><Clock size={14}/> {item.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                       </div>
                    </div>
                 </div>

                 <div className="flex items-center gap-6 justify-between md:justify-end border-t md:border-t-0 border-gray-100 pt-4 md:pt-0">
                    <div className="text-center">
                       <div className="text-xs text-gray-400 uppercase font-bold mb-1">Score</div>
                       {item.analysis ? (
                          <div className={`text-2xl font-display font-bold ${item.analysis.score >= 70 ? 'text-green-600' : 'text-orange-500'}`}>{item.analysis.score}</div>
                       ) : (
                          <div className="text-sm text-gray-400 italic">En attente</div>
                       )}
                    </div>
                    <div className="flex gap-2">
                       <button 
                         onClick={(e) => deleteInterview(item.id, e)} 
                         className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 flex items-center justify-center transition-colors"
                         title="Supprimer"
                       >
                          <Trash2 size={18} />
                       </button>
                       <button className="w-10 h-10 rounded-xl bg-brand-light dark:bg-gray-700 text-brand-violet dark:text-brand-midViolet hover:bg-brand-violet hover:text-white transition-colors flex items-center justify-center">
                          <ChevronRight size={20} />
                       </button>
                    </div>
                 </div>
               </div>
             ))}
          </div>
       )}
    </div>
  );

  // --- MENU ITEMS CONFIG ---
  const menuItems = [
    { id: 'overview', label: "Vue d'ensemble", icon: TrendingUp },
    { id: 'training', label: "Gymnase (Micro-learning)", icon: Dumbbell },
    { id: 'interviews', label: "Mes entretiens", icon: MessageSquare },
    { id: 'profile', label: "Mon profil", icon: User },
    { id: 'subscription', label: "Abonnement", icon: CreditCard },
    { id: 'resources', label: "Ressources", icon: BookOpen },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'overview': return <OverviewContent />;
      case 'training': return <TrainingCenter onBack={() => setCurrentView('overview')} onComplete={handleTrainingComplete} />;
      case 'profile': return <ProfileContent />;
      case 'subscription': return <SubscriptionContent />;
      case 'interviews': return <InterviewsContent />;
      case 'interview-setup': return <InterviewSetup onCancel={() => setCurrentView('overview')} onStart={handleStartInterview} />;
      case 'interview-chat': return <InterviewChat config={interviewConfig} onEnd={handleEndInterview} />;
      case 'report': return <InterviewReport data={reportData} onBack={() => setCurrentView('interviews')} onSave={handleReportAnalysisSaved} />;
      default: return <OverviewContent />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] dark:bg-gray-900 font-sans transition-colors duration-300">
      {/* TOP NAVBAR */}
      {currentView !== 'interview-chat' && (
        <Navbar user={user} onLogout={onLogout} onNavigate={(section) => setCurrentView(section as DashboardView)} isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
      )}

      <div className={`flex ${currentView !== 'interview-chat' ? 'pt-[88px]' : ''}`}>
        
        {/* SIDEBAR */}
        {currentView !== 'interview-chat' && (
          <aside className="w-72 bg-white dark:bg-gray-800 hidden lg:flex flex-col fixed left-0 bottom-0 top-[88px] border-r border-gray-100 dark:border-gray-700 z-30 transition-colors">
            <div className="px-6 py-8">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-4">Menu Principal</p>
               <nav className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id as DashboardView)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                      currentView === item.id 
                      ? 'bg-brand-violet/10 dark:bg-brand-violet/20 text-brand-violet dark:text-brand-midViolet' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-brand-dark dark:hover:text-white'
                    }`}
                  >
                    {currentView === item.id && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-violet rounded-r-full"></div>
                    )}
                    <item.icon size={20} className={currentView === item.id ? 'text-brand-violet dark:text-brand-midViolet' : 'text-gray-400 group-hover:text-brand-dark dark:group-hover:text-white'} />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-auto p-6 border-t border-gray-50 dark:border-gray-700">
               <div className="bg-gradient-to-br from-brand-dark to-brand-indigo rounded-2xl p-4 text-white shadow-lg">
                  <p className="font-bold text-sm mb-1">Besoin de plus ?</p>
                  <p className="text-xs text-white/70 mb-3">Passez au forfait supérieur pour des analyses illimitées.</p>
                  <button onClick={() => setCurrentView('subscription')} className="w-full bg-white text-brand-dark py-2 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors">
                    Voir les offres
                  </button>
               </div>
            </div>
          </aside>
        )}

        {/* MAIN CONTENT AREA */}
        <main className={`flex-1 ${currentView !== 'interview-chat' ? 'lg:ml-72 p-6 md:p-10 min-h-[calc(100vh-88px)] pb-24 lg:pb-10' : 'w-full'}`}>
           {renderContent()}
        </main>
      </div>

      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
