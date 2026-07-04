import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import {
  Battery,
  Bike,
  Calculator,
  ChevronRight,
  Clock,
  Gauge,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  Wallet,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import heroImg from "@/assets/hero-scooter.jpg";
import hero1 from "@/assets/hero-1 (1).png";

import hero2 from "@/assets/hero-2-wide.png";
import hero3 from "@/assets/hero-3 (1).png";
import hero4 from "@/assets/hero-4-wide.png";
import s1 from "@/assets/quantum-plasma-nobg.png";
import warehouseImg from "@/assets/warehouse.png";
import madeenaLogoImg from "@/assets/madeena-logo.jpeg";
import s2 from "@/assets/ola-scooter.png";
import s3 from "@/assets/quantum-plasma-grey-nobg.png";
import s4 from "@/assets/red-scooter-nobg.png";
import s5 from "@/assets/ved-cute-plus-nobg.png";
import s6 from "@/assets/ved-liam-nobg.png";
import s10 from "@/assets/ved-sunny-nobg.png";
import s7 from "@/assets/ved-power-mint-nobg.png";
import s8 from "@/assets/ved-three-wheeler-nobg.png";
import s9 from "@/assets/ved-classic.png";
import s11 from "@/assets/ved-pep-nobg.png";
import s12 from "@/assets/warivo-nova-x-nobg.png";
import s13 from "@/assets/warivo-neo-nobg.png";
import s14 from "@/assets/joy-mihos-nobg (1).png";
import s15 from "@/assets/maxtron-m1-nobg.png";
import s16 from "@/assets/maxtron-m2.png";
import s17 from "@/assets/maxtron-m3-nobg.png";
import s18 from "@/assets/maxtron-m4-nobg.png";
import s19 from "@/assets/maxtron-m5-nobg.png";
import s20 from "@/assets/soloera-solo-1c-nobg.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Madeena Motors — Premium Electric Scooters in Gudivada" },
      {
        name: "description",
        content:
          "Browse premium EV scooters from VED, Ather, TVS, VED\u00a0, Hero & Ampere. Book a test ride, calculate EMI, and visit our Gudivada showroom.",
      },
      { property: "og:title", content: "Madeena Motors — Premium Electric Scooters" },
      {
        property: "og:description",
        content: "Ride the future. Premium EV scooters, easy EMI, test rides in Gudivada.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function assetUrl(a: unknown) {
  // Vite typically returns image imports as a plain string URL.
  if (typeof a === "string") return a;
  if (!a) return heroImg;

  const maybeUrl = (a as { url?: unknown })?.url;
  if (typeof maybeUrl === "string" && maybeUrl.length > 0) {
    // If asset pipeline produced an external/runtime URL (like /__l5e/...), it's not available in local preview.
    // Fallback to a local hero image so previews render.
    if (maybeUrl.startsWith("/__l5e/")) return heroImg;
    return maybeUrl;
  }

  return heroImg;
}

const WHATSAPP_NUMBER = "917799502365";
const waLink = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

type Scooter = {
  id: string;
  name: string;
  brand: string;
  price: number | string;
  range: number;
  battery: string;
  topSpeed: number;
  charging: string;
  rating: number;
  image: string;
  badge?: string;
  colors?: { name: string; hex: string }[];
};

