import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  ABOUT_EVENT,
  EVENT_INFO,
  FAQ_ITEMS,
  IDEA_REFERENCES,
  IDEA_REFERENCES_QUOTE,
  SANTAS_RULES,
} from './data/eventData';
import PaperFoldWorkspace from './components/PaperFoldWorkspace';
import CraftDiagramSvg from './components/CraftDiagramSvg';
import {
  FestiveGarlandDivider,
  GentleSnowfall,
  HollyCornerAccent,
} from './components/FestiveDecor';

function ImageWithFallback({
  src,
  alt,
  title,
  className = '',
}: {
  src: string;
  alt: string;
  title: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8E2D5] p-6 text-center ${className}`}
      >
        <Scissors className="h-7 w-7 text-[#143628]" />
        <p className="mt-2 font-display text-base font-semibold text-[#181C19]">
          {title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#181C19]">
      {/* Festive Holiday Top Border & Clean Header */}
      <div className="h-1 w-full bg-gradient-to-r from-[#143628] via-[#9E2A2B] to-[#C8963E]" />
      <header className="sticky top-0 z-30 border-b border-[#DFD8CA] bg-[#F7F4EC]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#143628] whitespace-nowrap shrink-0"
          >
            {EVENT_INFO.title}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#464D47]"
          >
            <a
              href="#about"
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#workbench"
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              3D Workbench
            </a>
            <a
              href="#ideas"
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ideas
            </a>
            <a
              href="#rules"
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Santa&apos;s Rules
            </a>
            <a
              href="#faq"
              className="hover:text-[#9E2A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero Section with Gentle Winter Snowfall */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F9F5EB] to-[#F6F4EF]">
          <GentleSnowfall />
          <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="font-mono text-xs font-medium tracking-wide text-[#9E2A2B] tabular-nums">
                  {EVENT_INFO.date}
                  <span className="mx-2 text-[#9AA09A]" aria-hidden="true">
                    ·
                  </span>
                  {EVENT_INFO.venue}
                  <span className="mx-2 text-[#9AA09A]" aria-hidden="true">
                    ·
                  </span>
                  {EVENT_INFO.time}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#181C19]">
                  {EVENT_INFO.title}
                </h1>
                <p className="mt-2 font-display text-xl font-medium italic text-[#143628]">
                  {EVENT_INFO.subtitle}
                </p>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#424843]">
                  Turn discarded newspapers, cardboard, bottle caps, and old
                  fabric into festive Christmas creations. Bring your crafting
                  essentials and join fellow makers at the table.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#DFD8CA] flex flex-wrap items-center gap-4">
                <a
                  href={EVENT_INFO.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#822122] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143628]"
                >
                  <span>Register for the Makeathon</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="#workbench"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C8C0B0] bg-[#FAF8F3] px-5 py-3 text-sm font-medium text-[#181C19] hover:bg-[#ECE7DC] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Try 3D Paper Cutting</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 w-full overflow-hidden rounded-xl border border-[#D4CCC0] shadow-sm sm:h-96 lg:h-full lg:min-h-[420px]">
                <ImageWithFallback
                  src="/src/assets/images/hero_christmas_makeathon_1796819974193.jpg"
                  alt="Maker workshop table featuring handmade Christmas trees folded from old newspapers, twine stars, brass scissors, and bottle cap ornaments"
                  title="Christmas Crafts Maker Table"
                  className="h-full w-full object-cover"
                />
                <HollyCornerAccent className="pointer-events-none absolute top-3 right-3 h-12 w-12 drop-shadow-sm" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
                  <p className="font-mono text-xs text-[#F3EFE6] tabular-nums">
                    {EVENT_INFO.date} · {EVENT_INFO.venue} · {EVENT_INFO.time}
                  </p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Festive Spruce Event Logistics Strip */}
        <section className="border-y border-[#0E261C] bg-[#143628] text-[#F6F3EC]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-white/15 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-6">
              <p className="font-mono text-xs text-[#E5C77B]">Date</p>
              <p className="mt-1 font-display text-xl font-semibold text-white tabular-nums">
                10th December
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-xs text-[#E5C77B]">Venue</p>
              <p className="mt-1 font-display text-xl font-semibold text-white">
                Room 116, Main Block
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-mono text-xs text-[#E5C77B]">Starts At</p>
              <p className="mt-1 font-display text-xl font-semibold text-white tabular-nums">
                12:00 PM
              </p>
            </div>
          </div>
        </section>

        {/* About the Event Section */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-[#143628]">
                About the Event
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#181C19]">
                {ABOUT_EVENT.lead}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {ABOUT_EVENT.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === ABOUT_EVENT.paragraphs.length - 1
                      ? 'font-display text-lg font-medium text-[#143628]'
                      : 'text-base text-[#3D433E]'
                  }`}
                >
                  {para}
                </p>
              ))}

              <div className="pt-4 flex flex-wrap items-center gap-6">
                <a
                  href={EVENT_INFO.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A2B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#822122] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143628]"
                >
                  <span>Register Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-14">
            <FestiveGarlandDivider />
          </div>
        </section>

        {/* Interactive 3D Newspaper Folding Workspace */}
        <section
          id="workbench"
          className="border-y border-[#DFD8CA] bg-[#EDE9DF] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium text-[#9E2A2B]">
                  Interactive 3D Paper Cutting Bench
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#181C19]">
                  Cut Old Newspaper Into a Tree or Star
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#464D47]">
                  Choose Pine Tree or Christmas Star below, then click directly
                  on each glowing dashed guide line on the newspaper to snip it
                  out with the 3D craft scissors step by step.
                </p>
              </div>
              <p className="font-mono text-xs text-[#5B615C] whitespace-nowrap">
                Click dashed line to cut · Drag to orbit
              </p>
            </div>

            <PaperFoldWorkspace />
          </div>
        </section>

        {/* Idea References Section */}
        <section id="ideas" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#143628]">
              Idea References
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-snug text-[#181C19]">
              What Will You Upcycle?
            </h2>
            <p className="mt-3 font-display text-lg italic leading-relaxed text-[#434944]">
              &ldquo;{IDEA_REFERENCES_QUOTE}&rdquo;
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {IDEA_REFERENCES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FAF8F3] p-5"
              >
                <div>
                  {item.image ? (
                    <div className="h-48 w-full overflow-hidden rounded-lg border border-[#E2DBCD]">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        title={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    item.svgType && <CraftDiagramSvg type={item.svgType} />
                  )}

                  <p className="mt-4 font-mono text-xs text-[#9E2A2B] tabular-nums">
                    {item.number} · {item.materials}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#181C19]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B524C]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* The Santa's Rules Section */}
        <section
          id="rules"
          className="border-y border-[#DFD8CA] bg-[#143628] text-[#F5F2EB] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium tracking-wide text-[#E5C77B]">
                  Workshop Guidelines
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                  The Santa&apos;s Rules
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D7E0DA]">
                  Follow these guidelines so every maker enjoys a safe, fair,
                  and genuinely sustainable Christmas crafting session in Room
                  116.
                </p>

                <div className="mt-6 rounded-lg border border-white/15 bg-[#102B20] p-4">
                  <p className="font-mono text-xs text-[#E5C77B]">
                    Maker Packing Reminder
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E9EEEB]">
                    Pack scissors, glue, tape, thread, and clean waste items
                    before arriving at 12:00 PM.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <ol className="divide-y divide-white/15 border-t border-b border-white/15">
                  {SANTAS_RULES.map((rule, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-5 py-4 first:pt-4 last:pb-4"
                    >
                      <span className="font-mono text-sm font-medium text-[#E5C77B] tabular-nums pt-0.5 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="text-base leading-relaxed text-[#F5F2EB]">
                        {rule}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* You Asked. We Answered. (FAQ Section) */}
        <section id="faq" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-[#9E2A2B]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#181C19]">
                You Asked. We Answered.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4F5550]">
                Everything you need to know before bringing your upcycling kit
                to Room 116, Main Block.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#DDD6C7] border-y border-[#DDD6C7]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                    >
                      <span className="font-display text-lg font-semibold text-[#181C19] group-hover:text-[#143628] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5B625C] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#143628]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8">
                        <p className="text-sm leading-relaxed text-[#474D48]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA Section: Register Now & WhatsApp Group Link Buttons */}
        <section className="relative overflow-hidden border-t border-[#DFD8CA] bg-gradient-to-b from-[#EDE6D7] to-[#F4EFE4] py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <div className="mx-auto mb-6 max-w-xs">
              <FestiveGarlandDivider />
            </div>
            <p className="font-mono text-xs font-medium text-[#9E2A2B] tabular-nums">
              {EVENT_INFO.date} · {EVENT_INFO.venue} · {EVENT_INFO.time}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#181C19]">
              Ready to Turn Waste Into Festive Wonder?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#464D47]">
              Reserve your spot for the Christmas Crafts makeathon and join the
              participant WhatsApp group for venue updates and craft tips.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={EVENT_INFO.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A2B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#822122] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143628]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Register Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={EVENT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#143628] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] hover:bg-[#0F2A1F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143628]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Join WhatsApp Group</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#D8D0C0] bg-[#F6F4EF] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-semibold text-[#143628]">
              {EVENT_INFO.title} — {EVENT_INFO.subtitle}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#5E655F] tabular-nums">
              {EVENT_INFO.date} · {EVENT_INFO.venue} · {EVENT_INFO.time}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#4F5550]">
            <a href="#about" className="hover:text-[#143628] transition-colors">
              About
            </a>
            <a href="#workbench" className="hover:text-[#143628] transition-colors">
              3D Workbench
            </a>
            <a href="#ideas" className="hover:text-[#143628] transition-colors">
              Ideas
            </a>
            <a href="#rules" className="hover:text-[#143628] transition-colors">
              Santa&apos;s Rules
            </a>
            <a href="#faq" className="hover:text-[#143628] transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
