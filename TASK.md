# AX 교육센터 웹 플랫폼 개발 태스크

> PRD.md 기반 개발 작업 목록 (v1.1)

---

## Phase 1: 프로젝트 초기 설정

### 1.1 프로젝트 생성 및 기본 설정
- [ ] Next.js 14+ 프로젝트 생성 (App Router)
- [ ] TypeScript 설정
- [ ] Tailwind CSS 설정
- [ ] shadcn/ui 설치 및 설정
- [ ] Framer Motion 설치
- [ ] 프로젝트 폴더 구조 설계

### 1.2 디자인 시스템 구축
- [ ] 컬러 팔레트 설정 (tailwind.config.ts)
  - Primary: Deep Blue (#1E3A8A)
  - Secondary: Neon Purple (#A855F7)
  - Accent: Lime Green (#84CC16)
  - Background: White (#FFFFFF) / Dark Navy (#0F172A)
  - Text: Charcoal (#1F2937) / Light Gray (#F9FAFB)
- [ ] 타이포그래피 설정
  - 제목: Pretendard Bold / Inter Bold
  - 본문: Pretendard Regular / Inter Regular
  - 코드: JetBrains Mono / Fira Code
- [ ] 공통 UI 컴포넌트 생성
  - [ ] Button (라운드 코너, 그라데이션)
  - [ ] Card (글래스모피즘 효과)
  - [ ] Container / Section
  - [ ] Badge (난이도, 시간 표시용)
  - [ ] Accordion (접기/펼치기)
  - [ ] Modal
- [ ] 아이콘 설정 (Lucide Icons)

### 1.3 백엔드 설정
- [ ] Supabase 프로젝트 생성
- [ ] 환경 변수 설정 (.env.local)
- [ ] Supabase 클라이언트 설정
- [ ] 데이터베이스 스키마 설계
  - [ ] 공지사항 테이블 (notices)
  - [ ] 교육 과정 테이블 (courses) - 선택
  - [ ] FAQ 테이블 (faqs) - 선택

---

## Phase 2: 레이아웃 및 공통 컴포넌트

### 2.1 레이아웃 구성
- [ ] RootLayout 구현
- [ ] Header/Navigation 구현
  - [ ] 로고
  - [ ] 메뉴 (Home, About AX, Curriculum, Apply, Instructor)
  - [ ] 모바일 햄버거 메뉴
  - [ ] 스크롤 시 헤더 스타일 변경
- [ ] Footer 구현
  - [ ] 센터 연락처
  - [ ] 소셜 미디어 링크
  - [ ] 저작권 정보
- [ ] Breadcrumb 컴포넌트

### 2.2 공통 애니메이션
- [ ] 스크롤 시 페이드인 애니메이션
- [ ] 버튼 호버 반짝임 효과
- [ ] 마우스 커서 반응 배경 Glow 효과
- [ ] 페이지 전환 애니메이션

---

## Phase 3: 페이지 개발

### 3.1 Home (메인 페이지) - `/`
- [ ] Hero Section
  - [ ] 메인 카피: "코딩 몰라도 개발자? 바이브 코딩으로 3일 만에 내 앱 런칭하기"
  - [ ] 서브 카피: "충북대학교 AX 교육센터에서 AI와 함께하는 창작의 시대를 경험하세요"
  - [ ] CTA 버튼 (수강 신청하기 / 커리큘럼 둘러보기)
  - [ ] 배경 애니메이션/3D 목업
- [ ] Section 1: AX란?
  - [ ] AX 개념 설명
  - [ ] "DX를 넘어 AX로" 인포그래픽
- [ ] Section 2: 주요 프로그램
  - [ ] 4개 트랙 카드 (Bento Grid 스타일)
  - [ ] 각 카드 클릭 시 상세 페이지 이동
- [ ] Section 3: 센터장 인사
  - [ ] 김태경 교수 사진 및 메시지
  - [ ] 상세 보기 링크
- [ ] Section 4: 최신 소식
  - [ ] 공지사항 3개 미리보기
  - [ ] 수강 일정 안내

### 3.2 About AX (센터 소개) - `/about`
- [ ] 센터장 인사말 섹션
- [ ] 센터 비전 섹션 (Literacy → Capability → Creation)
- [ ] AX(AI Transformation) 설명 섹션
- [ ] 센터 연혁 및 주요 성과 타임라인

### 3.3 Curriculum (교육 과정) - `/curriculum`
- [ ] 인터랙티브 로드맵 (FR-01)
  - [ ] 게임 스킬 트리 형태 SVG 애니메이션
  - [ ] Level 1~4 단계 시각화
  - [ ] 노드 클릭 시 모달 팝업
- [ ] 필터 기능
  - [ ] 트랙별 필터 (창작/분석/자동화/바이브코딩)
  - [ ] 난이도별 필터 (입문/중급/고급)
- [ ] 과정 카드 목록
  - [ ] 과정명, 설명, 소요 시간, 난이도, 주요 도구
  - [ ] 신청하기 버튼 (구글 폼 연결)

### 3.4 과정 상세 페이지 - `/curriculum/[slug]` (FR-04)

#### 공통 레이아웃 구성
- [ ] 페이지 헤더
  - [ ] 과정명 (예: "바이브 코딩 베이직 - Level 1")
  - [ ] 난이도 표시 (★★☆☆☆)
  - [ ] 소요 시간 배지
  - [ ] Breadcrumb (Home > Curriculum > Track > Level)
- [ ] 과정 개요 섹션
  - [ ] 핵심 도구 아이콘 및 명칭
  - [ ] 학습 목표 요약 (3-4개 bullet points)
  - [ ] 추천 대상 ("이런 분들께 추천합니다")
- [ ] 상세 커리큘럼
  - [ ] 섹션별 학습 내용 (아코디언 UI)
  - [ ] 실습 프로젝트 미리보기
  - [ ] 주요 개념 설명
- [ ] 수강 정보
  - [ ] 개강 일정 (다음 개강일 강조)
  - [ ] 수강 형태 (대면/온라인/혼합)
  - [ ] 선수 과정 안내
  - [ ] 수강료 정보
- [ ] 수강 신청 CTA
  - [ ] 고정 하단 버튼 또는 플로팅 버튼
  - [ ] 구글 폼 연결
- [ ] 연관 과정 추천
  - [ ] "이 과정을 들은 학생들은 이런 과정도 들었어요"
  - [ ] 다음 레벨 과정 카드 3개
- [ ] FAQ 섹션
  - [ ] 자주 묻는 질문 3-5개

#### 개별 과정 페이지
- [ ] Track 1: AI 리터러시와 멀티미디어 창작 (`/curriculum/track1-ai-literacy`)
- [ ] Track 2-1: 말로 시키는 업무 자동화 (`/curriculum/track2-automation`)
- [ ] Track 2-2: 코드 없는 데이터 분석 (`/curriculum/track2-data-analysis`)
- [ ] Track 2-3: 노션 활용법 (`/curriculum/track2-notion`)
- [ ] Track 3 Level 1: 바이브 코딩 베이직 (`/curriculum/track3-level1`)
- [ ] Track 3 Level 2: 바이브 코딩 인터미디어트 (`/curriculum/track3-level2`)
- [ ] Track 3 Level 3: 바이브 코딩 어드밴스드 (`/curriculum/track3-level3`)
- [ ] Track 3 Level 4: AX MVP 부트캠프 (`/curriculum/track3-level4`)
- [ ] Track 4-1: N8N 업무 자동화 (`/curriculum/track4-n8n`)
- [ ] Track 4-2: COG 기술 리뷰 (`/curriculum/track4-cog`)

### 3.5 Apply (수강 신청) - `/apply`
- [ ] 구글 폼 임베드 (FR-03)
  - [ ] iframe 반응형 처리
- [ ] 과정 선택 안내 섹션
  - [ ] 트랙별 간단한 설명 및 추천 대상
  - [ ] AI 챗봇 안내 링크
- [ ] 기업 맞춤형 교육 문의 폼
- [ ] 수강 일정 안내
- [ ] FAQ 섹션

### 3.6 Instructor (강사 소개) - `/instructor`
- [ ] 김태경 교수 프로필 카드
  - [ ] 프로필 사진
  - [ ] 인용문: "코드는 AI가 씁니다..."
- [ ] 학문적 배경 섹션
  - [ ] 충북대학교 경영정보학과 교수
  - [ ] 연구 분야
- [ ] 산업 경험 섹션
  - [ ] 웹케시 그룹 AX 프로젝트
  - [ ] 펜테게이트 AI 전환 컨설팅
  - [ ] 한국소프트웨어 HRD센터장
- [ ] 교육 경력 섹션
  - [ ] 캄보디아 SW 전문가 양성
  - [ ] 성인 학습자 DX 직무전환 교육
  - [ ] 디지털 새싹, 고교학점제 AI 수업
- [ ] 교육 철학 인용문
- [ ] 미디어 및 강연 이력

---

## Phase 4: 핵심 기능 구현

### 4.1 AI 추천 챗봇 (FR-02)
- [ ] 챗봇 UI 컴포넌트 (우측 하단 플로팅)
- [ ] Claude API / OpenAI API 연동
- [ ] 과정 추천 로직 구현
- [ ] 대화 히스토리 관리
- [ ] 로딩/에러 상태 처리

### 4.2 실시간 공지사항 (FR-06)
- [ ] Supabase 공지사항 CRUD API
- [ ] 메인 페이지 공지사항 실시간 반영
- [ ] 공지사항 상세 페이지 (선택)
- [ ] 관리자 공지사항 등록 기능 (선택)

### 4.3 반응형 디자인 (FR-05)
- [ ] 모바일 최적화 (< 768px)
- [ ] 태블릿 최적화 (768px ~ 1024px)
- [ ] 데스크톱 최적화 (> 1024px)
- [ ] 크로스 브라우저 테스트

---

## Phase 5: 선택 기능 (Nice to Have)

### 5.1 라이브 코딩 데모 (FR-07)
- [ ] 프롬프트 입력 UI
- [ ] 실시간 코드 생성 시뮬레이션
- [ ] 결과 미리보기

### 5.2 다국어 지원 (FR-09)
- [ ] i18n 설정 (next-intl)
- [ ] 한국어/영어 콘텐츠 작성
- [ ] 언어 전환 UI

---

## Phase 6: 테스트 및 배포

### 6.1 테스트
- [ ] 단위 테스트 작성
- [ ] E2E 테스트 (Playwright/Cypress)
- [ ] 성능 테스트 (Lighthouse)
- [ ] 접근성 테스트

### 6.2 SEO 최적화
- [ ] 메타데이터 설정
  - [ ] Primary Keywords: 바이브 코딩, AI 교육, 비전공자 코딩, 충북대 AX센터, 노코드 개발
  - [ ] Secondary Keywords: Claude Code, Cursor AI, Supabase 교육
- [ ] Open Graph 태그
- [ ] sitemap.xml 생성
- [ ] robots.txt 설정

### 6.3 배포
- [ ] Vercel 프로젝트 설정
- [ ] 환경 변수 설정
- [ ] 도메인 연결
- [ ] SSL 인증서 확인

---

## 데이터 구조

### 교육 과정 데이터
```typescript
interface Course {
  id: string;
  slug: string;
  title: string;
  track: 'track1' | 'track2' | 'track3' | 'track4';
  level?: 1 | 2 | 3 | 4;
  difficulty: '입문' | '중급' | '고급';
  difficultyStars: number; // 1-5
  duration: string;
  description: string;
  objectives: string[]; // 학습 목표
  targetAudience: string[]; // 추천 대상
  tools: Tool[];
  syllabus: SyllabusSection[];
  prerequisites?: string[]; // 선수 과정
  schedule?: CourseSchedule;
  price?: string;
  googleFormUrl: string;
  relatedCourses: string[]; // 연관 과정 slug
  faqs: FAQ[];
}

interface Tool {
  name: string;
  icon: string;
}

interface SyllabusSection {
  title: string;
  contents: string[];
  projects?: string[];
}

interface CourseSchedule {
  nextDate?: string;
  format: '대면' | '온라인' | '혼합';
}

interface FAQ {
  question: string;
  answer: string;
}
```

### 공지사항 데이터
```typescript
interface Notice {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  isImportant: boolean;
}
```

---

## 기술 스택 요약

| 카테고리 | 기술 |
|---------|------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Library | shadcn/ui |
| Animation | Framer Motion |
| Backend | Supabase |
| AI | Claude API / OpenAI API |
| Deployment | Vercel |
| Icons | Lucide Icons |

---

## 우선순위

### P0 (필수 - 1차 배포)
- 프로젝트 설정 및 디자인 시스템
- 레이아웃 및 네비게이션
- Home 페이지
- Curriculum 페이지 (기본 목록)
- Apply 페이지 (구글 폼 임베드)
- 반응형 디자인

### P1 (중요 - 2차 배포)
- About AX 페이지
- Instructor 페이지
- 과정 상세 페이지 (전체)
- 인터랙티브 커리큘럼 맵
- 공지사항 기능

### P2 (선택 - 3차 배포)
- AI 챗봇
- 라이브 코딩 데모
- 다국어 지원
- 관리자 기능

---

## 추천 교육 흐름 (참고)

| 대상 | 추천 경로 |
|-----|----------|
| 비전공자/초보자 | Track 1 → Track 2 → Track 3 L1-2 |
| 중급자/개발 경험자 | Track 3 L2-3 → Track 4 (COG) |
| 고급자/프로젝트 출시 희망 | Track 3 L3-4 → Track 4 (N8N) |
| 기업 재직자 | Track 2 → Track 3 L1-2 → Track 4 (N8N) |

---

**최종 수정일**: 2026-01-19
**버전**: v1.1
