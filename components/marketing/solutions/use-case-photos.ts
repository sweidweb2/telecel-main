import type { UseCaseSlug } from "@/constants/text-pack";

/**
 * Unsplash photography (Unsplash licence) for each use case, as used on the
 * solution pages' related-use-case cards. Append Unsplash sizing params.
 */
export const USE_CASE_PHOTOS: Record<
  UseCaseSlug,
  { src: string; position?: string }
> = {
  // earth-at-night city lights from orbit
  "grow-international-revenue": {
    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    position: "50% 70%",
  },
  // laptop and phone in use at a café table
  "modernize-customer-engagement": {
    src: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
  },
  // padlock resting on a backlit keyboard
  "secure-messaging-traffic": {
    src: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7",
  },
  // aircraft wing above the clouds
  "scale-across-markets": {
    src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
  },
  // cabled server racks in a dark data centre
  "build-resilient-infrastructure": {
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
  },
  // tap-to-pay with a phone at a shop counter
  "launch-new-digital-services": {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
  },
};
