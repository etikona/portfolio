"use client";

// Self-hosted variable font (no external request, only the needed subsets are downloaded).
import "@fontsource-variable/manrope";
import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import HeroHouseLine from "./HouseLine";
// import HeroHouseLine from "./HeroHouseLine";

const EASE = [0.22, 1, 0.36, 1] as const;
// Scoped to the hero so the rest of the site keeps its own type system.
const headingFont = {
  fontFamily: "'Manrope Variable', 'Plus Jakarta Sans', sans-serif",
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const plainWords = ["Your", "Properties", "Deserve", "a"];
const markedWords = ["Better", "Website."];

/**
 * The $750 package, word for word, grouped into the five boxes around the house.
 * `pos` places each box beside the house from xl up; below that they sit in a grid.
 */
const OFFER_BOXES = [
  {
    items: ["Mobile-responsive design.", "Basic technical SEO setup."],
    pos: "xl:absolute xl:left-[60px] xl:top-[36px]",
    tilt: -0.8,
  },
  {
    items: ["Custom-designed homepage.", "Property listing management."],
    pos: "xl:absolute xl:right-[10px] xl:top-[66px]",
    tilt: 0.7,
  },
  {
    items: [
      "Individual property detail pages.",
      "Property search and filtering.",
    ],
    pos: "xl:absolute xl:right-[10px] xl:top-[236px]",
    tilt: -0.5,
  },
  {
    items: [
      "30 days of post-launch support.",
      "Enquiry forms and contact integration.",
    ],
    pos: "xl:absolute xl:left-[60px] xl:top-[372px]",
    tilt: 0.6,
  },
  {
    items: [
      "Google Analytics integration.",
      "Training on how to manage listings.",
    ],
    pos: "xl:absolute xl:-left-6 xl:top-[245px]",
    tilt: -0.7,
  },
];

/** A box that draws its own outline, then fades its text in. Appears only after the house is drawn, then stays. */
function OfferBox({
  items,
  order,
  show,
  tilt,
  className = "",
}: {
  items: string[];
  order: number;
  show: boolean;
  tilt: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const delay = order * 0.3;

  return (
    <motion.div
      style={{ rotate: tilt }}
      whileHover={reduce ? undefined : { y: -4, rotate: 0 }}
      transition={{ duration: 0.25 }}
      className={`relative w-full xl:w-max ${className}`}
    >
      {/* Accent offset shadow + paper fill */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[18px] bg-accent/45"
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 0.5, delay: delay + 0.45 }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-[18px] bg-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 0.4, delay: delay + 0.3 }}
      />
      {/* Outline that is drawn in, like the house */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full overflow-visible text-fg"
      >
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="18"
          ry="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: show ? 1 : 0 }}
          transition={{
            duration: reduce ? 0 : 0.85,
            delay: reduce ? 0 : delay,
            ease: EASE,
          }}
        />
      </svg>

      <motion.ul
        style={headingFont}
        className="relative space-y-1.5 px-5 py-4 text-[0.86rem] font-semibold leading-snug text-fg"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: show ? 1 : 0, y: show ? 0 : 6 }}
        transition={{
          duration: reduce ? 0 : 0.5,
          delay: reduce ? 0 : delay + 0.5,
        }}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";

  // The offer boxes wait for the house to finish drawing.
  const [drawn, setDrawn] = useState(false);
  const onDrawn = useCallback(() => setDrawn(true), []);
  // Safety net: never leave the offer hidden if the drawing animation can't complete.
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 8000);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative isolate overflow-hidden bg-bg"
    >
      {/* Soft haze from the theme: border tone on the left, accent sweeping in from the lower right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 0% 25%, color-mix(in srgb, var(--border) 90%, transparent), transparent 70%), radial-gradient(65% 55% at 100% 80%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-40 bottom-0 -z-10 h-[460px] w-[460px] rounded-full bg-accent/15 blur-[120px]"
        animate={reduce ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-8 pb-16 pt-32 text-center lg:pt-36">
        {/* ── Copy ── */}
        <motion.div
          variants={container}
          initial={initial}
          animate="show"
          className="flex w-full flex-col items-center"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 text-[0.75rem] font-bold uppercase tracking-[0.18em] text-muted"
          >
            Real Estate Website Design &amp; Development
          </motion.p>

          <h1
            aria-label="Your Properties Deserve a Better Website."
            style={headingFont}
            className="isolate mb-7 max-w-[62rem] text-balance text-[clamp(2.6rem,6vw,4.9rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-fg"
          >
            {plainWords.map((word) => (
              <motion.span
                key={word}
                aria-hidden="true"
                variants={fadeUp}
                className="mr-[0.24em] inline-block"
              >
                {word}
              </motion.span>
            ))}
            {markedWords.map((word, i) => (
              <motion.span
                key={word}
                aria-hidden="true"
                variants={fadeUp}
                className="relative mr-[0.24em] inline-block"
              >
                {/* Accent highlighter stroke that draws in behind the word */}
                <motion.span
                  className="absolute inset-x-[-0.06em] bottom-[0.04em] -z-10 h-[0.4em] origin-left rounded-[0.12em] bg-accent/30"
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.75 + i * 0.15,
                    ease: EASE,
                  }}
                />
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Two-tone subheading */}
          <motion.p
            variants={fadeUp}
            style={headingFont}
            className="mb-9 max-w-[48rem] text-[clamp(1.1rem,2vw,1.4rem)] font-medium leading-[1.4] tracking-[-0.01em]"
          >
            <span className="block text-fg">
              A professionally designed website that showcases your listings,
            </span>
            <span className="block text-balance text-muted/70">
              helps buyers find their ideal property, and turns property
              searches into enquiries.
            </span>
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
          >
            <motion.a
              href="/contact"
              whileHover={reduce ? undefined : { y: -3 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-3 rounded-full bg-fg py-2 pl-7 pr-2 text-[0.95rem] font-bold text-bg shadow-xl shadow-fg/25 transition-shadow duration-300 hover:shadow-accent/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg"
            >
              Get Your Website
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-bg transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight size={18} strokeWidth={2.4} />
              </span>
            </motion.a>

            <a
              href="#case-study"
              className="group inline-flex items-center gap-2 text-[0.95rem] font-bold text-fg underline-offset-[6px] decoration-accent decoration-2 transition-colors hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg"
            >
              Explore Projects
              <ArrowDown
                size={16}
                strokeWidth={2.4}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
          </motion.div>

          {/* Price: visible straight away, the boxes below show what it covers */}
          <motion.p
            variants={fadeUp}
            style={headingFont}
            className="mt-9 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1"
          >
            <span className="text-[0.98rem] font-bold text-fg">
              Complete Real Estate Website
            </span>
            <span className="relative isolate text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] text-fg">
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.08em] bottom-[0.06em] -z-10 h-[0.36em] rounded-[0.1em] bg-accent/30"
              />
              $750
            </span>
          </motion.p>
        </motion.div>

        {/* ── The house, then the offer boxes around it ── */}
        <div className="relative mt-12 w-full max-w-[1100px] xl:mt-8 xl:h-[470px]">
          <h2 className="sr-only">What&apos;s included in the $750 website</h2>

          <div className="relative -mx-8 overflow-hidden sm:mx-0 xl:absolute xl:inset-x-0 xl:top-[40px] xl:overflow-visible">
            <HeroHouseLine
              onDrawn={onDrawn}
              className="relative left-1/2 w-[170%] max-w-none -translate-x-1/2 sm:left-0 sm:w-full sm:translate-x-0"
            />
          </div>

          <div className="mt-10 grid gap-5 text-left sm:grid-cols-2 xl:mt-0 xl:contents">
            {OFFER_BOXES.map((box, i) => (
              <OfferBox
                key={box.items[0]}
                items={box.items}
                order={i}
                show={drawn}
                tilt={box.tilt}
                className={`${box.pos} ${i === OFFER_BOXES.length - 1 ? "sm:col-span-2 sm:mx-auto sm:max-w-md" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
