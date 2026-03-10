import SectionHeading from "@/components/SectionHeading";

const clips = [
  { title: "Clip 1", url: "https://www.instagram.com/reel/C3kq2PFoFKi/embed" },
  { title: "Clip 2", url: "https://www.instagram.com/reel/DGZW3a4oez3/embed" },
  { title: "Clip 3", url: "https://www.instagram.com/reel/C3NS2KmoQ_Q/embed" },
];

const venues = [
  "Comedy Store (UK)",
  "AGU (Turkey)",
  "Strictly Social (Pakistan)",
];

export default function ComedyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <SectionHeading
        title="Comedy"
        subtitle="Stand-up, storytelling, and making rooms laugh."
      />

      {/* Bio */}
      <section className="mb-16">
        <p className="text-[var(--muted)] leading-relaxed max-w-2xl">
          I perform stand-up comedy in London alongside my career in data science.
          My style blends observational humour with personal stories, drawing on
          life in London, work culture, relationships, technology, and the experience
          of navigating multiple cultures.
        </p>
      </section>

      {/* Clips */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold mb-6">Clips</h3>
        <div className="grid sm:grid-cols-3 gap-6">
          {clips.map((c) => (
            <iframe
              key={c.title}
              src={c.url}
              className="w-full aspect-[9/16] rounded-xl border-0"
              allowFullScreen
              title={c.title}
            />
          ))}
        </div>
      </section>

      {/* Venues */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold mb-6">Venues I&apos;ve loved performing at</h3>
        <ul className="space-y-2">
          {venues.map((v) => (
            <li
              key={v}
              className="text-[var(--muted)] pl-4 border-l-2 border-[var(--accent)]"
            >
              {v}
            </li>
          ))}
        </ul>
      </section>

      {/* Upcoming */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">Upcoming Gigs</h3>
        <p className="text-[var(--muted)]">
          Stay tuned — new dates coming soon.
        </p>
      </section>
    </div>
  );
}
