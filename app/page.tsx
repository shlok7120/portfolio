import { Card } from "@/components/signal/Card";
import { Explorer } from "@/components/signal/Explorer";
import { Hero } from "@/components/signal/Hero";
import { evidence } from "@/content/evidence";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { compounds, setup } from "@/content/skills";

const proven = projects.filter((project) => evidence.some((entry) => entry.project === project.slug));
const ordered = proven.flatMap((project) => evidence.filter((entry) => entry.project === project.slug));
const sections = [
  { href: "#work", label: "Work" },
  { href: "#proof", label: "Proof" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Heading({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <div className="mb-10">
      <h2 id={id} className="font-display text-4xl sm:text-5xl">
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-muted">{note}</p>
    </div>
  );
}

export default function Home() {
  const featured = projects.slice(0, 4);
  const nodes = featured.map((project) => ({
    slug: project.slug,
    name: project.name,
    metric: project.towerStat,
    note: project.team,
  }));

  return (
    <>
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="grid-bg" />
        <nav aria-label="Main" className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-5 font-mono text-xs lg:px-10">
          <span className="text-ink">{profile.name}</span>
          <span className="flex gap-6 text-muted">
            {sections.map((section) => (
              <a key={section.href} className="hover:text-accent" href={section.href}>
                {section.label}
              </a>
            ))}
          </span>
        </nav>

        <Hero first={profile.firstName} last={profile.lastName} nodes={nodes}>
          <div className="intro relative z-10 px-5 py-6 lg:absolute lg:inset-x-10 lg:bottom-6 lg:flex lg:items-end lg:justify-between lg:p-0">
            <p className="max-w-[17rem] text-sm leading-relaxed text-ink">{profile.role}</p>
            <div className="mt-4 flex flex-wrap gap-3 lg:mt-0">
              <a href="#work" className="btn">
                See the work
              </a>
              <a href="#proof" className="btn btn-quiet !bg-paper">
                Verify it
              </a>
            </div>
          </div>
        </Hero>
      </header>

      <main>
        <section id="work" aria-labelledby="work-title" className="page py-24">
          <Heading id="work-title" title="Selected work" note="Eight projects, from a petrol pump's credit ledger to satellite imagery." />

          <ul className="space-y-10">
            {featured.map((project, index) => (
              <li key={project.slug} className="sheet" style={{ "--i": index } as React.CSSProperties}>
                <Card href={`/projects/${project.slug}`}>
                  <div className="grid gap-8 md:min-h-[24rem] md:grid-cols-[1fr_1.1fr] md:p-4">
                    <div className={`flex flex-col justify-between gap-6 ${index % 2 ? "md:order-2" : ""}`}>
                      <p className="label">
                        {String(index + 1).padStart(2, "0")} · {project.team} · {project.date}
                      </p>
                      <p className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] text-accent">{project.towerStat}</p>
                      <p className="label">{project.stack.slice(0, 5).join(" / ")}</p>
                    </div>
                    <div className={`flex flex-col justify-center border-line max-md:border-t max-md:pt-6 md:px-8 ${index % 2 ? "md:border-r" : "md:border-l"}`}>
                      <h3 className="font-display text-3xl sm:text-4xl">{project.name}</h3>
                      <p className="mt-4 leading-relaxed text-muted">{project.tagline}</p>
                      <p className="mt-4 text-sm leading-relaxed">{project.problem}</p>
                      <p className="mt-6 font-mono text-xs text-accent">Open the case study →</p>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>

          <ul className="mt-16 grid gap-4 md:grid-cols-4">
            {projects.slice(4).map((project) => (
              <li key={project.slug}>
                <Card href={`/projects/${project.slug}`}>
                  <p className="font-display text-2xl text-accent">{project.towerStat}</p>
                  <h3 className="mt-3 font-semibold">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
                  <p className="label mt-auto pt-4">{project.team}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section id="proof" aria-labelledby="proof-title" className="border-y border-line bg-panel py-24">
          <div className="page">
            <Heading id="proof-title" title="Verify it" note="Pick a claim to read the code or result behind it, then check it on GitHub." />
            <Explorer items={ordered.map((entry) => ({ ...entry, name: projects.find((project) => project.slug === entry.project)!.name }))} />
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="page grid gap-14 py-24 md:grid-cols-2">
          <div>
            <h2 id="about-title" className="font-display text-4xl sm:text-5xl">
              About
            </h2>
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="mt-5 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <p className="label mt-6 leading-relaxed">{profile.coursework}</p>
          </div>

          <dl>
            {setup.map((group) => (
              <div key={group.area} className="border-t border-line py-4">
                <dt className="label mb-2 !text-accent">{group.area}</dt>
                <dd>
                  {compounds.map(({ id, meaning }) => {
                    const names = group.skills.filter((skill) => skill.compound === id).map((skill) => skill.name);
                    if (!names.length) return null;
                    return (
                      <p key={id} className="text-sm leading-relaxed">
                        {names.join(", ")} <span className="label">({meaning})</span>
                      </p>
                    );
                  })}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className="border-t border-line py-16">
        <div className="page flex flex-wrap items-end justify-between gap-6">
          <p className="font-display text-4xl sm:text-5xl">Let&apos;s talk.</p>
          <p className="flex flex-wrap gap-6 font-mono text-sm">
            {profile.links.map((link) => (
              <a key={link.label} className="link" href={link.href}>
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
