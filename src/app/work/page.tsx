import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

export default function WorkPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <SectionHeading
        title="Work"
        subtitle="Data science, experimentation, and applied AI."
      />

      {/* Summary */}
      <section className="-mt-4 mb-16">
        <p className="text-[var(--muted)] leading-relaxed max-w-2xl">
          I build marketing attribution models. The Bayesian and ML systems I&apos;ve
          put into production are used by brands like Huel, Gymshark, and Samsonite,
          and I work directly with teams at Meta, Google, and TikTok.
        </p>
        <p className="mt-4 text-[var(--muted)] leading-relaxed max-w-2xl">
          I&apos;m also the person people call when ML needs to make sense to
          someone who isn&apos;t technical.
        </p>
      </section>

      {/* Skills */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold mb-6">Core Skills</h3>
        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-medium text-[var(--accent)] uppercase tracking-wider mb-3">
              Technical &amp; AI
            </h4>
            <ul className="space-y-1 text-[var(--muted)]">
              <li>Python</li>
              <li>SQL</li>
              <li>AWS</li>
              <li>LLM Workflows</li>
              <li>Bayesian Modelling</li>
              <li>GenAI Tools (Cursor, ChatGPT, Claude)</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-[var(--accent)] uppercase tracking-wider mb-3">
              Communication &amp; Product
            </h4>
            <ul className="space-y-1 text-[var(--muted)]">
              <li>Public Speaking</li>
              <li>Tech Storytelling</li>
              <li>Product Demos</li>
              <li>Stakeholder Communication</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold mb-8">Experience</h3>

        {/* Fospha */}
        <div className="mb-12">
          <div className="border-l-2 border-[var(--accent)] pl-6">
            <h4 className="text-lg font-semibold">Data Scientist</h4>
            <p className="text-sm text-[var(--muted)]">Fospha · London · Sept 2023 – Present</p>

            <p className="mt-4 text-sm font-medium text-[var(--accent)] uppercase tracking-wider">
              Technical
            </p>
            <ul className="mt-2 space-y-2 text-[var(--muted)] leading-relaxed">
              <li>
                Led end-to-end integration of Amazon data into Fospha&apos;s marketing
                attribution platform, increasing product pricing by 20–30%.
              </li>
              <li>
                Built and productionised Bayesian and machine-learning attribution models
                used by brands including Huel, Gymshark, Samsonite, and Doc Martens to
                guide multi-million-pound media budgets.
              </li>
              <li>
                Reduced runtime for Fospha&apos;s marketing attribution ensemble by ~10%
                by identifying redundancies across tree-based and regularised ML models.
              </li>
              <li>
                Integrated incrementality testing from ad platforms to inform Bayesian
                model priors, improving model accuracy by 10% and boosting client
                confidence and dashboard usage.
              </li>
              <li>
                Used AWS to automate pipeline testing, and GenAI tools to speed up
                research and prototyping.
              </li>
            </ul>

            <p className="mt-6 text-sm font-medium text-[var(--accent)] uppercase tracking-wider">
              Communication &amp; Collaboration
            </p>
            <ul className="mt-2 space-y-2 text-[var(--muted)] leading-relaxed">
              <li>
                I run ML onboarding for new joiners and do monthly company-wide
                presentations explaining what the data science team is actually doing.
              </li>
              <li>
                Wrote the reports that went to TikTok World &apos;24, turning our
                methodology into something their team could act on.
              </li>
              <li>
                Regularly explain how our models work to clients like Meta, Huel,
                Gymshark, and Doc Martens. Most of them aren&apos;t technical, so
                the job is making it make sense.
              </li>
            </ul>
          </div>
        </div>

        {/* AI & Community */}
        <h4 className="text-xl font-semibold mb-6">AI &amp; Community</h4>
        <div className="border-l-2 border-[var(--accent)] pl-6 mb-12">
          <ul className="space-y-2 text-[var(--muted)] leading-relaxed">
            <li>
              Building AI tools on the side: a venue finder for London events,
              a job search tool, and a visa application helper.
            </li>
            <li>
              Running workshops where non-tech people build their first product
              with LLMs in a couple of hours.
            </li>
            <li>
              Mentoring with 1 Million Mentors, mostly helping students who are
              curious about AI but don&apos;t know where to start.
            </li>
          </ul>
        </div>

        {/* Early Career */}
        <h4 className="text-xl font-semibold mb-6">Early Career</h4>

        <div className="space-y-8">
          <div className="border-l-2 border-[var(--border)] pl-6">
            <h4 className="text-lg font-semibold">Technical Content &amp; Marketing</h4>
            <p className="text-sm text-[var(--muted)]">Enki · London · May 2021 – Sept 2022</p>
            <ul className="mt-2 space-y-2 text-[var(--muted)] leading-relaxed">
              <li>
                Wrote interactive programming and AI courses for beginners.
              </li>
              <li>
                Dug into user data and figured out what was working. Mobile app
                engagement went up 20%.
              </li>
              <li>
                Took over the Instagram, tried a bunch of different formats, and
                grew engagement 110% in 3 months.
              </li>
            </ul>
          </div>

          <div className="border-l-2 border-[var(--border)] pl-6">
            <h4 className="text-lg font-semibold">Machine Learning Intern</h4>
            <p className="text-sm text-[var(--muted)]">NDB · London · Feb 2021 – Jul 2021</p>
            <ul className="mt-2 space-y-2 text-[var(--muted)] leading-relaxed">
              <li>
                Integrated AI doctor chatbot for triage and diagnosis in a telemedicine app.
              </li>
              <li>
                Built a prescription pill detector using a ResNet-50 model.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="mb-16">
        <h3 className="text-2xl font-semibold mb-6">Education</h3>
        <div className="mb-4">
          <h4 className="font-semibold">MSc Artificial Intelligence</h4>
          <p className="text-sm text-[var(--muted)]">
            Aston University · Distinction · Sept 2022 – Sept 2023
          </p>
          <p className="text-sm text-[var(--muted)]">
            Winner of the Aston Enterprise Scholarship (sole recipient)
          </p>
        </div>
        <div className="mb-4">
          <h4 className="font-semibold">BSc Computer Engineering</h4>
          <p className="text-sm text-[var(--muted)]">
            Abdullah Gul University · Turkey · GPA 3.4/4.0 · Sept 2017 – Jun 2021
          </p>
          <p className="text-sm text-[var(--muted)]">
            Distinctions in Data Science, Data Mining, Probability &amp; Stats
          </p>
        </div>
      </section>

      {/* LinkedIn */}
      <Link
        href="https://www.linkedin.com/in/abd147/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-sm text-[var(--accent)] hover:underline"
      >
        View full profile on LinkedIn ↗
      </Link>
    </div>
  );
}
