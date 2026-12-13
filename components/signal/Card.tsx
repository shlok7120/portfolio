"use client";

import Link from "next/link";

export function Card({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="card"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
      }}
    >
      {children}
    </Link>
  );
}
