import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, ArrowRight } from "lucide-react";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CTABanner } from "@/components/site/CTABanner";
import { locationGroups } from "@/data/directoryLocations";
const BASE_URL = "https://www.mwebbplumbingco.com";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "Locations Directory | M. Webb Plumbing Co." },
      {
        name: "description",
        content: "Browse our alphabetical locations directory by city group.",
      },
      { property: "og:url", content: `${BASE_URL}/locations` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/locations` }],
  }),
  component: LocationsIndexPage,
});

function LocationsIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden gradient-hero pb-20 pt-20 text-primary-foreground md:pt-28">
        <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
              Locations Directory
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight md:text-6xl">
              Browse Locations by <span className="text-gradient-brand">City Group</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">
              Select an alphabetical group below to view the locations in that range.
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locationGroups.map((group) => (
            <Link
              key={group.slug}
              to="/locations/$group"
              params={{ group: group.slug }}
              className="group flex items-center justify-between rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand-deep">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {group.title}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {group.items.length} locations
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-brand-deep transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </Section>

      <CTABanner
        title="Need Plumbing Help in Brownwood, TX?"
        subtitle="Call M. Webb Plumbing Co. for fast, reliable local service."
      />
      <div className="h-24" />
    </>
  );
}
