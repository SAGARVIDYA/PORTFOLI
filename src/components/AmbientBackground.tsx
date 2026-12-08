export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05050a]"
    >
      {/* Subtle animated gradient mesh */}
      <div className="animate-mesh-a absolute -top-44 left-[12%] h-[34rem] w-[34rem] rounded-full bg-cyan-500/14 blur-[140px] will-change-transform" />
      <div className="animate-mesh-b absolute top-[28%] -right-28 h-[32rem] w-[32rem] rounded-full bg-violet-600/16 blur-[145px] will-change-transform" />
      <div className="animate-mesh-a absolute -bottom-44 left-[28%] h-[28rem] w-[28rem] rounded-full bg-indigo-500/12 blur-[135px] will-change-transform" />

      {/* Tech grid mask */}
      <div className="bg-grid-pattern absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]" />

      {/* Fine film grain texture */}
      <div className="bg-grain-overlay absolute inset-0 opacity-[0.032] mix-blend-overlay" />
    </div>
  )
}
