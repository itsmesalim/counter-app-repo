// Counter Display Component
interface CounterDisplayProps {
  count: number;
}

export default function CounterDisplay({ count }: CounterDisplayProps) {
  return (
    <div className="text-center mb-8 p-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white">
      <h2 className="text-6xl font-bold mb-2 drop-shadow-md">{count}</h2>
      <p className="text-xl opacity-90">Current Count</p>
    </div>
  );
}
