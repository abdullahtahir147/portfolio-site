import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

export default function EventsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <SectionHeading
        title="Events"
        subtitle="Nights I host and curate in London."
      />

      {/* Intro */}
      <section className="mb-16">
        <p className="text-[var(--muted)] leading-relaxed max-w-2xl">
          I put on events in London. The idea is simple: a short talk, some comedy,
          and a room full of people who are actually interesting to talk to. No
          awkward networking. Just good conversation.
        </p>
      </section>

      {/* Featured Event */}
      <section className="mb-16">
        <div className="border border-[var(--border)] rounded-xl p-8">
          <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider">
            Featured Event
          </span>
          <h3 className="mt-3 text-2xl font-bold">Big Brains, Big Laughs</h3>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            A midweek social evening for young professionals in East London combining
            a short TED-style talk, a social break for drinks, and a comedy segment.
            Relaxed atmosphere, sharp minds, and good laughs.
          </p>
          <div className="mt-6 space-y-2 text-sm text-[var(--muted)]">
            <p>
              <span className="font-medium text-[var(--text)]">Format:</span>{" "}
              Talk + Drinks + Comedy · ~25–30 people
            </p>
            <p>
              <span className="font-medium text-[var(--text)]">When:</span>{" "}
              Recurring Wednesday nights · 7:00–9:30pm
            </p>
            <p>
              <span className="font-medium text-[var(--text)]">Where:</span>{" "}
              Shoreditch / Old Street, East London
            </p>
          </div>
          <Link
            href="https://www.eventbrite.co.uk/e/big-brains-bigger-laughs-shoreditch-tickets-1985287114201?aff=oddtdtcreator&keep_tld=true"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block px-5 py-2.5 bg-[var(--accent)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Get Tickets on Eventbrite →
          </Link>
        </div>
      </section>

      {/* Past / Future */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">More Events</h3>
        <p className="text-[var(--muted)]">
          More events coming soon. Follow me on{" "}
          <Link
            href="https://instagram.com/abdullahtahir"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            Instagram
          </Link>{" "}
          for updates.
        </p>
      </section>
    </div>
  );
}
