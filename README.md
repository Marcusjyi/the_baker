# 더베이커 (The Baker)

새집증후군 시공 전문 랜딩 페이지입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 열어 확인하세요.

## 빌드

```bash
npm run build
npm run preview
```

## 기술 스택

- React 18 + Vite
- Tailwind CSS
- Lucide React (아이콘)

## 섹션 구성

1. **Hero** - 메인 카피, CTA, 거실/청소기 이미지
2. **컬비청소 소개** - 일반 시공 vs 더베이커 비교
3. **타겟 고객** - 7가지 대상 고객군
4. **6단계 시공 과정** - 컬비청소 하이라이트
5. **정보 그리드** - FAQ, 이벤트, 창업 안내
6. **마무리 문구** + **스티키 푸터** CTA

## 커스터마이징

- 전화번호/카카오톡 링크: `src/components/StickyFooter.jsx`, `HeroSection.jsx`
- 이미지: Unsplash URL을 실제 사진으로 교체 가능
