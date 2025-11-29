
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, User, Minimize2 } from 'lucide-react';

type AgentType = 'BOT' | 'IA' | 'HUMAN';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  agentType?: AgentType;
  timestamp: Date;
}

interface AgentProfile {
  name: string;
  role: string;
  avatar: React.ReactNode;
  color: string;
}

export const ChatSupport: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentAgent, setCurrentAgent] = useState<AgentType>('BOT');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Agent Configurations
  const agents: Record<AgentType, AgentProfile> = {
    BOT: {
      name: "SimentBot",
      role: "Assistant Virtuel",
      avatar: <Bot size={20} />,
      color: "bg-blue-500"
    },
    IA: {
      name: "SimentIA",
      role: "Intelligence Artificielle",
      avatar: <Sparkles size={20} />,
      color: "bg-purple-600"
    },
    HUMAN: {
      name: "Marc",
      role: "Support Technique",
      avatar: <User size={20} />,
      color: "bg-green-600"
    }
  };

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        addMessage("Bonjour ! Je suis le bot de Siment.ai. Comment puis-je vous aider aujourd'hui ? (Tarifs, Connexion, Fonctionnalités...)", 'agent', 'BOT');
        setIsTyping(false);
      }, 1000);
    }
  }, [isOpen]);

  const addMessage = (text: string, sender: 'user' | 'agent', agentType?: AgentType) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      sender,
      agentType: agentType || currentAgent,
      timestamp: new Date()
    }]);
  };

  const processResponse = async (userText: string) => {
    setIsTyping(true);
    const lowerText = userText.toLowerCase();
    
    // Delay simulation based on complexity
    let delay = 1000;
    let nextAgent = currentAgent;
    let responseText = "";

    // LOGIC: Escalation System

    // LEVEL 1: BASIC BOT
    if (currentAgent === 'BOT') {
      if (lowerText.includes('prix') || lowerText.includes('tarif') || lowerText.includes('coût') || lowerText.includes('gratuit')) {
        responseText = "Nous proposons 3 offres : Découverte (29€), Professionnel (49€) et Organisation. Vous pouvez commencer gratuitement sans carte bancaire !";
      } else if (lowerText.includes('connexion') || lowerText.includes('login') || lowerText.includes('compte')) {
        responseText = "Vous pouvez vous connecter en cliquant sur le bouton 'Connexion' en haut à droite. Besoin d'aide pour réinitialiser votre mot de passe ?";
      } else if (lowerText.includes('bonjour') || lowerText.includes('salut')) {
        responseText = "Bonjour ! En quoi puis-je vous être utile ?";
      } else {
        // Escalation to IA if not a basic keyword
        nextAgent = 'IA';
        delay = 2000;
      }
    }

    // LEVEL 2: IA
    if (nextAgent === 'IA' && currentAgent !== 'HUMAN') {
      if (!responseText) {
        // Simulate transition message if coming from BOT
        if (currentAgent === 'BOT') {
           setCurrentAgent('IA');
           // Optional: Add a system message about transfer
        }
        
        if (lowerText.includes('bug') || lowerText.includes('marche pas') || lowerText.includes('erreur') || lowerText.includes('humain') || lowerText.includes('personne')) {
          // Escalation to HUMAN
          nextAgent = 'HUMAN';
          delay = 3000;
        } else {
          // IA Logic (Simulated generic helpful responses)
          const iaResponses = [
            "J'analyse votre demande... D'après ma base de connaissances, Siment.ai utilise des modèles LLM avancés pour simuler les recruteurs. Votre problème semble spécifique.",
            "Je comprends. Le simulateur s'adapte à votre CV. Avez-vous essayé de réimporter votre PDF ?",
            "C'est une question intéressante. Nos algorithmes de feedback analysent votre débit de parole et votre sentiment."
          ];
          responseText = iaResponses[Math.floor(Math.random() * iaResponses.length)];
        }
      }
    }

    // LEVEL 3: HUMAN
    if (nextAgent === 'HUMAN') {
      if (currentAgent !== 'HUMAN') {
        setCurrentAgent('HUMAN');
        // System message for transfer
        setMessages(prev => [...prev, {
            id: 'sys-'+Date.now(),
            text: "Transfert vers un agent du support en cours...",
            sender: 'agent', // System usually, but using agent style for simplicity
            agentType: 'BOT', 
            timestamp: new Date()
        }]);
        delay = 2500;
        responseText = "Bonjour, ici Marc du support technique. Je vois que l'IA n'a pas pu résoudre votre problème. Pouvez-vous me donner plus de détails sur le souci rencontré ?";
      } else {
        // Human conversation
        delay = 1500 + Math.random() * 2000; // Human typing speed variation
        responseText = "Je regarde ça tout de suite. Pouvez-vous me confirmer votre adresse email associée au compte ?";
      }
    }

    setTimeout(() => {
      addMessage(responseText, 'agent', nextAgent);
      setIsTyping(false);
    }, delay);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    addMessage(inputValue, 'user');
    const text = inputValue;
    setInputValue("");
    processResponse(text);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 transition-all duration-300 shadow-2xl flex items-center justify-center ${
          isOpen 
            ? 'w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:rotate-90' 
            : 'w-16 h-16 rounded-full bg-gradient-to-r from-brand-violet to-brand-dark text-white hover:scale-110 animate-bounce-subtle'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={32} />}
        
        {/* Notification Badge if closed */}
        {!isOpen && messages.length === 0 && (
          <span className="absolute top-0 right-0 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
          </span>
        )}
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 w-[350px] md:w-[380px] max-w-[calc(100vw-3rem)] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50 transition-all duration-300 origin-bottom-right flex flex-col ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-90 translate-y-10 pointer-events-none'
        }`}
        style={{ height: '500px', maxHeight: 'calc(100vh - 150px)' }}
      >
        {/* Header */}
        <div className={`p-4 flex items-center justify-between text-white transition-colors duration-500 ${
          currentAgent === 'BOT' ? 'bg-gradient-to-r from-blue-500 to-blue-700' :
          currentAgent === 'IA' ? 'bg-gradient-to-r from-purple-600 to-brand-violet' :
          'bg-gradient-to-r from-green-600 to-emerald-700'
        }`}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
                {agents[currentAgent].avatar}
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="font-bold text-sm">{agents[currentAgent].name}</h3>
              <p className="text-xs text-white/80 flex items-center gap-1">
                {currentAgent === 'IA' && <Sparkles size={10} />}
                {agents[currentAgent].role}
              </p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
            <Minimize2 size={18} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50 scrollbar-thin">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'agent' && (
                 <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs mr-2 mt-1 flex-shrink-0 ${agents[msg.agentType || 'BOT'].color}`}>
                   {msg.agentType === 'BOT' ? <Bot size={12}/> : msg.agentType === 'IA' ? <Sparkles size={12}/> : <User size={12}/>}
                 </div>
              )}
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-brand-violet text-white rounded-br-none'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-bl-none border border-gray-100 dark:border-gray-600'
                }`}
              >
                {msg.text}
                <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start items-center">
               <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs mr-2 flex-shrink-0 ${agents[currentAgent].color}`}>
                  {currentAgent === 'BOT' ? <Bot size={12}/> : currentAgent === 'IA' ? <Sparkles size={12}/> : <User size={12}/>}
               </div>
               <div className="bg-white dark:bg-gray-700 p-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 dark:border-gray-600">
                 <div className="flex gap-1">
                   <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                   <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                 </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Posez votre question..."
            className="flex-1 bg-gray-100 dark:bg-gray-700 text-brand-dark dark:text-white rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-violet/50"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="w-10 h-10 rounded-full bg-brand-violet text-white flex items-center justify-center hover:bg-brand-midViolet disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={18} className={inputValue.trim() ? 'ml-0.5' : ''} />
          </button>
        </form>
      </div>
    </>
  );
};
