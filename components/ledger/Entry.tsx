import type { Evidence } from "@/content/evidence";

const kinds = { code: "Source code", result: "Published result" };

export function Entry({ entry, number }: { entry: Evidence; number: number }) {
  const { claim, proof } = entry;

  return (
    <li className="border-t border-line">
      <details id={entry.id} className="entry">
        <summary className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 py-4 sm:grid-cols-[2.25rem_1fr_auto]">
          <span className="label">{String(number).padStart(2, "0")}</span>
          <span className="text-lg leading-snug">{claim}</span>
          <span className="open-mark label col-start-2 mt-2 justify-self-start border border-line px-2 py-1 sm:col-start-3 sm:mt-0">
            {kinds[proof.kind]}
          </span>
        </summary>

        <figure className="mb-5 border border-line bg-panel sm:ml-12">
          <figcaption className="label flex flex-wrap justify-between gap-2 border-b border-line px-3 py-2">
            <span>
              {proof.path}, lines {proof.from} to {proof.to}
            </span>
            <a className="link" href={proof.href} target="_blank" rel="noreferrer">
              Check it on GitHub at {proof.commit}
            </a>
          </figcaption>
          <pre className="overflow-x-auto py-3 pr-3 font-mono text-xs leading-relaxed">
            <code className="code" style={{ "--start": proof.from - 1 } as React.CSSProperties}>
              {proof.code.split("\n").map((line, index) => (
                <span key={index}>{line || " "}</span>
              ))}
            </code>
          </pre>
          {proof.note && <p className="border-t border-line px-3 py-2 text-sm text-muted">{proof.note}</p>}
        </figure>
      </details>
    </li>
  );
}
