import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isSuccess = toast.type === 'success';
        const Icon = isError ? AlertCircle : isSuccess ? CheckCircle2 : Info;

        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 border border-[#D9D9D9] bg-[#FFFFFF] p-4 dark:border-[#333333] dark:bg-[#181818]"
          >
            <Icon
              className={`h-4 w-4 shrink-0 mt-0.5 ${
                isError
                  ? 'text-[#111111] dark:text-white'
                  : 'text-[#2563EB]'
              }`}
            />
            <div className="flex-1 min-w-0">
              {toast.title && (
                <p className="text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-white">
                  {toast.title}
                </p>
              )}
              {toast.message && (
                <p className="text-xs text-[#777777] dark:text-[#A3A3A3] mt-1 leading-relaxed">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="text-[#777777] hover:text-[#111111] dark:hover:text-white p-0.5 cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
