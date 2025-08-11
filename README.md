# Lezhin 코딩테스트 프로젝트

## 개발 환경

- **Framework**: [Next.js](https://nextjs.org/)
- **Language**: TypeScript
- **State Management**: React Query
- **Styling**: styled-components
- **Package Manager**: npm

---

## 로컬 개발 환경 실행 방법

1. 저장소 클론

```bash
git clone https://github.com/rE-O-dev/lezhin-test.git
cd lezhin
npm install
npm run dev
```

## 적용한 라이브러리 및 이유

### React Query

React Query는 서버 상태를 효율적으로 관리할 수 있는 라이브러리로,  
이번 테스트에서는 다음과 같은 이유로 도입했습니다:

- **데이터 페칭의 간결화**  
  `useQuery`, `useInfiniteQuery`를 통해 API 요청 로직을 컴포넌트에 쉽게 통합할 수 있습니다.

- **무한 스크롤 구현**  
  `useInfiniteQuery`를 사용해 페이지 기반의 데이터를 자연스럽게 로딩할 수 있습니다.

- **자동 캐싱 및 리페칭**  
  동일한 요청에 대해 캐시를 활용하고, 필요 시 자동으로 데이터를 갱신합니다.

- **에러 및 로딩 상태 관리**  
  `isLoading`, `isError`, `error` 등의 상태를 통해 UI에서 직관적으로 처리할 수 있습니다.

- **전역 에러 핸들링**  
  `QueryClient`의 `onError` 옵션을 통해 API 실패 시 로깅 및 알림 처리가 가능합니다.
