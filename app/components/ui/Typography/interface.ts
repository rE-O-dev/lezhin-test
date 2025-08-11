import { JSX } from 'react';
import { TYPOGRAPHY_VARIANTS } from './constants';

export type Variant = keyof typeof TYPOGRAPHY_VARIANTS;

export interface TypographyProps {
  children: React.ReactNode;
  variant?: Variant;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}
