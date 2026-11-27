/** Fallback shown for a moment during client navigation, matching the page hero so nothing jumps. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      <div
        className="pb-20 pt-[132px]"
        style={{ background: "linear-gradient(180deg, #0a4cb4 0%, #0041a3 40%, #00307f 100%)" }}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="h-4 w-40 rounded-full bg-white/15" />
          <div className="mt-6 h-14 w-[min(560px,80%)] rounded-2xl bg-white/15" />
          <div className="mt-5 h-5 w-[min(460px,70%)] rounded-full bg-white/10" />
        </div>
      </div>
      <div className="h-[60vh] bg-white" />
    </div>
  );
}
