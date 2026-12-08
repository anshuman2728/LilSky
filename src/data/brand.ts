export interface CollectionItem {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  pillar: "PLAY" | "LEARN" | "CREATE" | "GROW";
  tagline: string;
  summary: string;
  editorialIntro: string;
  image: string;
  imageAlt: string;
  materials: string[];
  ageRange: string;
  categoriesCovered: string[];
  pieces: {
    title: string;
    subtitle: string;
    materialNote: string;
  }[];
}

export const BRAND = {
  name: "LILSKY",
  primarySlogan: "Made with love, chosen with care.",
  tagline: "A little world for growing minds.",
  welcomeLine: "Welcome to LILSKY, a little world made with love.",
  pillars: ["PLAY", "LEARN", "CREATE", "GROW"] as const,
  shortDescription:
    "A parent-founded sustainable kids' lifestyle brand bringing together playful learning, creativity, comfort and thoughtful choices for childhood.",
  secondarySlogans: [
    "From one parent's heart to another.",
    "Little things, big childhood memories.",
    "Thoughtfully made for little ones.",
    "Because little moments matter.",
    "Made for little hands, loved by parents.",
    "A little more love in every little thing.",
  ],
  parentStory: [
    "As parents, we all want the best for our little ones. We think about what they play with, what they learn, what they wear and the little experiences that shape their childhood.",
    "At LILSKY, we believe childhood should be filled with imagination, creativity, exploration and joy.",
    "We want to create thoughtful products that children love and parents feel good about choosing.",
    "Because we believe it's not about having more things, but about choosing things that bring more meaning to little moments.",
  ],
  parentClosing:
    "From one parent to another, we're growing a little world of love, learning and creativity.",
  vision:
    "To build a thoughtful and sustainable world for children where learning, creativity, comfort and conscious living grow together.",
  mission: [
    {
      title: "Creative Play",
      description: "Make childhood more creative through meaningful play.",
    },
    {
      title: "Hands-On Imagination",
      description: "Encourage hands-on learning and imagination.",
    },
    {
      title: "Thoughtful Kidswear",
      description: "Offer comfortable and thoughtfully designed kidswear.",
    },
    {
      title: "Responsible Materials",
      description:
        "Choose responsible materials and sustainable production wherever possible.",
    },
    {
      title: "Artisan & Women Empowerment",
      description:
        "Support local artisans and empower women through meaningful employment.",
    },
    {
      title: "Conscious Parenting",
      description: "Help parents make thoughtful choices for their children.",
    },
  ],
  positioning:
    "Our common promise is thoughtful childhood products — from the toys children play with to the clothes they wear. This gives the brand room to grow into new categories while keeping one consistent identity.",
};

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "lilsky-play",
    code: "01",
    name: "LILSKY PLAY",
    shortName: "Play",
    pillar: "PLAY",
    tagline: "Educational, felt, wooden and fabric toys.",
    summary:
      "Tactile, plastic-light playthings designed for curiosity, sensory discovery, and gentle hands-on exploration.",
    editorialIntro:
      "Every piece in LILSKY PLAY is crafted to invite open-ended curiosity without flashing lights or unnecessary plastic. Smooth natural wood, warm hand-stitched wool felt, and soft organic cotton encourage little hands to stack, sort, imagine, and wonder at their own pace.",
    image: "/images/col-play.jpg",
    imageAlt:
      "Handcrafted wooden stacking toys and stitched felt animal toys on warm linen",
    materials: ["Natural Beechwood", "Hand-Stitched Felt", "Organic Cotton"],
    ageRange: "6 months – 6 years",
    categoriesCovered: [
      "Educational toys — Toys that encourage curiosity and learning",
      "Felt & fabric toys — Handmade toys for imaginative and pretend play",
      "Wooden toys — Thoughtfully selected toys for hands-on exploration",
    ],
    pieces: [
      {
        title: "Sky-Arch Wooden Stackers",
        subtitle: "Hand-sanded beechwood arches for balance & spatial play",
        materialNote: "Unvarnished smooth wood & child-safe beeswax finish",
      },
      {
        title: "Meadow Felt Woodland Friends",
        subtitle: "Softly stuffed handmade companions for gentle pretend play",
        materialNote: "100% wool felt & breathable organic cotton fill",
      },
      {
        title: "Discovery Sorting & Counting Tray",
        subtitle: "Early numeracy & color recognition without screens",
        materialNote: "Responsibly sourced hardwood & water-based pigments",
      },
    ],
  },
  {
    slug: "lilsky-create",
    code: "02",
    name: "LILSKY CREATE",
    shortName: "Create",
    pillar: "CREATE",
    tagline: "Activity books, DIY kits and creative play.",
    summary:
      "Quiet learning books and mindful maker kits that turn afternoons into joyful studio moments for little makers.",
    editorialIntro:
      "LILSKY CREATE nurtures patience, fine motor skills, and creative confidence. From tactile cloth activity books for quiet mornings to curated DIY craft boxes ready for weekend projects together, each kit helps children make something proudly with their own hands.",
    image: "/images/col-create.jpg",
    imageAlt:
      "Handmade fabric activity book and eco-friendly DIY wooden craft kit on linen",
    materials: ["Cotton Canvas", "Recycled Paper", "Natural Twine & Wood"],
    ageRange: "2 – 9 years",
    categoriesCovered: [
      "Activity toys & books — Fun learning experiences for little minds",
      "DIY kits — Creative activities that inspire little makers",
    ],
    pieces: [
      {
        title: "Little Botanist Quiet Book",
        subtitle: "Interactive stitched felt pages with buttons, petals & pockets",
        materialNote: "Washable cotton canvas & hand-sewn felt shapes",
      },
      {
        title: "Weekend Maker Birdhouse & Stitch Kit",
        subtitle: "Pre-cut wooden & felt DIY project for parent-child bonding",
        materialNote: "Zero-plastic kraft packaging & natural cotton thread",
      },
      {
        title: "Storyteller Beeswax Drawing Folio",
        subtitle: "Prompted sketch & collage journal for emerging imaginations",
        materialNote: "FSC-certified cotton paper & pure beeswax blocks",
      },
    ],
  },
  {
    slug: "lilsky-imagine",
    code: "03",
    name: "LILSKY IMAGINE",
    shortName: "Imagine",
    pillar: "LEARN",
    tagline: "Fabric play tents and pretend-play experiences.",
    summary:
      "Little spaces for big imaginations — breathable cotton canopies and cozy corners built for reading, dreaming, and play.",
    editorialIntro:
      "Children love having a corner of the world that feels entirely theirs. LILSKY IMAGINE creates serene, airy fabric play tents and pretend-play props that double as calm bedroom architecture and magical hideaways for storytelling.",
    image: "/images/col-imagine.jpg",
    imageAlt:
      "Cream and soft sky-blue organic cotton fabric play tent with cushions and star garland",
    materials: ["Heavyweight Cotton Canvas", "Pinewood Poles", "Linen Quilting"],
    ageRange: "1 – 8 years",
    categoriesCovered: [
      "Fabric play tents — Little spaces for big imaginations",
    ],
    pieces: [
      {
        title: "Cloud-View Cotton Play Tent",
        subtitle: "Breathable striped canvas canopy with tie-back doorway",
        materialNote: "100% unbleached cotton canvas & smooth pine frame",
      },
      {
        title: "Quilted Story Floor Mat",
        subtitle: "Cushioned reading base designed for bare feet and naps",
        materialNote: "Soft linen shell with cotton batting",
      },
      {
        title: "Starlight Felt Bunting",
        subtitle: "Hand-strung nursery garland crafted by women artisans",
        materialNote: "Natural felt & braided cotton cord",
      },
    ],
  },
  {
    slug: "lilsky-custom",
    code: "04",
    name: "LILSKY CUSTOM",
    shortName: "Custom",
    pillar: "GROW",
    tagline: "Personalised toys, gifts and creations.",
    summary:
      "Keepsakes stitched with a child's name, made to celebrate milestones, birthdays, and welcome-baby moments.",
    editorialIntro:
      "Some gifts stay on the nursery shelf long after childhood. LILSKY CUSTOM pairs our handcrafted toys and textiles with delicate custom embroidery and keepsake boxing — thoughtful presents made special for every child.",
    image: "/images/col-custom.jpg",
    imageAlt:
      "Keepsake gift box with custom embroidered linen bunny and wooden rattle",
    materials: ["Monogrammed Linen", "Hand Embroidery", "Recycled Kraft Keepsake Box"],
    ageRange: "Newborn – 8 years",
    categoriesCovered: [
      "Customised products — Personalised creations made special for every child",
    ],
    pieces: [
      {
        title: "Name-Embroidered Heirloom Bunny",
        subtitle: "Soft linen companion hand-stitched with your child's name",
        materialNote: "Belgian-style washed linen & cotton embroidery floss",
      },
      {
        title: "Welcome Little One Gift Trunk",
        subtitle: "Curated rattle, muslin swaddle & milestone keepsake card",
        materialNote: "Reusable kraft box tied with sky-blue cotton ribbon",
      },
      {
        title: "Custom Bedroom Name Banner",
        subtitle: "Playful hand-cut felt lettering on natural wooden dowel",
        materialNote: "Merino-blend felt & local pinewood rod",
      },
    ],
  },
  {
    slug: "lilsky-everyday",
    code: "05",
    name: "LILSKY EVERYDAY",
    shortName: "Everyday",
    pillar: "GROW",
    tagline: "Comfortable cotton casual wear.",
    summary:
      "Soft, breathable organic cotton essentials tailored for climbing, napping, painting, and everything in between.",
    editorialIntro:
      "Great kidswear never gets in the way of play. LILSKY EVERYDAY focuses on airy weaves, gentle seams, coconut-shell buttons, and relaxed silhouettes in sky-blue, oatmeal, and warm ivory that wash softly and pass down easily.",
    image: "/images/col-everyday.jpg",
    imageAlt:
      "Folded organic cotton children's everyday shirt, joggers, and knit cardigan on oak bench",
    materials: ["Combed Organic Cotton", "Cotton Muslin", "Coconut Buttons"],
    ageRange: "6 months – 8 years",
    categoriesCovered: [
      "Kidswear — Comfortable cotton clothing for everyday casual outfits",
    ],
    pieces: [
      {
        title: "Sky Chambray Play Shirt",
        subtitle: "Feather-light breathable weave with relaxed shoulder ease",
        materialNote: "100% breathable cotton & natural shell buttons",
      },
      {
        title: "Oatmeal Double-Gauze Joggers",
        subtitle: "Gentle elastic waist with reinforced knee comfort",
        materialNote: "Pre-washed soft cotton muslin",
      },
      {
        title: "Cloud Waffle-Knit Cardigan",
        subtitle: "Layering essential for breezy mornings and evenings",
        materialNote: "Pure combed cotton knit",
      },
    ],
  },
  {
    slug: "lilsky-celebrate",
    code: "06",
    name: "LILSKY CELEBRATE",
    shortName: "Celebrate",
    pillar: "GROW",
    tagline: "Party wear and occasion wear.",
    summary:
      "Heirloom-inspired party and occasion silhouettes crafted in soft natural cottons so little ones feel joyful and free.",
    editorialIntro:
      "Celebrations should feel just as comfortable as everyday afternoons. LILSKY CELEBRATE brings delicate hand-smocking, subtle embroidery, and luminous natural cottons to birthday mornings, family gatherings, and festive occasions — without scratchy synthetics.",
    image: "/images/col-celebrate.jpg",
    imageAlt:
      "Smocked sky-blue cotton party dress and crisp linen celebration shirt on wooden hangers",
    materials: ["Hand-Smocked Cotton", "Soft Linen Blend", "Cotton Voile Lining"],
    ageRange: "1 – 8 years",
    categoriesCovered: [
      "Kidswear — Beautiful party and occasion wear",
    ],
    pieces: [
      {
        title: "Horizon Hand-Smocked Dress",
        subtitle: "Artisan smocking across the yoke with airy cotton voile lining",
        materialNote: "100% pure cotton & mother-of-pearl back buttons",
      },
      {
        title: "Festive Sky Linen Kurta & Set",
        subtitle: "Crisp yet supple occasion tailoring made for active celebrations",
        materialNote: "Breathable cotton-linen weave & soft interior seams",
      },
      {
        title: "Little Starlight Embroidered Tunic",
        subtitle: "Subtle tonal motifs inspired by open skies and childhood wonder",
        materialNote: "Hand-guided embroidery on fine organic cotton",
      },
    ],
  },
];

