export const projectCategories = [
  {
    "id": "all",
    "label": "All"
  },
  {
    "id": "web",
    "label": "Web"
  },
  {
    "id": "systems",
    "label": "Systems"
  }
]

export const projects = [
  {
    "id": "minios",
    "title": "miniOS",
    "category": "systems",
    "technologies": [
      "C",
      "Linux",
      "Scheduling"
    ],
    "githubUrl": null,
    "translations": {
      "ko": {
        "summary": "프로세스 스케줄링과 동기화를 구현하고, 메모리 프레임 할당과 VM 로딩을 실습했습니다.",
        "description": "C로 운영체제의 스케줄링, 동기화와 메모리 관리 흐름을 구현하며 내부 동작을 학습한 수업 프로젝트입니다.",
        "highlights": [
          "프로세스 상태와 프로세스 테이블 관리",
          "Round-Robin 스케줄러와 Ready Queue 구현",
          "FCFS와 Round-Robin 스케줄링 비교",
          "Semaphore와 Mutex를 이용한 동기화 및 공유 자원 관리",
          "First-Fit 기반 메모리 프레임 할당 및 반환",
          "VM 로딩 및 실행 단계 실습"
        ],
        "caseStudy": [
          {
            "title": "문제와 목표",
            "body": "운영체제 수업에서 배운 프로세스 상태 관리, 스케줄링, 동기화와 메모리 관리를 C 코드로 실습했습니다.",
            "id": "goal",
            "media": []
          },
          {
            "title": "구현 및 분석 과정",
            "body": "FIFO Ready Queue로 Round-Robin 스케줄러를 구현하고 프로세스 테이블에서 상태를 관리했습니다. 세마포어와 뮤텍스로 공유 자원 접근을 조정했습니다. 메모리 실습에서는 First-Fit으로 프레임을 할당·반환하고, VM을 로딩해 실행하는 단계까지 다뤘습니다.",
            "id": "process",
            "media": []
          },
          {
            "title": "결과와 검증",
            "body": "스케줄러와 동기화 기능을 과제 테스트로 확인했습니다. FCFS와 Round-Robin 스케줄링 방식의 동작도 비교했습니다.",
            "id": "verification",
            "media": []
          },
          {
            "title": "배운 점",
            "body": "스케줄링 정책뿐 아니라 프로세스 상태와 큐의 일관성, 메모리 프레임의 할당과 반환 흐름을 함께 추적하는 법을 배웠습니다.",
            "id": "learning",
            "media": []
          }
        ],
        "workType": "교육용 운영체제 구현 실습",
        "cardTitle": "운영체제의 스케줄링, 동기화와 메모리 관리 실습",
        "verificationContext": "스케줄러의 작업 선택과 프로세스 상태 관리, 공유 자원을 다루는 동기화 기능을 과제 테스트로 확인했습니다. 아래 수치는 각 과제에서 통과한 테스트 수 / 전체 테스트 수입니다. 실행 속도나 성능 향상률을 뜻하지 않습니다."
      },
      "en": {
        "summary": "Implemented process scheduling and synchronization, and practiced memory frame allocation and VM loading.",
        "description": "A C-based coursework project exploring operating system internals through scheduling, synchronization, and memory management.",
        "highlights": [
          "Process states and process table management",
          "Round-Robin scheduler and ready queue",
          "Comparison of FCFS and Round-Robin scheduling",
          "Semaphore and mutex synchronization and shared resource management",
          "First-Fit memory frame allocation and release",
          "VM loading and execution exercises"
        ],
        "caseStudy": [
          {
            "title": "Problem and goal",
            "body": "Practice process state tracking, scheduling, synchronization, and memory management from the operating systems course using C.",
            "id": "goal",
            "media": []
          },
          {
            "title": "Implementation and analysis",
            "body": "I implemented a Round-Robin scheduler using a FIFO ready queue and tracked process states in the process table. I used semaphores and mutexes to coordinate shared resources. The memory labs covered First-Fit frame allocation, frame release, and the steps for loading and running a VM.",
            "id": "process",
            "media": []
          },
          {
            "title": "Results and verification",
            "body": "Verified scheduler and synchronization functions through assignment tests and compared the behavior of FCFS and Round-Robin scheduling.",
            "id": "verification",
            "media": []
          },
          {
            "title": "What I learned",
            "body": "I learned to trace scheduling policy alongside process and queue consistency, as well as the flow of frame allocation and release.",
            "id": "learning",
            "media": []
          }
        ],
        "workType": "Educational operating system exercise",
        "cardTitle": "Practicing OS scheduling, synchronization, and memory management",
        "verificationContext": "Assignment tests checked scheduling, process-state management and synchronization for shared resources. Each value below is the number of tests passed / total tests in that assignment. These are functional checks, not execution-speed or performance-improvement measurements."
      },
      "ja": {
        "summary": "プロセスのスケジューリングと同期を実装し、メモリフレームの割り当てやVMの読み込みを実習しました。",
        "description": "C言語でスケジューリング、同期、メモリ管理の流れを実装し、OSの内部動作を学んだ授業プロジェクトです。",
        "highlights": [
          "プロセス状態とプロセステーブルの管理",
          "Round-RobinスケジューラとReady Queueの実装",
          "FCFSとRound-Robinの比較",
          "セマフォとミューテックスによる同期と共有資源の管理",
          "First-Fit方式によるメモリフレームの割り当てと解放",
          "VMの読み込みと実行の実習"
        ],
        "caseStudy": [
          {
            "title": "課題と目標",
            "body": "OSの授業で学んだプロセスの状態管理、スケジューリング、同期、メモリ管理をC言語で実習しました。",
            "id": "goal",
            "media": []
          },
          {
            "title": "実装・分析の過程",
            "body": "FIFOのReady Queueを使ってRound-Robinスケジューラを実装し、プロセステーブルで状態を管理しました。セマフォとミューテックスで共有資源へのアクセスを調整しました。メモリ実習ではFirst-Fit方式でフレームを割り当てて解放し、VMを読み込んで実行するまでの流れを扱いました。",
            "id": "process",
            "media": []
          },
          {
            "title": "結果と検証",
            "body": "課題テストでスケジューラと同期機能を確認し、FCFSとRound-Robinの動作も比較しました。",
            "id": "verification",
            "media": []
          },
          {
            "title": "学んだこと",
            "body": "スケジューリング方針に加え、プロセス状態とキューの整合性、メモリフレームの割り当てと解放の流れを追う方法を学びました。",
            "id": "learning",
            "media": []
          }
        ],
        "workType": "教育用OSの実装実習",
        "cardTitle": "OSのスケジューリング、同期、メモリ管理の実習",
        "verificationContext": "課題テストでスケジューリング、プロセス状態管理、共有資源の同期機能を確認しました。以下は各課題の合格テスト数／全テスト数です。実行速度や性能向上率を示す数値ではありません。"
      }
    },
    "subtitle": "Operating System Simulator",
    "kind": "implementation"
  },
  {
    "id": "portfolio-exe",
    "title": "Portfolio.exe",
    "subtitle": "Interactive Developer Portfolio",
    "kind": "implementation",
    "category": "web",
    "technologies": [
      "React",
      "Vite",
      "Redux Toolkit",
      "React Router",
      "Motion",
      "Tailwind CSS",
      "i18next",
      "GitHub REST API"
    ],
    "githubUrl": "https://github.com/ooxygen0v0/portfolio-exe",
    "liveUrl": "https://ooxygen0v0.github.io/portfolio-exe/",
    "translations": {
      "ko": {
        "workType": "구현·배포 프로젝트",
        "summary": "방문자가 학습 경험과 프로젝트를 쉽게 탐색하도록, 세 언어와 검색·필터를 갖춘 웹사이트를 만들었습니다.",
        "description": "React와 Vite로 제작한 고급웹프로그래밍 기말 프로젝트이자 개인 포트폴리오입니다. 학습 경험을 데이터로 정리하고 탐색 기능을 구현해 GitHub Pages에 배포했습니다.",
        "highlights": [
          "React 컴포넌트와 Redux Toolkit 상태 관리",
          "한국어·영어·일본어 및 라이트·다크 모드",
          "명령 처리 로직을 분리한 인터랙티브 터미널",
          "GitHub REST API 연동과 조회 상태 처리",
          "반응형 UI, 프로젝트 검색·필터와 상세 페이지",
          "데이터 기반 콘텐츠 렌더링과 스크롤 등장 애니메이션",
          "Git/GitHub 버전 관리와 GitHub Pages 배포"
        ],
        "caseStudy": [
          {
            "title": "문제와 목표",
            "body": "학습과 구현 경험을 한곳에 정리하고, 방문자가 대표 작업과 연락처를 탐색할 수 있는 사이트를 만들었습니다.",
            "id": "goal",
            "media": []
          },
          {
            "title": "구현 및 분석 과정",
            "body": "React 컴포넌트, 페이지 라우팅, 상태 관리에 다국어와 테마를 결합했습니다. 터미널 명령 처리와 GitHub 통신 로직을 UI에서 분리했습니다.",
            "id": "process",
            "media": []
          },
          {
            "title": "결과와 검증",
            "body": "GitHub Pages에 배포했습니다. 소스코드와 실제 사이트를 아래 링크에서 확인할 수 있습니다.",
            "id": "verification",
            "media": []
          },
          {
            "title": "배운 점",
            "body": "개별 기능의 동작뿐 아니라 다국어 콘텐츠, 화면 크기, 탐색 흐름을 함께 고려하며 기능과 콘텐츠를 구성하는 경험을 했습니다.",
            "id": "learning",
            "media": []
          }
        ],
        "cardTitle": "학습과 개발 경험을 탐색하는 포트폴리오"
      },
      "en": {
        "workType": "Built and deployed project",
        "summary": "Built a website with three languages, search and filters to help visitors explore my learning and projects.",
        "description": "A personal portfolio and Advanced Web Programming final project built with React and Vite. I organized learning experiences as data, implemented navigation and discovery, and deployed it to GitHub Pages.",
        "highlights": [
          "React components and Redux Toolkit state management",
          "Korean, English, and Japanese; light and dark themes",
          "Interactive terminal with a separate command engine",
          "GitHub REST API integration and request states",
          "Responsive UI, project search, filters, and detail pages",
          "Data-driven content rendering and scroll reveals",
          "Git/GitHub version control and GitHub Pages deployment"
        ],
        "caseStudy": [
          {
            "title": "Problem and goal",
            "body": "Create one place for learning and implementation experiences, with routes to representative work and contact information.",
            "id": "goal",
            "media": []
          },
          {
            "title": "Implementation and analysis",
            "body": "Combined React components, routing, and state with localization and themes. Separated terminal commands and GitHub requests from UI.",
            "id": "process",
            "media": []
          },
          {
            "title": "Results and verification",
            "body": "Deployed on GitHub Pages. The source and live website are linked below.",
            "id": "verification",
            "media": []
          },
          {
            "title": "What I learned",
            "body": "Practiced organizing features and content together, considering languages, screen sizes, and navigation as well as individual features.",
            "id": "learning",
            "media": []
          }
        ],
        "cardTitle": "A portfolio for exploring my development journey"
      },
      "ja": {
        "workType": "実装・公開プロジェクト",
        "summary": "訪問者が学習経験やプロジェクトを探せるよう、3言語と検索・フィルターを備えたサイトを制作しました。",
        "description": "ReactとViteで制作した、上級Webプログラミングの期末課題を兼ねる個人ポートフォリオです。学習経験をデータとして整理し、閲覧機能を実装してGitHub Pagesに公開しました。",
        "highlights": [
          "ReactコンポーネントとRedux Toolkitによる状態管理",
          "韓国語・英語・日本語とライト・ダークモード",
          "コマンド処理を分離した対話型ターミナル",
          "GitHub REST API連携と取得状態の処理",
          "レスポンシブUI、検索・フィルターと詳細ページ",
          "データに基づくコンテンツ表示とスクロール時の表示アニメーション",
          "Git/GitHubでの変更管理とGitHub Pages公開"
        ],
        "caseStudy": [
          {
            "title": "課題と目標",
            "body": "学習・実装経験をまとめ、代表的な取り組みと連絡先を探せるサイトを目指しました。",
            "id": "goal",
            "media": []
          },
          {
            "title": "実装・分析の過程",
            "body": "Reactのコンポーネント、ルーティング、状態管理に多言語とテーマを組み合わせ、コマンド処理とAPI通信をUIから分離しました。",
            "id": "process",
            "media": []
          },
          {
            "title": "結果と検証",
            "body": "GitHub Pagesに公開しました。以下のリンクからソースとサイトを確認できます。",
            "id": "verification",
            "media": []
          },
          {
            "title": "学んだこと",
            "body": "機能だけでなく言語、画面サイズ、閲覧の流れも考え、機能とコンテンツを共に構成する経験を得ました。",
            "id": "learning",
            "media": []
          }
        ],
        "cardTitle": "学習と開発経験を伝えるポートフォリオ"
      }
    }
  },
  {
    "id": "linux-kernel-analysis",
    "title": "Linux Kernel Analysis",
    "subtitle": "Kernel Study & Experiments",
    "kind": "analysis",
    "category": "systems",
    "technologies": [
      "Linux",
      "C",
      "Scheduling",
      "nice"
    ],
    "githubUrl": null,
    "translations": {
      "ko": {
        "workType": "기술 분석·실험",
        "summary": "Linux 커널 소스에서 프로세스의 실행 순서와 가상 메모리 관리 흐름을 조사했습니다.",
        "description": "프로세스, 동기화, 메모리 관리에 관한 Linux 커널 소스를 읽고 Linux 명령어와 실험으로 시스템 상태를 관찰한 학습 프로젝트입니다.",
        "highlights": [
          "프로세스 생성·종료 및 스케줄링 흐름 분석",
          "Mutex와 Semaphore의 동기화 코드 조사",
          "가상 메모리 영역과 mmap 매핑 분석",
          "Buddy System 페이지 할당과 SLUB 할당자 조사",
          "kswapd와 메모리 회수 흐름 조사",
          "스케줄링 정책과 nice 값 실험 및 Linux 명령어로 상태 확인"
        ],
        "caseStudy": [
          {
            "title": "문제와 목표",
            "body": "운영체제 이론이 실제 Linux 커널에서 어떻게 표현되는지 소스와 실험을 통해 살펴보았습니다.",
            "id": "goal",
            "media": []
          },
          {
            "title": "구현 및 분석 과정",
            "body": "프로세스 생성·종료와 스케줄링 흐름, 뮤텍스·세마포어 동기화 코드를 조사했습니다. 메모리 관리에서는 가상 메모리 영역과 mmap 매핑, Buddy System 기반 페이지 할당, SLUB 할당자, kswapd의 메모리 회수 흐름을 분석했습니다.",
            "id": "process",
            "media": []
          },
          {
            "title": "결과와 검증",
            "body": "스케줄링 정책과 nice 값을 실험하고 Linux 명령어로 시스템 상태를 확인했습니다.",
            "id": "verification",
            "media": []
          },
          {
            "title": "배운 점",
            "body": "학습용 구현과 실제 커널의 코드를 함께 살펴보며 이론적 개념, 코드의 흐름, 관찰 결과를 연결하는 연습을 했습니다.",
            "id": "learning",
            "media": []
          }
        ],
        "cardTitle": "Linux 커널의 프로세스와 메모리 관리 탐구"
      },
      "en": {
        "workType": "Technical analysis and experiments",
        "summary": "Studied process execution order and virtual memory management in the Linux kernel source.",
        "description": "A learning project that examines Linux kernel source for process, synchronization, and memory management behavior and observes system state through Linux commands and experiments.",
        "highlights": [
          "Process creation, termination, and scheduling flow",
          "Mutex and semaphore synchronization code",
          "Virtual memory areas and mmap mappings",
          "Buddy system page allocation and the SLUB allocator",
          "kswapd and memory reclaim",
          "Scheduling policy and nice experiments with Linux commands to inspect system state"
        ],
        "caseStudy": [
          {
            "title": "Problem and goal",
            "body": "Examine how operating systems concepts appear in the Linux kernel through source analysis and experiments.",
            "id": "goal",
            "media": []
          },
          {
            "title": "Implementation and analysis",
            "body": "I traced process creation, termination, and scheduling, and examined mutex and semaphore code. The memory study covered virtual memory areas and mmap mappings, page allocation with the buddy system, the SLUB allocator, and memory reclaim through kswapd.",
            "id": "process",
            "media": []
          },
          {
            "title": "Results and verification",
            "body": "I experimented with scheduling policies and nice values and used Linux commands to inspect system state.",
            "id": "verification",
            "media": []
          },
          {
            "title": "What I learned",
            "body": "Practiced connecting theoretical concepts, code flow, and observations by studying both a learning implementation and a real kernel.",
            "id": "learning",
            "media": []
          }
        ],
        "cardTitle": "Exploring Linux process and memory management"
      },
      "ja": {
        "workType": "技術分析・実験",
        "summary": "Linuxカーネルのソースを読み、プロセスの実行順序と仮想メモリ管理の流れを調べました。",
        "description": "プロセス、同期、メモリ管理に関するLinuxカーネルのソースを読み、Linuxコマンドと実験でシステムの状態を観察した学習プロジェクトです。",
        "highlights": [
          "プロセスの生成・終了とスケジューリングの流れ",
          "ミューテックスとセマフォによる同期コード",
          "仮想メモリ領域とmmapによるマッピング",
          "Buddy Systemによるページ割り当てとSLUBアロケータ",
          "kswapdとメモリ回収の流れ",
          "スケジューリング方針とnice値の実験、Linuxコマンドによる状態確認"
        ],
        "caseStudy": [
          {
            "title": "課題と目標",
            "body": "OSの理論がLinuxカーネルにどう表現されるかを、ソースと実験から調べました。",
            "id": "goal",
            "media": []
          },
          {
            "title": "実装・分析の過程",
            "body": "プロセスの生成・終了とスケジューリングの流れ、ミューテックスとセマフォによる同期コードを調べました。メモリ管理では、仮想メモリ領域とmmapによるマッピング、Buddy Systemによるページ割り当て、SLUBアロケータ、kswapdによるメモリ回収の流れを分析しました。",
            "id": "process",
            "media": []
          },
          {
            "title": "結果と検証",
            "body": "スケジューリング方針とnice値を使った実験を行い、Linuxコマンドでシステムの状態を確認しました。",
            "id": "verification",
            "media": []
          },
          {
            "title": "学んだこと",
            "body": "学習用実装と実際のカーネルを見比べ、理論、コードの流れ、観察結果を結び付ける練習をしました。",
            "id": "learning",
            "media": []
          }
        ],
        "cardTitle": "Linuxのプロセスとメモリ管理を探究"
      }
    }
  },
  {
    "id": "nodebird",
    "title": "NodeBird",
    "illustrationSrc": "images/projects/nodebird-chat.svg",
    "category": "web",
    "technologies": [
      "Node.js",
      "Express",
      "Sequelize",
      "SQLite",
      "JWT",
      "Jest",
      "Socket.IO"
    ],
    "githubUrl": null,
    "translations": {
      "ko": {
        "summary": "Express와 Sequelize로 SNS를 만들고 SQLite로 전환한 뒤, REST API, 테스트 및 실시간 채팅을 단계별로 실습했습니다.",
        "description": "Node.js 교재를 바탕으로 Express와 Sequelize로 SNS를 구축했습니다. SQLite 환경으로 전환하고 JWT 인증 REST API, Jest 테스트, Socket.IO 실시간 채팅을 단계별로 구현했습니다.",
        "highlights": [
          "Chapter 9 · Express 서버, Sequelize ORM, 게시글·해시태그·팔로우 및 SQLite 전환",
          "Chapter 10 · JWT 인증, REST API, 버전 관리와 외부 서비스 연동 실습",
          "Chapter 11 · Jest 단위·통합 테스트, 커버리지 측정 및 부하 테스트",
          "Chapter 12 · Socket.IO를 기존 SNS에 통합하고 실시간 메시지와 GIF 전송 구현"
        ],
        "caseStudy": [
          {
            "title": "프로젝트 성격",
            "body": "교재 9~12장의 예제를 따라 SNS에서 API, 테스트, 실시간 통신으로 실습 범위를 넓혔습니다.",
            "id": "goal",
            "media": []
          },
          {
            "title": "실습 및 구현 내용",
            "body": "직접 수행한 확장 작업은 MySQL에서 SQLite로 옮기기 위한 데이터베이스 설정·관련 코드 수정, 기존 SNS와 API 연동, 테스트 환경 구성, 기존 SNS에 채팅을 통합하는 일이었습니다.",
            "id": "process",
            "media": []
          },
          {
            "title": "검증 결과",
            "body": "Jest 단위·통합 테스트를 실행하고 커버리지 측정과 부하 테스트를 실습했습니다. API와 채팅을 추가한 뒤 기존 SNS 기능도 다시 확인했습니다.",
            "id": "verification",
            "media": []
          },
          {
            "title": "배운 점",
            "body": "서버 라우팅과 ORM의 모델·테이블 관계가 SNS 기능과 연결되는 과정, 기능을 확장할 때 기존 동작을 검증하는 방법을 익혔습니다.",
            "id": "learning",
            "media": []
          }
        ],
        "illustration": {
          "alt": "채팅방과 사용자 목록, 주고받은 메시지, GIF 예시와 입력창을 담은 NodeBird 채팅 삽화",
          "caption": "실시간 채팅 UI 예시"
        },
        "workType": "교재 기반 백엔드 실습",
        "cardTitle": "SNS에서 API, 테스트, 실시간 채팅으로 확장"
      },
      "en": {
        "summary": "Built a social networking site with Express and Sequelize, migrated it to SQLite, then practiced REST APIs, testing, and real-time chat in stages.",
        "description": "I built a social networking site with Express and Sequelize following a Node.js textbook. I switched to SQLite and worked through JWT-authenticated REST APIs, Jest tests, and Socket.IO chat in stages.",
        "highlights": [
          "Chapter 9 · Express server, Sequelize ORM, posts, hashtags, following, and SQLite migration",
          "Chapter 10 · JWT authentication, REST API, versioning, and external service integration practice",
          "Chapter 11 · Jest unit and integration tests, coverage measurement, and load testing",
          "Chapter 12 · Socket.IO integration with the existing site, real-time messages, and GIF sharing"
        ],
        "caseStudy": [
          {
            "title": "Project context",
            "body": "I followed chapters 9–12 of the textbook to progress from a social networking site to APIs, testing, and real-time communication.",
            "id": "goal",
            "media": []
          },
          {
            "title": "Implementation and practice",
            "body": "My own extensions included changing the database configuration and related code for the MySQL-to-SQLite migration, connecting the API to the existing site, setting up the test environment, and integrating chat.",
            "id": "process",
            "media": []
          },
          {
            "title": "Verification",
            "body": "I ran unit and integration tests in Jest and practiced measuring coverage and running load tests. After adding the API and chat, I also tested the existing features again.",
            "id": "verification",
            "media": []
          },
          {
            "title": "What I learned",
            "body": "I learned how server routing, ORM models, and table relationships support social features and how to check existing behavior when extending a project.",
            "id": "learning",
            "media": []
          }
        ],
        "illustration": {
          "alt": "NodeBird chat illustration showing rooms, users, exchanged messages, a sample GIF, and a message field",
          "caption": "Real-time Chat UI Illustration"
        },
        "workType": "Textbook-based backend exercise",
        "cardTitle": "Extending a social networking site with an API, tests, and chat"
      },
      "ja": {
        "summary": "ExpressとSequelizeでSNSを構築してSQLiteに移行し、REST API、テスト、リアルタイムチャットを段階的に実習しました。",
        "description": "Node.jsの教材をもとにExpressとSequelizeでSNSを構築しました。SQLiteに移行し、JWT認証付きREST API、Jestによるテスト、Socket.IOによるリアルタイムチャットを段階的に実装しました。",
        "highlights": [
          "Chapter 9 · Expressサーバー、Sequelize ORM、投稿・ハッシュタグ・フォロー、SQLiteへの移行",
          "Chapter 10 · JWT認証、REST API、バージョン管理、外部サービス連携の実習",
          "Chapter 11 · Jestによる単体・統合テスト、カバレッジ計測、負荷テスト",
          "Chapter 12 · 既存SNSへのSocket.IO統合、リアルタイムメッセージとGIF送信"
        ],
        "caseStudy": [
          {
            "title": "プロジェクトの位置づけ",
            "body": "教材の第9〜12章の例に沿って、SNSからAPI、テスト、リアルタイム通信へと実習を広げました。",
            "id": "goal",
            "media": []
          },
          {
            "title": "実習・実装内容",
            "body": "自分で行った拡張作業では、MySQLからSQLiteへの移行に伴うデータベース設定と関連コードの変更、既存SNSとAPIの連携、テスト環境の構築、既存SNSへのチャット統合に取り組みました。",
            "id": "process",
            "media": []
          },
          {
            "title": "検証結果",
            "body": "Jestで単体・統合テストを実行し、カバレッジ計測と負荷テストを実習しました。APIとチャットの追加後には既存機能も再確認しました。",
            "id": "verification",
            "media": []
          },
          {
            "title": "学んだこと",
            "body": "サーバーのルーティングやORMモデル、テーブル間の関係がSNS機能を支える仕組みと、機能を拡張する際に既存の動作を確かめる方法を学びました。",
            "id": "learning",
            "media": []
          }
        ],
        "illustration": {
          "alt": "チャットルームと参加者一覧、メッセージのやり取り、GIFの例、入力欄を示したNodeBirdのイメージ",
          "caption": "リアルタイムチャットのUIイメージ"
        },
        "workType": "教材に基づくバックエンド実習",
        "cardTitle": "SNSからAPI、テスト、リアルタイムチャットへ"
      }
    },
    "kind": "implementation"
  }
]

