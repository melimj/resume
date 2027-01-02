// 사이트의 모든 문구가 여기 있습니다. 고친 뒤 `node build.mjs`를 실행하세요.
// [[...]] 는 아직 확인이 필요한 내용입니다. 하나라도 남아 있으면 공개용 빌드가 멈춥니다.

export const facts = {
  github: "https://github.com/melimj/portfolio-docs", // 설계서·테스트 항목 저장소
  fujitsuStart: "2025-03", // 입사 연월. 예: "2025-01"
  email: "", // 공개할 이메일. 공개하지 않으려면 "" (빈 문자열)
  // 언어별 노션 게시 주소. null이면 시안에만 자리가 보이고 공개용에서는 숨깁니다. ""이면 항상 숨깁니다.
  notion: {
    en: "https://incongruous-cook-954.notion.site/English-446c7d6c273a81be9e01c62d1edc564d",
    ja: "https://incongruous-cook-954.notion.site/446c7d6c273a8146997df8e1ee9880c8",
    ko: "https://incongruous-cook-954.notion.site/446c7d6c273a816eba60da199f254469",
  },
};

export const pages = {
  ja: {
    label: "日本語",
    title: "コ ミンジュ｜職務経歴",
    description: "決済システムの開発・保守とクラウド移行に携わるエンジニア、コ ミンジュの職務経歴です。",
    menu: "メニュー",
    skip: "本文へ移動",
    nav: { about: "概要", work: "職務経歴", results: "取り組み", skills: "スキル", personal: "個人プロジェクト", education: "学歴・資格", notes: "ポートフォリオ", contact: "連絡先" },
    name: "コ ミンジュ",
    lead: "決済システムの開発・保守を長く担当し、最近はクラウド移行に携わったエンジニアです。",
    chart: {
      caption: "2014年からの歩み",
      grad: "大学院",
      pay: "通信会社の決済システム",
      auth: "同 ログイン・認証",
      card: "クレジットカードシステム",
      cutover: "2026年6月 クラウド移行完了",
    },
    about: [
      "通信会社で、利用者が5,000万人を超える決済システムの開発と保守を担当しました。そのうち5年間はサブリーダーを務め、新入社員の教育も3年間担当しました。お客様と直接調整しながら、作業時間を減らす提案もしてきました。",
      "富士通に転職した2025年3月から2026年6月までは、エンドユーザーが1,600万人のクレジットカードシステムのクラウド移行プロジェクトに所属しました。移行時には障害が40件ほどありましたが、2か月で25件を解決しました。移行を無事に終えると同時に保守チームのリーダーを務め、2026年12月からは再び開発チームで働いています。",
    ],
    jobs: [
      {
        period: "2025年3月 – 現在",
        company: "富士通株式会社",
        project: "クレジットカードシステムのクラウド移行・保守・開発",
        items: [
          "2026年12月 –　開発チームに参画",
          "2026年6月の移行後 – 11月　保守チームのリーダー",
          "2025年3月 – 2026年6月　クラウド基盤（AWS）への移行プロジェクトで移行設計とテストを担当し、移行を完了",
          "移行時の障害約40件のうち、25件を2か月で解決",
        ],
        meta: [["規模", "エンドユーザー1,600万人\nジョブネット7,000本、ジョブ14,000本"], ["環境", "AWS、Java、Oracle、Hinemos（移行後のジョブ管理）"]],
      },
      {
        period: "2017年4月 – 2024年12月",
        company: "パクテラ・テクノロジー・ジャパン株式会社",
        project: "大手通信会社の決済システム開発・保守",
        items: [
          "サブリーダーを5年間務め、工数とタスクの管理、お客様との定例会議の司会と報告を担当",
          "新入社員の教育を3年間担当",
          "決済、加盟店、ポイント、QR決済のサブシステムを担当（2017年 – 2022年）",
          "ログイン、ユーザ認証のサブシステムを担当（2021年から）",
          "DB更新やジョブネット修正などの小規模開発を年間約100件、お客様対応から実施まで担当",
          "ログ調査や仕様確認などの問い合わせに年間約150件対応",
          "障害対応、トラフィック急増時の監視と分析、内部統制への対応",
          "中国オフショア、福岡ニアショア、お客様の内製化の立ち上げで主担当",
        ],
        meta: [["体制", "全体150名、自チーム約10名"], ["環境", "Linux、Windows、Java、Oracle 19c、千手、Redmine、JIRA、Confluence"]],
      },
    ],
    results: [
      ["3人日の作業を0.5人日に", "100万件弱のエラーデータを抽出してほしいという依頼でした。何に使うデータなのかをお客様と先に話し、進め方を変えました。おかげで作業時間が減り、エラーの原因も見つかりました。"],
      ["入社4か月目からお客様対応", "日本語力を評価され、お客様対応を任されました。パートナー会社の外国籍の新入社員が、これほど早く任されたのは初めてでした。入社半年目からは、お客様との定例会議と社内の定例会議で司会を務めました。"],
      ["リーダーが5年ぶりの夏季休暇を取得", "チームのノウハウを検索できる共有ページにまとめ、定期的に行う作業の手順書を毎月1本ずつ書きました。担当者が不在でも業務を進められるように改善しました。半年間の業務改善の結果、チームリーダーが5年ぶりに夏季休暇を取れました。"],
    ],
    skillHead: ["技術", "使用期間", "できること"],
    skillNote: "Hinemos以外は2024年10月時点の内容です。",
    skills: [
      ["Linux", "7年", "即戦力として運用・調査ができる"],
      ["Bash", "6年", "複雑なスクリプトを開発できる"],
      ["千手（運用管理ツール）", "7年", "ジョブネットを開発・修正できる"],
      ["Hinemos（運用管理ツール）", "2026年から", "ジョブネットの管理に使用"],
      ["Oracle Database 19c", "7年", "基本的な操作ができる"],
      ["Java", "3年", "基礎知識がある"],
      ["Python", "1年", "簡単なツールを開発できる"],
      ["Windows", "10年", "導入と設定ができる"],
    ],
    personal: {
      intro: "Claude Codeを使って開発・運用している個人プロジェクトです。公開しているものも、試作中のものもあります。",
      toolLabel: "使用ツール：",
      list: [
        {
          period: "2026年12月 – 現在",
          title: "おばけえほん：子どもの絵が動くお話アプリ",
          desc: "子どもがiPadで描いたおばけが動き、選んだ答えでお話が変わる絵本アプリです。韓国語と日本語で公開しています。",
          items: [
            "お話100編、選択2回、結末3種類。絵と記録は端末の中だけに保存",
            "ルールと画面のコードを分け、自動テスト281件に合格",
          ],
          tools: "HTML、CSS、JavaScript（フレームワークなし）、IndexedDB、GitHub Pages",
        },
        {
          period: "2026年12月 – 現在",
          title: "七人の小人：クレイ運動リールの自動制作",
          desc: "すきま時間にできる運動を、クレイの小人が紹介する縦型動画です。台本からInstagram・YouTubeの予約までを自動化しました。",
          items: [
            "作業を5つのセッションに分け、状態ファイルで引き継ぐ構成。途中で止まっても、その工程から再開",
            "予約の重複防止と、検品に通らない動画は投稿しないルールを設定",
          ],
          tools: "Claude Code、Google Flow、Node.js、PowerShell、Buffer",
        },
        {
          period: "2026年12月 – 現在",
          title: "東京ワーママ漫画：Instagram漫画の自動制作",
          desc: "東京で働く母うさぎの一日を描くInstagram漫画です。台本、画像、検品、投稿予約、結果の記録を5工程でつないでいます。",
          items: [
            "絵の中の文字、キャラクター、個人情報を投稿前に検品",
            "2回不合格になった回は保留にして通知",
          ],
          tools: "Claude Code、Google Flow、Canva、Buffer、Notion",
        },
        {
          period: "2026年12月 – 現在",
          title: "ohmymoney：経済カードニュースの自動制作",
          desc: "経済ニュースが手取りにどう影響するかを伝える、日本語のInstagramカードニュースです。",
          items: [
            "数字は官公庁や日本銀行などの一次資料で確認し、出典を記載",
            "作る側（Claude）と検品する側（GPT）を分け、検品後に内容が変わったものは予約しない仕組み",
          ],
          tools: "Claude Code、Codex CLI、Node.js、Buffer",
        },
        {
          period: "2026年12月 – 現在",
          title: "AI自動化の運用改善",
          desc: "複数の自動制作プロジェクトで、AIツールの無料枠を分け合うための運用ルールを整えました。",
          items: [
            "ツールの優先順位、切り替えの条件、止める条件を明文化",
            "生成前に残りの枠を確認し、生成後に使用量を記録する共用の台帳を作成",
            "制作を夜の時間帯に集約し、投稿回数を無料枠に合わせて見直し",
          ],
          tools: "Claude Code、Python",
        },
        {
          period: "2027年1月 – 現在",
          title: "ソンイのおやすみ童話：創作童話の動画制作",
          desc: "寝る前に見る創作童話の動画です。絵、朗読、字幕を、自作のプログラムで横型と縦型の動画にまとめます。",
          items: [
            "1話目をYouTubeで公開",
            "2話目からの自動制作は準備済みで、実行はこれから。自動テスト23件に合格",
          ],
          tools: "Python、ffmpeg、Google Flow、Fish Audio",
        },
        {
          period: "2027年1月 – 現在",
          title: "通勤コーデリール：コーデ動画の制作",
          desc: "30〜40代の働く女性向けに、イラストのコーデリールを作るプロジェクトです。",
          items: [
            "調査・企画・絵・検品・予約の5工程に分け、小物の数や価格表示などのルールはプログラムで確認",
            "試作リール3本を制作、投稿はこれから。自動テスト67件に合格",
          ],
          tools: "Python、HyperFrames（HTMLから動画を作るツール）",
        },
      ],
    },
    education: [
      ["2008年3月 – 2013年7月", "ソウル女子大学 日語日文学科", "卒業"],
      ["2012年", "日本語能力試験 N1", "合格"],
      ["2014年4月 – 2017年3月", "一橋大学大学院 言語社会研究科", "修士課程 修了"],
      ["2026年1月", "AWS認定 クラウドプラクティショナー（CLF）", "合格"],
      ["2026年12月", "AWS認定 ソリューションアーキテクト – アソシエイト（SAA）", "合格"],
    ],
    notes: { text: "これまでのプロジェクトと、普段の仕事の進め方をNotionに書いています。\nまた、Claude Codeを使って個人で進めているプロジェクトも載せています。", link: "Notionで見る", github: "設計書とテスト項目をGitHubで見る" },
    contact: "お仕事のご相談は、メールでご連絡ください。",
  },

  en: {
    label: "English",
    title: "Koh Minju | Work history",
    description: "Work history of Koh Minju, an engineer working on payment systems and cloud migration.",
    menu: "Menu",
    skip: "Skip to content",
    nav: { about: "Summary", work: "Experience", results: "Results", skills: "Skills", personal: "Personal projects", education: "Education", notes: "Portfolio", contact: "Contact" },
    name: "Koh Minju",
    lead: "I’m an engineer. I’ve spent most of my career building and maintaining payment systems, and more recently worked on a cloud migration.",
    chart: {
      caption: "Career since 2014",
      grad: "Graduate school",
      pay: "Telecom payment system",
      auth: "Telecom login and authentication",
      card: "Credit card system",
      cutover: "June 2026: cloud migration completed",
    },
    about: [
      "I developed and maintained a major telecom company’s payment system, which more than 50 million people use. I was sub-leader for five of those years and trained new engineers for three. I also worked directly with the client and suggested ways to get work done in less time.",
      "I moved to Fujitsu in March 2025 and worked until June 2026 on the cloud migration of a credit card system with 16 million end users. There were about 40 incidents during the migration, and 25 of them were resolved within two months. As the migration was successfully completed, I took on the role of maintenance team leader. Since December 2026 I’ve been back on the development team.",
    ],
    jobs: [
      {
        period: "March 2025 – present",
        company: "Fujitsu Limited",
        project: "Credit card system: cloud migration, maintenance and development",
        items: [
          "From December 2026: development team",
          "After the June 2026 migration, to November: led the maintenance team",
          "March 2025 to June 2026: handled migration design and testing for the move to AWS, through to completion",
          "Of about 40 incidents during the migration, 25 resolved within two months",
        ],
        meta: [["Scale", "16 million end users\n7,000 jobnets, 14,000 jobs"], ["Environment", "AWS, Java, Oracle, Hinemos (job management after the migration)"]],
      },
      {
        period: "April 2017 – December 2024",
        company: "Pactera Technology Japan Co., Ltd.",
        project: "Payment system development and maintenance for a major telecom company",
        items: [
          "Sub-leader for five years: managed effort and tasks, and chaired and reported at regular client meetings",
          "Trained new engineers for three years",
          "Covered the payment, merchant, points and QR payment subsystems (2017–2022)",
          "Covered the login and user authentication subsystems (from 2021)",
          "Handled about 100 small changes a year, such as database updates and job network fixes, from client discussion to release",
          "Answered about 150 enquiries a year through log analysis and specification checks",
          "Responded to incidents, monitored traffic surges and supported internal control audits",
          "Led the launch of offshore work in China, nearshore work in Fukuoka and the client’s move to in-house operation",
        ],
        meta: [["Team", "About 10, within a project of 150"], ["Environment", "Linux, Windows, Java, Oracle 19c, Senju, Redmine, JIRA, Confluence"]],
      },
    ],
    results: [
      ["Three days of work done in half a day", "A client asked us to extract nearly a million error records. I talked with them first about what the data was for, and we changed how we did the job. It took far less time, and I found what was causing the errors too."],
      ["Client-facing from the fourth month", "I was given client work because of my Japanese. No non-Japanese new graduate from a partner company had been given it that early before. From about six months in, I chaired the regular meetings, both with the client and in-house."],
      ["Our leader’s first summer holiday in five years", "I put the team’s know-how on a shared page anyone could search, and wrote one guide a month for the tasks we ran regularly. This meant work could go ahead even when the person in charge was away. After six months of these improvements, our team leader was able to take a summer holiday for the first time in five years."],
    ],
    skillHead: ["Technology", "Used for", "Level"],
    skillNote: "As of October 2024, except Hinemos.",
    skills: [
      ["Linux", "7 years", "Can operate and investigate from day one"],
      ["Bash", "6 years", "Can develop complex scripts"],
      ["Senju (operations management)", "7 years", "Can build and modify job networks"],
      ["Hinemos (operations management)", "Since 2026", "Used to manage job networks"],
      ["Oracle Database 19c", "7 years", "Can carry out basic operations"],
      ["Java", "3 years", "Working knowledge"],
      ["Python", "1 year", "Can develop simple tools"],
      ["Windows", "10 years", "Can install and configure"],
    ],
    personal: {
      intro: "These are personal projects that I build and run with Claude Code. Some are public and some are still being tested.",
      toolLabel: "Tools: ",
      list: [
        {
          period: "December 2026 – present",
          title: "Obake Picture Book: a story app where a child’s drawings move",
          desc: "A picture book app where a little ghost (obake) drawn on an iPad comes to life, and the story changes with the answers a child picks. It’s public, in Korean and Japanese.",
          items: [
            "100 stories with two choices and three endings each; all data stays on the device",
            "Rules are kept apart from screen code and pass 281 automated tests",
          ],
          tools: "HTML, CSS, JavaScript (no framework), IndexedDB, GitHub Pages",
        },
        {
          period: "December 2026 – present",
          title: "Seven Dwarfs: automated clay workout reels",
          desc: "Short vertical videos in which clay dwarfs show exercises for spare moments. Everything from the script to scheduling on Instagram and YouTube is automated.",
          items: [
            "Split into five sessions that hand over through a status file, so a stopped run resumes from the same stage",
            "Guards against duplicate scheduling; videos that fail review are not posted",
          ],
          tools: "Claude Code, Google Flow, Node.js, PowerShell, Buffer",
        },
        {
          period: "December 2026 – present",
          title: "Tokyo Working Mom Toon: automated Instagram comics",
          desc: "An Instagram comic about the daily life of a rabbit mom who works in Tokyo. Five stages cover the script, pictures, review, scheduling and results.",
          items: [
            "Text in the pictures, characters and personal information are checked before posting",
            "An episode that fails review twice is put on hold and I’m notified",
          ],
          tools: "Claude Code, Google Flow, Canva, Buffer, Notion",
        },
        {
          period: "December 2026 – present",
          title: "ohmymoney: automated Japanese money carousels",
          desc: "Instagram carousels in Japanese that explain how economic news affects take-home pay.",
          items: [
            "Figures are checked against primary sources such as government offices and the Bank of Japan, and the source is shown",
            "One AI makes the posts (Claude) and another reviews them (GPT); anything changed after review is not scheduled",
          ],
          tools: "Claude Code, Codex CLI, Node.js, Buffer",
        },
        {
          period: "December 2026 – present",
          title: "Improving how the AI automation runs",
          desc: "Operating rules that let several automated projects share the free limits of the same AI tools.",
          items: [
            "Wrote down the order of tools, when to switch and when to stop",
            "Built a shared ledger to check what’s left before generating and record what was used",
            "Moved production to the evening and matched the number of posts to the free limits",
          ],
          tools: "Claude Code, Python",
        },
        {
          period: "January 2027 – present",
          title: "Songi’s Bedtime Stories: making original story videos",
          desc: "Videos of original stories to watch before going to sleep. My own program combines the pictures, narration and subtitles into landscape and vertical videos.",
          items: [
            "First episode published on YouTube",
            "Automated production from episode two is ready but hasn’t been run yet; 23 automated tests pass",
          ],
          tools: "Python, ffmpeg, Google Flow, Fish Audio",
        },
        {
          period: "January 2027 – present",
          title: "Work outfit reels",
          desc: "Illustrated outfit reels for working women in their 30s and 40s.",
          items: [
            "Split into five stages (research, planning, pictures, review, scheduling); code checks rules such as the number of accessories and no prices on screen",
            "Three trial reels made, nothing posted yet; 67 automated tests pass",
          ],
          tools: "Python, HyperFrames (a tool that turns HTML into video)",
        },
      ],
    },
    education: [
      ["March 2008 – July 2013", "Seoul Women’s University, Japanese Language and Literature", "Bachelor’s degree"],
      ["2012", "Japanese-Language Proficiency Test N1", "Passed"],
      ["April 2014 – March 2017", "Hitotsubashi University, Graduate School of Language and Society", "Master’s degree"],
      ["January 2026", "AWS Certified Cloud Practitioner (CLF)", "Passed"],
      ["December 2026", "AWS Certified Solutions Architect – Associate (SAA)", "Passed"],
    ],
    notes: { text: "I’ve written about my projects and how I work on Notion.\nYou’ll also find the personal projects I’m building with Claude Code.", link: "View on Notion", github: "Design documents and test items on GitHub" },
    contact: "For work enquiries, please get in touch by email.",
  },

  ko: {
    label: "한국어",
    title: "고민주 | 직무경력서",
    description: "결제 시스템 개발·유지보수와 클라우드 이행을 담당해 온 엔지니어 고민주의 직무경력서입니다.",
    menu: "메뉴",
    skip: "본문으로 이동",
    nav: { about: "소개", work: "경력", results: "성과", skills: "기술", personal: "개인 프로젝트", education: "학력·자격", notes: "포트폴리오", contact: "연락처" },
    name: "고민주",
    lead: "결제 시스템의 개발/유지보수,\n최근에는 클라우드 이행까지 맡았던 엔지니어입니다.",
    chart: {
      caption: "2014년부터의 경력",
      grad: "대학원",
      pay: "통신사 결제 시스템",
      auth: "통신사 로그인·인증",
      card: "신용카드 시스템",
      cutover: "2026년 6월 클라우드 이행 완료",
    },
    about: [
      "대형 통신사에서 이용자가 5,000만 명이 넘는 결제 시스템을 개발하고 유지보수했습니다. 그중 5년은 서브리더를 맡았고, 신입사원 교육도 3년 동안 담당했습니다. 고객과 직접 협의하면서 작업 시간을 줄일 방법도 제안했습니다.",
      "후지쯔로 이직한 2025년 3월부터 2026년 6월까지는 엔드유저가 1,600만 명인 신용카드 시스템의 클라우드 이행 프로젝트에서 일했습니다. 이행 당시 장애가 40건 정도 있었지만, 2달 만에 25건을 해결했습니다. 클라우드 이행을 무사히 마치는 동시에 유지보수팀 리더를 맡았고, 2026년 12월부터는 다시 개발팀 소속으로 일하고 있습니다.",
    ],
    jobs: [
      {
        period: "2025년 3월 – 현재",
        company: "후지쯔 주식회사(富士通株式会社)",
        project: "신용카드 시스템 클라우드 이행·유지보수·개발",
        items: [
          "2026년 12월부터: 개발팀 합류",
          "2026년 6월 이행 후 11월까지: 유지보수팀 리더",
          "2025년 3월부터 2026년 6월까지: 클라우드(AWS) 이행 프로젝트의 이행 설계와 테스트 담당, 이행 완료",
          "이행 당시 장애 약 40건 중 25건을 2달 만에 해결",
        ],
        meta: [["규모", "엔드유저 1,600만 명\n잡넷 7,000개, 잡 14,000개"], ["환경", "AWS, Java, Oracle, Hinemos(이행 후 잡 관리)"]],
      },
      {
        period: "2017년 4월 – 2024년 12월",
        company: "파크테라 테크놀로지 재팬 주식회사",
        project: "대형 통신사 결제 시스템 개발·유지보수",
        items: [
          "서브리더 5년: 공수와 일정 관리, 고객 정례회의 진행과 보고",
          "신입사원 교육 3년",
          "결제, 가맹점, 포인트, QR 결제 서브시스템 담당 (2017–2022년)",
          "로그인, 사용자 인증 서브시스템 담당 (2021년부터)",
          "DB 갱신, 잡넷 수정 같은 소규모 개발 연간 약 100건 (고객 협의부터 실행까지)",
          "로그 분석, 사양 확인 등 문의 대응 연간 약 150건",
          "장애 대응, 트래픽 급증 시 모니터링과 분석, 내부 통제 대응",
          "중국 오프쇼어, 후쿠오카 니어쇼어, 고객사 내재화 프로젝트의 착수 단계 주담당",
        ],
        meta: [["규모", "전체 150명, 소속 팀 약 10명"], ["환경", "Linux, Windows, Java, Oracle 19c, Senju(千手), Redmine, JIRA, Confluence"]],
      },
    ],
    results: [
      ["3일 걸릴 작업을 반나절에", "100만 건 가까운 오류 데이터를 뽑아 달라는 요청이었습니다. 어디에 쓸 데이터인지 고객과 먼저 이야기해 보고 작업 방식을 바꿨습니다. 덕분에 작업 시간이 줄었고, 오류가 난 원인도 찾았습니다."],
      ["입사 4개월 차부터 고객 대응", "일본어 실력을 인정받아 고객 대응을 맡았습니다. 협력사의 외국인 신입이 이렇게 일찍 맡은 것은 처음이었습니다. 입사 반년 차부터는 고객사와의 정기회의와 사내 정기회의의 사회를 맡았습니다."],
      ["5년 만에 여름휴가를 간 리더", "팀의 노하우를 검색해서 찾을 수 있게 공유 페이지로 모으고, 정기적으로 실행하는 업무의 절차서를 매달 한 편씩 썼습니다. 담당자가 없어도 업무를 진행할 수 있도록 개선했습니다. 반년간 업무를 개선한 결과, 팀 리더가 5년 만에 여름휴가를 쓸 수 있었습니다."],
    ],
    skillHead: ["기술", "사용 기간", "수준"],
    skillNote: "Hinemos 외에는 2024년 10월 기준입니다.",
    skills: [
      ["Linux", "7년", "운영과 조사 업무를 바로 할 수 있음"],
      ["Bash", "6년", "복잡한 스크립트 개발 가능"],
      ["Senju (千手, 운용관리 도구)", "7년", "잡넷 개발과 수정 가능"],
      ["Hinemos (운용관리 도구)", "2026년부터", "잡넷 관리에 사용"],
      ["Oracle Database 19c", "7년", "기본 조작 가능"],
      ["Java", "3년", "기초 지식 보유"],
      ["Python", "1년", "간단한 도구 개발 가능"],
      ["Windows", "10년", "설치와 설정 가능"],
    ],
    personal: {
      intro: "Claude Code로 개발하고 운영하는 개인 프로젝트입니다. 공개한 것도 있고, 아직 시험 중인 것도 있습니다.",
      toolLabel: "사용 도구: ",
      list: [
        {
          period: "2026년 12월 – 현재",
          title: "오바케 그림책: 아이 그림이 움직이는 이야기 앱",
          desc: "아이가 아이패드에 그린 오바케가 움직이고, 고른 답에 따라 이야기가 달라지는 그림책 앱입니다. 한국어와 일본어로 공개했습니다.",
          items: [
            "이야기 100편, 선택 2번, 결말 3개. 그림과 기록은 기기 안에만 저장",
            "규칙과 화면 코드를 나누고 자동 테스트 281개 통과",
          ],
          tools: "HTML, CSS, JavaScript(프레임워크 없음), IndexedDB, GitHub Pages",
        },
        {
          period: "2026년 12월 – 현재",
          title: "일곱난장이: 클레이 운동 릴스 자동 제작",
          desc: "클레이 난쟁이가 자투리 시간에 할 수 있는 운동을 알려 주는 세로 영상입니다. 대본부터 인스타그램·유튜브 예약까지 자동화했습니다.",
          items: [
            "작업을 세션 5개로 나누고 상태 파일로 이어받는 구조. 중간에 멈춰도 그 단계부터 다시 시작",
            "중복 예약을 막고, 검수를 통과하지 못한 영상은 올리지 않도록 설정",
          ],
          tools: "Claude Code, Google Flow, Node.js, PowerShell, Buffer",
        },
        {
          period: "2026년 12월 – 현재",
          title: "도쿄 워킹맘툰: 인스타툰 자동 제작",
          desc: "도쿄에서 일하는 토끼 엄마의 하루를 그리는 인스타툰입니다. 대본, 이미지, 검수, 예약, 결과 기록을 5단계로 연결했습니다.",
          items: [
            "그림 속 글자, 캐릭터, 개인정보를 게시 전에 검수",
            "두 번 불합격한 회차는 보류하고 알림",
          ],
          tools: "Claude Code, Google Flow, Canva, Buffer, Notion",
        },
        {
          period: "2026년 12월 – 현재",
          title: "ohmymoney: 일본어 경제 카드뉴스 자동 제작",
          desc: "경제 뉴스가 실수령액에 어떤 영향을 주는지 알려 주는 일본어 인스타그램 카드뉴스입니다.",
          items: [
            "숫자는 관공서, 일본은행 같은 1차 자료로 확인하고 출처를 표시",
            "만드는 쪽(Claude)과 검수하는 쪽(GPT)을 나누고, 검수 뒤에 내용이 바뀐 것은 예약하지 않는 구조",
          ],
          tools: "Claude Code, Codex CLI, Node.js, Buffer",
        },
        {
          period: "2026년 12월 – 현재",
          title: "AI 자동화 운영 개선",
          desc: "여러 자동 제작 프로젝트가 AI 도구의 무료 한도를 나눠 쓸 수 있도록 운영 규칙을 정리했습니다.",
          items: [
            "도구 순위, 다음 도구로 넘어가는 조건, 멈추는 조건을 문서로 정리",
            "생성 전에 남은 한도를 확인하고 생성 후에 사용량을 적는 공용 장부 제작",
            "제작 시간을 저녁으로 모으고 게시 횟수를 무료 한도에 맞게 조정",
          ],
          tools: "Claude Code, Python",
        },
        {
          period: "2027년 1월 – 현재",
          title: "송이네 잠자리동화: 창작 동화 영상 제작",
          desc: "잠들기 전에 보는 창작 동화 영상입니다. 그림, 낭독, 자막을 직접 만든 프로그램으로 가로·세로 영상으로 합칩니다.",
          items: [
            "첫 편을 유튜브에 공개",
            "2편부터 쓸 자동 제작은 준비됐고 실행 전. 자동 테스트 23개 통과",
          ],
          tools: "Python, ffmpeg, Google Flow, Fish Audio",
        },
        {
          period: "2027년 1월 – 현재",
          title: "출근 코디 릴스: 코디 영상 제작",
          desc: "30~40대 일하는 여성을 위한 일러스트 코디 릴스를 만드는 프로젝트입니다.",
          items: [
            "조사·기획·그림·검수·예약 5단계로 나누고, 소품 개수와 가격 표시 같은 규칙은 프로그램이 검사",
            "시험 릴스 3편 제작, 게시 전. 자동 테스트 67개 통과",
          ],
          tools: "Python, HyperFrames(HTML을 영상으로 만드는 도구)",
        },
      ],
    },
    education: [
      ["2008년 3월 – 2013년 7월", "서울여자대학교 일어일문학과", "졸업"],
      ["2012년", "일본어능력시험(JLPT) N1", "합격"],
      ["2014년 4월 – 2017년 3월", "히토쓰바시대학 대학원 언어사회연구과", "석사과정 졸업"],
      ["2026년 1월", "AWS Certified Cloud Practitioner(CLF)", "합격"],
      ["2026년 12월", "AWS Certified Solutions Architect – Associate(SAA)", "합격"],
    ],
    notes: { text: "그동안 한 프로젝트와 제가 일하는 방식을 노션에 적어 두었습니다.\n또한, 클로드 코드를 이용해 개인적으로 진행하는 프로젝트도 노션에 함께 올려두었습니다.", link: "노션에서 보기", github: "GitHub에서 설계서·테스트 항목 보기" },
    contact: "일과 관련해 궁금한 점은 이메일로 편하게 연락해 주세요.",
  },
};
