/**
 * PLACEHOLDER testimonials for layout and design review only. The people,
 * companies, quotes and the customer count are invented. The section that
 * shows them renders only where held content is shown (dev and staging,
 * see `showHeld`), so none of this reaches production. Replace with
 * cleared, real testimonials before turning it on.
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Star rating out of five. */
  rating: number;
};

export const TESTIMONIALS_SECTION = {
  eyebrow: "Testimonials",
  /** Rendered as: lead, accent (red), middle, muted tail. */
  headline: {
    lead: "Everything",
    accent: "you need",
    middle: "to know about our happy",
    muted: "customers",
  },
  proof: { value: "5k+", label: "Happy customers" },
} as const;

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "One partner for connectivity, cloud and security changed how fast we can open new markets. New sites go live on the same policies from day one.",
    name: "Amara Okafor",
    role: "Head of Network Operations",
    company: "Northgate Logistics",
    rating: 5,
  },
  {
    quote:
      "Their team understands operator realities. Messaging traffic is cleaner, routing is clearer, and every incident has a single owner.",
    name: "Daniel Mensah",
    role: "CTO",
    company: "Coastline Mobile",
    rating: 5,
  },
  {
    quote:
      "We moved our branches to managed SD-WAN in waves without a single unplanned outage. The planning was as good as the delivery.",
    name: "Leila Haddad",
    role: "Director of IT",
    company: "Meridian Retail Group",
    rating: 5,
  },
];
