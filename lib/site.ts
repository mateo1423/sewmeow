export const studio = {
  name: "SewMeow",
  domain: "sewmeow.io",
  email: "hello@sewmeow.io",
  hours: "Tuesday–Saturday, 10am–6pm",
  visit: "Studio visits are by appointment. The address is sent with your confirmation.",
  tagline: "Alterations, custom pieces, repairs, and home textiles.",
};

export type Service = {
  id: string;
  name: string;
  summary: string;
  description: string;
  includes: string[];
  timeline: string;
  from: string;
};

export const services: Service[] = [
  {
    id: "alterations",
    name: "Alterations",
    summary: "Hems, waists, sleeves, and the quiet fixes that make a garment yours.",
    description:
      "Bring clothes that almost work. We shorten, let out, take in, and reshape so the piece matches your posture, shoes, and day. You get a written price before any seam is opened.",
    includes: [
      "Pants, skirts, dresses, shirts, and jackets",
      "Hems, waists, side seams, sleeves, and shoulders",
      "A fitting when the change affects how the garment hangs",
      "Original hem tape preserved when it is worth keeping",
    ],
    timeline: "3–7 days for simple work",
    from: "$22",
  },
  {
    id: "custom",
    name: "Custom sewing",
    summary: "Everyday clothes made from a sketch, a photo, or a garment you already love.",
    description:
      "Custom work is for pieces you cannot find: a dress with pockets, a shirt in a cloth you chose, a jacket copied from one that finally fits. We start with a conversation and a toile or a muslin when the shape needs proving.",
    includes: [
      "One design conversation and a written quote",
      "Fabric guidance, or sewing from cloth you supply",
      "A fitting before the final seams",
      "Clean interior finishing on lined pieces",
    ],
    timeline: "2–5 weeks depending on the piece",
    from: "$140",
  },
  {
    id: "repairs",
    name: "Repairs and mending",
    summary: "Zippers, splits, worn corners, and holes that do not need a new garment.",
    description:
      "A good repair should look intentional. We replace zippers, reweave small holes when the knit allows, patch with cloth that belongs to the piece, and restitch seams that have given up.",
    includes: [
      "Zippers, buttons, snaps, and hooks",
      "Split seams and torn linings",
      "Patches and darns on denim and knits",
      "A note if the cloth is too far gone to mend honestly",
    ],
    timeline: "2–6 days",
    from: "$8",
  },
  {
    id: "home",
    name: "Home textiles",
    summary: "Curtains, cushions, table linen, and covers measured for the room you have.",
    description:
      "Home sewing is measured twice: the window, the rod, the cushion insert, the drop you actually want. We hem ready-made panels and make simple covers from cloth you already love.",
    includes: [
      "Curtain hems and heading tape",
      "Cushion covers with a zipper or envelope back",
      "Table runners, napkins, and simple bed skirts",
      "Measuring help if you send photos and dimensions",
    ],
    timeline: "1–2 weeks",
    from: "$24",
  },
  {
    id: "occasion",
    name: "Occasion wear",
    summary: "Wedding guest dresses, suits, and gowns that need a quieter, exact fit.",
    description:
      "Special-occasion clothes get a longer appointment. Beading, lace, and linings are quoted only after we see the piece. Bustles, straps, and hems are pinned with the shoes you will wear.",
    includes: [
      "Hems set to your event shoes",
      "Straps, necklines, and side seams",
      "Bustles and train loops",
      "A rush option when the calendar is already unkind",
    ],
    timeline: "1–3 weeks; rush quoted separately",
    from: "$48",
  },
];

export type PriceItem = {
  id: string;
  name: string;
  price: string;
  note: string;
};

export type PriceGroup = {
  id: string;
  name: string;
  note: string;
  items: PriceItem[];
};

export const priceGroups: PriceGroup[] = [
  {
    id: "alterations",
    name: "Alterations",
    note: "Straight seams and everyday fabrics. Lined, beaded, leather, or heavily tailored pieces are quoted after a look.",
    items: [
      { id: "pant-hem", name: "Pant or skirt hem", price: "$22", note: "Plain hem, unlined" },
      { id: "dress-hem", name: "Dress hem", price: "$32", note: "Straight or lightly shaped" },
      { id: "coat-hem", name: "Coat or lined hem", price: "$45", note: "Original hem reused when possible" },
      { id: "waist", name: "Take in or let out a waist", price: "$28", note: "Side seams or center back" },
      { id: "sleeves", name: "Shorten sleeves", price: "$26", note: "Pair, including cuffs when needed" },
      { id: "taper", name: "Taper a pant leg", price: "$36", note: "Both legs" },
      { id: "shoulders", name: "Shoulder or side seam", price: "$40", note: "Quoted higher if the lining is involved" },
    ],
  },
  {
    id: "repairs",
    name: "Repairs",
    note: "If the cloth cannot hold a stitch, we will say so before you pay.",
    items: [
      { id: "button", name: "Button or hook", price: "$8", note: "You may bring the replacement" },
      { id: "patch", name: "Patch", price: "$18", note: "Denim, twill, or a matching scrap" },
      { id: "darn", name: "Small knit darn", price: "$24", note: "About the size of a coin" },
      { id: "zipper", name: "Replace a zipper", price: "$35", note: "Skirt, pant, or cushion; jackets from $55" },
      { id: "lining", name: "Restitch a split lining", price: "$30", note: "Open seam, not a full reline" },
    ],
  },
  {
    id: "custom",
    name: "Custom",
    note: "Starting prices assume a straightforward shape and cloth with some give. Couture construction is quoted on its own.",
    items: [
      { id: "top", name: "Simple top or shirt", price: "from $140", note: "Woven cloth, set-in or dolman sleeves" },
      { id: "skirt", name: "Skirt", price: "from $160", note: "Waistband and hem, unlined or lightly lined" },
      { id: "everyday-dress", name: "Everyday dress", price: "from $240", note: "Includes one fitting" },
      { id: "trousers", name: "Trousers", price: "from $260", note: "Flat front, side seam pockets" },
      { id: "jacket", name: "Lined jacket", price: "from $420", note: "Includes a muslin if the shape is new" },
    ],
  },
  {
    id: "home",
    name: "Home",
    note: "Bring the rod width, the drop you want, and a photo of the window or cushion.",
    items: [
      { id: "curtain-hem", name: "Curtain hem", price: "$24", note: "Per panel, straight hem" },
      { id: "cushion", name: "Cushion cover", price: "$45", note: "Envelope or zipper, standard insert" },
      { id: "napkins", name: "Napkins, set of four", price: "$48", note: "Mitered or simple hem" },
      { id: "runner", name: "Table runner", price: "$40", note: "From cloth you supply, or ours" },
    ],
  },
  {
    id: "occasion",
    name: "Occasion",
    note: "Seen in person or through clear photos before the quote is final.",
    items: [
      { id: "guest-hem", name: "Occasion dress hem", price: "$48", note: "Pinned with event shoes" },
      { id: "straps", name: "Straps or neckline", price: "$36", note: "Pair of straps, ordinary cloth" },
      { id: "bustle", name: "Bustle", price: "$95", note: "Points placed for dancing and photos" },
      { id: "rush", name: "Rush, under 48 hours", price: "+40%", note: "Only when the calendar has room" },
    ],
  },
];

