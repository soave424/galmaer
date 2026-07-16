import {
  Mission,
  Quiz,
  HallOfFameEntry,
  PredictionMatchup,
  CheeringTeam,
  DogHotspot,
  CatBreedSlide,
  CatCafe
} from "./types";

// 1. Baseball Initial Data
export const INITIAL_BASEBALL_MISSIONS: Mission[] = [
  { id: "b_m1", text: "KBO 야구 상식 퀴즈 3개 연속 맞추기", points: 150, isCompleted: false, image: null },
  { id: "b_m2", text: "프로야구 경기 실시간 관람하기", points: 200, isCompleted: false, image: null },
  { id: "b_m3", text: "금주의 프로야구 승부 예측 수행하기", points: 150, isCompleted: false, image: null }
];

export const INITIAL_BASEBALL_QUIZ: Quiz[] = [
  {
    question: "야구 경기에서 투수가 던진 공을 타자가 치지 않고 스트라이크 존을 통과하거나, 헛스윙했을 때 선언되는 심판의 판정은?",
    choices: ["볼 (Ball)", "스트라이크 (Strike)", "파울 (Foul)", "데드볼 (Dead Ball)"],
    answer: 1
  },
  {
    question: "야구 한 경기에서 한 타자가 1루타, 2루타, 3루타, 홈런을 모두 치는 진기록의 명칭은 무엇일까요?",
    choices: ["사이클링 히트 (Cycling Hit)", "그랜드 슬램 (Grand Slam)", "트리플 크라운 (Triple Crown)", "퍼펙트 게임 (Perfect Game)"],
    answer: 0
  },
  {
    question: "야구 수비 포지션 중 2루와 3루 사이를 수비하며 수비의 핵이라 불리는 포지션은?",
    choices: ["중견수 (Center Fielder)", "유격수 (Shortstop)", "1루수 (First Baseman)", "좌익수 (Left Fielder)"],
    answer: 1
  },
  {
    question: "투수가 단 한 명의 타자도 출루시키지 않고 승리하는 완벽한 게임의 명칭은?",
    choices: ["노히트 노런 (No-hit No-run)", "퍼펙트 게임 (Perfect Game)", "셧아웃 (Shutout)", "완봉승 (Complete Game)"],
    answer: 1
  },
  {
    question: "타석에 선 타자가 아웃되지 않고 베이스로 나아가는 것을 출루라고 합니다. 다음 중 사사구에 해당하지 않는 것은?",
    choices: ["볼넷 (Base on Balls)", "몸에 맞는 공 (Hit by Pitch)", "고의사구 (Intentional Walk)", "스트라이크 아웃 낫아웃 (Uncaught Third Strike)"],
    answer: 3
  }
];

export const INITIAL_BASEBALL_PREDICTIONS: PredictionMatchup[] = [
  { id: "pm1", home: "LG 트윈스", away: "삼성 라이온즈", homeColor: "bg-red-700", awayColor: "bg-blue-800", selectedWinner: null, actualWinner: "home" },
  { id: "pm2", home: "키움 히어로즈", away: "KIA 타이거즈", homeColor: "bg-amber-900", awayColor: "bg-red-600", selectedWinner: null, actualWinner: "away" },
  { id: "pm3", home: "SSG 랜더스", away: "NC 다이노스", homeColor: "bg-red-500", awayColor: "bg-indigo-900", selectedWinner: null, actualWinner: "home" },
  { id: "pm4", home: "KT 위즈", away: "두산 베어스", homeColor: "bg-slate-900", awayColor: "bg-blue-900", selectedWinner: null, actualWinner: "away" },
  { id: "pm5", home: "롯데 자이언츠", away: "한화 이글스", homeColor: "bg-blue-600", awayColor: "bg-orange-500", selectedWinner: null, actualWinner: "home" }
];

