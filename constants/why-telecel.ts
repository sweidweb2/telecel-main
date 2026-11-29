import { HOME } from "@/constants/text-pack";

/** Homepage "Why Telecel Global" reasons (approved text pack). */
export const DIFFERENTIATORS = HOME.why.items.map((item) => ({
  title: item.title,
  body: item.copy,
}));

/** Leadership profiles — supplied by the leadership workstream. */
export type Leader = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
};
export const LEADERS: readonly Leader[] = [];
