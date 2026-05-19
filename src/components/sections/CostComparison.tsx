import { costRows } from "@/data/pricing";

export default function CostComparison() {
  return (
    <section id="pricing" className="py-section lg:py-section-lg bg-warm-apricot-light scroll-mt-16">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title text-center">Cost Comparison</h2>
          <p className="section-subtitle mx-auto text-center">Save over 90%. Every dollar works harder.</p>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-caption text-left bg-white rounded-card shadow-card overflow-hidden">
            <thead className="bg-trust-blue text-white">
              <tr>
                <th className="p-3 lg:p-4 font-semibold">Procedure</th>
                <th className="p-3 lg:p-4 font-semibold text-center">🇺🇸 US</th>
                <th className="p-3 lg:p-4 font-semibold text-center hidden sm:table-cell">🇬🇧 UK</th>
                <th className="p-3 lg:p-4 font-semibold text-center hidden sm:table-cell">🇩🇪 DE</th>
                <th className="p-3 lg:p-4 font-semibold text-center hidden sm:table-cell">🇭🇰 HK</th>
                <th className="p-3 lg:p-4 font-semibold text-center bg-health-green text-white">🇨🇳 CN</th>
              </tr>
            </thead>
            <tbody>
              {costRows.map((r, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-neutral-gray-50"}>
                  <td className="p-3 lg:p-4 font-medium text-neutral-gray-800">{r.item}</td>
                  <td className="p-3 lg:p-4 text-center">{r.us}</td>
                  <td className="p-3 lg:p-4 text-center hidden sm:table-cell">{r.uk}</td>
                  <td className="p-3 lg:p-4 text-center hidden sm:table-cell">{r.de}</td>
                  <td className="p-3 lg:p-4 text-center hidden sm:table-cell">{r.hk}</td>
                  <td className="p-3 lg:p-4 text-center font-bold text-health-green">{r.cn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
