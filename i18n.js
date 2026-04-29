/* AgentDJ Studio — flat i18n dictionaries (ko / en / ja) */
(function (global) {
  var STORAGE_KEY = "agentdj-lang";

  var T = {
    ko: {
      "meta.description":
        "AgentDJ Studio — AI 에이전트로 현대적인 애플리케이션을 기획부터 배포까지. 에이전시 소개 페이지.",
      "meta.title": "AgentDJ Studio — AI 에이전트 기반 애플리케이션 빌드",

      "skip.link": "본문으로 건너뛰기",
      "brand.ariaHome": "AgentDJ Studio 홈",
      "nav.sections": "주요 섹션",
      "nav.toggleOpen": "메뉴 열기",
      "nav.toggleClose": "메뉴 닫기",

      "nav.services": "서비스",
      "nav.context": "컨텍스트",
      "nav.agents": "에이전트",
      "nav.lifecycle": "라이프사이클",
      "nav.integrations": "연동",
      "nav.trust": "신뢰",
      "nav.contact": "문의",

      "controls.lang": "언어",
      "controls.theme": "색 테마 전환",
      "theme.useLight": "라이트 테마로 전환",
      "theme.useDark": "다크 테마로 전환",

      "hero.eyebrow": "AgentDJ Studio · AI-native agency",
      "hero.titleHtml":
        '아이디어를 <span class="accent">에이전트와 함께</span> 제품으로',
      "hero.ledeHtml":
        '구현에만 매몰되지 마세요. <strong>AI 에이전트를 활용한 현대적인 애플리케이션 빌드</strong>를 핵심 가치로, 기획·설계·배포까지 한 파이프라인으로 이끕니다.',

      "hero.mockPlanningLabel": "Planning agent",
      "hero.mockPlanningText": "요구사항 정리 및 스코프 초안 완료",
      "hero.mockBuildLabel": "Build agent",
      "hero.mockBuildText": "컴포넌트·API·테스트 초안 생성",
      "hero.mockShipLabel": "Ship",
      "hero.mockShipText": "CI · 스테이징 검증 후 프로덕션",

      "hero.ctaPrimary": "프로젝트 문의",
      "hero.ctaGhost": "서비스 살펴보기",

      "services.title": "어디서든 맞물리는 협업",
      "services.intro":
        "대면 워크숍부터 비동 원격까지, 채널에 맞춰 에이전트 워크플로우를 붙입니다. 슬랙·이메일·레포 알림까지 연결해 놓치는 컨텍스트를 줄입니다.",
      "services.card1.title": "워크숍 & 킥오프",
      "services.card1.body":
        "온사이트 또는 화상. 문제 정의, 우선순위, 사용자 시나리오를 함께 박습니다.",
      "services.card2.title": "레포 동기 개발",
      "services.card2.body":
        "기존 Git 워크스페이스에 맞춰 브랜치 전략·리뷰 흐름을 유지하며 에이전트 작업물을 접목합니다.",
      "services.card3.title": "Slack & 도구 허브",
      "services.card3.body":
        "슬랙 스레드, 이슈 트래커, 문서 링크를 한 맥락으로 묶어 에이전트에게 전달합니다.",
      "services.card4.title": "대시보드 & 데모 게이트",
      "services.card4.body":
        "스테이징 URL과 체크리스트로 기능 단위 검수. 이해관계자에게 투명한 진행 상태를 제공합니다.",

      "collab.title": "비동·클라우드 협업",
      "collab.body":
        "브라우저나 모바일에서도 상태를 따라갈 수 있게 진행판을 제공합니다. 타임존이 달라도 에이전트가 이어 받은 요약과 다음 할 일을 남겨 재현 가능한 속도를 냅니다.",
      "collab.pill1": "원격 상태 공유",
      "collab.pill2": "비동 브리핑",
      "collab.pill3": "데모 링크",
      "collab.pill4": "접근 제어 안내",

      "deep.title": "비즈니스 맥락부터 읽습니다",
      "deep.bodyHtml":
        '레거시 코드와 도메인 용어만이 아니라, 제품 문서와 디자인 토큰, 과거 결정의 이유까지 합쳐 <strong>에이전트가 참조할 지식 레이어</strong>를 만듭니다. 크고 작은 레포 규모에 맞춰 검색 우선 순위와 요약 규칙을 맞춤화합니다.',
      "deep.quote":
        "“결제 실패 플로우는 어디서 처리하나요?” 같은 질문에 답하기 위해 — 우리는 매핑 가능한 근거 스니펫을 먼저 쌓습니다.",

      "agents.title": "병렬 역할 에이전트",
      "agents.intro":
        "하나의 브레인처럼 쓰이지 않고, 탐색·구현·리뷰로 나뉘어 같은 스프린트 안에서 교차 검증합니다.",
      "agents.d1.title": "Discovery agent",
      "agents.d1.body": "코드·이슈·문서 교차 검색, 리스크와 오픈 퀘스천 목록화.",
      "agents.d2.title": "Build agent",
      "agents.d2.body": "컴포넌트 초안·API 스텁·테스트 픽스처를 동시 생성.",
      "agents.d3.title": "Review agent",
      "agents.d3.body": "패턴 준수, 보안 패턴 플래그, 회귀 시나리오 제안.",

      "rules.title": "팀의 규칙을 에이전트에게",
      "rules.bodyHtml":
        '레이어링, 네이밍, 테스트 커버리지, 브랜드 톤까지 <strong>팀 룰</strong>을 프롬프트와 스키마로 고정합니다. 바뀔 때마다 버전을 올려 재현 가능한 결과를 유지합니다.',
      "rules.li1": "컨벤션 문서 & ADR 요약 반영",
      "rules.li2": "디자인 토큰·스토리 규격 정렬",
      "rules.li3": "금지 패턴 블록리스트",

      "life.title": "기획부터 수정까지 한 사이클",
      "life.intro":
        "에이전트는 질문을 던져 범위를 좁히고, UI 카피·레이아웃 초안을 만든 뒤, 재현 빌드를 걸어 실제 로그와 함께 수정합니다.",
      "life.plan.body":
        "가설·유저 플로·수용 기준(AC)을 카드 형태로 합의. 모호하면 먼저 선택지를 줍니다.",
      "life.design.body":
        "접근 가능한 초안 레이아웃, 카피, 컴포넌트 상태. 브랜드 가이드가 있으면 스타일 변수에 연결합니다.",
      "life.debug.body":
        "재현 로그와 스택을 함께 보고 수정·회귀 테스트 제안까지 연결합니다.",

      "cap.title": "빌드·컨텍스트·히스토리",
      "cap.intro":
        "현대적인 앱 빌드를 위해 에이전트가 CLI와 파이프라인을 통해 빌드를 돌리고, 참조해야 할 블록을 정확히 집으며, 깃 타임라인으로 언제든 롤백 지점을 남깁니다.",
      "cap.c1.title": "파이프라인 & 빌드",
      "cap.c1.body": "스테이징 → 프로덕션 단계별 게이트, 스모크 테스트.",
      "cap.c2.title": "Add context (@)",
      "cap.c2.body": "파일·스레드·이미지·스펙 단위로 맥락을 주입.",
      "cap.c3.title": "버전 · 체크포인트",
      "cap.c3.body": "머지·릴리스 단위별 스냅샷, 필요 시 즉시 복귀 경로 제공.",

      "eco.title": "도구·스킬·연동 레이어",
      "eco.intro":
        "커스텀 스킬로 팀별 작업 순서와 체크리스트를 패키지화하고, MCP·공개 API와 연결해 레거시까지 한 흐름으로 가져올 수 있습니다. 플러그인처럼 확장 가능하되, 과용 없이 필요한 접점만 선택합니다.",
      "eco.li1":
        "<strong>Skills</strong> · 온보딩·코드 리뷰 등 템플릿화된 프롬프트 패키지",
      "eco.li2":
        "<strong>Plugins</strong> · 내부 도구 허브·알림과의 얇게 결합 어댑터",
      "eco.li3":
        "<strong>MCP · API</strong> · Figma 이슈, CRM, 헬프데스크 데이터 질의 직결",

      "trust.title": "함께한 파트너 목소리",
      "trust.noteHtml":
        '아래 인용은 <strong>UI 데모용 예시 카피</strong>입니다. 실명·실제 사례로 교체하여 사용하세요.',
      "trust.t1.quote":
        "“에이전트가 단순 자동 완성이 아니라, 릴리스 리듬 자체가 짧아졌습니다.”",
      "trust.t1.meta": "— 허상사 · 데모, 제품 본부",
      "trust.t2.quote":
        "“외부 회의 줄이고도 스테이킹 결과물이 명확해졌습니다. 온보딩이 빨라요.”",
      "trust.t2.meta": "— 가상 레퍼런스 · 스타트업 CTO (데모)",

      "hi.title": "최근 하이라이트",
      "hi.intro": "실제 링크로 교체하거나 블로그 게시글로 확장하면 됩니다.",
      "hi.h1.title": "금융 콘솔 프로토타입",
      "hi.h1.body": "에이전트 주도 UI 킷 + 규제 친화적 카피 스캐폴딩.",
      "hi.h1.meta": "예정 로드맵과 연결 가능",
      "hi.h2.title": "B2B 온보딩 위자드",
      "hi.h2.body": "멀티스텝 플로·에러 복구·분석 이벤트 이름합의까지 일괄.",
      "hi.h2.meta": "스테이징 데모 URL 자리 표시자",
      "hi.h3.title": "내부 디자인 시스템 동기화",
      "hi.h3.body": "코드 검색 회수율 높인 맞춤 임베딩 레이아웃 초안.",
      "hi.h3.meta": "보안 리뷰 후 공개 검토 가능",

      "cta.title": "AgentDJ Studio와 프로젝트를 시작할 준비가 되셨나요?",
      "cta.lede":
        "AI 에이전트를 활용한 현대적인 애플리케이션 빌드를 함께 정의합니다. 메일로 간단히 일정 조율이 가능합니다.",
      "cta.backTop": "처음부터 다시 보기",
      "cta.formTitle": "문의 남기기",
      "cta.formName": "이름",
      "cta.formEmail": "회신 이메일",
      "cta.formMessage": "문의 내용",
      "cta.formSubmit": "전송하기",
      "cta.formPrivacy":
        "제출 시 FormSubmit을 통해 naebon@naver.com으로 전달됩니다. 최초 1회 이메일 인증이 필요할 수 있습니다.",
      "cta.formThanksUrlParam":
        "?thanks=1이 URL에 포함되면 전송이 완료된 것입니다. 메일함(스팸함 포함)을 확인해 주세요.",
      "cta.formHintActivate":
        "FormSubmit 활성화: 첫 전송 후 naebon@naver.com으로 받은 확인 메일로 인증해야 이후 알림이 정상적으로 전달됩니다.",

      "footer.tagline": "Seoul · Remote · 클라우드 협업",
      "footer.nav": "푸터 링크",
      "footer.meta":
        "© AgentDJ Studio. 데모 랜딩 — 바이브코딩 교육용 템플릿으로 활용 가능.",

      "form.subject": "[AgentDJ Studio] 웹 문의",
    },

    en: {
      "meta.description":
        "AgentDJ Studio — Modern application builds from plan to deployment with AI agents. Agency landing page.",
      "meta.title": "AgentDJ Studio — AI agent–powered application builds",

      "skip.link": "Skip to main content",
      "brand.ariaHome": "AgentDJ Studio home",
      "nav.sections": "Main sections",
      "nav.toggleOpen": "Open menu",
      "nav.toggleClose": "Close menu",

      "nav.services": "Services",
      "nav.context": "Context",
      "nav.agents": "Agents",
      "nav.lifecycle": "Lifecycle",
      "nav.integrations": "Integrations",
      "nav.trust": "Trust",
      "nav.contact": "Contact",

      "controls.lang": "Language",
      "controls.theme": "Color theme",
      "theme.useLight": "Switch to light theme",
      "theme.useDark": "Switch to dark theme",

      "hero.eyebrow": "AgentDJ Studio · AI-native agency",
      "hero.titleHtml":
        'Turn ideas into product <span class="accent">with agents</span>',
      "hero.ledeHtml":
        "Don’t stall in implementation-only work. Our core value is <strong>modern application builds powered by AI agents</strong>, spanning planning, design, and deployment in one pipeline.",

      "hero.mockPlanningLabel": "Planning agent",
      "hero.mockPlanningText": "Scope draft and requirement alignment",
      "hero.mockBuildLabel": "Build agent",
      "hero.mockBuildText": "Components, API stubs, and test fixtures",
      "hero.mockShipLabel": "Ship",
      "hero.mockShipText": "CI, staging gates, production",

      "hero.ctaPrimary": "Project inquiry",
      "hero.ctaGhost": "Explore services",

      "services.title": "Collaboration that fits everywhere",
      "services.intro":
        "From in-person workshops to async remote workflows, we wire agent pipelines to your channels—Slack, email, repo hooks—reducing dropped context.",
      "services.card1.title": "Workshop & kickoff",
      "services.card1.body":
        "On-site or video. Align on problems, prioritization, and scenario maps.",
      "services.card2.title": "Repo-native development",
      "services.card2.body":
        "Keep branch and review rhythms while layering agent-delivered drafts into your workspace.",
      "services.card3.title": "Slack & tool hubs",
      "services.card3.body":
        "Bundle threads, issue trackers, and documents into threads agents can ingest.",
      "services.card4.title": "Dashboards & demo gates",
      "services.card4.body":
        "Feature-level review with staging URLs and stakeholder-visible progress.",

      "collab.title": "Async · cloud-first collaboration",
      "collab.body":
        "Track status from browsers or phones. Across timezones, agents leave summaries and next steps for reproducible speed.",
      "collab.pill1": "Remote shared status",
      "collab.pill2": "Async briefings",
      "collab.pill3": "Demo links",
      "collab.pill4": "Access hygiene guidance",

      "deep.title": "Reads business context first",
      "deep.bodyHtml":
        'Beyond legacy code or domain slang, product docs, design tokens, and rationales converge into <strong>knowledge surfaces agents retrieve</strong>, tuned per repository scale.',
      "deep.quote":
        "To answer “Where do we handle payment failures?” we wire traceable snippets first.",

      "agents.title": "Parallel-role agents",
      "agents.intro":
        "Not a single autopilot brain—discovery, implementation, and review cross-check inside the sprint.",
      "agents.d1.title": "Discovery agent",
      "agents.d1.body": "Cross-scan code·issues·docs; enumerate risks and open questions.",
      "agents.d2.title": "Build agent",
      "agents.d2.body": "Draft UI, stubs, fixtures in parallel bursts.",
      "agents.d3.title": "Review agent",
      "agents.d3.body": "Pattern conformance, security heuristics, regression paths.",

      "rules.title": "Your guardrails feed the agents",
      "rules.bodyHtml":
        '<strong>Team rules</strong> for layering, naming, coverage, tone—frozen in prompts/schemas. Version bumps keep outcomes reproducible when policies change.',
      "rules.li1": "Convention docs & ADR digests mirrored",
      "rules.li2": "Design tokens & Storybook knobs aligned",
      "rules.li3": "Blocklists for discouraged patterns",

      "life.title": "One lifecycle from planning to fixes",
      "life.intro":
        "Agents ask clarifying prompts, scaffold UI drafts, then instrument builds against real logs.",
      "life.plan.body":
        "Hypothesis, UX flows, acceptance criteria in cards; offer options when scope is fuzzy.",
      "life.design.body":
        "Accessible layout/copy/component states; brand guides map to style variables.",
      "life.debug.body":
        "Pair repro logs with fixes and suggested regression tests.",

      "cap.title": "Build · context · history",
      "cap.intro":
        "Agents invoke CLI/pipelines for builds, pinpoint needed context slices, checkpoint merges/releases for reversible paths.",
      "cap.c1.title": "Pipeline & build",
      "cap.c1.body": "Staging → production gates, smoke probes.",
      "cap.c2.title": "Add context (@)",
      "cap.c2.body": "@ files, threads, images, specs for precise grounding.",
      "cap.c3.title": "Versions & checkpoints",
      "cap.c3.body": "Snapshot every merge/release; instant rollback playbook.",

      "eco.title": "Tools · skills · integration layer",
      "eco.intro":
        "Package team workflows as skills and wire MCP/Open APIs—even legacy backends—without overfitting glue code.",
      "eco.li1":
        "<strong>Skills</strong> · templated prompt packs for onboarding/review",
      "eco.li2":
        "<strong>Plugins</strong> · thin adapters across internal hubs and alerts",
      "eco.li3":
        "<strong>MCP · API</strong> · direct queries to CRM/Figma/issue queues",

      "trust.title": "Voices from partner teams",
      "trust.noteHtml":
        '<strong>Demo placeholders</strong>—swap with real citations when ready.',
      "trust.t1.quote":
        "“Agents didn’t behave like autocomplete; our release tempo meaningfully tightened.”",
      "trust.t1.meta": "— Hypothetical PM, demo",
      "trust.t2.quote":
        "“Fewer ceremonial meetings yet clearer checkpoints. Faster onboarding overall.”",
      "trust.t2.meta": "— Placeholder CTO, demo",

      "hi.title": "Recent highlights",
      "hi.intro": "Replace links with case studies when available.",
      "hi.h1.title": "Finance console prototype",
      "hi.h1.body": "Agent-led UI kits + compliant copy scaffolding.",
      "hi.h1.meta": "Roadmap linkage optional",
      "hi.h2.title": "B2B onboarding wizard",
      "hi.h2.body":
        "Multi-step flow, resilient errors, naming alignment for analytics events.",
      "hi.h2.meta": "Staging demo URL placeholder",
      "hi.h3.title": "Design system sync ops",
      "hi.h3.body": "Custom embedding presets that raise retrieval fidelity.",
      "hi.h3.meta": "Awaiting security clearance for public recap",

      "cta.title": "Ready to kick off with AgentDJ Studio?",
      "cta.lede":
        "We’ll shape modern application builds with AI agents—including lightweight scheduling via email.",
      "cta.backTop": "Back to top",
      "cta.formTitle": "Contact form",
      "cta.formName": "Your name",
      "cta.formEmail": "Reply email",
      "cta.formMessage": "Message",
      "cta.formSubmit": "Send message",
      "cta.formPrivacy":
        "Submission is delivered via FormSubmit to naebon@naver.com. Verify the mailbox once via their first-time confirmation email.",
      "cta.formThanksUrlParam":
        "If ?thanks=1 appears in the address bar, submission succeeded—check inbox and spam folders.",
      "cta.formHintActivate":
        "FormSubmit onboarding: activate the endpoint once via the verification email sent to naebon@naver.com after your first submission.",

      "footer.tagline": "Seoul · Remote · cloud collaboration",
      "footer.nav": "Footer navigation",
      "footer.meta":
        "© AgentDJ Studio. Demo landing—usable as a beginner vibe-coding exercise.",

      "form.subject": "[AgentDJ Studio] Website inquiry",
    },

    ja: {
      "meta.description":
        "AgentDJ Studio — AIエージェントで企画からリリースまでモダンなアプリ開発。エージェンシーランディング。",
      "meta.title": "AgentDJ Studio — AIエージェントによるモダンなアプリケーション構築",

      "skip.link": "本文へスキップ",
      "brand.ariaHome": "AgentDJ Studio ホーム",
      "nav.sections": "主要セクション",
      "nav.toggleOpen": "メニューを開く",
      "nav.toggleClose": "メニューを閉じる",

      "nav.services": "サービス",
      "nav.context": "コンテキスト",
      "nav.agents": "エージェント",
      "nav.lifecycle": "ライフサイクル",
      "nav.integrations": "連携",
      "nav.trust": "信頼",
      "nav.contact": "お問い合わせ",

      "controls.lang": "言語",
      "controls.theme": "カラーテーマの切替",
      "theme.useLight": "ライトテーマに切り替え",
      "theme.useDark": "ダークテーマに切り替え",

      "hero.eyebrow": "AgentDJ Studio · AI-native agency",
      "hero.titleHtml":
        'アイデアを<span class="accent">エージェントとともに</span>プロダクトへ',
      "hero.ledeHtml":
        "実装だけに埋没しないでください。<strong>AIエージェントを活用したモダンなアプリケーション構築</strong>を核に、企画・設計・デリバリーまで一つのパイプラインで導きます。",

      "hero.mockPlanningLabel": "Planning agent",
      "hero.mockPlanningText": "要件整理とスコープ初稿の完了",
      "hero.mockBuildLabel": "Build agent",
      "hero.mockBuildText": "コンポーネント・API・テストの初稿生成",
      "hero.mockShipLabel": "Ship",
      "hero.mockShipText": "CI・ステージング検証のあと本番へ",

      "hero.ctaPrimary": "プロジェクトお問い合わせ",
      "hero.ctaGhost": "サービスを見る",

      "services.title": "どこでも連携するワークフロー",
      "services.intro":
        "対面ワークショップから非同期リモートまでチャネルに沿ってエージェントを載せます。Slackやメール、リポ通知までつないでコンテキスト落ちを減らします。",
      "services.card1.title": "ワークショップ＆キックオフ",
      "services.card1.body":
        "オンサイトまたはオンライン。課題定義・優先度・ユーザー導線を揃えます。",
      "services.card2.title": "レポ連動開発",
      "services.card2.body":
        "既存のGitワークフローに沿ってレビューリズムを保ちつつエージェント成果を取り込みます。",
      "services.card3.title": "Slack & ツールハブ",
      "services.card3.body":
        "スレッド・課題トラッカー・資料リンクを一つの連なりにしてエージェントへ渡します。",
      "services.card4.title": "ダッシュボード＆デモゲート",
      "services.card4.body":
        "ステージングURLとチェックリストで機能単位の検収。ステークホルダーへ透明な進行を。",

      "collab.title": "非同期・クラウド連携",
      "collab.body":
        "ブラウザやモバイルからも進行を追えます。タイムゾーンが違ってもエージェントが要約と次アクションを残し再現性のある速度を。",
      "collab.pill1": "リモート状況共有",
      "collab.pill2": "非同期ブリーフィング",
      "collab.pill3": "デモリンク",
      "collab.pill4": "アクセス設計の案内",

      "deep.title": "ビジネス文脈から読み解く",
      "deep.bodyHtml":
        'レガシーコードや用語だけでなく、プロダクト文書・デザイントークン・意思決定の理由まで束ねて<strong>エージェントが参照する知識レイヤー</strong>をつくります。リポ規模に合わせて検索優先度と要約ルールを調整します。',
      "deep.quote":
        "「決済失敗フローはどこで処理？」のような問いに答えるため、まず根拠スニペットを積み上げます。",

      "agents.title": "並列役割のエージェント",
      "agents.intro":
        "単一の脳のように扱わず、探索・実装・レビューに分け同じスプリント内で交差検証します。",
      "agents.d1.title": "Discovery agent",
      "agents.d1.body": "コード・課題・ドキュメント横断でリスクとオープンクエスチョンを列挙。",
      "agents.d2.title": "Build agent",
      "agents.d2.body": "コンポーネント草案・APIスタブ・テストフィクスチャを同時生成。",
      "agents.d3.title": "Review agent",
      "agents.d3.body": "パターン遵守・セキュリティ示唆・回帰シナリオの提案。",

      "rules.title": "チームのルールをエージェントへ",
      "rules.bodyHtml":
        'レイヤリング・命名・テストカバレッジ・トーンまで<strong>チームルール</strong>をプロンプトとスキーマに固定。変更のたびにバージョンを上げ再現性を保ちます。',
      "rules.li1": "規約ドキュメントとADR要約の反映",
      "rules.li2": "デザイントークンとストーリー仕様の整合",
      "rules.li3": "禁止パターンのブロックリスト",

      "life.title": "企画から修正まで一サイクル",
      "life.intro":
        "エージェントは問いを投げて範囲を絞め、UIコピーとレイアウト草案を作り、再現ビルドでログとともに修正します。",
      "life.plan.body":
        "仮説・ユーザーフロー・受入基準をカードで合意。曖昧なら先に選択肢を提示。",
      "life.design.body":
        "アクセシブルなレイアウト草案とコピーと状態。ブランドガイドはスタイル変数へ。",
      "life.debug.body":
        "再現ログとスタックを併走し修正と回帰テスト案まで接続。",

      "cap.title": "ビルド・コンテキスト・履歴",
      "cap.intro":
        "モダンなアプリ構築のためにCLIとパイプラインでビルドを回し、必要な文脈を正確に取り、マージとリリース単位でロールバック地点を残します。",
      "cap.c1.title": "パイプライン＆ビルド",
      "cap.c1.body": "ステージング→本番のゲート、スモークテスト。",
      "cap.c2.title": "Add context (@)",
      "cap.c2.body": "ファイル・スレッド・画像・仕様単位で文脈を注入。",
      "cap.c3.title": "バージョン・チェックポイント",
      "cap.c3.body": "マージ・リリースごとのスナップショット、即時復帰の道筋。",

      "eco.title": "ツール・スキル・連携レイヤー",
      "eco.intro":
        "カスタムスキルでチームの手順とチェックリストをパッケージ化し、MCPや公開APIでレガシーまで一連の流れに。過剰な接着剤は使いません。",
      "eco.li1":
        "<strong>Skills</strong> · オンボーディングやレビュー向けテンプレプロンプト",
      "eco.li2":
        "<strong>Plugins</strong> · 社内ハブや通知への薄いアダプター",
      "eco.li3":
        "<strong>MCP · API</strong> · Figma課題やCRM、ヘルプデスクへの直接問い合わせ",

      "trust.title": "パートナーの声",
      "trust.noteHtml":
        '以下の引用は<strong>UIデモ用の例文</strong>です。実名・実例に差し替えてください。',
      "trust.t1.quote":
        "「オートコンプリートではなく、リリースのテンポそのものが短くなった。」",
      "trust.t1.meta": "— 架空のPM · デモ",
      "trust.t2.quote":
        "「会議は減ったのに成果物の境界が明確。オンボーディングも速い。」",
      "trust.t2.meta": "— プレースホルダーCTO · デモ",

      "hi.title": "最近のハイライト",
      "hi.intro": "実リンクやブログ記事に差し替え可能です。",
      "hi.h1.title": "金融コンソールのプロトタイプ",
      "hi.h1.body": "エージェント主導のUIキット＋コンプラ寄りのコピー足場。",
      "hi.h1.meta": "ロードマップ連携は任意",
      "hi.h2.title": "B2Bオンボーディングウィザード",
      "hi.h2.body": "マルチステップ・エラー回復・分析イベント名の合意まで一括。",
      "hi.h2.meta": "ステージングデモURLのプレースホルダー",
      "hi.h3.title": "社内デザインシステム同期",
      "hi.h3.body": "検索再現率を高めるカスタム埋め込みレイアウト草案。",
      "hi.h3.meta": "セキュリティレビュー後に公開可能",

      "cta.title": "AgentDJ Studioでプロジェクトを始めますか？",
      "cta.lede":
        "AIエージェントを活かしたモダンなアプリ構築を一緒に定義します。メールで簡単に日程調整が可能です。",
      "cta.backTop": "ページ上部へ戻る",
      "cta.formTitle": "お問い合わせフォーム",
      "cta.formName": "お名前",
      "cta.formEmail": "返信先メール",
      "cta.formMessage": "内容",
      "cta.formSubmit": "送信する",
      "cta.formPrivacy":
        "送信はFormSubmit経由で naebon@naver.com へ届きます。初回のみメール認証が必要な場合があります。",
      "cta.formThanksUrlParam":
        "URLに ?thanks=1 が付いていれば送信完了です。受信トレイと迷惑メールもご確認ください。",
      "cta.formHintActivate":
        "FormSubmit は初回に naebon@naver.com 宛の確認メールでフォームを有効化してください。",

      "footer.tagline": "Seoul · Remote · クラウド連携",
      "footer.nav": "フッターリンク",
      "footer.meta":
        "© AgentDJ Studio. デモランディング — 初心者向けバイブコーディング教材として利用可。",

      "form.subject": "[AgentDJ Studio] ウェブお問い合わせ",
    },
  };

  function getText(lang, key) {
    var pack = T[lang] || T.ko;
    return pack[key] != null ? pack[key] : (T.ko[key] != null ? T.ko[key] : "");
  }

  function applyLanguage(lang) {
    if (!T[lang]) lang = "ko";
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", getText(lang, "meta.description"));
    var titleEl = document.querySelector("title");
    if (titleEl) titleEl.textContent = getText(lang, "meta.title");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      var val = getText(lang, key);
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
      else el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute("placeholder", getText(lang, key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (!key) return;
      el.setAttribute("aria-label", getText(lang, key));
    });

    var subj = document.querySelector('input[name="_subject"]');
    if (subj) subj.value = getText(lang, "form.subject");

    document.dispatchEvent(
      new CustomEvent("agentdj:lang", { detail: { lang: lang } }),
    );
  }

  function getLang() {
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (s === "ko" || s === "en" || s === "ja") return s;
    } catch (e) {}
    return null;
  }

  global.AgentDJI18n = {
    T: T,
    applyLanguage: applyLanguage,
    getText: getText,
    getLang: getLang,
    STORAGE_KEY: STORAGE_KEY,
  };
})(window);
