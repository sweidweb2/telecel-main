import type { PillarSlug } from "@/constants/text-pack";

/**
 * Free Unsplash photos (Unsplash License, no attribution required), served
 * and resized by Unsplash's CDN, so `unoptimized`. Page: unsplash.com/photos/<id>.
 */
export const PILLAR_PHOTOS: Record<
  PillarSlug,
  { src: string; position?: string }
> = {
  // server-racks-in-data-center-klWUhr-wPJ8
  "cloud-data-centre": {
    src: "https://images.unsplash.com/photo-1506399558188-acca6f8cbf41",
  },
  // shallow-focus-photography-of-computer-codes-BfrQnKBulYQ
  cybersecurity: {
    src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
  },
  // a-smart-phone-sitting-next-to-a-wireless-security-camera-Wut0F41K9ZU
  "iot-digital-services": {
    src: "https://images.unsplash.com/photo-1713857297379-6fc26e70f581",
  },
  // a-tall-telecommunications-tower-with-many-antennas-against-blue-sky-jcrgaPcoxnM
  "network-enterprise-connectivity": {
    src: "https://images.unsplash.com/photo-1782055984204-43c6cdfb99b1",
    position: "50% 30%",
  },
  // women-wearing-headsets-in-workspace-mHusyBu4bxM
  "interactions-voice-messaging": {
    src: "https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c",
  },
};
