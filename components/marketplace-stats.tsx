


export function MarketplaceStats() {
  const stats = [
    { title: "Total created", value: "107" },
    { title: "Total active", value: "70" },
    { title: "Total Sold with Payment Protection", value: "27" },
    { title: "Total Sold w/o Payment Protection", value: "10" },
  ];

  return (
    <section className="mb-6">
      <div className="bg-white border-b  p-6 "
        style={{ borderColor: "rgba(228,231,236,0.8)" }}
      >
        <h2 className="text-[15px] font-semibold text-[#0C1821] mb-2">
          Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="px-4 py-3 flex flex-col"
              style={{
                borderLeft:
                  i === 0 ? "none" : "1px solid rgba(228,231,236,0.6)",
              }}
            >
              <p className="text-xs text-[#64748B]">{s.title}</p>
              <p className="mt-1 text-2xl font-bold text-[#0F172A]">{s.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
