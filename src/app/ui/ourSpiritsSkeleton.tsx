export default function SpiritsLoading() {
  return (
    <section className="w-full bg-[#f7f3ed] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="animate-pulse border border-[#e3dacf] bg-[#fcfaf7] p-4 sm:p-6">
            <div className="h-64 bg-[#eee7df] sm:h-80" />
            <div className="mt-7 h-3 w-24 rounded bg-[#e5dcd2]" />
            <div className="mt-3 h-7 w-3/4 rounded bg-[#e5dcd2]" />
            <div className="mt-5 h-4 w-full rounded bg-[#e5dcd2]" />
            <div className="mt-3 h-4 w-2/3 rounded bg-[#e5dcd2]" />
          </div>
        ))}
      </div>
    </section>
  );
}