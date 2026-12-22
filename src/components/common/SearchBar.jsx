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
    <form
      onSubmit={handleSubmit}
      className={`relative flex ${
        showButton ? 'flex-col sm:flex-row' : 'flex-row'
      } items-stretch ${className}`}
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full min-h-[46px] border border-[#D9D9D9] bg-[#FFFFFF] py-3 pl-10 pr-9 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#181818] dark:text-white dark:placeholder:text-[#777777] ${
            showButton ? 'sm:border-r-0' : ''
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {showButton && (
        <button
          type="submit"
          className="min-h-[46px] bg-[#2563EB] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] transition-colors border border-[#2563EB] hover:border-[#1D4ED8] cursor-pointer"
        >
          {buttonLabel}
        </button>
      )}
    </form>
  );
}
