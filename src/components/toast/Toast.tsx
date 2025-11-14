import React from 'react';

export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

export type ToastProps = {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  onClose?: (id: string) => void;
};

const variantStyles: Record<ToastVariant, string> = {
  default:
    'bg-white text-gray-900 ring-1 ring-gray-200 shadow-md dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-700',
  success:
    'bg-green-50 text-green-900 ring-1 ring-green-200 shadow-md dark:bg-green-900/30 dark:text-green-100 dark:ring-green-800',
  error:
    'bg-red-50 text-red-900 ring-1 ring-red-200 shadow-md dark:bg-red-900/30 dark:text-red-100 dark:ring-red-800',
  warning:
    'bg-yellow-50 text-yellow-900 ring-1 ring-yellow-200 shadow-md dark:bg-yellow-900/30 dark:text-yellow-100 dark:ring-yellow-800',
  info:
    'bg-blue-50 text-blue-900 ring-1 ring-blue-200 shadow-md dark:bg-blue-900/30 dark:text-blue-100 dark:ring-blue-800',
};

const iconByVariant: Record<ToastVariant, React.ReactNode> = {
  default: null,
  success: (
    <svg className="h-5 w-5 text-green-600 dark:text-green-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 111.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  ),
  error: (
    <svg className="h-5 w-5 text-red-600 dark:text-red-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-5a1 1 0 112 0 1 1 0 01-2 0zm1-8a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  ),
  warning: (
    <svg className="h-5 w-5 text-yellow-600 dark:text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.72-1.36 3.485 0l6.518 11.59c.75 1.334-.213 2.99-1.742 2.99H3.48c-1.53 0-2.492-1.656-1.743-2.99L8.257 3.1zM11 14a1 1 0 10-2 0 1 1 0 002 0zm-1-2a1 1 0 01-1-1V8a1 1 0 112 0v3a1 1 0 01-1 1z" clipRule="evenodd" />
    </svg>
  ),
  info: (
    <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M18 10A8 8 0 11.001 10 8 8 0 0118 10zM9 9a1 1 0 112 0 1 1 0 01-2 0zm1 2a1 1 0 00-1 1v2a1 1 0 102 0v-2a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  ),
};

export function Toast({ id, title, description, variant = 'default', onClose }: ToastProps) {
  return (
    <div
      className={`pointer-events-auto flex w-80 max-w-[90vw] items-start gap-3 rounded-lg px-4 py-3 transition-all duration-300 ${variantStyles[variant]}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex-shrink-0 pt-0.5">{iconByVariant[variant]}</div>
      <div className="min-w-0 flex-1">
        {title && <div className="text-sm font-medium leading-5">{title}</div>}
        {description && (
          <div className="mt-0.5 text-xs leading-5 text-gray-600 dark:text-gray-300">{description}</div>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={() => onClose(id)}
          className="-m-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md text-gray-500 hover:bg-black/5 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 dark:text-gray-300 dark:hover:bg-white/5"
          aria-label="Close"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default Toast;
