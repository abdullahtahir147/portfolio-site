"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const tabs = [
  { id: "projects", label: "Current Projects" },
  { id: "career", label: "Tech Career" },
  { id: "comedy", label: "Comedy Work" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const currentProjects = [
  {
    title: '"Build Your First AI App" Workshops',
    desc: "Teaching non-tech people how to build real products with LLMs. Hands-on, small groups, London-based.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7445857517546557440/",
    external: true,
    tag: "Workshop",
    gradient: "from-orange-400 to-amber-300",
    image: "/workshop.jpg",
  },
  {
    title: "Event Venue Finder",
    desc: "An AI tool that helps small vendors and event hosts find affordable, niche venues across London.",
    href: "/venue-finder",
    external: false,
    tag: "AI Tool",
    gradient: "from-sky-400 to-indigo-400",
    image: "/myevent.png",
  },
  {
    title: "Big Brains, Big Laughs",
    desc: "A midweek night in East London — short TED-style talk, drinks, and a comedy set. I host and curate it.",
    href: "/events",
    external: false,
    tag: "Event",
    gradient: "from-rose-400 to-pink-300",
    image: "/bigbrain.png",
  },
  {
    title: "1 Million Mentors",
    desc: "Volunteering as a mentor, helping young people figure out what a career in AI or tech actually looks like.",
    href: "https://onemillionmentors.org.uk/",
    external: true,
    tag: "Mentoring",
    gradient: "from-emerald-400 to-teal-300",
  },
  {
    title: "Other Projects",
    desc: "A mix of things I'm working on and some that have been parked for now.",
    href: "/projects",
    external: false,
    tag: "Projects",
    gradient: "from-orange-500 to-amber-400",
  },
];

function CurrentProjectsPanel() {
  return (
    <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
      {currentProjects.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className="group flex overflow-hidden rounded-2xl border border-[var(--border)] hover:border-[var(--accent)] transition-colors shrink-0"
        >
          {/* Cover */}
          <div
            className={`w-[160px] shrink-0 relative ${item.image ? '' : `bg-gradient-to-br ${item.gradient}`} flex items-end p-4`}
          >
            {item.image && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <span className="relative z-10 text-xs font-medium text-white/90 bg-black/20 rounded-full px-2.5 py-0.5">
              {item.tag}
            </span>
          </div>
          {/* Content */}
          <div className="p-5 flex flex-col justify-center">
            <h3 className="text-base font-semibold group-hover:text-[var(--accent)] transition-colors leading-snug">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
              {item.desc}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function CareerPanel() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider">
          Current Role
        </p>
        <h3 className="mt-2 text-lg font-semibold">Data Scientist at Fospha</h3>
        <p className="mt-1 text-xs text-[var(--muted)]">London · Sept 2023 – Present</p>
        <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
          I build the Bayesian and ML models that tell brands like Huel, Gymshark,
          and Samsonite where their marketing budget is actually working. I&apos;m
          also the person who explains how these models work to clients, to Meta
          and TikTok&apos;s teams, and to everyone internally who needs to get it.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider mb-2">
            Technical
          </p>
          <ul className="space-y-1 text-xs text-[var(--muted)]">
            <li>Python · SQL · AWS</li>
            <li>Bayesian Modelling</li>
            <li>LLM Workflows</li>
            <li>GenAI Tools</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider mb-2">
            Communication
          </p>
          <ul className="space-y-1 text-xs text-[var(--muted)]">
            <li>Public Speaking</li>
            <li>Tech Storytelling</li>
            <li>Product Demos</li>
            <li>ML Onboarding</li>
          </ul>
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider mb-2">
          Education
        </p>
        <p className="text-xs text-[var(--muted)]">
          MSc AI (Distinction) — Aston University · Sole winner, Enterprise Scholarship
        </p>
        <p className="text-xs text-[var(--muted)]">
          BSc Computer Engineering — Abdullah Gul University, Turkey
        </p>
      </div>

      <div className="flex gap-4 items-center">
        <Link
          href="/work"
          className="inline-block text-sm text-[var(--accent)] hover:underline"
        >
          Full work history →
        </Link>
        <Link
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 bg-[var(--accent)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
        >
          Download CV
        </Link>
      </div>
    </div>
  );
}

function ComedyPanel() {
  return (
    <div className="space-y-5">
      <p className="text-sm text-[var(--muted)] leading-relaxed">
        I do stand-up in London. Most of the material comes from real life:
        growing up in Pakistan, working in tech, dating, and the general
        confusion of being in your late twenties.
      </p>

      <div>
        <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider mb-3">
          Venues
        </p>
        <div className="flex flex-wrap gap-2">
          {["Comedy Store (UK)", "AGU (Turkey)", "Strictly Social (Pakistan)"].map(
            (v) => (
              <span
                key={v}
                className="text-xs text-[var(--muted)] border border-[var(--border)] rounded-full px-3 py-1"
              >
                {v}
              </span>
            )
          )}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider mb-3">
          Featured Event
        </p>
        <div className="border border-[var(--border)] rounded-xl p-4">
          <h3 className="text-sm font-semibold">Big Brains, Big Laughs</h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            TED-style talk + drinks + comedy · Wednesdays · Shoreditch
          </p>
        </div>
      </div>

      <Link
        href="/comedy"
        className="inline-block text-sm text-[var(--accent)] hover:underline"
      >
        Clips and more →
      </Link>
    </div>
  );
}

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abd147/" },
  { label: "Instagram", href: "https://www.instagram.com/abd147/" },
  { label: "GitHub", href: "https://github.com/abdullahtahir147" },
];

export default function Home() {
  const [ready, setReady] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("projects");

  useEffect(() => {
    // Wait a beat so the user sees the blank, then everything refines into place
    const t = setTimeout(() => setReady(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">

      {/* === DESKTOP (lg+) === */}
      <div
        className="hidden lg:block w-full max-w-[1340px] mx-auto px-12 transition-all duration-700 ease-out"
        style={{
          opacity: ready ? 1 : 0,
          transform: ready ? "translateY(0) scale(1)" : "translateY(24px) scale(0.96)",
        }}
      >
        <div
          className="grid items-center gap-12"
          style={{ gridTemplateColumns: "320px 220px 1fr" }}
        >
          {/* Left — profile */}
          <div className="flex flex-col">
            <div className="w-[300px] h-[300px] rounded-2xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/me.png"
                alt="Abdullah Tahir"
                className="w-full h-full object-cover object-[center_15%]"
              />
            </div>
            <h1 className="mt-6 text-3xl font-bold tracking-tight leading-tight">
              Abdullah Tahir<span className="accent">.</span>
            </h1>
            <p className="mt-1.5 text-sm text-[var(--muted)]">
              Data Scientist · Comedian · Builder
            </p>
            <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed">
              Based in London. I build AI products at work, teach people how to
              build their own, and do stand-up at night.
            </p>
            <div className="mt-5 flex gap-5">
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

          {/* Center — tabs */}
          <nav className="flex flex-col gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left text-base font-medium px-5 py-3.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--border)]/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right — content */}
          <div className="min-h-[380px]">
            <div key={activeTab} className="animate-panel-in">
              {activeTab === "projects" && <CurrentProjectsPanel />}
              {activeTab === "career" && <CareerPanel />}
              {activeTab === "comedy" && <ComedyPanel />}
            </div>
          </div>
        </div>
      </div>

      {/* === MOBILE (below lg) === */}
      <div
        className="lg:hidden px-6 py-12 w-full transition-all duration-700 ease-out"
        style={{
          opacity: ready ? 1 : 0,
          transform: ready ? "translateY(0)" : "translateY(20px)",
        }}
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-36 h-36 rounded-2xl overflow-hidden mb-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/me.png"
              alt="Abdullah Tahir"
              className="w-full h-full object-cover object-[center_15%]"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight leading-tight">
            Abdullah Tahir<span className="accent">.</span>
          </h1>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Data Scientist · Comedian · Builder
          </p>
          <p className="mt-3 text-xs text-[var(--muted)] leading-relaxed max-w-[280px]">
            Based in London. I build AI products at work, teach people how to
            build their own, and do stand-up at night.
          </p>
          <div className="mt-3 flex gap-4">
            {socials.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>

        <nav className="flex flex-row gap-2 justify-center mt-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-sm font-medium px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[var(--accent)] text-white"
                  : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--border)]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-6 min-h-[300px]">
          <div key={activeTab} className="animate-panel-in">
            {activeTab === "projects" && <CurrentProjectsPanel />}
            {activeTab === "career" && <CareerPanel />}
            {activeTab === "comedy" && <ComedyPanel />}
          </div>
        </div>
      </div>
    </div>
  );
}
