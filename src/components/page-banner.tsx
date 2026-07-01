import { cn } from "@/lib/utils";

export function PageBanner({
  eyebrow,
  title,
  description,
  children,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="aurora pointer-events-none absolute inset-0 -z-10" />
      <div className="grid-fade pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div
        className={cn(
          "mx-auto max-w-6xl px-6 md:px-10 py-12 md:py-16",
          align === "center" && "text-center"
        )}
      >
        {eyebrow && (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.3em] text-copper">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p
            className={cn(
              "mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
