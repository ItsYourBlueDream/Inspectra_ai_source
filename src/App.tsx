import { useState, useEffect } from "react";
import { Play, Sparkles, Beaker, FileCode2, Menu, X, Code2 } from "lucide-react";
import { CodeEditor } from "./components/CodeEditor";
import { ReviewPanel } from "./components/ReviewPanel";
import { Sidebar } from "./components/Sidebar";
import { analyzeCodeParams } from "./services/api";
import type { ReviewHistoryItem, ReviewFeedback } from "./types";

const LANGUAGES = [
  { id: "javascript", name: "JavaScript" },
  { id: "typescript", name: "TypeScript" },
  { id: "python", name: "Python" },
  { id: "java", name: "Java" },
  { id: "cpp", name: "C++" },
  { id: "csharp", name: "C#" },
  { id: "go", name: "Go" },
  { id: "rust", name: "Rust" },
];

const DEFAULT_CODE = `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`;

function App() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [language, setLanguage] = useState("javascript");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentReview, setCurrentReview] = useState<ReviewFeedback | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ReviewHistoryItem[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem("inspectra-history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const handleAnalyze = async () => {
    if (!code.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    try {
      const reviewData = await analyzeCodeParams(code, language);
      setCurrentReview(reviewData);

      const totalIssues =
        (reviewData.syntax_errors?.length || 0) +
        (reviewData.logical_bugs?.length || 0) +
        (reviewData.performance?.length || 0) +
        (reviewData.security?.length || 0) +
        (reviewData.best_practices?.length || 0);

      const summaryText = totalIssues === 0 ? "No issues detected" : `${totalIssues} issue${totalIssues === 1 ? '' : 's'} found`;

      // Save to history
      const newHistoryItem: ReviewHistoryItem = {
        id: crypto.randomUUID(),
        code,
        language,
        review: reviewData,
        summary: summaryText,
        timestamp: Date.now(),
      };

      const updatedHistory = [newHistoryItem, ...history].slice(0, 50); // Keep last 50
      setHistory(updatedHistory);
      localStorage.setItem("inspectra-history", JSON.stringify(updatedHistory));

    } catch (error) {
      console.error(error);
      setError("Failed to fetch review from API. Please ensure the backend server is running on port 3001.");
      setCurrentReview(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadHistoryItem = (item: ReviewHistoryItem) => {
    setCode(item.code);
    setLanguage(item.language);

    // Fallback for older history items that might still be primitive strings
    if (typeof item.review === 'string') {
      setError("This is an older review format that is no longer supported.");
      setCurrentReview(null);
    } else {
      setError(null);
      setCurrentReview(item.review);
    }

    // On mobile, close sidebar after selection
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear your review history?")) {
      setHistory([]);
      localStorage.removeItem("inspectra-history");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0f172a] text-slate-100 font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800/80 bg-[#111827] z-20 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 hover:bg-slate-800 rounded-md transition-colors text-slate-400 focus:outline-none"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-500" />
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Inspectra AI
            </h1>
          </div>
        </div>
        <div className="hidden sm:block text-sm text-slate-400 font-medium">
          Instant Code Feedback for Student Developers
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          isOpen={isSidebarOpen}
          history={history}
          onSelectReview={loadHistoryItem}
          onClearHistory={clearHistory}
        />

        <main className="flex-1 flex flex-col lg:flex-row p-4 gap-4 overflow-hidden w-full">
          {/* Editor Column */}
          <div className="flex-1 flex flex-col min-h-0 w-full lg:w-1/2">
            <div className="flex flex-wrap sm:flex-nowrap justify-between items-center mb-3 bg-[#111827] p-2 rounded-md border border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 mb-2 sm:mb-0">
                <FileCode2 className="w-4 h-4 text-slate-400" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-slate-800 text-sm text-slate-200 border border-slate-700 rounded px-2 py-1 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.id} value={lang.id}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setCode(DEFAULT_CODE);
                    setLanguage("javascript");
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 sm:flex-none border border-slate-700 rounded-md bg-slate-800 hover:bg-slate-700 shadow-sm"
                  title="Load example code"
                >
                  <Code2 className="w-3.5 h-3.5" /> Try Example
                </button>
                <button
                  onClick={() => setCode("")}
                  className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors flex-1 sm:flex-none border border-slate-700 rounded-md bg-transparent hover:bg-slate-800"
                >
                  Clear
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !code.trim()}
                  className="px-4 py-1.5 text-sm font-semibold bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-md transition-colors flex items-center justify-center gap-2 flex-grow sm:flex-grow-0 whitespace-nowrap shadow-sm shadow-blue-900/20"
                >
                  {isAnalyzing ? (
                    <>
                      <Beaker className="w-4 h-4 animate-pulse" /> Analyzing
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" /> Analyze Code
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-[300px] lg:min-h-0 relative rounded-md overflow-hidden border border-slate-700/80 shadow-xl bg-[#111827]">
              <CodeEditor
                code={code}
                language={language}
                onChange={(value) => setCode(value || "")}
              />
            </div>
          </div>

          {/* Feedback Column */}
          <div className="flex-1 flex flex-col min-h-[400px] lg:min-h-0 w-full lg:w-1/2">
            <ReviewPanel review={currentReview} isLoading={isAnalyzing} error={error} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
