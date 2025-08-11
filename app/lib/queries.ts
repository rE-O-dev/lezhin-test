import { fetchComicsByGenre } from '../api/comics/fetch';
import { ComicResponse } from '../api/comics/interface';
import { QUERY_KEYS } from '../constants/queryKeys';

import { QueryFunctionContext } from '@tanstack/react-query';

export const queries = {
  comics: (genre: string) => ({
    queryKey: QUERY_KEYS.comics(genre),

    queryFn: ({ pageParam }: QueryFunctionContext<readonly unknown[], unknown>) => {
      const page = typeof pageParam === 'number' ? pageParam : 1;
      return fetchComicsByGenre(genre, page);
    },

    getNextPageParam: (lastPage: ComicResponse, allPages: ComicResponse[]) =>
      lastPage.hasNext ? allPages.length + 1 : undefined,

    initialPageParam: 1,
  }),
};
