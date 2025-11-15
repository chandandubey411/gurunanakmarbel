import React, { useState } from "react";
import wavewhite from "../assets/images/wave-white.jpg";
import { MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    botcheck: "",
  });
  const [status, setStatus] = useState(null);
  const WEB3FORMS_ACCESS_KEY = "def8c117-eb63-479e-a3fa-de9b5ede1fbb"; // your key

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Basic client-side validation (you can expand)
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", message: "Please fill required fields." });
      return;
    }

    // Honeypot check: if filled, silently ignore (spam)
    if (form.botcheck) {
      setStatus({ type: "error", message: "Bot detected." });
      return;
    }

    setStatus({ type: "sending", message: "Sending..." });

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: "New contact request from website",
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
        // optional: add more meta fields
        // redirect: 'https://yourdomain.com/thank-you' // (optional)
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (json.success) {
        setStatus({
          type: "success",
          message: "Message sent — we will contact you shortly.",
        });
        setForm({ name: "", email: "", phone: "", message: "", botcheck: "" });
      } else {
        // web3forms may return success:false with message
        setStatus({
          type: "error",
          message: json.message || "Unable to send message.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Network error — please try again later.",
      });
      console.error("Web3Forms error:", err);
    }

    // clear status after a while (optional)
    setTimeout(() => {
      setStatus(null);
    }, 6000);
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-md flex items-center justify-center text-white font-bold">
                GN
              </div>
              <div>
                <h1 className="text-lg font-semibold">
                  Guru Nanak Marble &amp; Granites
                </h1>
                <p className="text-xs text-gray-500">
                  Supply | Fabrication | Installation
                </p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <a className="hover:text-gray-900">Home</a>
              <a className="hover:text-gray-900">Products</a>
              <a className="hover:text-gray-900">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero / Map image */}
      <section className="relative h-64 md:h-72 overflow-hidden">
        <img
          src={wavewhite}
          alt="Contact - Guru Nanak Marble"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 pt-20">
          <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide">
            Get In Touch
          </h2>
          <p className="mt-2 max-w-2xl text-sm md:text-base opacity-95">
            Questions, quote requests or sample enquiries — we’re here to help.
          </p>
        </div>
      </section>

      {/* Main contact area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Left column - contact details */}
          <div className="md:col-span-5 bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-lg font-semibold mb-4">Contact Details</h3>

            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-full bg-indigo-50 text-indigo-700">
                {/* address icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 21s8-4.5 8-10.5S13.863 2 12 2 4 6 4 10.5 12 21 12 21z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Address</h4>
                <p className="text-sm text-gray-600 mt-1">
                  A, 34/2, Saur Urja Marg, Sahibabad Industrial Area Site 4,
                  Sahibabad, Ghaziabad, Uttar Pradesh 201001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-full bg-indigo-50 text-indigo-700">
                {/* phone icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68L10 7l2 1 2-1 1.77-3.32A1 1 0 0117.72 2H21a2 2 0 012 2v3a2 2 0 01-2 2h-1c-1.05 0-2 .9-2 2v1c0 1.1-.9 2-2 2h-1a2 2 0 01-2-2v-1c0-1.1-.9-2-2-2H7a2 2 0 01-2-2V5z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-sm text-gray-600 mt-1">+91 98109 66540</p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-full bg-indigo-50 text-indigo-700">
                {/* mail icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m0 0v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-sm text-gray-600 mt-1">
                  rajantakkar83@gmail.com
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold">Opening Hours</h4>
              <p className="text-sm text-gray-600 mt-1">
                Monday — Sunday: 9 AM — 7 PM
              </p>
            </div>
          </div>

          {/* Right column - contact form */}
          <div className="md:col-span-7 bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-lg font-semibold mb-4">Send us a message</h3>
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              autoComplete="on"
            >
              {/* Honeypot: hidden input to trap bots */}
              <input
                name="botcheck"
                value={form.botcheck}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
                style={{ display: "none" }}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  required
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Mobile number"
                className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your message"
                rows={6}
                className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
                required
              />

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700"
                >
                  Submit
                </button>
                {status && (
                  <p
                    className={`text-sm ${
                      status.type === "success"
                        ? "text-green-600"
                        : status.type === "sending"
                        ? "text-indigo-600"
                        : "text-red-600"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>

            {/* Embedded Google Map (optional) */}
            <div className="mt-8">
              <iframe
                title="Guru Nanak Marble location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1234567890123!2d77.412345!3d28.682345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQxJzUwLjAiTiA3N8KwMjQnMzIuMCJF!5e0!3m2!1sen!2sin!4v0000000000000"
                className="w-full h-48 border-0 rounded-md"
                allowFullScreen=""
                loading="lazy"
              />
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
        </div>
      </section>
    </main>
  );
}
