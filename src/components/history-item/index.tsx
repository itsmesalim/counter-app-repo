import type { HistoryItem } from "../card";

// History Item Component
interface HistoryItemProps {
  item: HistoryItem;
}

export default function HistoryItemData({ item }: HistoryItemProps) {
  return (
    <li className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
      <span className="font-semibold text-gray-700">{item.action}</span>
      <span className="text-green-600 font-bold">→ {item.count}</span>
      <span className="text-sm text-gray-500">{item.timestamp}</span>
    </li>
  );
}