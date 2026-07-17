import Image from "next/image";
import ContactForm from "./ContactForm";

export const dynamic = "force-dynamic";

const PHONE = "9288470163";
const PHONE_TEL = "+919288470163";

const categories = [
  {
    title: "Bridal & Wedding Wear",
    desc: "Hand-crafted lehengas, sarees and bridal ensembles tailored to make your big day unforgettable.",
    img: "https://images.pexels.com/photos/37396070/pexels-photo-37396070.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    title: "Ethnic & Festive Wear",
    desc: "Kurtas, anarkalis, salwar suits and festive outfits stitched with intricate detail and perfect fit.",
    img: "https://images.pexels.com/photos/35741386/pexels-photo-35741386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    title: "Designer Blouses",
    desc: "Custom blouse designs — from classic to contemporary — cut and finished to flatter your silhouette.",
    img: "https://images.pexels.com/photos/8886956/pexels-photo-8886956.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    title: "Gowns & Dresses",
    desc: "Elegant evening gowns and everyday dresses designed and stitched precisely to your measurements.",
    img: "https://images.pexels.com/photos/20251884/pexels-photo-20251884.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    title: "Suits & Formals",
    desc: "Sharp, well-structured formal wear tailored for a confident, refined and comfortable look.",
    img: "https://images.pexels.com/photos/30811023/pexels-photo-30811023.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
  {
    title: "Alterations & Custom Fit",
    desc: "Resizing, refitting and finishing services to give your favourite garments a flawless new fit.",
    img: "https://images.pexels.com/photos/8886966/pexels-photo-8886966.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
  },
];

const offers = [
  {
    tag: "New Customer",
    title: "Flat 20% Off",
    desc: "Get 20% off on your very first custom stitching order with ALTX Tailors.",
  },
  {
    tag: "Bridal Season",
    title: "Free Trial Fitting",
    desc: "Complimentary trial fitting sessions on every bridal & wedding wear booking.",
  },
  {
    tag: "Referral Reward",
    title: "Refer & Save ₹300",
    desc: "Refer a friend and you both enjoy ₹300 off on your next order.",
  },
];

const highlights = [
  { value: "5+", label: "Years of Craft" },
  { value: "3k+", label: "Happy Customers" },
  { value: "48h", label: "Express Stitching" },
  { value: "100%", label: "Custom Fit" },
];

export default async function HomePage() {
  return (
    <main className="min-h-screen bg-[#f6f2e9] text-[#1b2440]">
      <header className="sticky top-0 z-30 border-b border-[#e2d8bf] bg-[#f6f2e9]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt="ALTX Tailors logo"
              width={52}
              height={52}
              className="h-12 w-12 rounded-full object-cover ring-1 ring-[#d9bf87]"
              priority
            />
            <div className="leading-tight">
              <p className="font-display text-xl font-bold tracking-wide text-[#1b2440]">ALTX TAILORS</p>
              <p className="text-sm italic text-[#a07f3e]">Stitched with love &amp; delivered with care</p>
            </div>
          </div>
          <nav className="hidden items-center gap-7 text-base font-medium md:flex">
            <a href="#categories" className="transition hover:text-[#c6a15b]">Categories</a>
            <a href="#offers" className="transition hover:text-[#c6a15b]">Offers</a>
            <a href="#about" className="transition hover:text-[#c6a15b]">About</a>
            <a
              href="#contact"
              className="rounded-full bg-[#1b2440] px-5 py-2 text-[#f6f2e9] transition hover:bg-[#c6a15b] hover:text-[#1b2440]"
            >
              Contact Us
            </a>
          </nav>
          <a
            href={`tel:${PHONE_TEL}`}
            className="rounded-full bg-[#c6a15b] px-4 py-2 text-sm font-semibold text-[#1b2440] md:hidden"
          >
            Call {PHONE}
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/2974110/pexels-photo-2974110.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1600"
            alt="Tailoring tools and fabric"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131a30]/95 via-[#1b2440]/85 to-[#1b2440]/55" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div className="text-[#f6f2e9]">
            <p className="mb-4 inline-block rounded-full border border-[#c6a15b]/60 px-4 py-1 text-sm uppercase tracking-[0.25em] text-[#d9bf87]">
              Premium Custom Tailoring
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
              ALTX <span className="text-[#c6a15b]">TAILORS</span>
            </h1>
            <p className="mt-4 max-w-xl text-2xl italic text-[#e7dcc2]">
              Stitched with love &amp; delivered with care.
            </p>
            <p className="mt-5 max-w-xl text-xl leading-relaxed text-[#d7d1c2]">
              From bridal couture to everyday elegance — we design, cut and stitch every garment to
              your exact measurements, so it fits you and only you.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-[#c6a15b] px-8 py-4 text-base font-semibold uppercase tracking-[0.12em] text-[#1b2440] transition hover:bg-[#d9bf87]"
              >
                Book an Appointment
              </a>
              <a
                href="#categories"
                className="rounded-full border border-[#f6f2e9]/50 px-8 py-4 text-base font-semibold uppercase tracking-[0.12em] text-[#f6f2e9] transition hover:border-[#c6a15b] hover:text-[#c6a15b]"
              >
                Explore Categories
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="rounded-3xl bg-[#f6f2e9] p-6 shadow-2xl ring-1 ring-[#d9bf87]">
              <Image
                src="/images/logo.jpg"
                alt="ALTX Tailors emblem"
                width={280}
                height={280}
                className="h-64 w-64 rounded-2xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e2d8bf] bg-[#efe8d8]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="text-center">
              <p className="font-display text-4xl font-bold text-[#c6a15b]">{h.value}</p>
              <p className="mt-1 text-lg text-[#4a4636]">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#a07f3e]">What We Deal In</p>
          <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Our Categories</h2>
          <div className="gold-rule mx-auto mt-4" />
          <p className="mx-auto mt-4 max-w-2xl text-xl text-[#4a4636]">
            Every category is crafted by skilled artisans with a keen eye for detail, comfort and fit.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <article
              key={cat.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-[#e6ddc6] transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-[#1b2440]">{cat.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-[#4a4636]">{cat.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="offers" className="bg-[#1b2440] py-20 text-[#f6f2e9]">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#d9bf87]">Limited Time</p>
            <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Current Offers</h2>
            <div className="gold-rule mx-auto mt-4" />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {offers.map((offer) => (
              <div
                key={offer.title}
                className="relative rounded-2xl border border-[#c6a15b]/40 bg-[#131a30] p-8 text-center transition hover:border-[#c6a15b]"
              >
                <span className="inline-block rounded-full bg-[#c6a15b] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#1b2440]">
                  {offer.tag}
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold text-[#d9bf87]">{offer.title}</h3>
                <p className="mt-3 text-lg text-[#cfd5e4]">{offer.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-base italic text-[#aab2c9]">
            * Offers valid for a limited period. Mention the offer while booking your appointment.
          </p>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative h-96 overflow-hidden rounded-3xl shadow-lg ring-1 ring-[#e6ddc6]">
            <Image
              src="https://images.pexels.com/photos/6766236/pexels-photo-6766236.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=800"
              alt="Inside the ALTX Tailors boutique"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#a07f3e]">About ALTX Tailors</p>
            <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
              Where Craftsmanship Meets Care
            </h2>
            <div className="gold-rule mt-4" />
            <p className="mt-5 text-xl leading-relaxed text-[#4a4636]">
              At ALTX Tailors, tailoring is more than a service — it&apos;s an art passed down through
              years of dedication. Each stitch reflects our promise of precision, comfort and
              timeless style. Whether it&apos;s your wedding day or a weekday essential, we make sure
              your garment feels as beautiful as it looks.
            </p>

            <ul className="mt-6 space-y-3 text-lg text-[#1b2440]">
              {[
                "Bespoke measurements for a flawless custom fit",
                "Premium fabrics & fine finishing on every order",
                "On-time delivery with express stitching options",
                "Friendly consultations & unlimited design guidance",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1 text-[#c6a15b]">✦</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 rounded-2xl bg-[#efe8d8] p-6 ring-1 ring-[#e2d8bf] sm:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-widest text-[#a07f3e]">Call / WhatsApp</p>
                <a href={`tel:${PHONE_TEL}`} className="mt-1 block text-2xl font-semibold text-[#1b2440] hover:text-[#c6a15b] transition">
                  {PHONE}
                </a>
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest text-[#a07f3e]">Working Hours</p>
                <p className="mt-1 text-lg text-[#1b2440]">Mon – Sat · 10 AM – 8 PM</p>
              </div>
              <div className="border-t border-[#e2d8bf] pt-4 sm:col-span-2">
                <p className="text-sm uppercase tracking-widest text-[#a07f3e]">Location</p>
                <a 
                  href="https://maps.app.goo.gl/Bt5GiCQbbwPXjsRu5" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-1 inline-block text-lg font-semibold text-[#1b2440] transition hover:text-[#c6a15b]"
                >
                  Visit Our Boutique (View on Google Maps) ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#efe8d8] py-20">
        <div className="mx-auto max-w-4xl px-5">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-[#a07f3e]">Get In Touch</p>
            <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Contact Us</h2>
            <div className="gold-rule mx-auto mt-4" />
            <p className="mx-auto mt-4 max-w-xl text-xl text-[#4a4636]">
              Have a design in mind or need a fitting? Send us a message and our team will reach out
              to you shortly.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-[#e6ddc6] sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="bg-[#131a30] py-12 text-[#cfd5e4]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt="ALTX Tailors"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover ring-1 ring-[#c6a15b]"
            />
            <span className="font-display text-2xl font-bold tracking-wide text-[#f6f2e9]">
              ALTX TAILORS
            </span>
          </div>
          <p className="italic text-[#d9bf87]">Stitched with love &amp; delivered with care</p>
          <div className="flex flex-wrap justify-center gap-6 text-base">
            <a href="#categories" className="transition hover:text-[#c6a15b]">Categories</a>
            <a href="#offers" className="transition hover:text-[#c6a15b]">Offers</a>
            <a href="#about" className="transition hover:text-[#c6a15b]">About</a>
            <a href="#contact" className="transition hover:text-[#c6a15b]">Contact</a>
          </div>
          
          <div className="flex flex-row items-center gap-3">
            <a href={`tel:${PHONE_TEL}`} className="text-lg font-semibold text-[#f6f2e9] transition hover:text-[#c6a15b]">
              📞 {PHONE}
            </a>
            <a 
              href="https://maps.app.goo.gl/Bt5GiCQbbwPXjsRu5" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-base text-[#d9bf87] transition hover:text-[#f6f2e9]"
            >
              📍 Locate us on Google Maps
            </a>
          </div>

          <div className="mt-2 text-sm text-[#8b93ab]">
            <p>© {new Date().getFullYear()} ALTX Tailors. All rights reserved.</p>
            <p className="mt-1 text-base">
              Digital threads stitched together by{" "}
              <a
                href="https://www.linkedin.com/in/md-abid-hussain09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c6a15b] transition hover:text-[#f6f2e9] hover:underline"
              >
                Abid Hussain
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}