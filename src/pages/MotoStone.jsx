import React from "react";
import snpwhite from '../assets/images/snp-white.png';
import snpgrey from '../assets/images/snp-grey.png';
import snpblack from '../assets/images/snp-black.png';
import snpbrown from '../assets/images/snp-brown.png';
import galaxyivory from '../assets/images/galaxy-ivory.png';
import galaxywhite from '../assets/images/galaxy-white.png';
import { MessageCircle } from "lucide-react";


const MOTTO_PRODUCTS = [
  { id: 'snp-white', name: 'SNP White', img: snpwhite, desc: 'Clean, durable white engineered surface for countertops and vanities.' },
  { id: 'snp-grey', name: 'SNP Grey', img: snpgrey, desc: 'Neutral grey surface with subtle texture — great for modern kitchens.' },
  { id: 'snp-black', name: 'SNP Black', img: snpblack, desc: 'Deep black finish with a polished surface for striking contrast.' },
  { id: 'snp-brown', name: 'SNP Brown', img: snpbrown, desc: 'Warm brown tones with consistent patterning for elegant spaces.' },
  { id: 'galaxy-ivory', name: 'Galaxy Ivory', img: galaxyivory, desc: 'Ivory surface with fine speckling that reads like natural stone.' },
  { id: 'galaxy-white', name: 'Galaxy White', img: galaxywhite, desc: 'Bright white slab with gentle texture — versatile and clean.' },
];

export default function MottoPage() {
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
                <p className="text-xs text-gray-500">Motto — sintered stone & engineered surfaces</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="hover:text-gray-900">Home</a>
              <a className="hover:text-gray-900">Products</a>
              <a className="hover:text-gray-900">Motto</a>
              <a className="hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-64 md:h-72 overflow-hidden">
        <img src={galaxywhite} alt="Motto sintered stone" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pt-20">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide">Motto Sintered Stone</h2>
          <p className="mt-2 max-w-3xl text-sm md:text-base opacity-95">Durable, hygienic and beautifully consistent surfaces for kitchens, bathrooms and commercial spaces.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="prose max-w-none text-gray-700">
          <h3 className="text-xl font-semibold mb-3">Motto Sintered Stone</h3>
          <p>
            Motto sintered stone blends the performance of engineered surfaces with the natural
            look of stone. It offers excellent scratch, stain and heat resistance, making it a
            preferred choice for modern kitchens, vanities and high-traffic commercial areas.
            Available in a variety of colours and finishes, Motto products are easy to maintain
            and provide long-term durability.
          </p>
        </div>
      </section>

      {/* Product list - alternating layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        {MOTTO_PRODUCTS.map((p, idx) => (
          <article key={p.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white rounded-xl shadow-sm overflow-hidden">
            <div className={`md:col-span-6 ${idx % 2 === 1 ? 'md:order-last' : ''}`}>
              <img src={p.img} alt={p.name} className="w-full h-56 md:h-72 object-cover" />
            </div>
            <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-center">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-3 text-gray-600">{p.desc}</p>
              <ul className="mt-4 text-sm text-gray-600 list-disc pl-5 space-y-1">
                <li>Available in slabs and custom worktops</li>
                <li>Finishes: Polished, Matt, Leather</li>
                <li>Thicknesses: 6mm, 12mm, 20mm (project dependent)</li>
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
            <h3 className="text-xl font-bold">Specify Motto for your next project</h3>
            <p className="mt-2 text-sm opacity-90">We support architects and builders with tech specs, sample cuts and site measurements.</p>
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
