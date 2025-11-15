import React from "react";

// OnyxPage.jsx — Guru Nanak Marble & Granites
// Import images as requested
// Example:
// import galaxywhite from '../assets/images/galaxy-white.png';
// Add all other images similarly.

// ***** IMPORT YOUR IMAGES HERE *****
// Example imports (replace with actual file names):
import mangoOnyx from "../assets/images/mango-onyx.png";
import multiOnyx from "../assets/images/multi-onyx.png";
import pinkBlueOnyx from "../assets/images/pink-blue-onyx.png";
import goldOnyx from "../assets/images/gold-onyx.png";
import vanillaOnyx from "../assets/images/vanilla-onyx.png";
import rustyRedOnyx from "../assets/images/rusty-red-onyx.png";
import { MessageCircle } from "lucide-react";


// ***** PRODUCT LIST *****
const ONYX_PRODUCTS = [
  {
    id: "mango-onyx",
    name: "Mango Onyx",
    img: mangoOnyx,
    desc: "Warm golden-yellow tones with cloudy patterns — ideal for feature walls and luxury interiors.",
  },
  {
    id: "multi-onyx",
    name: "Multi Onyx",
    img: multiOnyx,
    desc: "Vibrant bands of orange, rust, cream and honey tones create a truly unique dramatic stone.",
  },
  {
    id: "pink-blue-onyx",
    name: "Pink Blue Onyx",
    img: pinkBlueOnyx,
    desc: "Striking mix of blue crystals and pinkish undertones — a premium decorative onyx slab.",
  },
  {
    id: "gold-onyx",
    name: "Gold Onyx",
    img: goldOnyx,
    desc: "Elegant golden surface with soft veining — perfect for lighting-enhanced applications.",
  },
  {
    id: "vanilla-onyx",
    name: "Vanilla Onyx",
    img: vanillaOnyx,
    desc: "Creamy white stone with subtle waves — gives a calm, luxurious appearance.",
  },
  {
    id: "rusty-red-onyx",
    name: "Rusty Red Onyx",
    img: rustyRedOnyx,
    desc: "Deep red, rust and brown natural banding — great for bold design statements.",
  }
];

export default function OnyxPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* HEADER */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center rounded-md font-bold">GN</div>
              <div>
                <h1 className="text-lg font-semibold">Guru Nanak Marble &amp; Granites</h1>
                <p className="text-xs text-gray-500">Premium natural onyx slabs</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="hover:text-gray-900">Home</a>
              <a className="hover:text-gray-900">Products</a>
              <a className="hover:text-gray-900">Onyx</a>
              <a className="hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-64 md:h-72 overflow-hidden">
        <img src={rustyRedOnyx} alt="Onyx collection" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pt-20">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide">Onyx</h2>
          <p className="mt-2 max-w-3xl text-sm md:text-base opacity-95">Exclusive imported onyx slabs with unmatched beauty & translucency.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="prose text-gray-700 max-w-none">
          <h3 className="text-xl font-semibold mb-2">Onyx</h3>
          <p>
            Onyx is one of the most luxurious and visually striking natural stones. Known for its
            dramatic colours, rare banding, crystal-like patterns and translucency, onyx is widely
            used in premium interiors, feature walls, backlit installations and designer spaces.
            Guru Nanak Marble & Granites brings a curated selection of world-class onyx slabs sourced
            from the finest quarries across the globe.
          </p>
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {ONYX_PRODUCTS.map((item, idx) => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white rounded-xl shadow-sm p-6 md:p-8 items-center">
            {/* IMAGE */}
            <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:order-last" : ""}`}>
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-60 md:h-72 object-cover rounded-lg border border-gray-200"
              />
            </div>

            {/* CONTENT */}
            <div className="md:col-span-6 flex flex-col justify-center">
              <h4 className="text-xl font-semibold">{item.name}</h4>
              <p className="mt-2 text-gray-600">{item.desc}</p>

              <ul className="mt-4 list-disc text-sm text-gray-600 pl-5 space-y-1">
                <li>Imported premium-grade slabs</li>
                <li>Translucent — suitable for backlit applications</li>
                <li>Finishes: Polished, Honed</li>
              </ul>

              <div className="mt-6 flex gap-3">
                <button className="px-5 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700">More Details</button>
                <button className="px-5 py-2 border border-gray-200 rounded-md text-sm text-gray-700 hover:bg-gray-50">Request Quote</button>
              </div>
            </div>
          </div>
          
        ))}
      </section>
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
    </main>
  )
}    
