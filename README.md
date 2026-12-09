# SHELLAB (쉘랩) · ESPORTS GEAR FITTING LAB

이스포츠 게이머용 마우스 핏 진단 & 무료 목업 체험 키트 신청 웹앱.

손 크기·그립·불편한 점·주력 게임·에임 성향·예산으로 인기 마우스 10종의 매칭률(0~99%)을 계산하고, 상위 모델의 실물 크기 쉘 목업 3종을 7일 무료 체험 키트로 신청합니다.

## 기술 스택
- Next.js 15 (App Router, 정적 export) · TypeScript · Tailwind CSS v4
- lucide-react 아이콘 · Zustand + localStorage (진단 결과·키트·신청 내역·평가 유지)

## 실행
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 정적 사이트를 out/ 에 생성
npm run build:demo # 앱 전체를 dist-artifact/index.html 한 파일로 묶은 데모
```

## 구조
| 경로 | 내용 |
| --- | --- |
| `src/data/mice.ts` | 마우스 10종 스펙 DB |
| `src/lib/matcher.ts` | 매칭 알고리즘 · 추천 사유 생성 |
| `src/lib/store.ts` | Zustand 상태 + localStorage 영속화 |
| `src/views/*` | 5개 화면 (`/`, `/diagnose`, `/result`, `/checkout`, `/feedback`) |
| `src/components/HandMeasureGuide.tsx` | SVG 손 측정 가이드 |
| `src/components/MouseImage.tsx` | 제품 이미지 + 자동 폴백 UI |

## 마우스 이미지 넣기
`public/images/mice/[id].png` 에 PNG를 넣으면 자동으로 표시됩니다 (id는 `src/data/mice.ts` 참고). 파일이 없으면 스펙 비율로 그린 탑다운 실루엣 카드가 대신 나옵니다.

## 배포 (Vercel)
1. https://vercel.com/new 에서 이 GitHub 저장소를 Import
2. Framework: Next.js 자동 인식 → Deploy

정적 export라 GitHub Pages·Netlify 등에 `out/` 폴더만 올려도 동작합니다.

> 프로 사용 태그는 리그/종목 단위 예시입니다. 실제 선수명은 운영 전 최신 정보로 검증 후 교체하세요.
