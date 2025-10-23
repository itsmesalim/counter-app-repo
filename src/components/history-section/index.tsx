import type { HistoryItem } from "../card";
import HistoryItemData from "../history-item";


// History Section Component
interface HistorySectionProps {
  history: HistoryItem[];
  onClearHistory: () => void;
}

export default function HistorySection({ history, onClearHistory }: HistorySectionProps){
  const displayHistory = history.slice(-5).reverse();

  return (
    <div className="border-t border-gray-200 pt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800">
          Operation History
        </h3>
        <button
          onClick={onClearHistory}
          className="px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-lg hover:bg-amber-600 transition-colors"
        >
          Clear History
        </button>
      </div>

      {history.length === 0 ? (
        <p className="text-center text-gray-500 italic py-4">
          No operations yet
        </p>
      ) : (
        <ul className="space-y-2">
          {displayHistory.map((item) => (
            <HistoryItemData key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
};