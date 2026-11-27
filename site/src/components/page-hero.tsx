import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Inner-page hero: Jeewa blue band with breadcrumb, title and intro, and a real photograph.
 * The photo sits beside the text on desktop and below it on phones, so text never lies over a busy image.
 */
export function PageHero({
  title,
  intro,
  image,
  imageAlt = "",
  crumbs = [],
  children,
  imagePosition = "50% 50%",
}: {
  title: string;
  intro?: React.ReactNode;
  image?: string | null;
  imageAlt?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  imagePosition?: string;
}) {
  return (
    <section
      className="relative isolate overflow-hidden pb-14 pt-[108px] text-white sm:pb-20 lg:pt-[132px]"
      style={{
        background:
          "radial-gradient(55% 70% at 85% 0%, rgba(77,140,230,0.45) 0%, rgba(77,140,230,0) 70%), linear-gradient(180deg, #0a4cb4 0%, #0041a3 40%, #00307f 100%)",
      }}
    >
      <div className={cn("mx-auto grid max-w-[1360px] gap-10 px-4 sm:px-8", image && "lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-center")}>
        <div className="min-w-0">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-[14px] text-white/70">
              <li>
                <Link href="/" className="inline-flex min-h-9 items-center hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-9 items-center hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="font-display mt-4 max-w-[16ch] text-[40px] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[60px] lg:text-[68px]">{title}</h1>
          {intro && <div className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-white/85 sm:text-[19px]">{intro}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgba(0,8,20,0.8)] ring-1 ring-white/15">
            <Image src={image} alt={imageAlt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
          </div>
        )}
      </div>
    </section>
  );
}

/** Section heading used across inner pages: no eyebrow labels, the heading carries itself. */
export function SectionHeading({ id, title, intro, className, light = false }: { id?: string; title: string; intro?: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-end", className)}>
      <h2 id={id} className={cn("font-display max-w-[18ch] text-[36px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[52px]", light ? "text-white" : "text-jeewa-900")}>
        {title}
      </h2>
      {intro && <div className={cn("text-[17.5px] leading-relaxed", light ? "text-white/80" : "text-ink-soft")}>{intro}</div>}
    </div>
  );
}
