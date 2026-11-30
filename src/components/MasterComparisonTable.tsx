import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORY_TABS,
  COMPARISON_ROWS,
  type ComparisonCategory,
} from '../data/careerComparisonData';

type FocusView = 'both' | 'doctor' | 'pilot';

export function MasterComparisonTable() {
  const [activeCategory, setActiveCategory] = useState<ComparisonCategory>('all');
  const [focusView, setFocusView] = useState<FocusView>('both');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMPARISON_ROWS.filter((row) => {
      const matchesCategory =
        activeCategory === 'all' || row.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        row.item.toLowerCase().includes(q) ||
        row.categoryLabel.toLowerCase().includes(q) ||
        row.doctor.headline.toLowerCase().includes(q) ||
        row.doctor.detail.toLowerCase().includes(q) ||
        row.pilot.headline.toLowerCase().includes(q) ||
        row.pilot.detail.toLowerCase().includes(q) ||
        row.keyDifference.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="comparison-table"
      aria-labelledby="comparison-table-heading"
      className="py-12 md:py-16 border-b border-[#E7E5E4]"
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            01. 핵심 항목 종합 비교표
          </p>
          <h2
            id="comparison-table-heading"
            className="font-editorial mt-1.5 text-2xl font-bold tracking-tight text-[#1C1917] md:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            교육과정부터 보상·복지까지, 항목별 나란히 비교
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
          카테고리 탭이나 키워드 검색으로 원하는 항목만 추려 보거나, 특정 직군 중심 보기로 전환할 수 있습니다.
        </p>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="no-print mb-6 flex flex-col gap-4 border-y border-[#E7E5E4] bg-white px-4 py-4 md:flex-row md:items-center md:justify-between md:px-5">
        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="비교 항목 분류"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F5F3EE] text-[#44403C] hover:bg-[#E7E5E4] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search + Focus View Toggle */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-56">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="항목 검색 (예: 학비, 기장, 정년)"
              aria-label="비교표 항목 검색"
              className="min-h-[40px] w-full border border-[#D6D3D1] bg-[#FAF9F6] pl-9 pr-8 text-xs text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1C1917] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="직군 보기 전환"
            className="inline-flex border border-[#D6D3D1] bg-[#FAF9F6] p-0.5"
          >
            {(
              [
                { id: 'both', label: '전체' },
                { id: 'doctor', label: '의사 중심' },
                { id: 'pilot', label: '조종사 중심' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFocusView(opt.id)}
                className={`min-h-[36px] px-3 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  focusView === opt.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredRows.length === 0 ? (
        <div className="border border-[#E7E5E4] bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#1C1917]">
            검색 조건에 일치하는 비교 항목이 없습니다.
          </p>
          <p className="mt-1 text-xs text-[#57534E]">
            검색어를 지우거나 전체 분류 탭을 선택해 주세요.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="mt-4 min-h-[40px] border border-[#1C1917] px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-white transition-colors"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Broadsheet Table (md and up) */}
          <div className="hidden md:block border border-[#E7E5E4] bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#1C1917] bg-[#F5F3EE]">
                  <th
                    scope="col"
                    className="w-[18%] px-5 py-4 text-xs font-semibold tracking-wide text-[#44403C]"
                  >
                    구분 · 비교 항목
                  </th>
                  {focusView !== 'pilot' && (
                    <th
                      scope="col"
                      className={`px-5 py-4 text-xs font-semibold tracking-wide text-[#14532D] ${
                        focusView === 'doctor' ? 'w-[54%]' : 'w-[31%]'
                      }`}
                    >
                      의사 (전문의 기준)
                    </th>
                  )}
                  {focusView !== 'doctor' && (
                    <th
                      scope="col"
                      className={`px-5 py-4 text-xs font-semibold tracking-wide text-[#1E3A8A] ${
                        focusView === 'pilot' ? 'w-[54%]' : 'w-[31%]'
                      }`}
                    >
                      민간조종사 (민항기 기준)
                    </th>
                  )}
                  <th
                    scope="col"
                    className="w-[20%] px-5 py-4 text-xs font-semibold tracking-wide text-[#44403C]"
                  >
                    핵심 차이점
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E4]">
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="align-top transition-colors hover:bg-[#FAF9F6]"
                  >
                    <th scope="row" className="px-5 py-5 font-normal">
                      <span className="block text-[11px] font-medium text-[#78716C]">
                        {row.categoryLabel}
                      </span>
                      <span className="mt-1 block text-sm font-semibold leading-snug text-[#1C1917]">
                        {row.item}
                      </span>
                    </th>

                    {focusView !== 'pilot' && (
                      <td className="px-5 py-5">
                        <p className="text-sm font-semibold leading-snug text-[#14532D] tabular-nums">
                          {row.doctor.headline}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#44403C] tabular-nums">
                          {row.doctor.detail}
                        </p>
                      </td>
                    )}

                    {focusView !== 'doctor' && (
                      <td className="px-5 py-5">
                        <p className="text-sm font-semibold leading-snug text-[#1E3A8A] tabular-nums">
                          {row.pilot.headline}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#44403C] tabular-nums">
                          {row.pilot.detail}
                        </p>
                      </td>
                    )}

                    <td className="px-5 py-5 bg-[#FAF9F6]/60">
                      <p className="text-xs leading-relaxed text-[#44403C]">
                        {row.keyDifference}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive Stacked Comparison Cards (< md) */}
          <div className="space-y-4 md:hidden">
            {filteredRows.map((row) => (
              <article
                key={row.id}
                className="border border-[#E7E5E4] bg-white p-4"
              >
                <div className="border-b border-[#E7E5E4] pb-3">
                  <p className="text-xs text-[#78716C]">{row.categoryLabel}</p>
                  <h3 className="mt-0.5 text-base font-bold text-[#1C1917]">
                    {row.item}
                  </h3>
                </div>

                <div className="mt-4 space-y-4">
                  {focusView !== 'pilot' && (
                    <div>
                      <p className="text-xs font-semibold text-[#14532D]">
                        의사 (전문의 기준)
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#1C1917] tabular-nums">
                        {row.doctor.headline}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#44403C] tabular-nums">
                        {row.doctor.detail}
                      </p>
                    </div>
                  )}

                  {focusView !== 'doctor' && (
                    <div className={focusView === 'both' ? 'border-t border-[#E7E5E4] pt-3' : ''}>
                      <p className="text-xs font-semibold text-[#1E3A8A]">
                        민간조종사 (민항기 기준)
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#1C1917] tabular-nums">
                        {row.pilot.headline}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#44403C] tabular-nums">
                        {row.pilot.detail}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-[#E7E5E4] bg-[#FAF9F6] p-3">
                    <p className="text-[11px] font-medium text-[#78716C]">
                      핵심 차이점
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#44403C]">
                      {row.keyDifference}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
