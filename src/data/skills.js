// 기술을 추가하거나 설명을 변경할 때는 이 파일만 수정하세요.
export const categories = [
  {
    "id": "all",
    "label": "All"
  },
  {
    "id": "languages",
    "label": "Languages"
  },
  {
    "id": "frontend",
    "label": "Frontend"
  },
  {
    "id": "backend",
    "label": "Backend"
  },
  {
    "id": "tools",
    "label": "Data & Tools"
  }
]

export const skills = [
  {
    "id": 1,
    "name": "Python",
    "category": "languages",
    "translations": {
      "ko": {
        "description": "Python으로 자료구조와 알고리즘을 실습하고 데이터 분석을 공부하고 있습니다.",
        "usage": "자료구조 및 알고리즘 실습, Pandas 학습"
      },
      "en": {
        "description": "Practiced data structures and algorithms in Python and am studying data analysis.",
        "usage": "Data structures, algorithms, and pandas"
      },
      "ja": {
        "description": "Pythonでデータ構造とアルゴリズムを実習し、データ分析を学んでいます。",
        "usage": "データ構造、アルゴリズム、pandas"
      }
    }
  },
  {
    "id": 2,
    "name": "Java",
    "category": "languages",
    "translations": {
      "ko": {
        "description": "객체지향 프로그래밍을 실습하고 Campus Scheduler를 구현했습니다."
      },
      "en": {
        "description": "Practiced object-oriented programming and built Campus Scheduler."
      },
      "ja": {
        "description": "オブジェクト指向プログラミングを実習し、Campus Schedulerを実装しました。"
      }
    },
    "projectId": "campus-scheduler"
  },
  {
    "id": 3,
    "name": "JavaScript",
    "category": "languages",
    "translations": {
      "ko": {
        "description": "웹 개발에서 사용자 이벤트와 비동기 요청을 처리했습니다."
      },
      "en": {
        "description": "Handled user events and asynchronous requests in web development."
      },
      "ja": {
        "description": "Web開発でユーザーイベントと非同期リクエストを処理しました。"
      }
    },
    "projectId": "portfolio-exe"
  },
  {
    "id": 4,
    "name": "C",
    "category": "languages",
    "translations": {
      "ko": {
        "description": "포인터와 구조체를 사용해 스케줄링과 메모리 관리를 실습했습니다."
      },
      "en": {
        "description": "Used pointers and structs to practice scheduling and memory management."
      },
      "ja": {
        "description": "ポインタと構造体を使ってスケジューリングとメモリ管理を実習しました。"
      }
    },
    "projectId": "minios"
  },
  {
    "id": 5,
    "name": "HTML & CSS",
    "category": "frontend",
    "translations": {
      "ko": {
        "description": "웹페이지의 구조를 잡고 화면 크기에 맞는 레이아웃을 구현했습니다."
      },
      "en": {
        "description": "Structured web pages and built layouts that adapt to screen size."
      },
      "ja": {
        "description": "Webページを構成し、画面サイズに応じたレイアウトを実装しました。"
      }
    },
    "projectId": "portfolio-exe"
  },
  {
    "id": 6,
    "name": "React",
    "category": "frontend",
    "translations": {
      "ko": {
        "description": "컴포넌트, Hooks, 상태 관리와 라우팅을 포트폴리오에 적용했습니다."
      },
      "en": {
        "description": "Used components, Hooks, state management, and routing in my portfolio."
      },
      "ja": {
        "description": "ポートフォリオでコンポーネント、Hooks、状態管理、ルーティングを使いました。"
      }
    },
    "projectId": "portfolio-exe"
  },
  {
    "id": 7,
    "name": "Tailwind CSS",
    "category": "frontend",
    "translations": {
      "ko": {
        "description": "Portfolio.exe의 UI와 반응형 레이아웃을 구현했습니다."
      },
      "en": {
        "description": "Built the Portfolio.exe interface and responsive layouts."
      },
      "ja": {
        "description": "Portfolio.exeのUIとレスポンシブレイアウトを実装しました。"
      }
    },
    "projectId": "portfolio-exe"
  },
  {
    "id": 8,
    "name": "Node.js",
    "category": "backend",
    "translations": {
      "ko": {
        "description": "SNS 웹 서버를 구성하고 REST API를 실습했습니다."
      },
      "en": {
        "description": "Set up a social networking web server and practiced building REST APIs."
      },
      "ja": {
        "description": "SNSのWebサーバーを構成し、REST APIを実習しました。"
      }
    },
    "projectId": "nodebird"
  },
  {
    "id": 9,
    "name": "Express",
    "category": "backend",
    "translations": {
      "ko": {
        "description": "NodeBird의 라우팅, 미들웨어와 API를 구현했습니다."
      },
      "en": {
        "description": "Implemented routing, middleware, and APIs for NodeBird."
      },
      "ja": {
        "description": "NodeBirdのルーティング、ミドルウェア、APIを実装しました。"
      }
    },
    "projectId": "nodebird"
  },
  {
    "id": 10,
    "name": "SQLite",
    "category": "tools",
    "translations": {
      "ko": {
        "description": "NodeBird의 데이터베이스를 SQLite로 전환하고 관계형 데이터를 관리했습니다."
      },
      "en": {
        "description": "Migrated the NodeBird database to SQLite and worked with relational data."
      },
      "ja": {
        "description": "NodeBirdのデータベースをSQLiteに移行し、リレーショナルデータを管理しました。"
      }
    },
    "projectId": "nodebird"
  },
  {
    "id": 11,
    "name": "Pandas",
    "category": "tools",
    "translations": {
      "ko": {
        "description": "데이터 필터링, 그룹화, 병합을 학습하고 있습니다."
      },
      "en": {
        "description": "Learning to filter, group, and merge data."
      },
      "ja": {
        "description": "データの絞り込み、グループ化、結合を学んでいます。"
      }
    }
  },
  {
    "id": 12,
    "name": "Linux",
    "category": "tools",
    "translations": {
      "ko": {
        "description": "Linux 개발 환경을 구성하고 커널 소스 코드를 분석했습니다."
      },
      "en": {
        "description": "Set up a Linux development environment and analyzed kernel source code."
      },
      "ja": {
        "description": "Linuxの開発環境を整え、カーネルのソースコードを分析しました。"
      }
    },
    "projectId": "linux-kernel-analysis"
  },
  {
    "id": 13,
    "name": "Git & GitHub",
    "category": "tools",
    "projectId": "portfolio-exe",
    "translations": {
      "ko": {
        "description": "브랜치와 Pull Request로 코드를 관리하고 GitHub Pages에 배포했습니다."
      },
      "en": {
        "description": "Managed versions with branches and pull requests and deployed to GitHub Pages."
      },
      "ja": {
        "description": "ブランチとプルリクエストでバージョンを管理し、GitHub Pagesに公開しました。"
      }
    }
  },
  {
    "id": 14,
    "name": "SQL",
    "category": "tools",
    "projectId": "nodebird",
    "translations": {
      "ko": {
        "description": "관계형 데이터베이스에서 데이터를 조회하고 관리하는 방법을 실습했습니다."
      },
      "en": {
        "description": "Practiced querying and managing data in a relational database."
      },
      "ja": {
        "description": "リレーショナルデータベースでデータを検索・管理する方法を実習しました。"
      }
    }
  },
  {
    "id": 15,
    "name": "Sequelize",
    "category": "backend",
    "projectId": "nodebird",
    "translations": {
      "ko": {
        "description": "ORM 모델과 테이블 관계를 구성했습니다."
      },
      "en": {
        "description": "Defined ORM models and relationships between tables."
      },
      "ja": {
        "description": "ORMのモデルとテーブル間の関連を定義しました。"
      }
    }
  },
  {
    "id": 16,
    "name": "Jest",
    "category": "tools",
    "projectId": "nodebird",
    "translations": {
      "ko": {
        "description": "SNS와 API의 동작을 확인하기 위해 단위 테스트와 통합 테스트를 작성했습니다."
      },
      "en": {
        "description": "Wrote unit and integration tests for social networking features and APIs."
      },
      "ja": {
        "description": "SNSとAPIの動作を確認するため、単体テストと統合テストを書きました。"
      }
    }
  },
  {
    "id": 17,
    "name": "Socket.IO",
    "category": "backend",
    "projectId": "nodebird",
    "translations": {
      "ko": {
        "description": "채팅 기능을 통합하고 실시간 메시지 이벤트를 처리했습니다."
      },
      "en": {
        "description": "Integrated chat and handled real-time message events."
      },
      "ja": {
        "description": "チャット機能を統合し、リアルタイムのメッセージイベントを処理しました。"
      }
    }
  }
]
