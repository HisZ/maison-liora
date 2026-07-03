export type Lang = "zh" | "en";
export type Category = "rings" | "necklaces" | "earrings" | "bracelets";

export const languages: Lang[] = ["zh", "en"];

export const ui = {
  zh: {
    brand: "莉奥拉珠宝",
    brandLatin: "Maison Liora",
    nav: {
      home: "首页",
      collections: "系列",
      products: "作品",
      about: "品牌",
      contact: "联系",
    },
    cta: "预约咨询",
    viewCollections: "探索系列",
    viewProduct: "查看作品",
    all: "全部",
    categories: {
      rings: "戒指",
      necklaces: "项链",
      earrings: "耳饰",
      bracelets: "手链",
    },
    specs: {
      collection: "系列",
      material: "材质",
      stones: "宝石",
      price: "价格",
    },
  },
  en: {
    brand: "Maison Liora",
    brandLatin: "Fine Jewellery",
    nav: {
      home: "Home",
      collections: "Collections",
      products: "Jewels",
      about: "Maison",
      contact: "Contact",
    },
    cta: "Book a Private Viewing",
    viewCollections: "Explore Collections",
    viewProduct: "View Jewel",
    all: "All",
    categories: {
      rings: "Rings",
      necklaces: "Necklaces",
      earrings: "Earrings",
      bracelets: "Bracelets",
    },
    specs: {
      collection: "Collection",
      material: "Materials",
      stones: "Stones",
      price: "Price",
    },
  },
} as const;

export const collections = [
  {
    slug: "lumiere-florale",
    name: "Lumiere Florale",
    image: "/images/collection-lumiere.svg",
    titleZh: "花影流光",
    titleEn: "Lumiere Florale",
    descriptionZh: "以花瓣、晨露与金色枝蔓为灵感，描绘自然被光轻轻唤醒的瞬间。",
    descriptionEn: "Petal silhouettes, morning dew and golden stems capture the first light over a private garden.",
  },
  {
    slug: "moon-pearl",
    name: "Moon Pearl",
    image: "/images/collection-moon.svg",
    titleZh: "月白珍珠",
    titleEn: "Moon Pearl",
    descriptionZh: "珍珠母贝与柔和曲线交织，呈现安静、温润而不张扬的光泽。",
    descriptionEn: "Mother-of-pearl and softened curves create a quiet radiance with an intimate glow.",
  },
  {
    slug: "jardin-dor",
    name: "Jardin d'Or",
    image: "/images/collection-jardin.svg",
    titleZh: "金色花园",
    titleEn: "Jardin d'Or",
    descriptionZh: "将藤蔓、叶片与幸运符号转化为日常可佩戴的诗意珠宝。",
    descriptionEn: "Vines, leaves and lucky emblems become poetic jewels for everyday ceremony.",
  },
] as const;

