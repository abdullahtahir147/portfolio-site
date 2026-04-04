"use client";

import SectionHeading from "@/components/SectionHeading";
import { useState } from "react";

export default function VenueFinderPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-3xl mx-auto px-6 py-24">
      <SectionHeading
        title="Event Venue Finder"
        subtitle="Find the right space for your event in London."
      />

      <section className="mb-12">
        <p className="text-[var(--muted)] leading-relaxed max-w-2xl">
          London has hundreds of small, interesting venues that are perfect for
          events — but they&apos;re hard to find. Most people end up booking the
          same few places because discovery is broken.
        </p>
        <p className="mt-4 text-[var(--muted)] leading-relaxed max-w-2xl">
          I&apos;m building a tool that makes it easy to search for these places.
          Tell it what kind of event you&apos;re running, how many people, your
          budget, and where in London. It does the rest.
        </p>
        <p className="mt-4 text-[var(--muted)] leading-relaxed max-w-2xl">
          For venues, it means getting people through the door on nights that
          would otherwise be dead. A pop-up on a Tuesday, a workshop on a
          Wednesday, a comedy night on a Thursday. More bookings, less empty
          space.
        </p>
      </section>

      <section className="mb-12">
        <h3 className="text-xl font-semibold mb-4">How it works</h3>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="border border-[var(--border)] rounded-xl p-5">
            <p className="text-sm font-semibold">For event hosts</p>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Search by location, budget, capacity, and vibe. Find spaces you
              didn&apos;t know existed.
            </p>
          </div>
          <div className="border border-[var(--border)] rounded-xl p-5">
            <p className="text-sm font-semibold">For venues</p>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Get discovered by hosts looking for exactly what you offer. Fill
              your off-peak nights.
            </p>
          </div>
          <div className="border border-[var(--border)] rounded-xl p-5">
            <p className="text-sm font-semibold">Just describe what you need</p>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              Type what you&apos;re looking for in plain English. The tool
              figures out the rest.
            </p>
          </div>
        </div>
      </section>

      <section className="border border-[var(--border)] rounded-xl p-8 text-center">
        {!submitted ? (
          <>
            <h3 className="text-xl font-semibold">Interested?</h3>
            <p className="mt-2 text-sm text-[var(--muted)] max-w-md mx-auto">
              The app is currently in development. Register your interest and
              I&apos;ll let you know when it&apos;s ready.
            </p>
            <button
              onClick={() => setSubmitted(true)}
              className="mt-6 px-6 py-3 bg-[var(--accent)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              Register Interest
            </button>
          </>
        ) : (
          <>
            <h3 className="text-xl font-semibold">Nice one.</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              I&apos;ll be in touch when the app is ready.
            </p>
          </>
        )}
      </section>
    </div>
  );
}
