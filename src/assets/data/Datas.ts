export const worksData = [
  {
    name: "XESNARA(제스나라)",
    tech: ["Nuxt.js", "TypeScript"],
    href: "https://www.xesnara.com/",
    src: "xesnara",
    what:"프론트엔드 전반",
    more: "· 사용자 선택 언어 기반 다국어 콘텐츠 비교 학습 기능 구현\n" +
      "　: 원문과 다국어 콘텐츠를 좌·우 분할 화면에 동시 제공하여 페이지 이동 없이 비교 학습할 수 있는 UX 구축\n" +
      "· NICEPAY·Payletter 기반 멀티 PG 결제 시스템 구축\n" +
      "　: PG사별 상이한 요청/응답 구조를 서비스 결제 정책에 맞게 처리하여 복수 PG 환경의 결제 프로세스 구축\n" +
      "· i18n 기반 서비스 다국어 지원\n" +
      "· 반응형 UI 구현 및 퍼블리싱 품질 개선",
  },
  {
    name: "비비여성의원",
    tech: ["그누보드(PHP)", "JavaScript"],
    src: "bbkr",
    more: "로그인, 회원가입 기능 추가 및 수정",
  },
  {
    name: "BBC GINZA",
    tech: ["워드프레스(PHP)", "JavaScript"],
    href: "https://bb-clinic.jp/",
    src: "bbgz",
    more: "워드프레스 기반 게시판 및 페이징 기능 제작",
  },
  {
    name: "BBC GINZA 원장 소개 페이지",
    tech: ["워드프레스(PHP)", "JavaScript"],
    href: "https://bb-clinic.jp/byon/",
    src: "bbgz2",
  },
  {
    name: "BBC OMOTESANDO",
    tech: ["워드프레스(PHP)", "JavaScript"],
    src: "bbom",
    more: "워드프레스 기반 게시판 및 페이징 기능 제작",
  },
  {
    name: "대구봄여성의원",
    tech: ["그누보드(PHP)", "JavaScript"],
    href: "https://dgbom.co.kr/",
    src: "dgb",
  },
  {
    name: "청담오케이 여성클리닉",
    tech: ["그누보드(PHP)", "JavaScript"],
    src: "okay",
  },
  {
    name: "스누성형외과의원",
    what: "의료진 소개 페이지 리뉴얼",
    tech: ["그누보드(PHP)", "JavaScript"],
    src: "snu",
  },
  {
    name: "나를위한산부인과의원",
    tech: ["그누보드(PHP)", "JavaScript"],
    href: "http://na-medi.com/",
    src: "namedi",
  },
];

type Project = {
  name: string;
  thumbSrc: string;
  des: string[];
  period?: string;
  team?: string;
  role: string[];
  sections?: {
    title: string;
    items: {
      title: string;
      summary?: string;
      details: { label: string; content: string }[];
      thumbSrc?: string;
    }[];
  }[];
  tech: string[];
  features?: string[];
  href: string;
  liveHref?: string;
  year: string;
};