export const archivedProjects = [
  {
    "id": "campus-scheduler",
    "title": "Campus Scheduler",
    "category": "java",
    "technologies": [
      "Java",
      "Arrays",
      "Scanner"
    ],
    "githubUrl": null,
    "translations": {
      "ko": {
        "summary": "대학생을 위한 수강 시간표 관리 프로그램",
        "description": "수업 시간, 건물 간 이동시간, 학점 제한 등을 고려해 시간표를 관리하는 Java 콘솔 프로그램입니다.",
        "highlights": [
          "과목 및 시간표 데이터 관리",
          "수업 시간 충돌 검사",
          "건물 간 이동시간 반영",
          "최대 학점 및 연강 조건 검사"
        ],
        "caseStudy": [
          {
            "title": "목표",
            "body": "수업 시간, 건물 간 이동 시간, 신청 학점 등을 함께 고려할 수 있는 Java 콘솔 시간표 관리 프로그램을 제작했습니다."
          },
          {
            "title": "직접 구현한 부분",
            "body": "Scanner 입력, String[][] 과목 정보와 int[][] 시간표 데이터를 사용했습니다. 시간 충돌, 건물 간 이동 시간, 18학점 제한, 연강 조건을 검사하도록 구성했습니다."
          },
          {
            "title": "확인 및 보완할 점",
            "body": "조건 판정과 요약 출력 기능을 구현했습니다. 공개용 상세 페이지에는 콘솔 실행 캡처와 입력 예시를 추가할 예정입니다."
          },
          {
            "title": "배운 점",
            "body": "여러 제한 조건을 프로그램으로 옮기면서 입력 검증과 판정 순서를 명확히 설계하는 연습을 했습니다."
          }
        ]
      },
      "en": {
        "summary": "Course schedule management application",
        "description": "A Java console application that manages course schedules while considering class times, travel times between buildings, and credit limits.",
        "highlights": [
          "Managed course and timetable data",
          "Detected scheduling conflicts",
          "Considered travel times between buildings",
          "Checked credit limits and consecutive classes"
        ],
        "caseStudy": [
          {
            "title": "Goal",
            "body": "Create a Java console scheduler that considers class times, travel time between buildings, and course credit limits together."
          },
          {
            "title": "My implementation",
            "body": "Used Scanner for input, String[][] for course data, and int[][] for timetable data. Added checks for time conflicts, travel time, an 18-credit limit, and consecutive-class rules."
          },
          {
            "title": "Verification and next steps",
            "body": "Implemented rule checks and summary output. Console screenshots and representative input cases will be added to the public project page."
          },
          {
            "title": "What I learned",
            "body": "Practiced translating multiple constraints into clear input validation and decision logic."
          }
        ]
      },
      "ja": {
        "summary": "大学の履修時間割管理プログラム",
        "description": "授業時間、校舎間の移動時間、履修単位数の上限などを考慮して時間割を管理するJavaコンソールアプリです。",
        "highlights": [
          "科目と時間割データの管理",
          "授業時間の重複チェック",
          "校舎間の移動時間を考慮",
          "単位数上限と連続授業の条件を確認"
        ],
        "caseStudy": [
          {
            "title": "目的",
            "body": "授業時間、校舎間の移動時間、履修単位数の制限を考慮するJavaのコンソール時間割管理プログラムを作成しました。"
          },
          {
            "title": "担当した実装",
            "body": "Scannerによる入力、String[][]の科目データ、int[][]の時間割データを使用。時間の重複、移動時間、18単位の上限、連続授業の条件を判定するようにしました。"
          },
          {
            "title": "確認事項と今後の改善",
            "body": "条件判定と一覧出力を実装しました。公開用の詳細ページにはコンソールの実行画面と入力例を追加する予定です。"
          },
          {
            "title": "学んだこと",
            "body": "複数の制約をプログラムに落とし込む過程で、入力チェックと判定の順序を明確にする重要性を学びました。"
          }
        ]
      }
    }
  }
]
