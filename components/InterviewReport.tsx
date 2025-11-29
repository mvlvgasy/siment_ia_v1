
import React, { useEffect, useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  CheckCircle, AlertTriangle, Star, Download, Share2, RotateCcw, 
  Calendar, Clock, ArrowLeft, BrainCircuit, ChevronDown, ChevronUp, 
  Zap, Target, Award, Loader2, Sparkles, Mail, Copy, X, Shield
} from 'lucide-react';

// Declare Chart.js global
declare const Chart: any;
// Declare html2canvas and jsPDF globals
declare const html2canvas: any;
declare const jsPDF: any;

interface InterviewReportProps {
  data: {
    id?: string;
    messages: { sender: 'ai' | 'user'; text: string; timestamp: Date }[];
    config: any;
    briefing?: string;
    analysis?: any;
  };
  onBack: () => void;
  onSave?: (analysis: any) => void;
}

export const InterviewReport: React.FC<InterviewReportProps> = ({ data, onBack, onSave }) => {
  const [isLoading, setIsLoading] = useState(!data.analysis);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [analysis, setAnalysis] = useState<any>(data.analysis || null);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(0); // First question open by default
  
  // Email Generator State
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailContent, setEmailContent] = useState("");
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);

  const radarChartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);
  const reportContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (data.analysis) {
      setAnalysis(data.analysis);
      setIsLoading(false);
      return;
    }

    const generateAnalysis = async () => {
      try {
        // Prepare context
        const transcript = data.messages.map(m => `${m.sender.toUpperCase()}: ${m.text}`).join('\n');
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        
        // Define Mode Context for Analysis
        const mode = data.config.selectedDifficulty || 'balanced';
        let scoringInstruction = "";
        
        switch (mode) {
          case 'strict':
            scoringInstruction = `
              **GRADING MODE: STRICT.**
              - Be highly critical. Do not tolerate vague answers.
              - Penalize heavily for lack of concrete examples (STAR method).
              - The score should reflect a high-bar standard (like FAANG or top consulting firms).
              - Be direct and blunt in your critique.
            `;
            break;
          case 'benevolent':
            scoringInstruction = `
              **GRADING MODE: BENEVOLENT/SUPPORTIVE.**
              - Be objective but lenient on nervousness.
              - Focus on potential and the intent behind the answers.
              - Highlight strengths more than weaknesses, but remain honest about major gaps.
              - Use encouraging language in the critique.
            `;
            break;
          default:
            scoringInstruction = `
              **GRADING MODE: BALANCED.**
              - Standard professional grading.
              - Fair assessment of strengths and weaknesses.
              - Neutral tone.
            `;
            break;
        }

        const prompt = `
          ROLE: Expert Career Coach & Senior Recruiter.
          LANGUAGE: FRANÇAIS (Strictement).
          TÂCHE: Analyse approfondie de l'entretien ci-dessous.
          
          CONTEXTE CANDIDAT:
          - Rôle visé: ${data.config.selectedType}
          - Mode d'entretien: ${data.config.selectedMode}
          - Mode de difficulté (IA): ${mode}
          
          ${scoringInstruction}
          
          TRANSCRIPTION:
          ${transcript.substring(0, 35000)}

          INSTRUCTIONS CLÉS:
          1. Identifie les 3-4 moments charnières de l'entretien ("Questions Clés").
          2. Pour chaque question clé, propose une "MEILLEURE RÉPONSE" (Rewriting) en utilisant la méthode STAR (Situation, Tâche, Action, Résultat).
          3. Analyse le TON (Confiance, Clarté, Empathie).
          4. Le score global (0-100) doit respecter l'instruction de sévérité ci-dessus.

          FORMAT DE SORTIE ATTENDU (JSON UNIQUEMENT):
          {
            "score": number (0-100),
            "summary": "string (Résumé exécutif de 3 phrases)",
            "tone": {
              "confidence": number (0-100),
              "clarity": number (0-100),
              "positivity": number (0-100)
            },
            "radar": {
              "communication": number (0-100),
              "technical": number (0-100),
              "structure": number (0-100),
              "examples": number (0-100),
              "impact": number (0-100),
              "attitude": number (0-100)
            },
            "coaching_details": [
              {
                "question_summary": "string (La question posée par le recruteur)",
                "user_answer_critique": "string (Analyse critique selon le mode choisi)",
                "better_answer_suggestion": "string (Exemple de réponse idéale)",
                "score": number (0-10)
              }
            ],
            "action_plan": ["string (Action 1)", "string (Action 2)", "string (Action 3)", "string (Action 4)"]
          }
        `;

        const result = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });

        const jsonResponse = JSON.parse(result.text || "{}");
        setAnalysis(jsonResponse);
        setIsLoading(false);
        
        if (onSave) onSave(jsonResponse);

      } catch (error) {
        console.error("Analysis failed", error);
        // Fallback Mock
        const fallbackAnalysis = {
          score: 72,
          summary: "Analyse IA indisponible momentanément. L'entretien montre de bonnes bases mais manque de structure technique.",
          tone: { confidence: 70, clarity: 60, positivity: 80 },
          radar: { communication: 70, technical: 60, structure: 50, examples: 60, impact: 50, attitude: 80 },
          coaching_details: [
            {
              question_summary: "Présentation du parcours",
              user_answer_critique: "Un peu trop générique, manque d'accroche.",
              better_answer_suggestion: "J'ai 5 ans d'expérience en [X], où j'ai notamment piloté [Projet Y] générant [Résultat Z].",
              score: 6
            }
          ],
          action_plan: ["Réessayer plus tard", "Vérifier la connexion"]
        };
        setAnalysis(fallbackAnalysis);
        setIsLoading(false);
        if (onSave) onSave(fallbackAnalysis);
      }
    };

    generateAnalysis();
  }, []);

  // Chart Initialization
  useEffect(() => {
    if (!isLoading && analysis && radarChartRef.current && typeof Chart !== 'undefined') {
      if (chartInstance.current) chartInstance.current.destroy();

      const ctx = radarChartRef.current.getContext('2d');
      chartInstance.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['Communication', 'Technique', 'Structure', 'Exemples', 'Impact', 'Attitude'],
          datasets: [{
            label: 'Vous',
            data: [
              analysis.radar.communication, analysis.radar.technical, analysis.radar.structure,
              analysis.radar.examples, analysis.radar.impact, analysis.radar.attitude
            ],
            backgroundColor: 'rgba(154, 77, 184, 0.2)',
            borderColor: '#9a4db8',
            borderWidth: 2,
            pointBackgroundColor: '#9a4db8',
            pointRadius: 3
          }, {
            label: 'Moyenne',
            data: [65, 60, 65, 55, 50, 65],
            backgroundColor: 'rgba(14, 58, 112, 0.05)',
            borderColor: 'rgba(14, 58, 112, 0.3)',
            borderWidth: 1,
            borderDash: [5, 5],
            pointRadius: 0
          }]
        },
        options: {
          scales: {
            r: {
              angleLines: { display: true, color: '#e5e7eb' },
              grid: { color: '#e5e7eb' },
              suggestedMin: 0, suggestedMax: 100,
              ticks: { stepSize: 20, backdropColor: 'transparent', display: false },
              pointLabels: { font: { size: 11, family: 'Inter' }, color: '#4b5563' }
            }
          },
          plugins: { legend: { display: true, position: 'bottom', labels: { usePointStyle: true } } },
          animation: { duration: 0 },
          maintainAspectRatio: false
        }
      });
    }
  }, [isLoading, analysis]);

  const handleDownloadPDF = async () => {
    if (!reportContentRef.current) return;
    setIsGeneratingPDF(true);
    try {
      const canvas = await html2canvas(reportContentRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfImgH = (imgProps.height * pdfW) / imgProps.width;
      
      let heightLeft = pdfImgH;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfW, pdfImgH);
      heightLeft -= pdfH;

      while (heightLeft >= 0) {
        position = heightLeft - pdfImgH;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfW, pdfImgH);
        heightLeft -= pdfH;
      }
      pdf.save(`Siment-Rapport-${data.config.selectedType}-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      alert("Erreur PDF");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const generateThankYouEmail = async () => {
     setShowEmailModal(true);
     if (emailContent) return; // Don't regenerate if already done

     setIsGeneratingEmail(true);
     try {
       const transcript = data.messages.map(m => `${m.sender.toUpperCase()}: ${m.text}`).join('\n');
       const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
       
       const emailPrompt = `
          ROLE: Expert en Communication Professionnelle.
          TASK: Rédige un email de remerciement post-entretien concis et percutant.
          CONTEXT:
          - Type d'entretien: ${data.config.selectedType}
          - Points clés discutés: Extrait du transcript ci-dessous.
          
          TRANSCRIPT EXTRAIT:
          ${transcript.substring(0, 10000)}

          INSTRUCTIONS:
          - Sujet accrocheur.
          - Remercie pour le temps.
          - Rebondis sur 1 ou 2 points spécifiques discutés (technique ou soft skill) pour montrer l'écoute.
          - Réitère la motivation.
          - Ton professionnel mais pas robotique.
       `;

       const result = await ai.models.generateContent({
         model: 'gemini-2.5-flash',
         contents: emailPrompt
       });
       
       setEmailContent(result.text || "Erreur de génération.");

     } catch (e) {
       console.error("Email Gen Error", e);
       setEmailContent("Objet: Remerciements - Entretien\n\nCher [Nom],\n\nMerci pour cet échange. J'ai beaucoup apprécié discuter de [Sujet]. Je reste très motivé par le poste.\n\nCordialement,");
     } finally {
       setIsGeneratingEmail(false);
     }
  };

  const copyToClipboard = () => {
     navigator.clipboard.writeText(emailContent);
     alert("Email copié !");
  };

  // SVG Circle Math for Score
  const scoreRadius = 40;
  const scoreCircumference = 2 * Math.PI * scoreRadius;
  const scoreProgress = analysis ? analysis.score / 100 : 0;
  const scoreOffset = scoreCircumference - (scoreProgress * scoreCircumference);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f5f6fa] flex flex-col items-center justify-center p-4">
        <div className="w-24 h-24 relative mb-6">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-brand-violet rounded-full border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <BrainCircuit className="text-brand-violet animate-pulse" size={32} />
          </div>
        </div>
        <h2 className="text-2xl font-display font-bold text-brand-dark mb-2">Analyse Coach IA en cours...</h2>
        <p className="text-gray-500 text-center max-w-md">L'IA reformule vos réponses, analyse votre ton et prépare votre plan d'action.</p>
      </div>
    );
  }

  const diffMode = data.config.selectedDifficulty || 'balanced';
  const diffLabel = diffMode === 'strict' ? 'Hard Mode' : diffMode === 'benevolent' ? 'Bienveillant' : 'Standard';

  return (
    <div className="min-h-screen bg-[#f5f6fa] font-sans pb-20 animate-fadeIn relative">
      
      {/* EMAIL MODAL */}
      {showEmailModal && (
         <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full flex flex-col max-h-[90vh]">
               <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                     <Mail className="text-brand-violet" size={24} />
                     <h3 className="font-bold text-lg text-brand-dark">Générateur d'Email de Remerciement</h3>
                  </div>
                  <button onClick={() => setShowEmailModal(false)} className="text-gray-400 hover:text-gray-600"><X size={24}/></button>
               </div>
               <div className="p-6 flex-1 overflow-y-auto">
                  {isGeneratingEmail ? (
                     <div className="flex flex-col items-center justify-center py-12">
                        <Loader2 size={40} className="text-brand-violet animate-spin mb-4" />
                        <p className="text-gray-500">Rédaction de l'email personnalisé...</p>
                     </div>
                  ) : (
                     <textarea 
                       className="w-full h-64 p-4 bg-gray-50 rounded-xl border border-gray-200 text-gray-700 font-mono text-sm focus:outline-none resize-none"
                       value={emailContent}
                       onChange={(e) => setEmailContent(e.target.value)}
                     ></textarea>
                  )}
               </div>
               <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex justify-end gap-3">
                  <button onClick={() => setShowEmailModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg font-medium">Fermer</button>
                  <button onClick={copyToClipboard} disabled={isGeneratingEmail} className="px-6 py-2 bg-brand-violet text-white rounded-lg font-medium hover:bg-brand-midViolet flex items-center gap-2">
                     <Copy size={16} /> Copier le texte
                  </button>
               </div>
            </div>
         </div>
      )}

      {/* HEADER NAVIGATION */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 px-6 py-4 flex justify-between items-center shadow-sm">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-brand-dark transition-colors font-medium text-sm">
          <ArrowLeft size={18} className="mr-2" /> Retour
        </button>
        <h1 className="text-brand-dark font-display font-bold hidden md:block">Rapport d'Entretien</h1>
        <div className="flex gap-2">
          <button 
            onClick={generateThankYouEmail}
            className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium border border-blue-200"
          >
            <Mail size={16} /> <span className="hidden sm:inline">Générer Email</span>
          </button>
          <button 
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className="flex items-center gap-2 bg-brand-violet/10 text-brand-violet px-4 py-2 rounded-lg hover:bg-brand-violet hover:text-white transition-colors text-sm font-medium"
          >
            {isGeneratingPDF ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            <span className="hidden sm:inline">{isGeneratingPDF ? "Génération..." : "Télécharger PDF"}</span>
          </button>
        </div>
      </div>

      {/* REPORT CONTENT */}
      <div ref={reportContentRef} className="max-w-5xl mx-auto px-4 md:px-8 py-8 bg-[#f5f6fa]">
        
        {/* TITLE CARD */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-light to-transparent rounded-bl-full -mr-16 -mt-16 opacity-50"></div>
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full bg-brand-dark text-white text-xs font-bold uppercase tracking-wide">{data.config.selectedType}</span>
                  <span className={`px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wide flex items-center gap-1 ${diffMode === 'strict' ? 'bg-red-500' : diffMode === 'benevolent' ? 'bg-green-500' : 'bg-blue-500'}`}>
                    <Shield size={10} fill="currentColor" /> {diffLabel}
                  </span>
                  <span className="text-gray-400 text-sm flex items-center gap-1"><Calendar size={14} /> {new Date().toLocaleDateString()}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-2">Analyse de Performance</h1>
                <p className="text-gray-600 max-w-2xl">{analysis.summary}</p>
              </div>
              
              {/* GLOBAL SCORE - FIXED SVG */}
              <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r={scoreRadius} stroke="#e5e7eb" strokeWidth="8" fill="transparent" />
                    <circle 
                      cx="50" cy="50" r={scoreRadius} 
                      stroke="#9a4db8" strokeWidth="8" fill="transparent" 
                      strokeDasharray={scoreCircumference} 
                      strokeDashoffset={scoreOffset} 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-bold text-brand-dark">{analysis.score}</span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold">/ 100</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500 font-medium uppercase tracking-wide">Score Global</div>
                  <div className={`font-bold text-lg ${analysis.score >= 70 ? 'text-green-600' : 'text-orange-500'}`}>
                    {analysis.score >= 80 ? 'Excellent' : analysis.score >= 60 ? 'Bon' : 'À améliorer'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI GRID */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* RADAR */}
          <div className="md:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <h3 className="font-bold text-brand-dark mb-4 flex items-center gap-2">
              <Target size={18} className="text-brand-violet" /> Compétences
            </h3>
            <div className="flex-1 min-h-[200px] relative">
              <canvas ref={radarChartRef}></canvas>
            </div>
          </div>

          {/* TONE ANALYSIS */}
          <div className="md:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-brand-dark mb-6 flex items-center gap-2">
              <Sparkles size={18} className="text-blue-500" /> Analyse du Ton
            </h3>
            <div className="space-y-6">
              {[
                { label: 'Confiance', value: analysis.tone.confidence, color: 'bg-blue-500' },
                { label: 'Clarté', value: analysis.tone.clarity, color: 'bg-teal-500' },
                { label: 'Positivité', value: analysis.tone.positivity, color: 'bg-purple-500' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 font-medium">{stat.label}</span>
                    <span className="text-brand-dark font-bold">{stat.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${stat.color}`} style={{ width: `${stat.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ACTION PLAN */}
          <div className="md:col-span-1 bg-gradient-to-br from-brand-dark to-brand-indigo rounded-2xl shadow-lg p-6 text-white">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Zap size={18} className="text-yellow-400" /> Plan d'Action
            </h3>
            <ul className="space-y-3">
              {analysis.action_plan.slice(0, 4).map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-sm text-blue-100">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* DETAILED COACHING (ACCORDION) */}
        <section className="mb-12">
          <h2 className="text-2xl font-display font-bold text-brand-dark mb-6 flex items-center gap-2">
            <BrainCircuit size={24} className="text-brand-violet" /> Coaching Détaillé
          </h2>
          <div className="space-y-4">
            {analysis.coaching_details.map((detail: any, index: number) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300">
                {/* Header */}
                <button 
                  onClick={() => setExpandedQuestion(expandedQuestion === index ? null : index)}
                  className={`w-full text-left p-5 flex items-center justify-between hover:bg-gray-50 transition-colors ${expandedQuestion === index ? 'bg-gray-50 border-b border-gray-100' : ''}`}
                >
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                      detail.score >= 8 ? 'bg-green-100 text-green-700' : detail.score >= 5 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {detail.score}/10
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">Question {index + 1}</p>
                      <h4 className="font-bold text-brand-dark truncate pr-4">{detail.question_summary}</h4>
                    </div>
                  </div>
                  {expandedQuestion === index ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                </button>

                {/* Content */}
                {expandedQuestion === index && (
                  <div className="p-6 grid md:grid-cols-2 gap-8 animate-fadeIn bg-white">
                    {/* Critique */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-red-500 font-bold text-sm uppercase tracking-wide">
                        <AlertTriangle size={16} /> Analyse Critique
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg border border-red-100 text-gray-700 text-sm leading-relaxed">
                        {detail.user_answer_critique}
                      </div>
                    </div>

                    {/* Improvement */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-green-600 font-bold text-sm uppercase tracking-wide">
                        <Award size={16} /> Suggestion Idéale (STAR)
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg border border-green-100 text-gray-800 text-sm leading-relaxed relative">
                        <div className="absolute top-2 right-2 opacity-10 text-green-500"><Star size={40} /></div>
                        {detail.better_answer_suggestion}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FULL TRANSCRIPT */}
        <section>
          <h2 className="text-xl font-bold text-brand-dark mb-4 text-gray-500">Historique complet de la conversation</h2>
          <div className="bg-gray-100 rounded-xl p-4 max-h-60 overflow-y-auto border border-gray-200 text-sm space-y-3">
            {data.messages.map((msg, i) => (
              <div key={i} className="flex gap-3">
                <span className={`font-bold text-xs w-16 uppercase flex-shrink-0 ${msg.sender === 'ai' ? 'text-brand-violet' : 'text-gray-500'}`}>
                  {msg.sender === 'ai' ? 'Recruteur' : 'Vous'}
                </span>
                <p className="text-gray-600">{msg.text}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
