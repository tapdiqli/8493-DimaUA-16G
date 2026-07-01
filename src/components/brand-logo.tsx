import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  compact = false,
  onClick,
}: {
  className?: string;
  compact?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex shrink-0 items-center", className)}
      aria-label="UK Casino Ranks 7 home"
    >
      <Image
        src="/logo.png"
        alt="UK Casino Ranks 7"
        width={compact ? 160 : 200}
        height={compact ? 40 : 48}
        priority
        className={cn(
          "h-auto w-auto object-contain transition-opacity group-hover:opacity-90",
          compact ? "max-h-9 sm:max-h-10" : "max-h-10 sm:max-h-12"
        )}
      />
    </Link>
  );
}