export const INITIAL_CHEERING_TEAMS: CheeringTeam[] = [
  { name: "KIA 타이거즈", rank: 1, votes: 3420, color: "from-red-600 to-rose-700" },
  { name: "LG 트윈스", rank: 2, votes: 3110, color: "from-red-700 to-pink-800" },
  { name: "삼성 라이온즈", rank: 3, votes: 2980, color: "from-blue-700 to-indigo-800" },
  { name: "KT 위즈", rank: 4, votes: 2150, color: "from-slate-800 to-slate-900" },
  { name: "SSG 랜더스", rank: 5, votes: 1980, color: "from-red-500 to-red-600" },
  { name: "두산 베어스", rank: 6, votes: 1840, color: "from-blue-900 to-slate-800" },
  { name: "롯데 자이언츠", rank: 7, votes: 1720, color: "from-blue-600 to-cyan-700" },
  { name: "한화 이글스", rank: 8, votes: 1530, color: "from-orange-500 to-orange-600" },
  { name: "NC 다이노스", rank: 9, votes: 1210, color: "from-indigo-900 to-indigo-950" },
  { name: "키움 히어로즈", rank: 10, votes: 1050, color: "from-amber-900 to-amber-950" }
];

export const INITIAL_BASEBALL_HALL: HallOfFameEntry[] = [
  { name: "김야구", date: "2026.07.12", score: 5, title: "야구 예측의 신" },
  { name: "이홈런", date: "2026.07.10", score: 4, title: "야구 척척박사" },
  { name: "최투수", date: "2026.07.05", score: 4, title: "퍼펙트 프레딕터" },
  { name: "전안타", date: "2026.07.01", score: 3, title: "안타 제조기" },
  { name: "권도루", date: "2026.06.28", score: 3, title: "바람의 아들" }
];


// 2. Dog Initial Data
export const INITIAL_DOG_MISSIONS: Mission[] = [
  { id: "d_m1", text: "강아지 종류 5개 올바르게 적어서 외우기", points: 200, isCompleted: false, image: null },
  { id: "d_m2", text: "강아지 쓰다듬어보고 교감하는 사진 인증하기", points: 300, isCompleted: false, image: null }
];

export const INITIAL_DOG_QUIZ: Quiz[] = [
  {
    question: "강아지가 꼬리를 수평이나 낮게 살살 흔들며 몸을 전체적으로 비트는 행동의 주된 감정적 표현은 무엇일까요?",
    choices: ["경계와 위협", "불안과 긴장", "반가움과 호의", "극도의 공포"],
    answer: 2
  },
  {
    question: "강아지 신체 부위 중 체온을 조절하고 미끄러짐을 방지하며 걷거나 뛸 때 충격을 부드럽게 흡수해주는 곳은?",
    choices: ["귀", "발바닥 패드", "꼬리", "코"],
    answer: 1
  },
  {
    question: "강아지에게 먹이면 적혈구를 파괴하여 심각한 빈혈과 중독 증상을 일으켜 매우 치명적인 음식은?",
    choices: ["초콜릿과 양파", "닭가슴살과 두부", "고구마와 황태", "사과와 배"],
    answer: 0
  },
  {
    question: "강아지가 코를 촉촉하게 유지하는 가장 큰 생물학적 이유는 무엇일까요?",
    choices: ["외모를 더 예쁘게 보이기 위해", "냄새 분자를 잘 포집하여 후각 능력을 극대화하기 위해", "눈물을 배출하기 위해", "기침을 방지하기 위해"],
    answer: 1
  },
  {
    question: "강아지가 꼬리를 양 다리 사이로 완전히 집어넣고 귀를 뒤로 눕히는 자세가 뜻하는 상태는 무엇일까요?",
    choices: ["행복하고 편안함", "사냥하기 직전의 흥분", "복종과 두려움/공포", "주인에게 놀자고 조르는 상태"],
    answer: 2
  }
];

