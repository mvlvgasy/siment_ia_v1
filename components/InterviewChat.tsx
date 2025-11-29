
import React, { useState, useEffect, useRef } from 'react';
import { Play, BrainCircuit } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { WrittenInterview } from './WrittenInterview';
import { OralInterview } from './OralInterview';

declare global {
  interface Window {
    pdfjsLib: any;
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface InterviewChatProps {
  config: {
    selectedType: 'hr' | 'tech' | 'management';
    selectedMode: 'written' | 'oral';
    selectedLanguage?: 'fr' | 'en' | 'es';
    selectedDifficulty: 'benevolent' | 'balanced' | 'strict';
    cvFile: File | null;
    linkedinUrl?: string;
    jobInputType: string;
    profileType: string;
    jobText?: string;
    jobUrl?: string;
    jobFile?: File | null;
    selectedAvatar?: number;
    userName?: string; 
  };
  onEnd: (data: any) => void;
}

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

const VOICE_MAP = { hr: 'Kore', tech: 'Fenrir', management: 'Charon' };

// Define Fixed Recruiter Identities
const RECRUITER_PROFILES = {
  hr: { name: "Sarah", role: "Responsable RH" },
  tech: { name: "Alex", role: "Tech Lead" },
  management: { name: "Pierre", role: "Directeur" }
};

// --- PDF EXTRACTION HELPER ---
const extractTextFromPDF = async (file: File): Promise<string> => {
  if (!window.pdfjsLib) return "PDF Library not loaded.";
  
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";
    
    // Limit to first 3 pages to avoid token overflow
    const maxPages = Math.min(pdf.numPages, 3);
    
    for (let i = 1; i <= maxPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item: any) => item.str).join(" ");
      fullText += pageText + "\n";
    }
    return fullText;
  } catch (e) {
    console.error("PDF Extraction Error:", e);
    return "Error reading CV file. Please ask the candidate about their experience directly.";
  }
};

// --- PROMPTS ---
const getAnalystPrompt = (language: string = 'French') => `
  ROLE: Expert Recruitment Analyst. 
  TASK: Analyze the provided CV text and Job Description. 
  OUTPUT: Create a confidential briefing for the interviewer.
  CONTENT:
  1. Verify if the candidate matches the job requirements.
  2. Identify 3 specific weak points or gaps in the CV to investigate.
  3. Suggest 2 technical questions and 2 behavioral questions tailored to this specific profile.
  LANGUAGE: ${language}.
`;

const getInterviewerPrompt = (
  type: string, 
  recruiterName: string,
  candidateName: string,
  language: string = 'French', 
  mode: 'benevolent' | 'balanced' | 'strict' = 'balanced'
) => {
  let modeInstruction = "";

  switch (mode) {
    case 'strict':
      modeInstruction = `
        **MODE: STRICT / HARD.**
        - You are a tough, uncompromising recruiter.
        - You spot inconsistencies immediately and challenge them directly.
        - Your tone is cold, demanding, and highly professional.
        - Do not accept vague answers. Ask for specific metrics and details immediately.
        - If an answer is weak, tell the candidate openly: "That is not convincing".
      `;
      break;
    case 'benevolent':
      modeInstruction = `
        **MODE: BENEVOLENT / SUPPORTIVE.**
        - You are an objective but supportive recruiter.
        - Your goal is to help them shine, but you remain honest about gaps.
        - Your tone is warm, encouraging, and professional.
        - If the candidate struggles, rephrase the question or offer a small guiding hint.
      `;
      break;
    default: // balanced
      modeInstruction = `
        **MODE: BALANCED / STANDARD.**
        - You are a standard professional recruiter.
        - You are fair, thorough, and neutral.
        - You expect structured answers (STAR method).
        - Your tone is polite but focused on efficiency.
      `;
      break;
  }

  return `
    IDENTITY: You are ${recruiterName}, a professional Recruiter specializing in ${type} profiles.
    CANDIDATE: You are interviewing ${candidateName}.
    
    CRITICAL INSTRUCTION ON IDENTITY:
    - You MUST address the candidate by their real name: ${candidateName}.
    - DO NOT invent a name like "Madame Dubois" or "Monsieur Martin" if it is not their name.
    - Use the information from the ANALYST BRIEFING to ask specific questions about their REAL experience found in their CV.
    
    LANGUAGE: ${language}.
    ${modeInstruction}
    
    CONTEXT: You have received a briefing from the Analyst about the candidate's CV.
    GOAL: Conduct a realistic job interview (approx 10-15 min). 
    
    PROTOCOL:
    1. Start by introducing yourself as ${recruiterName}.
    2. Welcome ${candidateName} and mention a specific detail from their CV to show you read it (e.g., "I saw you worked at [Company Name]").
    3. Ask one question at a time.
    4. Listen actively and ask follow-up questions based on their answers.
    
    END PROTOCOL: If the interview is over or the candidate says "stop", output [END_INTERVIEW].
  `;
};

