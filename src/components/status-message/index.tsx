// Status Message Component
interface StatusMessageProps {
  count: number;
}

export default function StatusMessage({ count }: StatusMessageProps){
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
