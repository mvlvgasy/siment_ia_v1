
import React, { useState, useEffect } from 'react';
import { 
  Search, Clock, ChevronRight, ArrowLeft, Calendar, 
  User, Tag, Share2, Linkedin, Twitter, Mail, CheckCircle, ArrowUp, Copy, BookOpen
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

// --- TYPES ---
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  readTime: string;
  views: string;
  content?: React.ReactNode; // For the detailed view
}

interface BlogProps {
  onNavigateHome: () => void;
}

// --- CONTENT DATA ---
const BLOG_POSTS: BlogPost[] = [
  {
    id: 'soft-skills-2025',
    category: 'Soft Skills',
    title: "L'Intelligence Émotionnelle : Le 'Super-Pouvoir' des Candidats en 2025",
    excerpt: "Dans un monde de travail hybride, le QI ne suffit plus. Découvrez pourquoi l'adaptabilité et l'intelligence émotionnelle (QE) sont devenues les critères n°1 des recruteurs.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1600",
    author: { name: "Dr. Elena Salvi", role: "Psychologue Organisationnelle", avatar: "https://randomuser.me/api/portraits/women/68.jpg" },
    date: "28 Oct 2024",
    readTime: "7 min",
    views: "5.2k",
    content: (
      <>
        <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8 border-l-4 border-brand-violet pl-6 italic bg-brand-light/30 dark:bg-gray-800/50 p-4 rounded-r-lg">
          "On embauche pour les compétences techniques, on licencie pour le comportement." Ce vieil adage RH n'a jamais été aussi vrai qu'en 2025.
        </p>

        <p>
          Alors que l'IA automatise les tâches techniques, la valeur ajoutée de l'humain se déplace vers ce que la machine ne sait pas (encore) faire : 
          l'empathie, la gestion de conflits complexes et l'adaptabilité culturelle. C'est ce qu'on appelle le <strong>Quotient d'Adaptabilité (QA)</strong>.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-6 text-brand-dark dark:text-white">Pourquoi l'Intelligence Émotionnelle domine le marché ?</h2>
        <p>
          Le travail hybride a créé de nouveaux défis. Sans la proximité physique, les malentendus numériques explosent. 
          Un manager capable de "sentir" le désengagement d'une équipe à travers un écran Zoom vaut de l'or.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
          <li><strong>Communication Asynchrone :</strong> Savoir écrire avec tact sur Slack est une compétence critique.</li>
          <li><strong>Résilience :</strong> La capacité à rebondir après un échec sans perdre sa motivation.</li>
          <li><strong>Écoute Active :</strong> Comprendre le non-dit lors d'un entretien ou d'une réunion client.</li>
        </ul>

        <div className="my-10 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-8 rounded-xl border border-blue-100 dark:border-blue-800">
          <h3 className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold mt-0 text-xl">
            <Tag size={24} /> L'Astuce Siment.ai
          </h3>
          <p className="mb-0 mt-2 text-base">
            Lors de vos simulations d'entretien, ne vous contentez pas de donner la bonne réponse technique. 
            Utilisez des phrases comme <em>"J'ai remarqué que l'équipe était stressée, alors j'ai..."</em> ou <em>"J'ai pris le temps d'écouter le client pour comprendre son besoin émotionnel..."</em>. 
            Notre IA analyse ces marqueurs d'empathie dans votre score "Attitude".
          </p>
        </div>

        <h2 className="text-2xl font-bold mt-12 mb-6 text-brand-dark dark:text-white">Comment démontrer vos Soft Skills en entretien ?</h2>
        <p>
          Dire "je suis empathique" ne suffit pas. Vous devez le prouver par l'exemple. C'est là que la méthode STAR brille, mais avec un twist "émotionnel".
        </p>
        <p>
          Au lieu de dire "J'ai géré le conflit", dites : "J'ai invité mon collègue à prendre un café virtuel sans agenda, juste pour l'écouter. J'ai compris que sa résistance venait d'une peur de l'inconnu technique, pas d'une mauvaise volonté."
        </p>

        <h3 className="text-xl font-bold mt-8 mb-4 text-brand-dark dark:text-white">Les 3 Piliers à travailler</h3>
        <ol className="list-decimal pl-6 space-y-4 mt-4">
          <li><strong>La Conscience de Soi :</strong> Connaître ses triggers de stress.</li>
          <li><strong>L'Autorégulation :</strong> Rester calme quand la tech plante en démo.</li>
          <li><strong>La Motivation Intrinsèque :</strong> Montrer de la passion au-delà du salaire.</li>
        </ol>
      </>
    )
  },
  {
    id: 'ai-recrutement',
    category: 'IA & Recrutement',
    title: "Comment l'IA transforme le processus de recrutement en 2025",
    excerpt: "Découvrez comment les technologies d'intelligence artificielle révolutionnent les méthodes de recrutement, du screening initial aux entretiens automatisés.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1600",
    author: { name: "Marie Dubois", role: "HR Tech Expert", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
    date: "15 Oct 2024",
    readTime: "8 min",
    views: "2.4k"
  },
  {
    id: 'pieges-entretien',
    category: 'Préparation entretien',
    title: "10 questions pièges en entretien et comment y répondre",
    excerpt: "Ne vous laissez plus surprendre. Analyse détaillée des questions comportementales les plus difficiles et stratégies pour les tourner à votre avantage.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1600",
    author: { name: "Thomas L.", role: "Coach Carrière", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
    date: "12 Oct 2024",
    readTime: "6 min",
    views: "1.8k"
  },
  {
    id: 'tech-interview-guide',
    category: 'Questions techniques',
    title: "Guide complet: préparer un entretien technique développeur",
    excerpt: "Architecture, Algorithmes, System Design... La checklist ultime pour réussir vos entretiens techniques chez les GAFAM.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1600",
    author: { name: "Alex M.", role: "Senior Engineer", avatar: "https://randomuser.me/api/portraits/men/86.jpg" },
    date: "01 Oct 2024",
    readTime: "12 min",
    views: "3.1k"
  },
  {
    id: 'success-story-google',
    category: 'Success stories',
    title: "Comment Marie a décroché son poste chez Google après 3 refus",
    excerpt: "Un témoignage inspirant sur la persévérance, l'apprentissage de l'échec et l'importance de la préparation ciblée.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1600",
    author: { name: "Marie L.", role: "Product Manager", avatar: "https://randomuser.me/api/portraits/women/12.jpg" },
    date: "28 Sep 2024",
    readTime: "10 min",
    views: "4.5k"
  }
];

const CATEGORIES = ["Tous les articles", "Préparation entretien", "Questions techniques", "Soft Skills", "Success stories", "IA & Recrutement"];

// --- ARTICLE VIEW COMPONENT (EXTRACTED TO AVOID RE-RENDERS) ---
const ArticleView = ({ post, onBack, onNavigateHome }: { post: BlogPost, onBack: () => void, onNavigateHome: () => void }) => {
  // Scroll to top instantly when component mounts (only once)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="animate-fadeIn min-h-screen bg-white dark:bg-gray-900">
      
      {/* STICKY HEADER NAVIGATION FOR ARTICLE */}
      <div className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all">
         <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-brand-violet dark:hover:text-brand-teal transition-colors font-medium px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <ArrowLeft size={20} /> <span className="hidden md:inline">Retour aux articles</span>
            </button>
            <div className="flex gap-2">
               <button className="p-2 text-gray-500 hover:text-brand-violet rounded-full hover:bg-gray-100 dark:hover:bg-gray-800" title="Partager">
                 <Share2 size={20} />
               </button>
            </div>
         </div>
      </div>

      {/* HERO SECTION */}
      <div className="relative w-full overflow-hidden h-[50vh] min-h-[400px]">
         <img 
           src={post.image} 
           alt={post.title} 
           className="w-full h-full object-cover object-center" 
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
         <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white container mx-auto">
            <div className="max-w-4xl">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-violet text-white text-xs font-bold uppercase tracking-wide mb-4 shadow-lg">
                {post.category}
              </span>
              <h1 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-6 drop-shadow-lg">
                {post.title}
              </h1>
              <div className="flex items-center gap-6 text-sm md:text-base text-white/90 font-medium">
                 <div className="flex items-center gap-3">
                    <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full border-2 border-white shadow-md" />
                    <span>{post.author.name}</span>
                 </div>
                 <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                 <span className="flex items-center gap-2"><Clock size={16} /> {post.readTime} de lecture</span>
              </div>
            </div>
         </div>
      </div>

      {/* CONTENT LAYOUT WITH STICKY SIDEBAR */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           
           {/* LEFT SIDEBAR (SOCIAL) - STICKY */}
           <aside className="hidden lg:block col-span-1">
              <div className="sticky top-24 flex flex-col gap-6 items-center">
                 {/* Corrected vertical writing mode */}
                 <div className="text-xs font-bold text-gray-400 uppercase tracking-widest [writing-mode:vertical-rl] rotate-180 mb-2">Partager</div>
                 <button className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-center text-gray-500 hover:text-[#0077b5] hover:border-[#0077b5] hover:scale-110 transition-all"><Linkedin size={18}/></button>
                 <button className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-center text-gray-500 hover:text-black dark:hover:text-white hover:border-black hover:scale-110 transition-all"><Twitter size={18}/></button>
                 <button className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-center text-gray-500 hover:text-brand-violet hover:border-brand-violet hover:scale-110 transition-all"><Copy size={18}/></button>
              </div>
           </aside>

           {/* MAIN CONTENT */}
           <article className="col-span-1 lg:col-span-8">
              <div className="prose prose-lg dark:prose-invert prose-headings:font-display prose-headings:font-bold prose-headings:text-brand-dark dark:prose-headings:text-white prose-a:text-brand-violet hover:prose-a:text-brand-midViolet prose-img:rounded-2xl max-w-none">
                 {post.content ? post.content : (
                   <>
                     <p className="lead text-xl text-gray-600 dark:text-gray-300 mb-8 border-l-4 border-brand-violet pl-6 italic">
                       {post.excerpt}
                     </p>
                     <p>
                       Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                       Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                     </p>
                     <h2>1. Comprendre les enjeux</h2>
                     <p>
                       Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                       Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                     </p>
                     <img 
                       src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" 
                       alt="Illustration article" 
                       className="rounded-xl shadow-lg my-8 w-full" 
                     />
                     <h2>2. La stratégie gagnante</h2>
                     <p>
                       Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
                     </p>
                   </>
                 )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
                {['Recrutement', 'Carrière', 'Conseils', '2025'].map(tag => (
                  <span key={tag} className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium hover:bg-brand-violet hover:text-white transition-colors cursor-pointer">
                    #{tag}
                  </span>
                ))}
              </div>
           </article>

           {/* RIGHT SIDEBAR (AUTHOR) - STICKY */}
           <aside className="col-span-1 lg:col-span-3">
              <div className="sticky top-24 space-y-8">
                 <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">À propos de l'auteur</h3>
                    <div className="flex flex-col items-center text-center">
                       <img src={post.author.avatar} alt={post.author.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-white dark:ring-gray-700 shadow-sm mb-4" />
                       <h4 className="font-bold text-brand-dark dark:text-white text-lg">{post.author.name}</h4>
                       <p className="text-brand-violet text-sm font-medium mb-3">{post.author.role}</p>
                       <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                         Expert passionné par l'évolution du monde du travail et l'impact de la technologie sur les relations humaines.
                       </p>
                       <button className="text-sm font-bold text-brand-dark dark:text-white hover:text-brand-violet underline">
                         Voir tous ses articles
                       </button>
                    </div>
                 </div>

                 <div className="bg-brand-violet/5 dark:bg-gray-800 rounded-2xl p-6 border border-brand-violet/10 dark:border-gray-700">
                    <h3 className="font-bold text-brand-dark dark:text-white mb-2">Vous aimez cet article ?</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Inscrivez-vous à la newsletter pour ne rien manquer.</p>
                    <input type="email" placeholder="Votre email" className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 dark:bg-gray-700 mb-2 text-sm" />
                    <button className="w-full bg-brand-dark text-white text-sm font-bold py-2 rounded-lg hover:bg-brand-violet transition-colors">S'inscrire</button>
                 </div>
              </div>
           </aside>
        </div>
      </div>

      {/* READ NEXT */}
      <section className="bg-gray-50 dark:bg-gray-900 py-16 border-t border-gray-200 dark:border-gray-800">
         <div className="container mx-auto px-4">
            <h3 className="font-display font-bold text-2xl text-brand-dark dark:text-white mb-8">À lire ensuite</h3>
            <div className="grid md:grid-cols-3 gap-8">
               {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3).map(related => (
                  <div key={related.id} className="group cursor-pointer bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                     <div className="h-48 overflow-hidden">
                        <img src={related.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={related.title} />
                     </div>
                     <div className="p-5">
                        <p className="text-xs font-bold text-brand-violet uppercase mb-2">{related.category}</p>
                        <h4 className="font-bold text-brand-dark dark:text-white mb-2 group-hover:text-brand-violet transition-colors line-clamp-2">{related.title}</h4>
                        <div className="text-xs text-gray-500">{related.readTime} de lecture</div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export const Blog: React.FC<BlogProps> = ({ onNavigateHome }) => {
  const [activeCategory, setActiveCategory] = useState("Tous les articles");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // --- FILTER LOGIC ---
  const filteredPosts = BLOG_POSTS.filter(post => {
    // If search query is present, we perform a global search (ignoring category)
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q);
    }
    // Otherwise, filter by category
    return activeCategory === "Tous les articles" || post.category === activeCategory;
  });

  const featuredPost = filteredPosts.find(p => p.id === 'soft-skills-2025') || filteredPosts[0];
  // If searching, we show everything in the grid, don't hide the "featured" one from results
  const gridPosts = searchQuery ? filteredPosts : filteredPosts.filter(p => p.id !== featuredPost?.id);

  // --- SCROLL TO TOP LOGIC ---
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- LISTING VIEW ---
  if (selectedPost) {
    return (
      <ArticleView 
        post={selectedPost} 
        onBack={() => setSelectedPost(null)} 
        onNavigateHome={onNavigateHome}
      />
    );
  }

  return (
    <div className="bg-[#f5f6fa] dark:bg-gray-900 min-h-screen font-sans transition-colors duration-300">
      
      {/* HERO SECTION */}
      <section className="relative bg-white dark:bg-gray-800 py-20 md:py-28 border-b border-gray-100 dark:border-gray-700 overflow-hidden">
         {/* Decorative Background - Centered & Professional */}
         <div className="absolute inset-0 z-0">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0,rgba(154,77,184,0.05),transparent_70%)]"></div>
             <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-light/50 to-transparent dark:from-gray-700/10"></div>
             <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-t from-brand-light/50 to-transparent dark:from-gray-700/10"></div>
             {/* Subtle Grid */}
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
         </div>
         
         <div className="container mx-auto px-4 relative z-10">
            {/* Added width="100%" to ScrollReveal to ensure centering works properly */}
            <ScrollReveal width="100%">
              <div className="max-w-5xl mx-auto text-center">
                  <span className="inline-block py-1 px-3 rounded-full bg-brand-dark/5 dark:bg-white/10 text-brand-dark dark:text-white text-xs font-bold uppercase tracking-widest mb-6 border border-brand-dark/10 dark:border-white/10">
                    Ressources & Carrière
                  </span>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark via-brand-violet to-brand-teal">
                      Blog Siment.ai
                    </span>
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                    Boostez votre carrière avec nos conseils d'experts, analyses de marché et guides pratiques pour réussir vos entretiens.
                  </p>
                  
                  {/* Search Bar - Centered */}
                  <div className="relative max-w-2xl mx-auto group">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                          <Search size={22} className="text-gray-400 group-focus-within:text-brand-violet transition-colors" />
                      </div>
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Rechercher un article, un sujet, une compétence..." 
                        className="w-full pl-14 pr-4 py-5 rounded-2xl border border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-brand-violet focus:ring-4 focus:ring-brand-violet/10 outline-none transition-all shadow-lg shadow-gray-200/50 dark:shadow-none text-lg"
                      />
                  </div>

                  {/* Quick Tags under Search */}
                  <div className="flex flex-wrap justify-center gap-3 mt-8 text-sm text-gray-500">
                     <span>Populaire :</span>
                     {['Soft Skills', 'Salaire', 'LinkedIn', 'GAFAM'].map(tag => (
                       <button key={tag} onClick={() => setSearchQuery(tag)} className="hover:text-brand-violet underline decoration-brand-violet/30 hover:decoration-brand-violet transition-all">
                         {tag}
                       </button>
                     ))}
                  </div>
              </div>
            </ScrollReveal>
         </div>
      </section>

      {/* FILTERS SECTION */}
      <section className="sticky top-[72px] z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-700 shadow-sm py-4">
        <div className="container mx-auto px-4">
           <div className="flex items-center justify-center md:justify-between gap-4">
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar mask-gradient-right max-w-full md:max-w-none justify-start md:justify-center">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); setSearchQuery(""); }} // Reset search when clicking category
                    className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeCategory === cat && !searchQuery
                        ? 'bg-brand-violet text-white shadow-md shadow-brand-violet/25 scale-105'
                        : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="hidden lg:block border-l border-gray-200 pl-4">
                 <select className="bg-transparent text-sm font-medium text-gray-600 dark:text-gray-300 focus:outline-none cursor-pointer">
                   <option>Plus récents</option>
                   <option>Plus populaires</option>
                 </select>
              </div>
           </div>
        </div>
      </section>

      {/* CONTENT GRID */}
      <div className="container mx-auto px-4 py-12">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Aucun article ne correspond à votre recherche.</p>
            <button onClick={() => { setSearchQuery(""); setActiveCategory("Tous les articles"); }} className="mt-4 text-brand-violet font-medium hover:underline">Réinitialiser les filtres</button>
          </div>
        ) : (
          <div className="space-y-12">
            
            {/* FEATURED POST (Only if no specific search & first page) */}
            {activeCategory === "Tous les articles" && !searchQuery && featuredPost && (
              <ScrollReveal width="100%">
                <div 
                  onClick={() => setSelectedPost(featuredPost)}
                  className="group bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 grid md:grid-cols-2 gap-0 relative max-w-6xl mx-auto"
                >
                  <div className="h-64 md:h-auto overflow-hidden relative">
                     <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:bg-none"></div>
                     <div className="absolute bottom-4 left-4 md:hidden text-white font-bold drop-shadow-md">
                        À la une
                     </div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center relative">
                    <span className="hidden md:inline-block w-fit px-3 py-1 rounded-full bg-brand-violet/10 dark:bg-brand-violet/20 text-brand-violet dark:text-brand-midViolet text-xs font-bold uppercase tracking-wide mb-4">
                      À la une • {featuredPost.category}
                    </span>
                    <h2 className="font-display font-bold text-2xl md:text-3xl lg:text-4xl text-brand-dark dark:text-white mb-4 group-hover:text-brand-violet transition-colors leading-tight">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 text-lg leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-6">
                       <div className="flex items-center gap-3">
                         <img src={featuredPost.author.avatar} alt={featuredPost.author.name} className="w-10 h-10 rounded-full object-cover border border-gray-100 dark:border-gray-600" />
                         <div>
                           <p className="text-sm font-bold text-brand-dark dark:text-white">{featuredPost.author.name}</p>
                           <p className="text-xs text-gray-500 dark:text-gray-400">{featuredPost.date} • {featuredPost.readTime}</p>
                         </div>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center text-brand-dark dark:text-white group-hover:bg-brand-violet group-hover:text-white transition-colors">
                         <ArrowUp className="rotate-45" size={20} />
                       </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* GRID POSTS */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {(activeCategory === "Tous les articles" && !searchQuery ? gridPosts : filteredPosts).map((post, idx) => (
                <ScrollReveal key={post.id} delay={idx * 0.1}>
                  <div 
                    onClick={() => setSelectedPost(post)}
                    className="group h-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
                  >
                    <div className="h-56 overflow-hidden relative">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute top-4 left-4">
                         <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-brand-dark text-xs font-bold shadow-sm">
                           {post.category}
                         </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display font-bold text-xl text-brand-dark dark:text-white mb-3 group-hover:text-brand-violet transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-1 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-50 dark:border-gray-700">
                         <div className="flex items-center gap-2">
                           <img src={post.author.avatar} alt="" className="w-6 h-6 rounded-full" />
                           <span>{post.author.name}</span>
                         </div>
                         <div className="flex items-center gap-3">
                           <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                           <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                         </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Load More Trigger */}
            {!searchQuery && (
              <div className="text-center pt-8">
                 <button className="px-8 py-3 rounded-xl border border-brand-violet text-brand-violet hover:bg-brand-violet hover:text-white transition-all font-medium">
                   Charger plus d'articles
                 </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* NEWSLETTER SECTION */}
      <section className="bg-gradient-to-r from-brand-dark to-brand-violet py-20 mt-12">
         <div className="container mx-auto px-4">
            <ScrollReveal width="100%">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-16 border border-white/10 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden max-w-6xl mx-auto">
                 {/* Decorative */}
                 <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-teal/20 rounded-full blur-3xl"></div>
                 
                 <div className="md:w-1/2 relative z-10">
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Restez informé</h2>
                    <p className="text-blue-100 text-lg mb-8">
                      Recevez nos conseils d'experts, analyses de tendances et accès anticipé aux nouvelles fonctionnalités directement dans votre boîte mail.
                    </p>
                    <ul className="space-y-3">
                       {['Conseils personnalisés hebdomadaires', 'Analyses de marché exclusives', 'Invitations aux webinaires'].map((item, i) => (
                         <li key={i} className="flex items-center gap-3 text-white/90">
                           <div className="w-5 h-5 rounded-full bg-brand-teal flex items-center justify-center text-brand-dark">
                             <CheckCircle size={12} strokeWidth={3} />
                           </div>
                           {item}
                         </li>
                       ))}
                    </ul>
                 </div>

                 <div className="md:w-1/2 w-full relative z-10 bg-white/5 p-6 rounded-2xl border border-white/10">
                    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
                       <div>
                         <label className="block text-white text-sm font-bold mb-2">Adresse email professionnelle</label>
                         <input type="email" placeholder="votre@email.com" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all" />
                       </div>
                       <button className="w-full py-3 rounded-xl bg-white text-brand-violet font-bold hover:bg-brand-light transition-colors">
                         S'abonner gratuitement
                       </button>
                       <p className="text-xs text-center text-white/40 mt-2">
                         Nous respectons votre vie privée. Désabonnement possible à tout moment.
                       </p>
                    </form>
                 </div>
              </div>
            </ScrollReveal>
         </div>
      </section>

      {/* BACK TO TOP */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-center text-brand-violet z-40 transition-all duration-300 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ArrowUp size={24} />
      </button>

    </div>
  );
};
