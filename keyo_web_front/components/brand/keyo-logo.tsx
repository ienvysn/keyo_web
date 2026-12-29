import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface KeyoLogoProps {
  className?: string;
  href?: string;
  showMark?: boolean;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

const markSizes = {
  sm: 24,
  md: 32,
  lg: 44,
};

export function KeyoLogo({
  className,
  href = "/",
  showMark = true,
  showWordmark = true,
  size = "md",
}: KeyoLogoProps) {
  const px = markSizes[size];

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {showMark ? (
        <Image
          src="/logo-light.png"
          alt=""
          aria-hidden="true"
          width={px}
          height={px}
          priority
          className="h-auto w-auto object-contain"
          style={{ width: px, height: px }}
        />
      ) : null}
      {showWordmark ? (
        <span
          className={cn(
            "font-display font-semibold tracking-tight text-foreground",
            size === "lg" ? "text-2xl" : "text-lg"
          )}
        >
          Keyo
        </span>
      ) : null}
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      aria-label="Keyo home"
    >
      {content}
    </Link>
  );
}
