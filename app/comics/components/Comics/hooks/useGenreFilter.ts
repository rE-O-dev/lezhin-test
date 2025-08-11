'use client';

import { allowedGenres } from '@/app/comics/constants';
import { GenreValue } from '@/app/comics/inteface';
import { useRouter, useSearchParams } from 'next/navigation';

export const genreOptions = allowedGenres.map((value) => ({
  label: value === 'romance' ? '로맨스' : '드라마', // 필요 시 label 매핑
  value,
}));

export function useGenreFilter(initialGenre: GenreValue) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentGenre = (searchParams.get('genre') as GenreValue) ?? initialGenre;

  const toggle = (value: GenreValue) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set('genre', value);
    router.push(`?${newParams.toString()}`);
  };

  return {
    selected: currentGenre,
    toggle,
    options: genreOptions,
  };
}
