/**
 * 4-layer fixed ambient hospitality background:
 * 1) 3-column smooth panning photo collage of real Housekeeping Operations
 * 2) Soft ocean-slate / alabaster translucent gradient veil
 * 3) Architectural blueprint grid in subtle teal & champagne gold
 * 4) Two drifting teal (#2DD4BF) and champagne-gold (#D4A853) ambient glow orbs
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="ambient-animated-backdrop"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#F7F5F0] via-[#F2F6F8] to-[#EAEFF4] dark:from-[#050911] dark:via-[#081220] dark:to-[#070E18]"
    >
      {/* Layer 1: 3-column animated housekeeping photo collage */}
      <div className="ambient-bg-motion grid h-full w-full grid-cols-3 gap-0 opacity-[0.38] blur-[1px] saturate-115 contrast-105 dark:opacity-[0.26]">
        <img
          src="/src/assets/images/hk_aquatic_lobby_1795937939073.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <img
          src="/src/assets/images/hk_suite_linen_1795937939730.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <img
          src="/src/assets/images/hk_eco_team_operations_1795939046412.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Layer 2: Calm hospitality translucent veil */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F7F5F0]/62 via-[#EDF3F6]/52 to-[#E5EDF4]/64 dark:from-[#040811]/80 dark:via-[#071321]/72 dark:to-[#060E1A]/82" />

      {/* Layer 3: Architectural grid overlay */}
      <div className="ambient-architectural-grid absolute inset-0" />

      {/* Layer 4: Drifting Lagoon Teal & Champagne Gold glow orbs */}
      <div className="ambient-drift-a absolute -top-24 -right-24 h-[30rem] w-[30rem] rounded-full bg-teal-400/20 blur-3xl" />
      <div className="ambient-drift-b absolute -bottom-28 -left-24 h-[32rem] w-[32rem] rounded-full bg-[#D4A853]/22 blur-3xl" />
    </div>
  );
}
