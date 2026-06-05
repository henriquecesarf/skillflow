import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import './Badge.css';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
}

export function Badge({ variant = 'default', children }: BadgeProps) {
  return <span className={cn('badge', `badge--${variant}`)}>{children}</span>;
}
