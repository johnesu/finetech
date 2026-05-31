import * as React from 'react';
import { cn } from '../lib/utils';

export interface DropdownItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick: () => void;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'start' | 'end';
  className?: string;
}

const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  ({ trigger, items, align = 'start', className }, ref) => {
    const [open, setOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    React.useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
      };
      if (open) document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [open]);

    return (
      <div ref={dropdownRef} className={cn('relative inline-block', className)}>
        <div onClick={() => setOpen(!open)}>{trigger}</div>
        {open && (
          <div
            ref={ref}
            className={cn(
              'absolute z-50 mt-1 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 shadow-md animate-fade-in',
              align === 'end' ? 'right-0' : 'left-0',
            )}
          >
            {items.map((item) => (
              <button
                key={item.key}
                disabled={item.disabled}
                onClick={() => {
                  item.onClick();
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center gap-2 rounded-sm px-3 py-2 text-sm outline-none transition-colors',
                  item.disabled && 'cursor-not-allowed opacity-50',
                  item.danger
                    ? 'text-destructive hover:bg-destructive/10'
                    : 'hover:bg-accent hover:text-accent-foreground',
                )}
              >
                {item.icon && <span className="h-4 w-4 shrink-0">{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  },
);
Dropdown.displayName = 'Dropdown';

export { Dropdown };
