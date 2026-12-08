export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060714]"
    >
      {/* Vibrant chromatic aurora mesh */}
      <div className="animate-mesh-a absolute -top-44 left-[8%] h-[38rem] w-[38rem] rounded-full bg-sky-500/22 blur-[150px] will-change-transform" />
      <div className="animate-mesh-b absolute top-[18%] -right-28 h-[36rem] w-[36rem] rounded-full bg-fuchsia-500/20 blur-[155px] will-change-transform" />
      <div className="animate-mesh-a absolute top-[55%] left-[12%] h-[32rem] w-[32rem] rounded-full bg-violet-600/20 blur-[150px] will-change-transform" />
      <div className="animate-mesh-b absolute -bottom-44 right-[15%] h-[30rem] w-[30rem] rounded-full bg-rose-500/16 blur-[145px] will-change-transform" />

      {/* Architectural grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_20%,#000_55%,transparent_100%)]" />

      {/* Fine film grain */}
      <div className="bg-grain-overlay absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  )
}
