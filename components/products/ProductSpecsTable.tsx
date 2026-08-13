import React from "react";

interface SpecItem {
  label: string;
  value: string;
}

interface ProductSpecsTableProps {
  desc: string;
  techSpecs: SpecItem[];
}

export default function ProductSpecsTable({
  desc,
  techSpecs
}: ProductSpecsTableProps) {
  // Group specifications into pairs of two for the 4-column layout
  const groupedSpecs = [];
  for (let i = 0; i < techSpecs.length; i += 2) {
    groupedSpecs.push([techSpecs[i], techSpecs[i + 1] || null]);
  }

  return (
    <>
      {/* Description */}
      <div>
        <h2 className="text-[24px] font-bold text-[#0c2847] uppercase tracking-wider mb-5 pb-2 border-b border-gray-100 font-sans">
          Description
        </h2>
        <p className="text-[16px] text-[#0c2847] leading-relaxed font-semibold">
          {desc} Cet équipement de pointe sélectionné par AFRI TECHS SARLU répond aux exigences de fiabilité les plus strictes. Conçu pour maximiser votre rendement opérationnel, il associe robustesse structurelle et coûts de maintenance réduits, pour un amortissement rapide de vos investissements.
        </p>
      </div>

      {/* Technical Specifications */}
      <div>
        <h2 className="text-[24px] font-bold text-[#0c2847] uppercase tracking-wider mb-6 pb-2 border-b border-gray-100 font-sans">
          Spécifications Techniques
        </h2>
        <div className="border border-gray-200 rounded-lg overflow-hidden bg-white text-[15px]  font-sans">
          <table className="w-full border-collapse">
            <tbody>
              {groupedSpecs.map((pair, idx) => (
                <tr key={idx} className="border-b border-gray-200 last:border-b-0">
                  {/* Left Spec Label & Value */}
                  <td className="w-[20%] p-4 text-[#0c2847] bg-[#f8f9fa] border-r border-gray-200 font-semibold">
                    {pair[0].label}
                  </td>
                  <td className="w-[30%] p-4 text-[#0c2847] border-r border-gray-200 font-bold">
                    {pair[0].value}
                  </td>
                  {/* Right Spec Label & Value */}
                  {pair[1] ? (
                    <>
                      <td className="w-[20%] p-4 text-[#0c2847] bg-[#f8f9fa] border-r border-gray-200 font-semibold">
                        {pair[1].label}
                      </td>
                      <td className="w-[30%] p-4 text-[#0c2847] font-bold">
                        {pair[1].value}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="w-[20%] p-4 bg-[#f8f9fa] border-r border-gray-200"></td>
                      <td className="w-[30%] p-4"></td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
