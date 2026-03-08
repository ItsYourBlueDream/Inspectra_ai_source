import { Loader2, AlertCircle, Bug, Zap, Shield, ThumbsUp, CheckCircle2 } from 'lucide-react';
import type { ReviewFeedback, ReviewFeedbackItem } from '../types';

interface ReviewPanelProps {
    review: ReviewFeedback | null;
    isLoading: boolean;
    error: string | null;
}

const SectionTemplate = ({ title, icon: Icon, items, colorClass }: { title: string, icon: any, items: ReviewFeedbackItem[], colorClass: string }) => {
    if (!items || items.length === 0) {
        return (
            <div className="mb-6">
                <h3 className={`text-md font-medium flex items-center gap-2 mb-3 ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                    {title}
                </h3>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-md p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-slate-300 text-sm">No issues detected.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="mb-6">
            <h3 className={`text-md font-medium flex items-center gap-2 mb-3 ${colorClass}`}>
                <Icon className="w-5 h-5" />
                {title}
            </h3>
            <div className="flex flex-col gap-3">
                {items.map((item, index) => (
                    <div key={index} className="bg-slate-800 border border-slate-700/50 rounded-md p-4">
                        <div className="flex items-start gap-2 mb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-current mt-2 opacity-70"></div>
                            <p className="text-sm font-medium text-slate-200">
                                {item.line && <span className="text-slate-500 mr-2 font-mono">[{item.line}]</span>}
                                {item.issue}
                            </p>
                        </div>
                        {item.fix && (
                            <div className="ml-3.5 pl-3 border-l-2 border-slate-700 mt-2">
                                <p className="text-xs text-slate-400 mb-1 font-medium uppercase tracking-wider">Suggested Fix:</p>
                                <p className="text-sm text-slate-300 font-mono bg-slate-900/50 p-2 rounded border border-slate-800">{item.fix}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export const ReviewPanel = ({ review, isLoading, error }: ReviewPanelProps) => {
    return (
        <div className="h-full flex flex-col bg-[#111827] border border-slate-700/80 rounded-md overflow-hidden shadow-xl">
            <div className="bg-[#111827] border-b border-slate-700/80 px-4 py-3 sticky top-0 z-10">
                <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-100">
                    <span>AI Feedback</span>
                    {review && !isLoading && <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20 ml-auto">Analysis Complete</span>}
                </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
                {isLoading ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4 min-h-[300px]">
                        <div className="relative">
                            <div className="w-12 h-12 rounded-full border-2 border-slate-700 border-t-blue-500 animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                            </div>
                        </div>
                        <p className="animate-pulse font-medium text-blue-400/80 tracking-wide text-sm uppercase">Analyzing your code...</p>
                    </div>
                ) : error ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 min-h-[300px]">
                        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4 text-red-400">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <p className="text-red-400 font-medium mb-2">Analysis Failed</p>
                        <p className="text-sm text-slate-400 max-w-sm">{error}</p>
                    </div>
                ) : review ? (
                    <div className="animate-in fade-in duration-500">
                        <SectionTemplate title="Syntax Errors" icon={AlertCircle} items={review.syntax_errors} colorClass="text-red-400" />
                        <SectionTemplate title="Logical Bugs" icon={Bug} items={review.logical_bugs} colorClass="text-orange-400" />
                        <SectionTemplate title="Performance Improvements" icon={Zap} items={review.performance} colorClass="text-yellow-400" />
                        <SectionTemplate title="Security Risks" icon={Shield} items={review.security} colorClass="text-rose-400" />
                        <SectionTemplate title="Best Practices" icon={ThumbsUp} items={review.best_practices} colorClass="text-blue-400" />
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center px-6 min-h-[300px]">
                        <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-4 border border-slate-700/50 shadow-inner">
                            <Shield className="w-8 h-8 text-slate-600" />
                        </div>
                        <p className="text-base text-slate-400 mb-2 font-medium">Ready for Review</p>
                        <p className="text-sm text-slate-500 max-w-[250px]">Paste your code and click "Analyze Code" to get instant, structured feedback.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
