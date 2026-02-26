// components/ui/Alert.tsx
import { ReactNode } from 'react';

interface AlertProps {
  children: ReactNode;
  variant?: 'danger' | 'success' | 'info';
  icon?: ReactNode;
  className?: string;
}

export function Alert({ 
  children, 
  variant = 'info', 
  icon,
  className = '' 
}: AlertProps) {
  const variants = {
    danger: 'bg-status-dangerBg border-status-dangerBorder text-status-dangerText',
    success: 'bg-accent-100 border-accent-500 text-accent-600',
    info: 'bg-brand-50 border-brand-200 text-text-main',
  };

  const defaultIcons = {
    danger: '⚠️',
    success: '✅',
    info: 'ℹ️',
  };

  return (
    <div 
      className={`rounded-xl px-4 py-3 border flex gap-3 items-start ${variants[variant]} ${className}`}
    >
      <span className="text-lg md:text-xl mt-0.5">
        {icon || defaultIcons[variant]}
      </span>
      <div className="flex-1 text-sm md:text-base">
        {children}
      </div>
    </div>
  );
}