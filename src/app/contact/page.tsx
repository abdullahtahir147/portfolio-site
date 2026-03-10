import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

const contacts = [
  {
    label: "Email",
    value: "abd.thr14@gmail.com",
    href: "mailto:abd.thr14@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "abd147",
    href: "https://www.linkedin.com/in/abd147/",
  },
  {
    label: "Instagram",
    value: "@abd147",
    href: "https://www.instagram.com/abd147/",
  },
  {
    label: "GitHub",
    value: "abdullahtahir147",
    href: "https://github.com/abdullahtahir147",
  },
];

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <SectionHeading
        title="Contact"
        subtitle="Let's connect."
      />

      <div className="max-w-md space-y-6">
        {contacts.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            target={c.href.startsWith("mailto") ? undefined : "_blank"}
            rel={c.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="block group"
          >
            <p className="text-sm text-[var(--accent)] uppercase tracking-wider font-medium">
              {c.label}
            </p>
            <p className="text-lg group-hover:text-[var(--accent)] transition-colors">
              {c.value}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
