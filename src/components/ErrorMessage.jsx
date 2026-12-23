import { AlertCircle, RotateCcw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="max-w-md mx-auto my-12 p-6 bg-rose-950/30 border border-rose-500/40 rounded-2xl text-center">
      <AlertCircle className="w-10 h-10 text-rose-400 mx-auto mb-3" />
      <h2 className="text-lg font-semibold text-rose-200">Something went wrong</h2>
      <p className="text-sm text-rose-300/90 mt-1 mb-5">
        {message || 'Unable to load movies right now. Please check your connection.'}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
