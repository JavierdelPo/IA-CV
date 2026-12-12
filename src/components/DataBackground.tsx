export function DataBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Architectural mineral grid */}
      <div className="absolute inset-0 bg-data-grid opacity-90 dark:opacity-80" />

      {/* Warm daylight & natural timber ambient washes */}
      <div className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-wood-300/20 blur-[130px] dark:bg-wood-500/10" />
      <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-paper-300/45 blur-[120px] dark:bg-charcoal-700/25" />
      <div className="absolute bottom-0 left-1/3 h-[24rem] w-[36rem] rounded-full bg-wood-200/20 blur-[120px] dark:bg-wood-600/10" />

      {/* Minimalist architectural spline traces */}
      <svg
        className="absolute inset-x-0 top-0 h-[760px] w-full opacity-[0.26] dark:opacity-[0.2]"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-60 540 C 210 470, 360 610, 620 440 C 860 280, 1080 390, 1500 180"
          stroke="url(#timber-line-1)"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />
        <path
          d="M-40 640 C 260 560, 520 660, 790 500 C 1020 360, 1240 430, 1500 280"
          stroke="url(#timber-line-2)"
          strokeWidth="1"
        />
        <circle cx="620" cy="440" r="4" fill="#9A6B3E" />
        <circle cx="790" cy="500" r="3.5" fill="#71717A" />
        <circle cx="1115" cy="316" r="3.5" fill="#B88B58" />
        <defs>
          <linearGradient id="timber-line-1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9A6B3E" stopOpacity="0" />
            <stop offset="0.35" stopColor="#B88B58" stopOpacity="0.85" />
            <stop offset="0.75" stopColor="#71717A" stopOpacity="0.55" />
            <stop offset="1" stopColor="#B88B58" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="timber-line-2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#71717A" stopOpacity="0" />
            <stop offset="0.5" stopColor="#9A6B3E" stopOpacity="0.45" />
            <stop offset="1" stopColor="#71717A" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