export const CATEGORY_OVERVIEW = [
  {
    category: "Educational toys",
    description: "Toys that encourage curiosity and learning.",
    collectionSlug: "lilsky-play",
    collectionName: "LILSKY PLAY",
  },
  {
    category: "Felt & fabric toys",
    description: "Handmade toys for imaginative and pretend play.",
    collectionSlug: "lilsky-play",
    collectionName: "LILSKY PLAY",
  },
  {
    category: "Wooden toys",
    description: "Thoughtfully selected toys for hands-on exploration.",
    collectionSlug: "lilsky-play",
    collectionName: "LILSKY PLAY",
  },
  {
    category: "Activity toys & books",
    description: "Fun learning experiences for little minds.",
    collectionSlug: "lilsky-create",
    collectionName: "LILSKY CREATE",
  },
  {
    category: "DIY kits",
    description: "Creative activities that inspire little makers.",
    collectionSlug: "lilsky-create",
    collectionName: "LILSKY CREATE",
  },
  {
    category: "Fabric play tents",
    description: "Little spaces for big imaginations.",
    collectionSlug: "lilsky-imagine",
    collectionName: "LILSKY IMAGINE",
  },
  {
    category: "Customised products",
    description: "Personalised creations made special for every child.",
    collectionSlug: "lilsky-custom",
    collectionName: "LILSKY CUSTOM",
  },
  {
    category: "Kidswear",
    description:
      "Comfortable cotton clothing, from everyday casual outfits to beautiful party and occasion wear.",
    collectionSlug: "lilsky-everyday",
    collectionName: "LILSKY EVERYDAY & CELEBRATE",
  },
];
