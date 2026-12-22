"use client";

import Link from "next/link";
import {
  MapPin,
  Clock3,
  Phone,
  Mail,
  Navigation,
  Coffee,
  ArrowUpRight,

  CalendarDays,
} from "lucide-react";
import Footer from "../Footer";

// Replace these sample details with your actual cafe information.
const cafe = {
  name: "Cafe Bonds",
  address: "Your street address",
  city: "Your city, State, PIN code",
  phone: "+91 00000 00000",
  email: "hello@cafebonds.com",
  mapQuery: "Mumbai, Maharashtra, India",
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 10:00 PM" },
    { days: "Saturday – Sunday", time: "9:00 AM – 11:00 PM" },
  ],
};

const directionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    cafe.mapQuery
  )}`;

const mapUrl =
  `https://maps.google.com/maps?q=${encodeURIComponent(
    cafe.mapQuery
  )}&z=15&output=embed`;

export default function FindUs() {
  return (
    <>
    <main className="overflow-hidden bg-[#f4eee4] text-[#102b50]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#102b50] text-[#f4eee4]">

        {/* Decorative background circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#19395f]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full border border-[#e3b38a]/20"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#e3b38a]/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e3b38a]">
              <MapPin size={15} />
              Visit Cafe Bonds
            </span>

            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Find your way
              <span className="block text-[#e3b38a]">
                to Cafe Bonds.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#f4eee4]/80 sm:text-lg">
              Good coffee, warm conversations, and a welcoming
              space are just around the corner. Come visit us
              and make yourself at home.
            </p>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e3b38a] px-7 py-4 font-bold text-[#102b50] transition-colors duration-200 hover:bg-[#f4eee4]"
            >
              <Navigation size={19} />
              Get directions
              <ArrowUpRight size={17} />
            </a>

          </div>
        </div>
      </section>

      {/* LOCATION AND MAP */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">

        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#74513c]">
            Our location
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Visit us
          </h2>

          <p className="mt-3 max-w-2xl leading-relaxed text-[#102b50]/75">
            Everything you need to plan your visit to Cafe Bonds.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.4fr]">

          {/* INFORMATION CARD */}
          <div className="rounded-3xl border border-[#74513c]/15 bg-[#e9ddcd] p-6 sm:p-8">

            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102b50] text-[#e3b38a]">
                <Coffee size={28} />
              </div>

              <div>
                <h3 className="text-2xl font-black">
                  Cafe Bonds
                </h3>

                <p className="text-sm text-[#74513c]">
                  Coffee & conversations
                </p>
              </div>
            </div>

            <div className="my-6 h-px bg-[#74513c]/20" />

            {/* ADDRESS */}
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4eee4] text-[#74513c]">
                <MapPin size={21} />
              </div>

              <div>
                <h4 className="font-bold">Address</h4>

                <p className="mt-1 text-sm leading-relaxed text-[#102b50]/75">
                  {cafe.address}
                  <br />
                  {cafe.city}
                </p>
              </div>
            </div>

            {/* OPENING HOURS */}
            <div className="mt-6 flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4eee4] text-[#74513c]">
                <Clock3 size={21} />
              </div>

              <div className="flex-1">
                <h4 className="font-bold">Opening hours</h4>

                <div className="mt-2 space-y-2">
                  {cafe.hours.map((hour) => (
                    <div
                      key={hour.days}
                      className="text-sm text-[#102b50]/75"
                    >
                      <p className="font-medium">{hour.days}</p>
                      <p>{hour.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PHONE */}
            <div className="mt-6 flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4eee4] text-[#74513c]">
                <Phone size={20} />
              </div>

              <div>
                <h4 className="font-bold">Phone</h4>

                <a
                  href={`tel:${cafe.phone.replace(/\s/g, "")}`}
                  className="mt-1 inline-block text-sm text-[#102b50]/75 transition-colors hover:text-[#74513c]"
                >
                  {cafe.phone}
                </a>
              </div>
            </div>

            {/* EMAIL */}
            <div className="mt-6 flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4eee4] text-[#74513c]">
                <Mail size={20} />
              </div>

              <div>
                <h4 className="font-bold">Email</h4>

                <a
                  href={`mailto:${cafe.email}`}
                  className="mt-1 inline-block break-all text-sm text-[#102b50]/75 transition-colors hover:text-[#74513c]"
                >
                  {cafe.email}
                </a>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#102b50] px-5 py-3.5 font-bold text-[#f4eee4] transition-colors duration-200 hover:bg-[#19395f]"
            >
              <Navigation size={18} />
              Get directions
            </a>

          </div>

          {/* GOOGLE MAP */}
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-[#74513c]/15 bg-[#e9ddcd] lg:min-h-[500px]">

            <iframe
              title="Cafe Bonds location on Google Maps"
              src={mapUrl}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>
      </section>

      {/* VISIT EXPERIENCE */}
      <section className="bg-[#e9ddcd]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">

          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#74513c]">
              Your experience
            </p>

            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              What to expect
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              {
                icon: Coffee,
                title: "Fresh coffee",
                description:
                  "Enjoy thoughtfully prepared coffee and delicious cafe favorites.",
              },
              {
                icon: CalendarDays,
                title: "A cozy atmosphere",
                description:
                  "A welcoming space to relax, catch up, and enjoy your day.",
              },
              {
                icon: MapPin,
                title: "Easy to find",
                description:
                  "Use our map and directions to plan your journey to the cafe.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#74513c]/15 bg-[#f4eee4] p-6 transition-transform duration-200 motion-safe:hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#102b50] text-[#e3b38a]">
                  <item.icon size={24} />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-2 leading-relaxed text-[#102b50]/75">
                  {item.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-[#102b50] text-[#f4eee4]">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 md:py-20">

          <Coffee
            size={36}
            className="mx-auto text-[#e3b38a]"
          />

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
            See you at
            <span className="block text-[#e3b38a]">
              Cafe Bonds.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-[#f4eee4]/80">
            Your next favorite coffee moment is waiting for you.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-[#e3b38a] px-7 py-3.5 font-bold text-[#102b50] transition-colors hover:bg-[#f4eee4]"
            >
              Explore menu
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-[#f4eee4]/40 px-7 py-3.5 font-bold transition-colors hover:bg-[#19395f]"
            >
              Our story
            </Link>
          </div>

        </div>
      </section>

    </main>
    <Footer />
    </>
  );
}