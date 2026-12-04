import { TalkToSalesSection } from "@/components/marketing/talk-to-sales-section";
import { HOME } from "@/constants/text-pack";

type CtaSectionProps = {
  title?: string;
  description?: string;
  className?: string;
};

/**
 * Closing call to action for public pages: the shared red band
 * (TalkToSalesSection) with the approved final headline and both routes.
 */
export function CtaSection({
  title = HOME.final.headline,
  description = HOME.final.body,
  className,
}: CtaSectionProps) {
  return (
    <TalkToSalesSection
      id="page-cta"
      title={title}
      description={description}
      className={className}
    />
  );
}
