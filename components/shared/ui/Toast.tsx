// components/shared/ui/Toast.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';

export interface Toast {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastContextType {
  toasts: Toast[];
  // Main methods
  addToast: (props: Omit<Toast, 'id'>) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
  // Convenience methods
  toast: (props: Omit<Toast, 'id'>) => string;
  success: (title: string, description?: string, duration?: number) => string;
  error: (title: string, description?: string, duration?: number) => string;
  warning: (title: string, description?: string, duration?: number) => string;
  info: (title: string, description?: string, duration?: number) => string;
  loading: (title: string, description?: string) => string;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    console.warn('useToast must be used within a ToastProvider');
    // Return a safe fallback instead of throwing
    return {
      toasts: [],
      addToast: () => '',
      dismiss: () => {},
      dismissAll: () => {},
      toast: () => '',
      success: () => '',
      error: () => '',
      warning: () => '',
      info: () => '',
      loading: () => '',
    };
  }
  return context;
};

interface ToastProviderProps {
  children: React.ReactNode;
  limit?: number;
}

export const ToastProvider = ({ children, limit = 3 }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((props: Omit<Toast, 'id'>): string => {
    const id = Math.random().toString(36).substring(2, 9);
    
    const newToast: Toast = {
      ...props,
      id,
      duration: props.duration ?? (props.type === 'loading' ? 0 : 5000),
    };

    setToasts(prev => {
      const newToasts = [newToast, ...prev];
      return newToasts.slice(0, limit);
    });

    return id;
  }, [limit]);

  // Alias for addToast
  const toast = useCallback((props: Omit<Toast, 'id'>): string => {
    return addToast(props);
  }, [addToast]);

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);

  // Convenience methods
  const success = useCallback((title: string, description?: string, duration?: number) => {
    return addToast({ title, description, type: 'success', duration });
  }, [addToast]);

  const error = useCallback((title: string, description?: string, duration?: number) => {
    return addToast({ title, description, type: 'error', duration });
  }, [addToast]);

  const warning = useCallback((title: string, description?: string, duration?: number) => {
    return addToast({ title, description, type: 'warning', duration });
  }, [addToast]);

  const info = useCallback((title: string, description?: string, duration?: number) => {
    return addToast({ title, description, type: 'info', duration });
  }, [addToast]);

  const loading = useCallback((title: string, description?: string) => {
    return addToast({ title, description, type: 'loading', duration: 0 });
  }, [addToast]);

  return (
    <ToastContext.Provider
      value={{
        toasts,
        addToast,
        toast,
        dismiss,
        dismissAll,
        success,
        error,
        warning,
        info,
        loading,
      }}
    >
      {children}
      <Toaster />
    </ToastContext.Provider>
  );
};

export const Toaster = () => {
  const { toasts, dismiss } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 p-4 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
      ))}
    </div>
  );
};

interface ToastItemProps {
  toast: Toast;
  onDismiss: (id: string) => void;
}

const ToastItem = ({ toast, onDismiss }: ToastItemProps) => {
  const { title, description, type, action, duration = 5000 } = toast;

  useEffect(() => {
    if (duration === 0 || type === 'loading') return;

    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, toast.id, onDismiss, type]);

  const icon = {
    success: <CheckCircle className="h-5 w-5 text-green-500" />,
    error: <AlertCircle className="h-5 w-5 text-red-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
    loading: <Loader2 className="h-5 w-5 text-gray-500 animate-spin" />,
  }[type];

  const bgColor = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200',
    loading: 'bg-gray-50 border-gray-200',
  }[type];

  const textColor = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800',
    loading: 'text-gray-800',
  }[type];

  return (
    <div
      className={cn(
        'pointer-events-auto relative w-full overflow-hidden rounded-lg border shadow-lg transition-all duration-300 animate-in slide-in-from-right-10',
        bgColor
      )}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className="flex items-start p-4">
        <div className="flex-shrink-0 mr-3">{icon}</div>
        <div className="flex-1">
          <h3 className={cn('font-medium', textColor)}>{title}</h3>
          {description && (
            <p className={cn('mt-1 text-sm opacity-90', textColor)}>{description}</p>
          )}
          {action && (
            <button
              onClick={() => {
                action.onClick();
                onDismiss(toast.id);
              }}
              className={cn(
                'mt-2 text-sm font-medium hover:underline',
                textColor
              )}
            >
              {action.label}
            </button>
          )}
        </div>
        {type !== 'loading' && (
          <button
            onClick={() => onDismiss(toast.id)}
            className="flex-shrink-0 ml-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      
      {/* Progress bar for timed toasts */}
      {duration > 0 && type !== 'loading' && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-current opacity-20">
          <div
            className="h-full bg-current transition-all duration-linear"
            style={{
              width: '100%',
              animation: `shrink ${duration}ms linear forwards`,
            }}
          />
        </div>
      )}
    </div>
  );
};

// Add CSS animations with proper client-side check
if (typeof document !== 'undefined') {
  // Check if style already exists
  if (!document.getElementById('toast-animations')) {
    const style = document.createElement('style');
    style.id = 'toast-animations';
    style.textContent = `
      @keyframes shrink {
        from { width: 100%; }
        to { width: 0%; }
      }
      @keyframes slideInFromRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      .animate-in {
        animation: slideInFromRight 0.3s ease-out;
      }
    `;
    document.head.appendChild(style);
  }
}

// Global toast object for use outside React components
let toastContext: ToastContextType | null = null;

export const toast = {
  setContext: (context: ToastContextType) => {
    toastContext = context;
  },
  addToast: (props: Omit<Toast, 'id'>) => {
    if (toastContext) {
      return toastContext.addToast(props);
    }
    console.warn('Toast context not set. Make sure ToastProvider is mounted.');
    return '';
  },
  success: (title: string, description?: string, duration?: number) => {
    if (toastContext) {
      return toastContext.success(title, description, duration);
    }
    console.warn('Toast context not set. Make sure ToastProvider is mounted.');
    return '';
  },
  error: (title: string, description?: string, duration?: number) => {
    if (toastContext) {
      return toastContext.error(title, description, duration);
    }
    console.warn('Toast context not set. Make sure ToastProvider is mounted.');
    return '';
  },
  warning: (title: string, description?: string, duration?: number) => {
    if (toastContext) {
      return toastContext.warning(title, description, duration);
    }
    console.warn('Toast context not set. Make sure ToastProvider is mounted.');
    return '';
  },
  info: (title: string, description?: string, duration?: number) => {
    if (toastContext) {
      return toastContext.info(title, description, duration);
    }
    console.warn('Toast context not set. Make sure ToastProvider is mounted.');
    return '';
  },
  loading: (title: string, description?: string) => {
    if (toastContext) {
      return toastContext.loading(title, description);
    }
    console.warn('Toast context not set. Make sure ToastProvider is mounted.');
    return '';
  },
  dismiss: (id: string) => {
    if (toastContext) {
      toastContext.dismiss(id);
    }
  },
  dismissAll: () => {
    if (toastContext) {
      toastContext.dismissAll();
    }
  },
};

// Simplified ToastProvider that sets global context
export const ToastProviderWithContext = ({ children, limit = 3 }: ToastProviderProps) => {
  return (
    <ToastProvider limit={limit}>
      {children}
      <SetGlobalToastContext />
    </ToastProvider>
  );
};

const SetGlobalToastContext = () => {
  const context = useToast();
  
  useEffect(() => {
    toast.setContext(context);
  }, [context]);

  return null;
};

export default ToastProvider;