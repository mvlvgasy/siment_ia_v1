
import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, Video, Mic, StopCircle, RefreshCcw, 
  Sparkles, CheckCircle, Clock, Award, Play, PenTool,
  AlertTriangle, Copy, Brain, Wind
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface TrainingCenterProps {
  onBack: () => void;
  onComplete?: () => void; // New callback for streaks
}

type Mode = 'MENU' | 'PITCH' | 'STAR' | 'QUIZ' | 'ZEN';

export const TrainingCenter: React.FC<TrainingCenterProps> = ({ onBack, onComplete }) => {
  const [mode, setMode] = useState<Mode>('MENU');

  // --- PITCH TRAINER STATE ---
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90);
  const [pitchTranscript, setPitchTranscript] = useState("");
  const [pitchAnalysis, setPitchAnalysis] = useState<any>(null);
  const [isAnalyzingPitch, setIsAnalyzingPitch] = useState(false);
  const [pitchCameraOn, setPitchCameraOn] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);

  // --- STAR BUILDER STATE ---
  const [starInputs, setStarInputs] = useState({
    situation: "",
    task: "",
    action: "",
    result: ""
  });
  const [starOutput, setStarOutput] = useState("");
  const [isGeneratingStar, setIsGeneratingStar] = useState(false);

  // --- QUIZ STATE ---
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  
  const SAMPLE_QUIZ = [
    { q: "Quelle est la méthode recommandée pour répondre aux questions comportementales ?", options: ["STAR", "SWOT", "PESTEL"], correct: 0 },
    { q: "Si on vous demande votre plus grand défaut, vous devez...", options: ["Dire que vous n'en avez pas", "Citer un faux défaut (perfectionniste)", "Citer un vrai défaut et comment vous le travaillez"], correct: 2 },
    { q: "Quelle question poser à la fin d'un entretien ?", options: ["Avez-vous des tickets resto ?", "Quels sont les défis de l'équipe actuellement ?", "Quand est-ce que je commence ?"], correct: 1 }
  ];

  // --- ZEN STATE ---
  const [zenPhase, setZenPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [zenTime, setZenTime] = useState(4);

  // --- UTILS ---
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  // Cleanup
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Handle completion trigger
  const triggerComplete = () => {
    if (onComplete) onComplete();
  };

  // --- PITCH LOGIC ---
  const startPitch = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      streamRef.current = stream;
      setPitchCameraOn(true);
      setPitchTranscript("");
      setPitchAnalysis(null);
      setTimeLeft(90);

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.lang = 'fr-FR';
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = (event: any) => {
          let final = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) final += event.results[i][0].transcript;
          }
          if (final) setPitchTranscript(prev => prev + " " + final);
        };
        recognition.start();
        recognitionRef.current = recognition;
      }
      setIsRecording(true);
    } catch (e) {
      alert("Erreur accès média. Vérifiez les permissions.");
    }
  };

  const stopPitch = () => {
    setIsRecording(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      setPitchCameraOn(false);
    }
    if (recognitionRef.current) recognitionRef.current.stop();
  };

  useEffect(() => {
    let timer: any;
    if (isRecording && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && isRecording) {
      stopPitch();
    }
    return () => clearInterval(timer);
  }, [isRecording, timeLeft]);

  const analyzePitch = async () => {
    if (!pitchTranscript) return;
    setIsAnalyzingPitch(true);
    try {
      const prompt = `ROLE: Coach Art Oratoire. Analyse ce pitch (90s). TRANSCRIPT: "${pitchTranscript}". OUTPUT JSON: { "score": number, "hook_critique": string, "clarity_critique": string, "improvement_tip": string }`;
      const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
      });
      setPitchAnalysis(JSON.parse(result.text || "{}"));
      triggerComplete(); // Mark as done
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzingPitch(false);
    }
  };

  // --- STAR LOGIC ---
  const generateStarStory = async () => {
    if (!starInputs.action) return;
    setIsGeneratingStar(true);
    try {
      const prompt = `ROLE: Storyteller Pro. Réécris en méthode STAR (1 paragraphe narratif). Situation: ${starInputs.situation}, Task: ${starInputs.task}, Action: ${starInputs.action}, Result: ${starInputs.result}`;
      const result = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
      setStarOutput(result.text || "");
      triggerComplete(); // Mark as done
    } catch (e) { console.error(e); } finally { setIsGeneratingStar(false); }
  };

  // --- ZEN LOGIC ---
  useEffect(() => {
    if (mode === 'ZEN') {
      const timer = setInterval(() => {
        setZenTime((prev) => {
          if (prev <= 1) {
            if (zenPhase === 'Inhale') { setZenPhase('Hold'); return 7; }
            if (zenPhase === 'Hold') { setZenPhase('Exhale'); return 8; }
            if (zenPhase === 'Exhale') { 
               setZenPhase('Inhale'); 
               triggerComplete(); // Cycle complete, count as training
               return 4; 
            }
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [mode, zenPhase]);

  // --- RENDER ---
  return (
    <div className="animate-fadeIn max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        {mode !== 'MENU' && (
          <button onClick={() => setMode('MENU')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <ArrowLeft className="text-gray-600 dark:text-gray-300" />
          </button>
        )}
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-dark dark:text-white">Le Gymnase</h1>
          <p className="text-gray-500 dark:text-gray-400">Micro-learning & Préparation mentale.</p>
        </div>
      </div>

      {mode === 'MENU' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div onClick={() => setMode('PITCH')} className="group bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 mb-6"><Video size={28} /></div>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-2">Pitch Trainer (90s)</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Travaillez votre accroche vidéo.</p>
          </div>
          <div onClick={() => setMode('STAR')} className="group bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 mb-6"><PenTool size={28} /></div>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-2">STAR Builder</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Structurez vos succès.</p>
          </div>
          <div onClick={() => setMode('QUIZ')} className="group bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-yellow-600 mb-6"><Brain size={28} /></div>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-2">Quiz Rapide</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">3 questions pour rester affûté.</p>
          </div>
          <div onClick={() => setMode('ZEN')} className="group bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center text-teal-600 mb-6"><Wind size={28} /></div>
            <h2 className="text-xl font-bold text-brand-dark dark:text-white mb-2">Zen Zone</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Respiration 4-7-8 avant l'entretien.</p>
          </div>
        </div>
      )}

      {mode === 'PITCH' && (
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-black rounded-3xl overflow-hidden relative aspect-video shadow-2xl flex items-center justify-center">
            {pitchCameraOn ? <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" /> : <div className="text-center text-gray-500">Caméra Off</div>}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-20">
               {!isRecording ? <button onClick={startPitch} className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center"><Mic/></button> : <button onClick={stopPitch} className="w-16 h-16 rounded-full bg-white text-red-600 flex items-center justify-center animate-pulse"><StopCircle/></button>}
            </div>
            <div className="absolute top-6 right-6 bg-black/50 px-4 py-2 rounded-full text-white font-mono font-bold">00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm h-[300px] flex flex-col">
             <textarea value={pitchTranscript} readOnly className="flex-1 w-full bg-gray-50 dark:bg-gray-700 rounded-xl p-4 text-sm resize-none outline-none" placeholder="Transcription..." />
             <button onClick={analyzePitch} disabled={!pitchTranscript || isRecording} className="mt-4 bg-brand-violet text-white px-6 py-2 rounded-lg w-full">Analyser</button>
             {pitchAnalysis && <div className="mt-4 p-4 bg-green-50 text-green-800 rounded-lg text-sm">Score: {pitchAnalysis.score}/100. Conseil: {pitchAnalysis.improvement_tip}</div>}
          </div>
        </div>
      )}

      {mode === 'STAR' && (
        <div className="grid lg:grid-cols-2 gap-8">
           <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
             <input className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none" placeholder="Situation" onChange={e => setStarInputs({...starInputs, situation: e.target.value})} />
             <input className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none" placeholder="Task" onChange={e => setStarInputs({...starInputs, task: e.target.value})} />
             <input className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none" placeholder="Action" onChange={e => setStarInputs({...starInputs, action: e.target.value})} />
             <input className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none" placeholder="Result" onChange={e => setStarInputs({...starInputs, result: e.target.value})} />
             <button onClick={generateStarStory} className="w-full bg-brand-violet text-white py-3 rounded-xl font-bold">Générer Story</button>
           </div>
           <div className="bg-brand-dark p-8 rounded-2xl shadow-xl text-white">
              <h3 className="font-bold text-xl mb-4">Votre Story</h3>
              <p className="whitespace-pre-wrap opacity-90 leading-relaxed">{starOutput || "Remplissez le formulaire..."}</p>
           </div>
        </div>
      )}

      {mode === 'QUIZ' && (
         <div className="bg-white dark:bg-gray-800 p-12 rounded-3xl shadow-lg max-w-2xl mx-auto text-center">
            {!quizFinished ? (
               <>
                  <div className="mb-8 flex justify-between items-center text-sm text-gray-400">
                     <span>Question {currentQuestion + 1}/{SAMPLE_QUIZ.length}</span>
                     <span>Score: {quizScore}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-8">{SAMPLE_QUIZ[currentQuestion].q}</h2>
                  <div className="space-y-3">
                     {SAMPLE_QUIZ[currentQuestion].options.map((opt, idx) => (
                        <button key={idx} onClick={() => {
                           if (idx === SAMPLE_QUIZ[currentQuestion].correct) setQuizScore(s => s + 1);
                           if (currentQuestion < SAMPLE_QUIZ.length - 1) setCurrentQuestion(prev => prev + 1);
                           else { setQuizFinished(true); triggerComplete(); }
                        }} className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-brand-violet hover:text-white hover:border-brand-violet transition-all text-left">
                           {opt}
                        </button>
                     ))}
                  </div>
               </>
            ) : (
               <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><Award size={40} className="text-green-600"/></div>
                  <h2 className="text-3xl font-bold mb-2">Terminé !</h2>
                  <p className="text-gray-500 mb-8">Score final : {quizScore}/{SAMPLE_QUIZ.length}</p>
                  <button onClick={() => setMode('MENU')} className="bg-brand-dark text-white px-8 py-3 rounded-xl font-bold">Retour</button>
               </div>
            )}
         </div>
      )}

      {mode === 'ZEN' && (
         <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className={`w-64 h-64 rounded-full bg-teal-100 flex items-center justify-center transition-all duration-[4000ms] ${zenPhase === 'Inhale' ? 'scale-125' : zenPhase === 'Exhale' ? 'scale-75' : 'scale-100'}`}>
               <div className="text-center">
                  <p className="text-3xl font-bold text-teal-800">{zenPhase}</p>
                  <p className="text-teal-600 text-sm mt-1">{zenTime}s</p>
               </div>
            </div>
            <p className="mt-12 text-gray-500">Respirez avec le cercle pour calmer votre rythme cardiaque.</p>
         </div>
      )}
    </div>
  );
};