export const popularPriceIds = ["pant-hem", "dress-hem", "zipper", "everyday-dress"];

export function findPrice(id: string) {
  for (const group of priceGroups) {
    const item = group.items.find((entry) => entry.id === id);
    if (item) return item;
  }
  throw new Error(`Missing price ${id}`);
}

export const processSteps = [
  {
    number: "01",
    title: "Tell us about the piece",
    you: "Send your name, the service you need, and a few photos: the full garment, a close-up of the problem, and the label if you have it.",
    studio: "We read it on studio days and reply with a question or a time to drop the piece off.",
  },
  {
    number: "02",
    title: "We look before we quote",
    you: "Bring the shoes you will wear for a hem, or the measurements listed on the service if you are mailing cloth.",
    studio: "We check construction, cloth, and whether the change you want is kind to the garment.",
  },
  {
    number: "03",
    title: "A written price",
    you: "Approve the quote, or tell us to stop. There is nothing to pay if you decline.",
    studio: "You get the price, the turnaround, and anything we will not promise. Custom orders reserve a place with half the quote.",
  },
  {
    number: "04",
    title: "The making",
    you: "Leave the garment, or ship it with the quote number on the parcel.",
    studio: "We sew, press, and check the seam. Occasion wear and new custom pieces include a fitting before the last stitches.",
  },
  {
    number: "05",
    title: "Back to you",
    you: "Pick up during studio hours, or ask for a local handoff if we already arranged one.",
    studio: "You leave with the piece and a short care note: how to press it, and what not to tug.",
  },
];

export const offers = [
  {
    code: "FIRSTSTITCH",
    kicker: "New clients",
    title: "15% off your first alteration",
    detail: "One simple alteration: a hem, a sleeve shortening, or a waist. Mention the code when you request a quote.",
    fine: "One use per client. Not combined with the hem bundle.",
  },
  {
    code: "BUNDLE3",
    kicker: "Household stack",
    title: "Three simple hems for $48",
    detail: "Pants or unlined skirts, plain hems only. Useful when a whole closet is a little too long.",
    fine: "Lined, lace, and coat hems are priced from the menu instead.",
  },
  {
    code: "MENDMONDAY",
    kicker: "Monday repairs",
    title: "$10 off a repair dropped on Monday",
    detail: "Zippers, patches, buttons, and split seams. The discount comes off the repair menu price.",
    fine: "Drop-off on Monday, or note the code if you are mailing the piece to arrive then.",
  },
];

export const socialCards = [
  {
    tone: "ink",
    kicker: "SewMeow",
    title: "15% off",
    line: "your first alteration",
    code: "FIRSTSTITCH",
    caption:
      "New at SewMeow: 15% off your first alteration with code FIRSTSTITCH. Hems, sleeves, and waists. Written quote before we sew. sewmeow.io",
  },
  {
    tone: "spruce",
    kicker: "This week",
    title: "Hems",
    line: "ready within a week",
    code: "Simple hems from $22",
    caption:
      "Most simple hems are ready in 3–7 days. Bring the shoes you will actually wear. Prices and booking live at sewmeow.io.",
  },
  {
    tone: "thread",
    kicker: "Made for you",
    title: "Custom",
    line: "from a sketch or a photo",
    code: "Dresses from $240",
    caption:
      "Need a dress with pockets, or a shirt in cloth you already chose? SewMeow takes custom work by appointment. Start at sewmeow.io.",
  },
];

export const captions = [
  {
    label: "Intro post",
    text: "SewMeow is open for alterations, repairs, custom clothes, and home textiles. You get a written price before a seam is opened. Request a quote at sewmeow.io.",
  },
  {
    label: "Referral",
    text: "Send a friend to SewMeow. When they finish their first paid job, you both get $15 toward the next one. Tell us their name when you book.",
  },
  {
    label: "Care reminder",
    text: "Hems last longer if you press them from the wrong side and skip the tug-from-the-bottom test. More studio notes are on the SewMeow journal: sewmeow.io/blog",
  },
];