export const INITIAL_DOG_HALL: HallOfFameEntry[] = [
  { name: "김말티", date: "2026.07.13", score: 5, title: "견종 마스터" },
  { name: "이푸들", date: "2026.07.11", score: 4, title: "댕댕이 수호천사" },
  { name: "최시바", date: "2026.07.09", score: 4, title: "훈련 명장" },
  { name: "박리버", date: "2026.07.06", score: 3, title: "천재 조련사" },
  { name: "권비숑", date: "2026.07.03", score: 3, title: "간식 조달자" },
  { name: "한도베", date: "2026.06.30", score: 3, title: "서열 1위 동반자" }
];

export const DOG_HOTSPOTS: DogHotspot[] = [
  { id: "dh_nose", part: "코 (Nose)", title: "뛰어난 후각 & 체온 조절", description: "사람보다 최고 1억 배 이상 뛰어난 후각 세포를 지녔으며, 공기를 들이마시면서 체온을 조절하고 감정을 식별합니다.", x: 23, y: 31 },
  { id: "dh_eye", part: "눈 (Eye)", title: "넓은 시야 & 시각 소통", description: "사람보다 넓은 약 250도의 시야각을 보유하고 있으나 적색과 녹색을 구별하지 못하는 적녹색맹에 가깝습니다.", x: 28, y: 24 },
  { id: "dh_ear", part: "귀 (Ear)", title: "감정 표현 & 소리 감지", description: "소리의 미세한 진동을 완벽히 감지하며 방향을 잡기 위해 귀 근육을 각각 다르게 회전시키고 감정을 표현합니다.", x: 37, y: 19 },
  { id: "dh_tail", part: "꼬리 (Tail)", title: "감정 표현 & 완벽한 밸런스", description: "달리거나 방향을 전환할 때 중심 축 역할을 하여 신체 밸런스를 잡아주고 꼬리 흔들기로 기쁨이나 긴장을 나타냅니다.", x: 89, y: 40 },
  { id: "dh_paw", part: "발바닥 (Paw)", title: "체온 조절 & 완벽 충격 흡수", description: "지면과의 마찰로부터 관절을 보호하는 견고한 무지방 패드로 구성되어 있으며, 유일하게 땀샘이 있어 열을 배출합니다.", x: 50, y: 88 }
];


// 3. Cat Initial Data
export const INITIAL_CAT_MISSIONS: Mission[] = [
  { id: "c_m1", text: "화면의 고양이 기분을 살펴서 3번 완벽히 쓰다듬기", points: 200, isCompleted: false, image: null },
  { id: "c_m2", text: "아는 고양이 종류 5개 적어 제출하기", points: 100, isCompleted: false, image: null },
  { id: "c_m3", text: "고양이 사전에 키워드 검색해 정보 찾아보기", points: 100, isCompleted: false, image: null }
];

export const INITIAL_CAT_QUIZ: Quiz[] = [
  {
    question: "고양이가 행복하고 극도로 편안한 감정 상태이거나 몸을 스스로 안정시키고자 할 때 목 깊은 곳에서 내는 가르릉 소리의 명칭은?",
    choices: ["하악질 (Hissing)", "하울링 (Howling)", "골골송 (Purring)", "채터링 (Chattering)"],
    answer: 2
  },
  {
    question: "고양이의 가늘고 긴 수염이 담당하는 아주 중요한 감각적 역할이 아닌 것은?",
    choices: ["좁은 통로를 지나갈 수 있는지 너비를 감지함", "바람의 세기와 기압 변화를 포착함", "사물의 촉감과 눈 앞 장애물과의 거리를 인지함", "체온을 직접 높이거나 낮춤"],
    answer: 3
  },
  {
    question: "고양이가 귀를 옆으로 완전히 바짝 눕히는 소위 '마징가 귀' 상태일 때 의미하는 감정은 무엇일까요?",
    choices: ["극도로 긴장함, 경계 및 분노", "매우 편안하고 졸린 상태", "배가 고파서 애교 부리는 상태", "사냥감을 포획해서 기쁨"],
    answer: 0
  },
  {
    question: "고양이는 발톱을 보호하고 소리 없이 살금살금 걷기 위해 걸을 때 발톱을 어떻게 하나요?",
    choices: ["발가락 근육 안으로 숨겨 넣어 보관한다", "발톱을 모래에 갈아서 갈아 없앤다", "항상 바깥으로 단단히 노출시킨다"],
    answer: 0
  },
  {
    question: "고양이가 꼬리를 바짝 수직으로 세우고 주인에게 살랑살랑 다가오는 행동은 무슨 뜻일까요?",
    choices: ["위협과 텃세", "친근함과 매우 신뢰하고 반가움", "사냥 준비 돌입", "극도의 슬픔"],
    answer: 1
  }
];

