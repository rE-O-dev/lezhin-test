'use client';

import styled from 'styled-components';

export const StyledComicItem = styled.section`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px;
  border: 1px solid;

  & > .info {
    display: flex;
    flex-direction: column;
    & > title {
      margin-bottom: 4px;
    }
  }
`;
