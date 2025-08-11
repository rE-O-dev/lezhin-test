'use client';

import React from 'react';

export const statusOptions = [
  { label: '연재중', value: 'ONGOING' },
  { label: '완결', value: 'COMPLETED' },
  { label: '무료회차 3개 이상', value: 'FREE_EPISODES' },
];

export function useStatusFilter() {
  const [selected, setSelected] = React.useState<string[]>([]);

  const toggle = (value: string) => {
    if (value === 'ONGOING') setSelected(['ONGOING']);
    else if (value === 'COMPLETED') setSelected(['COMPLETED']);
    else {
      setSelected((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
    }
  };

  return { selected, toggle, options: statusOptions };
}