export const INITIAL_CAT_HALL: HallOfFameEntry[] = [
  { name: "이냥이", date: "2026.07.14", score: 5, title: "일등 집사" },
  { name: "김샴", date: "2026.07.12", score: 5, title: "캣휠 마스터" },
  { name: "한뱅갈", date: "2026.07.09", score: 4, title: "츄르 배급자" },
  { name: "박러블", date: "2026.07.07", score: 4, title: "털제거 고수" },
  { name: "나폴드", date: "2026.07.04", score: 3, title: "식빵 감별사" },
  { name: "정먼치", date: "2026.07.01", score: 3, title: "골골송 감상자" },
  { name: "곽렉돌", date: "2026.06.28", score: 3, title: "장난감 장인" },
  { name: "임터키", date: "2026.06.25", score: 3, title: "숨숨집 건축가" },
  { name: "천노숲", date: "2026.06.20", score: 3, title: "정수기 세척왕" },
  { name: "구페시", date: "2026.06.15", score: 3, title: "스크래처 대부" }
];

export const CAT_BREEDS_SLIDER: CatBreedSlide[] = [
  {
    id: "cb1",
    name: "삼색 고양이 (Calico)",
    emoji: "🐈",
    imageAlt: "삼색 고양이 일러스트",
    description: "흰색, 검은색, 주황색 세 가지 색상이 오밀조밀 뒤섞인 매혹적인 고양이입니다. 성염색체(X) 결정 방식 때문에 삼색 고양이의 99% 이상이 전부 암컷이라는 신비로운 생물학적 비밀을 품고 있습니다.",
    temperament: "독립심이 뛰어나고, 무척 똑똑하며 주인을 지키려는 모성애가 강함"
  },
  {
    id: "cb2",
    name: "샴 고양이 (Siamese)",
    emoji: "🐱",
    imageAlt: "샴 고양이 일러스트",
    description: "고양이계의 여왕으로 불리며, 얼굴 중앙과 귀, 발끝, 꼬리 부위가 짙은 초콜릿색 포인트로 감싸여 있고 사파이어빛 아름다운 파란 눈이 인상적입니다. 체온이 낮을수록 검은 포인트 털색이 더 짙어지는 기묘한 성질이 있습니다.",
    temperament: "사교성이 엄청나고 소통을 좋아하는 전형적인 애교쟁이 수다쟁이"
  },
  {
    id: "cb3",
    name: "러시안 블루 (Russian Blue)",
    emoji: "🐈‍⬛",
    imageAlt: "러시안 블루 일러스트",
    description: "은빛이 살포시 감도는 신비롭고 고혹적인 푸른 회색 단색 털을 입고 있으며 탄탄하고 날렵한 포린 체형을 가졌습니다. 눈 색상이 태어났을 때는 옅은 청회색이었다가 노란색을 거쳐 초록색으로 변하는 신비한 묘종입니다.",
    temperament: "조용하고 수줍음이 많으며, 가족에게 깊은 신뢰와 순종적인 태도"
  },
  {
    id: "cb4",
    name: "페르시안 (Persian)",
    emoji: "🦁",
    imageAlt: "페르시안 고양이 일러스트",
    description: "품위 넘치는 풍성하고 긴 장모 털과 낮고 납작한 매력 넘치는 코를 지녀 귀부인의 품격을 풍기는 대표적인 고양이입니다. 털 날림이 꽤 심해 매일 정성스럽게 빗질을 해줘야 하는 수고가 필요하지만 존재감이 압도적입니다.",
    temperament: "매우 온화하고 얌전하며 활동량이 적어 침대나 소파에서 쉬는 것을 선호"
  }
];

