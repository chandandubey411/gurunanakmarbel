import React from "react";
import makranawhite from '../assets/images/makrana-white.png'
import makranaalbeta from '../assets/images/makrana-albeta.png'
import makranadungri from '../assets/images/makrana-dungri.jpg'
import indianstatuario from '../assets/images/indian-statuario.png'
import morwadwonderwhite from '../assets/images/morwad-wonder-white.jpg'
import banswarawhite from '../assets/images/banswara-white.jpg'
import banswarapurple from '../assets/images/banswara-purple.jpg'
import udaipurgreen from '../assets/images/udaipur-green.jpg'
import rainforestbrown from '../assets/images/rainforest-brown.jpg'
import rainforestgreen from '../assets/images/rainforest-green.jpg'
import rainforestgold from '../assets/images/rainforest-gold.jpg'
import katnibeige from '../assets/images/katni-beige.jpg'
import jaisalmeryellow from '../assets/images/jaisalmer-yellow.jpg'
import dynabeige from '../assets/images/dyna-beige.jpg'
import morchana from '../assets/images/morchana.jpg'
import dharmeta from '../assets/images/dharmeta.jpg'
import wavewhite from '../assets/images/wave-white.jpg'
import albetakumari from '../assets/images/albeta-kumari.jpg'
import { MessageCircle } from "lucide-react";

const MARBLES = [
  {
    name: "Makrana White",
    slug: "makrana-white",
    image: makranawhite,
    blurb:
      "A timeless white from Makrana, Rajasthan—dense and low porosity. Favoured for temples and legacy homes, it keeps its sheen for decades when sealed and maintained well.",
  },
  {
    name: "Makrana Albeta",
    slug: "makrana-albeta",
    image: makranaalbeta,
    blurb:
      "Select variety with soft grey strokes on a milk‑white base. Works beautifully for premium flooring and minimalist stairs.",
  },
  {
    name: "Makrana Dungri",
    slug: "makrana-dungri",
    image: makranadungri,
    blurb:
      "Traditional Makrana grade known for its close grain and classic look; ideal for pooja areas, courtyards and heavy‑use living rooms.",
  },
  {
    name: "Indian Statuario (Carrara Look)",
    slug: "indian-statuario",
    image: indianstatuario,
    blurb:
      "White marble inspired by Italian Carrara/Statuario character. Subtle veining gives an international aesthetic at a practical budget.",
  },
  {
    name: "Morwad / Wonder White",
    slug: "morwad-wonder-white",
    image: morwadwonderwhite,
    blurb:
      "Bright white shade from Rajasthan. Popular for large living spaces thanks to its light reflectivity and elegant appearance.",
  },
  {
    name: "Albeta / Kumari",
    slug: "albeta-kumari",
    image: albetakumari,
    blurb:
      "Classic Makrana family shade—balanced patterning for contemporary apartments and villas alike.",
  },
  {
    name: "Banswara White",
    slug: "banswara-white",
    image: banswarawhite,
    blurb:
      "Pearl‑white marble with fine grains from Banswara. Takes a brilliant polish and is easy to combine with darker borders.",
  },
  {
    name: "Banswara Purple",
    slug: "banswara-purple",
    image: banswarapurple,
    blurb:
      "White base kissed with lilac streaks—a designer favourite for feature walls and foyer floors.",
  },
  {
    name: "Udaipur Green (Rajasthan Green)",
    slug: "udaipur-green",
    image: udaipurgreen,
    blurb:
      "Iconic Indian green marble with lively movement. Excellent for counter tops, bathrooms and accent floors.",
  },
  {
    name: "Rainforest Brown (Bidasar Brown)",
    slug: "rainforest-brown",
    image: rainforestbrown,
    blurb:
      "Tree‑root like veining on a warm brown canvas from the Bidasar belt. Makes a striking statement on cladding and tables.",
  },
  {
    name: "Rainforest Green (Bidasar Green)",
    slug: "rainforest-green",
    image: rainforestgreen,
    blurb:
      "Dramatic green with bronze veins—great for bars, islands and artistic wall pieces.",
  },
  {
    name: "Rainforest Gold",
    slug: "rainforest-gold",
    image: rainforestgold,
    blurb:
      "Golden variant of the Rainforest family. Warm, luxurious and bold—pairs well with dark woods.",
  },
  {
    name: "Katni Beige",
    slug: "katni-beige",
    image: katnibeige,
    blurb:
      "Soft beige marble from Madhya Pradesh with subtle movement; popular for hotel lobbies and bedrooms.",
  },
  {
    name: "Jaisalmer Yellow",
    slug: "jaisalmer-yellow",
    image: jaisalmeryellow,
    blurb:
      "Sunny yellow stone with a warm, heritage vibe. Perfect for courtyards and traditional interiors.",
  },
  {
    name: "Dyna (Diano) Beige",
    slug: "dyna-beige",
    image: dynabeige,
    blurb:
      "Beige marble with linear veins. Frequently used for large commercial floors owing to its calm pattern.",
  },
  {
    name: "Morcha / Morchana",
    slug: "morchana",
    image: morchana,
    blurb:
      "Distinct grey‑green bands form eye‑catching waves. Use for treads, feature risers or artistic inlays.",
  },
  {
    name: "Dharmeta",
    slug: "dharmeta",
    image: dharmeta,
    blurb:
      "A creamy white with sporadic grey lines. An easy match for minimal, bright interiors.",
  },
  {
    name: "Jhanjhar / Wave White",
    slug: "wave-white",
    image: wavewhite,
    blurb:
      "Linear wave pattern in silver and grey tones; gives movement to long passages and galleries.",
  }
];

