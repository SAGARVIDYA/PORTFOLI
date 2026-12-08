export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0406]"
    >
      {/* Rich crimson & warm champagne atmospheric glows */}
      <div className="animate-aura absolute -top-24 right-[10%] h-[38rem] w-[38rem] rounded-full bg-[#7a0c28]/50 blur-[155px] will-change-transform" />
      <div className="animate-aura absolute top-[38%] -left-24 h-[34rem] w-[34rem] rounded-full bg-[#52081c]/45 blur-[160px] will-change-transform" />
      <div className="animate-aura absolute -bottom-32 right-[22%] h-[32rem] w-[32rem] rounded-full bg-[#d4a23f]/[0.11] blur-[150px] will-change-transform" />

      {/* Subtle architectural grid vignette */}
      <div className="bg-perspective-floor absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]" />

      {/* Warm film grain */}
      <div className="bg-grain-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  )
}