export const CAT_CAFES_DATA: CatCafe[] = [
  // Seoul
  {
    id: "sc1",
    name: "냥이랜드 홍대본점",
    lat: 37.5543,
    lng: 126.9213,
    city: "seoul",
    address: "서울특별시 마포구 홍익로6길 10",
    rating: 4.8,
    description: "귀여운 30마리의 묘종과 넓은 실내 놀이터에서 힐링할 수 있는 서울 대표 고양이 카페입니다."
  },
  {
    id: "sc2",
    name: "강남 숲속냥이정원",
    lat: 37.4981,
    lng: 127.0276,
    city: "seoul",
    address: "서울특별시 강남구 강남대로 428",
    rating: 4.7,
    description: "친자연 우드 인테리어와 삼색 고양이 명예 매니저가 상주하는 따뜻한 분위기의 힐링 카페."
  },
  {
    id: "sc3",
    name: "혜화동 대학로 냥이쉼터",
    lat: 37.5824,
    lng: 127.0018,
    city: "seoul",
    address: "서울특별시 종로구 대학로 120",
    rating: 4.6,
    description: "개냥이들이 무릎 위에 직접 스르륵 올라와 잠을 자는 무릎냥 천국 공간입니다."
  },
  // Busan
  {
    id: "bc1",
    name: "서면 냐옹냐옹 쉼터",
    lat: 35.1584,
    lng: 129.0595,
    city: "busan",
    address: "부산광역시 부산진구 중앙대로 692",
    rating: 4.9,
    description: "부산 서면 중심가에서 유기묘들과 소통하며 입양도 매칭하는 선한 영향력을 펼치는 공간."
  },
  {
    id: "bc2",
    name: "해운대 오션캣 테라스",
    lat: 35.1594,
    lng: 129.1585,
    city: "busan",
    address: "부산광역시 해운대구 해운대해변로 264",
    rating: 4.8,
    description: "창밖으로 아름다운 푸른 바다 전경을 보며 고양이들의 발바닥 젤리를 만질 수 있는 명소."
  }
];

export const CAT_DICTIONARY: Record<string, string> = {
  "꼬리": "💡 고양이 꼬리 언어:\n- 수직으로 바짝 올림: 매우 반갑고 친근함, 애정 표현!\n- 살랑살랑 살짝 흔듦: 평온하고 흥미로운 사물을 바라보고 있음.\n- 좌우로 팍팍 세게 침: 기분이 나쁨, 짜증 남, 즉시 터치를 멈추세요!\n- 부풀려 커짐: 극도의 경계와 방어 태세, 털 세우기.",
  "소리": "💡 고양이 소리 언어:\n- 야옹 (Meow): 사람과의 소통을 위해 진화시킨 유일한 울음소리 (배고픔, 문열어줘)\n- 골골송 (Purring): 고주파 진동음으로 극도의 행복, 고통 완화, 자기 치료를 의미함.\n- 하악 (Hissing): 침입자에 대한 격렬한 위협 및 즉각 경고.\n- 카카칵 (Chattering): 유리창 너머 사냥감을 보며 잡지 못해 내는 흥분 섞인 안타까운 소리.",
  "귀": "💡 고양이 귀 언어:\n- 정면을 곧게 향함: 호기심 가득, 집중 관찰 중.\n- 마징가 귀 (옆으로 바짝 누움): 짜증, 극도의 긴장, 공격 직전 경고 상태.\n- 뒤로 접힘: 공포심 폭발, 도망치고 싶은 극강의 스트레스.",
  "발바닥": "💡 고양이 발가락 & 발바닥 패드:\n- 꼬꼬마 젤리라고 불리는 귀여운 핑크/포도색 패드입니다.\n- 소리 없이 정숙하게 점프하고 쥐를 사냥하는 완벽 방음 기능을 갖추고 있습니다.\n- 긴장하거나 더우면 여기에 땀이 맺혀 흔적이 보입니다."
};
