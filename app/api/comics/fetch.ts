import { baseUrl } from '../constants';
import { ComicResponse } from './interface';

export async function fetchComicsByGenre(genre: string, page: number): Promise<ComicResponse> {
  try {
    const res = await fetch(`${baseUrl}/mock/${genre}/page_${page}.json`);
    if (!res.ok) throw new Error('Network response was not ok');
    const json: ComicResponse = await res.json();
    return json;
  } catch (error) {
    console.error('❌ fetchComicsByGenre failed:', error);
    throw {
      message: '데이터를 불러오지 못했습니다.',
      response: {
        data: {
          error: 'API 요청 실패',
        },
      },
    };
  }
}
