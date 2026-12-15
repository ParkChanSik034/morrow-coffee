// Morrow Coffee는 포트폴리오용 가상 브랜드입니다.
export const brand = {
  name: "Morrow Coffee",
  description: "정성껏 내린 커피와 머물기 좋은 공간. 모로우 커피입니다.",
  address: "서울시 여백구 모로우길 12 (가상 주소)",
  hours: "매일 10:00–21:00",
  lastOrder: "라스트 오더 20:30",
  phone: "010-0000-0000 (예시)",
  mapUrl: "", // 실제 고객 사이트에서는 지도 공유 URL을 입력합니다.
  hero: { src: "/images/hero.jpg", alt: "" },
  story: { src: "/images/story.jpg", alt: "나무 카운터에서 핸드드립 커피를 내리는 바리스타" },
  gallery: [
    { src: "/images/space.jpg", alt: "따스한 햇살이 들어오는 창가 좌석", caption: "Window Seat" },
    { src: "/images/gallery.jpg", alt: "나무 테이블 위의 라테와 구움과자", caption: "Coffee & Bakes" },
  ],
};

export const navigation = [
  { id: "about", label: "About" }, { id: "menu", label: "Menu" },
  { id: "space", label: "Space" }, { id: "location", label: "Location" },
  { id: "contact", label: "Contact" },
];

export const menu = [
  { name: "모로우 크림 라테", english: "Morrow Cream Latte", description: "고소한 에스프레소와 바닐라 크림", price: 6800 },
  { name: "시즌 필터 커피", english: "Seasonal Filter Coffee", description: "계절에 따라 달라지는 싱글 오리진", price: 6500 },
  { name: "플랫 화이트", english: "Flat White", description: "진한 더블 샷과 실키한 스팀 밀크", price: 5500 },
  { name: "오렌지 에스프레소 토닉", english: "Orange Espresso Tonic", description: "오렌지의 산뜻함과 에스프레소의 여운", price: 6500 },
  { name: "다크 초콜릿 모카", english: "Dark Chocolate Mocha", description: "카카오 풍미가 깊은 다크 초콜릿과 에스프레소", price: 6300 },
  { name: "솔티 버터 피낭시에", english: "Salted Butter Financier", description: "태운 버터의 향과 소금 한 꼬집", price: 3800 },
];

export const features = [
  { symbol: "bean", title: "Specialty Beans", description: "산지의 개성이 선명한 스페셜티 원두를 고릅니다." },
  { symbol: "sun", title: "Daily Roasting", description: "매일 소량으로 볶아 원두마다 어울리는 맛을 찾아갑니다." },
  { symbol: "seat", title: "Comfortable Space", description: "혼자 읽는 책 한 권부터 오래 나누는 대화까지." },
] as const;

