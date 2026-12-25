"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { HomeContent } from "@/constants/page-content";
import {
  marketingSectionPath,
  USE_CASE_PAGES,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";

const targets = [
  "grow-international-revenue",
  "scale-across-markets",
  "build-resilient-infrastructure",
  "launch-new-digital-services",
  "modernize-customer-engagement",
] as const;

export function OutcomeList({
  items,
}: {
  items: HomeContent["outcomes"]["items"];
}) {
  const [expanded, setExpanded] = useState<number | null>(0);
  const [preview, setPreview] = useState<number | null>(null);
  return (
    <ol className="outcome-list" onPointerLeave={() => setPreview(null)}>
      {items.map((item, i) => {
        const slug = targets[i];
        const open = (preview ?? expanded) === i;
        const id = "outcome-" + slug;
        return (
          <li
            key={slug}
            onPointerEnter={(event) => {
              if (
                event.pointerType === "mouse" &&
                !event.currentTarget.parentElement?.matches(":focus-within")
              )
                setPreview(i);
            }}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => {
                setPreview(null);
                setExpanded(expanded === i ? null : i);
              }}
            >
              <span aria-hidden="true">0{i + 1}</span>
              {item.title}
              <Plus size={21} aria-hidden="true" />
            </button>
            <div id={id} hidden={!open}>
              <p>{item.copy}</p>
              <Link href={marketingSectionPath(ROUTES.useCases, slug)}>
                {USE_CASE_PAGES.find((page) => page.slug === slug)?.title}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
