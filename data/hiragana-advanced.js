// [추가파일] 심화 50음도 데이터: 탁음(20자) · 반탁음(5자) · 요음(33자)
(function (global) {
  const HIRAGANA_ADVANCED_DATA = [
    // ==================== 1. 탁음 (が·ざ·だ·ば행) ====================
    {
      id: 'ha_ga', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'が', romaji: 'ga', meaning: '가',
      pronTip: 'か(카)에 탁점(゛)을 붙여 목을 울리며 "가"로 발음합니다.',
      mnemonic: 'か를 먼저 쓰고 오른쪽 위에 탁점(゛) 두 획을 추가합니다.',
      words: [
        { emoji: '🏫', jp: 'がっこう', romaji: 'gakkou', meaning: '학교' },
        { emoji: '🎓', jp: 'がくせい', romaji: 'gakusei', meaning: '학생' },
        { emoji: '🖼️', jp: 'がか', romaji: 'gaka', meaning: '화가' },
        { emoji: '🎸', jp: 'がっき', romaji: 'gakki', meaning: '악기' },
        { emoji: '🌏', jp: 'がいこく', romaji: 'gaikoku', meaning: '외국' },
        { emoji: '💪', jp: 'がんばる', romaji: 'ganbaru', meaning: '힘내다 / 열심히 하다' },
        { emoji: '🪟', jp: 'がらす', romaji: 'garasu', meaning: '유리' },
        { emoji: '⛽', jp: 'がそりん', romaji: 'gasorin', meaning: '휘발유 / 가솔린' }
      ],
      examples: [
        { jp: 'がっこうへ いきます。', romaji: 'gakkou e ikimasu.', meaning: '학교에 갑니다.' },
        { jp: 'かれは だいがくの がくせいです。', romaji: 'kare wa daigaku no gakusei desu.', meaning: '그는 대학생입니다.' },
        { jp: 'あの ひとは ゆうめいな がかです。', romaji: 'ano hito wa yuumei na gaka desu.', meaning: '저 사람은 유명한 화가입니다.' },
        { jp: 'がっきを ひきます。', romaji: 'gakki o hikimasu.', meaning: '악기를 연주합니다.' },
        { jp: 'がいこくへ りょこうに いきます。', romaji: 'gaikoku e ryokou ni ikimasu.', meaning: '외국으로 여행을 갑니다.' },
        { jp: 'しけんを がんばります。', romaji: 'shiken o ganbarimasu.', meaning: '시험을 열심히 봅니다.' },
        { jp: 'まどの がらすを ふきます。', romaji: 'mado no garasu o fukimasu.', meaning: '창문 유리를 닦습니다.' },
        { jp: 'くるまに がそりんを いれます。', romaji: 'kuruma ni gasorin o iremasu.', meaning: '차에 휘발유를 넣습니다.' }
      ]
    },
    {
      id: 'ha_gi', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'ぎ', romaji: 'gi', meaning: '기',
      pronTip: 'き(키)에 탁점(゛)을 붙여 "기"로 발음합니다.',
      mnemonic: 'き를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🏦', jp: 'ぎんこう', romaji: 'ginkou', meaning: '은행' },
        { emoji: '🥛', jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: '우유' },
        { emoji: '🥩', jp: 'ぎゅうにく', romaji: 'gyuuniku', meaning: '소고기' },
        { emoji: '🎸', jp: 'ぎたー', romaji: 'gitaa', meaning: '기타' },
        { emoji: '🛠️', jp: 'ぎじゅつ', romaji: 'gijutsu', meaning: '기술' },
        { emoji: '🤔', jp: 'ぎもん', romaji: 'gimon', meaning: '의문' },
        { emoji: '📋', jp: 'ぎむ', romaji: 'gimu', meaning: '의무' },
        { emoji: '🥟', jp: 'ぎょうざ', romaji: 'gyouza', meaning: '교자 (군만두)' }
      ],
      examples: [
        { jp: 'ぎんこうで おかねを おろします。', romaji: 'ginkou de okane o oroshimasu.', meaning: '은행에서 돈을 인출합니다.' },
        { jp: 'まいあさ ぎゅうにゅうを のみます。', romaji: 'maiasa gyuunyuu o nomimasu.', meaning: '매일 아침 우유를 마십니다.' },
        { jp: 'すーぱーで ぎゅうにくを かいます。', romaji: 'suupaa de gyuuniku o kaimasu.', meaning: '슈퍼에서 소고기를 삽니다.' },
        { jp: 'へやで ぎたーを ひきます。', romaji: 'heya de gitaa o hikimasu.', meaning: '방에서 기타를 칩니다.' },
        { jp: 'あたらしい ぎじゅつを まなびます。', romaji: 'atarashii gijutsu o manabimasu.', meaning: '새로운 기술을 배웁니다.' },
        { jp: 'せんせいに ぎもんを しつもんします。', romaji: 'sensei ni gimon o shitsumon shimasu.', meaning: '선생님께 의문을 질문합니다.' },
        { jp: 'きそくを まもるのは ぎむです。', romaji: 'kisoku o mamoru no wa gimu desu.', meaning: '규칙을 지키는 것은 의무입니다.' },
        { jp: 'ばんごはんに ぎょうざを やきます。', romaji: 'bangohan ni gyouza o yakimasu.', meaning: '저녁밥으로 군만두를 굽습니다.' }
      ]
    },
    {
      id: 'ha_gu', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'ぐ', romaji: 'gu', meaning: '구',
      pronTip: 'く(쿠)에 탁점(゛)을 붙여 "구"로 발음합니다.',
      mnemonic: 'く를 한 획으로 쓴 뒤 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '👥', jp: 'ぐるーぷ', romaji: 'guruupu', meaning: '그룹 / 모임' },
        { emoji: '🥛', jp: 'ぐらす', romaji: 'gurasu', meaning: '유리잔 / 글라스' },
        { emoji: '🌡️', jp: 'ぐあい', romaji: 'guai', meaning: '상태 / 컨디션' },
        { emoji: '🎖️', jp: 'ぐんじん', romaji: 'gunjin', meaning: '군인' },
        { emoji: '✊', jp: 'ぐー', romaji: 'guu', meaning: '주먹 / 바위 (가위바위보)' },
        { emoji: '💤', jp: 'ぐっすり', romaji: 'gussuri', meaning: '푹 / 깊이 (잠드는 모양)' },
        { emoji: '🔄', jp: 'ぐるぐる', romaji: 'guruguru', meaning: '빙글빙글' },
        { emoji: '🎲', jp: 'ぐうぜん', romaji: 'guuzen', meaning: '우연' }
      ],
      examples: [
        { jp: 'ぐるーぷに わかれて はなします。', romaji: 'guruupu ni wakarete hanashimasu.', meaning: '그룹으로 나뉘어 이야기합니다.' },
        { jp: 'ぐらすに みずを いれます。', romaji: 'gurasu ni mizu o iremasu.', meaning: '유리잔에 물을 넣습니다.' },
        { jp: 'きょうは からだの ぐあいが わるいです。', romaji: 'kyou wa karada no guai ga warui desu.', meaning: '오늘은 몸 상태가 안 좋습니다.' },
        { jp: 'かれの おじいさんは ぐんじんでした。', romaji: 'kare no ojiisan wa gunjin deshita.', meaning: '그의 할아버지는 군인이었습니다.' },
        { jp: 'じゃんけんで ぐーを だします。', romaji: 'janken de guu o dashimasu.', meaning: '가위바위보에서 바위를 냅니다.' },
        { jp: 'きのうの よるは ぐっすり ねむりました。', romaji: 'kinou no yoru wa gussuri nemurimashita.', meaning: '어젯밤에는 푹 잤습니다.' },
        { jp: 'いぬが にわを ぐるぐる はしります。', romaji: 'inu ga niwa o guruguru hashirimasu.', meaning: '강아지가 마당을 빙글빙글 달립니다.' },
        { jp: 'えきで ぐうぜん ともだちに あいました。', romaji: 'eki de guuzen tomodachi ni aimashita.', meaning: '역에서 우연히 친구를 만났습니다.' }
      ]
    },
    {
      id: 'ha_ge', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'げ', romaji: 'ge', meaning: '게',
      pronTip: 'け(케)에 탁점(゛)을 붙여 "게"로 발음합니다.',
      mnemonic: 'け를 쓴 뒤 오른쪽 상단에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '😊', jp: 'げんき', romaji: 'genki', meaning: '건강 / 기운' },
        { emoji: '🎮', jp: 'げーむ', romaji: 'geemu', meaning: '게임' },
        { emoji: '🚪', jp: 'げんかん', romaji: 'genkan', meaning: '현관' },
        { emoji: '🗣️', jp: 'げんご', romaji: 'gengo', meaning: '언어' },
        { emoji: '📅', jp: 'げつようび', romaji: 'getsuyoubi', meaning: '월요일' },
        { emoji: '💵', jp: 'げんきん', romaji: 'genkin', meaning: '현금' },
        { emoji: '🎨', jp: 'げいじゅつ', romaji: 'geijutsu', meaning: '예술' },
        { emoji: '🎭', jp: 'げき', romaji: 'geki', meaning: '연극 / 극' }
      ],
      examples: [
        { jp: 'まいにち げんきに すごします。', romaji: 'mainichi genki ni sugoshimasu.', meaning: '매일 건강하게 지냅니다.' },
        { jp: 'しゅうまつに ともだちと げーむを します。', romaji: 'shuumatsu ni tomodachi to geemu o shimasu.', meaning: '주말에 친구와 게임을 합니다.' },
        { jp: 'げんかんで くつを ぬぎます。', romaji: 'genkan de kutsu o nugimasu.', meaning: '현관에서 신발을 벗습니다.' },
        { jp: 'あたらしい げんごを べんきょうします。', romaji: 'atarashii gengo o benkyou shimasu.', meaning: '새로운 언어를 공부합니다.' },
        { jp: 'げつようびから しごとが はじまります。', romaji: 'getsuyoubi kara shigoto ga hajimarimasu.', meaning: '월요일부터 일이 시작됩니다.' },
        { jp: 'げんきんで おかねを はらいます。', romaji: 'genkin de okane o haraimasu.', meaning: '현금으로 돈을 지불합니다.' },
        { jp: 'びじゅつかんで げいじゅつを かんしょうします。', romaji: 'bijutsukan de geijutsu o kanshou shimasu.', meaning: '미술관에서 예술을 감상합니다.' },
        { jp: 'がっこうの ぶんかさいで げきを みます。', romaji: 'gakkou no bunkasai de geki o mimasu.', meaning: '학교 문화제에서 연극을 봅니다.' }
      ]
    },
    {
      id: 'ha_go', category: 'hiragana', subType: 'dakuon', row: 'が행(탁음)', jp: 'ご', romaji: 'go', meaning: '고',
      pronTip: 'こ(코)에 탁점(゛)을 붙여 "고"로 발음합니다.',
      mnemonic: 'こ의 두 획 뒤에 오른쪽 위 탁점(゛)을 추가합니다.',
      words: [
        { emoji: '🍚', jp: 'ごはん', romaji: 'gohan', meaning: '밥 / 식사' },
        { emoji: '🗑️', jp: 'ごみ', romaji: 'gomi', meaning: '쓰레기' },
        { emoji: '☀️', jp: 'ごぜん', romaji: 'gozen', meaning: '오전' },
        { emoji: '🌤️', jp: 'ごご', romaji: 'gogo', meaning: '오후' },
        { emoji: '5️⃣', jp: 'ご', romaji: 'go', meaning: '오 / 5' },
        { emoji: '🙇', jp: 'ごめんなさい', romaji: 'gomennasai', meaning: '미안합니다 / 죄송합니다' },
        { emoji: '⚪', jp: 'ごいし', romaji: 'goishi', meaning: '바둑돌' },
        { emoji: '🩹', jp: 'ごむ', romaji: 'gomu', meaning: '고무' }
      ],
      examples: [
        { jp: 'まいにち ごはんを たべます。', romaji: 'mainichi gohan o tabemasu.', meaning: '매일 밥을 먹습니다.' },
        { jp: 'ごみを ごみばこに すてます。', romaji: 'gomi o gomibako ni sutemasu.', meaning: '쓰레기를 쓰레기통에 버립니다.' },
        { jp: 'ごぜん くじに かいぎが あります。', romaji: 'gozen kuji ni kaigi ga arimasu.', meaning: '오전 9시에 회의가 있습니다.' },
        { jp: 'ごごから あめが ふります。', romaji: 'gogo kara ame ga furimasu.', meaning: '오후부터 비가 내립니다.' },
        { jp: 'みかんが ごこ あります。', romaji: 'mikan ga goko arimasu.', meaning: '귤이 5개 있습니다.' },
        { jp: 'おくれて ごめんなさい。', romaji: 'okurete gomennasai.', meaning: '늦어서 미안합니다.' },
        { jp: 'ごいしを ならべます。', romaji: 'goishi o narabemasu.', meaning: '바둑돌을 놓습니다.' },
        { jp: 'ごむで かみを むすびます。', romaji: 'gomu de kami o musubimasu.', meaning: '고무줄로 머리를 묶습니다.' }
      ]
    },
    {
      id: 'ha_za', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ざ', romaji: 'za', meaning: '자',
      pronTip: 'さ(사)에 탁점(゛)을 붙여 영어 z처럼 울리는 "자"로 발음합니다.',
      mnemonic: 'さ를 쓰고 오른쪽 상단에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '📰', jp: 'ざっし', romaji: 'zasshi', meaning: '잡지' },
        { emoji: '🧘', jp: 'ざぶとん', romaji: 'zabuton', meaning: '방석' },
        { emoji: '😞', jp: 'ざんねん', romaji: 'zannen', meaning: '아쉬움 / 유감' },
        { emoji: '🥗', jp: 'ざいりょう', romaji: 'zairyou', meaning: '재료' },
        { emoji: '💺', jp: 'ざせき', romaji: 'zaseki', meaning: '좌석' },
        { emoji: '🏢', jp: 'ざんぎょう', romaji: 'zangyou', meaning: '잔업 / 야근' },
        { emoji: '🔊', jp: 'ざつおん', romaji: 'zatsuon', meaning: '잡음 / 소음' },
        { emoji: '📝', jp: 'ざっくり', romaji: 'zakkuri', meaning: '대략 / 큼직하게' }}
      ],
      examples: [
        { jp: 'ほんやで ざっしを かいます。', romaji: 'honya de zasshi o kaimasu.', meaning: '서점에서 잡지를 삽니다.' },
        { jp: 'ざぶとんの うえに すわります。', romaji: 'zabuton no ue ni suwarimasu.', meaning: '방석 위에 앉습니다.' },
        { jp: 'しあいに まけて ざんねんです。', romaji: 'shiai ni makete zannen desu.', meaning: '시합에 져서 아쉽습니다.' },
        { jp: 'りょうりの ざいりょうを じゅんびします。', romaji: 'ryouri no zairyou o junbi shimasu.', meaning: '요리 재료를 준비합니다.' },
        { jp: 'でんしゃの ざせきに すわります。', romaji: 'densha no zaseki ni suwarimasu.', meaning: '전철 좌석에 앉습니다.' },
        { jp: 'きょうは ざんぎょうが あります。', romaji: 'kyou wa zangyou ga arimasu.', meaning: '오늘은 야근이 있습니다.' },
        { jp: 'そとの ざつおんが きこえます。', romaji: 'soto no zatsuon ga kikoemasu.', meaning: '바깥의 소음이 들립니다.' },
        { jp: 'やさいを ざっくり きります。', romaji: 'yasai o zakkuri kirimasu.', meaning: '채소를 큼직하게 썹니다.' }
      ]
    },
    {
      id: 'ha_ji', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'じ', romaji: 'ji', meaning: '지',
      pronTip: 'し(시)에 탁점(゛)을 붙여 "지"로 발음합니다.',
      mnemonic: 'し를 한 획으로 그린 뒤 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '⏰', jp: 'じかん', romaji: 'jikan', meaning: '시간' },
        { emoji: '🚲', jp: 'じてんしゃ', romaji: 'jitensha', meaning: '자전거' },
        { emoji: '📖', jp: 'じしょ', romaji: 'jisho', meaning: '사전' },
        { emoji: '🚗', jp: 'じどうしゃ', romaji: 'jidousha', meaning: '자동차' },
        { emoji: '👤', jp: 'じぶん', romaji: 'jibun', meaning: '자신 / 자기' },
        { emoji: '✍️', jp: 'じ', romaji: 'ji', meaning: '글자' },
        { emoji: '🏫', jp: 'じゅぎょう', romaji: 'jugyou', meaning: '수업' },
        { emoji: '💪', jp: 'じょうぶ', romaji: 'joubu', meaning: '튼튼함 / 건강함' }
      ],
      examples: [
        { jp: 'いま じかんが ありますか。', romaji: 'ima jikan ga arimasu ka.', meaning: '지금 시간이 있습니까?' },
        { jp: 'じてんしゃで がっこうへ いきます。', romaji: 'jitensha de gakkou e ikimasu.', meaning: '자전거로 학교에 갑니다.' },
        { jp: 'じしょで ことばを しらべます。', romaji: 'jisho de kotoba o shirabemasu.', meaning: '사전으로 단어를 찾아봅니다.' },
        { jp: 'ちちは じどうしゃを うんてんします。', romaji: 'chichi wa jidousha o unten shimasu.', meaning: '아버지는 자동차를 운전합니다.' },
        { jp: 'じぶんの へやを そうじします。', romaji: 'jibun no heya o souji shimasu.', meaning: '자신의 방을 청소합니다.' },
        { jp: 'きれいな じを かきます。', romaji: 'kirei na ji o kakimasu.', meaning: '예쁜 글자를 씁니다.' },
        { jp: 'くじから じゅぎょうが はじまります。', romaji: 'kuji kara jugyou ga hajimarimasu.', meaning: '9시부터 수업이 시작됩니다.' },
        { jp: 'この つくえは とても じょうぶです。', romaji: 'kono tsukue wa totemo joubu desu.', meaning: '이 책상은 매우 튼튼합니다.' }
      ]
    },
    {
      id: 'ha_zu', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ず', romaji: 'zu', meaning: '즈',
      pronTip: 'す(스)에 탁점(゛)을 붙여 "즈"로 발음합니다.',
      mnemonic: 'す를 쓰고 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '👖', jp: 'ずぼん', romaji: 'zubon', meaning: '바지' },
        { emoji: '🤕', jp: 'ずつう', romaji: 'zutsuu', meaning: '두통' },
        { emoji: '🗺️', jp: 'ず', romaji: 'zu', meaning: '그림 / 도표' },
        { emoji: '📏', jp: 'ずいぶん', romaji: 'zuibun', meaning: '상당히 / 꽤' },
        { emoji: '⏳', jp: 'ずっと', romaji: 'zutto', meaning: '계속 / 쭉' },
        { emoji: '😏', jp: 'ずるい', romaji: 'zurui', meaning: '치사하다 / 교활하다' },
        { emoji: '🍜', jp: 'ずるずる', romaji: 'zuruzuru', meaning: '후루룩 (면 등을 먹는 소리)' },
        { emoji: '📍', jp: 'ずれる', romaji: 'zureru', meaning: '어긋나다 / 비뚤어지다' }}
      ],
      examples: [
        { jp: 'あたらしい ずぼんを はきます。', romaji: 'atarashii zubon o hakimasu.', meaning: '새 바지를 입습니다.' },
        { jp: 'あさから ずつうが します。', romaji: 'asa kara zutsuu ga shimasu.', meaning: '아침부터 두통이 있습니다.' },
        { jp: 'こくばんに ずを かきます。', romaji: 'kokuban ni zu o kakimasu.', meaning: '칠판에 그림(도표)을 그립니다.' },
        { jp: 'ずいぶん さむく なりました。', romaji: 'zuibun samuku narimashita.', meaning: '상당히 추워졌습니다.' },
        { jp: 'きのうから ずっと あめが ふっています。', romaji: 'kinou kara zutto ame ga futte imasu.', meaning: '어제부터 계속 비가 내리고 있습니다.' },
        { jp: 'じぶんだけ たべるのは ずるいです。', romaji: 'jibun dake taberu no wa zurui desu.', meaning: '자기만 먹는 것은 치사합니다.' },
        { jp: 'そばを ずるずる たべます。', romaji: 'soba o zuruzuru tabemasu.', meaning: '소바를 후루룩 먹습니다.' },
        { jp: 'めがねが すこし ずれています。', romaji: 'megane ga sukoshi zurete imasu.', meaning: '안경이 조금 비뚤어져 있습니다.' }
      ]
    },
    {
      id: 'ha_ze', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ぜ', romaji: 'ze', meaning: '제',
      pronTip: 'せ(세)에 탁점(゛)을 붙여 "제"로 발음합니다.',
      mnemonic: 'せ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '💯', jp: 'ぜんぶ', romaji: 'zenbu', meaning: '전부 / 모두' },
        { emoji: '🙅', jp: 'ぜんぜん', romaji: 'zenzen', meaning: '전혀 (+부정)' },
        { emoji: '0️⃣', jp: 'ぜろ', romaji: 'zero', meaning: '영 / 제로 / 0' },
        { emoji: '❗', jp: 'ぜひ', romaji: 'zehi', meaning: '꼭 / 반드시' },
        { emoji: '💰', jp: 'ぜいきん', romaji: 'zeikin', meaning: '세금' },
        { emoji: '🍮', jp: 'ぜりー', romaji: 'zerii', meaning: '젤리' },
        { emoji: '🌍', jp: 'ぜんたい', romaji: 'zentai', meaning: '전체' },
        { emoji: '🏃', jp: 'ぜんりょく', romaji: 'zenryoku', meaning: '전력 / 온 힘' }
      ],
      examples: [
        { jp: 'しゅくだいを ぜんぶ おわらせました。', romaji: 'shukudai o zenbu owarasemashita.', meaning: '숙제를 전부 끝냈습니다.' },
        { jp: 'えいごが ぜんぜん わかりません。', romaji: 'eigo ga zenzen wakarimasen.', meaning: '영어를 전혀 모르겠습니다.' },
        { jp: 'れいぞうこの なかは ぜろです。', romaji: 'reizouko no naka wa zero desu.', meaning: '냉장고 안은 비어 있습니다(0입니다).' },
        { jp: 'ぜひ あそびに きて ください。', romaji: 'zehi asobi ni kite kudasai.', meaning: '꼭 놀러 오세요.' },
        { jp: 'まいとし ぜいきんを はらいます。', romaji: 'maitoshi zeikin o haraimasu.', meaning: '매년 세금을 냅니다.' },
        { jp: 'おやつに りんごの ぜりーを たべます。', romaji: 'oyatsu ni ringo no zerii o tabemasu.', meaning: '간식으로 사과 젤리를 먹습니다.' },
        { jp: 'クラスの ぜんたいで しゃしんを とります。', romaji: 'kurasu no zentai de shashin o torimasu.', meaning: '반 전체가 함께 사진을 찍습니다.' },
        { jp: 'さいごまで ぜんりょくで はしります。', romaji: 'saigo made zenryoku de hashirimasu.', meaning: '마지막까지 전력으로 달립니다.' }
      ]
    },
    {
      id: 'ha_zo', category: 'hiragana', subType: 'dakuon', row: 'ざ행(탁음)', jp: 'ぞ', romaji: 'zo', meaning: '조',
      pronTip: 'そ(소)에 탁점(゛)을 붙여 "조"로 발음합니다.',
      mnemonic: 'そ를 쓴 뒤 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🐘', jp: 'ぞう', romaji: 'zou', meaning: '코끼리' },
        { emoji: '👡', jp: 'ぞうり', romaji: 'zouri', meaning: '조리 (일본 전통 짚신/샌들)' },
        { emoji: '🍲', jp: 'ぞうすい', romaji: 'zousui', meaning: '죽 / 잡탕죽' },
        { emoji: '🥶', jp: 'ぞくぞく', romaji: 'zokuzoku', meaning: '오싹오싹 / 속속 (연달아)' },
        { emoji: '➕', jp: 'ぞうか', romaji: 'zouka', meaning: '증가' },
        { emoji: '🧱', jp: 'ぞうせん', romaji: 'zousen', meaning: '조선 (배를 만듦)' },
        { emoji: '🖼️', jp: 'ぞう', romaji: 'zou', meaning: '상 / 동상' },
        { emoji: '続', jp: 'ぞくへん', romaji: 'zokuhen', meaning: '속편' }
      ],
      examples: [
        { jp: 'どうぶつえんで ぞうを みます。', romaji: 'doubutsuen de zou o mimasu.', meaning: '동물원에서 코끼리를 봅니다.' },
        { jp: 'ぞうりを はいて あるきます。', romaji: 'zouri o haite arukimasu.', meaning: '조리를 신고 걷습니다.' },
        { jp: 'あたたかい ぞうすいを たべます。', romaji: 'atatakai zousui o tabemasu.', meaning: '따뜻한 죽을 먹습니다.' },
        { jp: 'さむくて ぞくぞく します。', romaji: 'samukute zokuzoku shimasu.', meaning: '추워서 오싹오싹합니다.' },
        { jp: 'りょきゃくが ぞうか しています。', romaji: 'ryokyaku ga zouka shite imasu.', meaning: '여행객이 증가하고 있습니다.' },
        { jp: 'この まちは ぞうせんで ゆうめいです。', romaji: 'kono machi wa zousen de yuumei desu.', meaning: '이 도시는 조선업으로 유명합니다.' },
        { jp: 'こうえんに おおきな ぞうが あります。', romaji: 'kouen ni ookina zou ga arimasu.', meaning: '공원에 큰 동상이 있습니다.' },
        { jp: 'らいねん えいがの ぞくへんが こうかいされます。', romaji: 'rainen eiga no zokuhen ga koukai saremasu.', meaning: '내년에 영화 속편이 개봉됩니다.' }
      ]
    },
    {
      id: 'ha_da', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'だ', romaji: 'da', meaning: '다',
      pronTip: 'た(타)에 탁점(゛)을 붙여 "다"로 발음합니다.',
      mnemonic: 'た를 쓴 뒤 오른쪽 위에 탁점(゛)을 추가합니다.',
      words: [
        { emoji: '🎓', jp: 'だいがく', romaji: 'daigaku', meaning: '대학교' },
        { emoji: '🍳', jp: 'だいどころ', romaji: 'daidokoro', meaning: '부엌 / 주방' },
        { emoji: '💖', jp: 'だいすき', romaji: 'daisuki', meaning: '매우 좋아함' },
        { emoji: '👌', jp: 'だいじょうぶ', romaji: 'daijoubu', meaning: '괜찮음' },
        { emoji: '💎', jp: 'だいじ', romaji: 'daiji', meaning: '중요함 / 소중함' },
        { emoji: '📮', jp: 'だす', romaji: 'dasu', meaning: '내다 / 부치다' },
        { emoji: '🤫', jp: 'だまる', romaji: 'damaru', meaning: '입을 다물다 / 조용히 하다' },
        { emoji: '🕺', jp: 'だんす', romaji: 'dansu', meaning: '댄스 / 춤' }
      ],
      examples: [
        { jp: 'あには だいがくで べんきょうして います。', romaji: 'ani wa daigaku de benkyou shite imasu.', meaning: '형은 대학교에서 공부하고 있습니다.' },
        { jp: 'ははは だいどころで りょうりを します。', romaji: 'haha wa daidokoro de ryouri o shimasu.', meaning: '어머니는 부엌에서 요리를 합니다.' },
        { jp: 'わたしは いぬが だいすきです。', romaji: 'watashi wa inu ga daisuki desu.', meaning: '저는 강아지를 매우 좋아합니다.' },
        { jp: 'すこし つかれましたが だいじょうぶです。', romaji: 'sukoshi tsukaremashita ga daijoubu desu.', meaning: '조금 피곤하지만 괜찮습니다.' },
        { jp: 'かぞくは とても だいじな そんざいです。', romaji: 'kazoku wa totemo daiji na sonzai desu.', meaning: '가족은 매우 소중한 존재입니다.' },
        { jp: 'ゆうびんきょくで てがみを だします。', romaji: 'yuubinkyoku de tegami o dashimasu.', meaning: '우체국에서 편지를 부칩니다.' },
        { jp: 'えいがかんの なかでは だまって みます。', romaji: 'eigakan no naka de wa damatte mimasu.', meaning: '영화관 안에서는 조용히 봅니다.' },
        { jp: 'おんがくに あわせて だんすを おどります。', romaji: 'ongaku ni awasete dansu o odorimasu.', meaning: '음악에 맞추어 춤을 춥니다.' }
      ]
    },
    {
      id: 'ha_di', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'ぢ', romaji: 'ji (di)', meaning: '지',
      pronTip: 'ち에 탁점(゛)을 붙이며 현대 일본어에서는 じ와 같은 "지"로 발음합니다.',
      mnemonic: 'ち를 쓴 뒤 탁점(゛)을 붙이며, 연탁(はなぢ 등)에 주로 쓰입니다.',
      words: [
        { emoji: '🩸', jp: 'はなぢ', romaji: 'hanaji', meaning: '코피' },
        { emoji: '🔍', jp: 'みぢか', romaji: 'mijika', meaning: '가까움 / 신변' },
        { emoji: '👕', jp: 'ちぢむ', romaji: 'chijimu', meaning: '줄어들다 / 오그라들다' },
        { emoji: '🌙', jp: 'みかづき', romaji: 'mikazuki', meaning: '초승달 (みか + つき)' }
      ],
      examples: [
        { jp: 'あつくて はなぢが でました。', romaji: 'atsukute hanaji ga demashita.', meaning: '더워서 코피가 났습니다.' },
        { jp: 'みぢかな ひとに そうだんします。', romaji: 'mijika na hito ni soudan shimasu.', meaning: '가까운 사람에게 상담합니다.' },
        { jp: 'あらったら せーたーが ちぢみました。', romaji: 'arattara seetaa ga chijimimashita.', meaning: '빨았더니 스웨터가 줄어들었습니다.' },
        { jp: 'よぞらに きれいな みかづきが でています。', romaji: 'yozora ni kirei na mikazuki ga dete imasu.', meaning: '밤하늘에 예쁜 초승달이 떠 있습니다.' }
      ]
    },
    {
      id: 'ha_du', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'づ', romaji: 'zu (du)', meaning: '즈',
      pronTip: 'つ에 탁점(゛)을 붙이며 ず와 같은 "즈"로 발음합니다.',
      mnemonic: 'つ를 쓴 뒤 탁점(゛)을 붙이며, つづく·みかづき 등에 쓰입니다.',
      words: [
        { emoji: '➡️', jp: 'つづく', romaji: 'tsuzuku', meaning: '계속되다 / 이어지다' },
        { emoji: '📅', jp: 'ひづけ', romaji: 'hizuke', meaning: '날짜 (ひ + つけ)' },
        { emoji: '💡', jp: 'きづく', romaji: 'kizuku', meaning: '알아차리다 / 깨닫다 (き + つく)' },
        { emoji: '🔨', jp: 'かなづち', romaji: 'kanazuchi', meaning: '망치 (かな + つち)' }
      ],
      examples: [
        { jp: 'あしたも はれが つづきます。', romaji: 'ashita mo hare ga tsuzukimasu.', meaning: '내일도 맑은 날씨가 계속됩니다.' },
        { jp: 'かみにかいた ひづけを かくにんします。', romaji: 'kami ni kaita hizuke o kakunin shimasu.', meaning: '종이에 쓴 날짜를 확인합니다.' },
        { jp: 'まちがいに すぐ きづきました。', romaji: 'machigai ni sugu kizukimashita.', meaning: '실수를 금방 알아차렸습니다.' },
        { jp: 'かなづちで くぎを うちます。', romaji: 'kanazuchi de kugi o uchimasu.', meaning: '망치로 못을 박습니다.' }
      ]
    },
    {
      id: 'ha_de', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'で', romaji: 'de', meaning: '데',
      pronTip: 'て(테)에 탁점(゛)을 붙여 "데"로 발음합니다.',
      mnemonic: 'て를 한 획으로 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🚃', jp: 'でんしゃ', romaji: 'densha', meaning: '전철' },
        { emoji: '📞', jp: 'でんわ', romaji: 'denwa', meaning: '전화' },
        { emoji: '💡', jp: 'でんき', romaji: 'denki', meaning: '전기 / 불(조명)' },
        { emoji: '🚪', jp: 'でぐち', romaji: 'deguchi', meaning: '출구' },
        { emoji: '🚶', jp: 'でかける', romaji: 'dekakeru', meaning: '외출하다' },
        { emoji: '🍰', jp: 'でざーと', romaji: 'dezaato', meaning: '디저트' },
        { emoji: '✨', jp: 'できる', romaji: 'dekiru', meaning: '할 수 있다 / 생기다' },
        { emoji: '💻', jp: 'でーた', romaji: 'deeta', meaning: '데이터' }
      ],
      examples: [
        { jp: 'まいあさ でんしゃで かいしゃへ いきます。', romaji: 'maiasa densha de kaisha e ikimasu.', meaning: '매일 아침 전철로 회사에 갑니다.' },
        { jp: 'ともだちに でんわを かけます。', romaji: 'tomodachi ni denwa o kakemasu.', meaning: '친구에게 전화를 겁니다.' },
        { jp: 'へやの でんきを つけます。', romaji: 'heya no denki o tsukemasu.', meaning: '방 불을 켭니다.' },
        { jp: 'えきの ひがしぐちの でぐちで まちます。', romaji: 'eki no higashiguchi no deguchi de machimasu.', meaning: '역 동쪽 출구에서 기다립니다.' },
        { jp: 'にちようびに かぞくと でかけます。', romaji: 'nichiyoubi ni kazoku to dekakemasu.', meaning: '일요일에 가족과 외출합니다.' },
        { jp: 'しょくごに あまい でざーとを たべます。', romaji: 'shokugo ni amai dezaato o tabemasu.', meaning: '식후에 달콤한 디저트를 먹습니다.' },
        { jp: 'わたしは にほんごが すこし できます。', romaji: 'watashi wa nihongo ga sukoshi dekimasu.', meaning: '저는 일본어를 조금 할 수 있습니다.' },
        { jp: 'ぱそこんに でーたを ほぞんします。', romaji: 'pasokon ni deeta o hozon shimasu.', meaning: '컴퓨터에 데이터를 저장합니다.' }
      ]
    },
    {
      id: 'ha_do', category: 'hiragana', subType: 'dakuon', row: 'だ행(탁음)', jp: 'ど', romaji: 'do', meaning: '도',
      pronTip: 'と(토)에 탁점(゛)을 붙여 "도"로 발음합니다.',
      mnemonic: 'と를 쓴 뒤 오른쪽 상단에 탁점(゛)을 추가합니다.',
      words: [
        { emoji: '🚪', jp: 'どあ', romaji: 'doa', meaning: '문' },
        { emoji: '🦁', jp: 'どうぶつ', romaji: 'doubutsu', meaning: '동물' },
        { emoji: '📅', jp: 'どようび', romaji: 'doyoubi', meaning: '토요일' },
        { emoji: '❓', jp: 'どこ', romaji: 'doko', meaning: '어디' },
        { emoji: '🛣️', jp: 'どうろ', romaji: 'douro', meaning: '도로' },
        { emoji: '🙇', jp: 'どうも', romaji: 'doumo', meaning: '정말 / 대단히 / 어쩐지' },
        { emoji: '👈', jp: 'どれ', romaji: 'dore', meaning: '어느 것' },
        { emoji: '🍩', jp: 'どーなつ', romaji: 'doonatsu', meaning: '도넛' }
      ],
      examples: [
        { jp: 'へやの どあを あけます。', romaji: 'heya no doa o akemasu.', meaning: '방 문을 엽니다.' },
        { jp: 'どうぶつが すきです。', romaji: 'doubutsu ga suki desu.', meaning: '동물을 좋아합니다.' },
        { jp: 'どようびに えいがを みます。', romaji: 'doyoubi ni eiga o mimasu.', meaning: '토요일에 영화를 봅니다.' },
        { jp: 'えきは どこですか。', romaji: 'eki wa doko desu ka.', meaning: '역은 어디입니까?' },
        { jp: 'どうろを まっすぐ すすみます。', romaji: 'douro o massugu susumimasu.', meaning: '도로를 따라 똑바로 나아갑니다.' },
        { jp: 'どうも ありがとう ございます。', romaji: 'doumo arigatou gozaimasu.', meaning: '대단히 감사합니다.' },
        { jp: 'どれが いいですか。', romaji: 'dore ga ii desu ka.', meaning: '어느 것이 좋습니까?' },
        { jp: 'あまい どーなつを たべます。', romaji: 'amai doonatsu o tabemasu.', meaning: '달콤한 도넛을 먹습니다.' }
      ]
    },
    {
      id: 'ha_ba', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'ば', romaji: 'ba', meaning: '바',
      pronTip: 'は(하)에 탁점(゛)을 붙여 "바"로 발음합니다.',
      mnemonic: 'は를 쓰고 오른쪽 위에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🚌', jp: 'ばす', romaji: 'basu', meaning: '버스' },
        { emoji: '📍', jp: 'ばしょ', romaji: 'basho', meaning: '장소' },
        { emoji: '🧈', jp: 'ばたー', romaji: 'bataa', meaning: '버터' },
        { emoji: '🥊', jp: 'ばとる', romaji: 'batoru', meaning: '배틀 / 대결' },
        { emoji: '🏸', jp: 'ばどみんとん', romaji: 'badominton', meaning: '배드민턴' },
        { emoji: '🎈', jp: 'ばるーん', romaji: 'baruun', meaning: '풍선' },
        { emoji: '🥁', jp: 'ばんど', romaji: 'bando', meaning: '밴드' },
        { emoji: '🔙', jp: 'ばっく', romaji: 'bakku', meaning: '백 / 가방 / 뒤로' }
      ],
      examples: [
        { jp: 'えきまえから ばすに のります。', romaji: 'ekimae kara basu ni norimasu.', meaning: '역 앞에서 버스를 탑니다.' },
        { jp: 'あつまりの ばしょを きめます。', romaji: 'atsumari no basho o kimemasu.', meaning: '모임 장소를 정합니다.' },
        { jp: 'ぱんに ばたーを ぬります。', romaji: 'pan ni bataa o nurimasu.', meaning: '빵에 버터를 바릅니다.' },
        { jp: 'ともだちと げーむで ばとるを します。', romaji: 'tomodachi to geemu de batoru o shimasu.', meaning: '친구와 게임에서 배틀을 합니다.' },
        { jp: 'たいいくかんで ばどみんとんを します。', romaji: 'taiikukan de badominton o shimasu.', meaning: '체육관에서 배드민턴을 합니다.' },
        { jp: 'そらに ばるーんが とびます。', romaji: 'sora ni baruun ga tobimasu.', meaning: '하늘로 풍선이 날아갑니다.' },
        { jp: 'ぶんかさいで ばんどが えんそうします。', romaji: 'bunkasai de bando ga ensou shimasu.', meaning: '문화제에서 밴드가 연주합니다.' },
        { jp: 'ばっくの なかに ほんを いれます。', romaji: 'bakku no naka ni hon o iremasu.', meaning: '가방 안에 책을 넣습니다.' }
      ]
    },
    {
      id: 'ha_bi', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'び', romaji: 'bi', meaning: '비',
      pronTip: 'ひ(히)에 탁점(゛)을 붙여 "비"로 발음합니다.',
      mnemonic: 'ひ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '🏥', jp: 'びょういん', romaji: 'byouin', meaning: '병원' },
        { emoji: '🎨', jp: 'びじゅつかん', romaji: 'bijutsukan', meaning: '미술관' },
        { emoji: '🫙', jp: 'びん', romaji: 'bin', meaning: '병 / 유리병' },
        { emoji: '🤒', jp: 'びょうき', romaji: 'byouki', meaning: '병 / 질병' },
        { emoji: '✨', jp: 'びよう', romaji: 'biyou', meaning: '미용' },
        { emoji: '🎵', jp: 'びーと', romaji: 'biito', meaning: '비트 / 박자' },
        { emoji: '🏢', jp: 'びる', romaji: 'biru', meaning: '빌딩' },
        { emoji: '📹', jp: 'びでお', romaji: 'bideo', meaning: '비디오' }
      ],
      examples: [
        { jp: 'あした びょういんへ いきます。', romaji: 'ashita byouin e ikimasu.', meaning: '내일 병원에 갑니다.' },
        { jp: 'やすみの ひに びじゅつかんへ いきます。', romaji: 'yasumi no hi ni bijutsukan e ikimasu.', meaning: '쉬는 날에 미술관에 갑니다.' },
        { jp: 'みずが はいった びんを あけます。', romaji: 'mizu ga haitta bin o akemasu.', meaning: '물이 들어간 병을 엽니다.' },
        { jp: 'びょうきが よく なりました。', romaji: 'byouki ga yoku narimashita.', meaning: '병이 나았습니다.' },
        { jp: 'びようしつで かみを きります。', romaji: 'biyoushitsu de kami o kirimasu.', meaning: '미용실에서 머리를 자릅니다.' },
        { jp: 'おんがくの びーとに あわせて てを たたきます。', romaji: 'ongaku no biito ni awasete te o tatakimasu.', meaning: '음악 비트에 맞추어 박수를 칩니다.' },
        { jp: 'あの たかい びるは なんですか。', romaji: 'ano takai biru wa nan desu ka.', meaning: '저 높은 빌딩은 무엇입니까?' },
        { jp: 'きのう とった びでおを みます。', romaji: 'kinou totta bideo o mimasu.', meaning: '어제 찍은 비디오를 봅니다.' }
      ]
    },
    {
      id: 'ha_bu', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'ぶ', romaji: 'bu', meaning: '부',
      pronTip: 'ふ(후)에 탁점(゛)을 붙여 "부"로 발음합니다.',
      mnemonic: 'ふ를 쓴 뒤 오른쪽 상단에 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '📚', jp: 'ぶんがく', romaji: 'bungaku', meaning: '문학' },
        { emoji: '☀️', jp: 'ぶじ', romaji: 'buji', meaning: '무사 / 탈 없음' },
        { emoji: '🎭', jp: 'ぶたい', romaji: 'butai', meaning: '무대' },
        { emoji: '🥗', jp: 'ぶっふぇ', romaji: 'buffe', meaning: '뷔페' },
        { emoji: '🐷', jp: 'ぶたにく', romaji: 'butaniku', meaning: '돼지고기' },
        { emoji: '💨', jp: 'ぶきみ', romaji: 'bukimi', meaning: '으스스함 / 섬뜩함' },
        { emoji: '🪵', jp: 'ぶざい', romaji: 'buzai', meaning: '부재 / 목재·자재' },
        { emoji: '🔔', jp: 'ぶざー', romaji: 'buzaa', meaning: '부저' }
      ],
      examples: [
        { jp: 'にほんの ぶんがくを よみます。', romaji: 'nihon no bungaku o yomimasu.', meaning: '일본 문학을 읽습니다.' },
        { jp: 'いえに ぶじに かえりました。', romaji: 'ie ni buji ni kaerimashita.', meaning: '집에 무사히 돌아왔습니다.' },
        { jp: 'おおきな ぶたいで うたいます。', romaji: 'ookina butai de utaimasu.', meaning: '큰 무대에서 노래합니다.' },
        { jp: 'ほてるの ぶっふぇで たべます。', romaji: 'hoteru no buffe de tabemasu.', meaning: '호텔 뷔페에서 먹습니다.' },
        { jp: 'やさいと ぶたにくを いためます。', romaji: 'yasai to butaniku o itamemasu.', meaning: '채소와 돼지고기를 볶습니다.' },
        { jp: 'よるの もりは すこし ぶきみです。', romaji: 'yoru no mori wa sukoshi bukimi desu.', meaning: '밤의 숲은 조금 으스스합니다.' },
        { jp: 'あたらしい ぶざいを はこびます。', romaji: 'atarashii buzai o hakobimasu.', meaning: '새 부재를 옮깁니다.' },
        { jp: 'じかんが きたら ぶざーが なります。', romaji: 'jikan ga kitara buzaa ga narimasu.', meaning: '시간이 되면 부저가 울립니다.' }
      ]
    },
    {
      id: 'ha_be', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'べ', romaji: 'be', meaning: '베',
      pronTip: 'へ(헤)에 탁점(゛)을 붙여 "베"로 발음합니다.',
      mnemonic: 'へ를 한 획으로 그린 뒤 탁점(゛)을 붙입니다.',
      words: [
        { emoji: '🛏️', jp: 'べっど', romaji: 'beddo', meaning: '침대' },
        { emoji: '✏️', jp: 'べんきょう', romaji: 'benkyou', meaning: '공부' },
        { emoji: '🍱', jp: 'べんとう', romaji: 'bentou', meaning: '도시락' },
        { emoji: '🛎️', jp: 'べる', romaji: 'beru', meaning: '벨 / 종' },
        { emoji: '💵', jp: 'べつ', romaji: 'betsu', meaning: '별도 / 다름' },
        { emoji: '👅', jp: 'べろ', romaji: 'bero', meaning: '혀 (구어)' },
        { emoji: '🎙️', jp: 'べんろん', romaji: 'benron', meaning: '변론' },
        { emoji: '🌈', jp: 'べーる', romaji: 'beeru', meaning: '베일' }
      ],
      examples: [
        { jp: 'あたらしい べっどで ねます。', romaji: 'atarashii beddo de nemasu.', meaning: '새 침대에서 잡니다.' },
        { jp: 'まいにち にほんごを べんきょうします。', romaji: 'mainichi nihongo o benkyou shimasu.', meaning: '매일 일본어를 공부합니다.' },
        { jp: 'あさ べんとうを つくります。', romaji: 'asa bentou o tsukurimasu.', meaning: '아침에 도시락을 만듭니다.' },
        { jp: 'どあの べるを おします。', romaji: 'doa no beru o oshimasu.', meaning: '문 벨을 누릅니다.' },
        { jp: 'べつの へやに いきます。', romaji: 'betsu no heya ni ikimasu.', meaning: '다른 방으로 갑니다.' },
        { jp: 'あつい りょうりで べろを やけどしました。', romaji: 'atsui ryouri de bero o yakedo shimashita.', meaning: '뜨거운 요리에 혀를 데었습니다.' },
        { jp: 'さいばんで べんろんを します。', romaji: 'saiban de benron o shimasu.', meaning: '재판에서 변론을 합니다.' },
        { jp: 'しろい べーるを つけます。', romaji: 'shiroi beeru o tsukemasu.', meaning: '하얀 베일을 씁니다.' }
      ]
    },
    {
      id: 'ha_bo', category: 'hiragana', subType: 'dakuon', row: 'ば행(탁음)', jp: 'ぼ', romaji: 'bo', meaning: '보',
      pronTip: 'ほ(호)에 탁점(゛)을 붙여 "보"로 발음합니다.',
      mnemonic: 'ほ를 쓴 뒤 오른쪽 위에 탁점(゛)을 찍습니다.',
      words: [
        { emoji: '👒', jp: 'ぼうし', romaji: 'boushi', meaning: '모자' },
        { emoji: '📓', jp: 'ぼーるぺん', romaji: 'boorupen', meaning: '볼펜' },
        { emoji: '⚾', jp: 'ぼーる', romaji: 'booru', meaning: '공 / 볼' },
        { emoji: '🚢', jp: 'ぼーと', romaji: 'booto', meaning: '보트' },
        { emoji: '🔥', jp: 'ぼんおどり', romaji: 'bon-odori', meaning: '봉오도리 (일본 전통 춤)' },
        { emoji: '🌳', jp: 'ぼく', romaji: 'boku', meaning: '나 / 남자 (1인칭 대명사)' },
        { emoji: '🧺', jp: 'ぼっくす', romaji: 'bokkusu', meaning: '박스 / 상자' },
        { emoji: '🌊', jp: 'ぼうはてい', romaji: 'bouhatei', meaning: '방파제' }
      ],
      examples: [
        { jp: 'あかい ぼうしを かぶります。', romaji: 'akai boushi o kaburimasu.', meaning: '빨간 모자를 씁니다.' },
        { jp: 'ぼーるぺんで なまえを かきます。', romaji: 'boorupen de namae o kakimasu.', meaning: '볼펜으로 이름을 씁니다.' },
        { jp: 'こうえんで ぼーるを なげます。', romaji: 'kouen de booru o nagemasu.', meaning: '공원에서 공을 던집니다.' },
        { jp: 'うみで ぼーとに のります。', romaji: 'umi de booto ni norimasu.', meaning: '바다에서 보트를 탑니다.' },
        { jp: 'なつまつりで ぼんおどりを おどります。', romaji: 'natsumatsuri de bon-odori o odorimasu.', meaning: '여름 축제에서 봉오도리를 춥니다.' },
        { jp: 'ぼくは まいあさ こうひいを のみます。', romaji: 'boku wa maiasa kouhii o nomimasu.', meaning: '나는 매일 아침 커피를 마십니다.' },
        { jp: 'ぼっくすに にもつを いれます。', romaji: 'bokkusu ni nimotsu o iremasu.', meaning: '상자에 짐을 넣습니다.' },
        { jp: 'ぼうはていの うえを あるきます。', romaji: 'bouhatei no ue o arukimasu.', meaning: '방파제 위를 걷습니다.' }
      ]
    },

    // ==================== 2. 반탁음 (ぱ행 5자) ====================
    {
      id: 'ha_pa', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぱ', romaji: 'pa', meaning: '파',
      pronTip: 'は(하)에 반탁점(゜)을 붙여 맑게 터지는 "파"로 발음합니다.',
      mnemonic: 'は를 쓰고 오른쪽 위에 작은 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🍞', jp: 'ぱん', romaji: 'pan', meaning: '빵' },
        { emoji: '💻', jp: 'ぱそこん', romaji: 'pasokon', meaning: '컴퓨터 / 노트북' },
        { emoji: '🐼', jp: 'ぱんだ', romaji: 'panda', meaning: '판다' },
        { emoji: '🎉', jp: 'ぱーてぃー', romaji: 'paatii', meaning: '파티' },
        { emoji: '🍝', jp: 'ぱすた', romaji: 'pasuta', meaning: '파스타' },
        { emoji: '🧳', jp: 'ぱっく', romaji: 'pakku', meaning: '팩 / 배낭' },
        { emoji: '🅿️', jp: 'ぱーきんぐ', romaji: 'paakingu', meaning: '주차 / 주차장' },
        { emoji: '🍍', jp: 'ぱいなっぷる', romaji: 'painappuru', meaning: '파인애플' }
      ],
      examples: [
        { jp: 'あさに あたたかい ぱんを たべます。', romaji: 'asa ni atatakai pan o tabemasu.', meaning: '아침에 따뜻한 빵을 먹습니다.' },
        { jp: 'ぱそこんで しゃしんを みます。', romaji: 'pasokon de shashin o mimasu.', meaning: '컴퓨터로 사진을 봅니다.' },
        { jp: 'どうぶつえんで ぱんだを みます。', romaji: 'doubutsuen de panda o mimasu.', meaning: '동물원에서 판다를 봅니다.' },
        { jp: 'どようびに ともだちと ぱーてぃーを します。', romaji: 'doyoubi ni tomodachi to paatii o shimasu.', meaning: '토요일에 친구와 파티를 합니다.' },
        { jp: 'ひるごはんに ぱすたを つくります。', romaji: 'hirugohan ni pasuta o tsukurimasu.', meaning: '점심으로 파스타를 만듭니다.' },
        { jp: 'りょこうに ぱっくを もって いきます。', romaji: 'ryokou ni pakku o motte ikimasu.', meaning: '여행에 배낭을 가지고 갑니다.' },
        { jp: 'えきの ちかくに ぱーきんぐが あります。', romaji: 'eki no chikaku ni paakingu ga arimasu.', meaning: '역 근처에 주차장이 있습니다.' },
        { jp: 'あまい ぱいなっぷるを たべます。', romaji: 'amai painappuru o tabemasu.', meaning: '달콤한 파인애플을 먹습니다.' }
      ]
    },
    {
      id: 'ha_pi', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぴ', romaji: 'pi', meaning: '피',
      pronTip: 'ひ(히)에 반탁점(゜)을 붙여 "피"로 발음합니다.',
      mnemonic: 'ひ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🎹', jp: 'ぴあの', romaji: 'piano', meaning: '피아노' },
        { emoji: '🍕', jp: 'ぴざ', romaji: 'piza', meaning: '피자' },
        { emoji: '🐷', jp: 'ぴんく', romaji: 'pinku', meaning: '핑크색 / 분홍색' },
        { emoji: '🎯', jp: 'ぴったんこ', romaji: 'pittanko', meaning: '딱 맞음 / 꼭 들어맞음' },
        { emoji: '📏', jp: 'ぴったり', romaji: 'pittari', meaning: '딱 맞음 / 정확히' },
        { emoji: '✨', jp: 'ぴかぴか', romaji: 'pikapika', meaning: '반짝반짝 / 새것처럼 빛남' },
        { emoji: '🕊️', jp: 'ぴーす', romaji: 'piisu', meaning: '피스 / 평화 / 브이(V)' },
        { emoji: '💉', jp: 'ぴゅあ', romaji: 'pyua', meaning: '순수함 / 퓨어' }
      ],
      examples: [
        { jp: 'まいにち ぴあのを れんしゅうします。', romaji: 'mainichi piano o renshuu shimasu.', meaning: '매일 피아노를 연습합니다.' },
        { jp: 'よるごはんに ぴざを たべます。', romaji: 'yorugohan ni piza o tabemasu.', meaning: '저녁 식사로 피자를 먹습니다.' },
        { jp: 'ぴんくの ふくを きます。', romaji: 'pinku no fuku o kimasu.', meaning: '핑크색 옷을 입습니다.' },
        { jp: 'こたえが ぴったんこ あいました。', romaji: 'kotae ga pittanko aimashita.', meaning: '정답이 딱 맞았습니다.' },
        { jp: 'この くつは わたしに ぴったりです。', romaji: 'kono kutsu wa watashi ni pittari desu.', meaning: '이 신발은 저에게 딱 맞습니다.' },
        { jp: 'あたらしい くるまが ぴかぴか ひかります。', romaji: 'atarashii kuruma ga pikapika hikarimasu.', meaning: '새 차가 반짝반짝 빛납니다.' },
        { jp: 'しゃしんを とるとき ぴーすを します。', romaji: 'shashin o toru toki piisu o shimasu.', meaning: '사진을 찍을 때 브이(피스)를 합니다.' },
        { jp: 'ぴゅあな きもちを たいせつに します。', romaji: 'pyua na kimochi o taisetsu ni shimasu.', meaning: '순수한 마음을 소중히 합니다.' }
      ]
    },
    {
      id: 'ha_pu', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぷ', romaji: 'pu', meaning: '푸',
      pronTip: 'ふ(후)에 반탁점(゜)을 붙여 "푸"로 발음합니다.',
      mnemonic: 'ふ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🏊', jp: 'ぷーる', romaji: 'puuru', meaning: '수영장 / 풀' },
        { emoji: '🍮', jp: 'ぷりん', romaji: 'purin', meaning: '푸딩' },
        { emoji: '🎁', jp: 'ぷれぜんと', romaji: 'purezento', meaning: '선물' },
        { emoji: '🖨️', jp: 'ぷりんたー', romaji: 'purintaa', meaning: '프린터' },
        { emoji: '🪐', jp: 'ぷるーと', romaji: 'puruuto', meaning: '명왕성' },
        { emoji: '🎈', jp: 'ぷくぷく', romaji: 'pukupuku', meaning: '통통함 / 부글부글' },
        { emoji: '🅿️', jp: 'ぷらす', romaji: 'purasu', meaning: '플러스 / 더하기' },
        { emoji: '🥤', jp: 'ぷらすちっく', romaji: 'purasuchikku', meaning: '플라스틱' }
      ],
      examples: [
        { jp: 'なつやすみに ぷーるで およぎます。', romaji: 'natsuyasumi ni puuru de oyogimasu.', meaning: '여름방학에 수영장에서 수영합니다.' },
        { jp: 'おやつに あまい ぷりんを たべます。', romaji: 'oyatsu ni amai purin o tabemasu.', meaning: '간식으로 달콤한 푸딩을 먹습니다.' },
        { jp: 'たんじょうびに ぷれぜんとを もらいます。', romaji: 'tanjoubi ni purezento o moraimasu.', meaning: '생일에 선물을 받습니다.' },
        { jp: 'ぱそこんで ぷりんたーを つかいます。', romaji: 'pasokon de purintaa o tsukaimasu.', meaning: '컴퓨터로 프린터를 사용합니다.' },
        { jp: 'てんもんがくで ぷるーとについて まなびます。', romaji: 'tenmongaku de puruuto ni tsuite manabimasu.', meaning: '천문학에서 명왕성에 대해 배웁니다.' },
        { jp: 'あかちゃんの ほっぺが ぷくぷくしています。', romaji: 'akachan no hoppe ga pukupuku shite imasu.', meaning: '아기 볼이 통통합니다.' },
        { jp: 'ごに にを ぷらすします。', romaji: 'go ni ni o purasu shimasu.', meaning: '5에 2를 더합니다.' },
        { jp: 'ぷらすちっくの こっぷを あらいます。', romaji: 'purasuchikku no koppu o araimasu.', meaning: '플라스틱 컵을 씻습니다.' }
      ]
    },
    {
      id: 'ha_pe', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぺ', romaji: 'pe', meaning: '페',
      pronTip: 'へ(헤)에 반탁점(゜)을 붙여 "페"로 발음합니다.',
      mnemonic: 'へ를 쓰고 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '🖊️', jp: 'ぺん', romaji: 'pen', meaning: '펜' },
        { emoji: '🐧', jp: 'ぺんぎん', romaji: 'pengin', meaning: '펭귄' },
        { emoji: '📄', jp: 'ぺーじ', romaji: 'peeji', meaning: '페이지 / 쪽' },
        { emoji: '🖌️', jp: 'ぺんき', romaji: 'penki', meaning: '페인트' },
        { emoji: '💵', jp: 'ぺそ', romaji: 'peso', meaning: '페소 (통화 단위)' },
        { emoji: '🐾', jp: 'ぺたぺた', romaji: 'petapeta', meaning: '찰싹찰싹 / 쩍쩍 붙는 모양' },
        { emoji: '🍃', jp: 'ぺらぺら', romaji: 'perapera', meaning: '유창함 / 얇고 가벼운 모양' },
        { emoji: '😋', jp: 'ぺろり', romaji: 'perori', meaning: '싹 다 먹음 / 핥는 모양' }
      ],
      examples: [
        { jp: 'ぺんで のーとに かきます。', romaji: 'pen de nooto ni kakimasu.', meaning: '펜으로 노트에 씁니다.' },
        { jp: 'すいぞくかんで ぺんぎんを みます。', romaji: 'suizokukan de pengin o mimasu.', meaning: '수족관에서 펭귄을 봅니다.' },
        { jp: 'ほんの じゅうぺーじを ひらきます。', romaji: 'hon no juu peeji o hirakimasu.', meaning: '책 10페이지를 폅니다.' },
        { jp: 'かべに しろい ぺんきを ぬります。', romaji: 'kabe ni shiroi penki o nurimasu.', meaning: '벽에 하얀 페인트를 칠합니다.' },
        { jp: 'いっぺそは いくらですか。', romaji: 'ippeso wa ikura desu ka.', meaning: '1페소는 얼마입니까?' },
        { jp: 'てに しーるが ぺたぺた くっつきます。', romaji: 'te ni shiiru ga petapeta kuttsukimasu.', meaning: '손에 스티커가 찰싹 달라붙습니다.' },
        { jp: 'かのじょは にほんごを ぺらぺらはなします。', romaji: 'kanojo wa nihongo o perapera hanashimasu.', meaning: '그녀는 일본어를 유창하게 말합니다.' },
        { jp: 'けーきを ぺろりと たべました。', romaji: 'keeki o perori to tabemashita.', meaning: '케이크를 싹 다 먹었습니다.' }
      ]
    },
    {
      id: 'ha_po', category: 'hiragana', subType: 'handakuon', row: 'ぱ행(반탁음)', jp: 'ぽ', romaji: 'po', meaning: '포',
      pronTip: 'ほ(호)에 반탁점(゜)을 붙여 "포"로 발음합니다.',
      mnemonic: 'ほ를 쓴 뒤 오른쪽 위에 동그라미(゜)를 그립니다.',
      words: [
        { emoji: '📮', jp: 'ぽすと', romaji: 'posuto', meaning: '우체통 / 포스트' },
        { emoji: '🏐', jp: 'ぽーる', romaji: 'pooru', meaning: '폴 / 기둥 / 막대' },
        { emoji: '🍗', jp: 'ぽてと', romaji: 'poteto', meaning: '감자 / 감자튀김' },
        { emoji: '🎬', jp: 'ぽすたー', romaji: 'posutaa', meaning: '포스터' },
        { emoji: '💼', jp: 'ぽーち', romaji: 'poochi', meaning: '파우치 / 작은 주머니' },
        { emoji: '🥤', jp: 'ぽっと', romaji: 'potto', meaning: '포트 / 주전자·보온병' },
        { emoji: '🐻', jp: 'ぽちゃぽちゃ', romaji: 'pochapocha', meaning: '통통함 / 포동포동함' },
        { emoji: '🌬️', jp: 'ぽかぽか', romaji: 'pokapoka', meaning: '따뜻하고 포근함' }
      ],
      examples: [
        { jp: 'てがみを ぽすとに いれます。', romaji: 'tegami o posuto ni iremasu.', meaning: '편지를 우체통에 넣습니다.' },
        { jp: 'こうえんの ぽーるの ちかくに たちます。', romaji: 'kouen no pooru no chikaku ni tachimasu.', meaning: '공원 기둥 근처에 섭니다.' },
        { jp: 'おやつに あつい ぽてとを たべます。', romaji: 'oyatsu ni atsui poteto o tabemasu.', meaning: '간식으로 뜨거운 감자(튀김)를 먹습니다.' },
        { jp: 'へやの かべに ぽすたーを はります。', romaji: 'heya no kabe ni posutaa o harimasu.', meaning: '방 벽에 포스터를 붙입니다.' },
        { jp: 'ぽーちに かぎを いれます。', romaji: 'poochi ni kagi o iremasu.', meaning: '파우치에 열쇠를 넣습니다.' },
        { jp: 'ぽっとから おちゃを つぎます。', romaji: 'potto kara ocha o tsugimasu.', meaning: '포트에서 차를 따릅니다.' },
        { jp: 'ねこが ぽちゃぽちゃして かわいいです。', romaji: 'neko ga pochapocha shite kawaii desu.', meaning: '고양이가 포동포동해서 귀엽습니다.' },
        { jp: 'はるの ひざしで ぽかぽかします。', romaji: 'haru no hizashi de pokapoka shimasu.', meaning: '봄 햇살에 따뜻하고 포근합니다.' }
      ]
    },

    // ==================== 3. 요음 (い단 + 작은 ゃ/ゅ/ょ) ====================
    {
      id: 'ha_kya', category: 'hiragana', subType: 'yoon', row: 'きゃ행(요음)', jp: 'きゃ', romaji: 'kya', meaning: '캬',
      pronTip: 'き와 작은 ゃ를 한 박자로 합쳐 "캬"라고 발음합니다.',
      mnemonic: 'き를 정상 크기로 쓰고 오른쪽 아래에 작은 ゃ를 붙입니다.',
      words: [
        { emoji: '🙋', jp: 'おきゃくさま', romaji: 'okyakusama', meaning: '손님 / 고객님' },
        { emoji: '🥬', jp: 'きゃべつ', romaji: 'kyabetsu', meaning: '양배추' },
        { emoji: '🍬', jp: 'きゃんでぃー', romaji: 'kyandii', meaning: '캔디 / 사탕' },
        { emoji: '🏃', jp: 'きゃっち', romaji: 'kyacchi', meaning: '캐치 / 잡기' }
      ],
      examples: [
        { jp: 'おきゃくさまが たくさん きました。', romaji: 'okyakusama ga takusan kimashita.', meaning: '손님이 많이 왔습니다.' },
        { jp: 'さらだに きゃべつを いれます。', romaji: 'sarada ni kyabetsu o iremasu.', meaning: '샐러드에 양배추를 넣습니다.' },
        { jp: 'あまい きゃんでぃーを たべます。', romaji: 'amai kyandii o tabemasu.', meaning: '달콤한 캔디를 먹습니다.' },
        { jp: 'こうえんで ぼーるを きゃっちします。', romaji: 'kouen de booru o kyacchi shimasu.', meaning: '공원에서 공을 캐치합니다.' }
      ]
    },
    {
      id: 'ha_kyu', category: 'hiragana', subType: 'yoon', row: 'きゃ행(요음)', jp: 'きゅ', romaji: 'kyu', meaning: '큐',
      pronTip: 'き + 작은 ゅ를 한 박자로 합쳐 "큐"라고 발음합니다.',
      mnemonic: 'き 뒤에 작은 ゅ를 오른쪽 아래에 맞춰 씁니다.',
      words: [
        { emoji: '🚄', jp: 'きゅうこう', romaji: 'kyuukou', meaning: '급행 (열차)' },
        { emoji: '🥒', jp: 'きゅうり', romaji: 'kyuuri', meaning: '오이' },
        { emoji: '🏫', jp: 'きゅうけい', romaji: 'kyuukei', meaning: '휴식 / 쉬는 시간' },
        { emoji: '💡', jp: 'きゅうりょう', romaji: 'kyuuryou', meaning: '급료 / 월급' },
        { emoji: '🧸', jp: 'きゅーと', romaji: 'kyuuto', meaning: '큐트 / 귀여움' },
        { emoji: '🚑', jp: 'きゅうきゅうしゃ', romaji: 'kyuukyuusha', meaning: '구급차' }
      ],
      examples: [
        { jp: 'きゅうこうでんしゃに のります。', romaji: 'kyuukou densha ni norimasu.', meaning: '급행 전철을 탑니다.' },
        { jp: 'さらだに きゅうりを いれます。', romaji: 'sarada ni kyuuri o iremasu.', meaning: '샐러드에 오이를 넣습니다.' },
        { jp: 'じゅっぷんかん きゅうけいします。', romaji: 'juppun kan kyuukei shimasu.', meaning: '10분간 휴식합니다.' },
        { jp: 'まいつき きゅうりょうを もらいます。', romaji: 'maitsuki kyuuryou o moraimasu.', meaning: '매달 급료를 받습니다.' },
        { jp: 'きゅーとな ぬいぐるみを かいます。', romaji: 'kyuuto na nuigurumi o kaimasu.', meaning: '큐트한 인형을 삽니다.' },
        { jp: 'きゅうきゅうしゃが とおります。', romaji: 'kyuukyuusha ga toorimasu.', meaning: '구급차가 지나갑니다.' }
      ]
    },
    {
      id: 'ha_kyo', category: 'hiragana', subType: 'yoon', row: 'きゃ행(요음)', jp: 'きょ', romaji: 'kyo', meaning: '쿄',
      pronTip: 'き + 작은 ょ를 합쳐 "쿄"라고 발음합니다.',
      mnemonic: 'き 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🏫', jp: 'きょうしつ', romaji: 'kyoushitsu', meaning: '교실' },
        { emoji: '📅', jp: 'きょう', romaji: 'kyou', meaning: '오늘' },
        { emoji: '🏮', jp: 'きょうと', romaji: 'kyouto', meaning: '교토' },
        { emoji: '🎵', jp: 'きょく', romaji: 'kyoku', meaning: '곡 / 노래' },
        
        { emoji: '💪', jp: 'きょうりょく', romaji: 'kyouryoku', meaning: '협력' }
      ],
      examples: [
        { jp: 'きょうしつで せんせいの はなしを ききます。', romaji: 'kyoushitsu de sensei no hanashi o kikimasu.', meaning: '교실에서 선생님의 이야기를 듣습니다.' },
        { jp: 'きょうは てんきが いいです。', romaji: 'kyou wa tenki ga ii desu.', meaning: '오늘은 날씨가 좋습니다.' },
        { jp: 'きょうとに りょこうに いきます。', romaji: 'kyouto ni ryokou ni ikimasu.', meaning: '교토로 여행을 갑니다.' },
        { jp: 'あたらしい きょくを ききます。', romaji: 'atarashii kyoku o kikimasu.', meaning: '새 곡을 듣습니다.' },
        { jp: 'みんなで ちからを あわせて きょうりょくします。', romaji: 'minna de chikara o awasete kyouryoku shimasu.', meaning: '다 함께 힘을 합쳐 협력합니다.' }
      ]
    },
    {
      id: 'ha_sha', category: 'hiragana', subType: 'yoon', row: 'しゃ행(요음)', jp: 'しゃ', romaji: 'sha', meaning: '샤',
      pronTip: 'し + 작은 ゃ를 합쳐 "샤"라고 발음합니다.',
      mnemonic: 'し 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '📷', jp: 'しゃしん', romaji: 'shashin', meaning: '사진' },
        { emoji: '🚗', jp: 'しゃしんき', romaji: 'shashinki', meaning: '사진기 / 카메라' },
        { emoji: '👕', jp: 'しゃつ', romaji: 'shatsu', meaning: '셔츠' },
        { emoji: '🚿', jp: 'しゃわー', romaji: 'shawaa', meaning: '샤워' },
        { emoji: '🏢', jp: 'かいしゃ', romaji: 'kaisha', meaning: '회사' },
        { emoji: '🚲', jp: 'じてんしゃ', romaji: 'jitensha', meaning: '자전거' },
        
        { emoji: '🌸', jp: 'おしゃべり', romaji: 'oshaberi', meaning: '수다 / 잡담' }
      ],
      examples: [
        { jp: 'りょこうで しゃしんを とります。', romaji: 'ryokou de shashin o torimasu.', meaning: '여행에서 사진을 찍습니다.' },
        { jp: 'あたらしい しゃしんきを かいます。', romaji: 'atarashii shashinki o kaimasu.', meaning: '새 사진기를 삽니다.' },
        { jp: 'しろい しゃつを きます。', romaji: 'shiroi shatsu o kimasu.', meaning: '하얀 셔츠를 입습니다.' },
        { jp: 'よる しゃわーを あびます。', romaji: 'yoru shawaa o abimasu.', meaning: '밤에 샤워를 합니다.' },
        { jp: 'でんしゃで かいしゃに いきます。', romaji: 'densha de kaisha ni ikimasu.', meaning: '전철로 회사에 갑니다.' },
        { jp: 'じてんしゃで がっこうに いきます。', romaji: 'jitensha de gakkou ni ikimasu.', meaning: '자전거로 학교에 갑니다.' },
        { jp: 'かふぇで ともだちと おしゃべりします。', romaji: 'kafe de tomodachi to oshaberi shimasu.', meaning: '카페에서 친구와 수다를 떱니다.' }
      ]
    },
    {
      id: 'ha_shu', category: 'hiragana', subType: 'yoon', row: 'しゃ행(요음)', jp: 'しゅ', romaji: 'shu', meaning: '슈',
      pronTip: 'し + 작은 ゅ를 합쳐 "슈"라고 발음합니다.',
      mnemonic: 'し 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        
        
        { emoji: '📚', jp: 'しゅくだい', romaji: 'shukudai', meaning: '숙제' },
        
        { emoji: '🍵', jp: 'しゅみ', romaji: 'shumi', meaning: '취미' },
        { emoji: '🚆', jp: 'しゅうでん', romaji: 'shuuden', meaning: '막차' },
        
        { emoji: '🎓', jp: 'しゅうぎょう', romaji: 'shuugyou', meaning: '수업 종료 / 수료' }
      ],
      examples: [
        
        
        { jp: 'いえで しゅくだいを します。', romaji: 'ie de shukudai o shimasu.', meaning: '집에서 숙제를 합니다.' },
        
        { jp: 'わたしの しゅみは りょうりです。', romaji: 'watashi no shumi wa ryouri desu.', meaning: '제 취미는 요리입니다.' },
        { jp: 'しゅうでんに まにあいました。', romaji: 'shuuden ni maniaimashita.', meaning: '막차에 제시간에 탔습니다.' },
        
        { jp: 'きょう じゅぎょうが しゅうぎょうします。', romaji: 'kyou jugyou ga shuugyou shimasu.', meaning: '오늘 수업이 종료됩니다.' }
      ]
    },
    {
      id: 'ha_sho', category: 'hiragana', subType: 'yoon', row: 'しゃ행(요음)', jp: 'しょ', romaji: 'sho', meaning: '쇼',
      pronTip: 'し + 작은 ょ를 합쳐 "쇼"라고 발음합니다.',
      mnemonic: 'し 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🍽️', jp: 'しょくじ', romaji: 'shokuji', meaning: '식사' },
        { emoji: '📖', jp: 'しょうせつ', romaji: 'shousetsu', meaning: '소설' },
        { emoji: '🖼️', jp: 'しょうかい', romaji: 'shoukai', meaning: '소개' },
        { emoji: '🏪', jp: 'しょくどう', romaji: 'shokudou', meaning: '식당' },
        { emoji: '🧯', jp: 'しょうぼうしゃ', romaji: 'shoubousha', meaning: '소방차' },
        { emoji: '🎫', jp: 'しょうたい', romaji: 'shoutaijou', meaning: '초대' }
      ],
      examples: [
        { jp: 'かぞくと いっしょに しょくじを します。', romaji: 'kazoku to issho ni shokuji o shimasu.', meaning: '가족과 함께 식사를 합니다.' },
        { jp: 'よる しょうせつを よみます。', romaji: 'yoru shousetsu o yomimasu.', meaning: '밤에 소설을 읽습니다.' },
        { jp: 'ともだちに せんせいを しょうかいします。', romaji: 'tomodachi ni sensei o shoukai shimasu.', meaning: '친구에게 선생님을 소개합니다.' },
        { jp: 'がっこうの しょくどうで ひるごはんを たべます。', romaji: 'gakkou no shokudou de hirugohan o tabemasu.', meaning: '학교 식당에서 점심을 먹습니다.' },
        { jp: 'まちで しょうぼうしゃを みます。', romaji: 'machi de shoubousha o mimasu.', meaning: '거리에서 소방차를 봅니다.' },
        { jp: 'えきの ちかくの しょてんに いきます。', romaji: 'eki no chikaku no shoten ni ikimasu.', meaning: '역 근처 서점에 갑니다.' },
        { jp: 'ともだちに しょうたいじょうを おくります。', romaji: 'tomodachi ni shoutaijou o okurimasu.', meaning: '친구에게 초대장을 보냅니다.' }
      ]
    },
    {
      id: 'ha_cha', category: 'hiragana', subType: 'yoon', row: 'ちゃ행(요음)', jp: 'ちゃ', romaji: 'cha', meaning: '챠',
      pronTip: 'ち + 작은 ゃ를 합쳐 "챠"라고 발음합니다.',
      mnemonic: 'ち 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '🍵', jp: 'おちゃ', romaji: 'ocha', meaning: '차 (녹차·우롱차 등)' },
        { emoji: '🌂', jp: 'かさにちゃ', romaji: 'kasa ni cha', meaning: '우산 차 (비 오는 날 차)' },
        { emoji: '🧸', jp: 'おもちゃ', romaji: 'omocha', meaning: '장난감' },
        { emoji: '🚴', jp: 'じてんしゃ', romaji: 'jitensha', meaning: '자전거' },
        { emoji: '🍰', jp: 'こうちゃ', romaji: 'koucha', meaning: '홍차' },
        { emoji: '📺', jp: 'ちゃねる', romaji: 'chaneru', meaning: '채널' },
        { emoji: '🥣', jp: 'ちゃわん', romaji: 'chawan', meaning: '밥그릇 / 찻잔' },
        { emoji: '🎉', jp: 'ちゃれんじ', romaji: 'charenji', meaning: '챌린지 / 도전' }
      ],
      examples: [
        { jp: 'あたたかい おちゃを のみます。', romaji: 'atatakai ocha o nomimasu.', meaning: '따뜻한 차를 마십니다.' },
        { jp: 'あめの ひに かさにちゃを します。', romaji: 'ame no hi ni kasa ni cha o shimasu.', meaning: '비 오는 날에 우산 차를 합니다.' },
        { jp: 'こどもが おもちゃで あそびます。', romaji: 'kodomo ga omocha de asobimasu.', meaning: '아이가 장난감으로 놉니다.' },
        { jp: 'じてんしゃで こうえんに いきます。', romaji: 'jitensha de kouen ni ikimasu.', meaning: '자전거로 공원에 갑니다.' },
        { jp: 'おやつに こうちゃを のみます。', romaji: 'oyatsu ni koucha o nomimasu.', meaning: '간식으로 홍차를 마십니다.' },
        { jp: 'てれびの ちゃねるを かえます。', romaji: 'terebi no chaneru o kaemasu.', meaning: 'TV 채널을 바꿉니다.' },
        { jp: 'ちゃわんに ごはんを いれます。', romaji: 'chawan ni gohan o iremasu.', meaning: '밥그릇에 밥을 담습니다.' },
        { jp: 'あたらしい ことに ちゃれんじします。', romaji: 'atarashii koto ni charenji shimasu.', meaning: '새로운 일에 도전합니다.' }
      ]
    },
    {
      id: 'ha_chu', category: 'hiragana', subType: 'yoon', row: 'ちゃ행(요음)', jp: 'ちゅ', romaji: 'chu', meaning: '츄',
      pronTip: 'ち + 작은 ゅ를 합쳐 "츄"라고 발음합니다.',
      mnemonic: 'ち 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🍱', jp: 'ちゅうしょく', romaji: 'chuushoku', meaning: '중식 / 점심 식사' },
        { emoji: '🚇', jp: 'ちゅうおうせん', romaji: 'chuuousen', meaning: '중앙선' },
        { emoji: '🎓', jp: 'ちゅうがっこう', romaji: 'chuugakkou', meaning: '중학교' },
        { emoji: '📝', jp: 'ちゅうい', romaji: 'chuui', meaning: '주의 / 조심' },
        { emoji: '🔄', jp: 'ちゅうこ', romaji: 'chuuko', meaning: '중고' },
        { emoji: '🏥', jp: 'ちゅうしゃ', romaji: 'chuusha', meaning: '주사' },
        { emoji: '⏸️', jp: 'ちゅうだん', romaji: 'chuudan', meaning: '중단 / 멈춤' }
      ],
      examples: [
        
        { jp: 'ひるに ちゅうしょくを たべます。', romaji: 'hiru ni chuushoku o tabemasu.', meaning: '낮에 점심 식사를 합니다.' },
        { jp: 'ちゅうおうせんで まちへ いきます。', romaji: 'chuuousen de machi e ikimasu.', meaning: '중앙선으로 시내에 갑니다.' },
        { jp: 'ちゅうがっこうに かよいます。', romaji: 'chuugakkou ni kayoimasu.', meaning: '중학교에 다닙니다.' },
        { jp: 'くるまに ちゅういして あるきます。', romaji: 'kuruma ni chuui shite arukimasu.', meaning: '차를 조심하며 걷습니다.' },
        { jp: 'ちゅうこの じてんしゃを かいます。', romaji: 'chuuko no jitensha o kaimasu.', meaning: '중고 자전거를 삽니다.' },
        { jp: 'びょういんで ちゅうしゃを うちます。', romaji: 'byouin de chuusha o uchimasu.', meaning: '병원에서 주사를 맞습니다.' },
        { jp: 'げーむを いったん ちゅうだんします。', romaji: 'geemu o ittan chuudan shimasu.', meaning: '게임을 잠시 중단합니다.' }
      ]
    },
    {
      id: 'ha_cho', category: 'hiragana', subType: 'yoon', row: 'ちゃ행(요음)', jp: 'ちょ', romaji: 'cho', meaning: '쵸',
      pronTip: 'ち + 작은 ょ를 합쳐 "쵸"라고 발음합니다.',
      mnemonic: 'ち 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🦋', jp: 'ちょうちょ', romaji: 'choucho', meaning: '나비' },
        { emoji: '🍫', jp: 'ちょこれーと', romaji: 'chokoreeto', meaning: '초콜릿' },
        { emoji: '⏰', jp: 'ちょっと', romaji: 'chotto', meaning: '조금 / 잠깐' },
        { emoji: '🔪', jp: 'ちょうり', romaji: 'chouri', meaning: '조리 / 요리 준비' },
        { emoji: '🎙️', jp: 'ちょうさ', romaji: 'chousa', meaning: '조사' },
      ],
      examples: [
        { jp: 'はなの まわりに ちょうちょが とびます。', romaji: 'hana no mawari ni choucho ga tobimasu.', meaning: '꽃 주변에 나비가 납니다.' },
        { jp: 'あまい ちょこれーとを たべます。', romaji: 'amai chokoreeto o tabemasu.', meaning: '달콤한 초콜릿을 먹습니다.' },
        { jp: 'ちょっと やすみます。', romaji: 'chotto yasumimasu.', meaning: '잠깐 쉽니다.' },
        { jp: 'きっちんで やさいを ちょうりします。', romaji: 'kicchin de yasai o chouri shimasu.', meaning: '주방에서 채소를 조리합니다.' },
        { jp: 'でんたーを ちょうさします。', romaji: 'deeta o chousa shimasu.', meaning: '데이터를 조사합니다.' }
      ]
    },
    {
      id: 'ha_nya', category: 'hiragana', subType: 'yoon', row: 'にゃ행(요음)', jp: 'にゃ', romaji: 'nya', meaning: '냐',
      pronTip: 'に + 작은 ゃ를 합쳐 "냐"라고 발음합니다.',
      mnemonic: 'に 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '🍶', jp: 'こんにゃく', romaji: 'konnyaku', meaning: '곤약' },
      ],
      examples: [
        { jp: 'なべに こんにゃくを いれます。', romaji: 'nabe ni konnyaku o iremasu.', meaning: '냄비에 곤약을 넣습니다.' },
      ]
    },
    {
      id: 'ha_nyu', category: 'hiragana', subType: 'yoon', row: 'にゃ행(요음)', jp: 'にゅ', romaji: 'nyu', meaning: '뉴',
      pronTip: 'に + 작은 ゅ를 합쳐 "뉴"라고 발음합니다.',
      mnemonic: 'に 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🐮', jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: '우유' },
        { emoji: '🆕', jp: 'にゅーす', romaji: 'nyuusu', meaning: '뉴스' },
        { emoji: '🚪', jp: 'にゅうがく', romaji: 'nyuugaku', meaning: '입학' },
        { emoji: '🏥', jp: 'にゅういん', romaji: 'nyuuin', meaning: '입원' }
      ],
      examples: [
        { jp: 'あさ ぎゅうにゅうを のみます。', romaji: 'asa gyuunyuu o nomimasu.', meaning: '아침에 우유를 마십니다.' },
        { jp: 'てれびで にゅーすを みます。', romaji: 'terebi de nyuusu o mimasu.', meaning: 'TV로 뉴스를 봅니다.' },
        { jp: 'はるに だいがくへ にゅうがくします。', romaji: 'haru ni daigaku e nyuugaku shimasu.', meaning: '봄에 대학교에 입학합니다.' },
        { jp: 'ともだちが びょういんに にゅういんしました。', romaji: 'tomodachi ga byouin ni nyuuin shimashita.', meaning: '친구가 병원에 입원했습니다.' }
        
      ]
    },
    {
      id: 'ha_nyo', category: 'hiragana', subType: 'yoon', row: 'にゃ행(요음)', jp: 'にょ', romaji: 'nyo', meaning: '뇨',
      pronTip: 'に + 작은 ょ를 합쳐 "뇨"라고 발음합니다.',
      mnemonic: 'に 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
           { emoji: '🌱', jp: 'にょきにょき', romaji: 'nyokinyoki', meaning: '쑥쑥 (싹·죽순 등이 자라는 모양)' }
      ],
      examples: [
        { jp: 'たけのこが にょきにょき はえてきます。', romaji: 'takenoko ga nyokinyoki haete kimasu.', meaning: '죽순이 쑥쑥 자라납니다.' }
      ]
    },
    {
      id: 'ha_hya', category: 'hiragana', subType: 'yoon', row: 'ひゃ행(요음)', jp: 'ひゃ', romaji: 'hya', meaning: '햐',
      pronTip: 'ひ + 작은 ゃ를 합쳐 "햐"라고 발음합니다.',
      mnemonic: 'ひ 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '💯', jp: 'ひゃく', romaji: 'hyaku', meaning: '백 (100)' },
        { emoji: '📖', jp: 'ひゃっかじてん', romaji: 'hyakkajiten', meaning: '백과사전' },
        { emoji: '💯', jp: 'ひゃくてん', romaji: 'hyakuten', meaning: '백점' },
        { emoji: '💴', jp: 'ひゃくえん', romaji: 'hyakuen', meaning: '백 엔' },
        { emoji: '1️⃣', jp: 'ひゃくばん', romaji: 'hyakuban', meaning: '백 번' }
      ],
      examples: [
        { jp: 'あつい ひが ひゃくにち つづきます。', romaji: 'atsui hi ga hyakunichi tsuzukimasu.', meaning: '더운 날이 백 일 계속됩니다.' },
        { jp: 'えきの ちかくの ひゃっかてんに いきます。', romaji: 'eki no chikaku no hyakkaten ni ikimasu.', meaning: '역 근처 백화점에 갑니다.' },
        { jp: 'ひゃっかじてんで ことばを しらべます。', romaji: 'hyakkajiten de kotoba o shirabemasu.', meaning: '백과사전으로 단어를 찾아봅니다.' },
        { jp: 'てすとで ひゃくてんを とりました。', romaji: 'tesuto de hyakuten o torimashita.', meaning: '시험에서 백점을 받았습니다.' },
        { jp: 'ひゃくえんで おかしを かいます。', romaji: 'hyakuen de okashi o kaimasu.', meaning: '백 엔으로 과자를 삽니다.' },
        { jp: 'ひゃくばんの ばすに のります。', romaji: 'hyakuban no basu ni norimasu.', meaning: '백 번 버스를 탑니다.' },
        { jp: 'しょうがつに ひゃくにんいっしゅで あそびます。', romaji: 'shougatsu ni hyakunin isshu de asobimasu.', meaning: '정월에 백인일수로 놉니다.' }
      ]
    },
    {
      id: 'ha_hyu', category: 'hiragana', subType: 'yoon', row: 'ひゃ행(요음)', jp: 'ひゅ', romaji: 'hyu', meaning: '휴',
      pronTip: 'ひ + 작은 ゅ를 합쳐 "휴"라고 발음합니다.',
      mnemonic: 'ひ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '💧', jp: 'きゅうしゅう', romaji: 'kyuushuu', meaning: '규슈 / 흡수' }
        
      ],
      examples: [
        
        { jp: 'きゅうしゅうに りょこうに いきます。', romaji: 'kyuushuu ni ryokou ni ikimasu.', meaning: '규슈로 여행을 갑니다.' }
        
      ]
    },
    {
      id: 'ha_hyo', category: 'hiragana', subType: 'yoon', row: 'ひゃ행(요음)', jp: 'ひょ', romaji: 'hyo', meaning: '효',
      pronTip: 'ひ + 작은 ょ를 합쳐 "효"라고 발음합니다.',
      mnemonic: 'ひ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '📊', jp: 'ひょう', romaji: 'hyou', meaning: '표 / 우박' },
        { emoji: '🐆', jp: 'ひょう', romaji: 'hyou', meaning: '표범' },
        { emoji: '🧊', jp: 'ひょうが', romaji: 'hyouga', meaning: '빙하' },
        { emoji: '📝', jp: 'ひょうか', romaji: 'hyouka', meaning: '평가' },
        { emoji: '🎭', jp: 'ひょうげん', romaji: 'hyougen', meaning: '표현' },
        { emoji: '😊', jp: 'ひょうじょう', romaji: 'hyoujou', meaning: '표정' },
        { emoji: '🏷️', jp: 'ひょうじ', romaji: 'hyouji', meaning: '표시' },
        { emoji: '🗺️', jp: 'ひょうちず', romaji: 'hyouchizu', meaning: '표지 / 표지 지도' }
      ],
      examples: [
        { jp: 'ぐらふの ひょうを みます。', romaji: 'gurafu no hyou o mimasu.', meaning: '그래프의 표를 봅니다.' },
        { jp: 'どうぶつえんで ひょうを みます。', romaji: 'doubutsuen de hyou o mimasu.', meaning: '동물원에서 표범을 봅니다.' },
        { jp: 'さむい ところに ひょうがが あります。', romaji: 'samui tokoro ni hyouga ga arimasu.', meaning: '추운 곳에 빙하가 있습니다.' },
        { jp: 'さくひんを ひょうかします。', romaji: 'sakuhin o hyouka shimasu.', meaning: '작품을 평가합니다.' },
        { jp: 'きもちを ことばで ひょうげんします。', romaji: 'kimochi o kotoba de hyougen shimasu.', meaning: '기분을 말로 표현합니다.' },
        { jp: 'あかるい ひょうじょうで はなします。', romaji: 'akarui hyoujou de hanashimasu.', meaning: '밝은 표정으로 이야기합니다.' },
        { jp: 'がめんに もじが ひょうじされます。', romaji: 'gamen ni moji ga hyouji saremasu.', meaning: '화면에 글자가 표시됩니다.' },
        { jp: 'ほんの ひょうちずを みます。', romaji: 'hon no hyouchizu o mimasu.', meaning: '책의 표지 지도를 봅니다.' }
      ]
    },
    {
      id: 'ha_mya', category: 'hiragana', subType: 'yoon', row: 'みゃ행(요음)', jp: 'みゃ', romaji: 'mya', meaning: '먀',
      pronTip: 'み + 작은 ゃ를 합쳐 "먀"라고 발음합니다.',
      mnemonic: 'み 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        
        { emoji: '🌟', jp: 'みゃく', romaji: 'myaku', meaning: '맥 / 맥박' },
        { emoji: '🩺', jp: 'みゃくはく', romaji: 'myakuhaku', meaning: '맥박' }
      ],
      examples: [
        { jp: 'てくびで みゃくを かぞえます。', romaji: 'tekubi de myaku o kazoemasu.', meaning: '손목에서 맥을 셉니다.' },
        { jp: 'うんどうの あとに みゃくはくが はやくなります。', romaji: 'undou no ato ni myakuhaku ga hayaku narimasu.', meaning: '운동 후에 맥박이 빨라집니다.' }
      ]
    },
    {
      id: 'ha_myu', category: 'hiragana', subType: 'yoon', row: 'みゃ행(요음)', jp: 'みゅ', romaji: 'myu', meaning: '뮤',
      pronTip: 'み + 작은 ゅ를 합쳐 "뮤"라고 발음합니다.',
      mnemonic: 'み 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🎵', jp: 'みゅーじっく', romaji: 'myuujikku', meaning: '뮤직 / 음악' }
        { emoji: '📻', jp: 'みゅーと', romaji: 'myuuto', meaning: '뮤트 / 음소거' },
        { emoji: '🎶', jp: 'みゅーじかる', romaji: 'myuujikaru', meaning: '뮤지컬' }
      ],
      examples: [
        { jp: 'へやで みゅーじっくを ききます。', romaji: 'heya de myuujikku o kikimasu.', meaning: '방에서 음악을 듣습니다.' },
        { jp: 'かいぎちゅうに まいくを みゅーとに します。', romaji: 'kaigi chuu ni maiku o myuuto ni shimasu.', meaning: '회의 중에 마이크를 음소거로 합니다.' },
        { jp: 'げきじょうで みゅーじかるを みます。', romaji: 'gekijou de myuujikaru o mimasu.', meaning: '극장에서 뮤지컬을 봅니다.' }
      ]
    },
    {
      id: 'ha_myo', category: 'hiragana', subType: 'yoon', row: 'みゃ행(요음)', jp: 'みょ', romaji: 'myo', meaning: '묘',
      pronTip: 'み + 작은 ょ를 합쳐 "묘"라고 발음합니다.',
      mnemonic: 'み 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '👀', jp: 'みょう', romaji: 'myou', meaning: '묘하다 / 기묘하다' },
      ],
      examples: [
        { jp: 'みょうじを おしえて ください。', romaji: 'myouji o oshiete kudasai.', meaning: '성씨를 알려 주세요.' }
      ]
    },
    {
      id: 'ha_rya', category: 'hiragana', subType: 'yoon', row: 'りゃ행(요음)', jp: 'りゃ', romaji: 'rya', meaning: '랴',
      pronTip: 'り + 작은 ゃ를 합쳐 "랴"라고 발음합니다.',
      mnemonic: 'り 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '✂️', jp: 'りゃく', romaji: 'ryaku', meaning: '생략 / 약어' },
        { emoji: '📝', jp: 'しょうりゃく', romaji: 'shouryaku', meaning: '생략' }
      ],
      examples: [
        { jp: 'ながい なまえを りゃくして よびます。', romaji: 'nagai namae o ryakushite yobimasu.', meaning: '긴 이름을 줄여서 부릅니다.' },
        { jp: 'この ぶんしょうの せつめいを しょうりゃくします。', romaji: 'kono bunshou no setsumei o shouryaku shimasu.', meaning: '이 문장의 설명을 생략합니다.' }
      ]
    },
    {
      id: 'ha_ryu', category: 'hiragana', subType: 'yoon', row: 'りゃ행(요음)', jp: 'りゅ', romaji: 'ryu', meaning: '류',
      pronTip: 'り + 작은 ゅ를 합쳐 "류"라고 발음합니다.',
      mnemonic: 'り 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '✈️', jp: 'りゅうがく', romaji: 'ryuugaku', meaning: '유학' },
        { emoji: '🐉', jp: 'りゅう', romaji: 'ryuu', meaning: '용' },
        { emoji: '👗', jp: 'りゅうこう', romaji: 'ryuukou', meaning: '유행' }
      ],
      examples: [
        { jp: 'らいねん にほんへ りゅうがくします。', romaji: 'rainen nihon e ryuugaku shimasu.', meaning: '내년에 일본으로 유학 갑니다.' },
        { jp: 'えほんの なかに りゅうが でてきます。', romaji: 'ehon no naka ni ryuu ga detekimasu.', meaning: '그림책 속에 용이 등장합니다.' },
        { jp: 'この ふくは いま りゅうこうしています。', romaji: 'kono fuku wa ima ryuukou shite imasu.', meaning: '이 옷은 지금 유행하고 있습니다.' }
      ]
    },
    {
      id: 'ha_ryo', category: 'hiragana', subType: 'yoon', row: 'りゃ행(요음)', jp: 'りょ', romaji: 'ryo', meaning: '료',
      pronTip: 'り + 작은 ょ를 합쳐 "료"라고 발음합니다.',
      mnemonic: 'り 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '✈️', jp: 'りょこう', romaji: 'ryokou', meaning: '여행' },
        { emoji: '🍳', jp: 'りょうり', romaji: 'ryouri', meaning: '요리' }
      ],
      examples: [
        { jp: 'りょうりを つくります。', romaji: 'ryouri o tsukurimasu.', meaning: '요리를 만듭니다.' }
      ]
    },
    {
      id: 'ha_gya', category: 'hiragana', subType: 'yoon', row: 'ぎゃ행(탁음요음)', jp: 'ぎゃ', romaji: 'gya', meaning: '갸',
      pronTip: 'ぎ + 작은 ゃ를 합쳐 "갸"라고 발음합니다.',
      mnemonic: 'ぎ를 쓰고 오른쪽 아래에 작은 ゃ를 붙입니다.',
      words: [
        { emoji: '🔄', jp: 'ぎゃく', romaji: 'gyaku', meaning: '반대(역)' }
      ],
      examples: [
        { jp: 'ぎゃくの ほうこうです。', romaji: 'gyaku no houkou desu.', meaning: '반대 방향입니다.' }
      ]
    },
    {
      id: 'ha_gyu', category: 'hiragana', subType: 'yoon', row: 'ぎゃ행(탁음요음)', jp: 'ぎゅ', romaji: 'gyu', meaning: '규',
      pronTip: 'ぎ + 작은 ゅ를 합쳐 "규"라고 발음합니다.',
      mnemonic: 'ぎ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🥩', jp: 'ぎゅうにく', romaji: 'gyuuniku', meaning: '소고기' }
      ],
      examples: [
        { jp: 'ぎゅうにくが おいしいです。', romaji: 'gyuuniku ga oishii desu.', meaning: '소고기가 맛있습니다.' }
      ]
    },
    {
      id: 'ha_gyo', category: 'hiragana', subType: 'yoon', row: 'ぎゃ행(탁음요음)', jp: 'ぎょ', romaji: 'gyo', meaning: '교',
      pronTip: 'ぎ + 작은 ょ를 합쳐 "교"라고 발음합니다.',
      mnemonic: 'ぎ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🥟', jp: 'ぎょうざ', romaji: 'gyouza', meaning: '만두(교자)' },
        { emoji: '🐠', jp: 'きんぎょ', romaji: 'kingyo', meaning: '금붕어' }
      ],
      examples: [
        { jp: 'ぎょうざを たべます。', romaji: 'gyouza o tabemasu.', meaning: '만두를 먹습니다.' }
      ]
    },
    {
      id: 'ha_ja', category: 'hiragana', subType: 'yoon', row: 'じゃ행(탁음요음)', jp: 'じゃ', romaji: 'ja', meaning: '쟈',
      pronTip: 'じ + 작은 ゃ를 합쳐 "쟈"라고 발음합니다.',
      mnemonic: 'じ 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '🥔', jp: 'じゃがいも', romaji: 'jagaimo', meaning: '감자' },
        { emoji: '👋', jp: 'じゃあね', romaji: 'jaa ne', meaning: '그럼 안녕' }
      ],
      examples: [
        { jp: 'じゃがいもを かいます。', romaji: 'jagaimo o kaimasu.', meaning: '감자를 삽니다.' }
      ]
    },
    {
      id: 'ha_ju', category: 'hiragana', subType: 'yoon', row: 'じゃ행(탁음요음)', jp: 'じゅ', romaji: 'ju', meaning: '쥬',
      pronTip: 'じ + 작은 ゅ를 합쳐 "쥬"라고 발음합니다.',
      mnemonic: 'じ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🏫', jp: 'じゅぎょう', romaji: 'jugyou', meaning: '수업' },
        { emoji: '🧃', jp: 'じゅーす', romaji: 'juusu', meaning: '주스' }
      ],
      examples: [
        { jp: 'じゅぎょうが はじまります。', romaji: 'jugyou ga hajimarimasu.', meaning: '수업이 시작됩니다.' }
      ]
    },
    {
      id: 'ha_jo', category: 'hiragana', subType: 'yoon', row: 'じゃ행(탁음요음)', jp: 'じょ', romaji: 'jo', meaning: '죠',
      pronTip: 'じ + 작은 ょ를 합쳐 "죠"라고 발음합니다.',
      mnemonic: 'じ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '👏', jp: 'じょうず', romaji: 'jouzu', meaning: '능숙함 / 잘함' }
      ],
      examples: [
        { jp: 'にほんごが じょうずですね。', romaji: 'nihongo ga jouzu desu ne.', meaning: '일본어를 잘하시네요.' }
      ]
    },
    {
      id: 'ha_bya', category: 'hiragana', subType: 'yoon', row: 'びゃ행(탁음요음)', jp: 'びゃ', romaji: 'bya', meaning: '뱌',
      pronTip: 'び + 작은 ゃ를 합쳐 "뱌"라고 발음합니다.',
      mnemonic: 'び 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '3️⃣', jp: 'さんびゃく', romaji: 'sanbyaku', meaning: '삼백(300)' }
      ],
      examples: [
        { jp: 'さんびゃくえん です。', romaji: 'sanbyakuen desu.', meaning: '300엔입니다.' }
      ]
    },
    {
      id: 'ha_byu', category: 'hiragana', subType: 'yoon', row: 'びゃ행(탁음요음)', jp: 'びゅ', romaji: 'byu', meaning: '뷰',
      pronTip: 'び + 작은 ゅ를 합쳐 "뷰"라고 발음합니다.',
      mnemonic: 'び 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '🎤', jp: 'いんたびゅう', romaji: 'intabyuu', meaning: '인터뷰' }
      ],
      examples: [
        { jp: 'いんたびゅうを します。', romaji: 'intabyuu o shimasu.', meaning: '인터뷰를 합니다.' }
      ]
    },
    {
      id: 'ha_byo', category: 'hiragana', subType: 'yoon', row: 'びゃ행(탁음요음)', jp: 'びょ', romaji: 'byo', meaning: '뵤',
      pronTip: 'び + 작은 ょ를 합쳐 "뵤"라고 발음합니다.',
      mnemonic: 'び 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🏥', jp: 'びょういん', romaji: 'byouin', meaning: '병원' },
        { emoji: '🤒', jp: 'びょうき', romaji: 'byouki', meaning: '병(질병)' }
      ],
      examples: [
        { jp: 'びょうきが なおりました。', romaji: 'byouki ga naorimashita.', meaning: '병이 나았습니다.' }
      ]
    },
    {
      id: 'ha_pya', category: 'hiragana', subType: 'yoon', row: 'ぴゃ행(반탁음요음)', jp: 'ぴゃ', romaji: 'pya', meaning: '퍄',
      pronTip: 'ぴ + 작은 ゃ를 합쳐 "퍄"라고 발음합니다.',
      mnemonic: 'ぴ 뒤에 작은 ゃ를 붙여 씁니다.',
      words: [
        { emoji: '6️⃣', jp: 'ろっぴゃく', romaji: 'roppyaku', meaning: '육백(600)' }
      ],
      examples: [
        { jp: 'ろっぴゃくえん です。', romaji: 'roppyakuen desu.', meaning: '600엔입니다.' }
      ]
    },
    {
      id: 'ha_pyu', category: 'hiragana', subType: 'yoon', row: 'ぴゃ행(반탁음요음)', jp: 'ぴゅ', romaji: 'pyu', meaning: '퓨',
      pronTip: 'ぴ + 작은 ゅ를 합쳐 "퓨"라고 발음합니다.',
      mnemonic: 'ぴ 뒤에 작은 ゅ를 붙여 씁니다.',
      words: [
        { emoji: '💻', jp: 'こんぴゅーたー', romaji: 'konpyuutaa', meaning: '컴퓨터' }
      ],
      examples: [
        { jp: 'こんぴゅーたーを つかいます。', romaji: 'konpyuutaa o tsukaimasu.', meaning: '컴퓨터를 사용합니다.' }
      ]
    },
    {
      id: 'ha_pyo', category: 'hiragana', subType: 'yoon', row: 'ぴゃ행(반탁음요음)', jp: 'ぴょ', romaji: 'pyo', meaning: '표',
      pronTip: 'ぴ + 작은 ょ를 합쳐 "표"라고 발음합니다.',
      mnemonic: 'ぴ 뒤에 작은 ょ를 붙여 씁니다.',
      words: [
        { emoji: '🎤', jp: 'はっぴょう', romaji: 'happyou', meaning: '발표' },
        { emoji: '🐰', jp: 'ぴょんぴょん', romaji: 'pyonpyon', meaning: '깡충깡충' }
      ],
      examples: [
        { jp: 'あした はっぴょうが あります。', romaji: 'ashita happyou ga arimasu.', meaning: '내일 발표가 있습니다.' }
      ]
    }
  ];

  global.HIRAGANA_ADVANCED_DATA = HIRAGANA_ADVANCED_DATA;
})(window);
