export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090b]"
    >
      {/* Subtle architectural radial glow */}
      <div className="animate-mesh-a absolute -top-52 left-[15%] h-[36rem] w-[36rem] rounded-full bg-indigo-500/[0.07] blur-[150px] will-change-transform" />
      <div className="animate-mesh-b absolute top-[35%] -right-32 h-[32rem] w-[32rem] rounded-full bg-zinc-400/[0.045] blur-[150px] will-change-transform" />
      <div className="animate-mesh-a absolute -bottom-48 left-[30%] h-[30rem] w-[30rem] rounded-full bg-sky-400/[0.04] blur-[150px] will-change-transform" />

      {/* Crisp hairline grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_18%,#000_50%,transparent_100%)]" />

      {/* Subtle film grain */}
      <div className="bg-grain-overlay absolute inset-0 opacity-[0.03] mix-blend-overlay" />
    </div>
  )
}
