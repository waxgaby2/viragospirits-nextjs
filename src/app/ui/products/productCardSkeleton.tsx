export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse border border-[#e3dacf] bg-[#fcfaf7] p-4 sm:p-5">
      <div className="h-64 w-full bg-[#eee7df] sm:h-80" />
      <div className="space-y-4 px-2 pb-2 pt-6">
        <div className="h-3 w-24 rounded bg-[#e5dcd2]" />
        <div className="h-7 w-3/4 rounded bg-[#e5dcd2]" />
        <div className="h-4 w-full rounded bg-[#e5dcd2]" />
        <div className="h-4 w-2/3 rounded bg-[#e5dcd2]" />
        <div className="mt-6 h-8 w-28 rounded bg-[#e5dcd2]" />
      </div>
    </div>
  );
}