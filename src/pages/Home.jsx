import React, { useEffect, useRef, useState } from "react";
import {
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Star,
  MessageCircle,
  Contact,
} from "lucide-react";

import hero1 from "../assets/images/hero-1.jpg";
import hero2 from "../assets/images/hero-2.jpg";
import hero3 from "../assets/images/hero-3.jpg";
import catKalinga from "../assets/images/cat-kalinga.jpg";
import catIndian from "../assets/images/cat-indian.jpg";
import catItalian from "../assets/images/cat-italian.jpg";
import catOnyx from "../assets/images/cat-onyx.jpg";
import catMotto from "../assets/images/cat-motto.jpg";
import catGranite from "../assets/images/cat-granite.jpg";

// ---------------- SLIDES & CATEGORIES ----------------
const slides = [
  {
    image: hero1,
    alt: "Lux bath with marble",
    title: "Welcome to Guru Nanak Marbles",
    subtitle: "Designers & craftsmen of beautiful bespoke flooring",
  },
  {
    image: hero2,
    alt: "Marble living room",
    title: "Premium Marble & Granite",
    subtitle: "Imported granite, Italian marble, and engineered quartz",
  },
  {
    image: hero3,
    alt: "Kitchen top quartz",
    title: "Elegant Surfaces for Every Space",
    subtitle: "From kitchens to facades – durable, stunning, timeless",
  },
];

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Indian Marble",
    href: "/indian-marble",
    children: [
      { label: "Indian", href: "/indian" },
      { label: "Granite", href: "/granite" },
    ],
  },
  { label: "Italian Marble", href: "/italian-marble" },
  {
    label: "Quartz",
    href: "/quartz",
    children: [
      { label: "KalingaStone", href: "/kalingastone" },
      { label: "Motto", href: "/motto" },
    ],
  },
  { label: "Onyx", href: "/onyx" },
  { label: "Contact", href: "/contact" },
];

const categories = [
  {
    title: "Kalinga Stone",
    image: catKalinga,
    href: navItems
      .find((i) => i.label === "Quartz")
      ?.children?.find((c) => c.label === "KalingaStone")?.href,
  },
  {
    title: "Indian Marble",
    image: catIndian,
    href: navItems
      .find((i) => i.label === "Indian Marble")
      ?.children?.find((c) => c.label === "Indian")?.href,
  },
  {
    title: "Italian Marble",
    image: catItalian,
    href: navItems.find((i) => i.label === "Italian Marble")?.href,
  },
  {
    title: "Onyx",
    image: catOnyx,
    href: navItems.find((i) => i.label === "Onyx")?.href,
  },
  {
    title: "Motto Quartz",
    image: catMotto,
    href: navItems
      .find((i) => i.label === "Quartz")
      ?.children?.find((c) => c.label === "Motto")?.href,
  },
  {
    title: "Granite",
    image: catGranite,
    href: navItems
      .find((i) => i.label === "Indian Marble")
      ?.children?.find((c) => c.label === "Granite")?.href,
  },
];

