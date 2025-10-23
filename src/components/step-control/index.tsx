// Step Control Component
interface StepControlProps {
  step: number;
  onStepChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function StepControl({ step, onStepChange }: StepControlProps) {
  return (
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
}
