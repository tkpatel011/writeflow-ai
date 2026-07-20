import { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { ToastContext } from '../../hooks';

const toastConfig = {
  success: {
    border: 'border-l-success',
    icon: <CheckCircle size={18} className="text-success" />,
  },
  error: {
    border: 'border-l-danger',
    icon: <XCircle size={18} className="text-danger" />,
  },
  info: {
    border: 'border-l-primary',
    icon: <Info size={18} className="text-primary" />,
  },
} as const;

export default function Toast() {
  const { toasts, removeToast } = useContext(ToastContext);

  return (
    <div
      className="fixed top-4 right-4 z-[200] flex flex-col gap-2 w-80"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const cfg = toastConfig[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 80 }}
              transition={{ duration: 0.25 }}
              className={`
                flex items-start gap-3 bg-surface border border-border
                border-l-4 ${cfg.border} rounded-xl p-4 shadow-lg
              `}
              role="alert"
            >
              <span className="mt-0.5 shrink-0">{cfg.icon}</span>
              <p className="flex-1 text-sm text-text">{toast.message}</p>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 text-text-muted hover:text-text transition-colors cursor-pointer"
                aria-label="Close notification"
              >
                <X size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