export const projectData: Project[] = [
  {
    name: "SADARI 사다리",
    thumbSrc: "sadari",
    des: [
      "독서 기록과 목표 관리, 소셜 활동, 독서 모임을 연결한 React PWA 기반 독서 플랫폼입니다.",
      "React·TypeScript 기반 프론트엔드와 Java·Spring Boot 기반 백엔드를 함께 개발하며 여러 사용자의 활동이 연결되는 과정에서 발생할 수 있는 상태와 예외 상황을 다뤘습니다.",
    ],
    team: "2명",
    role: [
      "독서 모임 기능 풀스택 개발",
      "댓글·좋아요·OAuth 인증 구현",
      "UI/UX 설계 및 구현"
    ],
    sections: [
      {
        title: "기능 구현 사례",
        items: [
          {
            title: "모임 독서 회차 등록 및 독후감 자동 생성",
            summary: "한 번의 도서 등록으로 모든 모임원의 독후감을 자동 생성했습니다.",
            details: [
              {
                label: "배경",
                content: "모임장이 도서와 독서 기간을 설정하면 모든 모임원이 동일한 독서 목표를 공유하면서 각자의 독후감을 작성할 수 있어야 했습니다.\n이를 위해 도서 정보, 독서 회차, 모임원별 독후감과 참여 기록을 연계해야 했으며 일부 데이터만 저장되거나 동일한 요청으로 데이터가 중복 생성되는 상황을 고려해야 했습니다.",
              },
              {
                label: "구현",
                content: "모임장 권한과 진행 중인 독서 회차의 존재 여부를 검증하고 ISBN을 기준으로 기존 도서 정보를 재사용하도록 구현했습니다. 활성 모임원 목록을 조회해 개인별 독후감을 생성하고 생성된 독후감 번호를 회차별 참여 기록과 연결했습니다.\n여러 테이블에 걸친 저장 작업은 Spring의 @Transactional로 관리해 저장 과정에서 예외가 발생하면 전체 작업이 롤백되도록 처리했습니다. 또한 요청 식별자를 활용해 동일한 요청이 반복되더라도 기존 회차를 반환하도록 구현했습니다.",
              },
            ],
          },
          {
            title: "피드 댓글 수 동기화 및 상태 관리 개선",
            summary: "피드 전체를 다시 불러오지 않고 댓글 수를 동기화했습니다.",
            details: [
              {
                label: "문제",
                content: "피드 목록과 댓글 바텀시트가 각각 별도의 상태로 관리되어 댓글을 작성하거나 삭제한 뒤에도 피드에 표시되는 댓글 수가 실제 데이터와 일치하지 않았습니다. 피드 전체를 다시 조회할 경우 무한 스크롤로 누적된 목록과 기존 좋아요 상태에 영향을 줄 수 있었습니다. 또한 독후감과 프로필 이미지 등 서로 다른 유형의 게시물이 동일한 식별자를 가질 수 있어 갱신 대상을 명확히 구분해야 했습니다."
              },
              {
                label: "해결",
                content: "다른 사용자의 댓글 작성 및 삭제까지 반영할 수 있도록 바텀시트를 닫는 시점에 해당 게시물의 상세 조회 API를 호출해 최신 댓글 수를 가져왔습니다. 게시물 유형과 식별자를 조합해 갱신 대상을 구분하고 기존 피드 데이터를 유지하면서 해당 게시물의 댓글 수만 선택적으로 갱신하도록 구현했습니다.\n" +
                  "API 응답 대기로 인한 사용자 동작의 지연을 방지하기 위해 바텀시트를 먼저 닫고 비동기로 데이터를 조회했으며 조회 실패 시에도 기존 목록을 유지하도록 처리했습니다.\n" +
                  "모임 관련 화면은 TanStack Query의 캐시 무효화를 통해 댓글 변경 사항이 반영되도록 처리했습니다.",
              },
              {
                label: "결과",
                content: "피드 전체 재조회 없이 변경된 게시물 단위로 댓글 수를 동기화해 데이터 조회 범위를 최소화했습니다. 사용자가 탐색하던 목록과 기존 반응 상태를 유지했으며 갱신 대상의 정확성, 기존 상태 보존, API 조회 실패 상황에 대한 테스트를 작성해 동작을 검증했습니다.",
              },
            ],
          },
          {
            title: "모임 도서 추천 및 투표 시스템",
            summary: "반복되는 투표에서 이전 참여 기록이 다음 투표에 영향을 주지 않도록 설계했습니다.",
            details: [
              {
                label: "배경",
                content: "독서 회차마다 새로운 도서를 추천하고 투표하는 과정이 반복되므로 이전 투표의 후보 도서와 참여 기록이 다음 투표에 영향을 주지 않도록 관리해야 했습니다. 또한 여러 모임원이 동시에 참여할 수 있어 사용자가 화면을 조회한 시점과 실제 투표를 완료한 시점의 득표 현황이 달라질 수 있었습니다.",
              },
              {
                label: "구현",
                content: "독서 회차 등록일과 종료일을 기준으로 투표 주기를 산정하고 후보 도서 조회, 추천 및 투표 이력 검증에 동일한 기간 조건을 적용해 이전 투표 기록과 구분했습니다.\n" +
                  "추천 가능 기간과 투표 마감일, 개인별 참여 이력을 API 응답에 포함해 화면에서 제공하는 기능과 실제 요청 처리에 동일한 정책이 적용되도록 설계했습니다.\n" +
                  "사용자가 선택한 후보와 실제 투표가 완료된 후보의 상태를 구분하고 투표 요청이 완료될 때까지 화면 이동과 중복 제출을 제한했습니다.\n" +
                  "투표 완료 후 다른 모임원의 참여 내역까지 반영할 수 있도록 SQL로 집계한 후보별 득표 수를 다시 조회하고 전체 투표 수 대비 득표율을 계산해 시각화했습니다."
              },
            ],
          },
          {
            title: "독후감 목록 컴포넌트 공통화 및 조회 로직 분리",
            summary: "서로 다른 조회 조건을 가진 두 화면을 하나의 컴포넌트로 구현했습니다.",
            details: [
              {
                label: "배경",
                content: "기존 도서별 공개 독후감 목록과 유사한 모임원 독후감 목록을 추가해야 했습니다. 두 화면은 독후감 본문, 별점, 좋아요, 댓글 등 공통된 UI를 사용하지만 데이터 조회 기준과 정렬 및 필터 조건에 차이가 있었습니다. 화면별로 유사한 기능을 구현할 경우 코드 중복과 유지보수 범위가 증가할 수 있었습니다.",
              },
              {
                label: "구현",
                content: "두 화면의 공통 UI와 상호작용을 독후감 목록 컴포넌트로 추출하고 데이터 조회 및 화면별 상태 관리 로직은 각각의 커스텀 훅으로 분리했습니다.\n" +
                  "독서 상태 필터와 같이 특정 화면에서만 필요한 기능은 선택적으로 전달할 수 있도록 설계해 공통 컴포넌트의 재사용성을 높였습니다.\n" +
                  "별점, 독서 상태, 본문 미리보기 등 화면에 필요한 데이터 가공 로직을 공통 함수로 분리해 화면별 표현 기준을 통일했습니다.\n" +
                  "TanStack Query의 useInfiniteQuery를 활용해 모임과 독서 회차, 정렬 조건별로 조회 데이터를 구분하고 추가 목록을 관리했습니다.",
              },
            ],
          },
          {
            title: "도서 검색 기능 확장 및 진입 경로별 화면 흐름 설계",
            summary: "하나의 도서 검색 화면을 네 가지 작업 흐름으로 확장했습니다.",
            details: [
              {
                label: "배경",
                content: "개인 독후감 작성을 위해 구현된 도서 검색 기능을 모임 독서 등록·수정과 다음 도서 추천에도 활용해야 했습니다. 검색 진입 목적에 따라 도서 선택 이후의 이동 경로와 전달 데이터가 달랐으며 도서 상세 화면을 거치더라도 기존 작업 흐름을 유지해야 했습니다.",
              },
              {
                label: "구현",
                content: "검색 상태와 결과 조회, 도서 선택 로직을 커스텀 훅으로 분리해 여러 기능에서 기존 검색 화면을 재사용할 수 있도록 구조를 개선했습니다.\n" +
                  "React Router의 URL 파라미터와 location.state를 활용해 검색 진입 목적을 구분하고 모임 번호, 수정 중인 독서 회차, 투표 복귀 경로를 관리했습니다.\n" +
                  "검색 목록과 도서 상세 화면에서 도서를 선택하는 두 가지 경로 모두 기존 작업 화면으로 이어지도록 이동 경로와 전달 데이터를 분기했습니다.\n" +
                  "잘못된 모임 번호로 접근하는 경우와 독서 수정 후 뒤로가기를 통해 이전 검색 화면에 재진입하는 상황을 고려해 이동 경로와 브라우저 방문 이력을 관리했습니다.",
              },
            ],
          },
        ],
      },
    ],
    tech: ["React", "TypeScript", "Java", "Spring Boot", "MySQL", "MyBatis", "Redis", "AWS"],
    href: "https://github.com/vellahw/SADARI",
    liveHref: "https://sadaribooks.com/",
    year: "2026.03 — 2026.10",
  },
];

