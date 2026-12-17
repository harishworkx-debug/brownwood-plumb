import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Section } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { CTABanner } from "@/components/site/CTABanner";
import { locationGroups } from "@/data/directoryLocations";
const BASE_URL = "https://www.mwebbplumbingco.com";

export const Route = createFileRoute("/locations/$group")({
  loader: ({ params }) => {
    const group = locationGroups.find((g) => g.slug === params.group);
    if (!group) throw notFound();
    return { group };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.group
      ? `${loaderData.group.title} | Locations | M. Webb Plumbing Co.`
      : "Locations | M. Webb Plumbing Co.";
    const slug = loaderData?.group?.slug || "";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: `Browse ${loaderData?.group?.title || "locations"} in our directory.`,
        },
        { property: "og:url", content: `${BASE_URL}/locations/${slug}` },
      ],
      links: [{ rel: "canonical", href: `${BASE_URL}/locations/${slug}` }],
    };
  },
  component: LocationGroupPage,
});

function LocationGroupPage() {
  const { group } = Route.useLoaderData();

  return (
    <>
      <section className="relative overflow-hidden gradient-hero pb-16 pt-20 text-primary-foreground md:pt-28">
        <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
          <Reveal>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Location Groups
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight md:text-5xl">
              {group.title}
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/75">
              Showing {group.items.length} locations in group {group.range}.
            </p>
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {group.items.map((item) => (
            <a
              key={item.url}
              href={item.url}
              className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition hover:border-brand/40 hover:text-brand-deep"
            >
              <span>{item.label}</span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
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
