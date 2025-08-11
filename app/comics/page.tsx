import { parseSearchParamAsEnum } from '@/lib/parseSearchParams';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { queries } from '../lib/queries';
import { urlSearchParamsToRecord } from '../lib/urlSearchParamsToRecord';
import Comics from './components/Comics';
import { allowedGenres } from './constants';

export default async function ComicsPage({ searchParams }: { searchParams: Promise<URLSearchParams> }) {
  const params = await searchParams;
  const recordParams = urlSearchParamsToRecord(new URLSearchParams(params));
  const genre = parseSearchParamAsEnum(recordParams, 'genre', allowedGenres, 'romance');

  const queryClient = new QueryClient();
  await queryClient.prefetchInfiniteQuery(queries.comics(genre));

  const dehydratedState = dehydrate(queryClient);

  return (
    <HydrationBoundary state={dehydratedState}>
      <Comics genre={genre} />
    </HydrationBoundary>
  );
}
