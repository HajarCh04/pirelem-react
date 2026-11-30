export default function Banner({ tag, title, strong, children }) {
  return (
    <main className="bg-white">
      <div className="bg-[#f8fafc] border-b border-gray-200 border-t-[3px] border-[#00A859] pt-16 pb-16">
        <div className="container mx-auto px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#00A859]"></div>
              <span className="text-[#00A859] text-sm font-bold uppercase tracking-[0.2em]">
                {tag}
              </span>
            </div>
            <h1 className="text-[#0A2540] font-black text-5xl md:text-6xl uppercase tracking-tight">
              {title}
            </h1>
          </div>
          <div className="max-w-xl">
            <p className="text-[#0A2540]/70 text-[15px] font-medium leading-relaxed border-l-2 border-[#00A859]/30 pl-6">
              <strong className="text-[#0A2540] block mb-1">
                {strong}
              </strong>
              {children}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
