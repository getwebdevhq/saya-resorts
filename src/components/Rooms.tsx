"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Trees,
  Users,
} from "lucide-react";
import { rooms, waLink } from "@/lib/site";
import SectionHeader from "./SectionHeader";

const PREVIEW_COUNT = 4;

const filters = [
  { id: "all", label: `All ${rooms.length} stays` },
  ...rooms.map((r) => ({ id: r.slug, label: r.name })),
];

export default function Rooms() {
  const [filter, setFilter] = useState("all");
  const [expandedRoom, setExpandedRoom] = useState<string | null>(null);
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});

  const displayedRooms = filter === "all" ? rooms : rooms.filter((r) => r.slug === filter);

  function stepPhoto(slug: string, total: number, delta: number) {
    setPhotoIndexes((prev) => {
      const current = prev[slug] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [slug]: next };
    });
  }

  return (
    <section id="rooms" className="section bg-forest-bg">
      <div className="container-page">
        <SectionHeader
          eyebrow="Accommodations & sanctuaries"
          title={
            <>
              Five distinct stays, <em className="italic-serif">one unbroken forest view</em>
            </>
          }
        >
          Every category at Saya Forest Resort was designed to dissolve the boundary between
          interior and wilderness. Rates include daily artisanal breakfast.
        </SectionHeader>

        <div className="mt-10 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter stays">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="chip"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-8 md:space-y-10">
          {displayedRooms.map((room) => {
            const number = rooms.findIndex((r) => r.slug === room.slug) + 1;
            const isCrown = Boolean(room.isCrownJewel);
            const isExpanded = expandedRoom === room.slug;
            const hiddenCount = room.amenities.length - PREVIEW_COUNT;
            // Alternate the photo side on desktop so the stack has rhythm
            const flip = number % 2 === 0;
            const gallery = room.gallery?.length
              ? room.gallery
              : [{ src: room.image, caption: `${room.name} at Saya Forest Resort` }];
            const activeIndex = (photoIndexes[room.slug] ?? 0) % gallery.length;
            const activePhoto = gallery[activeIndex];

            return (
              <article
                key={room.slug}
                id={`room-${room.slug}`}
                className={`group reveal scroll-mt-24 overflow-hidden rounded-frame border bg-white transition-shadow duration-500 ${
                  isCrown
                    ? "border-forest-gold/60 shadow-lift"
                    : "border-forest-border shadow-soft hover:shadow-lift"
                }`}
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Photo */}
                  <div
                    className={`relative min-h-[22rem] overflow-hidden sm:min-h-[28rem] lg:col-span-6 lg:min-h-[34rem] ${
                      flip ? "lg:order-last" : ""
                    }`}
                  >
                    <Image
                      key={activePhoto.src}
                      src={activePhoto.src}
                      alt={activePhoto.caption}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/75 via-transparent to-transparent" />

                    <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                      <span
                        className={`tag shadow-soft ${
                          isCrown
                            ? "bg-forest-gold text-forest-dark"
                            : "bg-white/90 text-forest-dark backdrop-blur-md"
                        }`}
                      >
                        {room.categoryTag}
                      </span>
                      {gallery.length > 1 && (
                        <span className="tag glass-dark text-xs font-semibold tabular-nums text-white/95">
                          {String(activeIndex + 1).padStart(2, "0")} /{" "}
                          {String(gallery.length).padStart(2, "0")}
                        </span>
                      )}
                    </div>

                    {gallery.length > 1 && (
                      <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-center justify-between pointer-events-none">
                        <button
                          type="button"
                          onClick={() => stepPhoto(room.slug, gallery.length, -1)}
                          aria-label={`Previous photo of ${room.name}`}
                          className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-forest-dark/55 text-white backdrop-blur-md transition-colors hover:bg-forest-dark/85"
                        >
                          <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepPhoto(room.slug, gallery.length, 1)}
                          aria-label={`Next photo of ${room.name}`}
                          className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-forest-dark/55 text-white backdrop-blur-md transition-colors hover:bg-forest-dark/85"
                        >
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <p className="text-xs leading-snug text-white/90 drop-shadow-sm">
                        {activePhoto.caption}
                      </p>
                      {gallery.length > 1 && (
                        <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label={`${room.name} photos`}>
                          {gallery.map((g, idx) => (
                            <button
                              key={g.src}
                              type="button"
                              onClick={() =>
                                setPhotoIndexes((prev) => ({ ...prev, [room.slug]: idx }))
                              }
                              aria-label={`Show photo ${idx + 1} of ${room.name}`}
                              aria-pressed={activeIndex === idx}
                              className={`h-2 cursor-pointer rounded-full transition-all ${
                                activeIndex === idx
                                  ? "w-5 bg-forest-gold"
                                  : "w-2 bg-white/50 hover:bg-white/85"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                    <div>
                      <div className="rule flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-start">
                        <div>
                          <p className="eyebrow">Stay 0{number}</p>
                          <h3 className="h-title mt-3">{room.name}</h3>
                        </div>
                        <div className="shrink-0 sm:text-right">
                          <p className="font-display text-3xl font-medium tracking-[-0.04em] text-forest-dark">
                            ₹{room.price.toLocaleString("en-IN")}
                          </p>
                          <p className="label mt-1">per night · breakfast incl.</p>
                        </div>
                      </div>

                      <p className="mt-6 text-base font-medium leading-snug text-forest-moss">
                        {room.tagline}
                      </p>
                      <p className="body-sm mt-3">{room.description}</p>

                      <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 rounded-card border border-forest-border bg-forest-card/60 p-5 sm:grid-cols-3">
                        <div>
                          <dt className="label flex items-center gap-1.5">
                            <Maximize2 size={12} className="text-forest-moss" aria-hidden="true" />
                            Area
                          </dt>
                          <dd className="mt-1.5 text-sm font-medium text-forest-dark">{room.size}</dd>
                        </div>
                        <div>
                          <dt className="label flex items-center gap-1.5">
                            <Users size={12} className="text-forest-moss" aria-hidden="true" />
                            Occupancy
                          </dt>
                          <dd className="mt-1.5 text-sm font-medium text-forest-dark">{room.sleeps}</dd>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                          <dt className="label flex items-center gap-1.5">
                            <Trees size={12} className="text-forest-moss" aria-hidden="true" />
                            View
                          </dt>
                          <dd className="mt-1.5 text-sm font-medium text-forest-dark">{room.view}</dd>
                        </div>
                      </dl>

                      <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                        {(isExpanded ? room.amenities : room.amenities.slice(0, PREVIEW_COUNT)).map(
                          (amenity) => (
                            <li key={amenity} className="flex items-start gap-2.5 text-sm text-forest-muted">
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest-moss/10 text-forest-moss">
                                <Check size={11} strokeWidth={2.75} aria-hidden="true" />
                              </span>
                              <span>{amenity}</span>
                            </li>
                          ),
                        )}
                      </ul>

                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedRoom(isExpanded ? null : room.slug)}
                          className="link-arrow mt-4 cursor-pointer"
                        >
                          <span>{isExpanded ? "Show fewer inclusions" : `+ ${hiddenCount} more inclusions`}</span>
                          <ChevronDown
                            size={14}
                            aria-hidden="true"
                            className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>

                    <div className="rule mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row">
                      <a
                        href={waLink(
                          `Hi! I would like to check live availability and reserve the ${room.name} (${room.categoryTag}) at Saya Forest Resort Alibaug.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn flex-1 ${isCrown ? "btn-gold" : "btn-primary"}`}
                      >
                        <span>Check live rates</span>
                        <ArrowUpRight size={14} className="arrow-up-right" />
                      </a>
                      <a href="#contact" className="btn btn-outline">
                        Inquire details
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