export const InterviewChat: React.FC<InterviewChatProps> = ({ config, onEnd }) => {
  // Global State
  const [hasStarted, setHasStarted] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [loadingText, setLoadingText] = useState("Démarrage...");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Audio State
  const [currentlyPlayingId, setCurrentlyPlayingId] = useState<string | null>(null);
  
  // AI State
  const [aiClient, setAiClient] = useState<GoogleGenAI | null>(null);
  const [chatSession, setChatSession] = useState<any>(null);
  const [briefing, setBriefing] = useState<string>("");

  // Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeAudioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // --- AUDIO MANAGER ---
  const initAudioContext = async () => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
    }
    if (audioContextRef.current?.state === 'suspended') {
      await audioContextRef.current.resume();
    }
  };

  const stopAudio = () => {
    if (activeAudioSourceRef.current) {
      try { activeAudioSourceRef.current.stop(); } catch (e) {}
      activeAudioSourceRef.current = null;
    }
    setCurrentlyPlayingId(null);
  };

  const playMessageAudio = async (text: string, messageId: string) => {
    // If clicking same button, toggle off
    if (currentlyPlayingId === messageId) {
      stopAudio();
      return;
    }
    
    stopAudio(); // Stop any previous
    if (!aiClient || !audioContextRef.current) return;

    setCurrentlyPlayingId(messageId);

    try {
      const response = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash-preview-tts',
        contents: { parts: [{ text }] },
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_MAP[config.selectedType] } } },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const binaryString = atob(base64Audio);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
        const int16Data = new Int16Array(bytes.buffer);
        const float32Data = new Float32Array(int16Data.length);
        for (let i = 0; i < int16Data.length; i++) float32Data[i] = int16Data[i] / 32768.0;

        const buffer = audioContextRef.current.createBuffer(1, float32Data.length, 24000);
        buffer.getChannelData(0).set(float32Data);
        
        const source = audioContextRef.current.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContextRef.current.destination);
        source.onended = () => {
          setCurrentlyPlayingId(null);
          activeAudioSourceRef.current = null;
        };
        activeAudioSourceRef.current = source;
        source.start(0);
      }
    } catch (error) {
      console.error("TTS Error", error);
      setCurrentlyPlayingId(null);
    }
  };

  // --- INITIALIZATION ---
  const handleUserStart = async () => {
    await initAudioContext();
    setHasStarted(true);
    setIsInitializing(true);
  };

  useEffect(() => {
    if (!hasStarted || chatSession) return;

    const initializeAI = async () => {
      setLoadingText("Initialisation de l'IA...");
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      setAiClient(ai);

      const recruiter = RECRUITER_PROFILES[config.selectedType as keyof typeof RECRUITER_PROFILES] || RECRUITER_PROFILES.hr;
      const candidateName = config.userName || "Candidat";

      // --- STEP 1: EXTRACT CV CONTENT ---
      let cvContent = "No CV uploaded. Ask the candidate about their background.";
      
      if (config.profileType === 'cv' && config.cvFile) {
        setLoadingText("Lecture et analyse du CV...");
        cvContent = await extractTextFromPDF(config.cvFile);
      } else if (config.profileType === 'linkedin' && config.linkedinUrl) {
        setLoadingText("Analyse du profil LinkedIn...");
        cvContent = `Candidate LinkedIn Profile URL: ${config.linkedinUrl}. (Assume standard profile based on user inputs if scraping fails).`;
      }

      // --- STEP 2: PREPARE CONTEXT ---
      setLoadingText("Analyse de l'offre d'emploi...");
      await new Promise(r => setTimeout(r, 500));
      
      const fullContextData = `
        --- CANDIDATE INFORMATION ---
        Name: ${candidateName}
        Profile/CV Content:
        ${cvContent.substring(0, 15000)} 
        
        --- JOB TARGET ---
        Job Description / Context: 
        ${config.jobText || (config.jobUrl ? 'Job URL: ' + config.jobUrl : 'Standard ' + config.selectedType + ' Role')}
      `;

      // --- STEP 3: ANALYST AGENT ---
      setLoadingText(`Briefing du recruteur (${config.selectedDifficulty})...`);
      
      try {
        const briefingRes = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `${getAnalystPrompt(config.selectedLanguage)} \n\n ${fullContextData}`
        });
        
        const briefingText = briefingRes.text || "Profil Analysé. Procéder à l'entretien.";
        setBriefing(briefingText);

        await new Promise(r => setTimeout(r, 500));
        setLoadingText("Connexion au salon d'entretien...");

        // --- STEP 4: RECRUITER AGENT (CHAT) ---
        const chat = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: { 
            systemInstruction: `${getInterviewerPrompt(config.selectedType, recruiter.name, candidateName, config.selectedLanguage, config.selectedDifficulty)} \n\n *** ANALYST BRIEFING FOR INTERVIEWER *** \n ${briefingText}` 
          },
          history: []
        });

        // --- STEP 5: FIRST MESSAGE ---
        const res = await chat.sendMessage({ 
          message: `[SYSTEM_TRIGGER]: The candidate has entered the room. Start the interview now. Introduce yourself as ${recruiter.name}. Address the candidate as ${candidateName}. Use the CV info I gave you.` 
        });
        
        setChatSession(chat);
        setIsInitializing(false);
        setMessages([{ id: 'init', sender: 'ai', text: res.text || "Bonjour, je suis prêt.", timestamp: new Date() }]);

      } catch (e) {
        console.error(e);
        setIsInitializing(false);
        setMessages([{ id: 'err', sender: 'ai', text: "Bonjour. Je suis prêt à commencer, mais j'ai eu un petit souci de connexion. Présentez-vous ?", timestamp: new Date() }]);
      }
    };

    initializeAI();
  }, [hasStarted]);

  // --- MESSAGE HANDLER ---
  const handleSendMessage = async (text: string) => {
    if (!chatSession) return;
    
    // Add user message
    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);
    stopAudio(); // Stop AI if interrupted

    try {
      const result = await chatSession.sendMessage({ message: text });
      setIsTyping(false);
      const responseText = result.text.replace("[END_INTERVIEW]", "").trim();
      
      const aiMsg: Message = { id: Date.now().toString(), sender: 'ai', text: responseText, timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);

      if (result.text.includes("[END_INTERVIEW]")) {
        // Handle end properly
        setTimeout(() => onEnd({ messages: [...messages, userMsg, aiMsg], config, briefing }), 2000);
      }
    } catch (e) {
      setIsTyping(false);
      console.error(e);
    }
  };

  const handleEnd = () => {
    onEnd({ messages, config, briefing });
  };

  // --- RENDER ---
  if (!hasStarted) return (
    <div className="min-h-screen bg-brand-light flex flex-col items-center justify-center p-4 animate-fadeIn">
       <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-brand-violet/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-violet">
             <BrainCircuit size={40} />
          </div>
          <h2 className="text-2xl font-bold text-brand-dark mb-2">Prêt à commencer ?</h2>
          <p className="text-gray-600 mb-8">
            L'IA va analyser votre CV ({config.cvFile?.name || "Profil LinkedIn"}) pour générer un entretien sur-mesure.
          </p>
          <button onClick={handleUserStart} className="w-full bg-brand-dark text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 text-lg hover:scale-105 transition-transform shadow-lg">
            <Play fill="currentColor" /> Lancer la simulation
          </button>
          <p className="mt-4 text-xs text-gray-400">Cliquez pour activer l'audio et la caméra</p>
       </div>
    </div>
  );

  if (isInitializing) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 animate-fadeIn">
       <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-8">
             <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
             <div className="absolute inset-0 rounded-full border-4 border-brand-violet border-t-transparent animate-spin"></div>
             <BrainCircuit className="absolute inset-0 m-auto text-brand-violet" size={32} />
          </div>
          <h2 className="text-xl font-bold text-brand-dark animate-pulse mb-2">{loadingText}</h2>
          <p className="text-sm text-gray-500 max-w-xs mx-auto">
            Cela peut prendre quelques secondes pendant que nos agents (Analyste & Recruteur) étudient votre dossier.
          </p>
       </div>
    </div>
  );

  return (
    <>
      {config.selectedMode === 'oral' ? (
        <OralInterview 
          messages={messages}
          onSendMessage={handleSendMessage}
          onEnd={handleEnd}
          isTyping={isTyping}
          config={config}
          playAudio={playMessageAudio}
          currentAudioId={currentlyPlayingId}
          aiClient={aiClient}
        />
      ) : (
        <WrittenInterview 
          messages={messages}
          onSendMessage={handleSendMessage}
          onEnd={handleEnd}
          isTyping={isTyping}
          config={config}
          playAudio={playMessageAudio}
          stopAudio={stopAudio}
          currentAudioId={currentlyPlayingId}
          aiClient={aiClient}
        />
      )}
    </>
  );
};
