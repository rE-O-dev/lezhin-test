import { Weekday } from '@/app/types/date';

export type ArtistRole = 'writer' | 'painter' | 'scripter' | 'original' | 'publisher' | 'label';

export interface ComicArtist {
  name: string;
  role: ArtistRole;
  email: string | null;
  id: string;
}

export interface ComicSchedule {
  periods: Weekday[];
  anchor: number;
}

export interface ComicItem {
  id: number;
  alias: string;
  title: string;
  artists: ComicArtist[];
  schedule: ComicSchedule;
  genres: string[];
  badges: string;
  freedEpisodeSize: number;
  contentsState: 'completed' | 'scheduled';
  isPrint: boolean;
  currentRank: number;
  previousRank: number;
  updatedAt: number;
  thumbnailSrc: string;
}

export interface ComicResponse {
  hasNext: boolean;
  count: number;
  data: ComicItem[];
}

interface ComicApiFailResponse {
  error: string;
}

export type ComicQueryError = {
  message: string;
  response?: {
    data?: ComicApiFailResponse;
    status?: number;
  };
};
