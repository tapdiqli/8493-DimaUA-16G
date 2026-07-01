"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useGclid } from "@/components/gclid-provider";
import { brandUrl } from "@/data/brands";
import { cn } from "@/lib/utils";

export function OutboundLink({
  slug,
  children,
  className,
  size = "lg",
  variant = "default",
  showIcon = true,
}: {
  slug: string;
  children: React.ReactNode;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  variant?: "default" | "secondary" | "outline" | "ghost" | "link" | "destructive";
  showIcon?: boolean;
}) {
  const { withGclid } = useGclid();
  const base = brandUrl(slug);
  const [linkUrl, setLinkUrl] = useState(base);

  useEffect(() => {
    setLinkUrl(withGclid(base));
  }, [withGclid, base]);

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      data-brand={slug}
      className={cn(buttonVariants({ size, variant }), className)}
    >
      {children}
      {showIcon && <ExternalLink className="size-4" />}
    </a>
  );
}
