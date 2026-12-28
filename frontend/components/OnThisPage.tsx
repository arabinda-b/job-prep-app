"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/lesson";

export function OnThisPage({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    function update() {
      const passed = headings.filter((heading) => {
        const element = document.getElementById(heading.id);
        return element && element.getBoundingClientRect().top <= 140;
      });
      setActive(passed.at(-1)?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);

  return (
    <ul>
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className={[heading.problem ? "sub" : "", active === heading.id ? "on" : ""].join(" ")}
          >
            {heading.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
