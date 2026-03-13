"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageSquare, Star, Menu, X } from "lucide-react";

const navItems = [
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Reviews", id: "reviews" },
  { label: "Quote", id: "quote" },
  { label: "Contact", id: "contact" },
];

const projectImages = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
];

const reviews = [
  {
    name: "CSRA Homeowner",
    text: "Excellent craftsmanship and professional service. Highly recommend Elite State Construction.",
  },
  {
    name: "Augusta Client",
    text: "Professional, dependable, and easy to work with from start to finish.",
  },
  {
    name: "North Augusta Client",
    text: "Great communication and quality results on our project.",
  },
];

function Card({ className = "", children }) {
  return (
    <div className={`rounded-3xl border border-gray-200 bg-white shadow-lg ${className}`}>
      {children}
    </div>
  );
}

function Button({ className = "", variant = "solid", size = "md", children, ...props }) {
  const base =
    "inline-flex items-center justify-center rounded-2xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-black/20 disabled:cursor-not-allowed disabled:opacity-70";
  const variants = {
    solid: "bg-black text-white hover:bg-gray-800",
    outline: "border border-gray-300 bg-white text-gray-900 hover:bg-gray-100",
  };
  const sizes = {
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-3.5 text-base",
  };

  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={`w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black ${props.className || ""}`}
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-2xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black ${props.className || ""}`}
    />
  );
}

export default function Page() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", details: "" });
  const [menuOpen, setMenuOpen] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const message = encodeURIComponent(
      `Quote Request from ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProject: ${form.details}`
    );
    window.location.href = `sms:7063069759?body=${message}`;
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 text-left"
            aria-label="Scroll to top"
          >
            <div className="rounded bg-white p-1">
              <Image
                src="/logo.png"
                alt="Elite State Construction Logo"
                width={140}
                height={56}
                className="h-14 w-auto object-contain"
                priority
              />
            </div>
            <div>
              <div className="text-lg font-bold leading-tight md:text-xl">Elite State Construction LLC</div>
              <div className="text-xs text-white/70 md:text-sm">Serving the CSRA</div>
            </div>
          </button>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-md px-3 py-2 text-sm transition hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 hover:bg-white/10 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="px-4 pb-4 md:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="w-full rounded-md px-3 py-2 text-left transition hover:bg-white/10"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <section className="bg-white px-6 py-20 text-center md:py-28">
        <div className="mx-auto mb-8 w-fit rounded-xl bg-white p-2 shadow-md">
          <Image
            src="/logo.png"
            alt="Elite State Construction"
            width={320}
            height={160}
            className="h-36 w-auto object-contain md:h-44"
            priority
          />
        </div>

        <h1 className="mb-6 text-4xl font-bold md:text-5xl">Remodeling • Home Additions • Concrete</h1>

        <p className="mx-auto max-w-2xl text-lg text-gray-600">
          Elite State Construction proudly serves the entire CSRA including Augusta GA, North Augusta SC, and Aiken SC.
          We specialize in remodeling, home additions, and professional concrete work.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button size="lg" onClick={() => scrollToSection("quote")}>
            Get Free Estimate
          </Button>
          <Button size="lg" variant="outline" onClick={() => (window.location.href = "sms:7063069759")}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Text For Quote
          </Button>
        </div>
      </section>

      <section className="bg-gray-100 py-10">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 text-center md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold">Quality Work</h2>
            <p className="text-gray-600">Professional craftsmanship</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">CSRA Local</h2>
            <p className="text-gray-600">Serving Augusta &amp; surrounding areas</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Free Estimates</h2>
            <p className="text-gray-600">Fast response for quotes</p>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto grid max-w-6xl gap-8 px-6 py-20 scroll-mt-24 md:grid-cols-3">
        <Card>
          <div className="p-6">
            <h2 className="mb-2 text-xl font-semibold">Home Remodeling</h2>
            <p className="text-gray-600">Kitchen remodels, bathroom renovations, flooring, and interior upgrades.</p>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h2 className="mb-2 text-xl font-semibold">Home Additions</h2>
            <p className="text-gray-600">Room additions, garages, expanded living spaces and structural upgrades.</p>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h2 className="mb-2 text-xl font-semibold">Concrete Services</h2>
            <p className="text-gray-600">Driveways, patios, slabs, sidewalks, and structural concrete work.</p>
          </div>
        </Card>
      </section>

      <section id="projects" className="scroll-mt-24 bg-white px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold">Recent Projects</h2>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {projectImages.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Project showcase ${index + 1}`}
              className="h-72 w-full rounded-xl object-cover shadow-lg"
            />
          ))}
        </div>
      </section>

      <section id="reviews" className="scroll-mt-24 bg-gray-100 px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold">Customer Reviews</h2>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <Card key={review.name + review.text.slice(0, 12)}>
              <div className="p-6">
                <div className="mb-3 flex gap-1 text-yellow-500" aria-label="5 star review">
                  <Star className="fill-current" />
                  <Star className="fill-current" />
                  <Star className="fill-current" />
                  <Star className="fill-current" />
                  <Star className="fill-current" />
                </div>
                <p className="text-gray-600">{review.text}</p>
                <p className="mt-4 font-semibold">{review.name}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="quote" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-20">
        <h2 className="mb-10 text-center text-3xl font-bold">Request a Free Quote</h2>

        <Card className="shadow-xl">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input name="name" placeholder="Full Name" onChange={handleChange} required />
              <Input name="email" type="email" placeholder="Email" onChange={handleChange} required />
              <Input name="phone" type="tel" placeholder="Phone Number" onChange={handleChange} required />
              <Textarea name="details" placeholder="Describe your project" onChange={handleChange} rows={5} />
              <Button type="submit" className="w-full" size="lg">
                Send Quote Request
              </Button>
            </form>
          </div>
        </Card>
      </section>

      <section id="contact" className="scroll-mt-24 bg-gray-100 px-6 py-20 text-center">
        <h2 className="mb-6 text-3xl font-bold">Contact Elite State Construction</h2>

        <div className="mb-10 flex flex-wrap justify-center gap-12 text-lg">
          <div className="flex items-center gap-3">
            <Phone />
            <span>706-306-9759</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail />
            <span>EliteStateConstructionLLC@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin />
            <span>Serving CSRA • Augusta GA • North Augusta SC • Aiken SC</span>
          </div>
        </div>

        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl shadow-lg">
          <iframe
            title="CSRA Map"
            src="https://www.google.com/maps?q=Augusta,GA&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
          />
        </div>
      </section>

      <footer className="bg-black p-6 text-center text-sm text-white">
        © {new Date().getFullYear()} Elite State Construction LLC • Licensed Contractor • Serving the CSRA
      </footer>
    </main>
  );
}
