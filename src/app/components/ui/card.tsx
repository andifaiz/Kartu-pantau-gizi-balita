// components/ui/Card.tsx
import { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'soft' | 'bordered';
}

export function Card({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}: CardProps) {
  const variants = {
    default: 'bg-white rounded-2xl shadow-soft',
    soft: 'bg-white rounded-xl shadow-soft',
    bordered: 'bg-white rounded-xl border border-gray-200',
  };

  return (
    <div 
      className={`${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
