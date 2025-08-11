'use client';

import Image from 'next/image';
import { getImageSizeFromUrl } from '@/app/lib/image';

interface Props {
  thumbnailSrc: string;
}
export default function Thumbnail(props: Props) {
  const { thumbnailSrc } = props;
  const { width, height } = getImageSizeFromUrl(thumbnailSrc);

  return <Image src={thumbnailSrc} alt={'comic-thumbnail'} width={width} height={height} />;
}
