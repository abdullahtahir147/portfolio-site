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
        subtitle="Stand-up and storytelling."
      />

      {/* Bio */}
      <section className="mb-16">
        <p className="text-[var(--muted)] leading-relaxed max-w-2xl">
          I do stand-up comedy in London. Most of my material comes from real life:
          growing up in Pakistan, studying in Turkey, working in tech, dating in
          London, and the general absurdity of trying to explain AI to your family.
          Runner-up at gong shows at the Comedy Store and Backyard Comedy Club.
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

      {/* Upcoming */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">Upcoming Gigs</h3>
        <p className="text-[var(--muted)]">
          New dates coming soon.
        </p>
      </section>
    </div>
  );
}
