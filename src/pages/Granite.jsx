import React from "react";
import blackgalaxy from "../assets/images/black-galaxy.png"
import imperialbrown from "../assets/images/imperial-brown.png"
import bluepearl from "../assets/images/blue-pearl.png"
import crystalblack from "../assets/images/black-crystal.png"
import crystalbrown from "../assets/images/crystal-brown.png"
import rubyred from "../assets/images/ruby-red.png"
import { MessageCircle } from "lucide-react";
const GRANITES = [
  {
    id: "black-galaxy",
    name: "Black Galaxy",
    short: "Deep black granite with reflective golden flecks — premium for countertops & facades.",
    image: blackgalaxy,
  },
  {
    id: "imperial-brown",
    name: "Imperial Brown",
    short: "Warm brown base with subtle patterning — ideal for large slabs and flooring.",
    image: imperialbrown,
  },
  {
    id: "blue-pearl",
    name: "Blue Pearl",
    short: "Cool blue-gray tone with pearlescent highlights for an elegant look.",
    image: bluepearl,
  },
  {
    id: "crystal-black",
    name: "Crystal Black",
    short: "Polished granite with a semi-reflective surface — shows depth and clarity.",
    image: crystalblack,
  },
  {
    id: "crystal-brown",
    name: "Crystal Brown",
    short: "Granite with warm brown crystals and a natural satin polish finish.",
    image: crystalbrown,
  },
  {
    id: "ruby-red",
    name: "Ruby Red",
    short: "Bold red tones for statement counters and accent features.",
    image: rubyred,
  },
];

export default function GranitePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* NAV (simplified) */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-md flex items-center justify-center text-white font-bold">GN</div>
              <div>
                <h1 className="text-lg font-semibold">Guru Nanak Marble &amp; Granites</h1>
                <p className="text-xs text-gray-500">Quality stone since day one</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="hover:text-gray-900">Home</a>
              <a className="hover:text-gray-900">Products</a>
              <a className="hover:text-gray-900">Granite</a>
              <a className="hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={rubyred}
          alt="Granite slabs hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-wide">Granite</h2>
          <p className="mt-2 max-w-3xl text-sm md:text-base opacity-90">
            Browse our curated selection of granite slabs — finishes, sizes and full technical
            support available for every project.
          </p>
        </div>
      </section>

      {/* Intro / Lead */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="prose max-w-none lg:prose-lg text-gray-700">
          <h3 className="text-xl font-semibold mb-2">Granite</h3>
          <p>
            Granite is a durable, low-maintenance natural stone that is ideal for countertops,
            flooring and external cladding. At Guru Nanak Marble &amp; Granites we source a wide
            range of granites from trusted quarries and finish each slab to the highest standards.
            We provide polished, honed, flamed and bush-hammer finishes depending on the
            application.
          </p>
        </div>
      </section>

      {/* Granite list - alternating layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-12">
        {GRANITES.map((g, idx) => (
          <article
            key={g.id}
            className={`grid gap-6 items-center grid-cols-1 md:grid-cols-12 bg-white rounded-xl shadow-sm p-6 md:p-8`}
          >
            <div className={`md:col-span-6 ${idx % 2 === 1 ? "md:col-start-7 md:order-last" : ""}`}>
              <img
                src={g.image}
                alt={g.name}
                className="w-full h-56 md:h-72 object-cover rounded-lg border border-gray-100"
              />
            </div>

            <div className="md:col-span-6 md:flex md:flex-col md:justify-center">
              <h4 className="text-lg font-semibold">{g.name}</h4>
              <p className="mt-2 text-gray-600">{g.short}</p>

              <ul className="mt-4 text-sm text-gray-600 space-y-1 list-disc pl-5">
                <li>Available in large format slabs and custom cut sizes</li>
                <li>Finishes: Polished | Honed | Flamed | Sawn</li>
                <li>Thicknesses: 18mm, 20mm, 30mm (custom available)</li>
              </ul>

              <div className="mt-6 flex gap-3">
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium shadow-sm hover:bg-indigo-700">
                  View Details
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-200 text-sm text-gray-700 hover:bg-gray-50">
                  Request Quote
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Call to action */}
      <section className="mt-12 bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Need slabs for a project?</h3>
            <p className="mt-2 text-sm opacity-90">
              Tell us your requirements — we will recommend the right granite, finishes and
              provide a competitive quote with lead-time.
            </p>
          </div>
          <div>
            <a
              href="#contact"
              className="inline-block px-6 py-3 bg-white text-indigo-700 font-semibold rounded-md shadow-sm hover:opacity-95"
            >
              Contact Us
            </a>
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
