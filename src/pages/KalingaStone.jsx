import React from "react";
import blackcanvas from '../assets/images/black-canvas.png';
import calacattaoro from '../assets/images/calacatta-oro.png';
import concrete from '../assets/images/concrete.png';
import ubi from '../assets/images/ubi.png';
import buxomclouds from '../assets/images/buxom-clouds.png';
import newextrawhite from '../assets/images/new-extra-white.png';
import calacattabianco from '../assets/images/calacatta-bianco.png';
import { MessageCircle } from "lucide-react";

// KalingaStonePage.jsx
// React + Tailwind single-file page component for Guru Nanak Marble & Granites
// Drop into CRA / Next / Vite project. Replace image paths with your real assets.

const PRODUCTS = [
  {
    id: "black-canvas",
    name: "Black Canvas",
    img: blackcanvas,
    desc: "Deep black engineered stone with subtle texture — excellent for contemporary kitchens and feature walls.",
  },
  {
    id: "calacatta-oro",
    name: "Calacatta Oro",
    img: calacattaoro,
    desc: "Luxurious white surface with bold golden veins — perfect for premium countertops and statement islands.",
  },
  {
    id: "concrete",
    name: "Concrete",
    img: concrete,
    desc: "Industrial matte finish with natural grey tones for modern minimalist interiors.",
  },
  {
    id: "ubi",
    name: "Ubi",
    img: ubi,
    desc: "Soft neutral surface with warm undertones — versatile for bathrooms and commercial installations.",
  },
  {
    id: "buxom-clouds",
    name: "Buxom Clouds",
    img: buxomclouds,
    desc: "Creamy background with delicate cloud-like veins — adds warmth and texture to large areas.",
  },
  {
    id: "new-extra-white",
    name: "New Extra White",
    img: newextrawhite,
    desc: "Pure white slab that creates bright, clean spaces and pairs well with any cabinetry colour.",
  },
  {
    id: "calacatta-bianco",
    name: "Calacatta Bianco",
    img: calacattabianco,
    desc: "Classic Calacatta look with soft grey veins for timeless elegance.",
  }
];

export default function KalingaStonePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-md flex items-center justify-center text-white font-bold">GN</div>
              <div>
                <h1 className="text-lg font-semibold">Guru Nanak Marble &amp; Granites</h1>
                <p className="text-xs text-gray-500">KalingaStone — engineered surfaces & premium slabs</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="hover:text-gray-900">Home</a>
              <a className="hover:text-gray-900">Products</a>
              <a className="hover:text-gray-900">KalingaStone</a>
              <a className="hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-64 md:h-72 overflow-hidden">
        <img
          src={calacattabianco}
          alt="KalingaStone hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pt-20">
          <h1 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide">KalingaStone</h1>
          <p className="mt-2 max-w-3xl text-sm md:text-base opacity-95">Engineered surfaces and premium marble-look slabs for modern interiors.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="prose max-w-none text-gray-700">
          <h2 className="text-xl font-semibold">KalingaStone</h2>
          <p>
            KalingaStone represents our curated range of engineered and natural stone slabs that
            combine aesthetic excellence with practical performance. Ideal for kitchen counters,
            vanities, flooring and vertical cladding, these surfaces come in multiple finishes and
            are available in large-format slabs for seamless installations.
          </p>
        </div>
      </section>

      {/* Product grid - alternating panels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        {PRODUCTS.map((p, idx) => (
          <article key={p.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white rounded-xl shadow-sm overflow-hidden">
            <div className={`md:col-span-6 ${idx % 2 === 1 ? 'md:order-last' : ''}`}>
              <img src={p.img} alt={p.name} className="w-full h-56 md:h-72 object-cover" />
            </div>
            <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-center">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-3 text-gray-600">{p.desc}</p>
              <ul className="mt-4 text-sm text-gray-600 list-disc pl-5 space-y-1">
                <li>Available in slabs and custom-cut sizes</li>
                <li>Finishes: Polished, Honed, Leather, Matt</li>
                <li>Thickness: 12mm, 20mm, 30mm (subject to stock)</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700">View Details</button>
                <button className="px-4 py-2 border border-gray-200 rounded-md text-sm text-gray-700 hover:bg-gray-50">Request Quote</button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* CTA */}
      <section className="mt-12 bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Project enquiry?</h3>
            <p className="mt-2 text-sm opacity-90">Get expert recommendations on the right KalingaStone surface for your project — finishes, edge details and installation guidance included.</p>
          </div>
          <div>
            <a href="/contact" className="inline-block px-6 py-3 bg-white text-indigo-700 font-semibold rounded-md shadow-sm">Contact Us</a>
          </div>
        </div>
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
  );
}
