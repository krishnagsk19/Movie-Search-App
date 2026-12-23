import { Loader2 } from 'lucide-react';

export default function Loader({ message = 'Loading movies...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-300">
      <Loader2 className="w-10 h-10 text-amber-500 animate-spin mb-3" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