const SCOOTERS: Scooter[] = [
  {
    id: "plasma-xr",
    name: "Plasma XR",
    brand: "QUANTUM",
    price: 95000,
    range: 100,
    battery: "2.1 kWh",
    topSpeed: 60,
    charging: "~4h",
    rating: 4.8,
    image: assetUrl(s1),
    badge: "Bestseller",
    colors: [
      { name: "Ocean Blue", hex: "#3a7ca8" },
      { name: "Crimson Red", hex: "#c1272d" },
      { name: "Graphite Grey", hex: "#9a9a9a" },
      { name: "Pearl White", hex: "#f5f5f5" },
    ],
  },
  {
    id: "ola-s1-pro",
    name: "plasma x",
    brand: "QUANTUM",
    price: 120000,
    range: 120,
    battery: "3.0 kWh",
    topSpeed: 65,
    charging: "~6h",
    rating: 4.6,
    image: assetUrl(s2),
    badge: "Long Range",
    colors: [
      { name: "Midnight Blue", hex: "#3a7ca8" },
      { name: "Crimson Red", hex: "#c1272d" },
      { name: "Matte Grey", hex: "#9a9a9a" },
      { name: "Pearl White", hex: "#f5f5f5" },
    ],
  },
  {
    id: "quantum-plasma-grey",
    name: "BIZNESS X",
    brand: "QUANTUM",
    price: 109000,
    range: 105,
    battery: "2.2 kWh",
    topSpeed: 60,
    charging: "~4h 12m",
    rating: 4.7,
    image: assetUrl(s3),
    colors: [
      { name: "Stealth Black", hex: "#1a1a1a" },
      { name: "Pearl White", hex: "#f5f5f5" },
      { name: "Titanium Grey", hex: "#7a7a7a" },
    ],
  },
  {
    id: "bajaj-chetak",
    name: "VED CUTE\u00a0",
    brand: "VED",
    price: 40000,
    range: 60,
    battery: "Lead-acid / Lithium",
    topSpeed: 45,
    charging: "Detachable",
    rating: 4.5,
    image: assetUrl(s4),
    badge: "Premium",
    colors: [
      { name: "Cherry Red", hex: "#c1272d" },
      { name: "Ocean Blue", hex: "#1e6091" },
      { name: "Pearl White", hex: "#f5f5f5" },
      { name: "Sunshine Yellow", hex: "#f4c430" },
      { name: "Metallic Silver", hex: "#b8b8b8" },
    ],
  },
  {
    id: "ved-cute-plus",
    name: "VED Cute Plus",
    brand: "VED",
    price: 60000,
    range: 100,
    battery: "48V 28Ah Li-ion",
    topSpeed: 25,
    charging: "3–4h",
    rating: 4.4,
    image: assetUrl(s5),
    badge: "City Ride",
    colors: [
      { name: "Pearl White", hex: "#f5f5f5" },
      { name: "Cherry Red", hex: "#c1272d" },
      { name: "Ocean Blue", hex: "#1e6091" },
      { name: "Sunshine Yellow", hex: "#f4c430" },
      { name: "Metallic Silver", hex: "#b8b8b8" },
    ],
  },
  {
    id: "ved-liam",
    name: "VED Liam",
    brand: "VED",
    price: 65000,
    range: 90,
    battery: "60V 26Ah Li-ion / Lead-Acid",
    topSpeed: 25,
    charging: "3–4h",
    rating: 4.6,
    image: assetUrl(s6),
    badge: "RTO Exempt",
    colors: [
      { name: "Pearl White", hex: "#f5f5f5" },
      { name: "Glossy Red", hex: "#c1272d" },
      { name: "Ocean Blue", hex: "#1e6091" },
      { name: "Matte Black", hex: "#1a1a1a" },
    ],
  },
  {
    id: "ved-rush",
    name: "VED Rush",
    brand: "VED",
    price: 63000,
    range: 80,
    battery: "60V 24Ah Graphene/Li-ion",
    topSpeed: 25,
    charging: "4–5h",
    rating: 4.6,
    image: assetUrl(s7),
    badge: "RTO Exempt",
    colors: [
      { name: "Sky Blue", hex: "#87ceeb" },
      { name: "Glossy Red", hex: "#c1272d" },
      { name: "Dark Blue", hex: "#1e3a8a" },
      { name: "Green", hex: "#2e8b57" },
      { name: "White", hex: "#f5f5f5" },
    ],
  },
  {
    id: "ved-three-wheeler",
    name: "VED loader",
    brand: "VED",
    price: 110000,
    range: 100,
    battery: "60V / 28–30Ah Graphene/Li-ion",
    topSpeed: 35,
    charging: "4–5h (Li) / 7–8h (LA)",
    rating: 4,
    image: assetUrl(s8),
    badge: "Three Wheeler",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Super Metal Grey", hex: "#8a8d90" },
      { name: "Jet Black", hex: "#0a0a0a" },
      { name: "Cherry Red", hex: "#c1272d" },
    ],
  },
  {
    id: "ved-classic",
    name: "VED three wheeler",
    brand: "VED",
    price: 85000,
    range: 100,
    battery: "60V / 28–30Ah Graphene/Li-ion",
    topSpeed: 35,
    charging: "4–5h (Li) / 7–8h (LA)",
    rating: 4,
    image: assetUrl(s9),
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Super Metal Grey", hex: "#8a8d90" },
      { name: "Jet Black", hex: "#0a0a0a" },
      { name: "Cherry Red", hex: "#c1272d" },
    ],
  },
  {
    id: "ved-sunny",
    name: "VED Sunny",
    brand: "VED",
    price: 31000,
    range: 60,
    battery: "Lithium-ion",
    topSpeed: 25,
    charging: "4–6h",
    rating: 4,
    image: assetUrl(s10),
    badge: "RTO Exempt",
    colors: [
      { name: "Black", hex: "#0a0a0a" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Red", hex: "#c1272d" },
      { name: "Light Green", hex: "#90ee90" },
      { name: "Blue", hex: "#1e6091" },
      { name: "Green", hex: "#2e8b57" },
    ],
  },
  {
    id: "ved-slot-11",
    name: "nova-s\u00a0",
    brand: "WARIVO",
    price: 65000,
    range: 65,
    battery: "Lithium-ion",
    topSpeed: 35,
    charging: "4–8h",
    rating: 4,
    image: assetUrl(s11),
    colors: [
      { name: "Red", hex: "#c1272d" },
      { name: "Sky Blue", hex: "#87ceeb" },
      { name: "Dark Blue", hex: "#1e3a8a" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Black", hex: "#0a0a0a" },
    ],
  },
  {
    id: "ved-slot-12",
    name: "Nova X",
    brand: "WARIVO",
    price: 70000,
    range: 70,
    battery: "Lithium-ion",
    topSpeed: 25,
    charging: "4–8h",
    rating: 4,
    image: assetUrl(s12),
    colors: [
      { name: "Orange/Black", hex: "#ff6a13" },
      { name: "Red/Black", hex: "#c1272d" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Blue", hex: "#1e6091" },
    ],
  },
  {
    id: "ved-slot-13",
    name: "Warivo Neo",
    brand: "WARIVO",
    price: 55000,
    range: 90,
    battery: "Lead Acid / Lithium-ion",
    topSpeed: 25,
    charging: "4–8h",
    rating: 4,
    image: assetUrl(s13),
    colors: [
      { name: "Light Green", hex: "#a8d8b9" },
      { name: "Red", hex: "#c1272d" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Blue", hex: "#1e6091" },
      { name: "Black", hex: "#0a0a0a" },
    ],
  },
  {
    id: "joy-mihos",
    name: "Mihos",
    brand: "JOY",
    price: 110000,
    range: 130,
    battery: "2.88 kWh (72V 40Ah Li-ion)",
    topSpeed: 70,
    charging: "5–5.5h",
    rating: 4.7,
    image: assetUrl(s14),
    badge: "New Launch",
    colors: [
      { name: "Satin Blue", hex: "#a8c5d6" },
      { name: "Pearl White", hex: "#f5f5f5" },
      { name: "Matt Gold", hex: "#c5a572" },
      { name: "Sparkle Black", hex: "#0a0a0a" },
    ],
  },
  {
    id: "maxtron-m1",
    name: "Maxtron M1",
    brand: "MAXTRON EV",
    price: 60000,
    range: 120,
    battery: "BLDC Waterproof Motor",
    topSpeed: 60,
    charging: "4–5h",
    rating: 4.5,
    image: assetUrl(s15),
    badge: "High-Speed RTO",
    colors: [
      { name: "Emerald Green", hex: "#1f6b4a" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Grey", hex: "#8a8d90" },
      { name: "Fiery Red", hex: "#c1272d" },
    ],
  },
  {
    id: "maxtron-m2",
    name: "Maxtron M2",
    brand: "MAXTRON EV",
    price: 65000,
    range: 110,
    battery: "60V/72V BLDC Waterproof Motor",
    topSpeed: 25,
    charging: "4–5h",
    rating: 4.5,
    image: assetUrl(s16),
    badge: "Dual-Tone Premium",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Grey", hex: "#8a8d90" },
      { name: "Royal Blue", hex: "#1e3a8a" },
      { name: "Fiery Red", hex: "#c1272d" },
      { name: "Glossy Black", hex: "#0a0a0a" },
    ],
  },
  {
    id: "maxtron-m3",
    name: "Maxtron M3",
    brand: "MAXTRON EV",
    price: 55000,
    range: 100,
    battery: "60V / 72V Waterproof BLDC Hub Motor",
    topSpeed: 25,
    charging: "4–5h",
    rating: 4.5,
    image: assetUrl(s17),
    badge: "New Launch",
    colors: [
      { name: "Royal Blue", hex: "#1e3a8a" },
      { name: "Fiery Red", hex: "#c1272d" },
      { name: "Black Matte", hex: "#1a1a1a" },
      { name: "Metallic Silver", hex: "#b8b8b8" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Military Green", hex: "#4b5320" },
      { name: "Sky Blue", hex: "#87ceeb" },
    ],
  },
  {
    id: "maxtron-m4",
    name: "Maxtron M4",
    brand: "MAXTRON EV",
    price: 45000,
    range: 100,
    battery: "BLDC Waterproof Hub Motor",
    topSpeed: 25,
    charging: "4–5h",
    rating: 4.5,
    image: assetUrl(s18),
    badge: "New Launch",
    colors: [
      { name: "White", hex: "#f5f5f5" },
      { name: "Black Matte", hex: "#1a1a1a" },
      { name: "Metallic Silver", hex: "#b8b8b8" },
      { name: "Fiery Red", hex: "#c1272d" },
      { name: "Maroon", hex: "#800000" },
      { name: "Light Purple", hex: "#b39ddb" },
      { name: "Military Green", hex: "#4b5320" },
      { name: "Peacock Green", hex: "#1b6e6e" },
    ],
  },
  {
    id: "soloera-solo-1c",
    name: "yova",
    brand: "M POWER\u00a0",
    price: 65000,
    range: 101,
    battery: "Detachable LFP 70.4V 28Ah",
    topSpeed: 75,
    charging: "~4h",
    rating: 4.7,
    image: assetUrl(s20),
    badge: "High Speed",
    colors: [
      { name: "Lunar White", hex: "#f5f5f5" },
      { name: "Nebula Green", hex: "#a3e635" },
      { name: "Nova Orange", hex: "#ff6a13" },
    ],
  },
  {
    id: "maxtron-m5",
    name: "Maxtron M5",
    brand: "MAXTRON EV",
    price: 72000,
    range: 110,
    battery: "Heavy-duty Waterproof BLDC Hub Motor",
    topSpeed: 25,
    charging: "4–5h",
    rating: 4.6,
    image: assetUrl(s19),
    badge: "New Launch",
    colors: [
      { name: "Military Green", hex: "#4b5320" },
      { name: "Matte Red", hex: "#8b1a1a" },
      { name: "Matte Blue", hex: "#1e3a5f" },
      { name: "Matte Black", hex: "#1a1a1a" },
      { name: "Pearl White", hex: "#f5f5f5" },
    ],
  },
];

const BRANDS = ["VED", "quantum", "warivo", "maxtron", "joy", "m power"];

function Home() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () =>
      SCOOTERS.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.brand.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <FeaturedSection scooters={filtered} />
      <BrandsSection />
      <WhyUs />
      <CompareSection />
      <FinanceSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Nav() {
  const links = [
    ["Scooters", "#scooters"],
    ["Brands", "#brands"],
    ["Finance", "#finance"],
    ["Compare", "#compare"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-3 max-w-7xl px-4">
        <div className="glass flex items-center justify-between gap-4 rounded-full px-4 py-2.5 shadow-soft sm:px-6">
          <a href="#" className="flex items-center gap-2">
            <img
              src={assetUrl(madeenaLogoImg)}
              alt="Madeena Motors"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-foreground/10"
            />
            <span className="font-display text-base font-bold tracking-tight">Madeena Motors</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            {links.map(([l, h]) => (
              <a key={l} href={h} className="transition-colors hover:text-foreground">
                {l}
              </a>
            ))}
          </nav>
          <Button
            asChild
            size="sm"
            className="rounded-full bg-foreground text-background hover:bg-foreground/90"
          >
            <a href="#book">Book Test Ride</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const slides = [
    { src: assetUrl(hero1), alt: "White electric scooter at sunset" },
    { src: assetUrl(hero2), alt: "Black and teal Warivo Nova X scooter" },
    { src: assetUrl(hero3), alt: "Blue Warivo scooter at sunset" },
    { src: assetUrl(hero4), alt: "Red Maxtron M2 scooter at sunset by the sea" },
  ];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((current) => (current + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section className="relative px-4 pt-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl">
        <div className="relative h-[78vh] min-h-[560px] w-full">
          {slides.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
              width={1600}
              height={1000}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/60" />
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
          <div className="flex items-center gap-2">
            <Badge className="rounded-full bg-white/90 text-foreground hover:bg-white">
              <Sparkles className="mr-1 h-3 w-3" /> Trusted EV Dealer · 26+ Years
            </Badge>
          </div>
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl whitespace-pre-line">
              <span className="text-white">MADEENA MOTORS</span>
              {"\n"}
              <span className="text-[oklch(0.65_0.18_158)]">Drive with bond</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
              Explore high-performance EVs with smart tech, long-range batteries, fast charging and
              affordable EMI — all under one roof in Gudivada.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white text-foreground hover:bg-white/90"
              >
                <a href="#scooters">
                  Explore Scooters <ChevronRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white"
              >
                <a href="#book">Book Test Ride</a>
              </Button>
            </div>
            <div className="mt-6 flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Show slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/70"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="px-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </div>
  );
}

function FeaturedSection({ scooters }: { scooters: Scooter[] }) {
  return (
    <section id="scooters" className="mx-auto max-w-7xl px-4 py-24">
      <SectionHeader
        eyebrow="Featured"
        title="Premium scooters, ready to ride"
        subtitle="Hand-picked electric scooters from India's top brands — in stock at our Gudivada showroom."
      />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {scooters.map((s) => (
          <div key={s.id}>
            <ScooterCard s={s} />
          </div>
        ))}
      </div>
    </section>
  );
}

function ScooterCard({ s }: { s: Scooter }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={s.image}
          alt={s.name}
          loading="lazy"
          width={1024}
          height={1024}
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${s.id === "maxtron-m2" ? "object-cover scale-150" : "object-contain p-4"}`}
        />
        {s.badge && (
          <Badge className="absolute left-3 top-3 rounded-full bg-foreground text-background hover:bg-foreground">
            {s.badge}
          </Badge>
        )}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium shadow-soft">
          <Star className="h-3 w-3 fill-foreground text-foreground" /> {s.rating}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.brand}</p>
          <div className="mt-1 flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold tracking-tight">{s.name}</h3>
            {s.colors && s.colors.length > 0 && (
              <div className="flex items-center gap-1.5">
                {s.colors.map((c, i) => (
                  <span
                    key={c.hex + i}
                    title={c.name}
                    aria-label={c.name}
                    className="h-3.5 w-3.5 rounded-full border border-border shadow-sm"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}
          </div>
          <p className="mt-2 text-xl font-bold">
            {typeof s.price === "number" ? `₹${s.price.toLocaleString("en-IN")}` : s.price}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <Spec icon={<Gauge className="h-3.5 w-3.5" />} label={`${s.range} km`} />
          <Spec icon={<Battery className="h-3.5 w-3.5" />} label={s.battery} />
          <Spec icon={<Zap className="h-3.5 w-3.5" />} label={`${s.topSpeed} km/h`} />
          <Spec icon={<Timer className="h-3.5 w-3.5" />} label={s.charging} />
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <Button
            asChild
            className="w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
          >
            <a
              href={waLink(
                `Hi Madeena Motors, I'm interested in the ${s.name}. Please share details.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="mr-1 h-4 w-4" /> WhatsApp Me
            </a>
          </Button>
          <Button variant="outline" className="w-full rounded-full">
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}

function Spec({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1.5 text-muted-foreground">
      {icon}
      <span className="font-medium text-foreground">{label}</span>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ev)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </div>
  );
}

function BrandsSection() {
  return (
    <section id="brands" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Brands"
          title="India's most-loved EV brands"
          subtitle="Authorized sales, service and accessories from the brands you trust."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {BRANDS.map((b) => (
            <div
              key={b}
              className="grid h-24 place-items-center rounded-2xl border border-border bg-card text-center text-sm font-semibold tracking-tight shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "26+ Years Trusted",
      desc: "Serving Gudivada with genuine EVs and honest pricing.",
    },
    {
      icon: <Wallet className="h-5 w-5" />,
      title: "Easy EMI",
      desc: "Flexible finance options starting from ₹2,999/month.",
    },
    {
      icon: <Bike className="h-5 w-5" />,
      title: "Fast Delivery",
      desc: "Same-week delivery on most in-stock models.",
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "After-Sales Support",
      desc: "Authorized service, warranty & roadside assistance.",
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-24">
      <SectionHeader eyebrow="Why Madeena" title="Premium experience, end to end" />
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <div
            key={i.title}
            className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
          >
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[color:var(--ev)]/15 text-foreground">
              {i.icon}
            </div>
            <h3 className="mt-5 text-lg font-semibold">{i.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CompareSection() {
  const cols = SCOOTERS.slice(0, 3);
  const rows: [string, (s: Scooter) => string][] = [
    ["Price", (s) => `₹${s.price.toLocaleString("en-IN")}`],
    ["Battery", (s) => s.battery],
    ["Range", (s) => `${s.range} km`],
    ["Top Speed", (s) => `${s.topSpeed} km/h`],
    ["Charging", (s) => s.charging],
    ["Rating", (s) => `${s.rating} ★`],
  ];
  return (
    <section id="compare" className="bg-foreground py-24 text-background">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ev)]">
            Compare
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Side-by-side, spec-by-spec
          </h2>
          <p className="mt-4 text-base text-background/70">
            Pick your perfect ride by comparing the scooters that matter most to you.
          </p>
        </div>
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
          <div className="grid grid-cols-4 bg-white/[0.04] text-sm">
            <div className="p-5 text-background/60">Specification</div>
            {cols.map((s) => (
              <div key={s.id} className="p-5">
                <p className="text-xs uppercase tracking-wider text-background/60">{s.brand}</p>
                <p className="mt-1 font-semibold">{s.name}</p>
              </div>
            ))}
          </div>
          {rows.map(([label, val], idx) => (
            <div
              key={label}
              className={`grid grid-cols-4 text-sm ${idx % 2 ? "bg-white/[0.02]" : ""}`}
            >
              <div className="p-5 text-background/60">{label}</div>
              {cols.map((s) => (
                <div key={s.id} className="p-5 font-medium">
                  {val(s)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinanceSection() {
  const [price, setPrice] = useState(140000);
  const [down, setDown] = useState(20000);
  const [months, setMonths] = useState(24);
  const principal = Math.max(price - down, 0);
  const r = 0.105 / 12;
  // EMI formula becomes invalid at months=0.
  // If user allows 0 months, we treat it as EMI=0.
  const emi =
    principal > 0 && months > 0
      ? Math.round(
          (principal * r * Math.pow(1 + r, months)) /
            (Math.pow(1 + r, months) - 1),
        )
      : 0;

  return (
    <section id="finance" className="mx-auto max-w-7xl px-4 py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Finance"
            title="EMI made effortless"
            subtitle="Get instant on-road quotes and finance approval from our partner banks and NBFCs."
          />
          <ul className="mt-8 space-y-3 text-sm">
            {[
              "Loan tenure up to 36 months",
              "Down payment from 10%",
              "Instant in-principle approval",
              "Trusted bank & NBFC partners",
            ].map((l) => (
              <li key={l} className="flex items-center gap-3 text-muted-foreground">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[color:var(--ev)]/20 text-foreground">
                  <Zap className="h-3 w-3" />
                </span>
                {l}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-4xl border border-border bg-card p-6 shadow-card sm:p-8">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            <h3 className="text-lg font-semibold">EMI Calculator</h3>
          </div>
          <div className="mt-6 space-y-5">
            <Field label="Scooter Price" value={`₹${price.toLocaleString("en-IN")}`}>
              <input
                type="range"
                min={0}
                max={250000}
                step={1000}
                value={price}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setPrice(+e.target.value)}
                className="w-full accent-[color:var(--ev)]"
              />
            </Field>
            <Field label="Down Payment" value={`₹${down.toLocaleString("en-IN")}`}>
              <input
                type="range"
                min={0}
                max={price}
                step={1000}
                value={down}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setDown(+e.target.value)}
                className="w-full accent-[color:var(--ev)]"
              />
            </Field>
            <Field label="Tenure" value={`${months} months`}>
              <input
                type="range"
                min={0}
                max={36}
                step={1}
                value={months}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setMonths(+e.target.value)}
                className="w-full accent-[color:var(--ev)]"
              />
            </Field>
            <div className="mt-4 flex items-end justify-between rounded-2xl bg-secondary p-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Monthly EMI
                </p>
                <p className="font-display text-3xl font-bold">₹{emi.toLocaleString("en-IN")}</p>
              </div>
              <Button
                asChild
                className="rounded-full bg-foreground text-background hover:bg-foreground/90"
              >
                <a
                  href={waLink(
                    `Hi, I'd like a finance quote. Price ₹${price}, down ₹${down}, ${months} months.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, children }: { label: string; value: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      {children}
    </div>
  );
}

function ReviewsSection() {
  const reviews = [
    {
      name: "Ravi Kumar",
      text: "Bought my Ather from Madeena. Smooth process, honest pricing, great after-sales.",
      stars: 5,
    },
    {
      name: "Lakshmi P.",
      text: "Best EV showroom in Gudivada. The team helped me pick the perfect scooter for my daily commute.",
      stars: 5,
    },
    {
      name: "Suresh G.",
      text: "Easy EMI, quick delivery and the test ride experience was top-notch. Highly recommend.",
      stars: 5,
    },
  ];
  return (
    <section className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader eyebrow="Reviews" title="Loved by riders across Gudivada" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <div className="flex gap-0.5 text-foreground">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-foreground" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground">"{r.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background text-xs font-semibold">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-muted-foreground">Verified buyer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader eyebrow="About" title="26+ years of trust in Gudivada" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Madeena Motors is one of Gudivada's most trusted battery-operated scooter dealerships,
            with over 26 years of dedicated customer service. We offer premium electric scooters,
            easy financing, genuine accessories, and reliable after-sales support — all under one
            roof.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              ["26+", "Years"],
              ["15000+", "Riders"],
              ["6", "Brands"],
            ].map(([n, l]) => (
              <div
                key={l}
                className="rounded-2xl border border-border bg-card p-5 text-center shadow-soft"
              >
                <p className="font-display text-2xl font-bold">{n}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img
            src={assetUrl(warehouseImg)}
            alt="Madeena Motors warehouse"
            loading="lazy"
            width={1456}
            height={1048}
            className="aspect-square w-full rounded-3xl object-cover shadow-soft"
          />
          <img
            src={assetUrl(madeenaLogoImg)}
            alt="Madeena Motors logo"
            loading="lazy"
            width={960}
            height={720}
            className="aspect-square w-full rounded-3xl object-cover shadow-soft"
          />
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 pb-24">
      <div id="book" className="overflow-hidden rounded-4xl bg-foreground text-background">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--ev)]">
              Visit Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Madeena Motors, Gudivada
            </h2>
            <div className="mt-6 space-y-3 text-background/80">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[color:var(--ev)]" /> Satyanarayanapuram, Gudivada
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[color:var(--ev)]" /> Open until 6:30 PM
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[color:var(--ev)]" /> +91 77995 02365
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[color:var(--ev)] text-foreground hover:bg-[color:var(--ev)]/90"
              >
                <a href="tel:+917799502365">
                  <Phone className="mr-2 h-4 w-4" /> Call Now
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-white/10 text-background hover:bg-white/20 hover:text-background"
              >
                <a
                  href={waLink(
                    "Hello Madeena Motors, I'm interested in your electric scooters. Please share available models and prices.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-white/10 text-background hover:bg-white/20 hover:text-background"
              >
                <a
                  href="https://maps.app.goo.gl/pRYDtcPQpm9Vspvr5?g_st=ic"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin className="mr-2 h-4 w-4" /> Directions
                </a>
              </Button>
            </div>
          </div>
          <Tabs defaultValue="ride" className="rounded-3xl bg-white/[0.05] p-6">
            <TabsList className="grid w-full grid-cols-2 rounded-full bg-white/10">
              <TabsTrigger
                value="ride"
                className="rounded-full data-[state=active]:bg-[color:var(--ev)] data-[state=active]:text-foreground"
              >
                Book Test Ride
              </TabsTrigger>
              <TabsTrigger
                value="enquire"
                className="rounded-full data-[state=active]:bg-[color:var(--ev)] data-[state=active]:text-foreground"
              >
                Enquire
              </TabsTrigger>
            </TabsList>
            <TabsContent value="ride" className="mt-5 space-y-3">
              <Input
                placeholder="Your name"
                className="rounded-xl border-white/15 bg-white/10 text-background placeholder:text-background/50"
              />
              <Input
                placeholder="Mobile number"
                className="rounded-xl border-white/15 bg-white/10 text-background placeholder:text-background/50"
              />
              <Input
                placeholder="Preferred scooter"
                className="rounded-xl border-white/15 bg-white/10 text-background placeholder:text-background/50"
              />
              <Button className="w-full rounded-full bg-[color:var(--ev)] text-foreground hover:bg-[color:var(--ev)]/90">
                Confirm Test Ride
              </Button>
            </TabsContent>
            <TabsContent value="enquire" className="mt-5 space-y-3">
              <Input
                placeholder="Your name"
                className="rounded-xl border-white/15 bg-white/10 text-background placeholder:text-background/50"
              />
              <Input
                placeholder="Mobile number"
                className="rounded-xl border-white/15 bg-white/10 text-background placeholder:text-background/50"
              />
              <Input
                placeholder="What are you looking for?"
                className="rounded-xl border-white/15 bg-white/10 text-background placeholder:text-background/50"
              />
              <Button className="w-full rounded-full bg-[color:var(--ev)] text-foreground hover:bg-[color:var(--ev)]/90">
                Send Enquiry
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background">
                <Zap className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-bold">Madeena Motors</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Premium electric scooters, trusted service, since 1998.
            </p>
          </div>
          <FooterCol title="Explore" links={["Scooters", "Brands", "Compare", "Finance"]} />
          <FooterCol title="Company" links={["About", "Gallery", "Reviews", "Contact"]} />
          <FooterCol title="Legal" links={["Privacy", "Terms", "Warranty", "Returns"]} />
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Madeena Motors. All rights reserved.</p>
          <p>Satyanarayanapuram, Gudivada</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition-colors hover:text-foreground">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={waLink(
        "Hello Madeena Motors, I'm interested in your electric scooters. Please share available models and prices.",
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[color:var(--whatsapp)] text-white shadow-float transition-transform hover:scale-105"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
