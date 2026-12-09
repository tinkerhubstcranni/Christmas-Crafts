export const EVENT_INFO = {
  title: 'Christmas Crafts',
  subtitle: 'A Christmas Upcycling Makeathon',
  date: '10th Dec',
  venue: 'Room 116, Main Block',
  time: '12:00 PM',
  registrationUrl: 'https://forms.gle/TP8WLVEv5wHaCnpGA',
  whatsappUrl: 'https://chat.whatsapp.com/FM0vL2RUZ5h3gOWxsgMkEY',
};

export const ABOUT_EVENT = {
  lead: 'This Christmas, give waste a festive second life!',
  paragraphs: [
    'Join us for a creative upcycling makeathon where discarded materials transform into beautiful Christmas crafts, decorations, and artistic creations. From handmade ornaments and recycled Christmas trees to imaginative sculptures and festive installations, explore the endless possibilities of turning waste into wonder.',
    'Bring your creativity, experiment with materials, and create something magical — all while embracing the spirit of sustainability.',
    'No fixed designs. No limits to imagination. Just creativity, Christmas, and the joy of making.',
  ],
};

export const IDEA_REFERENCES_QUOTE =
  'Christmas trees, handmade ornaments, and Santa figures to creative sculptures, decorations, and wearable art — let your imagination lead the way.';

export interface IdeaReferenceItem {
  id: string;
  number: string;
  title: string;
  materials: string;
  description: string;
  image?: string;
  imageAlt?: string;
  svgType?: 'sculpture' | 'decoration' | 'wearable';
}

export const IDEA_REFERENCES: IdeaReferenceItem[] = [
  {
    id: 'trees',
    number: '01',
    title: 'Recycled Christmas Trees',
    materials: 'Old newspapers · Corrugated cardboard · Jute twine',
    description:
      'Layered cardboard silhouettes, accordion-folded broadsheet cones, and stacked scrap-wood tabletop pines built from everyday packaging.',
    image: '/src/assets/images/idea_upcycled_trees_1796819973630.jpg',
    imageAlt: 'Miniature Christmas trees crafted from folded old newspapers, cardboard layers, and twine on a green cutting mat',
  },
  {
    id: 'ornaments',
    number: '02',
    title: 'Handmade Ornaments',
    materials: 'Bottle caps · Folded newsprint · Scrap fabric & buttons',
    description:
      'Folded paper stars, painted bottle-cap baubles, and stitched cloth medallions ready to hang with recycled thread or jute loops.',
    image: '/src/assets/images/idea_handmade_ornaments_1796819974591.jpg',
    imageAlt: 'Handmade Christmas ornaments crafted from bottle caps, folded newsprint stars, and fabric buttons on kraft paper',
  },
  {
    id: 'santa',
    number: '03',
    title: 'Santa Figures & Characters',
    materials: 'Cardboard tubes · Red felt scraps · Cotton & paper cones',
    description:
      'Playful workshop characters, tabletop Santas, and miniature reindeer sculpted from paper rolls, bottle lids, and leftover textile offcuts.',
    image: '/src/assets/images/idea_santa_sculptures_1796819975773.jpg',
    imageAlt: 'Handmade Santa figures and reindeer built from cardboard tubes, felt scraps, and folded paper cones',
  },
  {
    id: 'sculptures',
    number: '04',
    title: 'Creative Sculptures',
    materials: 'Tin cans · Wire hangers · Plastic bottles',
    description:
      'Freestanding reindeer silhouettes, snow-village dioramas, and geometric holiday centerpieces engineered from structural waste.',
    svgType: 'sculpture',
  },
  {
    id: 'decorations',
    number: '05',
    title: 'Festive Installations',
    materials: 'Egg cartons · Magazine pages · Dried twigs',
    description:
      'Hanging garlands, modular wall wreaths, and light-catching paper lanterns designed to transform shared study or living spaces.',
    svgType: 'decoration',
  },
  {
    id: 'wearable',
    number: '06',
    title: 'Wearable Art',
    materials: 'Old T-shirts · Ribbon scraps · Cardboard & safety pins',
    description:
      'Upcycled festive brooches, braided fabric headbands, paper-pleated crowns, and holiday badges crafted to wear home.',
    svgType: 'wearable',
  },
];

export const SANTAS_RULES: string[] = [
  'The main materials used must be waste, discarded, or reusable items.',
  'Participants are encouraged to bring their own materials and tools, such as scissors, glue, tape, thread, and other crafting essentials.',
  'Resources available at the venue may be limited, so please come prepared.',
  'Creations must follow the Christmas theme.',
  'Ready-made decorations should not be used as the main part of your creation.',
  'Participants must complete their creations within the given time.',
  'All materials used must be safe and non-hazardous.',
  'Respect other participants, their ideas, and their workspace.',
  'Keep your workspace clean and dispose of leftover waste responsibly.',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a Christmas Upcycling Makeathon?',
    answer:
      'A creative event where you transform discarded materials into unique Christmas crafts, decorations, and artistic creations.',
  },
  {
    question: 'What can I create?',
    answer:
      'Anything inspired by Christmas! Think recycled Christmas trees, handmade ornaments, festive sculptures, or imaginative decorations. Let your creativity lead the way.',
  },
  {
    question: 'What materials should I bring?',
    answer:
      'Bring your own waste and reusable materials, such as cardboard, newspapers, old fabric, bottle caps, or plastic bottles.',
  },
  {
    question: 'Should I bring my own tools?',
    answer:
      'Yes! Bring essential crafting tools like scissors, glue, tape, and other materials you may need. Resources at the venue may be limited, so come prepared.',
  },
  {
    question: 'Do I need crafting experience?',
    answer:
      'Not at all! Everyone is welcome. All you need is a creative mind and the enthusiasm to make something wonderful.',
  },
  {
    question: 'Can I use new materials?',
    answer:
      'The main materials must be reused, recycled, or discarded items. Basic supporting materials like glue, tape, and paint are allowed.',
  },
  {
    question: 'How will the creations be judged?',
    answer:
      'Creations will be evaluated based on creativity, originality, effective use of waste materials, craftsmanship, and the Christmas theme.',
  },
];
