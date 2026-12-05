import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'dark' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** sm = tombol kecil di kartu versi (tinggi 30px, font 12px). */
  size?: 'md' | 'sm';
  icon?: ReactNode;
}

export function Button({ variant = 'secondary', size = 'md', icon, className = '', type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>
      {icon}
      {children}
    </button>
  );
}
