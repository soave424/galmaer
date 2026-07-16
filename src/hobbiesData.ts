import { Mission, Quiz } from "./types";

export interface CustomHobby {
  id: string;
  name: string;
  emoji: string;
  themeColor: string; // Tailwind class border/bg colors
  gradient: string;
  description: string;
  missions: Mission[];
  quiz: Quiz[];
}

export const ADDITIONAL_HOBBIES: CustomHobby[] = [
  {
    id: "poledance",
    name: "폴댄스",
    emoji: "💃",
    themeColor: "pink",
    gradient: "from-pink-500 to-rose-600",
    description: "아름다운 공중 예술이자 강인한 근력 운동! 다양한 폴 회전(Spin) 기술과 공중 버티기 홀드 동작을 익히고 단계별 챌린지를 극복하는 매력적인 취미입니다.",
    missions: [
      { id: "pd_m1", text: "폴댄스 3대 기초 그립(스플릿, 이지, 리버스) 명칭 암기하기", points: 150, isCompleted: false, image: null },
      { id: "pd_m2", text: "오늘의 폴 연습 오완폴(오늘완료폴댄스) 인증 사진 업로드", points: 200, isCompleted: false, image: null },
      { id: "pd_m3", text: "스핀 테크닉 시뮬레이터에서 3가지 다른 스핀 동작 감상하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "폴싯(Pole sit)자세는 어디에 힘이 필요할까요?",
        choices: ["팔 안쪽", "손", "뒷꿈치", "허벅지 안쪽"],
        answer: 3
      },
      {
        question: "체어(Chair)자세는 다리를 어떤 자세로 해야할까요?",
        choices: ["다리를 아래로 내리는 자세", "다리를 위로 올리는 자세", "다리를 구부리고 앉은 자세"],
        answer: 2
      },
      {
        question: "팅커벨(Tinkerbell)자세는 폴과 어떤 부위가 밀착 되어야 할까요?",
        choices: ["무릎 안쪽과 겨드랑이", "발등과 종아리", "허리와 등", "머리와 목"],
        answer: 0
      }
    ]
  },
  {
    id: "txt",
    name: "TXT",
    emoji: "🎤",
    themeColor: "sky",
    gradient: "from-sky-400 to-indigo-500",
    description: "K-pop 4세대 대표 주자 TOMORROW X TOGETHER! 찬란한 음악 세계관과 트랙 리스트를 완성하고 응원법(Fan Chant)을 마스터하는 매력 가득한 덕질 취미입니다.",
    missions: [
      { id: "txt_m1", text: "TXT 데뷔년도와 정식 멤버 5명의 이름을 순서대로 입력하기", points: 150, isCompleted: false, image: null },
      { id: "txt_m2", text: "소장하고 있는 최애 멤버 포카(포토카드) 또는 앨범 사진 인증 업로드", points: 200, isCompleted: false, image: null },
      { id: "txt_m3", text: "응원가 가사 타이틀 매칭 시뮬레이터 1회 수행하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "TOMORROW X TOGETHER(TXT)의 글로벌 공식 팬덤 명칭은 무엇일까요?",
        choices: ["아미 (ARMY)", "모아 (MOA)", "캐럿 (CARAT)", "마이 (MY)"],
        answer: 1
      },
      {
        question: "2019년 3월에 발표된 TXT의 기념비적인 공식 데뷔곡 명칭은 무엇일까요?",
        choices: ["어느날 머리에서 뿔이 자랐다 (CROWN)", "9와 4분의 3 승강장에서 너를 기다려", "세계가 불타버린 밤, 우린...", "Sugar Rush Ride"],
        answer: 0
      },
      {
        question: "다음 중 TOMORROW X TOGETHER의 정식 멤버가 아닌 인물은 누구일까요?",
        choices: ["수빈", "연준", "범규", "정국"],
        answer: 3
      },
      {
        question: "TXT 멤버 중 팀 내 맏형이자 뛰어난 랩과 댄스 실력으로 '빅히트 전설의 연습생'이라는 별명을 가진 인물은?",
        choices: ["태현", "연준", "휴닝카이", "수빈"],
        answer: 1
      },
      {
        question: "TXT의 음악 세계관을 관통하는 키워드로 소년들의 성장과 우정을 담고 있는 핵심 명칭은?",
        choices: ["별의 장 / 이름의 장", "우주의 장", "크로니클", "메타버스"],
        answer: 0
      }
    ]
  },
  {
    id: "swimming",
    name: "수영",
    emoji: "🏊",
    themeColor: "blue",
    gradient: "from-blue-500 to-cyan-600",
    description: "중력을 거스르고 물 속을 우아하고 역동적으로 가르는 최고의 전신 유산소 운동! 네 가지 대표 영법을 마스터하고 개인 페이스를 세밀히 분석해 칼로리 소모를 도모하세요.",
    missions: [
      { id: "sw_m1", text: "수영 4대 영법(자유형, 배영, 평영, 접영)의 한글 명칭 올바르게 쓰기", points: 150, isCompleted: false, image: null },
      { id: "sw_m2", text: "수영장 입장 전 챙긴 수영복, 수모, 수경 오완수 인증 캡처 업로드", points: 200, isCompleted: false, image: null },
      { id: "sw_m3", text: "수영 영법별 칼로리 페이스 계산기를 사용해 1회 소모량 산출하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "수영 영법 중 물의 저항을 가장 적게 받으며, 가장 속도가 빠르고 효율적인 영법은?",
        choices: ["평영 (Breaststroke)", "배영 (Backstroke)", "크롤 영법 / 자유형 (Freestyle)", "접영 (Butterfly)"],
        answer: 2
      },
      {
        question: "물 속에서 출발하거나 턴(Turn)을 한 직후, 저항을 극도로 줄이기 위해 양손을 포개고 머리 뒤로 쭉 뻗어 몸을 화살처럼 일직선으로 만드는 유선형 자세는?",
        choices: ["돌핀킥 (Dolphin Kick)", "스트림라인 (Streamline)", "글라이딩 (Gliding)", "롤링 (Rolling)"],
        answer: 1
      },
      {
        question: "양팔과 양다리를 대칭적으로 굽혔다 펴며, 마치 개구리가 헤엄치는 듯한 움직임을 보이는 영법은?",
        choices: ["평영 (Breaststroke)", "접영 (Butterfly)", "개헤엄", "헤드업 자유형"],
        answer: 0
      },
      {
        question: "수영 시 어깨 회전과 몸의 좌우 회전을 뜻하며, 몸의 균형을 맞추고 물을 젓는 힘을 강하게 만드는 필수적인 테크닉은?",
        choices: ["돌핀", "롤링 (Rolling)", "플립 턴", "캐치"],
        answer: 1
      },
      {
        question: "국제 규격 올림픽 수영장의 편도 한 레인 정식 길이는 몇 미터(m)일까요?",
        choices: ["25m", "50m", "100m", "15m"],
        answer: 1
      }
    ]
  },
  {
    id: "singing",
    name: "노래",
    emoji: "🎵",
    themeColor: "violet",
    gradient: "from-violet-500 to-purple-600",
    description: "목소리라는 세상에 단 하나뿐인 악기로 부르는 멜로디! 올바른 복식 호흡과 성구 전환 연습을 통해 나만의 보컬 레인지와 감성을 풍성히 극대화해 보세요.",
    missions: [
      { id: "sg_m1", text: "노래 부를 때 성대를 지키는 올바른 보컬 웜업 3단계 명칭 외우기", points: 150, isCompleted: false, image: null },
      { id: "sg_m2", text: "노래방 마이크 또는 가창 중인 가사 노트 필사 사진 업로드", points: 200, isCompleted: false, image: null },
      { id: "sg_m3", text: "음역대 맞춤 피치 트레이너 가이드를 작동시켜 1회 스트레칭 수행하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "가창 시 목과 후두에 들어가는 불필요한 힘을 빼고 횡격막의 텐션을 이용해 풍성하게 호흡을 뱉는 방법은?",
        choices: ["흉식 호흡 (Chest Breathing)", "복식 호흡 (Abdominal Breathing)", "쇄골 호흡", "구강 호흡"],
        answer: 1
      },
      {
        question: "남성의 높은 가창 파트에서 흔히 사용되는, 머리 위쪽 공명강을 자극해 힘 있고 맑은 소리를 내는 창법은?",
        choices: ["흉성 (Chest Voice)", "두성 (Head Voice)", "비성 (Nasal Voice)", "구성"],
        answer: 1
      },
      {
        question: "성대를 가볍고 단단하게 접촉시켜 진성과 가성의 장점을 합쳐 만든 고음역대 보컬 성구 전환 기법의 명칭은?",
        choices: ["믹스 보이스 (Mixed Voice)", "벨팅 (Belting)", "샤우팅 (Shouting)", "요델송"],
        answer: 0
      },
      {
        question: "목소리가 너무 건조해지지 않도록 성대에 충분한 점막 수분을 즉각 공급해주는 데 가장 좋은 음료는?",
        choices: ["차가운 아이스 아메리카노", "미지근한 생수 (Water)", "탄산수", "매운 고추차"],
        answer: 1
      },
      {
        question: "노래를 부르기 전 입술을 부르르 떨며 성대 주변 근육을 이완하고 호흡 압력을 유지시켜주는 기초 연습법은?",
        choices: ["립버블 / 립트릴 (Lip Trills)", "허밍", "샤우팅", "바이브레이션"],
        answer: 0
      }
    ]
  },
  {
    id: "koreanhistory",
    name: "한국사",
    emoji: "🇰🇷",
    themeColor: "emerald",
    gradient: "from-emerald-600 to-teal-700",
    description: "오천 년 유구한 역사 속 찬란한 선조들의 연대기를 탐색합니다! 고대 국가부터 근현대사까지 주요 타임라인을 바로 잡고 역사 퀴즈 챔피언에 도전하세요.",
    missions: [
      { id: "kh_m1", text: "조선 왕조 왕 계보 순서(태정태세문단세...) 중 앞 7왕 바르게 입력하기", points: 150, isCompleted: false, image: null },
      { id: "kh_m2", text: "역사 유적지 방문 티켓 또는 공부하고 있는 한국사 교재 사진 업로드", points: 200, isCompleted: false, image: null },
      { id: "kh_m3", text: "역사 타임라인 순서 맞추기 시뮬레이터 1회 성공하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "조선 왕조 제4대 왕으로, 백성들이 글을 쉽게 깨치도록 1443년에 훈민정음을 창제하신 위대한 성군은?",
        choices: ["태조 이성계", "태종 이방원", "세종대왕", "정조"],
        answer: 2
      },
      {
        question: "고구려의 전성기를 이끌었으며 활발한 정복 활동을 전개해 영토를 북방 만주 벌판까지 넓힌 광개토대왕의 정식 왕호 명칭은?",
        choices: ["국강상관계경태왕 (광개토대왕)", "소수림왕", "장수왕", "동명성왕"],
        answer: 0
      },
      {
        question: "을지문덕 장군이 이끄는 고구려 군대가 수나라의 대군을 살수에서 크게 무찌른 살수대첩의 발생 연도는?",
        choices: ["서기 612년", "서기 645년", "서기 676년", "서기 918년"],
        answer: 0
      },
      {
        question: "왕건이 궁예를 몰아내고 건국하여 찬란한 불교문화를 꽃피운 나라로, 수도는 개경이었던 왕조는?",
        choices: ["발해", "신라", "백제", "고려 (Goryeo)"],
        answer: 3
      },
      {
        question: "이순신 장군이 12척의 배로 133척의 왜군 함대를 격파해 임진왜란의 전세를 단숨에 역전시킨 위대한 해전은?",
        choices: ["한산도 대첩", "명량 대첩", "노량 대첩", "당포 해전"],
        answer: 1
      }
    ]
  },
  {
    id: "reading",
    name: "독서",
    emoji: "📚",
    themeColor: "amber",
    gradient: "from-amber-500 to-orange-600",
    description: "책장 너머 펼쳐지는 시공간을 초월한 지적 여행! 매일 읽은 책의 한 줄 서평을 남기고 마음을 치유하는 최적의 독서 장르를 탐색하는 감성 취미입니다.",
    missions: [
      { id: "rd_m1", text: "오늘 인상 깊게 읽은 도서명과 한 줄 감상평 정성껏 적기", points: 150, isCompleted: false, image: null },
      { id: "rd_m2", text: "책갈피가 꽂힌 독서 중인 감성적인 북마크 사진 업로드", points: 200, isCompleted: false, image: null },
      { id: "rd_m3", text: "오늘의 마음 처방 독서 큐레이터 테스트 1회 가동하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "기원전 4세기 아테네의 철학자로, 이상 국가를 제시한 대화편 '국가(Politeia)'를 저술한 철학자는?",
        choices: ["소크라테스", "아리스토텔레스", "플라톤 (Plato)", "데카르트"],
        answer: 2
      },
      {
        question: "현실과 망상 사이를 오가는 광기 어린 기사 돈키호테의 모험을 그려 세계 근대 소설의 효시가 된 작가는?",
        choices: ["셰익스피어", "미겔 데 세르반테스 (Cervantes)", "단테", "헤르만 헤세"],
        answer: 1
      },
      {
        question: "동물농장, 1984 등을 통해 현대 사회의 전체주의와 권력의 감시 통제를 혹독하게 비판한 영국의 소설가는?",
        choices: ["조지 오웰 (George Orwell)", "어니스트 헤밍웨이", "프란츠 카프카", "알베르 카뮈"],
        answer: 0
      },
      {
        question: "책 본문 앞에 실려 책을 저술하게 된 동기나 전반적인 목적, 줄거리의 얼개를 독자에게 가이드해주는 서두 글은?",
        choices: ["에필로그 (Epilogue)", "서문 / 머리말 (Preface/Introduction)", "발문", "목차"],
        answer: 1
      },
      {
        question: "헤르만 헤세의 성장 소설로, 싱클레어라는 소년이 데미안을 만나 고정관념의 알을 깨고 진정한 자아를 찾는 명작은?",
        choices: ["데미안 (Demian)", "수레바퀴 아래서", "크눌프", "유리알 유희"],
        answer: 0
      }
    ]
  },
  {
    id: "tabletennis",
    name: "탁구",
    emoji: "🏓",
    themeColor: "green",
    gradient: "from-green-600 to-emerald-600",
    description: "0.01초 만에 튀어오르는 탁구공의 궤적을 꿰뚫는 숨막히는 랠리! 펜홀더와 셰이크핸드 그립법을 마스터하고 스핀 대응 시뮬레이션을 즐겨보세요.",
    missions: [
      { id: "tt_m1", text: "탁구 대표적인 라켓 쥐는 법 두 가지(펜홀더, 셰이크핸드) 적기", points: 150, isCompleted: false, image: null },
      { id: "tt_m2", text: "나의 탁구 라켓 또는 탁구대/탁구장 연습 전경 사진 인증 업로드", points: 200, isCompleted: false, image: null },
      { id: "tt_m3", text: "탁구 공 스핀 및 대응 라켓 각도 매칭 시뮬레이터 작동하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "펜을 쥐는 모양처럼 라켓의 손잡이를 손가락으로 가볍게 끼워 감싸 쥐는 동양식 전통 탁구 그립법은?",
        choices: ["셰이크핸드 그립 (Shakehand)", "펜홀더 그립 (Penholder)", "아시아 그립", "백핸드 그립"],
        answer: 1
      },
      {
        question: "탁구에서 공에 전진 회전(Topspin)을 주어 탁구대 위로 튀며 날카롭고 강하게 가라앉도록 구사하는 기본 공격 테크닉은?",
        choices: ["커트 (Cut)", "드라이브 (Drive / Loop)", "스매시 (Smash)", "너클 (Knuckle)"],
        answer: 1
      },
      {
        question: "공의 회전을 최소화하여 무회전으로 구르는 듯 공이 가볍게 바운드되게 함으로써 상대방의 박자를 흐리는 타구 기법은?",
        choices: ["너클 볼 (Knuckle)", "스핀 볼", "사이드 스핀", "롭 쇼트"],
        answer: 0
      },
      {
        question: "악수하듯 라켓 전체를 자연스럽게 쥐는 방법으로, 현대 탁구에서 포핸드와 백핸드의 전환이 신속해 가장 선호되는 그립은?",
        choices: ["셰이크핸드 그립 (Shakehand)", "펜홀더 그립", "웨스턴 그립", "슬라이드 그립"],
        answer: 0
      },
      {
        question: "라켓 평면에 붙이는 고무 시트로, 마찰력을 주어 회전을 극대화하거나 반발력을 높여주는 부품 명칭은?",
        choices: ["블레이드", "러버 (Rubber)", "그립 테이프", "스펀지"],
        answer: 1
      }
    ]
  },

  {
    id: "taekwondo",
    name: "태권도",
    emoji: "🥋",
    themeColor: "red",
    gradient: "from-red-600 to-orange-700",
    description: "민족의 얼을 담은 전통 무예이자 올림픽 정식 종목! 예의와 염치, 인내와 극기를 바탕으로 품새 발차기 및 정식 승급 띠 progression을 수련하는 보드입니다.",
    missions: [
      { id: "tkd_m1", text: "태권도 정식 띠 순서 중 흰띠부터 파란띠 사이 5단계 나열하기", points: 150, isCompleted: false, image: null },
      { id: "tkd_m2", text: "태권도 도복 모습 또는 심사 상장/격파 연습 사진 업로드", points: 200, isCompleted: false, image: null },
      { id: "tkd_m3", text: "띠별 수련 핵심 가이드 및 품새 계통 도해 조회하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "태권도 수련 시 품새선 '임금 왕(王)' 자를 기반으로 수련생이 가장 처음 필수적으로 숙지하는 1단계 공식 품새의 이름은?",
        choices: ["태극 1장 (Taegeuk 1-Jang)", "고려 품새", "금강 품새", "태극 8장"],
        answer: 0
      },
      {
        question: "세계태권도연맹(WT)의 공식 겨루기 규정에서, 주먹으로 상대방의 몸통 호구를 완벽히 적중 타격했을 때 주어지는 득점은 몇 점일까요?",
        choices: ["1점 (1 Point)", "2점", "3점", "5점"],
        answer: 0
      },
      {
        question: "축발을 지지대로 잡고 골반을 회전시키며 발등으로 상대의 몸통이나 머리를 타격하는, 겨루기 최고의 기본 빈출 발차기는?",
        choices: ["뒤후리기", "돌려차기 (Roundhouse Kick)", "내려찍기", "옆차기"],
        answer: 1
      },
      {
        question: "태권도 정식 겨루기에서 머리 회전 발차기 기술이 정확히 얼굴 호구를 강타해 성공했을 때 부여되는 보너스 포함 최대 점수는?",
        choices: ["2점", "3점", "5점 (5 Points)", "1점"],
        answer: 2
      },
      {
        question: "태권도 정신의 5대 핵심 가치 중 자기를 통제하고 타인을 이기는 강한 정신력을 뜻하는 단어는?",
        choices: ["예의", "염치", "인내", "극기 (Self-control)"],
        answer: 3
      }
    ]
  },
  {
    id: "minecraft",
    name: "마인크래프트",
    emoji: "⛏️",
    themeColor: "green",
    gradient: "from-green-700 to-emerald-800",
    description: "무한한 블록 세계 야생 생존, 대규모 멀티서버 하이픽셀 스카이블럭, 그리고 떡상하는 유튜브 크리에이터 기획까지! 마인크래프트의 핵심 생존 및 제작 노하우를 마스터해 보세요.",
    missions: [
      { id: "mc_m1", text: "다이아몬드 곡괭이를 만들기 위한 조합법 재료 정확히 나열하기", points: 150, isCompleted: false, image: null },
      { id: "mc_m2", text: "내가 건설한 멋진 야생 집 또는 인벤토리 생존 인증 캡처 업로드", points: 200, isCompleted: false, image: null },
      { id: "mc_m3", text: "마인크래프트 통합 시뮬레이터(조합대, 하이픽셀 미니언, 유튜버) 구동해 보기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "물 소스와 흐르는 용암이 교차해 충돌할 때 생성되는 어두운 자색 블록으로, 네더 포탈(지옥문)의 필수 빌딩 블록인 광물은?",
        choices: ["흑요석 / 옵시디언 (Obsidian)", "네더라이트", "조약돌", "발광석"],
        answer: 0
      },
      {
        question: "마인크래프트 세계관의 최종 보스로, 엔더 월드 영공을 지배하는 검은색 비늘의 거대한 군주는?",
        choices: ["위더", "워든", "엔더 드래곤 (Ender Dragon)", "크리퍼"],
        answer: 2
      },
      {
        question: "하이픽셀 스카이블럭에서 유저들이 개인 섬에 배치하여 접속하지 않은 시간 동안도 자동으로 자원을 채굴/생산하는 일꾼 시스템은?",
        choices: ["NPC 고용", "미니언 (Minion)", "펫", "호퍼 회로"],
        answer: 1
      },
      {
        question: "마인크래프트 유튜브에서 폭발적인 조회를 보장하는 극강 생존 난이도 챌린지로, 하드코어 모드에서 장기 생존하는 주제의 대표 이름은?",
        choices: ["100일 생존기 (100 Days Challenge)", "야생 10분 컷", "지옥 투어", "평화로운 건축의 날"],
        answer: 0
      },
      {
        question: "조합대(Crafting Table)를 제작하기 위해 기본 생존 인벤토리에서 소모해야 하는 나무 판자의 개수는?",
        choices: ["2개", "4개 (4 Planks)", "8개", "1개"],
        answer: 1
      }
    ]
  },
  {
    id: "geography",
    name: "나라",
    emoji: "🗺️",
    themeColor: "indigo",
    gradient: "from-indigo-600 to-purple-700",
    description: "세계 각지 백서른 개 국가의 수도와 국기 및 지리 상식 대탐험! 국경을 넘어 역사적인 지식을 쌓고 세계 지리 골든벨을 울려보세요.",
    missions: [
      { id: "gg_m1", text: "세계 정식 5대 대양(태평양, 대서양, 인도양, 남극해, 북극해) 이름 입력하기", points: 150, isCompleted: false, image: null },
      { id: "gg_m2", text: "나의 여권, 세계 지도 브로셔, 또는 여행 기념품 전경 사진 업로드", points: 200, isCompleted: false, image: null },
      { id: "gg_m3", text: "무작위 세계 수도 맞추기 트레이너에서 3개 연속으로 성공하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "유럽 대륙 중앙에 위치한 대표적인 중립국으로, 정밀 시계 산업이 발달하고 알프스 명산을 영토로 품은 국가(수도는 베른)는?",
        choices: ["독일", "오스트리아", "스위스 (Switzerland)", "프랑스"],
        answer: 2
      },
      {
        question: "영토 면적이 전 세계 국가 중 압도적 1위로 광활한 시베리아 숲을 내륙에 보유하고 있는 나라는?",
        choices: ["캐나다", "중국", "러시아 (Russia)", "미국"],
        answer: 2
      },
      {
        question: "아시아 남부에 위치하며, 갠지스강 유역을 관통하고 타지마할 등의 문화유산이 있는 국가는?(수도 뉴델리)",
        choices: ["방글라데시", "스리랑카", "인도 (India)", "파키스탄"],
        answer: 2
      },
      {
        question: "남아메리카 대륙에서 포르투갈어를 공용어로 사용하며 아마존강 유역과 세계 최대 삼바 축제가 개최되는 정열의 국가는?",
        choices: ["아르헨티나", "콜롬비아", "칠레", "브라질 (Brazil)"],
        answer: 3
      },
      {
        question: "북아프리카에 위치해 사하라 사막을 안고 있으며 나일강 문명의 심장이자 웅장한 기자의 피라미드가 보존되어 있는 국가는?",
        choices: ["이집트 (Egypt)", "모로코", "케냐", "남아공"],
        answer: 0
      }
    ]
  },
  {
    id: "fishing",
    name: "낚시",
    emoji: "🎣",
    themeColor: "cyan",
    gradient: "from-cyan-500 to-blue-600",
    description: "물밑 어종과의 숨 가쁜 심리전과 짜릿한 손맛! 바다와 민물을 넘나들며 생미끼와 인조 루어의 적정 조합을 매칭해 월척 대어의 손맛을 느껴보세요.",
    missions: [
      { id: "fs_m1", text: "대상어종별 최적의 세 가지 낚시 방식(루어, 찌낚시, 원투) 이름 입력", points: 150, isCompleted: false, image: null },
      { id: "fs_m2", text: "소장 중인 낚싯대 장비 또는 손맛을 검증한 대어 낚시 사진 인증 업로드", points: 200, isCompleted: false, image: null },
      { id: "fs_m3", text: "미끼 매칭 캐스팅 시뮬레이터를 구동해 60cm 이상 대물 낚아올리기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "가짜 인조 물고기나 플라스틱 미끼를 물 속에서 활발히 움직여 포식성 어종의 사냥 본능을 유혹해 낚는 장르는?",
        choices: ["생미끼 낚시", "루어 낚시 (Lure Fishing)", "플라이 낚시", "훌치기 낚시"],
        answer: 1
      },
      {
        question: "수면 위에 가볍게 띄워 수심의 정확한 측정은 물론, 물고기가 입질 시 아래로 가라앉는 신호를 낚시꾼의 시야로 식별하는 핵심 도구는?",
        choices: ["봉돌", "릴", "찌 (Float/Bobber)", "도래"],
        answer: 2
      },
      {
        question: "바다 낚시 중 전세 배를 타고 육지에서 먼 심해로 나아가 우럭, 갈치, 참돔 등의 고급 어종을 선장의 가이드 하에 낚아 올리는 방식은?",
        choices: ["갯바위 낚시", "선상 낚시 (Boat Fishing)", "방파제 낚시", "좌대 낚시"],
        answer: 1
      },
      {
        question: "낚싯바늘의 미늘(가시)이 담당하는 핵심적 생물학적 기능은 무엇일까요?",
        choices: ["바늘을 멋지게 장식하기 위해", "물고기가 바늘에서 요동치며 뒤로 빠지지 않도록 가두는 역할", "낚시줄을 꼬이게 하는 기능", "야간에 빛을 내는 광원"],
        answer: 1
      },
      {
        question: "민물의 대표적인 식용 및 릴렉스 낚시 어종으로, 긴 수염이 있고 바닥 점토질에 은신하는 생존 능력이 탁월한 어종은?",
        choices: ["붕어", "메기 (Catfish)", "잉어", "송어"],
        answer: 1
      }
    ]
  },
  {
    id: "pubg",
    name: "모바일 배그 상식",
    emoji: "🔫",
    themeColor: "orange",
    gradient: "from-orange-600 to-red-600",
    description: "생존율 100% 치킨 사냥을 위한 격렬한 택티컬 전술! 인기 AR 및 SR 무기의 대미지 반동 속성을 파악하고 최종 생존 지도를 마스터하세요.",
    missions: [
      { id: "pb_m1", text: "배그 모바일 대표 맵 3가지(에란겔, 미라마, 사녹) 명칭 정확히 입력하기", points: 150, isCompleted: false, image: null },
      { id: "pb_m2", text: "전설적인 치킨 획득(우승) 스크린샷 또는 인게임 로비 전경 사진 인증 업로드", points: 200, isCompleted: false, image: null },
      { id: "pb_m3", text: "총기 대미지 및 반동 제어 시뮬레이션 게이지 비교해보기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "배그 모바일에서 7.62mm 탄환을 소모하며 매우 위협적인 화력을 자랑하나 강한 수직 반동으로 숙련이 요구되는 소총은?",
        choices: ["M416", "AKM", "SCAR-L", "M16A4"],
        answer: 1
      },
      {
        question: "에란겔(Erangel) 맵에서 대도시 파밍 효율이 높아 가장 격렬한 초반 교전이 벌어지는 대표 전술 랜드마크는?",
        choices: ["밀리터리 베이스 / 포친키 (Pochinki)", "사격장", "병원", "학교 체육관"],
        answer: 0
      },
      {
        question: "자욱한 안개를 생성하여 개활지에서 쓰러진 아군을 구조하거나 전술적으로 시야를 차단할 때 던지는 에센셜 투척물은?",
        choices: ["수류탄", "연막탄 (Smoke Grenade)", "화염병", "섬광탄"],
        answer: 1
      },
      {
        question: "배그 모바일에서 필드 스폰되지 않으며, 오직 에어드롭(보급상자)을 통해서만 고위험 리스크를 안고 파밍 가능한 볼트액션 최강의 저격소총(SR)은?",
        choices: ["AWM (에이더블유엠)", "Kar98k", "M24", "Win94"],
        answer: 0
      },
      {
        question: "맵 주위를 서서히 압축하며 진입 시 생명력을 초 단위로 갉아먹는 유도형 전자기장 가두리 장막의 일칭은?",
        choices: ["레드존", "블루존 / 자기장 (Blue Zone)", "세이프존", "블랙홀"],
        answer: 1
      }
    ]
  },
  {
    id: "zelda",
    name: "젤다의 전설",
    emoji: "🛡️",
    themeColor: "yellow",
    gradient: "from-yellow-600 via-amber-600 to-green-700",
    description: "하이랄 왕국을 위협에서 구하는 용사와 공주의 위대한 모험! 세 여신의 신비한 삼각형 '트라이포스'의 균형을 맞추고 고대 유물 상식을 넓히세요.",
    missions: [
      { id: "zd_m1", text: "트라이포스를 구성하는 세 가지 기적의 힘 명칭(용기, 지혜, 힘) 적기", points: 150, isCompleted: false, image: null },
      { id: "zd_m2", text: "Nintendo Switch 본체 스크린샷 또는 소장 중인 패키지 팩 인증 업로드", points: 200, isCompleted: false, image: null },
      { id: "zd_m3", text: "세 여신의 트라이포스 파워 밸런스 게이지 싱크 맞추기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "젤다의 전설 시리즈에서 역대 영웅들에게 대물림되며 악한 어둠을 가르고 퇴치하는 절대적인 신성 검의 정식 명칭은?",
        choices: ["하일리아의 방패", "마스터 소드 (Master Sword)", "화염의 검", "고대 병기 대검"],
        answer: 1
      },
      {
        question: "젤다의 전설 '야생의 숨결'에서 100년의 깊은 수면 끝에 깨어나 넓은 하이랄 평원을 최초로 가로지르는 주인공 용사의 정식 이름은?",
        choices: ["젤다 (Zelda)", "링크 (Link)", "가논돌프", "리발"],
        answer: 1
      },
      {
        question: "여신 하일리아의 환생이자, 하이랄 왕국의 영광스러운 공주로 '지혜의 트라이포스' 힘을 수호하는 영웅은?",
        choices: ["임파", "미파", "젤다 (Zelda)", "우르보사"],
        answer: 2
      },
      {
        question: "젤다의 전설 '야생의 숨결'과 '티어스 오브 더 킹덤'에서 링크가 절벽을 등반하고 하늘을 비행할 때 게이지가 소모되는 체력 외 스탯은?",
        choices: ["스태미나 (Stamina)", "마력", "지구력", "방어력"],
        answer: 0
      },
      {
        question: "세계 파멸을 촉구하며 힘의 트라이포스를 탐해 하이랄을 끊임없이 위협에 처하게 만드는 영원한 숙적 빌런 보스의 이름은?",
        choices: ["가논 / 가논돌프 (Ganondorf)", "바티", "구아노", "코가님"],
        answer: 0
      }
    ]
  },
  {
    id: "basketball",
    name: "농구",
    emoji: "🏀",
    themeColor: "orange",
    gradient: "from-orange-500 to-amber-600",
    description: "코트를 가르는 시원한 오렌지빛 볼! 슛 폼 시뮬레이터에서 슛 각도와 힘을 정밀히 조절해 깨끗한 3점 클린 슛과 짜릿한 버저비터를 직접 가동해 보세요.",
    missions: [
      { id: "bb_m1", text: "체육관 코트에서 드리블 및 슛 연습을 하는 도중 촬영한 역동적인 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "bb_m2", text: "농구 대표 포지션 5가지(PG, SG, SF, PF, C) 정식 명칭과 약칭 모두 기입하기", points: 200, isCompleted: false, image: null },
      { id: "bb_m3", text: "포물선 발사각 조절 슈팅 시뮬레이터에서 3점슛 2회 이상 클린 성공시키기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "경기 종료 직전, 버저가 울림과 동시에 림을 통과하는 짜릿한 역전 슛을 일컫는 말은?",
        choices: ["페이드어웨이", "레이업", "버저비터 (Buzzer Beater)", "플로터"],
        answer: 2
      },
      {
        question: "현대 농구에서 한 팀이 공격권을 가졌을 때, 규칙상 슛을 강제로 시도해야만 하는 제한 시간은 몇 초일까요?",
        choices: ["8초", "14초", "24초", "30초"],
        answer: 2
      },
      {
        question: "공을 잡고 드리블을 하다가 멈춘 후, 발을 바닥에 붙인 상태로 한 발만 축으로 삼아 회전하며 수비를 따돌리는 기술은?",
        choices: ["피벗 (Pivot)", "크로스오버", "유로스텝", "스크린"],
        answer: 0
      },
      {
        question: "공격을 하다가 슛을 날려 림이나 백보드에 맞고 튕겨 나온 공을 공중에서 다시 잡아내는 수비/공격 동작은?",
        choices: ["어시스트", "스틸", "리바운드 (Rebound)", "인터셉트"],
        answer: 2
      },
      {
        question: "골대 근처에서 높이 점프하여 공을 위에서 아래로 강하게 내리꽂는 매우 화려하고 위력적인 슛 기술은?",
        choices: ["훅 슛", "뱅크 슛", "더블 클러치", "덩크 슛 (Dunk Shoot)"],
        answer: 3
      }
    ]
  },
  {
    id: "badminton",
    name: "배드민턴",
    emoji: "🏸",
    themeColor: "emerald",
    gradient: "from-emerald-500 to-teal-600",
    description: "시속 300km가 넘는 셔틀콕의 화끈한 비행! 헤어핀과 스매시 타이밍 연산기를 통해 스피디하고 박진감 넘치는 랠리 전술을 조율해 보세요.",
    missions: [
      { id: "bd_m1", text: "오늘의 배드민턴 동호회 활동 모습, 내 라켓 세트, 혹은 셔틀콕 깃털 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "bd_m2", text: "셔틀콕 비행 속도를 가르는 핵심 구성물인 오리/거위 깃털의 공식 표준 개수 입력하기", points: 200, isCompleted: false, image: null },
      { id: "bd_m3", text: "셔틀콕 스매시 및 타이밍 매칭 임팩트 타구 시뮬레이션에서 '스위트 스팟' 맞추기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "셔틀콕이 네트를 스치듯 아주 살짝 넘어가 상대방 코트 앞쪽에 툭 떨어지게 만드는 매우 정교한 숏 샷 기술은?",
        choices: ["드롭 샷", "드라이브", "클리어", "헤어핀 (Hairpin)"],
        answer: 3
      },
      {
        question: "공중으로 높이 솟구쳐 오른 셔틀콕을 높은 타점에서 가파르게 하향 내리꽂아 득점을 유도하는 강력한 공격 타구는?",
        choices: ["클리어", "스매시 (Smash)", "푸시", "드롭"],
        answer: 1
      },
      {
        question: "배드민턴 경기 중 수직/수평 셔틀콕이 플레이 도중 상대방 라켓이나 몸체에 직접적으로 접촉한 반칙 실점 명칭은?",
        choices: ["오버 더 네트", "라인 아웃", "터치 (Touch)", "더블 히트"],
        answer: 2
      },
      {
        question: "배드민턴 라켓의 정중앙 부근에 셔틀콕이 완벽히 정타 임팩트되어 최고의 소리와 반발력을 선사하는 타구 위치는?",
        choices: ["헤드 팁", "샤프트", "스위트 스팟 (Sweet Spot)", "프레임 숄더"],
        answer: 2
      },
      {
        question: "깃털 셔틀콕은 천연 조류 깃털로 제작됩니다. 공식 경기용 국제 규정상 셔틀콕 1개에 꽂히는 표준 깃털 개수는?",
        choices: ["12개", "14개", "16개", "18개"],
        answer: 2
      }
    ]
  },
  {
    id: "knitting",
    name: "뜨개질",
    emoji: "🧶",
    themeColor: "pink",
    gradient: "from-pink-400 to-rose-500",
    description: "폭신폭신한 털실과 바늘 끝에서 피어나는 아늑한 겨울의 온기! 겉뜨기, 안뜨기 패턴 생성 시뮬레이터로 나만의 따뜻한 목도리나 쁘띠 장갑 짜기 도안을 구상해 보세요.",
    missions: [
      { id: "kn_m1", text: "오늘 내가 한 땀 한 땀 뜨개질한 털실 뭉치, 대바늘, 또는 제작 중인 직물 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "kn_m2", text: "손뜨개질의 기본이 되는 가장 기초적인 두 가지 코 짜기 기법(겉뜨기, 안뜨기) 이름 쓰기", points: 200, isCompleted: false, image: null },
      { id: "kn_m3", text: "디지털 코 짜기 패셔너 시뮬레이션을 돌려 한 단 가득 20코를 빠짐없이 엮어 완성하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "대바늘 뜨개질에서 실을 직물 뒤쪽에 두고 바늘을 앞쪽에서 뒤로 찔러 루프 코를 만드는 가장 기본적 기법은?",
        choices: ["겉뜨기 (Knit stitch)", "안뜨기 (Purl stitch)", "고무뜨기", "메리야스뜨기"],
        answer: 0
      },
      {
        question: "손뜨개 대바늘 대신 바늘 끝에 갈고리 모양의 돌기가 있어 주로 얇고 촘촘한 아기자기한 인형을 만들 때 쓰는 바늘은?",
        choices: ["대바늘", "돗바늘", "코바늘 (Crochet Hook)", "재봉바늘"],
        answer: 2
      },
      {
        question: "완성된 편물의 가장자리 코들이 사방으로 풀리지 않도록 바늘을 통과시켜 마지막 매듭을 지어 마감하는 단계는?",
        choices: ["코만들기 (Cast on)", "코막음 (Cast off / Bind off)", "코늘리기", "코줄이기"],
        answer: 1
      },
      {
        question: "여러 색깔의 실들을 번갈아 교차 적용하여 화려하고 도회적인 기하학 무늬나 노르딕 패턴을 연출하는 뜨개 기법은?",
        choices: ["아란 무늬", "페어아일 (Fair Isle)", "꽈배기뜨기", "가터뜨기"],
        answer: 1
      },
      {
        question: "뜨개질 중 실을 바늘에 한 번 감아 일부러 구멍을 송송 만들어 레이스 느낌을 자아낼 때 쓰는 기법 용어는?",
        choices: ["바늘비우기 (Yarn Over)", "오른코 늘리기", "걸러뜨기", "돌려뜨기"],
        answer: 0
      }
    ]
  },
  {
    id: "oilpastel",
    name: "오일파스텔",
    emoji: "🎨",
    themeColor: "sky",
    gradient: "from-sky-400 to-indigo-500",
    description: "크레용보다 부드럽고 유화만큼 꾸덕꾸덕하고 선명한 텍스처! 그라데이션 및 블렌딩 문지르기 연산기를 활용해 붉게 타오르는 낭만적인 노을 하늘을 캔버스에 채색해 보세요.",
    missions: [
      { id: "op_m1", text: "내가 직접 캔버스나 드로잉북에 칠한 예쁜 오일파스텔 드로잉 또는 알록달록 파스텔 세트 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "op_m2", text: "오일파스텔 입자를 부드럽게 펼치기 위해 손가락이나 화장솜 외에 사용하는 흰색 단단히 밀착된 연필형 종이 도구 이름 쓰기", points: 200, isCompleted: false, image: null },
      { id: "op_m3", text: "가상 블렌딩 그라데이션 믹서에서 3가지 다른 색상을 혼합해 은은한 파스텔 노을 구름 배경 생성해보기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "오일파스텔로 칠한 서로 다른 색상 경계면을 비벼서 경계를 없애고 스며들 듯 믹스시키는 가장 대표적 가공 기법은?",
        choices: ["블렌딩 / 스머징 (Blending)", "임파스토", "글레이징", "번아웃"],
        answer: 0
      },
      {
        question: "오일파스텔 작품 표면이 마르지 않고 끈적여서 가루가 흩날리거나 먼지가 앉는 것을 보존 마감하기 위해 전면 분사하는 도료는?",
        choices: ["바니시", "젯소", "픽사티브 (Fixative)", "신나"],
        answer: 2
      },
      {
        question: "밝은 계열 색을 두껍게 먼저 깔고 그 위에 어두운 색을 덮은 뒤 이쑤시개 같은 도구로 긁어 아래의 색상을 돋보이게 하는 기법은?",
        choices: ["콜라주", "스크래치 (Scratching)", "데칼코마니", "프로타주"],
        answer: 1
      },
      {
        question: "그림을 문지르기 위해 종이를 촘촘하고 단단하게 말아 연필 모양으로 다듬은, 매우 세밀한 틈새 스머징 전용 전처리 도구는?",
        choices: ["연필깎이", "찰필 (Paper Stump)", "지우개 펜", "목탄"],
        answer: 1
      },
      {
        question: "오일파스텔은 유분이 많으므로 얇은 복사용지 대신 표면 오일을 흡수 및 버텨낼 수 있는 드로잉 전용지의 추천 평량 두께 기준은?",
        choices: ["80g 이하", "100g 수준", "120g 수준", "200g 이상 (200g/㎡ ~ 300g/㎡)"],
        answer: 3
      }
    ]
  },
  {
    id: "lizard",
    name: "도마뱀",
    emoji: "🦎",
    themeColor: "green",
    gradient: "from-green-500 to-emerald-600",
    description: "소리 없이 다가오는 초소형 귀요미 힐링 메이트! 온습도 케어 연산기에서 최적의 사육장 환경 수치와 영양 밸런스를 세팅해 건강한 반려 게코 도마뱀을 관찰해 보세요.",
    missions: [
      { id: "lz_m1", text: "우리 집 도마뱀 사육장(비바리움), 영양제, 혹은 귀여운 게코 도마뱀을 관찰 중인 생생한 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "lz_m2", text: "인기 반려 게코 도마뱀인 '크레'와 '레게'의 한글 정식 명칭(크레스티드게코, 레오파드게코) 바르게 콤마로 나열해 입력하기", points: 200, isCompleted: false, image: null },
      { id: "lz_m3", text: "사육장 온습도 및 칼슘/D3 비율 조율 시뮬레이션을 가동해 도마뱀의 쾌적 기분 수치 100% 만들기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "살아있는 귀뚜라미나 밀웜 급여 없이도, 전용 가루 사료(슈퍼푸드)만 물에 개어 급여하면 완벽히 양육 가능한 도마뱀 종류는?",
        choices: ["비어디 드래곤", "그린 이구아나", "크레스티드 게코 (Crested Gecko)", "사바나 모니터"],
        answer: 2
      },
      {
        question: "파충류 사육에서 특히 칼슘과 비타민 D3가 극도로 결핍될 때 발생하여 도마뱀 골격이 연화되고 휘어지는 뼈 대사성 골 질환은?",
        choices: ["MBD (Metabolic Bone Disease)", "백점병", "탈피 부전", "식체 사태"],
        answer: 0
      },
      {
        question: "도마뱀이 주기적으로 자라나며 옷을 벗는 탈피 시기 도중, 수분이 모자라 꼬리나 발가락 끝에 껍질이 남아 수축되는 위험 증상은?",
        choices: ["탈수", "탈피 부전 (Incomplete Shedding)", "거식 상태", "장폐색"],
        answer: 1
      },
      {
        question: "게코 도마뱀이 적의 공격이나 포식 위험, 과도한 공포에 노출되었을 때 생리적으로 꼬리를 떼어내고 도망가는 세포 자기방어 기법은?",
        choices: ["자절 현상 (Autotomy)", "변태", "동면", "탈각"],
        answer: 0
      },
      {
        question: "인공 조형물이 아닌 실제 생목, 습성 이끼, 참나무 유목 및 미생물을 넣어 생태계 순환을 돕는 자연 모방 사육장을 일컫는 용어는?",
        choices: ["아쿠아리움", "테라리움", "팔루다리움", "비바리움 (Vivarium)"],
        answer: 3
      }
    ]
  },
  {
    id: "insect",
    name: "곤충",
    emoji: "🪲",
    themeColor: "violet",
    gradient: "from-violet-600 to-purple-700",
    description: "자연의 신비가 깃든 단단한 갑옷과 날개짓! 사슴벌레와 장수풍뎅이의 유충 사육 매트 수분 및 참나무 수액 당도 최적화 믹서로 생물 관찰 미션을 정복해 보세요.",
    missions: [
      { id: "is_m1", text: "내가 직접 키우거나 야외 참나무 숲에서 만난 멋진 장수풍뎅이, 사슴벌레, 또는 나비 곤충 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "is_m2", text: "곤충 신체 구조를 이루는 3대 핵심 분할 부위(머리, 가슴, 배) 이름 순서대로 바르게 입력하기", points: 200, isCompleted: false, image: null },
      { id: "is_m3", text: "사육통 매트 온습도 및 곤충젤리 배치 연산을 돌려 유충을 번데기 단계로 성공적으로 변태시키기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "알 -> 유충 -> 용(번데기) -> 성충 단계를 예외 없이 고스란히 거쳐 완전히 껍질을 탈바꿈해 거듭나는 곤충의 일대기는?",
        choices: ["완전변태 (Complete Metamorphosis)", "불완전변태", "직접 발달", "무변태 성장"],
        answer: 0
      },
      {
        question: "장수풍뎅이와 사슴벌레가 야생에서 밤중에 몰려들어 강력한 칼로리를 섭취하는 참나무 표면의 단 맛이 나는 진득한 영양물질은?",
        choices: ["피톤치드", "참나무 수액 (Tree Sap)", "송진", "빗물"],
        answer: 1
      },
      {
        question: "톱밥 유충 매트 대신 특정 균 배양액을 가득 주입하여 유충이 고영양 참나무 균사를 취식해 엄청나게 고속 대형화 자라게 하는 입자는?",
        choices: ["톱밥 매트", "균사병 (Mycelium Bottle)", "황토 매트", "코코피트"],
        answer: 1
      },
      {
        question: "곤충 외피를 튼튼하게 이루는 천연 다당류 복합체 성분으로, 외부 충격과 체내 수분 탈실을 견고히 방어해 주는 각질 껍데기는?",
        choices: ["콜라겐", "칼슘판", "키틴질 (Chitin)", "케라틴"],
        answer: 2
      },
      {
        question: "사슴벌레, 장수풍뎅이, 하늘소 같은 딱정벌레목 성충 곤충의 다리는 좌우를 합쳐 총 몇 개를 지니고 있을까요?",
        choices: ["4개", "6개", "8개", "10개"],
        answer: 1
      }
    ]
  },
  {
    id: "soccer",
    name: "축구",
    emoji: "⚽",
    themeColor: "blue",
    gradient: "from-blue-500 to-indigo-600",
    description: "초록 잔디 위에서 펼쳐지는 11 대 11의 전술 드라마! 전술 포메이션 보드와 슈팅 궤적 연산기를 가동해 멋진 프리킥 골과 승리를 지휘해 보세요.",
    missions: [
      { id: "sc_m1", text: "오늘 축구를 차며 땀 흘린 구장 전경, 내 전용 축구화, 또는 응원하는 프로팀 유니폼 사진 업로드", points: 150, isCompleted: false, image: null },
      { id: "sc_m2", text: "축구의 대표적 전술 대형 중 수비수 4명, 미드필더 4명, 공격수 2명을 배치하는 포메이션 명칭 적기", points: 200, isCompleted: false, image: null },
      { id: "sc_m3", text: "가상 전술 보드 시뮬레이션에서 공격수에게 패스 루트 3선을 완전히 열어 주어 전술 찬스 메이킹하기", points: 100, isCompleted: false, image: null }
    ],
    quiz: [
      {
        question: "패스 킥이 나가는 시점에 공격 측 선수가 골라인 방향의 상대 마지막 두 번째 수비수(골키퍼 포함)보다 전진해 있을 때 선언되는 반칙은?",
        choices: ["오프사이드 (Offside)", "파울", "핸들링", "코너킥"],
        answer: 0
      },
      {
        question: "자기 진영 패널티 에리어 내에서 수비팀이 고의적이거나 직접 프리킥에 해당하는 파울을 행했을 때 키커와 키퍼가 11m에서 겨루는 슛은?",
        choices: ["간접 프리킥", "페널티 킥 (Penalty Kick)", "골킥", "스로인"],
        answer: 1
      },
      {
        question: "한 명의 선수가 정규 한 게임 경기 시간 내에 무려 3번 이상의 득점을 기록하는 영광스러운 대기록의 축구 칭호 명칭은?",
        choices: ["해트트릭 (Hat-trick)", "멀티골", "포트트릭", "퍼펙트스코어"],
        answer: 0
      },
      {
        question: "축구공을 찼을 때 회전 방향 기압차로 인해 궤적이 바나나처럼 크게 휘어지는 물리 법칙 현상을 가리키는 정식 물리학 명칭은?",
        choices: ["코리올리 효과", "마그누스 효과 (Magnus Effect)", "도플러 효과", "베르누이 법칙"],
        answer: 1
      },
      {
        question: "KBO 야구와 달리, 전반과 후반으로 칼같이 나누어진 전격 정규 프로 축구 경기의 순수 총 시합 진행 시간은?",
        choices: ["60분", "80분", "90분", "100분"],
        answer: 2
      }
    ]
  }
];
