import { useInfiniteQuery } from '@tanstack/react-query';
import { ComicQueryError, ComicResponse } from '../interface';
import { queries } from '@/app/lib/queries';

export function useComicsQuery(genre: string) {
  const { queryKey, queryFn, getNextPageParam } = queries.comics(genre);

  return useInfiniteQuery<ComicResponse, ComicQueryError>({
    queryKey,
    queryFn,
    getNextPageParam,
    staleTime: 1000 * 60 * 5,
    initialPageParam: 1,
  });
}
