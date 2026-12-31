import { site } from "@/content/site";

type Props = { label: string; variant?: "light" | "primary"; className?: string };

export function BookingButton({ label, variant = "primary", className = "" }: Props) {
  return (
    <a href={site.bookingHref} {...site.bookingTarget} className={`btn btn-${variant} ${className}`}>
      {label}
    </a>
  );
}
