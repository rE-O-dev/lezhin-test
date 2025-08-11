'use client';

import { ComicItem as ComicItemType } from '@/app/api/comics/interface';
import { Typography } from '@/app/components/ui';
import { getKoreanWeekday } from '@/app/utils/getKoreanWeekday';
import Rank from '../Rank';
import Thumbnail from '../Thumbnail';
import Writer from '../Writer';
import { StyledComicItem } from './styled';

interface Props {
  comic: ComicItemType;
}

export default function ComicItem(props: Props) {
  const { comic } = props;

  return (
    <StyledComicItem>
      <Thumbnail thumbnailSrc={comic.thumbnailSrc} />
      <Rank currentRank={comic.currentRank} previousRank={comic.previousRank} />
      <article className={'info'}>
        <Typography className="title" variant={'heading3'}>
          {comic.title}
        </Typography>
        <Writer artists={comic.artists} />
        {comic.freedEpisodeSize > 0 && <Typography>{comic.freedEpisodeSize}회 무료</Typography>}
        {comic.contentsState === 'completed' ? (
          <Typography>완결</Typography>
        ) : (
          <Typography>매주 {comic.schedule.periods.map((it) => getKoreanWeekday(it)).join(', ')} 연재</Typography>
        )}
      </article>
    </StyledComicItem>
  );
}
