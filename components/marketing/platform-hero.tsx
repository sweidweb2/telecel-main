import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CTAS } from "@/constants/site-nav";
import { PLATFORM } from "@/constants/text-pack";

import heroImage from "@/public/images/marketing/platform-hero.webp";

type PlatformHeroProps = {
  titleId: string;
};

/**
 * Platform hero: isometric five-layer stack over a dotted globe. The artwork
 * is light by design, so the section keeps light colours in dark mode too.
 * Copy sits in the artwork's open space on the left; on mobile it stacks
 * above a crop of the stack.
 */
export function PlatformHero({ titleId }: PlatformHeroProps) {
  return (
    <section
      aria-labelledby={titleId}
      className="relative flex flex-col overflow-hidden border-b bg-gradient-to-b from-[#f2efee] to-white text-[#171717]"
    >
      <div
        aria-hidden="true"
        className="relative order-2 aspect-[5/4] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto"
      >
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[80%_center] lg:object-right"
        />
        {/* Keeps the copy readable where the globe dots reach under it. */}
        <div className="absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#f3f1ef] via-[#f3f1ef]/80 to-transparent lg:block" />
      </div>

      <Container className="relative z-10 order-1 flex flex-col justify-center pt-10 pb-4 sm:pt-14 lg:min-h-[clamp(560px,46vw,780px)] lg:py-20">
        <div className="flex max-w-[480px] flex-col gap-6 xl:max-w-[520px]">
          <p className="text-[13px] font-semibold tracking-[0.16em] text-[#c81a1c] uppercase">
            {PLATFORM.title}
          </p>
          <h1
            id={titleId}
            className="font-heading text-[length:clamp(2.25rem,4.4vw,4rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance"
          >
            {PLATFORM.headline}
          </h1>
          <p className="max-w-[44ch] text-base leading-[1.65] text-[#5c5c58] sm:text-[17px]">
            {PLATFORM.body}
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={SITE_CTAS.talkToSales.href}
              className="group inline-flex h-[54px] items-center justify-between gap-3 rounded-full bg-[#111111] pr-2 pl-6 text-[15px] font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#e32526] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:justify-center"
            >
              {SITE_CTAS.talkToSales.label}
              <span
                aria-hidden="true"
                className="inline-flex size-[38px] items-center justify-center rounded-full bg-white text-[#111111]"
              >
                <ArrowUpRightIcon className="size-[17px] stroke-2 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
              </span>
            </Link>
            <Link
              href={SITE_CTAS.requestDemo.href}
              className="inline-flex h-[54px] items-center justify-center rounded-full border border-[#171717]/25 px-6 text-[15px] font-medium whitespace-nowrap transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              {SITE_CTAS.requestDemo.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
