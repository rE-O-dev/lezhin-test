'use client';

import { ComicItem } from '@/app/api/comics/interface';
import { Typography } from '@/app/components/ui';
import React from 'react';

interface Props {
  artists: ComicItem['artists'];
}

export default function Writer(props: Props) {
  const { artists } = props;

  const writers = React.useMemo(() => {
    return artists
      .filter((artist) => {
        return artist.role === 'writer' || artist.role === 'painter' || artist.role === 'scripter';
      })
      .map((it) => it.name)
      .join(', ');
  }, [artists]);

  if (writers) {
    return (
      <div>
        <Typography>{writers}</Typography>
      </div>
    );
  }
  return null;
}
