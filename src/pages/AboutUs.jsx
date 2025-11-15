import React from "react";
import {
  CheckCircle,
  Phone,
  MapPin,
  Mail,
  Download,
  ChevronRight,
  Building2,
  BadgeCheck,
  Truck,
  Users,
  Shield,
  MessageCircle,
} from "lucide-react";
import abouthero from "../assets/images/about-hero.jpg";
import aboutshowroom from "../assets/images/about-showroom.jpg";
import aboutyard from "../assets/images/about-yard.png";
// About page for Guru Nanak Marble & Granites
// Color scheme: navy #142a63, white backgrounds, subtle gray dividers
// Replace /images/... with your real images (public/images or imported assets)

export default function AboutGuruNanak() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Indian Marble", href: "/indian-marble" },
    { label: "Italian Marble", href: "/italian-marble" },
    { label: "Granite", href: "/granite" },
    { label: "Quartz", href: "/quartz" },
    { label: "Onyx", href: "/onyx" },
    { label: "Contact", href: "/contact" },
  ];

  const pillars = [
    {
      icon: <BadgeCheck className="h-6 w-6" />,
      title: "Assured Quality",
      text: "We hand-curate every block and slab, ensuring consistent grading, polish and dimensional accuracy.",
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Timely Delivery",
      text: "In‑house logistics and trusted carriers keep your projects on schedule across NCR and beyond.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Design Support",
      text: "From sampling to take‑offs, our team helps homeowners, architects and contractors pick the right stone.",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Honest Pricing",
      text: "Transparent quotes with no hidden charges. We price for long‑term relationships, not one‑time sales.",
    },
  ];

  const stats = [
    { value: "1996", label: "Serving Since" },
    { value: "60+", label: "Quartz & Marble Shades" },
    { value: "10k+", label: "Happy Installations" },
    { value: "22+", label: "Google Reviews ★5" },
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Top bar (thin) */}
      <div className="bg-[#142a63] text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-9 flex items-center justify-end gap-6">
          <a
            href="tel:+9198109 66540"
            className="flex items-center gap-2 hover:opacity-90"
          >
            <Phone className="h-4 w-4" /> +91 98109 66540
          </a>
          <a
            href="mailto:rajantakkar83@gmail.com"
            className="hidden sm:flex items-center gap-2 hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> rajantakkar83@gmail.com
          </a>
        </div>
      </div>

      {/* Hero / Breadcrumb */}
      <section className="relative">
        <div className="relative h-56 md:h-64 overflow-hidden">
          <img
            src={abouthero}
            alt="Showroom interior"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 pt-[100px]">
            <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              About Us
            </h1>
            <p className="mt-2 max-w-3xl text-sm md:text-base opacity-90">
              Crafting elegant, long‑lasting surfaces for homes and businesses
              across NCR.
            </p>
          </div>
        </div>
        <div className="border-t">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 text-xs md:text-sm flex items-center gap-2 text-gray-600">
            <a href="/" className="hover:text-[#142a63]">
              Home
            </a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-500">About</span>
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main content */}
          <article className="lg:col-span-8 space-y-8">
            {/* Intro block */}
            <div className="prose prose-gray max-w-none">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Who We Are
              </h2>
              <p>
                Guru Nanak Marble & Granites is a family‑run stone house based
                in Sahibabad Industrial Area, serving Ghaziabad, Noida and
                Delhi‑NCR. Since 1996 we have specialised in premium{" "}
                <strong>Indian & Italian marble</strong>, high‑performance{" "}
                <strong>granites</strong> and engineered <strong>quartz</strong>{" "}
                like KalingaStone and Motto. What sets us apart is a practical
                approach: dependable stock, accurate cutting, careful handling
                and guidance that makes selecting stone simple.
              </p>
            </div>

            {/* Image + text split */}
            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div className="rounded overflow-hidden shadow-sm ring-1 ring-black/5">
                <img
                  src={aboutshowroom}
                  alt="Showroom display"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold">What We Do</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex gap-2">
                    <CheckCircle className="text-[#142a63] mt-0.5" />{" "}
                    Residential & commercial slab supply
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="text-[#142a63] mt-0.5" />{" "}
                    Countertops, flooring, wall cladding & staircases
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="text-[#142a63] mt-0.5" /> Custom
                    edge profiles, book‑matching & on‑site measurements
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="text-[#142a63] mt-0.5" /> End‑to‑end
                    assistance from sampling to delivery
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillars */}
            <section>
              <h3 className="text-xl font-bold mb-4">Our Promise</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {pillars.map((p, i) => (
                  <div
                    key={i}
                    className="flex gap-3 items-start p-4 rounded border border-gray-200"
                  >
                    <div className="text-[#142a63]">{p.icon}</div>
                    <div>
                      <div className="font-semibold">{p.title}</div>
                      <p className="text-sm text-gray-600">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Stats band */}
            <section className="bg-gray-50 rounded border border-gray-200 p-4 md:p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-2xl md:text-3xl font-extrabold text-[#142a63]">
                      {s.value}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Facility */}
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div className="order-2 md:order-1 space-y-3">
                <h3 className="text-xl font-bold">Visit Our Yard & Display</h3>
                <p>
                  Explore full slabs and curated samples at our Sahibabad
                  facility. See real colour variations under natural light and
                  pick exactly what goes into your spaces. Our team will walk
                  you through upkeep, sealing and best‑use recommendations.
                </p>
                <a
                  href="https://maps.app.goo.gl/QbvfjxbKkZZFKLXi8"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#142a63] text-white text-sm font-semibold hover:opacity-90"
                >
                  <MapPin className="h-4 w-4" /> Get Directions
                </a>
              </div>
              <div className="order-1 md:order-2 rounded overflow-hidden shadow-sm ring-1 ring-black/5">
                <img
                  src={aboutyard}
                  alt="Stone yard"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>

            {/* CTA */}
            <div className="border rounded p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-lg font-bold">
                  Ready to start your project?
                </div>
                <p className="text-gray-600">
                  Share your drawings or rough sizes for a quick estimate. We’ll
                  suggest stones that balance look, durability and budget.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="tel:+9198109 66540"
                  className="px-5 py-3 rounded bg-[#142a63] text-white font-semibold hover:opacity-90 flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a
                  href="/brochure.pdf"
                  className="px-5 py-3 rounded border border-gray-300 font-semibold hover:bg-gray-50 flex items-center gap-2"
                >
                  <Download className="h-4 w-4" /> Brochure
                </a>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Card: Company snapshot */}
            <div className="rounded border border-gray-200">
              <div className="px-4 py-3 font-semibold bg-gray-50 border-b">
                Company Snapshot
              </div>
              <div className="p-4 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Building2 className="text-[#142a63]" />{" "}
                  <span>
                    GST‑registered supplier of marble, granite and quartz in
                    NCR.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="text-[#142a63]" />{" "}
                  <span>
                    A, 34/2, Saur Urja Marg, Sahibabad Industrial Area Site 4,
                    Sahibabad, Ghaziabad, Uttar Pradesh 201001
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-[#142a63]" />{" "}
                  <a href="tel:+9198109 66540" className="hover:underline">
                    +91 98109 66540
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-[#142a63]" />{" "}
                  <a
                    href="mailto:rajantakkar83@gmail.com "
                    className="hover:underline"
                  >
                    rajantakkar83@gmail.com{" "}
                  </a>
                </div>
              </div>
            </div>

            {/* Card: Quick Links */}
            <div className="rounded border border-gray-200">
              <div className="px-4 py-3 font-semibold bg-gray-50 border-b">
                Quick Links
              </div>
              <ul className="p-2">
                {quickLinks.map((q) => (
                  <li key={q.href} className="border-b last:border-0">
                    <a
                      href={q.href}
                      className="flex items-center justify-between px-3 py-3 text-sm hover:bg-gray-50"
                    >
                      {q.label}
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card: Hours */}
            <div className="rounded border border-gray-200">
              <div className="px-4 py-3 font-semibold bg-gray-50 border-b">
                Working Hours
              </div>
              <div className="p-4 text-sm space-y-2">
                <div className="flex justify-between">
                  <span>Mon – Sat</span>
                  <span>9:30 AM – 7:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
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
          </aside>
        </div>
      </section>
    </main>
  );
}
