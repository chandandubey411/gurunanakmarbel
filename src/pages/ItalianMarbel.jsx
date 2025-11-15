import React from "react";
import dyna from '../assets/images/dyna.png';
import onyxMarvelous from '../assets/images/onyx-mirkano.png';
import goldenPortoro from '../assets/images/golden-portoro.png';
import armaniBrown from '../assets/images/armani-brown.png';
import redRasoda from '../assets/images/red-rasoda.png';
import lightEmperador from '../assets/images/light-emperador.png';
import botticino from '../assets/images/botticino.png';
import perlatoSicilia from '../assets/images/perlato-sicilia.png';
import { MessageCircle } from "lucide-react";


// ItalianMarblePage.jsx
// React + Tailwind page for Guru Nanak Marble & Granites
// Replace image paths with your own asset paths

const ITALIAN_MARBLES = [
  {
    id: "dyna",
    name: "Dyna",
    img: dyna,
    desc: "Dyna Italian Marble is one of the most popular choices for luxury interiors. It features a soft beige tone with flowing veins, giving it a premium aesthetic suitable for flooring and wall cladding.",
  },
  {
    id: "onyx-marvelous",
    name: "Onyx Mirkano",
    img: onyxMarvelous,
    desc: "Onyx Mirkano is known for its translucent beauty and stunning natural patterns. Ideal for backlit panels, statement walls, and premium decor.",
  },
  {
    id: "golden-portoro",
    name: "Golden Portoro",
    img: goldenPortoro,
    desc: "Golden Portoro is a luxury black marble known for its bold golden veins. Best used in high-end interiors where an opulent look is desired.",
  },
  {
    id: "armani-brown",
    name: "Armani Brown",
    img: armaniBrown,
    desc: "Armani Brown Italian Marble offers rich chocolate tones with soft linear veins, perfect for sophisticated flooring and wall interiors.",
  },
  {
    id: "red-rasoda",
    name: "Red Rasoda",
    img: redRasoda,
    desc: "Red Rasoda features striking red and beige wave-like patterns. A standout marble ideal for feature walls and decorative designs.",
  },
  {
    id: "light-emperador",
    name: "Light Emperador",
    img: lightEmperador,
    desc: "Light Emperador Marble is a creamy beige stone with fine veining. It adds warmth and elegance to any environment.",
  },
  {
    id: "botticino",
    name: "Botticino",
    img: botticino,
    desc: "Botticino Marble is loved for its warm beige tone and timeless appeal. Highly used in luxury residences and hotels.",
  },
  {
    id: "perlato-sicilia",
    name: "Perlato Sicilia",
    img: perlatoSicilia,
    desc: "Perlato Sicilia features soft cream tones with fossil-like patterns, offering a refined look for large areas.",
  }
];

export default function ItalianMarblePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-md flex items-center justify-center text-white font-bold">GN</div>
              <div>
                <h1 className="text-lg font-semibold">Guru Nanak Marble & Granites</h1>
                <p className="text-xs text-gray-500">Premium natural stone specialists</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="hover:text-gray-900">Home</a>
              <a className="hover:text-gray-900">Products</a>
              <a className="hover:text-gray-900">Italian Marble</a>
              <a className="hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={goldenPortoro}
          alt="Italian marble slabs"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">Italian Marble</h2>
          <p className="mt-2 max-w-2xl text-sm md:text-base opacity-90">Luxury, elegance and world‑class craftsmanship in every slab.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="prose max-w-none text-gray-700">
          <h3 className="text-xl font-semibold mb-3">Italian Marble</h3>
          <p>
            Italian Marble is globally known for its beauty, purity and timeless appeal. Imported
            directly from Italy, these marbles come in a variety of textures, colors and vein
            patterns. They are widely used in luxury homes, hotels, commercial spaces and premium
            interior projects. At Guru Nanak Marble & Granites, we offer a wide range of authentic
            Italian marbles with expert guidance, installation support and customized finishing.
          </p>
        </div>
      </section>

      {/* Marble Blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {ITALIAN_MARBLES.map((item, idx) => (
          <div
            key={item.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white shadow-sm rounded-xl p-6 md:p-8"
          >
            <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:order-last" : ""}`}>
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-60 md:h-72 object-cover rounded-lg border border-gray-200"
              />
            </div>
            <div className="md:col-span-6 flex flex-col justify-center">
              <h4 className="text-xl font-semibold">{item.name}</h4>
              <p className="mt-2 text-gray-600">{item.desc}</p>
              <ul className="mt-4 list-disc pl-5 text-sm text-gray-600 space-y-1">
                <li>Imported premium-grade blocks</li>
                <li>Available in slabs & custom cut sizes</li>
                <li>Finishes: Polished, Honed, Leather, Sand-blasted</li>
              </ul>
              <button className="mt-6 w-fit px-5 py-2 bg-indigo-600 text-white text-sm rounded-md shadow hover:bg-indigo-700">More Details</button>
            </div>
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
          </div>
        ))}
      </section>

    </main>
  );
}
