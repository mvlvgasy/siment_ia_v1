
import React, { useState, useEffect, useRef } from 'react';
import { 
  Linkedin, Link as LinkIcon, UploadCloud, 
  User, Settings, TrendingUp, MessageSquare, Video, 
  CheckCircle, ChevronRight, ArrowLeft, AlignLeft, File, Sparkles, Clock, X, AlertTriangle, Globe,
  Shield, Scale, Zap
} from 'lucide-react';

interface InterviewSetupProps {
  onCancel: () => void;
  onStart: (config: any) => void;
}

// --- UTILS FOR LOCAL STORAGE ---
const STORAGE_KEYS = {
  LINKEDIN: 'siment_history_linkedin',
  JOB_URL: 'siment_history_job_url',
  JOB_TEXT: 'siment_history_job_text',
  DRAFT: 'siment_setup_draft' // For auto-save current state
};

const getHistory = (key: string): string[] => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch { return []; }
};

const saveHistory = (key: string, value: string) => {
  if (!value || value.trim() === "") return;
  const current = getHistory(key);
  // Add new value to top, remove duplicates, keep max 5
  const updated = [value, ...current.filter(i => i !== value)].slice(0, 5);
  localStorage.setItem(key, JSON.stringify(updated));
};

export const InterviewSetup: React.FC<InterviewSetupProps> = ({ onCancel, onStart }) => {
  // Profile State
  const [profileType, setProfileType] = useState<'cv' | 'linkedin'>('cv');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [linkedinUrl, setLinkedinUrl] = useState("");
  
  // Job Offer State
  const [jobInputType, setJobInputType] = useState<'url' | 'file' | 'text'>('url');
  const [jobFile, setJobFile] = useState<File | null>(null);
  const [jobUrl, setJobUrl] = useState("");
  const [jobText, setJobText] = useState("");
  
  // Interview Config State
  const [selectedType, setSelectedType] = useState<'hr' | 'tech' | 'management' | null>(null);
  const [selectedMode, setSelectedMode] = useState<'written' | 'oral' | null>(null);
  const [selectedAvatar, setSelectedAvatar] = useState<number | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<'fr' | 'en' | 'es'>('fr');
  
  // NEW: Difficulty Mode
  const [selectedDifficulty, setSelectedDifficulty] = useState<'benevolent' | 'balanced' | 'strict'>('balanced');

  // History UI State
  const [showHistory, setShowHistory] = useState<string | null>(null); // 'linkedin', 'jobUrl', 'jobText'
  const historyRef = useRef<HTMLDivElement>(null);

  const avatars = [
    { id: 1, img: "https://picsum.photos/150/150?random=10" },
    { id: 2, img: "https://picsum.photos/150/150?random=11" },
    { id: 3, img: "https://picsum.photos/150/150?random=12" },
    { id: 4, img: "https://picsum.photos/150/150?random=13" },
  ];

  // --- 1. LOAD DRAFT ON MOUNT ---
  useEffect(() => {
    const draft = localStorage.getItem(STORAGE_KEYS.DRAFT);
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        if (parsed.profileType) setProfileType(parsed.profileType);
        if (parsed.linkedinUrl) setLinkedinUrl(parsed.linkedinUrl);
        if (parsed.jobInputType) setJobInputType(parsed.jobInputType);
        if (parsed.jobUrl) setJobUrl(parsed.jobUrl);
        if (parsed.jobText) setJobText(parsed.jobText);
        if (parsed.selectedType) setSelectedType(parsed.selectedType);
        if (parsed.selectedMode) setSelectedMode(parsed.selectedMode);
        if (parsed.selectedAvatar) setSelectedAvatar(parsed.selectedAvatar);
        if (parsed.selectedLanguage) setSelectedLanguage(parsed.selectedLanguage);
        if (parsed.selectedDifficulty) setSelectedDifficulty(parsed.selectedDifficulty);
        // Note: Files cannot be restored from localStorage securely/efficiently
      } catch (e) { console.error("Error loading draft", e); }
    }
  }, []);

  // --- 2. AUTO-SAVE DRAFT (Excluding Files) ---
  useEffect(() => {
    const draftData = {
      profileType, 
      linkedinUrl,
      jobInputType, 
      jobUrl, 
      jobText,
      selectedType, 
      selectedMode, 
      selectedAvatar,
      selectedLanguage,
      selectedDifficulty
      // We explicitly DO NOT save cvFile or jobFile to avoid JSON errors
    };
    localStorage.setItem(STORAGE_KEYS.DRAFT, JSON.stringify(draftData));
  }, [profileType, linkedinUrl, jobInputType, jobUrl, jobText, selectedType, selectedMode, selectedAvatar, selectedLanguage, selectedDifficulty]);

  // --- 3. HANDLE START & SAVE HISTORY ---
  const handleStart = () => {
    // Validation
    if (profileType === 'cv' && !cvFile) {
      alert("Veuillez importer votre CV.");
      return;
    }
    if (jobInputType === 'file' && !jobFile) {
      alert("Veuillez importer la fiche de poste.");
      return;
    }

    // Save inputs to history
    if (profileType === 'linkedin') saveHistory(STORAGE_KEYS.LINKEDIN, linkedinUrl);
    if (jobInputType === 'url') saveHistory(STORAGE_KEYS.JOB_URL, jobUrl);
    if (jobInputType === 'text') saveHistory(STORAGE_KEYS.JOB_TEXT, jobText);

    // Validate and pass config
    onStart({
      profileType,
      cvFile,
      linkedinUrl,
      jobInputType,
      jobFile,
      jobUrl: jobUrl.trim(),
      jobText,
      selectedType,
      selectedMode,
      selectedAvatar,
      selectedLanguage,
      selectedDifficulty
    });
  };

  // --- HELPER: HISTORY DROPDOWN ---
  const HistoryDropdown = ({ type, onSelect }: { type: string, onSelect: (val: string) => void }) => {
    const key = type === 'linkedin' ? STORAGE_KEYS.LINKEDIN : type === 'jobUrl' ? STORAGE_KEYS.JOB_URL : STORAGE_KEYS.JOB_TEXT;
    const items = getHistory(key);

    if (items.length === 0) return null;

    return (
      <div ref={historyRef} className="absolute top-full left-0 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-xl z-50 mt-1 overflow-hidden animate-fadeIn">
        <div className="bg-gray-50 dark:bg-gray-700/50 px-3 py-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase flex justify-between items-center">
          <span>Récemment utilisés</span>
          <button onClick={() => setShowHistory(null)}><X size={12} /></button>
        </div>
        <ul>
          {items.map((item, idx) => (
            <li key={idx}>
              <button 
                onClick={() => { onSelect(item); setShowHistory(null); }}
                className="w-full text-left px-4 py-3 text-sm hover:bg-brand-light dark:hover:bg-gray-700 text-brand-dark dark:text-gray-200 truncate border-b border-gray-50 dark:border-gray-700/50 last:border-0 flex items-center gap-2"
              >
                <Clock size={14} className="text-gray-400 shrink-0" />
                <span className="truncate">{item}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // Close history when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (historyRef.current && !historyRef.current.contains(event.target as Node)) {
        setShowHistory(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="animate-fadeIn max-w-4xl mx-auto pb-20">
      {/* Back button */}
      <button 
        onClick={onCancel}
        className="flex items-center gap-2 text-gray-500 hover:text-brand-dark dark:text-gray-400 dark:hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Retour au tableau de bord
      </button>

      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="font-display font-bold text-3xl md:text-4xl text-brand-dark dark:text-white mb-3">
          Préparez votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark via-brand-violet to-brand-teal">entretien</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Configurez votre simulation en quelques étapes simples pour un entraînement personnalisé.
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        
        {/* 1. Profil Section */}
        <div className="p-8 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-display font-medium text-xl text-brand-dark dark:text-white mb-6 flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-light dark:bg-gray-700 text-sm font-bold text-brand-violet">1</span>
            Votre profil professionnel
          </h2>

          <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
            <button 
              onClick={() => setProfileType('cv')}
              className={`flex-1 pb-3 font-medium text-sm transition-colors relative ${
                profileType === 'cv' 
                  ? 'text-brand-violet dark:text-brand-midViolet' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              Télécharger votre CV
              {profileType === 'cv' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-violet dark:bg-brand-midViolet rounded-t-full"></div>}
            </button>
            <button 
              onClick={() => setProfileType('linkedin')}
              className={`flex-1 pb-3 font-medium text-sm transition-colors relative ${
                profileType === 'linkedin' 
                  ? 'text-brand-violet dark:text-brand-midViolet' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              Profil LinkedIn
              {profileType === 'linkedin' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-violet dark:bg-brand-midViolet rounded-t-full"></div>}
            </button>
          </div>

          {profileType === 'cv' ? (
            <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer group relative ${cvFile ? 'border-green-500 bg-green-50 dark:bg-green-900/10' : 'border-gray-200 dark:border-gray-600 hover:border-brand-violet dark:hover:border-brand-midViolet hover:bg-brand-violet/5 dark:hover:bg-brand-violet/10'}`}>
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={(e) => e.target.files && setCvFile(e.target.files[0])}
                accept=".pdf,.doc,.docx"
              />
              <div className="w-14 h-14 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                {cvFile ? <CheckCircle size={24} className="text-green-500" /> : <UploadCloud size={24} className="text-gray-400 dark:text-gray-300 group-hover:text-brand-violet transition-colors" />}
              </div>
              <p className="font-medium text-brand-dark dark:text-white mb-1">
                {cvFile ? cvFile.name : "Glisser-déposer votre CV ou parcourir"}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Formats acceptés: PDF, DOCX (max 5Mo)</p>
            </div>
          ) : (
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Linkedin size={20} className="text-gray-400" />
              </div>
              <input 
                type="text" 
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                onFocus={() => getHistory(STORAGE_KEYS.LINKEDIN).length > 0 && setShowHistory('linkedin')}
                className="w-full pl-10 pr-10 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all"
                placeholder="URL de votre profil LinkedIn"
              />
              {/* History Trigger Icon */}
              {getHistory(STORAGE_KEYS.LINKEDIN).length > 0 && (
                 <button 
                  onClick={() => setShowHistory(showHistory === 'linkedin' ? null : 'linkedin')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-brand-violet"
                  title="Historique"
                 >
                   <Clock size={16} />
                 </button>
              )}
              {showHistory === 'linkedin' && <HistoryDropdown type="linkedin" onSelect={setLinkedinUrl} />}
            </div>
          )}
        </div>

        {/* 2. Offre Section */}
        <div className="p-8 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-display font-medium text-xl text-brand-dark dark:text-white mb-6 flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-light dark:bg-gray-700 text-sm font-bold text-brand-violet">2</span>
            Offre d'emploi ciblée
          </h2>
          
          <div className="flex gap-2 mb-6 p-1 bg-gray-50 dark:bg-gray-700/50 rounded-lg w-fit">
            <button 
              onClick={() => setJobInputType('url')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                jobInputType === 'url' 
                  ? 'bg-white dark:bg-gray-600 shadow-sm text-brand-dark dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-brand-dark dark:hover:text-white'
              }`}
            >
              <LinkIcon size={16} /> URL
            </button>
            <button 
              onClick={() => setJobInputType('file')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                jobInputType === 'file' 
                  ? 'bg-white dark:bg-gray-600 shadow-sm text-brand-dark dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-brand-dark dark:hover:text-white'
              }`}
            >
              <File size={16} /> Fichier
            </button>
            <button 
              onClick={() => setJobInputType('text')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                jobInputType === 'text' 
                  ? 'bg-white dark:bg-gray-600 shadow-sm text-brand-dark dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-brand-dark dark:hover:text-white'
              }`}
            >
              <AlignLeft size={16} /> Texte
            </button>
          </div>

          {jobInputType === 'url' && (
            <div className="animate-fadeIn">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LinkIcon size={20} className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  value={jobUrl}
                  onChange={(e) => setJobUrl(e.target.value)}
                  onFocus={() => getHistory(STORAGE_KEYS.JOB_URL).length > 0 && setShowHistory('jobUrl')}
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all"
                  placeholder="Collez l'URL de l'offre (LinkedIn, Indeed, Welcome to the Jungle...)"
                />
                {/* History Trigger Icon */}
                {getHistory(STORAGE_KEYS.JOB_URL).length > 0 && (
                   <button 
                    onClick={() => setShowHistory(showHistory === 'jobUrl' ? null : 'jobUrl')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-brand-violet"
                    title="Historique"
                   >
                     <Clock size={16} />
                   </button>
                )}
                {showHistory === 'jobUrl' && <HistoryDropdown type="jobUrl" onSelect={setJobUrl} />}
              </div>
              <div className="flex items-center gap-2 mt-2 bg-blue-50 dark:bg-blue-900/20 w-fit px-3 py-1 rounded-full">
                 <Sparkles size={12} className="text-brand-violet" />
                 <p className="text-xs text-brand-violet dark:text-brand-midViolet font-medium">Analyse IA automatique de la page</p>
              </div>
            </div>
          )}

          {jobInputType === 'file' && (
            <div className={`animate-fadeIn border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer group relative ${jobFile ? 'border-green-500 bg-green-50 dark:bg-green-900/10' : 'border-gray-200 dark:border-gray-600 hover:border-brand-violet dark:hover:border-brand-midViolet hover:bg-brand-violet/5 dark:hover:bg-brand-violet/10'}`}>
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={(e) => e.target.files && setJobFile(e.target.files[0])}
                accept=".pdf,.doc,.docx,.txt"
              />
              <div className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                {jobFile ? <CheckCircle size={20} className="text-green-500" /> : <UploadCloud size={20} className="text-gray-400 dark:text-gray-300 group-hover:text-brand-violet transition-colors" />}
              </div>
              <p className="font-medium text-brand-dark dark:text-white mb-1">
                {jobFile ? jobFile.name : "Importer la fiche de poste (PDF, Doc)"}
              </p>
            </div>
          )}

          {jobInputType === 'text' && (
            <div className="animate-fadeIn relative group">
               <textarea 
                  value={jobText}
                  onChange={(e) => setJobText(e.target.value)}
                  onFocus={() => getHistory(STORAGE_KEYS.JOB_TEXT).length > 0 && setShowHistory('jobText')}
                  className="w-full p-4 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-brand-violet/20 focus:border-brand-violet outline-none transition-all min-h-[180px]"
                  placeholder="Copiez et collez ici la description complète du poste, les responsabilités et les pré-requis..."
               ></textarea>
               {/* History Trigger Icon */}
               {getHistory(STORAGE_KEYS.JOB_TEXT).length > 0 && (
                   <button 
                    onClick={() => setShowHistory(showHistory === 'jobText' ? null : 'jobText')}
                    className="absolute top-4 right-4 flex items-center text-gray-400 hover:text-brand-violet bg-white dark:bg-gray-800 p-1 rounded-md shadow-sm"
                    title="Historique"
                   >
                     <Clock size={16} />
                   </button>
               )}
               {showHistory === 'jobText' && <HistoryDropdown type="jobText" onSelect={setJobText} />}
            </div>
          )}
        </div>

        {/* 3. Type d'entretien & Niveau */}
        <div className="p-8 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-display font-medium text-xl text-brand-dark dark:text-white mb-6 flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-light dark:bg-gray-700 text-sm font-bold text-brand-violet">3</span>
            Configuration & Exigence
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* COLUMN 1: TYPE & LANGUE */}
            <div className="space-y-6">
              {/* LANGUAGE SELECTOR */}
              <div>
                <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Globe size={14} /> Langue
                </h3>
                <div className="flex gap-3">
                    {[
                      { code: 'fr', label: 'Français', flag: '🇫🇷' },
                      { code: 'en', label: 'English', flag: '🇬🇧' },
                      { code: 'es', label: 'Español', flag: '🇪🇸' }
                    ].map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLanguage(lang.code as any)}
                        className={`flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl border transition-all ${
                          selectedLanguage === lang.code 
                            ? 'border-brand-violet bg-brand-violet/5 dark:bg-brand-violet/20 ring-1 ring-brand-violet/50 text-brand-dark dark:text-white' 
                            : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                      </button>
                    ))}
                </div>
              </div>

              {/* JOB TYPE SELECTOR */}
              <div>
                <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Type de poste</h3>
                <div className="space-y-3">
                  {[
                    { id: 'hr', label: 'Entretien RH', icon: User, color: 'text-blue-500' },
                    { id: 'tech', label: 'Technique', icon: Settings, color: 'text-purple-500' },
                    { id: 'management', label: 'Direction', icon: TrendingUp, color: 'text-teal-500' },
                  ].map((type) => (
                    <div 
                      key={type.id}
                      onClick={() => setSelectedType(type.id as any)}
                      className={`relative cursor-pointer rounded-xl p-3 border flex items-center gap-3 transition-all ${
                        selectedType === type.id 
                          ? 'border-brand-violet bg-brand-violet/5 dark:bg-brand-violet/10 shadow-sm' 
                          : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-sm ${type.color}`}>
                        <type.icon size={16} />
                      </div>
                      <span className="font-bold text-sm text-brand-dark dark:text-white">{type.label}</span>
                      {selectedType === type.id && <CheckCircle size={16} className="ml-auto text-brand-violet" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMN 2: DIFFICULTY (NEW) */}
            <div>
               <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                 <Shield size={14} /> Niveau d'exigence (IA)
               </h3>
               <div className="space-y-3">
                  {[
                    { 
                      id: 'benevolent', 
                      label: 'Bienveillant', 
                      desc: 'Objectif, constructif, axé sur le potentiel.', 
                      icon: Shield, 
                      color: 'text-green-500', 
                      borderColor: 'hover:border-green-300' 
                    },
                    { 
                      id: 'balanced', 
                      label: 'Équilibré (Standard)', 
                      desc: 'Professionnel, factuel, méthode STAR.', 
                      icon: Scale, 
                      color: 'text-blue-500', 
                      borderColor: 'hover:border-blue-300' 
                    },
                    { 
                      id: 'strict', 
                      label: 'Strict (Hard Mode)', 
                      desc: 'Sceptique, challengeant, intransigeant.', 
                      icon: Zap, 
                      color: 'text-red-500', 
                      borderColor: 'hover:border-red-300' 
                    }
                  ].map((diff) => (
                    <div 
                      key={diff.id}
                      onClick={() => setSelectedDifficulty(diff.id as any)}
                      className={`relative cursor-pointer rounded-xl p-4 border transition-all ${
                        selectedDifficulty === diff.id 
                          ? `bg-brand-light dark:bg-gray-700 border-${diff.color.split('-')[1]}-500 ring-1 ring-${diff.color.split('-')[1]}-500` 
                          : `border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 ${diff.borderColor}`
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-1">
                         <diff.icon size={18} className={diff.color} />
                         <span className={`font-bold text-brand-dark dark:text-white ${selectedDifficulty === diff.id ? 'text-brand-dark dark:text-white' : ''}`}>
                            {diff.label}
                         </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 pl-8 leading-relaxed">
                        {diff.desc}
                      </p>
                      {selectedDifficulty === diff.id && (
                        <div className={`absolute top-4 right-4 w-3 h-3 rounded-full bg-${diff.color.split('-')[1]}-500 shadow-sm`}></div>
                      )}
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* 4. Mode & Avatar */}
        <div className="p-8">
          <h2 className="font-display font-medium text-xl text-brand-dark dark:text-white mb-6 flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-light dark:bg-gray-700 text-sm font-bold text-brand-violet">4</span>
            Interface d'entretien
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              { id: 'written', label: 'Écrit (Chatbot)', desc: 'Répondez par écrit à l\'IA', icon: MessageSquare },
              { id: 'oral', label: 'Oral (Visio Avatar)', desc: 'Interagissez oralement', icon: Video },
            ].map((mode) => (
              <div 
                key={mode.id}
                onClick={() => setSelectedMode(mode.id as any)}
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedMode === mode.id
                    ? 'border-brand-violet bg-brand-violet/5 dark:bg-brand-violet/10 ring-1 ring-brand-violet/50'
                    : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedMode === mode.id ? 'bg-brand-violet text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
                  <mode.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark dark:text-white">{mode.label}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{mode.desc}</p>
                </div>
                {selectedMode === mode.id && (
                  <CheckCircle size={20} className="ml-auto text-brand-violet dark:text-brand-midViolet" />
                )}
              </div>
            ))}
          </div>

          {/* Avatar Selection (Only if Oral) */}
          <div className={`transition-all duration-500 overflow-hidden ${selectedMode === 'oral' ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Choisissez votre recruteur</h3>
            <div className="grid grid-cols-4 gap-4">
              {avatars.map((av) => (
                <div 
                  key={av.id}
                  onClick={() => setSelectedAvatar(av.id)}
                  className={`relative rounded-xl overflow-hidden aspect-square cursor-pointer border-2 transition-all ${
                    selectedAvatar === av.id 
                      ? 'border-brand-violet scale-105 shadow-lg' 
                      : 'border-transparent opacity-70 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  <img src={av.img} alt={`Avatar ${av.id}`} className="w-full h-full object-cover" />
                  {selectedAvatar === av.id && (
                    <div className="absolute top-2 right-2 bg-brand-violet text-white rounded-full p-0.5">
                      <CheckCircle size={14} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
          <button 
            onClick={handleStart}
            disabled={!selectedType || !selectedMode}
            className={`w-full py-4 rounded-xl font-medium text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${
              !selectedType || !selectedMode
                ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-brand-dark to-brand-violet text-white hover:shadow-xl hover:-translate-y-0.5'
            }`}
          >
            Commencer l'entretien <ChevronRight size={20} />
          </button>
          
          {(cvFile || jobFile) && (
            <div className="flex justify-center items-center gap-2 mt-4 text-xs text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-4 py-2 rounded-lg w-fit mx-auto">
              <AlertTriangle size={14} />
              <span>Attention: Si vous rechargez la page, vous devrez réimporter vos fichiers (Sécurité).</span>
            </div>
          )}
          
          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
            Durée estimée: 15-30 minutes • Pas de décompte de crédits en mode démo
          </p>
        </div>

      </div>
    </div>
  );
};
