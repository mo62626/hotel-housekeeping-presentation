export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="ambient-animated-backdrop"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070E18]"
    >
      {/* Calm Deep Ocean Base Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(20,83,105,0.28),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(19,78,74,0.22),transparent_58%)]" />

      {/* Slow Drifting Lagoon Teal Silk Light */}
      <div className="animate-ambient-drift-1 absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.13)_0%,rgba(56,189,248,0.06)_44%,transparent_72%)] blur-3xl" />

      {/* Soft Eye-Comfortable Seafoam & Warm Sand Mist */}
      <div className="animate-ambient-drift-2 absolute top-1/3 -right-32 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.10)_0%,rgba(245,223,181,0.055)_46%,transparent_74%)] blur-3xl" />

      {/* Gentle Deep Horizon Breeze Glow */}
      <div className="animate-ambient-drift-3 absolute -bottom-44 left-1/4 h-[36rem] w-[48rem] rounded-full bg-[radial-gradient(ellipse,rgba(94,234,212,0.085)_0%,rgba(30,64,95,0.12)_48%,transparent_75%)] blur-3xl" />

      {/* Subtle Architectural Coastal Wave Hairlines */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="animate-wave-glide absolute inset-0 h-full w-full opacity-[0.09]"
      >
        <defs>
          <linearGradient id="coastalWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0" />
            <stop offset="45%" stopColor="#5EEAD4" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#F5DFB5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -120 260 C 260 190, 560 330, 940 245 C 1200 185, 1360 220, 1560 265"
          fill="none"
          stroke="url(#coastalWaveStroke)"
          strokeWidth="1.2"
        />
        <path
          d="M -120 520 C 280 590, 620 450, 980 530 C 1220 580, 1380 500, 1560 470"
          fill="none"
          stroke="url(#coastalWaveStroke)"
          strokeWidth="1"
        />
        <path
          d="M -120 760 C 310 700, 650 820, 1020 740 C 1260 690, 1400 740, 1560 770"
          fill="none"
          stroke="url(#coastalWaveStroke)"
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
}
