export interface Estate {
  id: string;
  type: "heritage" | "seaside";
  title: { en: string; zh: string };
  description: { en: string; zh: string };
  features: string[]; 
  siteMapUrl: string; 
  bookingUrl?: string; 
  image: string; 
  heritageStatus?: string;
}

export const estates: Estate[] = [
  {
    id: "villa-palladio",
    type: "heritage",
    title: { en: "Villa Palladio", zh: "帕拉迪奥庄园" },
    description: { 
      en: "A Tuscan heritage mansion framed by ancient cypress gardens and artisanal stone masonry.",
      zh: "一座托斯卡纳风格的历史名邸，周围环绕着古老的柏树花园，并拥有精湛的石工艺术。"
    },
    features: ["Private Vineyard / 私人葡萄园", "17th Century Chapel / 17世纪礼拜堂", "Olive Groves / 橄榄林", "Stone Terrace / 石制露台"],
    siteMapUrl: "/",
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=2000",
  },
  {
    id: "royal-estate",
    type: "heritage",
    title: { en: "The Royal Estate", zh: "皇家御苑" },
    description: { 
      en: "A classical stone palace nestled within lush, private parklands and manicured botanicals.",
      zh: "一座古典石制宫殿，坐落于郁郁葱葱的私人园区和精心打理的植物园之中。"
    },
    features: ["Formal Gardens / 规则式花园", "Helipad / 直升机停机坪", "Ballroom / 宴会厅", "Wine Cellar / 酒窖"],
    siteMapUrl: "/",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000",
  },
  {
    id: "azure-manor",
    type: "seaside",
    title: { en: "Azure Manor", zh: "蔚蓝庄园" },
    description: { 
      en: "A heritage clifftop retreat where classical architecture merges with the Mediterranean cliffs.",
      zh: "一座地处悬崖之巅的传统避世地，古典建筑与地中海悬崖景观完美交融。"
    },
    features: ["Cliffside Pool / 悬崖泳池", "Private Cove / 私人海湾", "Grotto Spa / 岩洞水疗", "Observation Deck / 观景台"],
    siteMapUrl: "/",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000",
  },
];
