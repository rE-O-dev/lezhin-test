'use client';

import { useComicsQuery } from '@/app/api/comics/queries';
import { Typography } from '@/app/components/ui';
import { useScrollTrigger } from '@/app/hooks/useScrollTrigger';
import { withErrorBoundary } from '@/app/utils/errorBoundary/withErrorBoundary';
import React from 'react';
import { GenreValue } from '../../inteface';
import ComicItem from '../ComicItem';
import Filter from '../Filter';
import { useGenreFilter } from './hooks/useGenreFilter';
import { useStatusFilter } from './hooks/useStatusFilter';
import { StyledComics } from './styled';

function Comics({ genre }: { genre: GenreValue }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isError, error } = useComicsQuery(genre);

  const { selected: selectedStatus, toggle: toggleStatus, options: statusOptions } = useStatusFilter();
  const { selected: selectedGenre, toggle: toggleGenre, options: genreOptions } = useGenreFilter(genre);

  const loaderRef = useScrollTrigger(fetchNextPage, !!hasNextPage, {
    threshold: 0.5,
    rootMargin: '100px',
  });

  const comics = React.useMemo(() => {
    if (!data) {
      return [];
    }

    return data.pages
      .flatMap((page) => page.data)
      .filter((it) => {
        if (selectedStatus.includes('ONGOING') && it.contentsState !== 'scheduled') return false;
        if (selectedStatus.includes('COMPLETED') && it.contentsState !== 'completed') return false;
        if (selectedStatus.includes('FREE_EPISODES') && it.freedEpisodeSize < 3) return false;

        return true;
      });
  }, [data, selectedStatus]);

  if (isError) {
    const errorMessage = error?.response?.data?.error ?? '데이터를 불러오는 중 문제가 발생했습니다.';

    return (
      <StyledComics>
        <Typography>{errorMessage}</Typography>
        <button onClick={() => window.location.reload()}>다시 시도</button>
      </StyledComics>
    );
  }

  return (
    <StyledComics>
      <Typography variant={'heading1'}>
        {genreOptions.find((it) => it.value === selectedGenre)?.label || '로맨스'} 장르 랭킹
      </Typography>
      <Filter<GenreValue> selected={selectedGenre} options={genreOptions} onToggle={toggleGenre} />
      <Filter selected={selectedStatus} options={statusOptions} onToggle={toggleStatus} />
      <div className={'comic_list'}>
        {comics.map((comic) => {
          return <ComicItem key={comic.id} comic={comic} />;
        })}
      </div>
      {hasNextPage && <div ref={loaderRef} style={{ height: '1px' }} />}
      {isFetchingNextPage && <p>다음 페이지 불러오는 중...</p>}
    </StyledComics>
  );
}

export default withErrorBoundary(Comics);
