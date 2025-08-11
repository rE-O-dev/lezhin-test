'use client';

import React from 'react';
import { StyledRank } from './styled';
import { ComicItem } from '@/app/api/comics/interface';
import { Typography } from '@/app/components/ui';

interface Props {
  currentRank: ComicItem['currentRank'];
  previousRank: ComicItem['previousRank'];
}

export default function Rank(props: Props) {
  const { currentRank, previousRank } = props;

  const rankDiff = React.useCallback(() => {
    const diff = currentRank - previousRank;
    /*
      추후 Theme이 들어온다면 Theme에 알맞은 color 지정
    */
    if (diff > 0) {
      return (
        <div className={'icon-wrap'}>
          <span className="material-symbols-outlined up">arrow_drop_up</span>
          <Typography variant={'caption'}>{diff}</Typography>
        </div>
      );
    } else if (diff < 0) {
      return (
        <div className={'icon-wrap'}>
          <span className="material-symbols-outlined down">arrow_drop_down</span>
          <Typography variant={'caption'}>{diff}</Typography>
        </div>
      );
    } else {
      return (
        <div className={'icon-wrap'}>
          <span className="material-symbols-outlined">check_indeterminate_small</span>
        </div>
      );
    }
  }, [currentRank, previousRank]);

  return (
    <StyledRank>
      <Typography variant={'heading1'}>{currentRank}</Typography>
      {rankDiff()}
    </StyledRank>
  );
}
