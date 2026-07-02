export interface Property {
  id: string;
  title: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  price: string;
  type: "sale" | "rent";
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  avatar: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Modern Villa with Ocean View",
    city: "Malibu, California",
    bedrooms: 5,
    bathrooms: 4,
    area: 4200,
    price: "$4,850,000",
    type: "sale",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
  {
    id: "2",
    title: "Contemporary Penthouse Suite",
    city: "Manhattan, New York",
    bedrooms: 4,
    bathrooms: 3,
    area: 3100,
    price: "$12,500/mo",
    type: "rent",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: "3",
    title: "Mediterranean Estate",
    city: "Beverly Hills, California",
    bedrooms: 6,
    bathrooms: 5,
    area: 5800,
    price: "$8,200,000",
    type: "sale",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
];

export const services: Service[] = [
  {
    id: "1",
    title: "Property Buying",
    description:
      "Expert guidance through every step of acquiring your dream property.",
    icon: "home",
  },
  {
    id: "2",
    title: "Property Selling",
    description:
      "Maximize your property value with our strategic marketing approach.",
    icon: "tag",
  },
  {
    id: "3",
    title: "Property Investment",
    description:
      "Build wealth with curated investment opportunities in prime locations.",
    icon: "trending-up",
  },
  {
    id: "4",
    title: "Consultation",
    description:
      "Personalized advice from seasoned real estate professionals.",
    icon: "message-circle",
  },
];

export const stats: Stat[] = [
  {
    id: "1",
    value: "10K+",
    label: "Properties Listed",
    icon: "building-2",
  },
  {
    id: "2",
    value: "5K+",
    label: "Happy Clients",
    icon: "users",
  },
  {
    id: "3",
    value: "50+",
    label: "Locations",
    icon: "map-pin",
  },
  {
    id: "4",
    value: "15+",
    label: "Years Experience",
    icon: "award",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    location: "Los Angeles, CA",
    review:
      "LuxeEstate made finding our dream home effortless. Their attention to detail and premium service exceeded all expectations. Truly a world-class experience.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
  },
  {
    id: "2",
    name: "James Richardson",
    location: "New York, NY",
    review:
      "From consultation to closing, the team was exceptional. They understood exactly what we were looking for and delivered beyond our wildest dreams.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Chen",
    location: "Miami, FL",
    review:
      "The most professional real estate experience I've ever had. Their portfolio of luxury properties is unmatched, and their service is impeccable.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 5,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Luxury Real Estate in 2026",
    category: "Market Trends",
    date: "Mar 15, 2026",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    excerpt:
      "Explore emerging trends shaping the luxury property market this year.",
  },
  {
    id: "2",
    title: "Interior Design Trends for Modern Villas",
    category: "Design",
    date: "Mar 10, 2026",
    image:
      "https://images.unsplash.com/photo-1618221193310-8642769609f7?w=800&q=80",
    excerpt:
      "Discover the latest design philosophies transforming luxury living spaces.",
  },
  {
    id: "3",
    title: "Smart Investment Strategies for Property Buyers",
    category: "Investment",
    date: "Mar 5, 2026",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    excerpt:
      "Expert insights on building a profitable real estate portfolio.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
];
