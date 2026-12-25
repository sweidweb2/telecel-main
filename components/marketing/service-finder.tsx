"use client";

import { useRef, useState } from "react";

import { ArrowUpRight, Search, X } from "lucide-react";

type Entry = { name: string; href: string; pillar: string };

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/centers?/g, "centre")
    .replace(/[^a-z0-9]/g, "");
}

export function ServiceFinder({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  const results = words.length
    ? entries.filter((entry) =>
        words.every((word) =>
          normalize(entry.name + " " + entry.pillar).includes(word),
        ),
      )
    : [];
  function clear() {
    setQuery("");
    input.current?.focus();
  }
  return (
    <search
      className="service-finder"
      aria-label="Service catalogue"
      onKeyDown={(event) => {
        if (event.key === "Escape") clear();
      }}
    >
      <div>
        <Search size={20} aria-hidden="true" />
        <input
          ref={input}
          type="text"
          aria-label="Search services"
          placeholder="Search services"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={clear}>
            <X size={18} />
          </button>
        )}
      </div>
      <p role="status">
        {query.trim()
          ? results.length
            ? results.length + (results.length === 1 ? " service" : " services")
            : "No matches. Try another service name or browse the five areas below."
          : ""}
      </p>
      {results.length > 0 && (
        <ul>
          {results.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                data-track="service_card_click"
                data-track-label={item.name}
              >
                <span>
                  {item.name}
                  <small>{item.pillar}</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </search>
  );
}
