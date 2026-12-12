"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BedDouble, CalendarDays, Users } from "lucide-react";
import { guestOptions, mandwaDriveTime, photos, property, rooms, waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Hero() {
  const [selectedCategory, setSelectedCategory] = useState("forest-suite");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("2 Guests");

  function handleBookingInquiry(e: FormEvent) {
    e.preventDefault();
    const chosenRoom = rooms.find((r) => r.slug === selectedCategory);
    const roomName = chosenRoom ? chosenRoom.name : "Forest Suite";
    const message = `Hi Saya Forest Resort! I would like to check availability and rates for:
• Room: ${roomName} (${chosenRoom?.categoryTag || ""})
• Preferred Dates: ${dates || "Flexible dates"}
• Number of Guests: ${guests}
Please share availability and photos.`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="home" className="relative px-3 pt-3 md:px-5 md:pt-5">
      {/* The sheet: a soft, grainy panel the wordmark and photo sit in */}
      <div className="grain relative overflow-hidden rounded-frame bg-forest-sheet">
        <div className="container-page pt-28 md:pt-32">
          {/* Three tiny captions, as in the editorial reference */}
          <div className="grid grid-cols-2 gap-4 text-xs leading-snug text-forest-dark sm:grid-cols-3 md:text-sm">
            <p>
              Forest suites,
              <br />
              villas &amp; rooms
            </p>
            <p className="hidden text-center sm:block">
              Every room opens
              <br />
              onto the forest
            </p>
            <p className="text-right">
              Quiet luxury,
              <br />
              under the canopy
            </p>
          </div>

          <div className="mt-6 hidden items-center justify-end gap-3 text-xs font-medium text-forest-muted sm:flex md:mt-8">
            <a
              href={waLink("Hi Saya Forest Resort! I would like to check availability.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-semibold text-forest-moss hover:underline"
            >
              <WhatsAppIcon size={15} className="text-[#25D366]" />
              <span>WhatsApp: {property.phone}</span>
            </a>
            <span>·</span>
            <a href={`mailto:${property.email}`} className="hover:underline">
              {property.email}
            </a>
          </div>

          <h1 className="relative z-20 mt-4 flex justify-center md:mt-6">
            <Image
              src={property.logo}
              alt="Saya Forest Resort, Alibaug"
              width={911}
              height={572}
              priority
              className="h-auto w-full max-w-[18rem] sm:max-w-[24rem] lg:max-w-[28rem] select-none object-contain drop-shadow-[0_10px_28px_rgba(14,29,21,0.12)]"
            />
          </h1>
        </div>

        {/* Video — its top edge fades so the wordmark seems to rise from the mist */}
        <div className="relative z-10 -mt-[clamp(1.25rem,4.5vw,4.5rem)] h-[26rem] sm:h-[32rem] lg:h-[40rem]">
          <video
            src="/videos/hero.mp4"
            poster={photos.hero}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Saya Forest Resort, Alibaug hero video"
            className="mist-top h-full w-full object-cover object-[50%_45%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-forest-dark/10 to-transparent" />

          <div className="container-page absolute inset-x-0 bottom-16 flex flex-col gap-5 md:bottom-20 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-wrap gap-2.5">
              <a href="#forest-suites" className="btn btn-gold btn-sm">
                <span>Explore the suite</span>
                <ArrowUpRight size={14} className="arrow-up-right" />
              </a>
              <a href="#rooms" className="btn btn-glass btn-sm">
                View all {rooms.length} stays
              </a>
            </div>
            <p className="text-xs font-medium text-white/90 md:text-right md:text-sm">
              {property.location}
              <span className="mx-2 text-white/40">·</span>
              {mandwaDriveTime} from Mandwa Jetty
            </p>
          </div>
        </div>
      </div>

      {/* Quick availability — overlaps the sheet's bottom edge */}
      <div className="relative z-20 mx-auto -mt-8 max-w-5xl px-3 md:px-6">
        <form
          onSubmit={handleBookingInquiry}
          aria-label="Check availability on WhatsApp"
          className="grid gap-1 rounded-card border border-forest-border bg-white p-2 shadow-lift md:grid-cols-[1.3fr_1.3fr_1fr_auto] md:items-center md:rounded-full md:p-2.5"
        >
          <div className="flex min-w-0 items-center gap-3 rounded-control px-4 py-2.5 md:border-r md:border-forest-border-light md:rounded-none">
            <BedDouble size={18} className="shrink-0 text-forest-moss" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-category" className="label block">
                Stay
              </label>
              <select
                id="hero-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full min-w-0 cursor-pointer truncate bg-transparent text-sm font-medium text-forest-dark outline-none"
              >
                {rooms.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-control px-4 py-2.5 md:border-r md:border-forest-border-light md:rounded-none">
            <CalendarDays size={18} className="shrink-0 text-forest-moss" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-dates" className="label block">
                Dates
              </label>
              <input
                id="hero-dates"
                type="text"
                placeholder="This weekend / 14–16 Nov"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="w-full min-w-0 bg-transparent text-sm font-medium text-forest-dark outline-none placeholder:font-normal placeholder:text-forest-light"
              />
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-control px-4 py-2.5">
            <Users size={18} className="shrink-0 text-forest-moss" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <label htmlFor="hero-guests" className="label block">
                Guests
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full min-w-0 cursor-pointer truncate bg-transparent text-sm font-medium text-forest-dark outline-none"
              >
                {guestOptions.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary mt-1 md:mt-0">
            <WhatsAppIcon size={16} />
            <span>Check availability</span>
            <ArrowDownRight size={15} className="arrow-down-right" />
          </button>
        </form>
      </div>
    </section>
  );
}
