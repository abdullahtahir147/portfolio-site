import Link from "next/link";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abd147/" },
  { label: "Instagram", href: "https://www.instagram.com/abd147/" },
  { label: "GitHub", href: "https://github.com/abdullahtahir147" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-[var(--muted)]">
          &copy; {new Date().getFullYear()} Abdullah Tahir
        </p>
        <div className="flex gap-6">
          {socials.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
