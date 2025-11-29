import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Clock, Video, VideoOff, Mic, MicOff, Volume2, StopCircle, LifeBuoy, Lightbulb, Loader2, ArrowLeft } from 'lucide-react';
import { Logo } from './Logo';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

interface WrittenInterviewProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onEnd: () => void;
  isTyping: boolean;
  config: any;
  playAudio: (text: string, id: string) => void;
  stopAudio: () => void;
  currentAudioId: string | null;
  aiClient: GoogleGenAI | null;
}

export const WrittenInterview: React.FC<WrittenInterviewProps> = ({ 
  messages, onSendMessage, onEnd, isTyping, config, playAudio, stopAudio, currentAudioId, aiClient
}) => {
  // --- STATE ---
  const [inputValue, setInputValue] = useState("");
  const [timeLeft, setTimeLeft] = useState(30 * 60); 
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [hints, setHints] = useState<string[]>([]);
  const [isGeneratingHints, setIsGeneratingHints] = useState(false);

  // --- REFS ---
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const recognitionRef = useRef<any>(null);

  // --- SCROLL TO BOTTOM ---
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // --- TIMER ---
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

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
        alert("Impossible d'accéder à la caméra. Vérifiez les permissions.");
      }
    }
  };

  // Attach stream to video element when it appears
  const videoCallbackRef = useCallback((node: HTMLVideoElement) => {
    if (node && streamRef.current) {
      node.srcObject = streamRef.current;
      node.play().catch(e => console.error("Video play error", e));
    }
  }, [isCameraOn]);

  // --- MICROPHONE LOGIC (STT) ---
  const toggleMic = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) return alert("Votre navigateur ne supporte pas la reconnaissance vocale.");
      
      const recognition = new SpeechRecognition();
      recognition.lang = config.selectedLanguage === 'en' ? 'en-US' : config.selectedLanguage === 'es' ? 'es-ES' : 'fr-FR';
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = (event: any) => {
        console.error("Speech error", event.error);
        setIsListening(false);
      };
      
      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        // Append to current input or replace? 
        // For simplicity, we just set the input value to what is being said if empty, or append.
        if (finalTranscript || interimTranscript) {
           setInputValue(prev => {
             // A simple way to handle appending without duplicating too much logic
             // Ideally we'd track cursor position but let's keep it simple
             return finalTranscript + interimTranscript; 
           });
        }
      };

      recognition.start();
      recognitionRef.current = recognition;
    }
  };

  // --- HINTS LOGIC ---
  const getHints = async () => {
    if (messages.length === 0 || isGeneratingHints) return;
    setIsGeneratingHints(true);
    setShowHints(true);
    
    // Get last AI question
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

  // --- INPUT HANDLERS ---
  const handleSend = () => {
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
    setInputValue("");
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    if (isListening && recognitionRef.current) {
        recognitionRef.current.stop();
        setIsListening(false);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 150)}px`;
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col font-sans relative">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 h-[70px] bg-white shadow-sm z-50 px-6 flex justify-between items-center border-b border-gray-100">
        <div className="flex items-center gap-2">
           <Logo className="scale-75 origin-left" />
        </div>
        
        {/* Actions */}
        <div className="flex items-center gap-3">
           <div className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 font-mono text-sm font-medium ${timeLeft < 60 ? 'text-red-500' : 'text-gray-600'}`}>
              <Clock size={16} /> {formatTime(timeLeft)}
           </div>
           
           <div className="h-6 w-px bg-gray-200 mx-1 hidden md:block"></div>

           <button onClick={getHints} className="relative p-2 text-brand-violet hover:bg-brand-violet/10 rounded-full transition-colors" title="Aide Premium">
              <LifeBuoy size={20} />
              {showHints && (
                <div className="absolute top-full right-0 mt-2 w-64 bg-white p-4 rounded-xl shadow-xl border border-gray-100 z-50 animate-fadeIn">
                   <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-brand-dark font-bold text-sm"><Lightbulb size={14}/> Suggestions IA</div>
                      <button onClick={(e) => {e.stopPropagation(); setShowHints(false);}} className="text-gray-400 hover:text-gray-600"><ArrowLeft size={14} className="rotate-180"/></button>
                   </div>
                   {isGeneratingHints ? <Loader2 className="animate-spin text-brand-violet mx-auto"/> : (
                     <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
                        {hints.map((h, i) => <li key={i}>{h}</li>)}
                     </ul>
                   )}
                </div>
              )}
           </button>

           <button onClick={toggleCamera} className={`p-2 rounded-full transition-colors ${isCameraOn ? 'bg-brand-dark text-white' : 'text-gray-500 hover:bg-gray-100'}`} title="Caméra (Miroir)">
              {isCameraOn ? <Video size={20} /> : <VideoOff size={20} />}
           </button>

           <button onClick={onEnd} className="text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-full font-bold text-sm border border-red-100 transition-colors ml-2">
             Quitter
           </button>
        </div>
      </header>

      {/* PIP Camera */}
      {isCameraOn && (
        <div className="fixed top-20 right-6 w-40 h-32 bg-black rounded-xl overflow-hidden border-2 border-white shadow-xl z-40 animate-fadeIn">
           <video ref={videoCallbackRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />
        </div>
      )}

      {/* Messages Area */}
      <main className="flex-1 mt-[70px] mb-[100px] overflow-y-auto p-4 max-w-[800px] mx-auto w-full space-y-6">
         {messages.map((msg) => (
            <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
               {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-brand-dark flex-shrink-0 mr-3 text-white flex items-center justify-center font-bold text-xs shadow-sm">AI</div>}
               <div className={`max-w-[85%] p-4 shadow-sm text-[15px] leading-relaxed relative group ${msg.sender === 'user' ? 'bg-[#f5f6fa] rounded-[20px] rounded-br-sm border-r-2 border-brand-violet text-brand-dark' : 'bg-brand-dark text-white rounded-[20px] rounded-bl-sm'}`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  
                  {/* Manual Audio Button for AI messages */}
                  {msg.sender === 'ai' && (
                     <button 
                        onClick={() => playAudio(msg.text, msg.id)} 
                        className={`absolute -right-10 top-1/2 -translate-y-1/2 p-2 rounded-full transition-all ${currentAudioId === msg.id ? 'text-brand-violet bg-brand-violet/10 opacity-100' : 'text-gray-400 hover:text-brand-violet opacity-0 group-hover:opacity-100'}`}
                     >
                        {currentAudioId === msg.id ? <StopCircle size={18} /> : <Volume2 size={18} />}
                     </button>
                  )}
               </div>
            </div>
         ))}
         
         {isTyping && (
            <div className="flex items-center gap-2 text-gray-400 text-sm ml-12 animate-pulse">
               <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
               <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
               <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
               <span className="ml-2">Le recruteur écrit...</span>
            </div>
         )}
         <div ref={messagesEndRef} />
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)] p-4 z-50 border-t border-gray-100">
         <div className="max-w-[800px] mx-auto flex gap-3 items-end">
            <div className="relative flex-1">
               <textarea 
                 ref={textareaRef}
                 value={inputValue}
                 onChange={handleTextareaChange}
                 onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                 placeholder="Tapez votre réponse..."
                 className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-4 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-brand-violet/50 focus:border-brand-violet max-h-[150px] min-h-[52px] overflow-hidden transition-all shadow-inner"
                 rows={1}
               />
               <div className="absolute right-2 bottom-2 flex items-center gap-1">
                  {/* Waveform Visualizer */}
                  {isListening && (
                    <div className="flex gap-0.5 items-end h-6 mr-1">
                       <div className="w-1 bg-red-500 rounded-full animate-bounce" style={{height: '60%', animationDelay: '0s'}}></div>
                       <div className="w-1 bg-red-500 rounded-full animate-bounce" style={{height: '100%', animationDelay: '0.1s'}}></div>
                       <div className="w-1 bg-red-500 rounded-full animate-bounce" style={{height: '40%', animationDelay: '0.2s'}}></div>
                       <div className="w-1 bg-red-500 rounded-full animate-bounce" style={{height: '80%', animationDelay: '0.3s'}}></div>
                    </div>
                  )}
                  
                  <button 
                    onClick={toggleMic} 
                    className={`p-2 rounded-full transition-all duration-200 ${isListening ? 'bg-red-50 text-red-500 scale-110 shadow-sm' : 'text-gray-400 hover:text-brand-dark hover:bg-gray-200'}`}
                    title="Dictée vocale"
                  >
                    {isListening ? <MicOff size={18}/> : <Mic size={18}/>}
                  </button>
               </div>
            </div>
            <button 
              onClick={handleSend} 
              disabled={!inputValue.trim()}
              className="bg-brand-dark text-white p-3.5 rounded-full hover:scale-105 hover:bg-brand-violet transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              <Send size={20}/>
            </button>
         </div>
      </div>
    </div>
  );
};
