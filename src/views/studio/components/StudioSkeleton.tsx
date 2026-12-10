const Bar = ({ className }: { className: string }) => (
  <span className={`block rounded-lg bg-lightborder/70 ${className}`} />
);

const StudioSkeleton = () => (
  <div
    aria-busy="true"
    aria-label="Loading"
    className="mx-auto grid max-w-[1400px] gap-6 p-4 motion-safe:animate-pulse sm:p-6"
  >
    <div className="space-y-3">
      <Bar className="h-8 w-48" />
      <Bar className="h-4 w-72 max-w-full" />
    </div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="space-y-3 rounded-[22px] bg-white p-5 ring-1 ring-lightborder"
        >
          <Bar className="h-3 w-20" />
          <Bar className="h-7 w-28" />
        </div>
      ))}
    </div>
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-4 rounded-[22px] bg-white p-6 ring-1 ring-lightborder">
        <Bar className="h-4 w-40" />
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="h-10 w-10 shrink-0 rounded-full bg-lightborder/70" />
            <div className="flex-1 space-y-2">
              <Bar className="h-3.5 w-1/2" />
              <Bar className="h-3 w-1/3" />
            </div>
          </div>
        ))}
      </div>
      <div className="hidden space-y-3 rounded-[22px] bg-white p-6 ring-1 ring-lightborder lg:block">
        <Bar className="h-4 w-28" />
        <Bar className="h-40 w-full rounded-2xl" />
        <Bar className="h-3 w-2/3" />
      </div>
    </div>
  </div>
);

export default StudioSkeleton;
