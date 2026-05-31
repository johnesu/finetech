import * as React from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const toastVariants = cva(
  'group pointer-events-auto relative flex w-full items-center gap-3 overflow-hidden rounded-lg border p-4 shadow-lg animate-slide-in-from-top',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground',
        success: 'border-success/50 bg-success/10 text-success-foreground',
        error: 'border-destructive/50 bg-destructive/10 text-destructive-foreground',
        warning: 'border-warning/50 bg-warning/10 text-warning-foreground',
        info: 'border-info/50 bg-info/10 text-info-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

const iconMap = {
  default: Info,
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  message: string;
  description?: string;
  onClose?: () => void;
  duration?: number;
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = 'default', message, description, onClose, ...props }, ref) => {
    const Icon = iconMap[variant ?? 'default'];

    return (
      <div
        ref={ref}
        className={cn(toastVariants({ variant }), className)}
        role="alert"
        {...props}
      >
        <Icon className="h-5 w-5 shrink-0" />
        <div className="flex-1 space-y-1">
          <p className="text-sm font-semibold">{message}</p>
          {description && (
            <p className="text-sm opacity-90">{description}</p>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="shrink-0 rounded-md p-1 transition-colors hover:bg-accent focus:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  },
);
Toast.displayName = 'Toast';

export interface ToastContainerProps {
  toasts: Array<ToastProps & { id: string }>;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

const ToastContainer = React.forwardRef<HTMLDivElement, ToastContainerProps>(
  ({ toasts, position = 'top-right' }, ref) => {
    const positionClasses = {
      'top-right': 'top-4 right-4',
      'top-left': 'top-4 left-4',
      'bottom-right': 'bottom-4 right-4',
      'bottom-left': 'bottom-4 left-4',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'fixed z-[100] flex flex-col gap-2 max-w-sm w-full',
          positionClasses[position],
        )}
      >
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} />
        ))}
      </div>
    );
  },
);
ToastContainer.displayName = 'ToastContainer';

export { Toast, ToastContainer, toastVariants };
