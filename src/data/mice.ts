export type Grip = "palm" | "claw" | "fingertip";
export type Shape = "symmetrical" | "ergo";
export type Hump = "center" | "back" | "front";
export type AimAffinity = "flick" | "balanced" | "tracking";

export interface Mouse {
  id: string;
  name: string;
  brand: string;
  /** 원 단위 국내 기준가 */
  price: number;
  /** g */
  weight: number;
  /** mm */
  dimensions: { length: number; width: number; height: number };
  shape: Shape;
  hump: Hump;
  recommendedGrips: Grip[];
  aimAffinity: AimAffinity;
  /** 프로씬 사용 태그 (리그/종목 단위로 표기, 실제 선수명은 운영 시 검증 후 교체) */
  proPlayers: string[];
  tags: string[];
  /** public/images/mice/[id].png 파일을 넣으면 자동 표시, 없으면 폴백 UI */
  imagePath: string;
}

const img = (id: string) => `/images/mice/${id}.png`;

export const MICE: Mouse[] = [
  {
    id: "logitech-gpx-superlight-2",
    name: "G PRO X 슈퍼라이트 2",
    brand: "로지텍",
    price: 199000,
    weight: 60,
    dimensions: { length: 125, width: 63.5, height: 40 },
    shape: "symmetrical",
    hump: "center",
    recommendedGrips: ["palm", "claw"],
    aimAffinity: "balanced",
    proPlayers: ["CS2 프로 최다 사용", "VCT 프로"],
    tags: ["무난한 표준 쉘", "가벼운 클릭"],
    imagePath: img("logitech-gpx-superlight-2"),
  },
  {
    id: "pulsar-x2v2-mini",
    name: "X2V2 미니",
    brand: "펄사",
    price: 129000,
    weight: 51,
    dimensions: { length: 115.6, width: 60.6, height: 36.6 },
    shape: "symmetrical",
    hump: "back",
    recommendedGrips: ["claw", "fingertip"],
    aimAffinity: "flick",
    proPlayers: ["발로란트 세미프로"],
    tags: ["후방 등", "낮은 높이", "가벼운 클릭"],
    imagePath: img("pulsar-x2v2-mini"),
  },
  {
    id: "vgn-dragonfly-f1-pro-max",
    name: "잠자리 F1 PRO MAX",
    brand: "VGN",
    price: 69000,
    weight: 55,
    dimensions: { length: 121.2, width: 63.5, height: 37.6 },
    shape: "symmetrical",
    hump: "center",
    recommendedGrips: ["claw", "palm"],
    aimAffinity: "balanced",
    proPlayers: ["아마추어 대회 인기"],
    tags: ["가성비", "논슬립 코팅"],
    imagePath: img("vgn-dragonfly-f1-pro-max"),
  },
  {
    id: "razer-viper-v3-pro",
    name: "바이퍼 V3 프로",
    brand: "레이저",
    price: 219000,
    weight: 54,
    dimensions: { length: 127.1, width: 63.9, height: 39.9 },
    shape: "symmetrical",
    hump: "center",
    recommendedGrips: ["claw", "fingertip", "palm"],
    aimAffinity: "flick",
    proPlayers: ["CS2 프로", "VCT 프로"],
    tags: ["롱 쉘", "가벼운 클릭"],
    imagePath: img("razer-viper-v3-pro"),
  },
  {
    id: "razer-deathadder-v3-pro",
    name: "데스에더 V3 프로",
    brand: "레이저",
    price: 199000,
    weight: 63,
    dimensions: { length: 128, width: 68, height: 44 },
    shape: "ergo",
    hump: "back",
    recommendedGrips: ["palm", "claw"],
    aimAffinity: "tracking",
    proPlayers: ["CS2 프로", "오버워치 리그"],
    tags: ["인체공학", "넓은 약지 공간", "손목 부담 완화"],
    imagePath: img("razer-deathadder-v3-pro"),
  },
  {
    id: "zowie-u2",
    name: "U2",
    brand: "조위",
    price: 179000,
    weight: 60,
    dimensions: { length: 124, width: 65, height: 38 },
    shape: "symmetrical",
    hump: "back",
    recommendedGrips: ["claw", "fingertip"],
    aimAffinity: "flick",
    proPlayers: ["CS2 프로"],
    tags: ["클로 특화", "논슬립 코팅"],
    imagePath: img("zowie-u2"),
  },
  {
    id: "lamzu-maya",
    name: "마야",
    brand: "람주",
    price: 139000,
    weight: 45,
    dimensions: { length: 119, width: 62, height: 38 },
    shape: "symmetrical",
    hump: "center",
    recommendedGrips: ["claw", "fingertip"],
    aimAffinity: "flick",
    proPlayers: ["발로란트 세미프로"],
    tags: ["초경량", "가벼운 클릭"],
    imagePath: img("lamzu-maya"),
  },
  {
    id: "endgamegear-op1-8k",
    name: "OP1 8K",
    brand: "엔드게임기어",
    price: 109000,
    weight: 50,
    dimensions: { length: 118.2, width: 60.5, height: 37.2 },
    shape: "symmetrical",
    hump: "center",
    recommendedGrips: ["claw", "fingertip"],
    aimAffinity: "flick",
    proPlayers: ["CS2 세미프로"],
    tags: ["슬림 클로", "낮은 높이"],
    imagePath: img("endgamegear-op1-8k"),
  },
  {
    id: "pulsar-xlite-v3-mini",
    name: "Xlite V3 미니",
    brand: "펄사",
    price: 129000,
    weight: 52,
    dimensions: { length: 115.6, width: 63.4, height: 40.7 },
    shape: "ergo",
    hump: "back",
    recommendedGrips: ["palm", "claw"],
    aimAffinity: "tracking",
    proPlayers: ["에이펙스 스트리머"],
    tags: ["인체공학", "경량 에르고", "손목 부담 완화"],
    imagePath: img("pulsar-xlite-v3-mini"),
  },
  {
    id: "atk-blazing-sky-x1-pro",
    name: "블레이징 스카이 X1 프로",
    brand: "ATK",
    price: 89000,
    weight: 49,
    dimensions: { length: 127, width: 64, height: 40 },
    shape: "symmetrical",
    hump: "center",
    recommendedGrips: ["palm", "claw"],
    aimAffinity: "balanced",
    proPlayers: ["아마추어 대회 인기"],
    tags: ["가성비", "롱 쉘"],
    imagePath: img("atk-blazing-sky-x1-pro"),
  },
];

export const getMouse = (id: string) => MICE.find((m) => m.id === id);
