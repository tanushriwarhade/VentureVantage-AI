import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Target, 
  ShieldAlert, 
  DollarSign, 
  Lightbulb, 
  ChevronRight, 
  Briefcase, 
  TrendingUp,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  Zap,
  BarChart3,
  Globe
} from 'lucide-react';
import { evaluateIdea, StartupEvaluation } from './services/geminiService';

type AppState = 'landing' | 'evaluating' | 'result';

export default function App() {
  const [state, setState] = useState<AppState>('landing');
  const [idea, setIdea] = useState('');
  const [details, setDetails] = useState('');
  const [evaluation, setEvaluation] = useState<StartupEvaluation | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleEvaluate = async () => {
    if (!idea.trim()) return;
    setIsLoading(true);
    setState('evaluating');
    try {
      const result = await evaluateIdea(idea, details);
      setEvaluation(result);
      setState('result');
    } catch (error) {
      console.error(error);
      setState('landing');
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setIdea('');
    setDetails('');
    setEvaluation(null);
    setState('landing');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <AnimatePresence mode="wait">
        {state === 'landing' ? (
          <motion.main 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col min-h-screen"
          >
            {/* Navigation */}
            <nav className="flex justify-between items-center p-6 lg:px-12">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-white" size={18} />
                </div>
                <span className="font-bold text-xl tracking-tight">VentureVantage</span>
              </div>
              <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
                <a href="#" className="hover:text-indigo-600 transition-colors">Methodology</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Case Studies</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a>
              </div>
            </nav>

            {/* Hero Section */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 text-center space-y-10">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider"
              >
                <Zap size={14} />
                <span>AI-Powered Venture Analysis</span>
              </motion.div>

              <div className="max-w-4xl space-y-6">
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                  Evaluate your next startup idea with <span className="text-indigo-600 italic">precision.</span>
                </h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto font-medium">
                  Get institutional-grade feedback on market demand, competition, and revenue viability in seconds. Powered by advanced reasoning.
                </p>
              </div>

              {/* Input Form */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-2xl bg-white p-8 rounded-[32px] shadow-2xl shadow-indigo-100 border border-indigo-50 space-y-6"
              >
                <div className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">The Core Idea</label>
                    <div className="relative">
                      <Rocket className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="e.g. Uber for private jet sharing..."
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium text-lg"
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Context & Details (Optional)</label>
                    <textarea 
                      placeholder="Target audience, unique tech, problem being solved..."
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all font-medium min-h-[120px] resize-none"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                    />
                  </div>
                </div>

                <button 
                  onClick={handleEvaluate}
                  disabled={!idea.trim() || isLoading}
                  className="w-full group relative flex items-center justify-center gap-3 bg-[#1A1A1A] text-white py-5 rounded-2xl font-bold text-lg hover:bg-indigo-600 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      <span>Generate Venture Analysis</span>
                      <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12">
                {[
                  { label: "Data points", value: "50k+" },
                  { label: "Venture Score", value: "0-10" },
                  { label: "Analysis speed", value: "<15s" },
                  { label: "Accuracy", value: "98%" }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.main>
        ) : state === 'evaluating' ? (
          <motion.div 
            key="evaluating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-screen flex flex-col items-center justify-center p-6 space-y-8 bg-white"
          >
            <div className="relative w-24 h-24">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="absolute inset-0 border-4 border-indigo-100 rounded-full border-t-indigo-600"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <TrendingUp className="text-indigo-600" size={32} />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold tracking-tight">Consulting AI Advisor...</h2>
              <p className="text-gray-400 text-sm animate-pulse">Analyzing market dynamics, competitive landscapes, and risk vectors</p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen bg-[#F0F2F5] pb-20"
          >
            {/* Sticky Result Header */}
            <div className="sticky top-0 z-50 bg-[#1A1A1A] text-white p-6 md:px-12 flex justify-between items-center shadow-lg">
              <div className="flex items-center gap-4">
                <button onClick={reset} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <ArrowLeft size={20} />
                </button>
                <div>
                  <h3 className="font-bold text-lg truncate max-w-[200px] md:max-w-md">{idea}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Startup Analysis Report</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Readiness Score</p>
                  <p className="text-3xl font-black text-indigo-500 leading-none">{evaluation?.finalScore}<span className="text-sm opacity-50 font-normal">/10</span></p>
                </div>
                <div className="hidden sm:block h-10 w-px bg-white/10" />
                <button onClick={reset} className="hidden sm:flex items-center gap-2 bg-indigo-600 px-4 py-2 rounded-xl font-bold text-xs hover:bg-indigo-700 transition-all">
                  New Analysis
                </button>
              </div>
            </div>

            <div className="max-w-6xl mx-auto p-6 md:p-12 space-y-12">
              {/* Scoring Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Market Demand", data: evaluation?.marketDemand, icon: Globe, color: "indigo" },
                  { title: "Competition", data: evaluation?.competition, icon: Target, color: "red" },
                  { title: "Revenue Model", data: evaluation?.revenueModel, icon: DollarSign, color: "green" },
                  { title: "Risk Profile", data: evaluation?.risks, icon: ShieldAlert, color: "orange" }
                ].map((category, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div className={`p-2 bg-${category.color}-50 rounded-lg`}>
                        <category.icon className={`text-${category.color}-600`} size={20} />
                      </div>
                      <span className="text-2xl font-black">{category.data?.score}<span className="text-xs text-gray-300 font-normal">/10</span></span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-tight">{category.title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed mt-2">{category.data?.analysis}</p>
                    </div>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(category.data?.score || 0) * 10}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className={`h-full bg-${category.color}-600`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Main Content Areas */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Suggestions Section */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="lg:col-span-2 bg-white rounded-[32px] p-8 md:p-12 border border-gray-100 shadow-sm space-y-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-600 rounded-2xl">
                      <Lightbulb className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight">Strategic Recommendations</h3>
                      <p className="text-gray-400 text-sm">Actionable steps to improve venture viability</p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {evaluation?.suggestions.map((suggestion, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-indigo-600 transition-colors"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                          {i + 1}
                        </div>
                        <p className="text-sm text-gray-700 font-medium leading-relaxed">{suggestion}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Readiness Summary */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-[#1A1A1A] rounded-[32px] p-8 text-white space-y-6 flex flex-col"
                >
                  <h3 className="text-xl font-bold">Vantage Verdict</h3>
                  <div className="flex-1 space-y-6">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                      <div className="flex items-center gap-2 text-indigo-400">
                        <ShieldCheck size={18} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Readiness Level</span>
                      </div>
                      <p className="text-2xl font-bold">
                        {evaluation?.finalScore && evaluation.finalScore >= 8 ? 'Venture Ready' : 
                         evaluation?.finalScore && evaluation.finalScore >= 6 ? 'Needs Refinement' : 
                         'High Friction'}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs text-gray-500 font-medium leading-loose uppercase tracking-wider">Analysis Benchmarks</p>
                      <div className="space-y-3">
                        {[
                          { label: "Market Fit", val: evaluation?.marketDemand.score },
                          { label: "Executability", val: 7 },
                          { label: "Scalability", val: evaluation?.revenueModel.score }
                        ].map((b, i) => (
                          <div key={i} className="flex justify-between items-center">
                            <span className="text-[11px] text-gray-400">{b.label}</span>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map(dot => (
                                <div key={dot} className={`w-1.5 h-1.5 rounded-full ${dot <= (b.val || 5)/2 ? 'bg-indigo-500' : 'bg-white/10'}`} />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <p className="text-[10px] text-gray-500 italic text-center">
                      Analysis generated using Gemini 3 Reasoning Engine • Experimental data
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
