import * as React from 'react';
import { cn } from '../lib/utils';

export interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
}

export interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  variant?: 'underline' | 'pills' | 'buttons';
  className?: string;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ tabs, activeTab, onTabChange, variant = 'underline', className }, ref) => (
    <div
      ref={ref}
      role="tablist"
      className={cn(
        'flex',
        variant === 'underline' && 'border-b',
        variant === 'pills' && 'gap-1',
        variant === 'buttons' && 'gap-2',
        className,
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          disabled={tab.disabled}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            variant === 'underline' &&
              'border-b-2 px-4 py-3 -mb-px border-transparent hover:border-muted-foreground/30 data-[selected=true]:border-primary data-[selected=true]:text-primary',
            variant === 'pills' &&
              'rounded-md px-4 py-2 hover:bg-muted data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground',
            variant === 'buttons' &&
              'rounded-md border px-4 py-2 hover:bg-accent data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground data-[selected=true]:border-primary',
            tab.disabled && 'cursor-not-allowed opacity-50',
          )}
        >
          {tab.icon && <span className="h-4 w-4">{tab.icon}</span>}
          {tab.label}
          {tab.badge !== undefined && (
            <span className="ml-1 rounded-full bg-primary/20 px-1.5 py-0.5 text-xs font-medium data-[selected=true]:bg-primary-foreground/20">
              {tab.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  ),
);
Tabs.displayName = 'Tabs';

export interface TabPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  active: boolean;
  children: React.ReactNode;
}

const TabPanel = React.forwardRef<HTMLDivElement, TabPanelProps>(
  ({ active, children, className, ...props }, ref) => {
    if (!active) return null;
    return (
      <div
        ref={ref}
        role="tabpanel"
        className={cn('pt-4 focus-visible:outline-none', className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);
TabPanel.displayName = 'TabPanel';

export { Tabs, TabPanel };
