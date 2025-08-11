'use client';

import { Typography } from '@/app/components/ui';
import { StyledFilter } from './styled';

type FilterOption<T> = {
  label: string;
  value: T;
};

interface FilterProps<T extends string> {
  options: FilterOption<T>[];
  selected: T | T[];
  onToggle: (value: T) => void;
}

export default function Filter<T extends string>({ options, selected, onToggle }: FilterProps<T>) {
  const isSelected = (value: T) => (Array.isArray(selected) ? selected.includes(value) : selected === value);

  return (
    <StyledFilter>
      {options.map(({ label, value }) => (
        <button key={value} className={isSelected(value) ? 'active' : ''} onClick={() => onToggle(value)}>
          <Typography variant="button">{label}</Typography>
        </button>
      ))}
    </StyledFilter>
  );
}
