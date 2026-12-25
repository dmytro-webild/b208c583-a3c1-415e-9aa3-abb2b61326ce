import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Instagram } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type InstagramPost = {
  id: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
};

type InstagramFeedSectionProps = {
  label?: string;
  title?: string;
  description?: string;
  handle?: string;
  bio?: string;
  profileUrl?: string;
  buttonText?: string;
  posts?: InstagramPost[];
  ariaLabel?: string;
  className?: string;
};

const wipe = [0.65, 0, 0.35, 1] as const;

const DEFAULT_POSTS: InstagramPost[] = [
  {
    id: "metallic-charcoal-garage",
    caption: "Metallic charcoal blend with high-gloss clearcoat",
    imageSrc: "photo://glossy metallic charcoal epoxy garage floor reflection",
    imageAlt: "Glossy metallic charcoal epoxy garage floor reflecting ceiling lights",
  },
  {
    id: "flake-residential-garage",
    caption: "Full-broadcast flake system built for daily traffic",
    imageSrc: "photo://decorative flake epoxy coated residential garage floor",
    imageAlt: "Residential garage with a decorative speckled flake epoxy floor coating",
  },
  {
    id: "showroom-epoxy-floor",
    caption: "Seamless dark epoxy showroom finish",
    imageSrc: "photo://modern luxury showroom glossy dark epoxy concrete floor",
    imageAlt: "Modern showroom space with a smooth glossy dark epoxy concrete floor",
  },
  {
    id: "basement-satin-grey",
    caption: "Low-maintenance satin grey basement floor",
    imageSrc: "photo://clean basement room with seamless satin grey epoxy floor",
    imageAlt: "Clean basement interior finished with a seamless satin grey epoxy floor",
  },
  {
    id: "resin-swirl-detail",
    caption: "Custom metallic pigment pour in progress",
    imageSrc: "photo://freshly poured epoxy resin floor coating smooth swirl finish",
    imageAlt: "Close-up of a freshly poured epoxy resin floor with smooth metallic swirls",
  },
  {
    id: "commercial-bay-coating",
    caption: "Industrial-grade light grey coating for commercial bays",
    imageSrc: "photo://commercial workshop bay with durable light grey epoxy floor",
    imageAlt: "Commercial workshop bay with a durable light grey epoxy floor coating",
  },
];

const InstagramFeedSection = ({
  label = "Instagram",
  title = "Follow Our Latest Floors",
  description = "Follow along on Instagram for custom metallic pours, flake garages, and commercial epoxy projects.",
  handle = "@ant.terry_",
  bio = "Custom metallic, flake & commercial epoxy coatings",
  profileUrl = "https://www.instagram.com/ant.terry_/",
  buttonText = "Follow on Instagram",
  posts = DEFAULT_POSTS,
  ariaLabel,
  className,
}: InstagramFeedSectionProps) => {
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground",
        className
      )}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,2.5vw,2.25rem)]">
        {/* Header */}
        <div className="flex flex-col items-start gap-[clamp(1.25rem,2vw,1.75rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
            {label && (
              <motion.div
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: kit.fast, ease: wipe }}
                className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
              >
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.fast, delay: kit.fast }}
                  className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase"
                >
                  {label}
                </motion.p>
              </motion.div>
            )}
            <MaskedLineReveal
              tag="h2"
              text={title}
              stagger={0.05}
              duration={kit.base}
              ease={kit.ease}
              className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "0.75rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 1, y: "0.75rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="shrink-0"
          >
            <HydraArrowPill text={buttonText} href={profileUrl} tone="deep" />
          </motion.div>
        </div>

        {/* Profile Bar */}
        <motion.a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          initial={reduce ? false : { opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 }}
          className="group flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-card/85 px-4 py-3.5 transition-colors hover:border-accent/60 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Instagram className="size-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-[family-name:var(--font-body)] text-[length:var(--text-body)] font-medium leading-[1.25] text-foreground">
                {handle}
              </p>
              <p className="truncate text-[length:var(--text-small)] leading-[1.35] text-muted-foreground">
                {bio}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-accent transition-transform duration-300 group-hover:translate-x-0.5">
            Visit Profile
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </motion.a>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-[0.75rem] lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.href ?? profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.caption} — open ${handle} on Instagram`}
              initial={reduce ? false : { opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{
                duration: kit.base,
                ease: kit.ease,
                delay: Math.min(index, 5) * 0.05,
              }}
              className="group relative aspect-square w-full overflow-hidden rounded-[var(--radius-image)] border border-border/60 bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Media
                src={post.imageSrc}
                alt={post.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
              />

              {/* Subtle top corner icon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full bg-deep/70 text-foreground backdrop-blur-sm transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground"
              >
                <Instagram className="size-4" />
              </div>

              {/* Hover gradient and caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-deep/85 via-deep/35 to-transparent opacity-80 transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-3 sm:p-4">
                <p className="line-clamp-2 text-balance text-[length:var(--text-small)] leading-[1.35] text-white [overflow-wrap:anywhere]">
                  {post.caption}
                </p>
                <span className="inline-flex items-center gap-1 bg-accent px-[0.5rem] py-[0.2rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.2] text-accent-foreground opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100 group-focus-visible:opacity-100">
                  View on Instagram
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeedSection;
