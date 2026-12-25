import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Project = { title: string; imageSrc: string; imageAlt?: string; href?: string };

type GalleryProjectTrackProps = {
  title?: string;
  items?: Project[];
  hoverLabel?: string;
  button?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

const DEFAULT_ITEMS: Project[] = [
  { title: "Maasvlakte Solar Park", imageSrc: px(2800832), imageAlt: "Rows of solar panels in a green field from above" },
  { title: "Noordzee Wind Cluster", imageSrc: px(1108814), imageAlt: "Wind turbines along a grey coastline" },
  { title: "Botlek Battery Hall", imageSrc: px(325229), imageAlt: "Long hall of storage cabinets" },
  { title: "Moerdijk Rooftop Array", imageSrc: px(8853502), imageAlt: "Engineer fitting solar panels on a roof" },
];

const Linked = ({ item, className, children }: { item: Project; className: string; children: ReactNode }) =>
  item.href ? (
    <a href={item.href} className={className}>
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );

const ProjectCard = ({ item, hoverLabel }: { item: Project; hoverLabel: string }) => {
  return (
    <Linked item={item} className="group block w-full">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-card">
        <Media
          src={item.imageSrc}
          alt={item.imageAlt ?? ""}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[1rem] p-[1rem]">
          <h3 className="min-w-0 text-balance text-[length:var(--text-body)] leading-[1.35] text-white [font-family:var(--font-body)] [letter-spacing:-0.02em] [overflow-wrap:anywhere]">{item.title}</h3>
          <div className="bg-accent text-accent-foreground opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100 group-focus-visible:opacity-100">
            <p className="whitespace-nowrap px-[0.5rem] py-[0.25rem] text-[length:var(--text-label)] uppercase leading-[1.2] [font-family:var(--font-label)]">
              {hoverLabel}
            </p>
          </div>
        </div>
      </div>
    </Linked>
  );
};

const GalleryProjectTrack = ({
  title = "Recent projects",
  items = DEFAULT_ITEMS,
  hoverLabel = "View project",
  button = { text: "View all", href: "#projects" },
  ariaLabel,
  className,
}: GalleryProjectTrackProps) => {
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();

  return (
    <section data-scene aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,2.5vw,2.25rem)]">
        <div className="flex flex-col items-start gap-[1.25rem] lg:flex-row lg:items-end lg:justify-between">
          <MaskedLineReveal
            text={title}
            tag="h2"
            stagger={0.04}
            duration={kit.base}
            className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {button && (
            <motion.div
              initial={reduce ? false : { opacity: 1, y: "0.75rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="shrink-0"
            >
              <HydraArrowPill text={button.text} href={button.href} tone="deep" />
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[0.75rem] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ProjectCard key={item.title} item={item} hoverLabel={hoverLabel} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryProjectTrack;
