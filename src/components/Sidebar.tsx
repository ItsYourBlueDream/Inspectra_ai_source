import { Clock, Trash2 } from "lucide-react";
import type { ReviewHistoryItem } from "../types";

interface SidebarProps {
    history: ReviewHistoryItem[];
    onSelectReview: (review: ReviewHistoryItem) => void;
    onClearHistory: () => void;
    isOpen: boolean;
}

export const Sidebar = ({ history, onSelectReview, onClearHistory, isOpen }: SidebarProps) => {
    if (!isOpen) return null;

    return (
        <div className="w-64 bg-[#111827] border-r border-slate-700/80 flex flex-col h-full absolute md:relative z-10 transition-all shadow-xl">
            <div className="p-4 border-b border-slate-700/80 flex justify-between items-center bg-[#111827] sticky top-0">
                <h2 className="font-semibold text-slate-200 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-400" /> History
                </h2>
                {history.length > 0 && (
                    <button
                        onClick={onClearHistory}
                        className="text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors p-1.5 rounded-md"
                        title="Clear History"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}
            </div>
            <div className="overflow-y-auto flex-1 p-3 custom-scrollbar">
                {history.length === 0 ? (
                    <div className="text-sm text-slate-500 text-center mt-6 flex flex-col items-center gap-2">
                        <Clock className="w-8 h-8 opacity-20" />
                        No previous reviews.
                    </div>
                ) : (
                    <div className="space-y-2">
                        {history.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onSelectReview(item)}
                                className="w-full text-left p-3 rounded-md bg-slate-800/50 hover:bg-slate-800 transition-colors group border border-slate-700/50 hover:border-blue-500/50 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            >
                                <div className="text-sm font-semibold text-slate-200 truncate mb-1 group-hover:text-blue-400 transition-colors">
                                    {item.language} Review
                                </div>
                                <div className="text-xs text-slate-400 mb-2 truncate font-medium">
                                    {item.summary || "Review saved"}
                                </div>
                                <div className="text-[11px] text-slate-500 flex justify-between items-center">
                                    <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                                    <span className="text-slate-600 truncate max-w-[80px]">
                                        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
