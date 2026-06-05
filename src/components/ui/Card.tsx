import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import './Card.css';

interface CardProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function Card({ title, description, children, className }: CardProps) {
  return (
    <article className={cn('card', className)}>
      {(title || description) && (
        <header className="card__header">
          {title ? <h3 className="card__title">{title}</h3> : null}
          {description ? <p className="card__description">{description}</p> : null}
        </header>
      )}
      {children ? <div className="card__body">{children}</div> : null}
    </article>
  );
}
