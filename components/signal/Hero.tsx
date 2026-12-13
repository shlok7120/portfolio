"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Node = { slug: string; name: string; metric: string; note: string };

// Where each project sits around the portrait, and the trace that joins it to the person
const slots = [
  { place: "left-[2%] top-[24%]", trace: "M22 31 H31 L37 37 H43", depth: 14 },
  { place: "left-[4%] top-[52%]", trace: "M25 59 H33 L39 53 H44", depth: 22 },
  { place: "right-[2%] top-[20%]", trace: "M78 27 H69 L63 34 H57", depth: 18 },
  { place: "right-[4%] top-[47%]", trace: "M75 54 H67 L61 48 H56", depth: 12 },
];

const drift = (depth: number) => ({
  translate: `calc(var(--mx, 0) * ${depth}px) calc(var(--my, 0) * ${depth}px)`,
});

export function Hero({ first, last, nodes, children }: { first: string; last: string; nodes: Node[]; children: React.ReactNode }) {
  const [active, setActive] = useState<number | null>(null);

  // Layers move at different depths, so nothing is ever drawn over the photograph
  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--my", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };

  return (
    <div onPointerMove={follow} className="stage relative">
      <h1 aria-label={`${first} ${last}`} className="contents">
        <span aria-hidden className="giant giant-back" style={drift(-26)}>
          {first}
        </span>
        <span aria-hidden className="giant giant-front" style={drift(30)}>
          {last}
        </span>
      </h1>

      <div className="person" style={drift(8)}>
        <Image src="/shlok-cut.webp" alt={`${first} ${last}, smiling, hands in pockets`} fill priority sizes="(min-width: 768px) 24rem, 80vw" className="object-contain object-bottom" />
      </div>

      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full lg:block">
        {slots.slice(0, nodes.length).map((slot, index) => (
          <path key={slot.trace} d={slot.trace} vectorEffect="non-scaling-stroke" className={active === index ? "trace trace-on" : "trace"} />
        ))}
      </svg>

      <ul className="nodes">
        {nodes.map((node, index) => (
          <li key={node.slug} className={`node-slot ${slots[index].place}`} style={drift(slots[index].depth)}>
            <Link
              href={`/projects/${node.slug}`}
              className="node"
              onPointerEnter={() => setActive(index)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
            >
              <span className="block text-xl font-semibold text-accent">{node.metric}</span>
              <span className="mt-1 block text-sm">{node.name}</span>
              <span className="label mt-1 block">{node.note}</span>
            </Link>
          </li>
        ))}
      </ul>

      {children}
    </div>
  );
}
