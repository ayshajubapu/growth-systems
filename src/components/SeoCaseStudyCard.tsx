import { useEffect } from "react";
import { trackEvent } from "@/lib/tracking";

export type SeoCaseStudyData = {
  industry: string;
  clientLabel: string;
  challenge: string;
  baseline: string;
  strategy: string[];
  reportingPeriod: string;
  organicTraffic?: {
    clicks?: string;
    impressions?: string;
    keywordPositions?: string;
  };
  gbpPerformance?: {
    viewsOrImpressions?: string;
    callsOrDirections?: string;
  };
  qualifiedEnquiries?: string;
  screenshots?: {
    beforeSrc?: string;
    beforeAlt?: string;
    afterSrc?: string;
    afterAlt?: string;
  };
};

type Props = {
  study?: SeoCaseStudyData | null;
  pagePath: string;
  serviceName: string;
};

/**
 * Reusable SEO Case Study component (Phase 12).
 * Renders only verified client data; hides completely when no verified study is provided.
 */
const SeoCaseStudyCard = ({ study, pagePath, serviceName }: Props) => {
  useEffect(() => {
    if (study) {
      trackEvent("case_study_view", {
        page: pagePath,
        service: serviceName,
        label: study.clientLabel,
      });
    }
  }, [study, pagePath, serviceName]);

  if (!study) return null;

  return (
    <section className="rounded-xl border border-border bg-surface/30 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
            {study.industry}
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mt-1">
            {study.clientLabel}
          </h3>
        </div>
        <span className="text-xs text-muted-foreground">
          Reporting period: {study.reportingPeriod}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 text-sm text-muted-foreground">
        <div>
          <strong className="block text-foreground mb-1">Challenge</strong>
          <p className="leading-relaxed">{study.challenge}</p>
        </div>
        <div>
          <strong className="block text-foreground mb-1">Starting Baseline</strong>
          <p className="leading-relaxed">{study.baseline}</p>
        </div>
      </div>

      {study.strategy.length > 0 && (
        <div className="text-sm text-muted-foreground">
          <strong className="block text-foreground mb-2">Strategy Executed</strong>
          <ul className="list-disc pl-5 space-y-1">
            {study.strategy.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {(study.organicTraffic || study.gbpPerformance || study.qualifiedEnquiries) && (
        <div className="grid gap-4 sm:grid-cols-3 pt-2 border-t border-border/60">
          {study.organicTraffic && (
            <div className="rounded-lg border border-border/70 p-4">
              <span className="text-[11px] uppercase tracking-wider text-accent font-semibold">
                Organic Search (Visibility & Clicks)
              </span>
              {study.organicTraffic.impressions && (
                <p className="text-sm text-foreground mt-1">
                  Impressions: {study.organicTraffic.impressions}
                </p>
              )}
              {study.organicTraffic.clicks && (
                <p className="text-sm text-foreground">
                  Clicks: {study.organicTraffic.clicks}
                </p>
              )}
              {study.organicTraffic.keywordPositions && (
                <p className="text-xs text-muted-foreground mt-1">
                  Positions: {study.organicTraffic.keywordPositions}
                </p>
              )}
            </div>
          )}

          {study.gbpPerformance && (
            <div className="rounded-lg border border-border/70 p-4">
              <span className="text-[11px] uppercase tracking-wider text-accent font-semibold">
                Google Business Profile (Interactions)
              </span>
              {study.gbpPerformance.viewsOrImpressions && (
                <p className="text-sm text-foreground mt-1">
                  Views: {study.gbpPerformance.viewsOrImpressions}
                </p>
              )}
              {study.gbpPerformance.callsOrDirections && (
                <p className="text-sm text-foreground">
                  Calls / Directions: {study.gbpPerformance.callsOrDirections}
                </p>
              )}
            </div>
          )}

          {study.qualifiedEnquiries && (
            <div className="rounded-lg border border-border/70 p-4">
              <span className="text-[11px] uppercase tracking-wider text-accent font-semibold">
                Actual Leads
              </span>
              <p className="text-sm text-foreground mt-1">
                Qualified enquiries: {study.qualifiedEnquiries}
              </p>
            </div>
          )}
        </div>
      )}

      {study.screenshots && (study.screenshots.beforeSrc || study.screenshots.afterSrc) && (
        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          {study.screenshots.beforeSrc && (
            <figure>
              <img
                src={study.screenshots.beforeSrc}
                alt={study.screenshots.beforeAlt || "Before SEO optimisation"}
                width={800}
                height={500}
                loading="lazy"
                className="rounded-lg border border-border w-full h-auto"
              />
              <figcaption className="text-xs text-muted-foreground mt-1">Before</figcaption>
            </figure>
          )}
          {study.screenshots.afterSrc && (
            <figure>
              <img
                src={study.screenshots.afterSrc}
                alt={study.screenshots.afterAlt || "After SEO optimisation"}
                width={800}
                height={500}
                loading="lazy"
                className="rounded-lg border border-border w-full h-auto"
              />
              <figcaption className="text-xs text-muted-foreground mt-1">After</figcaption>
            </figure>
          )}
        </div>
      )}
    </section>
  );
};

export default SeoCaseStudyCard;
