import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

const projects = [
  {
    emoji: "📍",
    title: "Event Venue Finder",
    description:
      "An AI-powered app to discover niche, affordable event venues in London. Filterable by price, event type, capacity, and area.",
    link: "#",
  },
  {
    emoji: "💼",
    title: "AI Job Aggregator",
    description:
      "An intelligent job search system that aggregates listings, matches them to your profile, and surfaces relevant opportunities automatically.",
    link: "#",
  },
  {
    emoji: "🤖",
    title: "Visa Application Bot",
    description:
      "An AI assistant that helps navigate the UK visa application process, answering questions and guiding users through complex requirements.",
    link: "#",
  },
  {
    emoji: "💛",
    title: "Partner Connect",
    description:
      "A concept app to help partners stay mindful of screen usage. Shared awareness layer with gentle behavioural nudges. Currently being tested as a vibe.",
    link: "#",
  },
  {
    emoji: "🌐",
    title: "Personal Website",
    description:
      "This site — built with Next.js and Tailwind CSS as a minimal hub for work, comedy, and projects.",
    link: "https://github.com/abdullahtahir147",
  },
];

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <SectionHeading
        title="Projects"
        subtitle="Things I'm building on the side."
      />

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((p) => (
          <Link
            key={p.title}
            href={p.link}
            className="group border border-[var(--border)] rounded-xl p-6 hover:border-[var(--accent)] transition-colors"
          >
            <h3 className="text-lg font-semibold group-hover:text-[var(--accent)] transition-colors">
              <span className="mr-2 text-base">{p.emoji}</span>{p.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
              {p.description}
            </p>
            <span className="mt-4 inline-block text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
              Learn more →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
