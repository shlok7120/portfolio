"use client";

import { useState } from "react";
import type { Evidence } from "@/content/evidence";

type Item = Evidence & { name: string };

function Source({ item }: { item: Item }) {
  const { proof } = item;
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-paper">
      <figcaption className="label flex flex-wrap justify-between gap-2 border-b border-line bg-panel px-3 py-2">
        <span className="break-all">
          {proof.path} · {proof.from}–{proof.to}
        </span>
        <a className="link" href={proof.href} target="_blank" rel="noreferrer">
          GitHub @ {proof.commit}
        </a>
      </figcaption>
      <pre className="max-h-[60vh] overflow-auto py-3 pr-3 font-mono text-xs leading-relaxed">
        <code className="code" style={{ "--start": proof.from - 1 } as React.CSSProperties}>
          {proof.code.split("\n").map((line, index) => (
            <span key={index}>{line || " "}</span>
          ))}
        </code>
      </pre>
      {proof.note && <p className="border-t border-line px-3 py-2 text-sm text-muted">{proof.note}</p>}
    </figure>
  );
}

// Claims on the left, the source behind the chosen one on the right
export function Explorer({ items }: { items: Item[] }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <ol className="border-t border-line">
        {items.map((item, index) => (
          <li key={item.id} className="border-b border-line">
            <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className="claim">
              <span className="label">{item.name}</span>
              <span className="mt-1 block leading-snug">{item.claim}</span>
            </button>
            {selected === index && (
              <div className="pb-4 lg:hidden">
                <Source item={item} />
              </div>
            )}
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="hidden self-start lg:sticky lg:top-6 lg:block">
        <Source item={items[selected]} />
      </div>
    </div>
  );
}
