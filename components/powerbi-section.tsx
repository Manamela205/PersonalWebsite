"use client";

import { BarChart3, ExternalLink } from "lucide-react";

const powerBiUrl =
  "https://app.powerbi.com/reportEmbed?reportId=c46b035e-6916-46ed-b3f6-80a6bf8676d3&autoAuth=true&ctid=0c13d8b9-62bd-4461-a7d9-e39161b71509&actionBarEnabled=true&reportCopilotInEmbed=true";

export function PowerBISection() {
  return (
    <section id="powerbi" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium tracking-widest text-accent uppercase">
          Power BI
        </div>
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Interactive Data Dashboard
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Explore the report online with interactive visuals and filters.
            </p>
          </div>
          <a
            href={powerBiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted"
          >
            <ExternalLink className="h-4 w-4" />
            Open in Power BI
          </a>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <div className="rounded-lg bg-accent/10 p-2">
              <BarChart3 className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Power BI Report</h3>
              <p className="text-xs text-muted-foreground">Interactive Microsoft Power BI dashboard</p>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full bg-secondary/30">
            <iframe
              src={powerBiUrl}
              title="Interactive Power BI dashboard"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          If the report requires sign-in, use the “Open in Power BI” button. For public website embedding, publish the report using Power BI&apos;s “Embed in a website or portal” option.
        </p>
      </div>
    </section>
  );
}
