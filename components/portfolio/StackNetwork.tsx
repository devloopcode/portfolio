"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

type Group = { group: string; items: string[] };

const CYCLE_MS = 3200;

/** Visual order that scatters each category evenly over the panel, so edges fan out. */
const spread = (g: number, i: number, count: number) => Math.round(((i + 0.5) / count) * 1000) + g;

/**
 * The stack as a small neural network: category nodes on the left, tools on the
 * right, and signals running along the edges of the active category.
 * Below `lg` there is no room for edges, so it becomes a plain grouped list.
 */
export default function StackNetwork({ groups }: { groups: Group[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  /** SVG path data, by group then by tool. */
  const [edges, setEdges] = useState<string[][]>([]);

  // Measure edges whenever the layout (or a late-loading font) changes sizes
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const nodes = Array.from(box.querySelectorAll<HTMLElement>("[data-node]"));
    const lists = Array.from(box.querySelectorAll<HTMLElement>("[data-tools]"));

    const measure = () => {
      const o = box.getBoundingClientRect();
      setEdges(
        nodes.map((node, g) => {
          const n = node.getBoundingClientRect();
          if (!n.width) return []; // hidden on small screens
          const x1 = n.right - o.left;
          const y1 = n.top + n.height / 2 - o.top;
          return Array.from(lists[g].children, (chip) => {
            const c = chip.getBoundingClientRect();
            const x2 = c.left - o.left;
            const y2 = c.top + c.height / 2 - o.top;
            const bend = Math.max(40, (x2 - x1) * 0.5);
            return `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`;
          });
        }),
      );
    };

    const ro = new ResizeObserver(measure);
    ro.observe(box);
    lists.forEach((l) => Array.from(l.children).forEach((chip) => ro.observe(chip)));
    return () => ro.disconnect();
  }, []);

  // Tour the categories while on screen, until the visitor takes over
  useEffect(() => {
    const box = boxRef.current;
    if (!box || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (entry.isIntersecting) {
          timer = setInterval(() => setActive((a) => (a + 1) % groups.length), CYCLE_MS);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(box);
    return () => {
      clearInterval(timer);
      io.disconnect();
    };
  }, [touched, groups.length]);

  const select = (g: number) => {
    setTouched(true);
    setActive(g);
  };

  return (
    <div ref={boxRef} data-reveal className="stack-net" onPointerEnter={() => setTouched(true)}>
      <svg aria-hidden="true" className="stack-edges">
        <g key={active}>
          {edges[active]?.map((d, i) => (
            <g key={i} style={{ "--e": i } as CSSProperties}>
              <path d={d} pathLength={1} className="stack-edge" />
              <path d={d} pathLength={1} className="stack-pulse" />
            </g>
          ))}
        </g>
      </svg>

      <div role="group" aria-label="Highlight a category" className="stack-nodes">
        {groups.map((s, g) => (
          <button
            key={s.group}
            type="button"
            data-node
            aria-pressed={g === active}
            onClick={() => select(g)}
            onFocus={() => select(g)}
            onPointerEnter={(e) => e.pointerType === "mouse" && select(g)}
            className="stack-node"
          >
            <span>{s.group}</span>
            <span className="stack-count" aria-hidden="true">
              {String(s.items.length).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      <div className="stack-tools">
        {groups.map((s, g) => (
          <div key={s.group} className="stack-group" data-active={g === active}>
            <h3 className="stack-heading">{s.group}</h3>
            <ul data-tools aria-label={s.group} className="stack-list">
              {s.items.map((t, i) => (
                <li
                  key={t}
                  style={{ "--e": i, "--spread": spread(g, i, s.items.length) } as CSSProperties}
                  className="stack-tool"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
