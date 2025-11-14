import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Toast, ToastProps, ToastVariant } from './Toast';

export type ToastOptions = Omit<ToastProps, 'id' | 'onClose'> & {
  id?: string;
  duration?: number; // ms
};

type ToastItem = Required<Pick<ToastProps, 'id'>> & ToastOptions;

type ToastContextValue = {
  show: (options: ToastOptions | string) => string; // returns id
  success: (message: string | Omit<ToastOptions, 'variant'>) => string;
  error: (message: string | Omit<ToastOptions, 'variant'>) => string;
  warning: (message: string | Omit<ToastOptions, 'variant'>) => string;
  info: (message: string | Omit<ToastOptions, 'variant'>) => string;
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

function genId() {
  return Math.random().toString(36).slice(2, 10);
}

const DEFAULT_DURATION = 4000;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<string, number>());

  const remove = useCallback((id: string) => {
    setToasts((list) => list.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const add = useCallback((opts: ToastOptions | string, variant?: ToastVariant) => {
    const base: ToastOptions = typeof opts === 'string' ? { description: opts } : opts;
    const id = base.id ?? genId();
    const duration = base.duration ?? DEFAULT_DURATION;
    const item: ToastItem = {
      id,
      title: base.title,
      description: base.description,
      variant: (variant ?? base.variant) ?? 'default',
      duration,
    };
    setToasts((list) => [...list, item]);
    if (duration > 0) {
      const timer = window.setTimeout(() => remove(id), duration);
      timers.current.set(id, timer);
    }
    return id;
  }, [remove]);

  const value = useMemo<ToastContextValue>(() => ({
    show: (opts) => add(opts),
    success: (message) => add(typeof message === 'string' ? { description: message } : message, 'success'),
    error: (message) => add(typeof message === 'string' ? { description: message } : message, 'error'),
    warning: (message) => add(typeof message === 'string' ? { description: message } : message, 'warning'),
    info: (message) => add(typeof message === 'string' ? { description: message } : message, 'info'),
    dismiss: remove,
  }), [add, remove]);

  const container = (
    <div className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-end gap-2 p-4 sm:p-6">
      <div className="ml-auto flex w-full max-w-sm flex-col items-stretch gap-2">
        {toasts.map((t) => (
          <div key={t.id}>
            <Toast id={t.id} title={t.title} description={t.description} variant={t.variant} onClose={remove} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {typeof document !== 'undefined' ? createPortal(container, document.body) : null}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
