'use client';

import styled from 'styled-components';
import { TypographyProps } from './interface';
import { TYPOGRAPHY_VARIANTS } from './constants';

export const StyledTypography = styled.p<Required<Pick<TypographyProps, 'variant'>>>`
  margin: 0;
  font-size: ${({ variant }) => TYPOGRAPHY_VARIANTS[variant].fontSize};
  font-weight: ${({ variant }) => TYPOGRAPHY_VARIANTS[variant].fontWeight};
  line-height: ${({ variant }) => TYPOGRAPHY_VARIANTS[variant].lineHeight};
`;
