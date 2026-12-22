import { Search, X } from 'lucide-react';

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search notes, subjects, PYQs, or courses...',
  className = '',
  showButton = false,
  buttonLabel = 'Search',
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center ${className}`}>
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 ${
            showButton ? 'rounded-r-none border-r-0' : ''
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {showButton && (
        <button
          type="submit"
          className="rounded-r-xl bg-[#0f2342] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16325c] transition-colors border border-[#0f2342] dark:bg-blue-600 dark:border-blue-600 dark:hover:bg-blue-500 cursor-pointer"
        >
          {buttonLabel}
        </button>
      )}
    </form>
  );
}
