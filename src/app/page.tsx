import Link from "next/link";

const navBlocks = [
  {
    title: "Work",
    desc: "Data science, AI, and professional experience.",
    href: "/work",
  },
  {
    title: "Comedy",
    desc: "Stand-up, stories, and stage time.",
    href: "/comedy",
  },
  {
    title: "Projects",
    desc: "Things I'm building on the side.",
    href: "/projects",
  },
  {
    title: "Events",
    desc: "Nights I host and curate in London.",
    href: "/events",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[90vh] flex items-center">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
              Abdullah
              <br />
              Tahir<span className="accent">.</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl text-[var(--muted)]">
              Data Scientist · Comedian · Builder of Interesting Things
            </p>
            <p className="mt-6 text-base text-[var(--muted)] max-w-md leading-relaxed">
              Based in London. Data scientist everyday, comedian some nights, fascinated by my fellow humans all the time.
            </p>
          </div>
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/me.png"
              alt="Abdullah Tahir"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Nav Blocks */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid sm:grid-cols-2 gap-6">
          {navBlocks.map((b) => (
            <Link
              key={b.href}
              href={b.href}
              className="group border border-[var(--border)] rounded-xl p-8 hover:border-[var(--accent)] transition-colors"
            >
              <h3 className="text-xl font-semibold group-hover:text-[var(--accent)] transition-colors">
                {b.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{b.desc}</p>
              <span className="mt-4 inline-block text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                View →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-[var(--border)]">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight">About</h2>
          <p className="mt-6 text-[var(--muted)] leading-relaxed">
            This is Abdullah.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            Data scientist with a Master&apos;s in Artificial Intelligence.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            Grew up in Pakistan, studied Computer Engineering in Turkey, and now living in London.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            Been doing stand up comedy for several years, starting in Pakistan and Turkey, later across different cities in the UK, ending up in London.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            Outside of work, builds small projects, volunteers and hosts community learning events.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            At the core of all of this is a fascination with people; the interaction, the connection.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed italic">
            ...and for some reason wrote this in third person.
          </p>
        </div>
        <div className="mt-8 flex gap-6">
          {[
            { label: "LinkedIn", href: "https://www.linkedin.com/in/abd147/" },
            { label: "Instagram", href: "https://www.instagram.com/abd147/" },
            { label: "GitHub", href: "https://github.com/abdullahtahir147" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--accent)] hover:underline"
            >
              {s.label} ↗
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