// ---------------- HERO SLIDER ----------------
function HeroSlider({ slides, interval = 5000 }) {
  const [idx, setIdx] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    timer.current = setInterval(
      () => setIdx((i) => (i + 1) % slides.length),
      interval
    );
    return () => clearInterval(timer.current);
  }, [interval, slides.length]);

  const go = (n) => setIdx((idx + n + slides.length) % slides.length);

  return (
    <div className="relative aspect-[16/7] w-full overflow-hidden pt-[500px] md:pt-0 mt-[100px] md:mt-[150px]">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={s.image}
            alt={s.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide uppercase drop-shadow">
              {s.title}
            </h1>
            <p className="mt-4 max-w-4xl text-sm md:text-base opacity-90">
              {s.subtitle}
            </p>
            <div className="mt-8 flex items-center gap-4 flex-wrap justify-center">
              <a
                href="/contact"
                className="px-6 py-3 rounded bg-[#142a63] text-white font-semibold uppercase tracking-wide shadow hover:opacity-90"
              >
                Get a Quote
              </a>
              <a
                href="/about"
                className="px-6 py-3 rounded border border-white/80 text-white font-semibold uppercase tracking-wide hover:bg-white/10"
              >
                Get to Know Us
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        aria-label="Previous"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/70 hover:bg-white shadow hidden sm:inline-flex"
      >
        <ChevronLeft />
      </button>
      <button
        aria-label="Next"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/70 hover:bg-white shadow hidden sm:inline-flex"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 w-2 rounded-full ${
              i === idx ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ---------------- CATEGORY CARD ----------------
function CategoryCard({ title, image, href = "#" }) {
  return (
    <div className="group overflow-hidden rounded shadow-sm ring-1 ring-black/5">
      <div className="relative aspect-[16/9]">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45 transition-opacity group-hover:bg-black/30" />
        <div className="absolute top-0 left-0 right-0 px-6 py-4">
          <h3 className="text-white text-xl md:text-2xl font-extrabold uppercase tracking-wide drop-shadow">
            {title}
          </h3>
          <div className="mt-3 h-px w-full bg-white/70" />
        </div>
      </div>
      <div className="p-4 flex justify-center bg-white">
        <a
          href={href}
          className="px-5 py-2 rounded bg-[#142a63] text-white text-sm font-semibold uppercase tracking-wide hover:opacity-90"
        >
          View Collection
        </a>
      </div>
    </div>
  );
}

// ---------------- WHY SECTION ----------------
function WhySection() {
  return (
    <section className="py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold">
          Why choose Guru Nanak Marble & Granites?
        </h2>
        <div className="mt-6 space-y-5 text-gray-600 leading-relaxed">
          <p>
            Operating since 1996, we stock a wide range of Granite, Marble,
            Stones, Vitrified and Ceramic Tiles. We stand out as an established,
            one-stop destination for interior and exterior marble needs.
          </p>
          <p>
            We are an authorized dealer of{" "}
            <span className="font-semibold">KalingaStone</span> and{" "}
            <span className="font-semibold">Motto Quartz</span> in
            Ghaziabad/Noida.
          </p>
          <p>
            KalingaStone comes in over sixty colors and textures—ideal for
            floors, facades, walls, bathrooms, countertops, staircases, and door
            frames.{" "}
            <a href="#contact" className="text-[#142a63] font-semibold">
              Contact us
            </a>{" "}
            for designs tailored to your space.
          </p>
        </div>
      </div>
    </section>
  );
}

// ---------------- REVIEWS STRIP ----------------
function ReviewsStrip() {
  const items = [
    {
      name: "Dikshant Mahant",
      date: "2021-11-17",
      text: "The finished product exceeded our expectations by far – it looks better than what I imagined. All thanks to Guru Nanak Marble!",
    },
    {
      name: "Rupali Mishra",
      date: "2021-11-17",
      text: "They helped through every step from beginning to end. Everything went smoothly.",
    },
    {
      name: "Kundan Mahatre",
      date: "2021-11-16",
      text: "Great prices and excellent customer service. Highly satisfied!",
    },
  ];

  return (
    <section className="bg-emerald-800 py-10 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-6 items-center">
          <div className="flex flex-col items-center md:items-start">
            <div className="text-4xl font-bold">Google</div>
            <div className="mt-2 flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-current" />
              ))}
            </div>
            <div className="mt-3 text-sm opacity-90">
              EXCELLENT • Based on 249 reviews
            </div>
          </div>
          {items.map((r, i) => (
            <div
              key={i}
              className="bg-white/95 text-gray-900 rounded p-5 shadow"
            >
              <div className="font-semibold">{r.name}</div>
              <div className="text-xs text-gray-500">{r.date}</div>
              <div className="mt-3 text-sm leading-relaxed">{r.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- MAIN PAGE ----------------
export default function GuruNanakHome() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-black">
        <HeroSlider slides={slides} />
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((c) => (
              <CategoryCard key={c.title} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Section */}
      <WhySection />

      {/* Contact Band */}
      <section id="contact" className="bg-[#142a63] text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 grid gap-6 md:grid-cols-3 items-center">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1" />
            <p>
              A, 34/2, Saur Urja Marg, Sahibabad Industrial Area Site 4,
              Sahibabad, Ghaziabad, Uttar Pradesh 201001
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Phone />{" "}
            <a href="tel:+9190810966540" className="font-semibold">
              +91 98109 66540
            </a>
          </div>
          <div className="flex items-center md:justify-end">
            <a
              href="/contact"
              className="px-5 py-3 bg-white text-[#142a63] font-semibold rounded shadow hover:opacity-90"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsStrip />

      {/* WhatsApp Floating */}
      <a
        href="https://wa.me/919810966540"
        className="fixed bottom-5 right-5 h-14 w-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:opacity-90"
        aria-label="WhatsApp"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      <Contact />
    </main>
  );
}
