import { WELFARE_MATRIX } from '../data/careerComparisonData';

export function WelfareMatrix() {
  return (
    <section
      id="welfare"
      aria-labelledby="welfare-heading"
      className="py-12 md:py-16 border-b border-[#E7E5E4]"
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            03. 연봉 외 복지 혜택 · 근무 환경 심층 비교
          </p>
          <h2
            id="welfare-heading"
            className="font-editorial mt-1.5 text-2xl font-bold tracking-tight text-[#1C1917] md:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            보이지 않는 보상, 복지 혜택과 삶의 질 차이
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
          세전 연봉 외에도 가족 항공권, 진료비 감면, 비번일 보장, 정년 및 면허 유지 리스크까지 비교해야 실질 가치를 파악할 수 있습니다.
        </p>
      </div>

      {/* Desktop Matrix Table */}
      <div className="hidden md:block border border-[#E7E5E4] bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#1C1917] bg-[#F5F3EE]">
              <th
                scope="col"
                className="w-[18%] px-5 py-4 text-xs font-semibold text-[#44403C]"
              >
                복지 · 환경 영역
              </th>
              <th
                scope="col"
                className="w-[29%] px-5 py-4 text-xs font-semibold text-[#14532D]"
              >
                의사 (봉직의 · 개원의)
              </th>
              <th
                scope="col"
                className="w-[29%] px-5 py-4 text-xs font-semibold text-[#1E3A8A]"
              >
                민간조종사 (FSC · LCC)
              </th>
              <th
                scope="col"
                className="w-[24%] px-5 py-4 text-xs font-semibold text-[#44403C]"
              >
                실무 평가 및 참고
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E5E4]">
            {WELFARE_MATRIX.map((row) => (
              <tr key={row.id} className="align-top hover:bg-[#FAF9F6]">
                <th
                  scope="row"
                  className="px-5 py-5 text-sm font-bold text-[#1C1917]"
                >
                  {row.dimension}
                </th>
                <td className="px-5 py-5 text-xs leading-relaxed text-[#44403C] tabular-nums">
                  {row.doctorBenefit}
                </td>
                <td className="px-5 py-5 text-xs leading-relaxed text-[#44403C] tabular-nums">
                  {row.pilotBenefit}
                </td>
                <td className="px-5 py-5 bg-[#FAF9F6]/60 text-xs leading-relaxed text-[#57534E]">
                  {row.remarks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Welfare Cards */}
      <div className="space-y-4 md:hidden">
        {WELFARE_MATRIX.map((row) => (
          <article
            key={row.id}
            className="border border-[#E7E5E4] bg-white p-4"
          >
            <h3 className="border-b border-[#E7E5E4] pb-2.5 text-sm font-bold text-[#1C1917]">
              {row.dimension}
            </h3>
            <div className="mt-3 space-y-3">
              <div>
                <p className="text-xs font-semibold text-[#14532D]">의사</p>
                <p className="mt-1 text-xs leading-relaxed text-[#44403C] tabular-nums">
                  {row.doctorBenefit}
                </p>
              </div>
              <div className="border-t border-[#E7E5E4] pt-2.5">
                <p className="text-xs font-semibold text-[#1E3A8A]">민간조종사</p>
                <p className="mt-1 text-xs leading-relaxed text-[#44403C] tabular-nums">
                  {row.pilotBenefit}
                </p>
              </div>
              <p className="border-t border-[#E7E5E4] pt-2.5 text-[11px] leading-relaxed text-[#57534E]">
                {row.remarks}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