type Experience = {
  period: string;
  company: string;
  role: string;
  description?: string;
  website?: { href: string; label: string };
  groups: { title: string; items: string[] }[];
  projects?: { name: string; href?: string; src: string }[];
  tech?: string[];
};

export const experienceData: Experience[] = [
  {
    period: "2026.06 — 2026.08",
    company: "(주)한국심리교육원",
    role: "3개월\n프론트엔드 개발",
    description: "제스나라는 마음·행복, 부부, 성에너지 등 다양한 주제의 지식 콘텐츠를 다루는 플랫폼 서비스입니다. Nuxt.js, TypeScript 기반 환경에서 다국어 콘텐츠, 결제, 사용자 인증 파트를 담당하여 개발했습니다.",
    website: { href: "https://www.xesnara.com/", label: "제스나라" },
    groups: [
      {
        title: "다국어 콘텐츠 비교 학습",
        items: [
          "한국어 원문과 선택 언어 번역본을 좌우 패널에 제공하고 패널별 상태 모델로 언어·API 응답 불일치 문제를 해결했습니다.",
          "언어별 문장 길이와 HTML 구조 차이를 고려해 태그를 보존하며 본문을 안정적으로 분할하고 보기 모드 전환 시 언어 상태를 자연스럽게 복원했습니다.",
        ],
      },
      {
        title: "NICEPAY · Payletter 구독 결제",
        items: [
          "PG별 요청과 결과 조회를 분리하고 성공·실패·대기 상태를 공통 모델로 통합해 하나의 체크아웃 흐름을 구축했습니다.",
          "오류 응답을 사용자 관점의 실패 유형으로 정리하고 재시도 가능 여부와 고객센터 안내를 제공했습니다.",
        ],
      },
      {
        title: "이메일 · Google 통합 인증",
        items: [
          "중복 가입, 재가입 제한, 인증 만료를 구분해 회원가입과 인증 메일 재발송 흐름을 구현하고 검증 정책을 공통화했습니다.",
          "기기별 활성 세션을 감지해 사용자가 확인한 뒤 기존 세션을 전환하는 중복 로그인 흐름을 구현했습니다.",
        ],
      },
    ],
    tech: ["Nuxt.js", "TypeScript", "i18n"],
  },
  {
    period: "2024.04 — 2026.01",
    company: "주식회사 엔셀텍바이오랩",
    role: "1년 10개월\n프론트엔드 개발",
    description: "국내외 병·의원 홈페이지 리뉴얼 프로젝트에서 프론트엔드 개발 전반을 주도했습니다.",
    groups: [
      {
        title: "주요 개발 경험",
        items: [
          "예약·상담 전환이 중요한 페이지의 UI와 CTA 배치를 구성·개선하고 Lighthouse 기준 SEO 점수를 90~100점대로 개선했습니다.",
          "로그인·회원가입·소셜 로그인·페이징 기능을 추가 개발하며 그누보드·WordPress CMS 기반 유지보수를 수행했습니다.",
          "React·TypeScript 기반 신규 OTT 서비스 개발에 참여해 공통 UI와 주요 화면을 구현했습니다.",
        ],
      },
    ],
    projects: worksData.filter((work) => work.src !== "xesnara"),
    tech: ["JavaScript", "PHP", "그누보드", "WordPress"],
  },
  {
    period: "2023.08 — 2023.09",
    company: "해커스홀딩스",
    role: "2개월\n프론트엔드 개발 (인턴)",
    groups: [
      {
        title: "",
        items: ["React 기반 랜딩 페이지 구현", "Next.js 마이그레이션 과정 참여"],
      },
    ],
  },
];
