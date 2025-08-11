'use client';

import styled from 'styled-components';

export const StyledFilter = styled.section`
  display: flex;
  gap: 4px;
  border: 1px solid;
  padding: 4px;

  & > button {
    border: 1px solid;
    color: black;
    min-width: 80px;
    padding: 4px;
    border-radius: 4px;

    &.active {
      background-color: black;
      color: white;
    }
  }
`;
