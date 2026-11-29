import { HOME } from "@/constants/text-pack";

/**
 * Connect → Optimize sequence (approved text pack: "From complexity to
 * execution."). Single source for rail copy and nav anchors.
 */
export const PLATFORM_STAGES = HOME.delivery.steps.map((step) => ({
  key: step.key,
  title: step.title,
  summary: step.copy,
}));

export type PlatformStage = (typeof PLATFORM_STAGES)[number];

/** In-page platform flow anchors for the public nav (`/platform#connect`, …). */
export const PLATFORM_FLOW_LINKS = PLATFORM_STAGES.map((stage) => ({
  id: stage.key,
  label: stage.title,
}));
