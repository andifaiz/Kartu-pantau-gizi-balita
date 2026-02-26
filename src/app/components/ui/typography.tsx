// // components/ui/Typography.tsx
import { HTMLAttributes, JSX, ReactNode } from 'react';

// interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
//   children: ReactNode;
//   level?: 1 | 2 | 3;
//   className?: string;
// }

// export function Heading({ 
//   children, 
//   level = 1, 
//   className = '', 
//   ...props 
// }: HeadingProps) {
//   const levels = {
//     1: 'text-2xl md:text-3xl font-bold text-text-main',
//     2: 'text-lg md:text-xl font-semibold text-text-main',
//     3: 'text-base md:text-lg font-semibold text-text-main',
//   };

//   const Component = `h${level}` as keyof JSX.IntrinsicElements;

//   return (
//     <Component 
//       className={`${levels[level]} ${className}`}
//       {...props}
//     >
//       {children}
//     </Component>
//   );
// }

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  variant?: 'body' | 'muted' | 'small';
  className?: string;
}

export function Text({ 
  children, 
  variant = 'body', 
  className = '', 
  ...props 
}: TextProps) {
  const variants = {
    body: 'text-sm md:text-base text-text-main',
    muted: 'text-sm md:text-base text-text-muted',
    small: 'text-xs text-text-muted',
  };

  return (
    <p 
      className={`${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}