function Section({ item, index }) {
  const isEven = index % 2 === 0;
  return (
    <section id={item.slug} className="py-10 border-b border-gray-200">
      <div className={`max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-6 items-center ${isEven ? "" : "md:flex-row-reverse"}`}>
        <div className={`rounded overflow-hidden shadow-sm ring-1 ring-black/5 ${isEven ? "order-1" : "order-2"}`}>
          <img src={item.image} alt={item.name} className="w-full h-64 md:h-72 object-cover" />
        </div>
        <div className={`${isEven ? "order-2" : "order-1"}`}>
          <h3 className="text-xl md:text-2xl font-extrabold text-[#142a63]">{item.name}</h3>
          <p className="mt-3 text-gray-700 leading-relaxed">{item.blurb}</p>
          <ul className="mt-4 text-sm text-gray-600 space-y-1 list-disc pl-5">
            <li>Recommended use: floors, walls, staircases, vanities, counters.</li>
            <li>Finish options: polished, honed, leathered (on request).</li>
            <li>Standard thickness: 17–20 mm slabs; tiles custom on order.</li>
          </ul>
          <div className="mt-4">
            <a href="#enquire" className="inline-block px-4 py-2 rounded bg-[#142a63] text-white text-sm font-semibold hover:opacity-90">Enquire Now</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function IndianMarblePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero */}
      <div className="relative h-72 md:h-72 overflow-hidden">
        <img src={rainforestgold} alt="Indian marble header" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pt-[150px]">
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">Indian Marble Collection</h1>
          <p className="mt-2 max-w-3xl text-sm md:text-base opacity-90">A comprehensive range of authentic Indian marbles curated for durability, design flexibility and value.</p>
        </div>
      </div>

      {/* Intro */}
      <section className="py-10 border-b">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xl font-bold">Choosing Indian Marble</h2>
            <p>
              India hosts some of the world’s most celebrated marble belts—from Makrana’s legendary whites to the expressive Bidasar rainforests. At Guru Nanak Marble & Granites, we source directly from established quarries and processors so you receive steady quality, flat calibration and a finish that lasts. Below is an extensive list to help you shortlist shades for your project.
            </p>
          </div>
          <aside className="md:col-span-1 bg-gray-50 border rounded p-4 text-sm">
            <div className="font-semibold mb-2">Quick Jump</div>
            <ul className="space-y-2">
              {MARBLES.map((m) => (
                <li key={m.slug}>
                  <a href={`#${m.slug}`} className="text-[#142a63] hover:underline">{m.name}</a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Long list of marble sections */}
      {MARBLES.map((m, i) => (
        <Section key={m.slug} item={m} index={i} />
      ))}

      {/* Closing CTA */}
      <section id="enquire" className="py-12 bg-gray-50 border-t">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-extrabold">Need samples or a quick estimate?</h3>
            <p className="mt-2 text-gray-700">Share your drawings or room sizes and we’ll revert with quantities, options and transparent pricing.</p>
          </div>
          <div className="flex md:justify-end">
            <a href="tel:+9190810966540" className="px-6 py-3 rounded bg-[#142a63] text-white font-semibold hover:opacity-90">Call +91 9810966540</a>
          </div>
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
      </section>
    </main>
  );
}
