import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Wallet,
  TrendingUp,
  FileText,
  CreditCard,
  Shield,
  Building,
  Award,
  Sparkles,
  Brain,
  MessageSquare,
  Compass,
  HelpCircle,
  RefreshCw,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Calendar,
  Flame,
  RotateCcw,
  Check,
  Lock,
  ArrowLeft,
  ChevronDown,
  Info,
  Loader2,
  Send
} from "lucide-react";
import {
  learningTopics,
  dailyTips,
  assessmentQuestions,
  flashcards
} from "./data";
import {
  LearningTopic,
  DailyTip,
  AssessmentQuestion,
  Flashcard,
  AssessmentResult,
  CategoryInsight,
  ChatMessage,
  NewsDecodeResult
} from "./types";

const memoryStorage: { [key: string]: string } = {};
const safeStorage = {
  getItem: (key: string): string | null => {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      console.warn("Storage access denied or unavailable:", e);
      return memoryStorage[key] || null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      console.warn("Storage access denied or unavailable:", e);
      memoryStorage[key] = value;
    }
  }
};

export default function App() {
  // Tabs: 'learn' | 'health' | 'quiz' | 'coach' | 'news'
  const [activeTab, setActiveTab] = useState<string>("learn");

  // Learning map states
  const [selectedTopicId, setSelectedTopicId] = useState<string>("budgeting");
  const [viewingTopicDetail, setViewingTopicDetail] = useState<boolean>(true);

  // Daily Tip state
  const [currentTip, setCurrentTip] = useState<DailyTip>(dailyTips[0]);
  const [tipDeepDive, setTipDeepDive] = useState<string | null>(null);
  const [loadingTipDeepDive, setLoadingTipDeepDive] = useState<boolean>(false);

  // Health Check assessment states
  const [healthAnswers, setHealthAnswers] = useState<{ [key: string]: number }>({});
  const [healthQuestionIndex, setHealthQuestionIndex] = useState<number>(0);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [completedHealthCheck, setCompletedHealthCheck] = useState<boolean>(false);

  // Flashcard states
  const [selectedQuizCategory, setSelectedQuizCategory] = useState<string>("budgeting");
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [quizWrongQuestions, setQuizWrongQuestions] = useState<number[]>([]); // indexes of wrong questions
  const [isRetryingWrongOnly, setIsRetryingWrongOnly] = useState<boolean>(false);
  const [retryIndices, setRetryIndices] = useState<number[]>([]);
  const [quizStreak, setQuizStreak] = useState<number>(0);

  // Coach states
  const [coachChat, setCoachChat] = useState<ChatMessage[]>([]);
  const [coachInput, setCoachInput] = useState<string>("");
  const [loadingCoach, setLoadingCoach] = useState<boolean>(false);

  // News decoder states
  const [newsInput, setNewsInput] = useState<string>("");
  const [newsResult, setNewsResult] = useState<NewsDecodeResult | null>(null);
  const [loadingNews, setLoadingNews] = useState<boolean>(false);
  const [newsError, setNewsError] = useState<string | null>(null);

  // General Notification / Error alerts
  const [globalError, setGlobalError] = useState<string | null>(null);

  // On mount, load streak from localStorage and choose a tip based on the day of the month
  useEffect(() => {
    // 1. Get streak
    const savedStreak = safeStorage.getItem("financIQ_quiz_streak");
    if (savedStreak) {
      setQuizStreak(parseInt(savedStreak, 10));
    }

    // 2. Daily tip rotation
    const day = new Date().getDate();
    const tipIndex = day % dailyTips.length;
    setCurrentTip(dailyTips[tipIndex]);

    // 3. Welcome messages from coach
    setCoachChat([
      {
        id: "welcome-1",
        role: "model",
        content: "Hello! I am your FinancIQ coach. FinancIQ is designed to make personal finance feel approachable, comfortable, and simple. Whether you want to master budgeting, start investing, understand credit cards, or explore loans, I am here to help you without any judgment or confusing jargon. Ask me anything, or click one of the suggested prompts below to get started!",
        timestamp: new Date()
      }
    ]);
  }, []);

  // Handler to get Daily Tip Deep Dive from API
  const handleGoDeeper = async (tip: DailyTip) => {
    setLoadingTipDeepDive(true);
    setTipDeepDive(null);
    setGlobalError(null);
    try {
      const response = await fetch("/api/tip/go-deeper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: tip.title, summary: tip.summary }),
      });
      if (!response.ok) {
        throw new Error("Failed to load a deeper explanation. Please make sure GEMINI_API_KEY is configured.");
      }
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setTipDeepDive(data.content);
    } catch (err: any) {
      setGlobalError(err.message || "An unexpected error occurred");
    } finally {
      setLoadingTipDeepDive(false);
    }
  };

  // Handler for custom news decoding
  const handleDecodeNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsInput.trim()) return;
    setLoadingNews(true);
    setNewsResult(null);
    setNewsError(null);
    try {
      const response = await fetch("/api/news/decode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newsInput }),
      });
      if (!response.ok) {
        throw new Error("Could not decode the news. Please ensure GEMINI_API_KEY is set up in Secrets.");
      }
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setNewsResult(data);
    } catch (err: any) {
      setNewsError(err.message || "Could not connect to decoding engine.");
    } finally {
      setLoadingNews(false);
    }
  };

  // Chat with the coach
  const handleAskCoach = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    const userMsg: ChatMessage = {
      id: "msg-" + Date.now() + "-user",
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };
    const updatedChat = [...coachChat, userMsg];
    setCoachChat(updatedChat);
    setCoachInput("");
    setLoadingCoach(true);

    try {
      // Map history to the required Express endpoint schema
      const messagesPayload = updatedChat.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch("/api/coach/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messagesPayload }),
      });

      if (!response.ok) {
        throw new Error("The coach is offline right now. Please check if GEMINI_API_KEY is configured.");
      }

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setCoachChat((prev) => [
        ...prev,
        {
          id: "msg-" + Date.now() + "-model",
          role: "model",
          content: data.reply,
          timestamp: new Date(),
        },
      ]);
    } catch (err: any) {
      setCoachChat((prev) => [
        ...prev,
        {
          id: "msg-" + Date.now() + "-error",
          role: "model",
          content: `⚠️ Oops! I had trouble connecting to my knowledge base. Error: ${err.message}. Please verify your API Key setup!`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoadingCoach(false);
    }
  };

  // Health Check logic
  const handleAnswerQuestion = (score: number) => {
    const question = assessmentQuestions[healthQuestionIndex];
    setHealthAnswers((prev) => ({ ...prev, [question.id]: score }));

    if (healthQuestionIndex < assessmentQuestions.length - 1) {
      setHealthQuestionIndex(healthQuestionIndex + 1);
    } else {
      // Finish and compute results
      const finalAnswers = { ...healthAnswers, [question.id]: score };
      computeAssessmentResults(finalAnswers);
    }
  };

  const computeAssessmentResults = (answers: { [key: string]: number }) => {
    // Categories are: spending, savings, debt, future
    let spendingScore = 0;
    let savingsScore = 0;
    let debtScore = 0;
    let futureScore = 0;

    assessmentQuestions.forEach((q) => {
      const score = answers[q.id] || 0;
      if (q.category === "spending") spendingScore += score;
      if (q.category === "savings") savingsScore += score;
      if (q.category === "debt") debtScore += score;
      if (q.category === "future") futureScore += score;
    });

    const totalScore = Math.round(spendingScore + savingsScore + debtScore + futureScore);

    const makeInsight = (category: "spending" | "savings" | "debt" | "future", score: number): CategoryInsight => {
      let status: "excellent" | "moderate" | "needs_work" = "moderate";
      let insight = "";

      if (score >= 20) {
        status = "excellent";
        if (category === "spending") insight = "Outstanding! You keep close alignment between your expenditures and your personal values, minimizing impulsive buys.";
        if (category === "savings") insight = "Excellent job! You are utilizing high-yield options and keeping your emergency cushion completely resilient.";
        if (category === "debt") insight = "Superb! You treat credit card bills as transactions rather than loans, preserving your monthly cash flow.";
        if (category === "future") insight = "Great momentum! You are capitalizing on automatic investment routines and compound returns early.";
      } else if (score >= 12) {
        status = "moderate";
        if (category === "spending") insight = "Good awareness, but you occasionally experience minor budget drift or non-essential impulse spending.";
        if (category === "savings") insight = "You have savings, but it might be laying dormant in low-yield traditional accounts or lacking a dedicated emergency label.";
        if (category === "debt") insight = "You are paying bills on time, but carrying occasional credit balances that drain interest.";
        if (category === "future") insight = "You want to invest, but friction, over-choice, or slight fear is holding you back from automation.";
      } else {
        status = "needs_work";
        if (category === "spending") insight = "Your spending is mostly reactive, which creates anxiety. Creating soft, visual envelopes will give you fast relief.";
        if (category === "savings") insight = "You lack a clear peace-of-mind cushion. Even a micro-savings target of $500 will make unexpected events far less scary.";
        if (category === "debt") insight = "High-interest balances or loan stress is acting as a heavy anchor on your wealth. Let's make an active payoff plan.";
        if (category === "future") insight = "You're heavily focused on today's urgent costs. We need to introduce tiny, invisible automatic micro-investing habits.";
      }

      return {
        categoryName: category === "spending" ? "Spending Habits" : category === "savings" ? "Savings Cushion" : category === "debt" ? "Debt Management" : "Future Planning",
        score,
        maxScore: 25,
        insight,
        status
      };
    };

    const results: AssessmentResult = {
      totalScore,
      categories: {
        spending: makeInsight("spending", spendingScore),
        savings: makeInsight("savings", savingsScore),
        debt: makeInsight("debt", debtScore),
        future: makeInsight("future", futureScore)
      },
      recommendations: []
    };

    // Calculate dynamic recommendations based on weakest areas
    const categoryScores = [
      { id: "budgeting", score: spendingScore },
      { id: "savings", score: savingsScore },
      { id: "loans", score: debtScore },
      { id: "investing", score: futureScore }
    ];

    // Sort by lowest score
    categoryScores.sort((a, b) => a.score - b.score);

    // Recommend the weakest 2 topics
    results.recommendations = [categoryScores[0].id, categoryScores[1].id];
    // Add tax or banking as a third helper if the score is mediocre
    if (futureScore < 18) {
      results.recommendations.push("taxes");
    } else {
      results.recommendations.push("banking");
    }

    // Limit to top 3 recommendations
    results.recommendations = Array.from(new Set(results.recommendations)).slice(0, 3);

    setAssessmentResult(results);
    setCompletedHealthCheck(true);
  };

  const handleResetHealthCheck = () => {
    setHealthAnswers({});
    setHealthQuestionIndex(0);
    setAssessmentResult(null);
    setCompletedHealthCheck(false);
  };

  // Flashcard Quiz logic
  const activeQuizCards = flashcards[selectedQuizCategory] || [];

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentCardIndex(0);
    setFlipped(false);
    setUserAnswers({});
    setQuizCompleted(false);
    setQuizWrongQuestions([]);
    setIsRetryingWrongOnly(false);
    setRetryIndices([]);
  };

  const handleAnswerQuizQuestion = (selectedOption: string) => {
    if (flipped) return; // Prevent multiple answers before next

    // Record answer
    const currentCardRealIndex = isRetryingWrongOnly ? retryIndices[currentCardIndex] : currentCardIndex;
    setUserAnswers((prev) => ({ ...prev, [currentCardRealIndex]: selectedOption }));
    setFlipped(true);
  };

  const handleNextQuizCard = () => {
    setFlipped(false);
    if (currentCardIndex < (isRetryingWrongOnly ? retryIndices.length : activeQuizCards.length) - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      // Calculate wrong questions
      const wrong: number[] = [];
      const cardsToEvaluate = isRetryingWrongOnly ? retryIndices : Array.from({ length: activeQuizCards.length }, (_, i) => i);

      cardsToEvaluate.forEach((index) => {
        if (userAnswers[index] !== activeQuizCards[index].correctAnswer) {
          wrong.push(index);
        }
      });

      setQuizWrongQuestions(wrong);
      setQuizCompleted(true);

      // Handle daily streak logic
      if (wrong.length === 0 || (isRetryingWrongOnly && wrong.length === 0)) {
        updateQuizStreak();
      }
    }
  };

  const updateQuizStreak = () => {
    const todayStr = new Date().toISOString().split("T")[0];
    const lastQuizDate = safeStorage.getItem("financIQ_last_quiz_date");
    let newStreak = 1;

    if (lastQuizDate) {
      const lastDate = new Date(lastQuizDate);
      const today = new Date(todayStr);
      const diffTime = Math.abs(today.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 1) {
        // consecutive day or same day
        const savedStreak = safeStorage.getItem("financIQ_quiz_streak");
        const parsedStreak = savedStreak ? parseInt(savedStreak, 10) : 0;
        newStreak = diffDays === 0 ? parsedStreak : parsedStreak + 1;
      }
    }

    safeStorage.setItem("financIQ_quiz_streak", newStreak.toString());
    safeStorage.setItem("financIQ_last_quiz_date", todayStr);
    setQuizStreak(newStreak);
  };

  const handleRetryWrongOnly = () => {
    if (quizWrongQuestions.length === 0) return;
    setRetryIndices([...quizWrongQuestions]);
    setIsRetryingWrongOnly(true);
    setCurrentCardIndex(0);
    setFlipped(false);
    setQuizCompleted(false);
    // Keep answers of correct ones, reset answers of wrong ones
    const preservedAnswers = { ...userAnswers };
    quizWrongQuestions.forEach((idx) => {
      delete preservedAnswers[idx];
    });
    setUserAnswers(preservedAnswers);
  };

  const handleJumpToTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setViewingTopicDetail(true);
    setActiveTab("learn");
    // Scroll to learning detail
    setTimeout(() => {
      const element = document.getElementById("learning-detail-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#F5F2F9] text-[#31273B] flex flex-col selection:bg-[#EDE5F5] selection:text-[#593E7D]" id="financIQ-root">
      
      {/* HEADER / NAVIGATION */}
      <header className="border-b-2 border-[#E4DAF0] bg-[#F5F2F9]/90 backdrop-blur-md sticky top-0 z-50 transition-all duration-200" id="financIQ-header">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-[#EDE5F5] text-[#593E7D] rounded-2xl border-2 border-[#D3C5E3] shadow-xs flex items-center justify-center transform -rotate-2">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-[#31273B] font-serif leading-none">FinancIQ</h1>
              <p className="text-xs text-[#817393] font-medium tracking-wide mt-1 italic">Your cozy, bookish financial companion</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-1.5 bg-[#E4DAF0]/60 p-1.5 rounded-2xl border-2 border-[#C7B9DB]">
            <button
              id="nav-learn"
              onClick={() => setActiveTab("learn")}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "learn"
                  ? "bg-[#593E7D] text-white shadow-xs"
                  : "text-[#685C77] hover:text-[#31273B] hover:bg-[#F5F2F9]"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Learning Map</span>
            </button>

            <button
              id="nav-health"
              onClick={() => setActiveTab("health")}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "health"
                  ? "bg-[#593E7D] text-white shadow-xs"
                  : "text-[#685C77] hover:text-[#31273B] hover:bg-[#F5F2F9]"
              }`}
            >
              <HeartCheckIcon className="w-4 h-4" />
              <span>Health Check</span>
            </button>

            <button
              id="nav-quiz"
              onClick={() => setActiveTab("quiz")}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "quiz"
                  ? "bg-[#593E7D] text-white shadow-xs"
                  : "text-[#685C77] hover:text-[#31273B] hover:bg-[#F5F2F9]"
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Flashcard Quiz</span>
            </button>

            <button
              id="nav-coach"
              onClick={() => setActiveTab("coach")}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "coach"
                  ? "bg-[#593E7D] text-white shadow-xs"
                  : "text-[#685C77] hover:text-[#31273B] hover:bg-[#F5F2F9]"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask Coach</span>
            </button>

            <button
              id="nav-news"
              onClick={() => setActiveTab("news")}
              className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === "news"
                  ? "bg-[#593E7D] text-white shadow-xs"
                  : "text-[#685C77] hover:text-[#31273B] hover:bg-[#F5F2F9]"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>News Decoder</span>
            </button>
          </nav>
        </div>
      </header>

      {/* CORE WRAPPER */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8" id="financIQ-main">
        
        {/* GLOBAL ERRORS / NOTIFICATIONS (E.G. MISSING API KEY) */}
        {globalError && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 flex items-start gap-3 shadow-sm animate-fade-in" id="global-error">
            <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-sm">A Note from Your Coach</h4>
              <p className="text-xs text-amber-800 mt-1">{globalError}</p>
            </div>
            <button 
              onClick={() => setGlobalError(null)} 
              className="text-xs text-amber-600 hover:text-amber-900 font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* ========================================================
            TAB 1: MAIN PAGE - LEARNING MAP & DAILY FINANCE TIP
            ======================================================== */}
        {activeTab === "learn" && (
          <div className="space-y-10 animate-fade-in" id="tab-learn-view">
            
            {/* HERO BANNER & DAILY TIP SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              <div className="lg:col-span-7 flex">
                <div className="bg-[#EDE5F5]/60 rounded-3xl p-8 border-2 border-[#D3C5E3] shadow-xs flex flex-col justify-between w-full">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white text-[#593E7D] border-2 border-[#D3C5E3] rounded-full text-xs font-bold mb-4">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Warm Welcome</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-[#31273B] font-serif tracking-tight leading-tight">
                      Let's make money feel simple, warm, and natural.
                    </h2>
                    <p className="text-[#4F445C] mt-4 text-sm md:text-base leading-relaxed font-medium">
                      No cold dashboards or aggressive targets. Just gentle guidance, interactive paths, and high-quality chat coaching to discover your financial peace of mind.
                    </p>
                  </div>
                  
                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <button
                      onClick={() => setActiveTab("health")}
                      className="px-6 py-3 bg-[#593E7D] text-white hover:bg-[#4A316E] font-bold rounded-2xl shadow-xs transition-all flex items-center gap-2 text-xs border-b-4 border-[#2C1A3F] active:border-b-0 active:translate-y-[4px]"
                    >
                      <span>Financial Health Check</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveTab("quiz")}
                      className="px-6 py-3 bg-white text-[#31273B] hover:bg-[#F5F2F9] font-bold rounded-2xl border-2 border-[#E4DAF0] border-b-4 border-[#C8BADB] active:border-b-2 active:translate-y-[2px] transition-all text-xs"
                    >
                      Try Flashcards
                    </button>
                  </div>
                </div>
              </div>

              {/* DAILY FINANCE TIP PANEL */}
              <div className="lg:col-span-5 flex">
                <div className="bg-white rounded-3xl p-7 border-2 border-[#E4DAF0] bg-gradient-to-br from-[#EDE5F5]/20 to-transparent shadow-xs relative overflow-hidden w-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#AF5B86] flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        Daily Journal Tip
                      </span>
                      <span className="px-3 py-1 bg-[#F5EFFB] text-[#AF5B86] text-xs font-bold rounded-full border border-[#E4DAF0]">
                        {currentTip.category}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-black font-serif text-[#31273B] leading-snug">
                      {currentTip.title}
                    </h3>

                    <p className="text-[#685C77] text-xs md:text-sm leading-relaxed font-light italic bg-[#F5F2F9]/50 p-3 rounded-xl border border-[#E4DAF0]/60">
                      "{currentTip.summary}"
                    </p>
                  </div>

                  {/* GO DEEPER ACTION */}
                  <div className="mt-6 pt-4 border-t border-[#F5EFFB] space-y-4">
                    {!tipDeepDive && !loadingTipDeepDive && (
                      <button
                        id="tip-go-deeper-btn"
                        onClick={() => handleGoDeeper(currentTip)}
                        className="w-full py-2.5 px-4 bg-[#F5EFFB] text-[#AF5B86] hover:bg-[#AF5B86] hover:text-white font-extrabold text-xs rounded-xl transition-all flex items-center justify-center gap-2 border-2 border-[#E4DAF0] shadow-3xs"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Go Deeper on this concept</span>
                      </button>
                    )}

                    {loadingTipDeepDive && (
                      <div className="flex items-center justify-center gap-2 text-[#AF5B86] py-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="text-xs font-semibold">Consulting the Coach...</span>
                      </div>
                    )}

                    {tipDeepDive && (
                      <div className="bg-[#F5F2F9] p-4 rounded-xl border border-[#E4DAF0] text-xs text-[#31273B] space-y-3 animate-fade-in max-h-72 overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-[#E4DAF0] pb-1.5">
                          <span className="font-bold text-[#AF5B86]">Deeper Explanation</span>
                          <button
                            onClick={() => setTipDeepDive(null)}
                            className="text-[10px] text-[#817393] hover:underline font-bold"
                          >
                            Minimize
                          </button>
                        </div>
                        <div className="prose prose-sm leading-relaxed whitespace-pre-line text-[#514361] font-light">
                          {tipDeepDive}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* THE VISUAL LEARNING MAP */}
            <div className="bg-[#FAF7FC] rounded-3xl p-8 border-2 border-[#D8CBE8] space-y-6 shadow-xs relative overflow-hidden" id="visual-learning-map">
              <div className="text-center max-w-xl mx-auto space-y-3">
                <h3 className="text-2xl md:text-3xl font-black font-serif text-[#31273B]">Your Financial Learning Journey</h3>
                <p className="text-sm text-[#685C77] font-light leading-relaxed">
                  Follow this cozy, hand-crafted map to demystify money step-by-step. Select any milestone to reveal illustrated lessons, actionable tips, and common myths.
                </p>
              </div>

              {/* MAP GRID PATHWAYS */}
              <div className="relative py-12 px-4" id="learning-map-path">
                
                {/* Visual Connection Trails (Dashed paths between milestones) */}
                <div className="absolute top-1/2 left-8 right-8 h-1 border-t-2 border-dashed border-[#C7B4DB] -translate-y-1/2 hidden md:block z-0"></div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6 relative z-10">
                  {learningTopics.map((topic, index) => {
                    const isSelected = selectedTopicId === topic.id;
                    const orderIcons = [
                      <Wallet className="w-5 h-5" />,
                      <Shield className="w-5 h-5" />,
                      <Building className="w-5 h-5" />,
                      <CreditCard className="w-5 h-5" />,
                      <FileText className="w-5 h-5" />,
                      <TrendingUp className="w-5 h-5" />
                    ];
                    const activeIcon = orderIcons[index] || <BookOpen className="w-5 h-5" />;

                    return (
                      <button
                        key={topic.id}
                        id={`map-node-${topic.id}`}
                        onClick={() => {
                          setSelectedTopicId(topic.id);
                          setViewingTopicDetail(true);
                        }}
                        className={`p-5 rounded-2xl border-2 transition-all duration-300 text-left flex flex-col justify-between h-52 group relative ${
                          isSelected
                            ? "bg-white border-[#593E7D] shadow-md ring-4 ring-[#D3C5E3]/60 -translate-y-1.5"
                            : "bg-white/90 border-[#E4DAF0] hover:border-[#817393] hover:bg-white hover:shadow-xs hover:-translate-y-1"
                        }`}
                      >
                        {/* Milestone connection line back for small screens */}
                        <div className="flex items-center justify-between w-full">
                          <div className={`p-2.5 rounded-xl border-2 transition-all ${
                            isSelected ? "bg-[#EDE5F5] text-[#593E7D] border-[#D3C5E3]" : "bg-[#F5EFFB] text-[#817393] border-[#D8CBE8]"
                          }`}>
                            {activeIcon}
                          </div>
                          <span className="text-[9px] font-extrabold text-[#685C77] tracking-wider uppercase bg-[#F5EFFB] px-2 py-0.5 rounded-md border border-[#D8CBE8]">
                            Step {index + 1}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-bold font-serif text-sm text-[#31273B] group-hover:text-[#593E7D] transition-colors leading-tight">
                            {topic.title.replace("The Warm & ", "").replace("Gentle ", "")}
                          </h4>
                          <p className="text-[11px] text-[#685C77] line-clamp-2 leading-relaxed font-light">
                            {topic.shortDescription}
                          </p>
                        </div>

                        {isSelected && (
                          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5.5 h-5.5 bg-[#593E7D] text-white rounded-full flex items-center justify-center shadow-sm">
                            <ChevronDown className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* EXPANDED STUDY PANEL */}
              {viewingTopicDetail && selectedTopicId && (
                <div
                  id="learning-detail-section"
                  className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#E4DAF0] mt-8 shadow-sm animate-fade-in relative transition-all"
                >
                  {(() => {
                    const topic = learningTopics.find((t) => t.id === selectedTopicId);
                    if (!topic) return null;

                    return (
                      <div className="space-y-8">
                        {/* Header banner */}
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b-2 border-[#F5EFFB] pb-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#593E7D] bg-[#EDE5F5] px-2.5 py-0.5 rounded-md border border-[#D3C5E3]">
                                {topic.category}
                              </span>
                              <span className="text-xs text-[#817393] italic">Warm learning module</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black font-serif text-[#31273B] mt-1">{topic.title}</h3>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => {
                                setSelectedQuizCategory(topic.category);
                                setQuizStarted(false);
                                setActiveTab("quiz");
                              }}
                              className="px-4 py-2.5 bg-[#593E7D] text-white hover:bg-[#422966] text-xs font-bold rounded-xl shadow-3xs transition-all flex items-center gap-1.5 border-b-2 border-[#2C1A3F]"
                            >
                              <span>Practice Flashcards</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                handleAskCoach(`Hi Coach! I'm reading about '${topic.title}'. Could you give me another everyday example of how this works?`);
                                setActiveTab("coach");
                              }}
                              className="px-4 py-2.5 bg-white text-[#31273B] hover:bg-[#F5F2F9] text-xs font-bold rounded-xl border-2 border-[#E4DAF0] shadow-3xs transition-all"
                            >
                              Ask Coach a Question
                            </button>
                          </div>
                        </div>

                        {/* Content grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                          
                          {/* Overview & Key Pillars */}
                          <div className="lg:col-span-7 space-y-6">
                            <div className="space-y-2">
                              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#817393] flex items-center gap-1.5">
                                <Info className="w-4 h-4 text-[#593E7D]" />
                                The Big Picture
                              </h4>
                              <p className="text-sm text-[#514361] leading-relaxed font-light">
                                {topic.longContent.overview}
                              </p>
                            </div>

                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#817393]">
                                Key Pillars to Remember
                              </h4>
                              <ul className="space-y-3">
                                {topic.longContent.keyPoints.map((pt, i) => (
                                  <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-[#514361] leading-relaxed bg-[#F5F2F9]/50 p-4 rounded-xl border border-[#E4DAF0]">
                                    <span className="w-6 h-6 rounded-full bg-[#EDE5F5] text-[#593E7D] flex items-center justify-center font-extrabold text-xs flex-shrink-0 border border-[#D3C5E3]">
                                      {i + 1}
                                    </span>
                                    <span className="font-medium">{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* MythBuster Card & ProTip */}
                          <div className="lg:col-span-5 space-y-6">
                            
                            {/* MYTH BUSTER */}
                            <div className="bg-[#F5EFFB]/60 rounded-2xl p-6 border-2 border-dashed border-[#C7B4DB] space-y-4">
                              <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#AF5B86]/10 text-[#AF5B86] text-[10px] font-bold rounded-md border border-[#AF5B86]/20">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Myth vs. Reality</span>
                              </div>
                              <div className="space-y-2">
                                <p className="text-xs md:text-sm font-black text-[#AF5B86] leading-snug">
                                  Myth: "{topic.longContent.commonMyth}"
                                </p>
                                <p className="text-xs text-[#685C77] leading-relaxed font-light italic">
                                  {topic.longContent.mythFact}
                                </p>
                              </div>
                            </div>

                            {/* PRO TIP */}
                            <div className="bg-[#EDE5F5]/40 rounded-2xl p-6 border-2 border-[#D3C5E3] space-y-3">
                              <h5 className="text-xs font-extrabold uppercase tracking-widest text-[#593E7D] flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-[#593E7D]" />
                                Your Actionable Pro-Tip
                              </h5>
                              <p className="text-xs md:text-sm text-[#503D69] leading-relaxed font-medium">
                                {topic.longContent.proTip}
                              </p>
                            </div>

                          </div>

                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>

          </div>
        )}

        {/* ========================================================
            TAB 2: FINANCE HEALTH CHECK (8-QUESTION ASSESSMENT)
            ======================================================== */}
        {activeTab === "health" && (
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in" id="tab-health-view">
            
            <div className="bg-white rounded-3xl p-8 border-2 border-[#E4DAF0] shadow-xs space-y-6">
              
              {/* Introduction Banner if not completed */}
              {!completedHealthCheck && (
                <div className="space-y-3 text-center max-w-xl mx-auto mb-6">
                  <div className="inline-flex items-center justify-center p-3.5 bg-[#EDE5F5] text-[#593E7D] rounded-full mb-3 border-2 border-[#D3C5E3]">
                    <HeartCheckIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black font-serif text-[#31273B]">Your Finance Health Check</h3>
                  <p className="text-xs md:text-sm text-[#685C77] leading-relaxed font-light">
                    An 8-question smart assessment of your real-world habits. This is not about judgment—it's to celebrate your hidden strengths and discover gentle improvements for your customized learning map.
                  </p>
                </div>
              )}

              {/* PROGRESS BAR */}
              {!completedHealthCheck && (
                <div className="space-y-2 bg-[#F5F2F9] p-4 rounded-2xl border border-[#E4DAF0] mb-4">
                  <div className="flex justify-between items-center text-xs font-bold text-[#685C77]">
                    <span>Category Pillar: <span className="text-[#593E7D] uppercase tracking-wider text-[10px] font-extrabold bg-[#EDE5F5] px-2 py-0.5 rounded-md border border-[#D3C5E3]">
                      {assessmentQuestions[healthQuestionIndex].category}
                    </span></span>
                    <span>Question {healthQuestionIndex + 1} of {assessmentQuestions.length}</span>
                  </div>
                  <div className="w-full bg-white h-2.5 rounded-full overflow-hidden border border-[#E4DAF0]">
                    <div
                      className="bg-[#593E7D] h-full transition-all duration-300"
                      style={{ width: `${((healthQuestionIndex + 1) / assessmentQuestions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* THE QUESTION ACTIVE SCREEN */}
              {!completedHealthCheck && (
                <div className="space-y-6 py-2 animate-fade-in" key={healthQuestionIndex}>
                  <div className="bg-[#F5EFFB]/60 p-6 rounded-2xl border-2 border-[#E4DAF0] relative overflow-hidden">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#593E7D] bg-[#EDE5F5] px-2.5 py-1 rounded-md border border-[#D3C5E3]">
                      Question Pillar: {assessmentQuestions[healthQuestionIndex].category}
                    </span>
                    <h4 className="text-lg md:text-xl font-black font-serif text-[#31273B] mt-4 leading-snug">
                      {assessmentQuestions[healthQuestionIndex].text}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5" id="assessment-options-list">
                    {assessmentQuestions[healthQuestionIndex].options.map((option, idx) => (
                      <button
                        key={idx}
                        id={`option-${idx}`}
                        onClick={() => handleAnswerQuestion(option.score)}
                        className="p-4 bg-white hover:bg-[#F5EFFB] active:bg-[#E4DAF0] border-2 border-[#E4DAF0] hover:border-[#593E7D] text-left rounded-2xl transition-all duration-200 text-xs md:text-sm text-[#514361] font-semibold flex items-start gap-3.5 shadow-3xs group cursor-pointer"
                      >
                        <span className="w-5 h-5 rounded-full border-2 border-[#E4DAF0] group-hover:border-[#593E7D] group-hover:bg-[#EDE5F5] flex items-center justify-center font-bold text-[10px] text-transparent group-hover:text-[#593E7D] flex-shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{option.text}</span>
                      </button>
                    ))}
                  </div>

                  {healthQuestionIndex > 0 && (
                    <button
                      onClick={() => setHealthQuestionIndex((prev) => prev - 1)}
                      className="text-xs text-[#817393] hover:text-[#31273B] flex items-center gap-1 font-bold transition-all mt-4"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to previous question
                    </button>
                  )}
                </div>
              )}

              {/* COMPLETED ASSESSMENT RESULTS SCREEN */}
              {completedHealthCheck && assessmentResult && (
                <div className="space-y-8 py-2 animate-fade-in" id="health-results">
                  
                  {/* Total Score header banner */}
                  <div className="bg-[#EDE5F5]/60 rounded-3xl p-6 border-2 border-[#D3C5E3] flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 text-center md:text-left">
                      <h3 className="text-2xl font-black font-serif text-[#593E7D]">Your Finance Health Score</h3>
                      <p className="text-xs md:text-sm text-[#4F445C] leading-relaxed max-w-md font-light">
                        Great work completing the assessment! This score evaluates your daily safety buffers, debt protection, automated future habits, and spending awareness.
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-full w-32 h-32 border-4 border-[#593E7D] shadow-xs flex-shrink-0">
                      <span className="text-3xl font-black text-[#593E7D]" id="overall-health-score">{assessmentResult.totalScore}</span>
                      <span className="text-[10px] text-[#817393] uppercase font-bold tracking-widest mt-0.5">out of 100</span>
                    </div>
                  </div>

                  {/* CATEGORIES DETAILED BREAKDOWN */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#817393]">Pillar Breakdown & Action Insights</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.values(assessmentResult.categories).map((cat: any, i) => {
                        const scorePct = (cat.score / cat.maxScore) * 100;
                        const statusColors = {
                          excellent: { text: "text-emerald-950", bg: "bg-emerald-50/60 border-2 border-emerald-200", bar: "bg-emerald-700" },
                          moderate: { text: "text-[#4A3568]", bg: "bg-[#F5EFFB]/60 border-2 border-[#D3C5E3]", bar: "bg-[#593E7D]" },
                          needs_work: { text: "text-rose-950", bg: "bg-rose-50/40 border-2 border-rose-200", bar: "bg-rose-600" }
                        };
                        const colorSet = statusColors[cat.status] || statusColors.moderate;

                        return (
                          <div key={i} className={`p-5 rounded-2xl ${colorSet.bg} space-y-3 shadow-3xs`}>
                            <div className="flex items-center justify-between">
                              <span className="text-base font-black font-serif text-[#31273B]">{cat.categoryName}</span>
                              <span className="text-xs font-extrabold text-[#31273B] bg-white px-2 py-0.5 rounded-md border border-black/5">
                                {cat.score}/{cat.maxScore}
                              </span>
                            </div>

                            {/* Micro Progress Bar */}
                            <div className="w-full bg-white/60 h-2 rounded-full overflow-hidden border border-black/5">
                              <div className={`h-full ${colorSet.bar}`} style={{ width: `${scorePct}%` }}></div>
                            </div>

                            <p className={`text-xs ${colorSet.text} leading-relaxed font-light`}>
                              {cat.insight}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* RECOMMENDATIONS BLOCK */}
                  <div className="bg-[#F5EFFB]/60 p-6 rounded-3xl border-2 border-dashed border-[#E4DAF0] space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#593E7D]" />
                      <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#31273B]">
                        Your Tailored Study Plan
                      </h4>
                    </div>
                    <p className="text-xs md:text-sm text-[#685C77] leading-relaxed font-light">
                      Based on your results, we highly recommend reading these interactive chapters on the learning map first to strengthen your weakest pillars:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {assessmentResult.recommendations.map((recId) => {
                        const topic = learningTopics.find((t) => t.category === recId || t.id === recId);
                        if (!topic) return null;

                        return (
                          <button
                            key={topic.id}
                            onClick={() => handleJumpToTopic(topic.id)}
                            className="p-4 bg-white hover:bg-[#F5EFFB] border-2 border-[#E4DAF0] rounded-2xl text-left transition-all hover:border-[#593E7D] group flex flex-col justify-between h-32 cursor-pointer shadow-3xs hover:-translate-y-1"
                          >
                            <span className="text-[9px] font-extrabold text-[#593E7D] bg-[#EDE5F5] px-2 py-0.5 rounded-md border border-[#D3C5E3] w-max uppercase tracking-wider">
                              {topic.category}
                            </span>
                            <div className="mt-2 w-full">
                              <h5 className="text-xs font-bold text-[#31273B] group-hover:text-[#593E7D] line-clamp-1">
                                {topic.title.replace("The Warm & ", "").replace("Gentle ", "")}
                              </h5>
                              <p className="text-[10px] text-[#817393] font-bold mt-1 group-hover:translate-x-1 transition-all">
                                Study Now →
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between border-t-2 border-[#FAF4E8] pt-6 flex-wrap gap-4">
                    <button
                      onClick={handleResetHealthCheck}
                      className="px-4 py-2 text-xs text-[#8A7E70] hover:text-[#2F2A22] font-bold underline flex items-center gap-1 transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Retake the Health Check
                    </button>
                    <button
                      onClick={() => {
                        setSelectedQuizCategory(assessmentResult.recommendations[0] || "budgeting");
                        setQuizStarted(false);
                        setActiveTab("quiz");
                      }}
                      className="px-5 py-3 bg-[#2B442A] text-white font-bold text-xs rounded-2xl hover:bg-[#1D321D] transition-all flex items-center gap-1.5 shadow-xs border-b-4 border-[#122012] active:border-b-0 active:translate-y-[4px]"
                    >
                      <span>Practice Quiz on recommended topics</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

        {/* ========================================================
            TAB 3: FLASHCARD QUIZ (10 CARDS PER TOPIC, SMOOTH CSS FLIP)
            ======================================================== */}
        {activeTab === "quiz" && (
          <div className="max-w-xl mx-auto space-y-6 animate-fade-in" id="tab-quiz-view">
            
            {/* INSTRUCTIONS SCREEN (NOT YET STARTED OR JUST COMPLETED) */}
            {!quizStarted && !quizCompleted && (
              <div className="bg-white rounded-3xl p-8 border-2 border-[#E4DAF0] shadow-xs space-y-6">
                
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border-2 border-amber-200 rounded-full text-xs font-bold">
                    <Flame className="w-4 h-4 text-orange-600 fill-orange-500" />
                    <span>Daily Streak: {quizStreak} {quizStreak === 1 ? 'day' : 'days'}!</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black font-serif text-[#31273B]">Flashcard Master Quiz</h3>
                  <p className="text-xs md:text-sm text-[#685C77] leading-relaxed font-light">
                    Select a topic below to practice 10 high-yield concept cards. Challenge your knowledge, flip the cards to reveal answers and explanations, and build your daily financial streak!
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(flashcards).map((catKey) => {
                    const titles: { [key: string]: string } = {
                      budgeting: "Budgeting",
                      investing: "Investing Basics",
                      debt: "Debt & Loans",
                      banking: "Banking Basics"
                    };
                    const isSelected = selectedQuizCategory === catKey;

                    return (
                      <button
                        key={catKey}
                        id={`quiz-cat-${catKey}`}
                        onClick={() => setSelectedQuizCategory(catKey)}
                        className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between h-24 cursor-pointer ${
                          isSelected
                            ? "bg-[#F5EFFB]/60 border-[#593E7D] ring-4 ring-[#EDE5F5]/60"
                            : "bg-white border-[#E4DAF0] hover:border-[#817393]"
                        }`}
                      >
                        <span className="text-[10px] font-extrabold text-[#817393] uppercase tracking-wider">Topic</span>
                        <h4 className="text-sm font-black font-serif text-[#31273B] mt-1 leading-tight">
                          {titles[catKey] || catKey}
                        </h4>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleStartQuiz}
                  className="w-full py-3.5 bg-[#593E7D] text-white hover:bg-[#422966] font-bold rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 text-sm border-b-4 border-[#2C1A3F] active:border-b-0 active:translate-y-[4px]"
                >
                  <span>Start 10-Card Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            )}

            {/* THE ACTIVE QUIZ SCREEN */}
            {quizStarted && !quizCompleted && (
              <div className="space-y-6">
                
                {/* Score & Header state */}
                <div className="flex items-center justify-between bg-white px-5 py-3.5 rounded-2xl border-2 border-[#E4DAF0] shadow-3xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#593E7D] bg-[#EDE5F5] px-2.5 py-1 rounded-md border border-[#D3C5E3]">
                      {selectedQuizCategory}
                    </span>
                    <p className="text-xs text-[#817393] font-bold mt-2">
                      {isRetryingWrongOnly ? 'Retrying Missed Card' : 'Card'} {currentCardIndex + 1} of {isRetryingWrongOnly ? retryIndices.length : activeQuizCards.length}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setQuizStarted(false);
                      setQuizCompleted(false);
                    }}
                    className="text-xs text-[#817393] hover:text-[#31273B] font-bold underline flex items-center gap-1 transition-all"
                  >
                    Quit Quiz
                  </button>
                </div>

                {/* THE 3D FLIP FLASHCARD CONTAINER */}
                {(() => {
                  const cardIdx = isRetryingWrongOnly ? retryIndices[currentCardIndex] : currentCardIndex;
                  const card = activeQuizCards[cardIdx];
                  if (!card) return null;

                  const hasAnswered = userAnswers[cardIdx] !== undefined;

                  return (
                    <div className="space-y-6">
                      
                      {/* FLIP CARD BODY */}
                      <div className="perspective-1000 w-full min-h-[580px] md:min-h-[520px] relative">
                        <div
                          className={`w-full h-full min-h-[580px] md:min-h-[520px] transition-all duration-500 transform-style-3d relative ${
                            flipped ? "rotate-y-180" : ""
                          }`}
                        >
                          
                          {/* CARD FRONT - QUESTION */}
                          <div className="absolute inset-0 w-full h-full min-h-[580px] md:min-h-[520px] backface-hidden bg-white rounded-3xl p-6 border-2 border-[#E4DAF0] shadow-sm flex flex-col justify-between overflow-y-auto">
                            
                            <div className="space-y-4">
                              <div className="flex justify-between items-center text-[10px] text-[#817393] tracking-widest uppercase font-extrabold">
                                <span>Question Front</span>
                                <span className="flex items-center gap-1">
                                  <Info className="w-3 h-3" /> Select to reveal explanation
                                </span>
                              </div>
                              <h4 className="text-lg md:text-xl font-black font-serif text-[#31273B] leading-snug">
                                {card.question}
                              </h4>
                            </div>

                            <div className="grid grid-cols-1 gap-2.5 mt-6">
                              {card.options.map((option, oIdx) => (
                                <button
                                  key={oIdx}
                                  onClick={() => handleAnswerQuizQuestion(option)}
                                  className="p-3 text-left border-2 border-[#E4DAF0] hover:border-[#593E7D] hover:bg-[#F5EFFB]/40 rounded-xl text-xs md:text-sm text-[#514361] font-semibold transition-all duration-150 flex items-start gap-2.5 group cursor-pointer"
                                >
                                  <span className="w-4 h-4 rounded-full border-2 border-[#E4DAF0] group-hover:border-[#593E7D] flex-shrink-0 mt-0.5"></span>
                                  <span>{option}</span>
                                </button>
                              ))}
                            </div>

                          </div>

                          {/* CARD BACK - ANSWER & DETAILED EXPLANATION */}
                          <div className="absolute inset-0 w-full h-full min-h-[580px] md:min-h-[520px] backface-hidden rotate-y-180 bg-[#F5EFFB] rounded-3xl p-6 border-2 border-[#593E7D] shadow-sm flex flex-col justify-between overflow-y-auto">
                            
                            {(() => {
                              const userAnswer = userAnswers[cardIdx];
                              const isCorrect = userAnswer === card.correctAnswer;

                              return (
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between pb-2 border-b border-[#E4DAF0]">
                                    <div className="flex items-center gap-1.5">
                                      {isCorrect ? (
                                        <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-950 border border-emerald-200 text-[10px] font-bold rounded-md flex items-center gap-1">
                                          <CheckCircle2 className="w-3 h-3 text-emerald-800" />
                                          Correct!
                                        </span>
                                      ) : (
                                        <span className="px-2.5 py-0.5 bg-rose-100 text-rose-950 border border-rose-200 text-[10px] font-bold rounded-md flex items-center gap-1">
                                          <XCircle className="w-3 h-3 text-rose-800" />
                                          Incorrect
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-[10px] font-bold text-[#817393] tracking-widest uppercase">
                                      Answer Back
                                    </span>
                                  </div>

                                  <div className="space-y-1">
                                    <p className="text-[9px] text-[#817393] font-extrabold uppercase tracking-wider">Correct Answer</p>
                                    <p className="text-sm font-bold text-emerald-950 bg-emerald-100/40 p-3 rounded-xl border border-emerald-200">
                                      {card.correctAnswer}
                                    </p>
                                  </div>

                                  {!isCorrect && userAnswer && (
                                    <div className="space-y-1">
                                      <p className="text-[9px] text-[#817393] font-extrabold uppercase tracking-wider">Your Guess</p>
                                      <p className="text-xs font-bold text-rose-950 bg-rose-100/40 p-2.5 rounded-xl border border-rose-200">
                                        {userAnswer}
                                      </p>
                                    </div>
                                  )}

                                  <div className="space-y-1 pt-2">
                                    <p className="text-[9px] text-[#817393] font-extrabold uppercase tracking-wider">Friendly Explanation</p>
                                    <p className="text-xs md:text-sm text-[#514361] leading-relaxed font-light">
                                      {card.explanation}
                                    </p>
                                  </div>
                                </div>
                              );
                            })()}

                            <button
                              onClick={handleNextQuizCard}
                              className="w-full mt-6 py-2.5 bg-[#593E7D] hover:bg-[#422966] text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1"
                            >
                              <span>Next Card</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>

                          </div>

                        </div>
                      </div>

                    </div>
                  );
                })()}

              </div>
            )}

            {/* QUIZ COMPLETED FINAL REPORT SCREEN */}
            {quizCompleted && (
              <div className="bg-white rounded-3xl p-8 border-2 border-[#E4DAF0] shadow-xs space-y-6 text-center animate-fade-in" id="quiz-results">
                
                {(() => {
                  const totalQuestionsEvaluated = isRetryingWrongOnly ? retryIndices.length : activeQuizCards.length;
                  const cardsToEvaluate = isRetryingWrongOnly ? retryIndices : Array.from({ length: activeQuizCards.length }, (_, i) => i);
                  
                  let correctCount = 0;
                  cardsToEvaluate.forEach((index) => {
                    if (userAnswers[index] === activeQuizCards[index].correctAnswer) {
                      correctCount++;
                    }
                  });

                  const successPct = Math.round((correctCount / totalQuestionsEvaluated) * 100);

                  return (
                    <div className="space-y-6">
                      
                      <div className="inline-flex items-center justify-center p-4 bg-[#EDE5F5] text-[#593E7D] rounded-full border-2 border-[#D3C5E3]">
                        <Award className="w-8 h-8" />
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-2xl md:text-3xl font-black font-serif text-[#31273B]">
                          {isRetryingWrongOnly ? 'Retry Finished!' : 'Quiz Completed!'}
                        </h3>
                        <p className="text-xs md:text-sm text-[#817393] font-bold">
                          You scored {correctCount} out of {totalQuestionsEvaluated} correct. ({successPct}%)
                        </p>
                      </div>

                      <div className="max-w-xs mx-auto p-4 bg-[#F5F2F9] rounded-2xl border border-[#E4DAF0] space-y-2 text-left shadow-3xs">
                        <div className="flex items-center justify-between text-xs text-[#514361]">
                          <span className="font-extrabold">Streak Track:</span>
                          <span className="font-extrabold flex items-center gap-1 text-orange-600">
                            <Flame className="w-4 h-4 fill-orange-500" />
                            {quizStreak} days
                          </span>
                        </div>
                        <div className="text-[10px] text-[#817393] leading-relaxed italic">
                          *Practice daily to maintain your streak. Reinforcing concepts builds long-term confidence!
                        </div>
                      </div>

                      {quizWrongQuestions.length > 0 ? (
                        <div className="p-5 bg-[#F5EFFB]/60 border-2 border-dashed border-[#C7B4DB] rounded-2xl space-y-3">
                          <p className="text-xs text-[#685C77] leading-relaxed font-semibold">
                            You missed {quizWrongQuestions.length} concepts. We highly recommend retrying only those missed cards to solidify your understanding perfectly!
                          </p>
                          <button
                            onClick={handleRetryWrongOnly}
                            className="py-2.5 px-4 bg-[#8E3B68] hover:bg-[#722A51] text-white text-xs font-bold rounded-xl transition-all w-full flex items-center justify-center gap-1.5 border-b-2 border-[#531838]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Retry Only Wrong Questions ({quizWrongQuestions.length})</span>
                          </button>
                        </div>
                      ) : (
                        <div className="p-4 bg-[#EDE5F5]/60 border-2 border-[#D3C5E3] rounded-2xl">
                          <p className="text-xs md:text-sm text-[#593E7D] font-extrabold">
                            🎉 Perfect! You mastered all cards! Outstanding job.
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2 justify-center pt-2">
                        <button
                          onClick={() => {
                            setQuizStarted(false);
                            setQuizCompleted(false);
                          }}
                          className="px-5 py-2.5 bg-white text-[#31273B] hover:bg-[#F5EFFB] text-xs font-bold rounded-xl border-2 border-[#E4DAF0] transition-all shadow-3xs"
                        >
                          Choose Other Topic
                        </button>
                        <button
                          onClick={handleStartQuiz}
                          className="px-5 py-2.5 bg-[#593E7D] text-white hover:bg-[#422966] text-xs font-bold rounded-xl transition-all shadow-3xs border-b-2 border-[#2C1A3F]"
                        >
                          Retry Full Quiz
                        </button>
                      </div>

                    </div>
                  );
                })()}

              </div>
            )}

          </div>
        )}

        {/* ========================================================
            TAB 4: ASK THE FINANCE COACH (AI CONVERSATIONAL CHAT)
            ======================================================== */}
        {activeTab === "coach" && (
          <div className="max-w-3xl mx-auto animate-fade-in" id="tab-coach-view">
            
            <div className="bg-white rounded-3xl border-2 border-[#E4DAF0] shadow-xs overflow-hidden flex flex-col h-[600px]">
              
              {/* Header */}
              <div className="bg-[#F5F2F9] border-b-2 border-[#E4DAF0] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#EDE5F5] text-[#593E7D] rounded-xl border-2 border-[#D3C5E3] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-black text-[#31273B] leading-tight">Your Friendly Coach</h3>
                    <p className="text-[10px] text-[#817393] font-bold mt-0.5">Warm advice, zero jargon, zero judgment</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (window.confirm("Do you want to reset your coaching conversation?")) {
                      setCoachChat([
                        {
                          id: "welcome-reset",
                          role: "model",
                          content: "Hello! Let's start fresh. How can I make personal finance feel simpler for you today?",
                          timestamp: new Date()
                        }
                      ]);
                    }
                  }}
                  className="text-xs text-[#817393] hover:text-[#31273B] flex items-center gap-1 font-bold transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Chat
                </button>
              </div>

              {/* Chat messages stream */}
              <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-[#FAF7FC]/30" id="chat-messages-container">
                {coachChat.map((m) => {
                  const isModel = m.role === "model";
                  return (
                    <div
                      key={m.id}
                      className={`flex ${isModel ? "justify-start" : "justify-end"} animate-fade-in`}
                    >
                      <div
                        className={`max-w-xl rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                          isModel
                            ? "bg-[#F5EFFB]/85 text-[#31273B] border-2 border-[#E4DAF0] rounded-tl-none shadow-3xs font-medium"
                            : "bg-[#593E7D] text-white rounded-tr-none shadow-3xs font-medium"
                        }`}
                      >
                        {isModel && (
                          <div className="flex items-center gap-1.5 mb-1.5 text-[10px] font-extrabold text-[#593E7D]">
                            <Brain className="w-3.5 h-3.5" />
                            <span>FinancIQ Coach</span>
                          </div>
                        )}
                        <div className="prose prose-sm leading-relaxed whitespace-pre-line text-inherit">
                          {m.content}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {loadingCoach && (
                  <div className="flex justify-start animate-pulse">
                    <div className="bg-[#F5EFFB]/85 text-[#31273B] border-2 border-[#E4DAF0] rounded-2xl rounded-tl-none p-4 max-w-sm flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-[#593E7D]" />
                      <span className="text-xs font-bold text-[#685C77]">The coach is typing a warm explanation...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Suggested starter question chips */}
              <div className="px-6 py-3 border-t border-[#E4DAF0] bg-[#F5F2F9]/40 space-y-1.5">
                <p className="text-[10px] font-bold text-[#817393] uppercase tracking-wider">Suggested Starters</p>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => handleAskCoach("How do I build an emergency fund without feeling deprived?")}
                    className="px-2.5 py-1.5 bg-white hover:bg-[#F5EFFB] border-2 border-[#E4DAF0] rounded-xl text-[11px] text-[#514361] transition-all hover:border-[#593E7D] font-semibold text-left cursor-pointer shadow-3xs"
                  >
                    💡 How do I build an emergency fund without feeling deprived?
                  </button>
                  <button
                    onClick={() => handleAskCoach("What is the difference between a Traditional IRA and a Roth IRA?")}
                    className="px-2.5 py-1.5 bg-white hover:bg-[#F5EFFB] border-2 border-[#E4DAF0] rounded-xl text-[11px] text-[#514361] transition-all hover:border-[#593E7D] font-semibold text-left cursor-pointer shadow-3xs"
                  >
                    🌱 Traditional IRA vs Roth IRA?
                  </button>
                  <button
                    onClick={() => handleAskCoach("Should I pay off my 4% student loan or invest in the stock market?")}
                    className="px-2.5 py-1.5 bg-white hover:bg-[#F5EFFB] border-2 border-[#E4DAF0] rounded-xl text-[11px] text-[#514361] transition-all hover:border-[#593E7D] font-semibold text-left cursor-pointer shadow-3xs"
                  >
                    ⚖️ Pay off loan or invest in the market?
                  </button>
                  <button
                    onClick={() => handleAskCoach("How does a 50/30/20 budget accommodate very high rent?")}
                    className="px-2.5 py-1.5 bg-white hover:bg-[#F5EFFB] border-2 border-[#E4DAF0] rounded-xl text-[11px] text-[#514361] transition-all hover:border-[#593E7D] font-semibold text-left cursor-pointer shadow-3xs"
                  >
                    🏠 How does 50/30/20 fit high rent?
                  </button>
                </div>
              </div>

              {/* Input field */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskCoach(coachInput);
                }}
                className="bg-[#FAF7FC] border-t-2 border-[#E4DAF0] p-4 flex gap-2"
              >
                <input
                  type="text"
                  value={coachInput}
                  onChange={(e) => setCoachInput(e.target.value)}
                  placeholder="Ask any personal finance question..."
                  className="flex-grow px-4 py-2.5 bg-white border-2 border-[#E4DAF0] rounded-xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#593E7D]/50 focus:border-[#593E7D] font-medium"
                />
                <button
                  type="submit"
                  disabled={loadingCoach || !coachInput.trim()}
                  className="px-4 py-2.5 bg-[#593E7D] text-white font-bold rounded-xl hover:bg-[#422966] disabled:bg-[#E4DAF0] disabled:text-gray-400 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-1 text-xs border-b-2 border-[#2C1A3F]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>

            </div>

          </div>
        )}

        {/* ========================================================
            TAB 5: NEWS DECODER
            ======================================================== */}
        {activeTab === "news" && (
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in" id="tab-news-view">
            
            <div className="bg-white rounded-3xl p-8 border-2 border-[#E4DAF0] shadow-xs space-y-6">
              
              <div className="text-center max-w-md mx-auto space-y-3">
                <h3 className="text-2xl md:text-3xl font-black font-serif text-[#31273B]">The News Decoder</h3>
                <p className="text-xs md:text-sm text-[#685C77] font-light leading-relaxed">
                  Paste any complex, panic-inducing financial headline or snippet. Our system decodes the jargon, cuts through the fear, and gives you exact, human relevance.
                </p>
              </div>

              {/* Form Input */}
              <form onSubmit={handleDecodeNews} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#817393] uppercase tracking-wider">
                    Financial Headline or Snippet
                  </label>
                  <textarea
                    rows={4}
                    value={newsInput}
                    onChange={(e) => setNewsInput(e.target.value)}
                    placeholder="E.g., 'Federal Reserve maintains target range for Federal Funds rate at 5.25 to 5.5 percent, citing inflation levels persist above historical averages, triggering bond yield curve inversion concerns.'"
                    className="w-full p-4 bg-[#F5EFFB]/20 border-2 border-[#E4DAF0] rounded-2xl text-xs md:text-sm text-[#514361] focus:outline-none focus:ring-2 focus:ring-[#593E7D]/50 focus:border-[#593E7D] placeholder-[#B3A6C4] leading-relaxed font-medium"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loadingNews || !newsInput.trim()}
                  className="w-full py-3.5 bg-[#593E7D] text-white hover:bg-[#422966] font-bold rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:bg-[#E4DAF0] disabled:text-gray-400 disabled:cursor-not-allowed border-b-4 border-[#2C1A3F] active:border-b-0 active:translate-y-[4px]"
                >
                  {loadingNews ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Decoding Complex Jargon...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Decode & Demystify</span>
                    </>
                  )}
                </button>
              </form>

              {newsError && (
                <div className="p-4 bg-rose-50 border-2 border-rose-200 rounded-2xl text-rose-950 text-xs font-bold animate-fade-in">
                  ⚠️ {newsError}
                </div>
              )}

              {/* FOUR POINT REPORT RENDER */}
              {newsResult && (
                <div className="border-t-2 border-[#F5EFFB] pt-6 space-y-6 animate-fade-in" id="decoded-news-report">
                  <div className="flex items-center gap-2 justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                    <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#593E7D]">
                      Decoded Article Breakdown
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Point 1 */}
                    <div className="p-5 bg-[#F5EFFB]/40 rounded-2xl border-2 border-[#E4DAF0] space-y-2">
                      <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100/50 border border-amber-200 px-2.5 py-1 rounded uppercase tracking-wider">
                        1. What it actually means
                      </span>
                      <p className="text-xs md:text-sm text-[#514361] leading-relaxed font-light">
                        {newsResult.whatItMeans}
                      </p>
                    </div>

                    {/* Point 2 */}
                    <div className="p-5 bg-[#F5EFFB]/40 rounded-2xl border-2 border-[#E4DAF0] space-y-2">
                      <span className="text-[10px] font-extrabold text-[#593E7D] bg-[#EDE5F5] border border-[#D3C5E3] px-2.5 py-1 rounded uppercase tracking-wider">
                        2. Why it is happening
                      </span>
                      <p className="text-xs md:text-sm text-[#514361] leading-relaxed font-light">
                        {newsResult.whyItMatters}
                      </p>
                    </div>

                    {/* Point 3 */}
                    <div className="p-5 bg-[#F5EFFB]/40 rounded-2xl border-2 border-[#E4DAF0] space-y-2">
                      <span className="text-[10px] font-extrabold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded uppercase tracking-wider">
                        3. How it affects you
                      </span>
                      <p className="text-xs md:text-sm text-[#514361] leading-relaxed font-light">
                        {newsResult.everydayImpact}
                      </p>
                    </div>

                    {/* Point 4 */}
                    <div className="p-5 bg-[#F5EFFB]/40 rounded-2xl border-2 border-[#E4DAF0] space-y-2">
                      <span className="text-[10px] font-extrabold text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded uppercase tracking-wider">
                        4. What you can do
                      </span>
                      <p className="text-xs md:text-sm text-[#514361] leading-relaxed font-light">
                        {newsResult.actionableStep}
                      </p>
                    </div>

                  </div>

                  <div className="text-center pt-2">
                    <p className="text-[11px] text-[#817393] italic">
                      "Financial headlines are designed to drive clicks through drama. Real life is far more manageable."
                    </p>
                  </div>

                </div>
              )}

            </div>

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t-2 border-[#E4DAF0] py-8 text-center text-xs text-[#817393] bg-[#F5F2F9] transition-all" id="financIQ-footer">
        <div className="max-w-6xl mx-auto px-4 space-y-2">
          <p className="font-serif font-black text-[#31273B] text-sm">FinancIQ &copy; {new Date().getFullYear()}</p>
          <p className="font-light max-w-lg mx-auto leading-relaxed">
            An inviting, cozy space to learn, practice, and simplify your financial reality. Assisted with smart, secure coaching.
          </p>
        </div>
      </footer>

    </div>
  );
}

// Custom smaller helper icons to avoid layout bugs
function HeartCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
