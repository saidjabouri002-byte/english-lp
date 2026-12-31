export function Check({ className = "text-success" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`mt-[3px] size-5 shrink-0 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="m5.800 10.300 2.900 2.900 5.500-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
