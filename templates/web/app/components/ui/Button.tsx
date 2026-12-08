import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

// app/components/ui: domainなしprimitivesのみ。featuresへの依存禁止
export function Button({ variant = 'primary', ...rest }: Props) {
  return <button data-variant={variant} {...rest} />;
}
