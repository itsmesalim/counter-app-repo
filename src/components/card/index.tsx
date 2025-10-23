import { useState } from "react";
import CounterHeader from "../count-header";
import CounterDisplay from "../counter-display";
import StepControl from "../step-control";
import ControlButtons from "../control-buttons";
import HistoryItem from "../history-section";
import HistorySection from "../history-section";
import StatusMessage from "../status-message";

// Types
export type HistoryItem = {
  id: number;
  action: string;
  count: number;
  timestamp: string;
};

// Main Counter Component
export default function Counter() {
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
    setStep(isNaN(value) ? 0 : Math.max(0, Math.min(10, value)));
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

        <HistorySection history={history} onClearHistory={clearHistory} />

        <StatusMessage count={count} />
      </div>
    </div>
  );
}