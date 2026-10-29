// All portfolio content lives here. To add a project, copy one block,
// change the slug, and list its images (put files in assets/img/).
const CATEGORIES = {
  highlighted: { label: "highlighted", color: "var(--c-highlighted)" },
  commercial: { label: "commercial", color: "var(--c-commercial)" },
  print: { label: "print", color: "var(--c-print)" },
  personal: { label: "personal", color: "var(--c-personal)" },
};

const slides = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) =>
    `assets/img/slides/${String(from + i).padStart(2, "0")}.jpg`);

// Home page folder cards go clockwise in this order; the last one sits at the top.
const PROJECTS = [
  {
    slug: "idb",
    title: "IDB — Interdisciplinary Design Bootcamp",
    short: "IDB Interdisciplinary Design Bootcamp",
    category: "highlighted",
    type: "rebrand, social media campaign",
    year: 2025,
    cover: "assets/img/slides/04.jpg",
    intro: [
      "The Interdisciplinary Design Bootcamp (IDB) is a hands-on workshop that focuses on Design Thinking through a multi-disciplinary lens. It's built on the understanding that today's complex problems require diverse perspectives, not single solutions.",
      "Coming this August to Đà Lạt, IDB offers a creative and collaborative experience to tackle real-world challenges. The core challenge was to reinvigorate the brand's visual identity while preserving its established logo — crafting a new look that authentically reflects the workshop's values and pays homage to its host city.",
      "The central concept guiding this project is “bóc tách” — mirroring Đà Lạt's multi-layered character to unpack the city's geography, architecture and history.",
    ],
    images: slides(4, 7),
  },
  {
    slug: "can-drag-ballroom",
    title: "CĂN — A Drag Ballroom",
    short: "CĂN A Drag Ballroom",
    category: "highlighted",
    type: "event campaign, branding",
    year: 2025,
    cover: "assets/img/slides/08.jpg",
    intro: [
      "CĂN is envisioned as an avant-garde celebration of Drag culture, beckoning individuals from all walks of life to embrace their uniqueness while introducing the art to the public. The mission is to ignite the audience's passion for the art of Drag, creating a one-of-a-kind experience and introducing the art to the generality.",
      "Concept — “Genderella”: when I researched drag, I found a beautiful parallel between drag and Cinderella. Both transform into a marvelous version of themselves as day turns to night.",
      "The name CĂN embodies the essence of balance and intersectionality, and stands for the four fundamental characteristics of Drag: C.U.N.T — Charisma, Uniqueness, Nerve and Talent.",
    ],
    images: slides(8, 23),
  },
  {
    slug: "ponnie",
    title: "Ponnie × Sơn Tùng M-TP",
    short: "PONNIE",
    category: "commercial",
    type: "digital advertising",
    year: 2025,
    cover: "assets/img/slides/24.jpg",
    intro: ["Digital advertising key visuals and member profile series for the Ponnie × Sơn Tùng M-TP campaign."],
    images: slides(24, 25),
  },
  {
    slug: "ufc-velvet",
    title: "UFC Velvet Twist",
    short: "UFC Velvet Twist",
    category: "commercial",
    type: "printed advertising",
    year: 2025,
    cover: "assets/img/slides/26.jpg",
    intro: [
      "UFC Velvet is one of the leading milk brands in Singapore, expanding its beloved milk range with UFC Twist — a refreshing new blend of creamy coconut milk and tender coconut meat.",
      "My role involved developing key visuals for print advertisements such as billboards, capturing the product's fresh, bright and sunny essence.",
    ],
    images: slides(26, 26),
  },
  {
    slug: "dida-nyc",
    title: "DIDA NYC",
    short: "DIDA NYC",
    category: "commercial",
    type: "digital advertising",
    year: 2025,
    cover: "assets/img/slides/27.jpg",
    intro: [
      "DIDA NYC is a premium hair product brand rooted in New York City's barber shop culture, known for its high-quality pomades and conditioners, and its philanthropic commitment.",
      "I contributed to their Meta Ads campaigns — brand strategy, content creation and gaining valuable insights into developing compelling visuals and messaging that effectively attracted their target customers.",
    ],
    images: slides(27, 27),
  },
  {
    slug: "homely-hotpot",
    title: "Homely Hotpot",
    short: "Homely Hotpot",
    category: "commercial",
    type: "digital advertising",
    year: 2025,
    cover: "assets/img/slides/28.jpg",
    intro: [
      "Understanding the craving for hotpot in a cozy, at-home setting, Homely Pot is a trusted Singapore F&B brand that delivers just that.",
      "The brand entrusted me to develop content insights and produce a campaign crafted to bring that experience to life.",
    ],
    images: slides(28, 28),
  },
  {
    slug: "khoi-nguon",
    title: "Khởi Nguồn — Artbook",
    short: "Khởi Nguồn",
    category: "print",
    type: "artbook",
    year: 2023,
    cover: "assets/img/slides/29.jpg",
    intro: [
      "This book delves into the quest to uncover the starts of existence — from the cosmic events that birthed the universe, galaxies and stars, to the genesis of human life and civilization.",
      "It offers a dual perspective through its chapters: “KHỞI” (The Begin) explores the scientific journey, while “NGUỒN” (The Origin) leans into spirituality, guiding readers inward to ancient teachings about human identity.",
      "As the project lead, I was responsible for the overall content, layout and production of this book.",
    ],
    images: slides(29, 33),
  },
  {
    slug: "da-ngot",
    title: "Đà Ngọt — Cookies",
    short: "Đà Ngọt",
    category: "print",
    type: "packaging",
    year: 2025,
    cover: "assets/img/slides/34.jpg",
    intro: [
      "Ngô Dương Bakery and Pastry is a locally renowned establishment nestled in the picturesque city of Đà Lạt since 2016, upholding artisanal traditions and crafting each product by hand.",
      "The store is located in “Old Market”, one of the most famous tourist attractions in Đà Lạt. The mission was to design a series of cookie packaging that showcases the brand's name and captures the essence of its city of origin, attracting tourists to make a purchase.",
      "“Đà Ngọt” is a wordplay on the city name “Đà Lạt” — a confectionery crafted in Đà Lạt, where “ngọt” means sweetness.",
    ],
    images: slides(34, 39),
  },
  {
    slug: "personal-work",
    title: "Personal Work",
    short: "Personal Work",
    category: "personal",
    type: "digital painting",
    year: 2025,
    cover: "assets/img/slides/40.jpg",
    intro: [
      "A collection of personal artwork and visual experiments — from Spider-Verse–inspired car illustrations and “Beauty and Terror”, to concert memories and Tết card games.",
      "Everything carries layers and always evolves — projects, ideas, experiences. Just like the blue sky going from its blue shades to sunset maroon.",
    ],
    images: slides(40, 44),
  },
];
