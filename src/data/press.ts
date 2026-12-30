// 프레스 페이지(/press) 내용은 모두 이 파일에서 고친다.
// 값이 null이거나 배열이 비어 있으면 화면에 '준비 중'으로 나온다.
// 문구는 ko(한국어)와 en(영어)을 함께 적는다. 화면의 기본 언어는 영어다.
// 이미지는 public/press/<slug>/ 에 넣고 images에 추가한다.

export type Localized = { ko: string; en: string };

export const PRESS_UPDATED = '2026.12.30';

type Studio = { name: string; email: string };

export const studios = {
  windup: { name: 'WINDUP', email: 'contact@windup.world' },
  bitpick: { name: 'BITPICK', email: 'contact@bitpickgames.com' },
} satisfies Record<string, Studio>;

export type PressImage = {
  file: string;
  caption: Localized;
  width: number;
  height: number;
};

export type PressRelease = { date: string; title: Localized; href: string };

export type PressGame = {
  slug: string;
  name: string;
  nameKo: string;
  studio: Studio;
  /** 카드와 상단 배경색 */
  tone: 'orange' | 'blue' | 'sand' | 'green';
  genre: Localized;
  release: Localized;
  tagline: Localized;
  steamUrl: string | null;
  trailerId: string | null;
  /** 전체 자료 ZIP 주소 */
  kitUrl: string | null;
  /** 편집용 영상 원본 주소 */
  videoFileUrl: string | null;
  facts: {
    publisher: string | null;
    platform: string | null;
    price: string | null;
    players: Localized | null;
    languages: Localized | null;
  };
  short: Localized;
  long: Localized | null;
  quote: { text: Localized; by: Localized } | null;
  /** 첫 번째 이미지가 대표 이미지 */
  images: PressImage[];
  logoUrl: string | null;
  usage: Localized | null;
  releases: PressRelease[];
};

