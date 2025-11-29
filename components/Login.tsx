
import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { ArrowLeft, Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
  onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate Network Delay
    setTimeout(() => {
      if (activeTab === 'register') {
        if (!name || !email || !password) {
          setError("Tous les champs sont obligatoires.");
          setIsLoading(false);
          return;
        }
        
        // Create User Object
        const newUser = {
          name,
          email,
          initials: name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2),
          plan: 'Free',
          credits: 3
        };

        // Save to LocalStorage (Mock DB)
        localStorage.setItem('siment_user_session', JSON.stringify(newUser));
        onLogin(newUser);

      } else {
        // Login Logic
        if (!email || !password) {
           setError("Veuillez entrer votre email et mot de passe.");
           setIsLoading(false);
           return;
        }

        // Mock Login (Accepts any valid-looking email for demo purposes, or retrieves prev session)
        // In a real app, we would check against a DB here.
        const storedUser = localStorage.getItem('siment_user_session');
        let userToLogin;

        if (storedUser) {
           const parsed = JSON.parse(storedUser);
           if (parsed.email === email) {
             userToLogin = parsed;
           }
        }

        // If no stored user matches, create a mock session based on email
        if (!userToLogin) {
           const mockName = email.split('@')[0].replace('.', ' ');
           userToLogin = {
             name: mockName.charAt(0).toUpperCase() + mockName.slice(1),
             email: email,
             initials: mockName.substring(0, 2).toUpperCase(),
             plan: 'Free',
             credits: 3
           };
           localStorage.setItem('siment_user_session', JSON.stringify(userToLogin));
        }

        onLogin(userToLogin);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-white">
      {/* Left Column - Gradient & Info */}
      <div className="w-full md:w-1/2 relative overflow-hidden bg-gradient-to-b from-brand-dark to-brand-violet text-white">
        {/* CSS-based Particles/Stars Effect */}
        <div className="absolute inset-0 z-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-white animate-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                animationDuration: `${Math.random() * 10 + 5}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 p-8 md:p-12 flex flex-col h-full justify-between">
          <div className={`transition-all duration-700 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
             <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl inline-block mb-8">
               <Logo className="text-white" />
             </div>
          </div>

          <div className={`transition-all duration-700 delay-100 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              Maîtrisez vos<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-white to-brand-teal">
                entretiens
              </span> avec<br />
              Siment.ai
            </h2>
            <p className="text-lg text-blue-100 max-w-lg leading-relaxed">
              Préparez vos entretiens avec des simulations IA réalistes, recevez un feedback personnalisé et gagnez en confiance pour décrocher votre job idéal.
            </p>
          </div>

          <div className={`mt-12 transition-all duration-700 delay-200 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 max-w-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-brand-teal/20 flex items-center justify-center font-bold text-brand-teal border border-brand-teal/30">
                  EK
                </div>
                <div>
                  <h4 className="font-bold">Ethan Klein</h4>
                  <p className="text-sm text-blue-200">Software Engineer</p>
                </div>
              </div>
              <p className="italic text-blue-100 text-sm">
                "J'ai pu m'entraîner sur des questions comportementales et techniques. Siment.ai m'a permis de réussir mes entretiens les plus difficiles."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6 md:p-12 relative">
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 flex items-center gap-2 text-gray-500 hover:text-brand-dark transition-colors font-medium text-sm"
        >
          <ArrowLeft size={18} />
          Retour à l'accueil
        </button>

        <div className={`w-full max-w-md transition-all duration-700 delay-300 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white rounded-2xl shadow-xl shadow-brand-dark/5 border border-gray-100 p-8">
            
            {/* Tabs */}
            <div className="flex mb-8 border-b border-gray-100">
              <button 
                onClick={() => setActiveTab('login')}
                className={`pb-3 pr-6 font-display font-bold text-lg transition-colors relative ${
                  activeTab === 'login' ? 'text-brand-dark' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                Connexion
                {activeTab === 'login' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-violet rounded-full"></div>}
              </button>
              <button 
                onClick={() => setActiveTab('register')}
                className={`pb-3 px-6 font-display font-bold text-lg transition-colors relative ${
                  activeTab === 'register' ? 'text-brand-dark' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                Inscription
                {activeTab === 'register' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-violet rounded-full"></div>}
              </button>
            </div>

            {/* Forms */}
            <form onSubmit={handleAuth} className="space-y-5">
              
              {activeTab === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-violet focus:ring-4 focus:ring-brand-violet/10 outline-none transition-all"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Adresse email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-violet focus:ring-4 focus:ring-brand-violet/10 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mot de passe</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-violet focus:ring-4 focus:ring-brand-violet/10 outline-none transition-all"
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {activeTab === 'login' && (
                  <div className="text-right mt-2">
                    <a href="#" className="text-sm text-brand-violet font-medium hover:underline">Mot de passe oublié ?</a>
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm flex items-center gap-2">
                  <AlertCircle size={16} /> {error}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-brand-dark to-brand-violet hover:from-brand-indigo hover:to-brand-midViolet text-white font-medium py-3.5 rounded-xl shadow-lg shadow-brand-violet/25 transform transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : (activeTab === 'login' ? 'Se connecter' : "S'inscrire")}
              </button>
            </form>

            {/* Google Mock */}
            <div className="mt-6">
               <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                  <div className="relative flex justify-center"><span className="bg-white px-3 text-sm text-gray-500">ou</span></div>
               </div>
               <button type="button" onClick={() => {
                  // Quick Mock Login for Google
                  setIsLoading(true);
                  setTimeout(() => {
                     const user = { name: "Alex Martin", email: "alex.martin@gmail.com", initials: "AM" };
                     localStorage.setItem('siment_user_session', JSON.stringify(user));
                     onLogin(user);
                  }, 1000);
               }} className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl py-3.5 px-4 hover:bg-gray-50 transition-all font-medium text-gray-700 group">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  <span>Continuer avec Google</span>
               </button>
            </div>

            <div className="mt-8 text-center text-sm text-gray-500">
               {activeTab === 'login' ? (
                 <>
                   Pas encore de compte ?{' '}
                   <button onClick={() => setActiveTab('register')} className="text-brand-violet font-bold hover:underline">Inscrivez-vous</button>
                 </>
               ) : (
                 <>
                   Déjà un compte ?{' '}
                   <button onClick={() => setActiveTab('login')} className="text-brand-violet font-bold hover:underline">Connectez-vous</button>
                 </>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
