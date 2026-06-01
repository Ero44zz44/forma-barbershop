const U = (id: string, w = 800, h?: number, crop = "center") =>
  `https://images.unsplash.com/${id}?w=${w}${h ? `&h=${h}` : ""}&q=82&fit=crop&crop=${crop}`;

export const site = {
  name: "FORMA",
  tagline: "Where precision meets character.",
  description: "Expert cuts. Refined grooming. A space built for men who care.",
  phone: "+1 (555) 000-0000",
  email: "hello@formabarbershop.com",
  address: "12 West 18th Street, New York, NY 10011",
  hours: [
    { day: "Monday", time: "10am - 8pm" },
    { day: "Tuesday", time: "10am - 8pm" },
    { day: "Wednesday", time: "10am - 8pm" },
    { day: "Thursday", time: "10am - 9pm" },
    { day: "Friday", time: "10am - 9pm" },
    { day: "Saturday", time: "9am - 7pm" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
  bookingUrl: "tel:+15550000000",
  heroImage: U("photo-1585747860715-2ba37e788b70", 1920, 1080, "center"),
  aboutImage: U("photo-1517832606299-7ae9b720a186", 900, 1100, "top"),
};

export const services = [
  {
    id: "haircut",
    name: "Classic Haircut",
    description: "Scissor or clipper cut, tailored to your face shape and lifestyle. Includes wash and style.",
    price: "$55",
    duration: "45 min",
    image: U("photo-1599351431202-1e0f0137899a", 800, 600),
  },
  {
    id: "beard",
    name: "Beard Trim",
    description: "Shape, line, and condition. Every edge dialed in.",
    price: "$35",
    duration: "30 min",
    image: U("photo-1533808232502-bee53575c3af", 600, 800),
  },
  {
    id: "shave",
    name: "Hot Towel Shave",
    description: "A full traditional straight-razor shave with hot towels and post-shave balm.",
    price: "$65",
    duration: "45 min",
    image: U("photo-1503951914875-452162b0f3f1", 800, 600),
  },
  {
    id: "color",
    name: "Hair Color",
    description: "Gray blending, highlights, or full color. Consultation included.",
    price: "From $80",
    duration: "60+ min",
    image: U("photo-1605497788044-5a32c7078486", 600, 800),
  },
];

export const team = [
  {
    name: "Marcus Reeve",
    title: "Master Barber",
    years: "12 years",
    specialty: "Fades & Tapers",
    image: U("photo-1598524374912-6b0b0bab43dd", 400, 500, "top"),
  },
  {
    name: "Daniel Osei",
    title: "Senior Stylist",
    years: "8 years",
    specialty: "Textured Hair",
    image: U("photo-1553521041-d168abd31de3", 400, 500, "top"),
  },
  {
    name: "Leo Andrade",
    title: "Barber & Colorist",
    years: "6 years",
    specialty: "Color & Beard Work",
    image: U("photo-1516646720587-727f6728837d", 400, 500, "center"),
  },
];

export const testimonials = [
  {
    quote: "Best haircut I've had in years. Marcus really listens and delivers something that actually fits who you are.",
    name: "James Holloway",
    role: "Regular client, 3 years",
  },
  {
    quote: "The hot towel shave is something else entirely. I drive 40 minutes just for that experience.",
    name: "Rafael Torres",
    role: "Regular client, 2 years",
  },
  {
    quote: "Precise, professional, and the atmosphere is right. No fuss, no noise. Just great work.",
    name: "Theo Chamberlain",
    role: "Regular client, 5 years",
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const galleryImages = [
  { src: U("photo-1585747860715-2ba37e788b70", 600, 800), alt: "Shop interior" },
  { src: U("photo-1621605815971-fbc98d665033", 600, 400), alt: "Haircut" },
  { src: U("photo-1596728325488-58c87691e9af", 400, 600), alt: "Barber tools" },
  { src: U("photo-1536520002442-39764a41e987", 600, 700), alt: "Beard styling" },
  { src: U("photo-1647140655214-e4a2d914971f", 600, 400), alt: "Barber chair" },
  { src: U("photo-1532710093739-9470acff878f", 400, 500), alt: "Razor shave" },
  { src: U("photo-1678356164573-9a534fe43958", 600, 800), alt: "Atmosphere" },
  { src: U("photo-1553265576-8533b2cdc606", 400, 300), alt: "Grooming products" },
];
