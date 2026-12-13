import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Demo } from "@/components/demos/Demo";
import { Entry } from "@/components/ledger/Entry";
import { BarChart } from "@/components/ui/BarChart";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { PipelineDiagram } from "@/components/ui/PipelineDiagram";
import { TraceList } from "@/components/ui/TraceList";
import { evidence } from "@/content/evidence";
import { getProject, projects } from "@/content/projects";

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display mb-5 text-3xl">{children}</h2>;
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const proofs = evidence.filter((entry) => entry.project === project.slug);

  return (
    <main className="page space-y-16 pb-24 pt-10">
      <header>
        <Link href="/" className="link font-mono text-sm">
          Back to all work
        </Link>
        <h1 className="font-display mt-8 text-4xl sm:text-6xl">{project.name}</h1>
        <p className="mt-4 max-w-2xl text-xl text-muted">{project.tagline}</p>
        <p className="label mt-4">
          {project.team} · {project.date}
        </p>
        {project.role && <p className="mt-2 max-w-2xl">{project.role}</p>}
        {project.links.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-5 font-mono text-sm">
            {project.links.map((link) => (
              <a key={link.href} className="link" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </p>
        )}
      </header>

      <dl className="grid grid-cols-2 gap-x-6 sm:grid-cols-4">
        {project.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-line py-3">
            <dt className="label">{stat.label}</dt>
            <dd className="font-display text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section>
        <Heading>The problem</Heading>
        <p className="max-w-2xl leading-relaxed">{project.problem}</p>
      </section>

      <section>
        <Heading>What was built</Heading>
        <ul className="max-w-2xl list-disc space-y-3 pl-5 leading-relaxed">
          {project.build.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {proofs.length > 0 && (
        <section>
          <Heading>Proof</Heading>
          <ol>
            {proofs.map((entry, index) => (
              <Entry key={entry.id} entry={entry} number={index + 1} />
            ))}
          </ol>
        </section>
      )}

      {project.demo && (
        <section>
          <Heading>Try it</Heading>
          <div className="border border-line p-5 sm:p-7">
            <Demo name={project.demo} />
          </div>
        </section>
      )}

      {project.pipeline && (
        <section>
          <PipelineDiagram pipeline={project.pipeline} />
        </section>
      )}

      {(project.comparison || project.media || project.trace) && (
        <section className="space-y-8">
          <Heading>Output</Heading>
          {project.comparison && <CompareSlider comparison={project.comparison} />}
          {project.media?.map((item) => (
            <figure key={item.src}>
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} className="border border-line" />
              <figcaption className="mt-2 text-sm text-muted">{item.caption}</figcaption>
            </figure>
          ))}
          {project.trace && <TraceList trace={project.trace} />}
        </section>
      )}

      {project.charts.length > 0 && (
        <section className="space-y-10">
          <Heading>Measurements</Heading>
          {project.charts.map((chart) => (
            <BarChart key={chart.title} chart={chart} />
          ))}
        </section>
      )}

      {project.incidents.length > 0 && (
        <section>
          <Heading>What broke</Heading>
          {project.incidents.map((incident) => (
            <article key={incident.title} className="border-t border-line py-5">
              <h3 className="font-medium">{incident.title}</h3>
              <p className="mt-2 max-w-2xl text-muted">{incident.happened}</p>
              <p className="mt-2 max-w-2xl">{incident.fix}</p>
            </article>
          ))}
        </section>
      )}

      {project.notes.length > 0 && (
        <section>
          <Heading>Limits</Heading>
          <ul className="max-w-2xl list-disc space-y-2 pl-5 text-muted">
            {project.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="border-t border-line pt-6">
        <p className="label">{project.stack.join(" · ")}</p>
        <p className="mt-6">
          Next:{" "}
          <Link className="link" href={`/projects/${next.slug}`}>
            {next.name}
          </Link>
        </p>
      </footer>
    </main>
  );
}
