import { useState } from "react";

// Types
interface HistoryItem {
  id: number;
  action: string;
  count: number;
  timestamp: string;
}

// Header Component
const CounterHeader = () => (
  <header className="text-center mb-8">
    <h1 className="text-3xl font-bold text-gray-800 mb-2">
      React Counter App
    </h1>
    <p className="text-gray-600">
      Learn React with this interactive counter
    </p>
  </header>
);

// Counter Display Component
interface CounterDisplayProps {
  count: number;
}

const CounterDisplay = ({ count }: CounterDisplayProps) => (
  <div className="text-center mb-8 p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white">
    <h2 className="text-6xl font-bold mb-2 drop-shadow-md">{count}</h2>
    <p className="text-xl opacity-90">Current Count</p>
  </div>
);

// Step Control Component
interface StepControlProps {
  step: number;
  onStepChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const StepControl = ({ step, onStepChange }: StepControlProps) => (
  <div className="text-center mb-6">
    <label htmlFor="step" className="font-semibold text-gray-700 mr-3">
      Step Size:
    </label>
    <input
      id="step"
      type="number"
      value={step}
      onChange={onStepChange}
      min="1"
      max="10"
      className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg text-center focus:outline-none focus:border-blue-500 transition-colors"
    />
  </div>
);

// Control Buttons Component
interface ControlButtonsProps {
  count: number;
  step: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

const ControlButtons = ({
  count,
  step,
  onIncrement,
  onDecrement,
  onReset
}: ControlButtonsProps) => (
  <div className="flex justify-center gap-4 mb-8 flex-wrap">
    <button
      onClick={onDecrement}
      disabled={count - step < -100}
      className="px-6 py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-500 transition-all duration-200 hover:shadow-lg active:scale-95 min-w-[100px]"
    >
      -{step}
    </button>

    <button
      onClick={onReset}
      className="px-6 py-3 bg-gray-500 text-white font-bold rounded-lg hover:bg-gray-600 transition-all duration-200 hover:shadow-lg active:scale-95 min-w-[100px]"
    >
      Reset
    </button>

    <button
      onClick={onIncrement}
      disabled={count + step > 100}
      className="px-6 py-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-500 transition-all duration-200 hover:shadow-lg active:scale-95 min-w-[100px]"
    >
      +{step}
    </button>
  </div>
);

// History Item Component
interface HistoryItemProps {
  item: HistoryItem;
}

const HistoryItem = ({ item }: HistoryItemProps) => (
  <li className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
    <span className="font-semibold text-gray-700">
      {item.action}
    </span>
    <span className="text-green-600 font-bold">
      → {item.count}
    </span>
    <span className="text-sm text-gray-500">
      {item.timestamp}
    </span>
  </li>
);

// History Section Component
interface HistorySectionProps {
  history: HistoryItem[];
  onClearHistory: () => void;
}

const HistorySection = ({ history, onClearHistory }: HistorySectionProps) => {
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
            <HistoryItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
};

// Status Message Component
interface StatusMessageProps {
  count: number;
}

const StatusMessage = ({ count }: StatusMessageProps) => {
  const getStatusMessage = (): string => {
    if (count > 50) return "Count is getting high! 🚀";
    if (count < -50) return "Count is getting low! 📉";
    if (count === 0) return "Count is at zero! ⚖️";
    return "";
  };

  const statusMessage = getStatusMessage();

  if (!statusMessage) return null;

  return (
    <div className="mt-6 text-center">
      <p
        className={`inline-block px-4 py-2 rounded-lg font-bold ${
          count > 50
            ? "bg-yellow-100 text-yellow-800"
            : count < -50
            ? "bg-red-100 text-red-800"
            : "bg-teal-100 text-teal-800"
        }`}
      >
        {statusMessage}
      </p>
    </div>
  );
};

// Main Counter Component
export default function CounterMain() {
  const [count, setCount] = useState<number>(0);
  const [step, setStep] = useState<number>(1);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Event handlers
  const increment = (): void => {
    const newCount = count + step;
    setCount(newCount);
    addToHistory(`Incremented by ${step}`, newCount);
  };

  const decrement = (): void => {
    const newCount = count - step;
    setCount(newCount);
    addToHistory(`Decremented by ${step}`, newCount);
  };

  const reset = (): void => {
    setCount(0);
    addToHistory("Reset to 0", 0);
  };

  const handleStepChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value = parseInt(e.target.value);
    setStep(isNaN(value) ? 1 : Math.max(1, Math.min(10, value)));
  };

  const addToHistory = (action: string, currentCount: number): void => {
    const newItem: HistoryItem = {
      id: Date.now(),
      action,
      count: currentCount,
      timestamp: new Date().toLocaleTimeString(),
    };
    setHistory((prev) => [...prev, newItem]);
  };

  const clearHistory = (): void => {
    setHistory([]);
  };

  return (
    <div className="max-w-md mx-auto font-sans">
      <CounterHeader />
      
      {/* Main Counter Container */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <CounterDisplay count={count} />
        
        <StepControl step={step} onStepChange={handleStepChange} />
        
        <ControlButtons
          count={count}
          step={step}
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
        />
        
        <HistorySection 
          history={history} 
          onClearHistory={clearHistory} 
        />
        
        <StatusMessage count={count} />
      </div>
    </div>
  );
}