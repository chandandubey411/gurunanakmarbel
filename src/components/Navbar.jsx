import React, { useState, useEffect } from "react";
import {
  Facebook,
  Instagram,
  Globe,
  Phone,
  Mail,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState({});
  const [scrolled, setScrolled] = useState(false);

  const toggleSub = (key) => setOpenSub((s) => ({ ...s, [key]: !s[key] }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 150);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Indian Marble",
      href: "#indian-marble",
      children: [
        { label: "Indian", href: "/indian" },
        { label: "Granite", href: "/granite" },
      ],
    },
    { label: "Italian Marble", href: "/italian-marble" },
    {
      label: "Quartz",
      href: "#quartz",
      children: [
        { label: "KalingaStone", href: "/kalingastone" },
        { label: "Motto", href: "/motto" },
      ],
    },
    { label: "Onyx", href: "/onyx" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white shadow-md" : "shadow-sm"
      }`}
    >
      {/* ===== Normal full navbar ===== */}
      {!scrolled && (
        <>
          {/* Top strip */}
          <div className="bg-[#142a63] text-white text-sm">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
              <div className="h-10 flex items-center justify-between">
                <div className="hidden md:flex items-center gap-4">
                  <a href="#facebook" className="hover:opacity-80">
                    <Facebook size={18} />
                  </a>
                  <a href="#instagram" className="hover:opacity-80">
                    <Instagram size={18} />
                  </a>
                  <a href="#website" className="hover:opacity-80">
                    <Globe size={18} />
                  </a>
                </div>

                <div className="ml-auto flex items-center gap-6">
                  <a
                    href="tel:+919810398802"
                    className="flex items-center gap-2 hover:opacity-90"
                  >
                    <Phone size={16} />
                    <span className="font-semibold tracking-wide">
                      +91 9810966540
                    </span>
                  </a>
                  <a
                    href="mailto:rajantakkar83@gmail.com"
                    className="flex items-center gap-2 hover:opacity-90"
                  >
                    <Mail size={16} />
                    <span className="hidden sm:inline">
                      rajantakkar83@gmail.com
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Logo section */}
          <div className="bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
              <div className="py-6 md:py-8 flex items-center">
                <a href="#home" className="flex items-center gap-3">
                  <img
                    src={logo}
                    alt="Guru Nanak Marble & Granites logo"
                    className="h-12 md:h-16 w-auto"
                  />
                  <span className="sr-only">
                    Guru Nanak Marble & Granites
                  </span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ===== Compact navbar (after scroll) ===== */}
      {scrolled && (
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Guru Nanak Marble & Granites logo"
              className="h-10 w-auto"
            />
          </a>

          <ul className="hidden md:flex items-center gap-8 uppercase text-sm font-semibold text-[#142a63] tracking-wide">
            {navItems.map((item) => (
              <li key={item.href} className="relative group">
                {!item.children ? (
                  <a
                    href={item.href}
                    className="hover:text-gray-600 transition"
                  >
                    {item.label}
                  </a>
                ) : (
                  <>
                    <button className="inline-flex items-center gap-1 hover:text-gray-600">
                      {item.label}
                      <ChevronDown size={14} />
                    </button>
                    <div className="absolute left-0 top-full hidden group-hover:block">
                      <div className="w-56 bg-white text-[#142a63] rounded shadow-md ring-1 ring-black/5 overflow-hidden">
                        {item.children.map((child, i) => (
                          <a
                            key={i}
                            href={child.href}
                            className="block px-4 py-3 hover:bg-gray-50 border-b last:border-none border-gray-100"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile menu icon */}
          <button
            className="md:hidden text-[#142a63]"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      )}

      {/* ===== Mobile menu (same for both states) ===== */}
      {open && (
        <div className="md:hidden bg-[#142a63] text-white pb-3">
          <ul className="grid gap-1 uppercase text-sm font-semibold tracking-wide px-3">
            {navItems.map((item) => (
              <li key={item.href}>
                {!item.children ? (
                  <a
                    href={item.href}
                    className="block px-2 py-2 rounded hover:bg-white/10"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <div>
                    <button
                      className="w-full flex items-center justify-between px-2 py-2 rounded hover:bg-white/10"
                      onClick={() => toggleSub(item.href)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${
                          openSub[item.href] ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openSub[item.href] && (
                      <ul className="ml-3 mt-1 border-l border-white/20">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <a
                              href={child.href}
                              className="block px-3 py-2 text-xs normal-case font-medium hover:bg-white/10 rounded"
                              onClick={() => setOpen(false)}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
