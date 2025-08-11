'use client';

import { TypographyProps } from './interface';
import { StyledTypography } from './styled';

export const Typography = ({ children, variant = 'body', as = 'p', className }: TypographyProps) => {
  return (
    <StyledTypography as={as} variant={variant} className={className}>
      {children}
    </StyledTypography>
  );
};
