'use client';

import styled from 'styled-components';

export const StyledRank = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  & > .icon-wrap {
    display: flex;
    align-items: center;
    & > .material-symbols-outlined {
      &.up {
        color: red;
      }
      &.down {
        color: blue;
      }
    }
  }
`;
