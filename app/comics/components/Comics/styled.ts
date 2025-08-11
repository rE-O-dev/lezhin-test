'use client';

import { media } from '@/app/utils/media';
import styled from 'styled-components';

export const StyledComics = styled.main`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 0 8px 0;
  & > .comic_list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  ${media.desktop} {
    & > .comic_list {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;
