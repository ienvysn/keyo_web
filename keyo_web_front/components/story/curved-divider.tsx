export function CurvedDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={flip ? "relative h-20 w-full rotate-180 overflow-hidden" : "relative h-20 w-full overflow-hidden"}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <path
          d="M0 64 C 360 4, 1080 4, 1440 64 L1440 80 L0 80 Z"
          fill="var(--background)"
        />
        <path
          d="M0 64 C 360 4, 1080 4, 1440 64"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        <path
          d="M0 64 C 360 4, 1080 4, 1440 64"
          stroke="var(--primary)"
          strokeOpacity="0.35"
          strokeWidth="1.25"
          strokeDasharray="10 18"
          transform="translate(0 -6)"
        />
      </svg>
    </div>
  );
}
