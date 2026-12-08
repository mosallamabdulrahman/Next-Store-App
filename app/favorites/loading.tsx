export default function Loading() {
  return (
    <div className="min-h-dvh bg-[#FAF9F6]">
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="h-8 w-48 rounded-xl bg-[#F2EFE9] animate-pulse mb-6" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[4/5] rounded-2xl bg-[#F2EFE9] animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
