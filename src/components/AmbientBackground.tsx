export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0406]"
    >
      {/* Rich crimson & warm champagne atmospheric glows */}
      <div className="animate-aura absolute -top-24 right-[10%] h-[38rem] w-[38rem] rounded-full bg-[#6d0b24]/45 blur-[160px] will-change-transform" />
      <div className="animate-aura absolute top-[38%] -left-24 h-[34rem] w-[34rem] rounded-full bg-[#4c081a]/40 blur-[160px] will-change-transform" />
      <div className="animate-aura absolute -bottom-32 right-[22%] h-[30rem] w-[30rem] rounded-full bg-[#d4a23f]/[0.09] blur-[150px] will-change-transform" />

      {/* Warm film grain */}
      <div className="bg-grain-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  )
}