export const products = [
  {
    slug: "clover-dew-ring",
    nameZh: "晨露四叶戒指",
    nameEn: "Clover Dew Ring",
    category: "rings",
    collection: "jardin-dor",
    priceRange: "RMB 3,800 - 5,600",
    materials: "18K yellow gold, polished setting",
    stones: "Mother-of-pearl, white zircon",
    images: ["/images/product-clover-ring.svg", "/images/product-pearl-ring.svg", "/images/product-garden-bracelet.svg"],
    featured: true,
    descriptionZh: "四枚圆润贝母叶片围合成幸运轮廓，中央微镶白色锆石，如清晨第一滴露珠。",
    descriptionEn: "Four rounded mother-of-pearl leaves form a lucky silhouette, finished with a bright dew-like center stone.",
  },
  {
    slug: "lily-pearl-necklace",
    nameZh: "百合珍珠项链",
    nameEn: "Lily Pearl Necklace",
    category: "necklaces",
    collection: "moon-pearl",
    priceRange: "RMB 4,200 - 6,800",
    materials: "18K gold vermeil, fine chain",
    stones: "Freshwater pearl, moonstone",
    images: ["/images/product-lily-necklace.svg", "/images/product-moon-necklace.svg", "/images/product-florale-earrings.svg"],
    featured: true,
    descriptionZh: "一颗柔亮珍珠悬于百合花托之间，适合贴近日常肌理的优雅佩戴。",
    descriptionEn: "A luminous pearl rests within a lily-inspired setting, made for quiet elegance close to the skin.",
  },
  {
    slug: "florale-drop-earrings",
    nameZh: "花瓣垂坠耳饰",
    nameEn: "Florale Drop Earrings",
    category: "earrings",
    collection: "lumiere-florale",
    priceRange: "RMB 3,200 - 4,900",
    materials: "18K rose gold vermeil",
    stones: "Pink opal, white topaz",
    images: ["/images/product-florale-earrings.svg", "/images/product-lily-necklace.svg", "/images/product-rose-earrings.svg"],
    featured: true,
    descriptionZh: "轻盈花瓣随步伐微微摆动，粉欧泊让金色轮廓多了一层柔雾。",
    descriptionEn: "Petal forms move lightly with each step, while pink opal softens the golden outline.",
  },
  {
    slug: "garden-vine-bracelet",
    nameZh: "藤蔓金叶手链",
    nameEn: "Garden Vine Bracelet",
    category: "bracelets",
    collection: "jardin-dor",
    priceRange: "RMB 3,600 - 5,200",
    materials: "18K yellow gold vermeil",
    stones: "Peridot, white zircon",
    images: ["/images/product-garden-bracelet.svg", "/images/product-clover-ring.svg", "/images/product-leaf-bracelet.svg"],
    featured: true,
    descriptionZh: "细链如藤，金叶与橄榄绿宝石点缀其间，保留自然生长的轻盈节奏。",
    descriptionEn: "A fine vine-like chain carries golden leaves and olive-green stones in a natural rhythm.",
  },
  {
    slug: "moon-halo-necklace",
    nameZh: "月晕贝母项链",
    nameEn: "Moon Halo Necklace",
    category: "necklaces",
    collection: "moon-pearl",
    priceRange: "RMB 4,600 - 7,200",
    materials: "18K white gold vermeil",
    stones: "Mother-of-pearl, white sapphire",
    images: ["/images/product-moon-necklace.svg", "/images/product-lily-necklace.svg", "/images/product-pearl-ring.svg"],
    featured: false,
    descriptionZh: "贝母圆牌包裹一圈细密光点，像月色在水面扩散出的柔和晕影。",
    descriptionEn: "A mother-of-pearl disc is circled with fine light, like moonlight spreading across water.",
  },
  {
    slug: "pearl-mist-ring",
    nameZh: "珍珠雾影戒指",
    nameEn: "Pearl Mist Ring",
    category: "rings",
    collection: "moon-pearl",
    priceRange: "RMB 3,900 - 5,800",
    materials: "18K rose gold vermeil",
    stones: "Freshwater pearl, white topaz",
    images: ["/images/product-pearl-ring.svg", "/images/product-moon-necklace.svg", "/images/product-clover-ring.svg"],
    featured: false,
    descriptionZh: "开口戒托托起一颗近圆珍珠，旁侧细石像薄雾中若隐若现的光。",
    descriptionEn: "An open ring lifts a near-round pearl beside fine stones that shimmer like light through mist.",
  },
  {
    slug: "rose-window-earrings",
    nameZh: "玫瑰窗耳钉",
    nameEn: "Rose Window Earrings",
    category: "earrings",
    collection: "lumiere-florale",
    priceRange: "RMB 2,800 - 4,300",
    materials: "18K yellow gold vermeil",
    stones: "Garnet, white zircon",
    images: ["/images/product-rose-earrings.svg", "/images/product-florale-earrings.svg", "/images/product-lily-necklace.svg"],
    featured: false,
    descriptionZh: "以花窗几何重组玫瑰形态，石榴石带来温暖而克制的红色光芒。",
    descriptionEn: "Rose geometry is reimagined through a window-like setting with a restrained garnet glow.",
  },
  {
    slug: "leaf-whisper-bracelet",
    nameZh: "叶语细链手链",
    nameEn: "Leaf Whisper Bracelet",
    category: "bracelets",
    collection: "lumiere-florale",
    priceRange: "RMB 2,900 - 4,500",
    materials: "18K yellow gold vermeil",
    stones: "Green quartz, white topaz",
    images: ["/images/product-leaf-bracelet.svg", "/images/product-garden-bracelet.svg", "/images/product-rose-earrings.svg"],
    featured: false,
    descriptionZh: "细小叶片沿腕间展开，绿色石英让整体多了一点清晨花园的湿润感。",
    descriptionEn: "Tiny leaves unfold along the wrist, with green quartz adding the freshness of a morning garden.",
  },
] as const;

export function t(lang: Lang) {
  return ui[lang];
}

export function localizedPath(lang: Lang, path = "") {
  return `/${lang}${path}`;
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function productName(product: (typeof products)[number], lang: Lang) {
  return lang === "zh" ? product.nameZh : product.nameEn;
}

export function productDescription(product: (typeof products)[number], lang: Lang) {
  return lang === "zh" ? product.descriptionZh : product.descriptionEn;
}
