import { Button } from "@/components/ui/Button";

/**
 * A section's or a card's onward link. It was a text link with a round arrow; since the user
 * asked for one button theme across the site (2026-12-14) it is the site's button: full size
 * under a section, small (`size="sm"`) inside a card.
 */
export function More({ href, children, location, className, size = "md" }: { href: string; children: string; location: string; className?: string; size?: "md" | "sm" }) {
  return (
    <Button href={href} size={size} cta={children} ctaLocation={location} className={className}>
      {children}
    </Button>
  );
}
