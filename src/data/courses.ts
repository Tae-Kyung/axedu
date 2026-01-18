export interface Tool {
  name: string;
  icon: string;
}

export interface SyllabusSection {
  title: string;
  contents: string[];
  projects?: string[];
}

export interface CourseSchedule {
  nextDate?: string;
  format: '대면' | '온라인' | '혼합';
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  track: 'track1' | 'track2' | 'track3' | 'track4';
  trackName: string;
  level?: number;
  difficulty: '입문' | '중급' | '고급';
  difficultyStars: number;
  duration: string;
  description: string;
  longDescription: string;
  objectives: string[];
  targetAudience: string[];
  tools: Tool[];
  syllabus: SyllabusSection[];
  prerequisites?: string[];
  schedule?: CourseSchedule;
  price?: string;
  googleFormUrl: string;
  relatedCourses: string[];
  faqs: FAQ[];
  color: string;
  icon: string;
}

export const courses: Course[] = [
  {
    id: '1',
    slug: 'track1-ai-literacy',
    title: 'AI 리터러시와 멀티미디어 창작',
    shortTitle: 'AI 첫걸음',
    track: 'track1',
    trackName: 'Track 1: 입문',
    difficulty: '입문',
    difficultyStars: 1,
    duration: '3시간',
    description: 'AI에 대한 막연한 두려움을 해소하고 흥미를 유발하는 아이스 브레이킹 단계',
    longDescription: 'AI 기술을 처음 접하는 분들을 위한 입문 과정입니다. 음악, 이미지, 지식 정리 등 다양한 영역에서 AI를 체험하며 AI에 대한 두려움을 호기심으로 바꿔보세요.',
    objectives: [
      'AI 도구를 활용한 음악 창작 체험',
      '이미지 생성 및 편집 AI 활용법 습득',
      'NotebookLM으로 학습 효율성 향상',
      'AI에 대한 기본적인 이해와 친밀감 형성',
    ],
    targetAudience: [
      'AI를 처음 접하는 비전공자',
      'AI에 관심은 있지만 막막한 대학생',
      '새로운 기술을 배우고 싶은 직장인',
    ],
    tools: [
      { name: 'Suno', icon: 'music' },
      { name: 'Udio', icon: 'audio-lines' },
      { name: 'Gemini', icon: 'sparkles' },
      { name: 'NotebookLM', icon: 'notebook' },
    ],
    syllabus: [
      {
        title: '청각적 창작: AI 음악 생성',
        contents: [
          'Suno와 Udio 소개 및 계정 설정',
          '가사 프롬프팅을 통한 스토리텔링',
          '다양한 장르의 음악 생성 실습',
        ],
        projects: ['시험 기간의 고뇌를 담은 Lo-fi 힙합 생성'],
      },
      {
        title: '시각적 창작: AI 이미지 생성',
        contents: [
          'Gemini 2.5 Flash Image 활용법',
          '인물 일관성 유지 (Character Consistency)',
          '부분 편집 (Inpainting) 기능',
        ],
        projects: ['PPT 배경 및 카드뉴스 제작'],
      },
      {
        title: '지식의 소화: NotebookLM',
        contents: [
          'NotebookLM 기본 사용법',
          '전공 서적/논문 업로드 및 분석',
          '대화형 팟캐스트 변환',
        ],
        projects: ['내 전공 논문을 팟캐스트로 변환하기'],
      },
    ],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track2-automation', 'track3-level1'],
    faqs: [
      {
        question: '코딩을 전혀 몰라도 수강 가능한가요?',
        answer: '네, 이 과정은 코딩 지식이 전혀 필요 없습니다. AI 도구를 사용하는 방법만 배웁니다.',
      },
      {
        question: '준비물이 필요한가요?',
        answer: '노트북만 있으면 됩니다. 모든 도구는 웹 브라우저에서 사용할 수 있습니다.',
      },
    ],
    color: 'from-blue-500 to-cyan-500',
    icon: 'sparkles',
  },
  {
    id: '2',
    slug: 'track2-automation',
    title: '말로 시키는 업무 자동화',
    shortTitle: 'LLM & 프롬프트',
    track: 'track2',
    trackName: 'Track 2: 활용',
    difficulty: '입문',
    difficultyStars: 2,
    duration: '3-6시간',
    description: 'AI를 업무 도구로 활용하여 생산성을 극대화하는 증강(Augmentation) 단계',
    longDescription: 'LLM의 원리를 이해하고, 프롬프트 엔지니어링 기법을 배워 업무 자동화에 적용합니다. Claude API와 구글 시트를 연동하여 대량 데이터 처리를 경험해보세요.',
    objectives: [
      'LLM의 기술적 원리 이해 (토큰, 컨텍스트 윈도우)',
      'Chain-of-Thought 프롬프트 기법 습득',
      'Claude API와 구글 시트 연동',
      'Batch Processing으로 대량 데이터 처리',
    ],
    targetAudience: [
      '반복 업무를 자동화하고 싶은 직장인',
      '프롬프트 엔지니어링을 배우고 싶은 분',
      'LLM 활용법을 깊이 이해하고 싶은 분',
    ],
    tools: [
      { name: 'Claude', icon: 'bot' },
      { name: 'Google Sheets', icon: 'table' },
      { name: 'ChatGPT', icon: 'message-square' },
    ],
    syllabus: [
      {
        title: 'LLM 기술적 이해',
        contents: [
          '토큰과 컨텍스트 윈도우란?',
          'LLM의 환각(Hallucination) 현상',
          'API 비용 구조 이해',
        ],
      },
      {
        title: '프롬프트 엔지니어링의 정석',
        contents: [
          'Chain-of-Thought (CoT) 기법',
          '구조화된 출력 유도 방법',
          '역할 부여와 맥락 설정',
        ],
      },
      {
        title: 'Claude API 연동 실습',
        contents: [
          'API 키 발급 및 설정',
          '구글 시트와 연동하기',
          'Batch Processing 구현',
        ],
        projects: ['100개 이메일 자동 분류 시스템 만들기'],
      },
    ],
    schedule: {
      format: '혼합',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track2-data-analysis', 'track3-level1'],
    faqs: [
      {
        question: 'API 비용이 발생하나요?',
        answer: '실습에서는 무료 크레딧 범위 내에서 진행합니다. 추가 비용 없이 수강 가능합니다.',
      },
    ],
    color: 'from-purple-500 to-pink-500',
    icon: 'zap',
  },
  {
    id: '3',
    slug: 'track2-data-analysis',
    title: '코드 없는 데이터 분석',
    shortTitle: 'Citizen Data Scientist',
    track: 'track2',
    trackName: 'Track 2: 활용',
    difficulty: '입문',
    difficultyStars: 2,
    duration: '3-6시간',
    description: '다양한 데이터 소스를 활용하고 AI로 분석하는 시민 데이터 과학자 되기',
    longDescription: '코딩 없이도 데이터를 분석할 수 있습니다. ChatGPT의 Advanced Data Analysis와 Claude의 Artifacts를 비교하며, 바이브 코딩으로 분석 결과를 검증하는 방법을 배웁니다.',
    objectives: [
      '공공데이터 포털, 네이버 데이터랩 활용',
      'AI 기반 데이터 분석 도구 비교',
      '교차 검증을 통한 신뢰성 확보',
      '시각화 결과물 생성',
    ],
    targetAudience: [
      '데이터 분석에 관심 있는 비전공자',
      '업무에서 데이터를 다루는 직장인',
      '마케터, 기획자, 연구자',
    ],
    tools: [
      { name: 'ChatGPT', icon: 'message-square' },
      { name: 'Claude', icon: 'bot' },
      { name: '공공데이터포털', icon: 'database' },
      { name: '네이버 데이터랩', icon: 'trending-up' },
    ],
    syllabus: [
      {
        title: '데이터 소스 탐색',
        contents: [
          '네이버 데이터랩 사용법',
          '구글 트렌드 활용',
          '공공데이터포털 탐색',
        ],
      },
      {
        title: 'AI 기반 데이터 분석',
        contents: [
          'ChatGPT Advanced Data Analysis 실습',
          'Claude Artifacts로 시각화',
          '두 도구의 장단점 비교',
        ],
      },
      {
        title: '교차 검증 프로세스',
        contents: [
          '바이브 코딩을 이용한 검증',
          '분석 결과 해석 방법',
          '보고서 작성 팁',
        ],
        projects: ['우리 동네 상권 분석 리포트 만들기'],
      },
    ],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track2-automation', 'track2-notion'],
    faqs: [
      {
        question: '엑셀을 잘 몰라도 되나요?',
        answer: '기본적인 엑셀/스프레드시트 사용 경험이 있으면 좋지만, 필수는 아닙니다.',
      },
    ],
    color: 'from-green-500 to-teal-500',
    icon: 'bar-chart-3',
  },
  {
    id: '4',
    slug: 'track2-notion',
    title: '노션 활용법: AI 기반의 제2의 두뇌',
    shortTitle: 'Notion AI',
    track: 'track2',
    trackName: 'Track 2: 활용',
    difficulty: '입문',
    difficultyStars: 2,
    duration: '3시간',
    description: 'Notion AI와 데이터베이스 기능을 결합한 생산성 극대화',
    longDescription: 'Notion을 단순 메모 앱이 아닌 AI 기반의 제2의 두뇌로 활용하는 방법을 배웁니다. 회의록 자동 요약, Action Item 추출 등 실무에 바로 적용할 수 있는 기능을 실습합니다.',
    objectives: [
      'Notion AI 기능 완벽 활용',
      '데이터베이스와 AI 결합하기',
      '자동화 워크플로우 구축',
      '포트폴리오 페이지 제작',
    ],
    targetAudience: [
      'Notion을 사용 중인 학생/직장인',
      '생산성 도구에 관심 있는 분',
      '팀 협업 도구를 개선하고 싶은 분',
    ],
    tools: [
      { name: 'Notion', icon: 'layout' },
      { name: 'Notion AI', icon: 'sparkles' },
    ],
    syllabus: [
      {
        title: 'Notion AI 기본',
        contents: [
          'Notion AI 기능 소개',
          '문서 요약 및 번역',
          '글쓰기 보조 기능',
        ],
      },
      {
        title: '데이터베이스 + AI',
        contents: [
          'AI 에이전트 연동',
          '회의록 자동 요약 설정',
          'Action Item 자동 추출',
        ],
      },
      {
        title: '포트폴리오 제작',
        contents: [
          '개인 브랜딩 페이지 구성',
          '템플릿 활용법',
          '공개 설정 및 도메인 연결',
        ],
        projects: ['나만의 포트폴리오 페이지 만들기'],
      },
    ],
    schedule: {
      format: '온라인',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track2-automation', 'track3-level1'],
    faqs: [
      {
        question: 'Notion 유료 플랜이 필요한가요?',
        answer: 'Notion AI 기능은 유료이지만, 실습용 무료 체험판을 활용할 수 있습니다.',
      },
    ],
    color: 'from-gray-700 to-gray-900',
    icon: 'layout',
  },
  {
    id: '5',
    slug: 'track3-level1',
    title: '바이브 코딩 베이직 - 상상을 현실로',
    shortTitle: 'Level 1: 베이직',
    track: 'track3',
    trackName: 'Track 3: 바이브 코딩',
    level: 1,
    difficulty: '입문',
    difficultyStars: 2,
    duration: '3시간',
    description: '자연어가 코드로 변환되는 원리를 체험하는 바이브 코딩 입문',
    longDescription: 'IDE 설치 없이 브라우저에서 바로 시작하는 바이브 코딩! Gemini Canvas를 활용하여 자연어로 간단한 앱을 만들어보고, GitHub와 Vercel 연동까지 경험합니다.',
    objectives: [
      '자연어가 코드로 변환되는 원리 체험',
      'IDE 없이 브라우저에서 코딩',
      'In-painting으로 실시간 수정',
      'GitHub → Vercel 배포 파이프라인 이해',
    ],
    targetAudience: [
      '코딩을 전혀 모르는 완전 초보자',
      '바이브 코딩을 처음 접하는 분',
      '빠르게 아이디어를 구현하고 싶은 분',
    ],
    tools: [
      { name: 'Google Colab', icon: 'code' },
      { name: 'Gemini Canvas', icon: 'palette' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'triangle' },
    ],
    syllabus: [
      {
        title: '바이브 코딩 소개',
        contents: [
          '바이브 코딩이란?',
          '기존 코딩과의 차이점',
          'AI 코딩 도구 생태계 소개',
        ],
      },
      {
        title: 'Gemini Canvas 실습',
        contents: [
          'Canvas 인터페이스 소개',
          '자연어로 코드 생성하기',
          'In-painting으로 수정하기',
        ],
        projects: ['로또 번호 생성기', 'BMI 계산기'],
      },
      {
        title: '배포 파이프라인',
        contents: [
          'GitHub 계정 생성 및 연동',
          'Vercel 배포 방법',
          '나만의 URL 공유하기',
        ],
        projects: ['단일 파일 HTML/JS 앱 배포'],
      },
    ],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track3-level2', 'track1-ai-literacy'],
    faqs: [
      {
        question: '프로그래밍 경험이 전혀 없어도 되나요?',
        answer: '네! 이 과정은 완전 초보자를 위해 설계되었습니다. 코딩 경험이 전혀 없어도 참여할 수 있습니다.',
      },
      {
        question: '수업 후에도 만든 앱을 사용할 수 있나요?',
        answer: 'Vercel에 배포된 앱은 무료로 계속 유지됩니다. 언제든 접속 가능합니다.',
      },
    ],
    color: 'from-secondary to-pink-500',
    icon: 'wand-2',
  },
  {
    id: '6',
    slug: 'track3-level2',
    title: '바이브 코딩 인터미디어트 - AI IDE 입문',
    shortTitle: 'Level 2: AI IDE',
    track: 'track3',
    trackName: 'Track 3: 바이브 코딩',
    level: 2,
    difficulty: '중급',
    difficultyStars: 3,
    duration: '6시간',
    description: '파일 시스템 구조를 이해하고 Cursor IDE로 본격적인 개발 체험',
    longDescription: 'Cursor IDE를 활용하여 파일 시스템 구조를 이해하고, AI와 협업하여 투두 리스트 웹앱을 만들어봅니다. Tab 자동완성, @Codebase 참조 등 Cursor의 핵심 기능을 마스터합니다.',
    objectives: [
      '파일 시스템 구조 이해',
      'Cursor IDE 핵심 기능 습득',
      'AI와 협업하는 개발 방식 체험',
      '로컬 스토리지 연동 앱 제작',
    ],
    targetAudience: [
      'Level 1 수료자',
      '기본적인 코딩 개념을 아는 분',
      'IDE 사용법을 배우고 싶은 분',
    ],
    tools: [
      { name: 'Cursor', icon: 'mouse-pointer' },
      { name: 'GitHub Desktop', icon: 'github' },
      { name: 'Vercel', icon: 'triangle' },
    ],
    syllabus: [
      {
        title: 'Cursor IDE 설치 및 설정',
        contents: [
          'Cursor 설치 및 초기 설정',
          '프로젝트 폴더 구조 이해',
          '터미널 기본 명령어',
        ],
      },
      {
        title: 'Cursor 핵심 기능',
        contents: [
          'Tab 자동완성 활용',
          '@Codebase 문맥 참조',
          'AI Chat으로 코드 질문하기',
        ],
      },
      {
        title: '투두 리스트 앱 만들기',
        contents: [
          'HTML/CSS/JS 기본 구조',
          '로컬 스토리지 연동',
          '코드 리팩토링 및 버그 수정',
        ],
        projects: ['투두 리스트 웹앱 완성'],
      },
    ],
    prerequisites: ['track3-level1'],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track3-level3', 'track3-level1'],
    faqs: [
      {
        question: 'Level 1을 안 들어도 되나요?',
        answer: '기본적인 코딩 개념이 있다면 바로 Level 2부터 시작할 수 있습니다. 하지만 바이브 코딩이 처음이라면 Level 1을 권장합니다.',
      },
    ],
    color: 'from-violet-500 to-purple-600',
    icon: 'mouse-pointer-2',
  },
  {
    id: '7',
    slug: 'track3-level3',
    title: '바이브 코딩 어드밴스드 - 에이전트 아키텍트',
    shortTitle: 'Level 3: 에이전트',
    track: 'track3',
    trackName: 'Track 3: 바이브 코딩',
    level: 3,
    difficulty: '고급',
    difficultyStars: 4,
    duration: '12시간 (2일)',
    description: 'Claude Code와 Supabase로 에이전트 주도 개발(Agentic Workflow) 체험',
    longDescription: '터미널에서 Claude Code를 실행하여 프로젝트 전체 구조를 설계하고, Supabase MCP를 통해 자연어로 데이터베이스를 관리합니다. SQL 문법을 몰라도 백엔드 개발이 가능한 에이전트 아키텍트가 되어보세요.',
    objectives: [
      '에이전트 주도 개발 (Agentic Workflow) 이해',
      'Claude Code CLI 활용',
      'Supabase MCP로 DB 관리',
      '풀스택 앱 아키텍처 설계',
    ],
    targetAudience: [
      'Level 2 수료자',
      '백엔드 개발에 관심 있는 분',
      '실제 서비스를 만들고 싶은 분',
    ],
    tools: [
      { name: 'Claude Code', icon: 'terminal' },
      { name: 'Supabase', icon: 'database' },
      { name: 'VS Code', icon: 'code' },
    ],
    syllabus: [
      {
        title: 'Claude Code 입문',
        contents: [
          'Claude Code CLI 설치',
          '터미널에서 AI와 대화하기',
          '프로젝트 구조 자동 설계',
        ],
      },
      {
        title: 'Supabase MCP',
        contents: [
          'Supabase 프로젝트 생성',
          'MCP로 DB 스키마 생성',
          'Row Level Security 설정',
        ],
      },
      {
        title: '풀스택 앱 개발',
        contents: [
          '익명 게시판 설계',
          '로그인 기능 구현',
          '데이터베이스 연동',
        ],
        projects: ['로그인 기능이 있는 익명 게시판'],
      },
    ],
    prerequisites: ['track3-level2'],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track3-level4', 'track4-cog'],
    faqs: [
      {
        question: 'SQL을 몰라도 되나요?',
        answer: '네! Supabase MCP를 통해 자연어로 데이터베이스를 관리합니다. SQL 문법을 몰라도 괜찮습니다.',
      },
      {
        question: '2일 과정인데 하루만 참석해도 되나요?',
        answer: '이 과정은 연속 2일 진행됩니다. 전체 내용을 이해하려면 2일 모두 참석을 권장합니다.',
      },
    ],
    color: 'from-orange-500 to-red-500',
    icon: 'cpu',
  },
  {
    id: '8',
    slug: 'track3-level4',
    title: 'AX MVP 완성 부트캠프 - 제로 투 원',
    shortTitle: 'Level 4: 부트캠프',
    track: 'track3',
    trackName: 'Track 3: 바이브 코딩',
    level: 4,
    difficulty: '고급',
    difficultyStars: 5,
    duration: '2박 3일',
    description: '프로덕트 기획부터 배포까지, 2박 3일 해커톤으로 실제 서비스 출시 경험',
    longDescription: '2박 3일 동안 팀을 이루어 아이디어 기획부터 PRD 작성, AI 개발, 배포, 피칭까지 전 과정을 경험합니다. Bolt.new와 Vercel을 활용하여 실제 사용 가능한 MVP를 만들어보세요.',
    objectives: [
      '프로덕트 기획부터 배포까지 전 과정 통합',
      '팀 빌딩과 협업 경험',
      'PRD 작성 및 피칭 스킬',
      '실제 서비스 출시 경험',
    ],
    targetAudience: [
      'Level 3 수료자',
      '창업에 관심 있는 분',
      '팀 프로젝트 경험을 원하는 분',
    ],
    tools: [
      { name: 'Bolt.new', icon: 'zap' },
      { name: 'Vercel', icon: 'triangle' },
      { name: 'Figma', icon: 'figma' },
    ],
    syllabus: [
      {
        title: 'Day 1: 기획 & 팀 빌딩',
        contents: [
          '아이디어 브레인스토밍',
          '팀 구성 및 역할 분담',
          'PRD 작성',
        ],
      },
      {
        title: 'Day 2: AI 개발',
        contents: [
          'Bolt.new로 빠른 프로토타이핑',
          'UI/UX 개선',
          '핵심 기능 구현',
        ],
      },
      {
        title: 'Day 3: 배포 & 피칭',
        contents: [
          'Vercel 배포',
          '피칭 자료 준비',
          '데모데이 발표',
        ],
        projects: ['실제 사용 가능한 MVP 제작 및 배포'],
      },
    ],
    prerequisites: ['track3-level3'],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track4-n8n', 'track4-cog'],
    faqs: [
      {
        question: '숙박이 제공되나요?',
        answer: '네, 2박 3일 기간 동안 숙박과 식사가 제공됩니다.',
      },
      {
        question: '혼자 참가해도 되나요?',
        answer: '네! 첫째 날 팀 빌딩 과정에서 팀이 구성됩니다. 혼자 오셔도 괜찮습니다.',
      },
    ],
    color: 'from-red-500 to-orange-600',
    icon: 'rocket',
  },
  {
    id: '9',
    slug: 'track4-n8n',
    title: 'N8N을 이용한 업무 자동화',
    shortTitle: 'N8N 자동화',
    track: 'track4',
    trackName: 'Track 4: 기술 심화',
    difficulty: '고급',
    difficultyStars: 4,
    duration: '6시간',
    description: 'Low-code 도구 N8N으로 복잡한 업무 자동화 워크플로우 구축',
    longDescription: '클라우드에 N8N을 직접 설치(Self-hosting)하고, 실전 워크플로우를 구축합니다. 뉴스 크롤링, AI 요약, 슬랙 전송 등 실무에서 바로 사용할 수 있는 자동화를 만들어보세요.',
    objectives: [
      'Docker를 활용한 N8N 설치',
      '자체 호스팅으로 비용 절감',
      '복잡한 워크플로우 설계',
      '외부 서비스 API 연동',
    ],
    targetAudience: [
      '업무 자동화에 관심 있는 개발자/비개발자',
      '데이터 보안이 중요한 기업 담당자',
      'API 연동 경험을 쌓고 싶은 분',
    ],
    tools: [
      { name: 'N8N', icon: 'workflow' },
      { name: 'Docker', icon: 'container' },
      { name: 'Slack', icon: 'slack' },
    ],
    syllabus: [
      {
        title: '자체 호스팅 실습',
        contents: [
          'VPS 서버 준비',
          'Docker 기본 사용법',
          'N8N 설치 및 설정',
        ],
      },
      {
        title: '실전 워크플로우 1',
        contents: [
          '뉴스 크롤링 노드 설정',
          'AI 요약 노드 연결',
          '슬랙 전송 자동화',
        ],
        projects: ['매일 아침 뉴스 요약 봇'],
      },
      {
        title: '실전 워크플로우 2',
        contents: [
          '이메일 트리거 설정',
          'OCR 노드 활용',
          '구글 시트 저장',
        ],
        projects: ['이메일 첨부파일 자동 정리 시스템'],
      },
    ],
    schedule: {
      format: '대면',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track4-cog', 'track3-level3'],
    faqs: [
      {
        question: '서버 비용이 발생하나요?',
        answer: '실습에서는 무료 티어 또는 교육용 서버를 사용합니다. 이후 개인 사용 시 월 $5~10 정도의 비용이 발생할 수 있습니다.',
      },
    ],
    color: 'from-emerald-500 to-green-600',
    icon: 'workflow',
  },
  {
    id: '10',
    slug: 'track4-cog',
    title: 'COG (Claude, OpenAI, Google) 기술 리뷰',
    shortTitle: 'COG 기술 리뷰',
    track: 'track4',
    trackName: 'Track 4: 기술 심화',
    difficulty: '고급',
    difficultyStars: 4,
    duration: '6시간',
    description: '3대 AI 플랫폼의 고급 기능을 심층 분석하고 실습',
    longDescription: 'OpenAI Assistants API, Claude MCP, Google AI Studio의 고급 기능을 비교 분석합니다. 2M 토큰 컨텍스트 윈도우, MCP 서버 구축 등 2025년 가장 핫한 기술 트렌드를 배웁니다.',
    objectives: [
      'OpenAI Assistants API 심층 활용',
      'Claude MCP 서버 구축',
      'Gemini Pro의 긴 컨텍스트 활용',
      '3대 플랫폼 장단점 비교',
    ],
    targetAudience: [
      'AI 개발에 관심 있는 개발자',
      'LLM API를 심층적으로 이해하고 싶은 분',
      '최신 AI 트렌드를 따라가고 싶은 분',
    ],
    tools: [
      { name: 'OpenAI API', icon: 'bot' },
      { name: 'Claude API', icon: 'message-square' },
      { name: 'Google AI Studio', icon: 'sparkles' },
    ],
    syllabus: [
      {
        title: 'OpenAI Deep Dive',
        contents: [
          'Assistants API 구조',
          'Code Interpreter 활용',
          'File Search 기능',
        ],
      },
      {
        title: 'Claude MCP',
        contents: [
          'MCP 프로토콜 이해',
          'MCP 서버 구축',
          '외부 도구 연결',
        ],
      },
      {
        title: 'Google AI Studio',
        contents: [
          'Gemini Pro 1.5/2.0 소개',
          '2M 토큰 컨텍스트 활용',
          '책 한 권 분석 실습',
        ],
        projects: ['논문 전체를 분석하는 AI 어시스턴트'],
      },
    ],
    schedule: {
      format: '혼합',
    },
    price: '무료',
    googleFormUrl: 'https://forms.google.com/your-form-id',
    relatedCourses: ['track4-n8n', 'track3-level4'],
    faqs: [
      {
        question: 'API 비용은 어떻게 되나요?',
        answer: '각 플랫폼의 무료 크레딧을 활용합니다. 추가 비용 없이 실습 가능합니다.',
      },
    ],
    color: 'from-blue-600 to-indigo-600',
    icon: 'brain',
  },
];

export const tracks = [
  {
    id: 'track1',
    name: 'Track 1: AI 리터러시',
    description: 'AI에 대한 막연한 두려움을 해소하고 흥미를 유발하는 입문 단계',
    color: 'from-blue-500 to-cyan-500',
    icon: 'sparkles',
  },
  {
    id: 'track2',
    name: 'Track 2: 업무 자동화',
    description: 'AI를 업무 도구로 활용하여 생산성을 극대화하는 활용 단계',
    color: 'from-purple-500 to-pink-500',
    icon: 'zap',
  },
  {
    id: 'track3',
    name: 'Track 3: 바이브 코딩',
    description: '자연어로 AI에게 의도를 전달하여 소프트웨어를 구축하는 창조 단계',
    color: 'from-secondary to-pink-500',
    icon: 'code',
  },
  {
    id: 'track4',
    name: 'Track 4: 기술 심화',
    description: '전문가 레벨의 AI 활용 기술 및 인프라 구축 능력 배양',
    color: 'from-emerald-500 to-green-600',
    icon: 'cpu',
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

export function getCoursesByTrack(track: string): Course[] {
  return courses.filter((course) => course.track === track);
}

export function getRelatedCourses(slugs: string[]): Course[] {
  return courses.filter((course) => slugs.includes(course.slug));
}
