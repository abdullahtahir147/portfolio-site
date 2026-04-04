import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

const projects = [
  {
    emoji: "📍",
    title: "Event Venue Finder",
    description:
      "Helps you find small, affordable venues in London for events. You can filter by price, type, capacity, and area.",
    link: "#",
  },
  {
    emoji: "💼",
    title: "AI Job Aggregator",
    description:
      "Pulls job listings from multiple sources, compares them to your profile, and shows you what actually fits. Less scrolling, more applying.",
    link: "#",
  },
  {
    emoji: "🤖",
    title: "Visa Application Bot",
    description:
      "A chatbot that answers questions about UK visa applications. Built it because the gov.uk website is genuinely confusing.",
    link: "#",
  },
  {
    emoji: "💛",
    title: "Partner Connect",
    description:
      "An app for couples to keep each other honest about screen time. Nudges you when you've been scrolling too long. Currently testing it on myself.",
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
