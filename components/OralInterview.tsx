
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Send, Video, VideoOff, Mic, MicOff, PhoneOff, LifeBuoy, Lightbulb, 
  Loader2, X, MoreHorizontal, MessageSquare, Users, MonitorUp, Smile,
  Maximize2, Minimize2, Hand, Shield, Captions
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

interface OralInterviewProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onEnd: () => void;
  isTyping: boolean;
  config: any;
  playAudio: (text: string, id: string) => void;
  currentAudioId: string | null;
  aiClient: GoogleGenAI | null;
}

const AVATAR_MAP: Record<number, string> = {
  1: "https://picsum.photos/1200/800?random=10",
  2: "https://picsum.photos/1200/800?random=11",
  3: "https://picsum.photos/1200/800?random=12",
  4: "https://picsum.photos/1200/800?random=13"
};

export const OralInterview: React.FC<OralInterviewProps> = ({
  messages, onSendMessage, onEnd, isTyping, config, playAudio, currentAudioId, aiClient
}) => {
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  
  // Hints State
  const [showHints, setShowHints] = useState(false);
  const [hints, setHints] = useState<string[]>([]);
  const [isGeneratingHints, setIsGeneratingHints] = useState(false);
  
  // UI State
  const [showChatPanel, setShowChatPanel] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true); // Default ON
  const [isHandRaised, setIsHandRaised] = useState(false);
  
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // --- TIMER ---
  useEffect(() => {
    const timer = setInterval(() => setElapsedTime(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- AUTO PLAY AUDIO ---
  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg.sender === 'ai' && currentAudioId !== lastMsg.id) {
        playAudio(lastMsg.text, lastMsg.id);
      }
    }
    // Scroll chat if open
    if (showChatPanel) {
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, [messages, currentAudioId, playAudio, showChatPanel]);

  // --- CAMERA LOGIC ---
  const toggleCamera = async () => {
    if (isCameraOn) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
        streamRef.current = null;
      }
      setIsCameraOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        setIsCameraOn(true);
      } catch (e) {
        console.error("Camera error", e);
        alert("Impossible d'accéder à la caméra.");
      }
    }
  };

  const videoCallbackRef = useCallback((node: HTMLVideoElement) => {
    if (node && streamRef.current) {
      node.srcObject = streamRef.current;
      node.play().catch(console.error);
    }
  }, [isCameraOn]);

  // --- MICROPHONE LOGIC ---
  const toggleMic = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) return alert("Micro non supporté.");
      
      const recognition = new SpeechRecognition();
      recognition.lang = config.selectedLanguage === 'en' ? 'en-US' : config.selectedLanguage === 'es' ? 'es-ES' : 'fr-FR';
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        let final = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) final += event.results[i][0].transcript;
        }
        if (final) {
            setInputValue(prev => prev + " " + final);
        }
      };
      
      recognition.start();
      recognitionRef.current = recognition;
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue("");
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  // --- HINTS LOGIC ---
  const getHints = async () => {
    if (isGeneratingHints) return;
    setIsGeneratingHints(true);
    setShowHints(true);
    
    const lastAiMsg = messages.slice().reverse().find(m => m.sender === 'ai')?.text || "Context";
    
    try {
      if (!aiClient) throw new Error("AI Client not ready");
      const res = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Give 3 short bullet point hints (max 5 words each) to answer this interview question: "${lastAiMsg}". Language: ${config.selectedLanguage === 'en' ? 'English' : 'French'}.`
      });
      const raw = res.text || "- Soyez honnête\n- Structurez (STAR)\n- Donnez un exemple";
      setHints(raw.split('\n').map(h => h.replace(/^- /, '')).slice(0, 3));
    } catch (e) {
      setHints(["Respirez", "Prenez votre temps", "Reformulez la question"]);
    } finally {
      setIsGeneratingHints(false);
    }
  };

  const avatarUrl = AVATAR_MAP[config.selectedAvatar || 1] || AVATAR_MAP[1];
  const lastAiMsg = messages.slice().reverse().find(m => m.sender === 'ai');
  const isAvatarTalking = currentAudioId === lastAiMsg?.id;
  const recruiterName = config.selectedType === 'hr' ? 'Sarah - RH' : config.selectedType === 'tech' ? 'Alex - Tech Lead' : 'Pierre - Directeur';
  const difficultyLabel = config.selectedDifficulty === 'strict' ? 'Hard Mode' : config.selectedDifficulty === 'benevolent' ? 'Bienveillant' : 'Standard';
  const difficultyColor = config.selectedDifficulty === 'strict' ? 'bg-red-600' : config.selectedDifficulty === 'benevolent' ? 'bg-green-600' : 'bg-blue-600';

  return (
    <div className="fixed inset-0 bg-[#202020] text-white flex flex-col font-sans overflow-hidden h-screen w-screen">
       
       {/* 1. HEADER (Teams Style) */}
       <div className="h-12 bg-[#202020] border-b border-[#333] flex items-center justify-between px-4 shrink-0 z-50">
          <div className="flex items-center gap-4">
             {/* Profile Icon / Back */}
             <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold border border-white/20 shadow-sm">
                {recruiterName.charAt(0)}
             </div>
             <div>
                <h1 className="text-sm font-bold leading-none mb-0.5 flex items-center gap-2">
                   {config.selectedType.toUpperCase()} Interview
                   <span className={`px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider ${difficultyColor} text-white shadow-sm`}>
                      {difficultyLabel}
                   </span>
                </h1>
                <div className="flex items-center gap-2 text-[10px] text-gray-400">
                   <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span> {formatDuration(elapsedTime)}</span>
                   <span>•</span>
                   <span>Réunion externe</span>
                </div>
             </div>
          </div>
          
          {/* Top Actions */}
          <div className="flex items-center gap-1">
             <button className="p-2 hover:bg-[#333] rounded-md text-gray-300 transition-colors" title="Participants"><Users size={18} /></button>
             <button 
                className={`p-2 hover:bg-[#333] rounded-md transition-colors ${showChatPanel ? 'bg-[#333] text-white' : 'text-gray-300'}`}
                onClick={() => setShowChatPanel(!showChatPanel)}
                title="Conversation"
             >
                <div className="relative">
                   <MessageSquare size={18} />
                </div>
             </button>
             <button className="p-2 hover:bg-[#333] rounded-md text-gray-300 transition-colors" title="Réactions"><Smile size={18} /></button>
             <button className="p-2 hover:bg-[#333] rounded-md text-gray-300 transition-colors" title="Plus"><MoreHorizontal size={18} /></button>
          </div>
       </div>

       {/* 2. MAIN STAGE */}
       <div className="flex-1 flex min-h-0 relative bg-black">
          
          {/* VIDEO AREA */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden">
             
             {/* MAIN AVATAR */}
             <div className={`relative w-full h-full max-h-full aspect-video transition-all duration-300 ${showChatPanel ? 'w-[calc(100%-320px)]' : 'w-full'}`}>
                <img 
                  src={avatarUrl} 
                  className="w-full h-full object-contain bg-[#121212]" 
                  alt="Recruiter" 
                />
                
                {/* Audio visualizer (Avatar pulsing ring) */}
                {isAvatarTalking && (
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-4 border-[#6264a7]/30 animate-pulse pointer-events-none"></div>
                )}

                {/* Name Label */}
                <div className="absolute bottom-4 left-4 bg-[#000000aa] px-3 py-1.5 rounded-md text-xs font-semibold text-white flex items-center gap-2 backdrop-blur-sm border border-white/10 shadow-sm">
                   {recruiterName}
                   {isAvatarTalking ? <Mic size={12} className="text-white animate-pulse"/> : <MicOff size={12} className="text-red-500"/>}
                </div>

                {/* --- CAPTIONS (Teams Live Captions Style) --- */}
                {showCaptions && lastAiMsg && (
                   <div className="absolute bottom-8 left-1/2 -translate-x-1/2 max-w-2xl w-full px-4 text-center pointer-events-none z-30 transition-all duration-300 ease-in-out">
                      <div className="bg-[#000000cc] backdrop-blur-md text-white px-6 py-3 rounded-lg text-sm md:text-base font-medium shadow-xl border border-white/5 inline-block">
                         {isTyping ? (
                           <span className="flex items-center justify-center gap-2 text-[#a6a8e8] animate-pulse">
                              <Loader2 size={14} className="animate-spin"/> Le recruteur écrit...
                           </span>
                         ) : (
                           <span className="leading-relaxed tracking-wide">
                             "{lastAiMsg.text}"
                           </span>
                         )}
                      </div>
                   </div>
                )}
             </div>

             {/* USER PIP (Bottom Right) */}
             <div className="absolute bottom-6 right-6 w-32 md:w-52 aspect-video bg-[#202020] rounded-lg overflow-hidden border border-[#444] shadow-2xl z-20 group transition-all hover:scale-105 hover:border-[#6264a7]">
                {isCameraOn ? (
                   <video ref={videoCallbackRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
                ) : (
                   <div className="w-full h-full flex flex-col items-center justify-center bg-[#292929]">
                      <div className="w-10 h-10 rounded-full bg-[#444] flex items-center justify-center text-gray-200 text-xs font-bold mb-1">VOUS</div>
                   </div>
                )}
                <div className="absolute bottom-1.5 left-2 bg-[#000000aa] px-1.5 py-0.5 rounded text-[9px] font-medium backdrop-blur-sm">Moi</div>
                <div className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button onClick={toggleMic} className={`p-1 rounded-full ${isListening ? 'bg-[#6264a7] text-white' : 'bg-red-500 text-white'}`}>
                      {isListening ? <Mic size={10}/> : <MicOff size={10}/>}
                   </button>
                </div>
             </div>

             {/* HINTS CARD (Top Right) */}
             {showHints && (
                <div className="absolute top-6 right-6 w-72 bg-[#292929] text-white p-4 rounded-lg border border-[#444] shadow-2xl z-30 animate-fadeIn">
                   <div className="flex items-center justify-between mb-3 border-b border-[#444] pb-2">
                      <div className="flex items-center gap-2 text-[#a6a8e8] font-bold text-sm">
                         <Lightbulb size={16}/> Suggestions IA
                      </div>
                      <button onClick={() => setShowHints(false)} className="text-gray-400 hover:text-white"><X size={16}/></button>
                   </div>
                   {isGeneratingHints ? (
                     <div className="flex justify-center py-4"><Loader2 className="animate-spin text-[#6264a7]" size={24}/></div>
                   ) : (
                     <ul className="text-sm text-gray-300 space-y-3 list-disc pl-4">
                        {hints.map((h, i) => <li key={i} className="leading-snug">{h}</li>)}
                     </ul>
                   )}
                   <div className="mt-3 text-[10px] text-gray-500 text-right">Powered by Gemini</div>
                </div>
             )}
          </div>

          {/* CHAT PANEL */}
          {showChatPanel && (
             <div className="w-80 bg-[#202020] border-l border-[#333] flex flex-col shrink-0 animate-slideInRight shadow-xl z-40">
                <div className="h-12 flex items-center justify-between px-4 border-b border-[#333]">
                   <span className="font-bold text-sm">Chat de la réunion</span>
                   <button onClick={() => setShowChatPanel(false)}><X size={16} className="text-gray-400 hover:text-white"/></button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1f1f1f]">
                   {messages.map(msg => (
                      <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-gray-300">{msg.sender === 'user' ? 'Vous' : recruiterName}</span>
                            <span className="text-[10px] text-gray-500">{msg.timestamp.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                         </div>
                         <div className={`p-3 rounded-lg text-sm max-w-[90%] break-words ${
                           msg.sender === 'user' 
                             ? 'bg-[#4f52b2] text-white rounded-br-none' 
                             : 'bg-[#292929] text-gray-200 border border-[#333] rounded-bl-none'
                           }`}>
                            {msg.text}
                         </div>
                      </div>
                   ))}
                   <div ref={messagesEndRef} />
                </div>
             </div>
          )}
       </div>

       {/* 3. CONTROL BAR (Floating Bottom) */}
       <div className="h-20 bg-[#202020] flex items-center justify-center shrink-0 relative z-50">
          <div className="bg-[#292929] rounded-xl px-2 py-2 flex items-center gap-2 shadow-xl border border-[#333]">
             
             {/* Cam Toggle */}
             <div className="relative group">
                <button 
                  onClick={toggleCamera} 
                  className={`flex flex-col items-center justify-center w-12 h-10 rounded hover:bg-[#3d3d3d] gap-1 group-hover:bg-[#444] transition-colors`}
                >
                   {isCameraOn ? <Video size={20} className="text-white"/> : <VideoOff size={20} className="text-white"/>}
                </button>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Caméra</span>
             </div>

             {/* Mic Toggle */}
             <div className="relative group">
                <button 
                  onClick={toggleMic} 
                  className={`flex flex-col items-center justify-center w-12 h-10 rounded hover:bg-[#3d3d3d] gap-1 group-hover:bg-[#444] transition-colors`}
                >
                   {isListening ? (
                     <div className="relative">
                        <span className="absolute inset-0 rounded-full bg-indigo-500/50 animate-ping"></span>
                        <Mic size={20} className="text-white relative z-10"/>
                     </div>
                   ) : <MicOff size={20} className="text-white"/>}
                </button>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Micro</span>
             </div>
             
             {/* Hand Raise */}
             <div className="relative group">
                <button 
                  onClick={() => setIsHandRaised(!isHandRaised)}
                  className={`flex flex-col items-center justify-center w-12 h-10 rounded hover:bg-[#3d3d3d] gap-1 transition-colors ${isHandRaised ? 'bg-[#3d3d3d]' : ''}`}
                >
                   <Hand size={20} className={isHandRaised ? "text-yellow-400" : "text-white"} />
                </button>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Lever la main</span>
             </div>

             <div className="w-px h-6 bg-[#444] mx-1"></div>
             
             {/* Captions Toggle (CC) */}
             <div className="relative group">
                <button 
                  onClick={() => setShowCaptions(!showCaptions)}
                  className={`flex flex-col items-center justify-center w-12 h-10 rounded hover:bg-[#3d3d3d] gap-1 transition-colors ${showCaptions ? 'bg-[#3d3d3d] text-white' : 'text-gray-400'}`}
                >
                   <Captions size={20} />
                </button>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Sous-titres</span>
             </div>

             {/* Helper / Hints Button */}
             <div className="relative group">
               <button 
                 onClick={getHints}
                 className="flex items-center justify-center w-12 h-10 rounded hover:bg-[#3d3d3d] text-white hover:text-[#a6a8e8] transition-colors" 
               >
                  <LifeBuoy size={20} />
               </button>
               <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Aide</span>
             </div>

             {/* Input (Quick Reply) */}
             <div className="relative mx-2 hidden md:block w-64">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Répondre..."
                  className="w-full bg-[#1f1f1f] text-white rounded-md py-1.5 pl-3 pr-8 border-b border-transparent focus:border-[#6264a7] focus:outline-none text-sm transition-all placeholder-gray-500"
                />
                <button 
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="absolute right-1 top-1.5 text-[#a6a8e8] hover:text-white disabled:opacity-30"
                >
                   <Send size={16} />
                </button>
             </div>

             <div className="w-px h-6 bg-[#444] mx-1"></div>

             {/* Hang Up */}
             <button 
               onClick={onEnd}
               className="bg-[#c4314b] hover:bg-[#a3243b] text-white px-4 py-1.5 rounded-md font-bold text-sm flex items-center gap-2 transition-colors ml-1 shadow-lg"
             >
                <PhoneOff size={16} />
                <span className="hidden md:inline">Quitter</span>
             </button>
          </div>
       </div>

    </div>
  );
};
