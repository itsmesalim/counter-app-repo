// Control Buttons Component
interface ControlButtonsProps {
  count: number;
  step: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export default function ControlButtons({
  count,
  step,
  onIncrement,
  onDecrement,
  onReset,
}: ControlButtonsProps) {
  return (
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
}