export const pressGames: PressGame[] = [
  {
    slug: 'pan-please',
    name: 'PAN, PLEASE!',
    nameKo: '팬, 플리즈!',
    studio: studios.bitpick,
    tone: 'orange',
    genre: { ko: '리듬 · 요리', en: 'Rhythm, cooking' },
    release: { ko: '2027 상반기 예정', en: 'First half of 2027' },
    tagline: { ko: '박자에 맞춰 집고, 굽고, 내놓는다', en: 'Grab, sizzle and serve on the beat' },
    steamUrl: 'https://store.steampowered.com/app/5375350/Pan_Please/',
    trailerId: '24gQ3UxWS3E',
    kitUrl: null,
    videoFileUrl: null,
    facts: {
      publisher: 'BITPICK',
      platform: 'PC (Steam)',
      price: null,
      players: { ko: '1인용', en: 'Single-player' },
      languages: {
        ko: '한국어, 영어, 일본어, 중국어(간체·번체), 프랑스어, 독일어, 스페인어(스페인·중남미), 포르투갈어(브라질), 러시아어, 폴란드어',
        en: 'English, Korean, Japanese, Chinese (Simplified, Traditional), French, German, Spanish (Spain, Latin America), Portuguese (Brazil), Russian, Polish',
      },
    },
    short: {
      ko: '잡고. 박자 맞춰 지지고. 내놓고. 빚 갚고. 프라이팬 하나로 빚더미 작은 가게를 팬 세 개, 날아다니는 접시, 끝나지 않는 골든타임의 전자동 주방으로 키우는 리듬 쿠킹 로그라이트. 팬을 끌고, 박자를 느껴라.',
      en: 'Grab. Sizzle on the beat. Serve. Pay the debt. A rhythm cooking roguelite where one frying pan grows a broke little shop into a fully automated kitchen storm: three pans, flying plates and GOLDEN TIME that never ends. Drag the pan, feel the beat.',
    },
    long: null,
    quote: null,
    images: [
      { file: 'pan-please-key-art.jpg', caption: { ko: '대표 이미지', en: 'Key art' }, width: 1920, height: 1080 },
      { file: 'pan-please-golden-time.jpg', caption: { ko: '골든 타임이 시작된 주방', en: 'Golden Time begins in the kitchen' }, width: 1920, height: 1080 },
      { file: 'pan-please-three-pans.jpg', caption: { ko: '팬 세 개로 이어 가는 피버', en: 'Fever with three pans going' }, width: 1920, height: 1080 },
    ],
    logoUrl: null,
    usage: {
      ko: '기사, 영상, 방송에서 《PAN, PLEASE!》를 다룰 때 자유롭게 쓸 수 있습니다. 로고는 변형하지 말아 주세요.',
      en: 'You may use these materials in articles, videos and streams covering PAN, PLEASE! Please do not alter the logo.',
    },
    releases: [],
  },
  {
    slug: 'festisle',
    name: 'FESTISLE',
    nameKo: '페스트아일',
    studio: studios.bitpick,
    tone: 'blue',
    genre: { ko: '3D 시뮬레이션', en: '3D simulation' },
    release: { ko: '2027 상반기 예정', en: 'First half of 2027' },
    tagline: { ko: '작은 섬에 노점과 축제를 짓는다', en: 'Build a tiny island festival, one stall at a time' },
    steamUrl: null,
    trailerId: '3Vd0lFqGbqk',
    kitUrl: null,
    videoFileUrl: null,
    facts: {
      publisher: null,
      platform: 'PC (Steam)',
      price: null,
      players: null,
      languages: {
        ko: '한국어, 영어, 일본어, 중국어(간체·번체), 독일어, 프랑스어, 스페인어, 포르투갈어(브라질), 러시아어',
        en: 'English, Korean, Japanese, Chinese (Simplified, Traditional), German, French, Spanish, Portuguese (Brazil), Russian',
      },
    },
    short: {
      ko: '노점 하나씩, 작은 섬의 축제를 지어 보세요. 노점 뒤에 무엇이 있느냐에 따라 무엇이 될지 정해지고, 주변에 원하는 것을 채워 주면 상인과 함께 문을 엽니다. 여름 등불 야시장부터 눈 내리는 크리스마스 마켓까지, 아늑한 축제 여덟 곳.',
      en: 'Build a tiny island festival, one stall at a time. What stands behind a stall decides what it becomes; fill what it asks for around it and it springs open with its keeper. Eight cozy festivals, from summer lanterns to a snowy Christmas market.',
    },
    long: null,
    quote: null,
    images: [
      { file: 'festisle-key-art.jpg', caption: { ko: '대표 이미지', en: 'Key art' }, width: 1232, height: 706 },
      { file: 'festisle-night-market.jpg', caption: { ko: '등불을 켠 야시장', en: 'The night market with its lanterns lit' }, width: 1920, height: 1080 },
      { file: 'festisle-cherry-blossoms.jpg', caption: { ko: '벚나무 아래 무대와 소풍 자리', en: 'A stage and picnics under the cherry trees' }, width: 1920, height: 1080 },
    ],
    logoUrl: null,
    usage: null,
    releases: [],
  },
  {
    slug: 'key-department',
    name: 'KEY DEPARTMENT',
    nameKo: '키 디파트먼트',
    studio: studios.windup,
    tone: 'sand',
    genre: { ko: '1인칭 직업 시뮬레이션', en: 'First-person job simulator' },
    release: { ko: '2027 상반기 예정', en: 'First half of 2027' },
    tagline: { ko: '국가가 허락한 열쇠만 깎는다', en: 'Cut only the keys the State allows' },
    steamUrl: null,
    trailerId: 'zJr2W-GMlt8',
    kitUrl: null,
    videoFileUrl: null,
    facts: {
      publisher: null,
      platform: 'PC (Steam)',
      price: null,
      players: null,
      languages: { ko: '12개 언어', en: '12 languages' },
    },
    short: {
      ko: '톱과 쇠줄로 황동 열쇠를 직접 깎는 1인칭 직업 시뮬레이션입니다. 지시서대로 홈을 파고 시험 자물쇠에 꽂아 돌려 보세요. 모든 현관 열쇠의 사본은 주거부로 갑니다. 그런데 이웃이 몰래 한 자루 더 부탁해 왔습니다. 주거부는 재료를 하나씩 셉니다.',
      en: 'Cut keys by hand in a first-person job simulator. Read each order, saw and file the brass, then turn the key in a test lock. The Ministry gets a copy of every front door. A neighbour wants one off the books. The Ministry counts the blanks.',
    },
    long: null,
    quote: null,
    images: [
      { file: 'key-department-key-art.jpg', caption: { ko: '대표 이미지', en: 'Key art' }, width: 1920, height: 1080 },
      { file: 'key-department-key-cutting.jpg', caption: { ko: '작업대에서 열쇠 홈 깎기', en: 'Cutting a key at the bench' }, width: 1920, height: 1080 },
      { file: 'key-department-workshop.jpg', caption: { ko: '제7구역 공인 열쇠 복제소', en: 'The Licensed Key Duplication Office, District 7' }, width: 1920, height: 1080 },
    ],
    logoUrl: null,
    usage: null,
    releases: [],
  },
  {
    // 개발 코드명 Paintframe
    slug: 'palettia',
    name: 'PALETTIA',
    nameKo: '팔레티아',
    studio: studios.windup,
    tone: 'green',
    genre: { ko: '1인칭 페인팅 어드벤처', en: 'First-person painting adventure' },
    release: { ko: '2027 상반기 예정', en: 'First half of 2027' },
    tagline: { ko: '당신의 색으로 채워가는 작은 섬', en: 'Paint a view, then walk right into it' },
    steamUrl: null,
    trailerId: 'ZSYW_LFn9rM',
    kitUrl: null,
    videoFileUrl: null,
    facts: {
      publisher: null,
      platform: 'PC (Steam)',
      price: null,
      players: null,
      languages: null,
    },
    short: {
      ko: '종이에 붓을 대면 눈앞의 풍경까지 물듭니다. 팔레티아는 색을 잃은 네 섬을 여행하며 원하는 색으로 풍경을 그리는 1인칭 페인팅 게임입니다. 밑그림을 따라 첫 획을 그어 보세요. 의자에서 일어나면 방금 칠한 풍경 속을 걸을 수 있어요.',
      en: 'Paint a view, then walk right into it. Palettia is a cozy first-person painting game where your brush brings colour back to four islands. Follow a sketch or go your own way. No drawing experience needed.',
    },
    long: null,
    quote: null,
    images: [
      { file: 'palettia-key-art.jpg', caption: { ko: '대표 이미지', en: 'Key art' }, width: 1232, height: 706 },
      { file: 'palettia-windmill-easel.jpg', caption: { ko: '풍차 언덕을 그리는 이젤', en: 'Painting the windmill hill at the easel' }, width: 1920, height: 1080 },
      { file: 'palettia-paintbox-village.jpg', caption: { ko: '물감 마을에 놓인 이젤', en: 'An easel in Paintbox Village' }, width: 1920, height: 1080 },
    ],
    logoUrl: null,
    usage: null,
    releases: [],
  },
];

export const pressImage = (game: PressGame, image: PressImage) => `/press/${game.slug}/${image.file}`;
