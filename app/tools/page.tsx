"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  CalendarClock,
  Camera,
  ClipboardList,
  Mail,
  Plus,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import CTAbanner from "../Components/CTAbanner";
import Navbar from "../Components/Shared/Navbar";
import PageHero from "../Components/PageHero";
import Tag from "../Components/Tag";

type Category = "Calculators" | "Marketing" | "Productivity";

interface Tool {
  title: string;
  desc: string;
  category: Category;
  icon: LucideIcon;
  /** Add the route (or URL) once a tool is live. Without it the card shows "Coming soon". */
  href?: string;
}

const CATEGORIES: Category[] = ["Calculators", "Marketing", "Productivity"];

// Edit this list to add, remove or launch tools. Example entries below are placeholders.
const TOOLS: Tool[] = [
  {
    title: "Mortgage Payment Calculator",
    desc: "Estimate monthly payments, total interest and the full cost of a loan in seconds.",
    category: "Calculators",
    icon: Calculator,
  },
  {
    title: "Rental Yield Calculator",
    desc: "Work out the gross and net rental yield on an investment property before you make an offer.",
    category: "Calculators",
    icon: TrendingUp,
  },
  {
    title: "Listing Photo Shot List",
    desc: "A room-by-room checklist so every listing is photographed in a way that gets enquiries.",
    category: "Marketing",
    icon: Camera,
  },
  {
    title: "Open House Follow-Up Templates",
    desc: "Ready-to-send emails for visitors after an open house, so no warm lead goes cold.",
    category: "Marketing",
    icon: Mail,
  },
  {
    title: "Property Comparison Sheet",
    desc: "Compare properties side by side on price, size, location and features to help buyers decide.",
    category: "Productivity",
    icon: ClipboardList,
  },
  {
    title: "Showing Schedule Planner",
    desc: "Plan a day of viewings in the right order, with time for travel between properties.",
    category: "Productivity",
    icon: CalendarClock,
  },
];

function StatusBadge({ live }: { live: boolean }) {
  return (
    <span
      className={`rounded-full border px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider ${
        live
          ? "border-accent/30 bg-accent/15 text-accent"
          : "border-border bg-surface text-muted"
      }`}
    >
      {live ? "Free" : "Coming soon"}
    </span>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  const { title, desc, category, icon: Icon, href } = tool;
  const live = Boolean(href);

  const inner = (
    <div className="flex h-full flex-col rounded-xl border border-border bg-bg p-8 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent group-hover:shadow-xl group-hover:shadow-black/[0.05]">
      <div className="mb-6 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-fg text-bg transition-colors duration-300 group-hover:bg-accent">
          <Icon size={20} />
        </div>
        <StatusBadge live={live} />
      </div>

      <h2 className="font-display text-xl font-semibold text-fg">{title}</h2>
      <p className="mb-6 mt-2 flex-1 text-[0.9rem] leading-[1.7] text-muted">
        {desc}
      </p>

      <div className="flex items-center justify-between">
        <Tag>{category}</Tag>
        {live ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-fg">
            Open tool
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </span>
        ) : (
          <span className="text-xs font-semibold text-muted/70">
            In development
          </span>
        )}
      </div>
    </div>
  );

  return href ? (
    <Link href={href} className="tool-card group block">
      {inner}
    </Link>
  ) : (
    <div className="tool-card group">{inner}</div>
  );
}

const ToolsPage = () => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<"All" | Category>("All");

  const visible = useMemo(
    () =>
      active === "All" ? TOOLS : TOOLS.filter((t) => t.category === active),
    [active],
  );

  // Replay the staggered reveal whenever the filter changes
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tool-card",
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" },
      );
    }, ref);
    return () => ctx.revert();
  }, [active]);

  return (
    <>
      <Navbar />
      <main ref={ref} className="pt-[68px]">
        <PageHero
          eyebrow="Tools"
          title="Free tools for"
          titleAccent="real estate professionals."
          description="Simple, focused tools for agents, brokers and property managers, built to save time on everyday real estate work."
          ctaLabel="Request a Tool"
          ctaHref="/contact"
        />

        <section className="py-32">
          <div className="mx-auto max-w-[1200px] px-8">
            {/* Filters */}
            <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter tools by category"
              >
                {(["All", ...CATEGORIES] as const).map((cat) => {
                  const on = active === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(cat)}
                      className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg ${
                        on
                          ? "border-fg bg-fg text-bg"
                          : "border-border bg-bg text-muted hover:border-fg hover:text-fg"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-muted" aria-live="polite">
                {visible.length} {visible.length === 1 ? "tool" : "tools"}
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((tool) => (
                <ToolCard key={tool.title} tool={tool} />
              ))}

              {/* Request card: full-width row at the end of the grid */}
              <Link
                href="/contact"
                className="tool-card group block md:col-span-2 lg:col-span-3"
              >
                <div className="flex flex-col items-center gap-5 rounded-xl border-2 border-dashed border-border p-8 text-center transition-colors duration-300 group-hover:border-accent group-hover:bg-surface sm:flex-row sm:gap-6 sm:text-left">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-border text-fg transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                    <Plus size={20} />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-xl font-semibold text-fg">
                      Missing a tool?
                    </h2>
                    <p className="mt-1 text-[0.9rem] leading-[1.7] text-muted">
                      Tell me what would save you time and I&apos;ll consider
                      building it.
                    </p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="hidden text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
                  />
                </div>
              </Link>
            </div>
          </div>
        </section>

        <CTAbanner
          title="Need a tool built for your agency?"
          description="I build custom web tools, dashboards and automations around how your business actually works."
          primaryLabel="Talk About Your Idea"
          primaryHref="/contact"
        />
      </main>
      {/* <Footer /> */}
    </>
  );
};

export default ToolsPage;
