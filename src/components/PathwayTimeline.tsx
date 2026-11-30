import { useMemo, useState } from 'react';
import {
  PATHWAY_STAGES,
  SIMULATOR_PRESETS,
  type SimulatorPreset,
} from '../data/careerComparisonData';

function computeCumulativeIncome(preset: SimulatorPreset, targetYear: number): number {
  let cumulative = 0;
  for (let year = 1; year <= targetYear; year++) {
    const bracket = preset.yearlyEarningsByPeriod.find(
      (b) => year >= b.fromYear && year <= b.toYear
    );
    if (bracket) {
      cumulative += bracket.annualNetPreTaxManwon;
    }
  }
  return cumulative;
}

function getBreakEvenYear(preset: SimulatorPreset): number | null {
  let cumulative = 0;
  for (let year = 1; year <= 25; year++) {
    const bracket = preset.yearlyEarningsByPeriod.find(
      (b) => year >= b.fromYear && year <= b.toYear
    );
    if (bracket) {
      cumulative += bracket.annualNetPreTaxManwon;
    }
    if (cumulative > 0 && year > preset.initialYearsUnpaid) {
      return year;
    }
  }
  return null;
}

function formatManwonToEok(manwon: number): string {
  const absVal = Math.abs(manwon);
  const sign = manwon < 0 ? '-' : '';
  if (absVal >= 10000) {
    const eok = (absVal / 10000).toFixed(2);
    return `${sign}${eok}억 원`;
  }
  return `${sign}${absVal.toLocaleString('ko-KR')}만 원`;
}

export function PathwayTimeline() {
  const [doctorPresetId, setDoctorPresetId] = useState<string>('doc_national');
  const [pilotPresetId, setPilotPresetId] = useState<string>('pilot_domestic');
  const [horizonYear, setHorizonYear] = useState<number>(15);

  const docPreset = SIMULATOR_PRESETS[doctorPresetId];
  const pilotPreset = SIMULATOR_PRESETS[pilotPresetId];

  const simResult = useMemo(() => {
    const docCum = computeCumulativeIncome(docPreset, horizonYear);
    const pilotCum = computeCumulativeIncome(pilotPreset, horizonYear);
    const docBreakEven = getBreakEvenYear(docPreset);
    const pilotBreakEven = getBreakEvenYear(pilotPreset);
    const maxAbs = Math.max(Math.abs(docCum), Math.abs(pilotCum), 10000);
    return {
      docCum,
      pilotCum,
      docBreakEven,
      pilotBreakEven,
      docWidthPct: Math.min(100, Math.max(4, Math.round((Math.abs(docCum) / maxAbs) * 100))),
      pilotWidthPct: Math.min(100, Math.max(4, Math.round((Math.abs(pilotCum) / maxAbs) * 100))),
    };
  }, [docPreset, pilotPreset, horizonYear]);

  return (
    <section
      id="pathway"
      aria-labelledby="pathway-heading"
      className="py-12 md:py-16 border-b border-[#E7E5E4]"
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            02. 교육과정 단계별 로드맵 및 손익 시뮬레이션
          </p>
          <h2
            id="pathway-heading"
            className="font-editorial mt-1.5 text-2xl font-bold tracking-tight text-[#1C1917] md:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            입문부터 전문직 안착까지의 시간과 비용 흐름
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
          조종사는 초기 진입이 빠르고, 의사는 긴 수련 기간 이후 소득 상승 기울기가 가파른 구조를 보입니다.
        </p>
      </div>

      {/* 4-Stage Side-by-Side Progression Table */}
      <div className="space-y-4">
        {PATHWAY_STAGES.map((stage) => (
          <div
            key={stage.step}
            className="border border-[#E7E5E4] bg-white"
          >
            <div className="flex items-baseline justify-between border-b border-[#E7E5E4] bg-[#F5F3EE] px-5 py-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-tabular text-xs font-semibold text-[#78716C]">
                  {stage.step}.
                </span>
                <h3 className="text-sm font-bold text-[#1C1917]">
                  {stage.title}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E7E5E4] md:grid-cols-2 md:divide-x md:divide-y-0">
              {/* Doctor Column */}
              <div className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#14532D]">
                    의사 경로
                  </span>
                  <span className="font-tabular text-xs text-[#57534E]">
                    {stage.doctor.period}
                  </span>
                </div>
                <p className="mt-1.5 text-base font-bold text-[#1C1917]">
                  {stage.doctor.stageName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#44403C]">
                  {stage.doctor.description}
                </p>
                <p className="mt-3 border-t border-[#E7E5E4] pt-2.5 text-xs font-medium text-[#14532D] tabular-nums">
                  {stage.doctor.financialNote}
                </p>
              </div>

              {/* Pilot Column */}
              <div className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1E3A8A]">
                    민간조종사 경로
                  </span>
                  <span className="font-tabular text-xs text-[#57534E]">
                    {stage.pilot.period}
                  </span>
                </div>
                <p className="mt-1.5 text-base font-bold text-[#1C1917]">
                  {stage.pilot.stageName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#44403C]">
                  {stage.pilot.description}
                </p>
                <p className="mt-3 border-t border-[#E7E5E4] pt-2.5 text-xs font-medium text-[#1E3A8A] tabular-nums">
                  {stage.pilot.financialNote}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Cumulative Cost vs Earnings Simulator */}
      <div className="no-print mt-10 border border-[#E7E5E4] bg-white p-5 md:p-7">
        <div className="flex flex-col gap-2 border-b border-[#E7E5E4] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#57534E]">
              인터랙티브 연차별 누적 수지 비교 (교육비 지출 반영 세전 추정치)
            </p>
            <h3 className="font-editorial mt-1 text-xl font-bold text-[#1C1917]">
              입문 {horizonYear}년차 기준 누적 순소득 시뮬레이터
            </h3>
          </div>
          <p className="font-tabular text-xs text-[#78716C]">
            기준: 입문 1년차부터의 직접 교육비(음수) + 세전 연봉 합산
          </p>
        </div>

        {/* Controls */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label
              htmlFor="doctor-preset-select"
              className="block text-xs font-semibold text-[#14532D]"
            >
              의사 세부 경로 선택
            </label>
            <select
              id="doctor-preset-select"
              value={doctorPresetId}
              onChange={(e) => setDoctorPresetId(e.target.value)}
              className="mt-2 min-h-[42px] w-full border border-[#D6D3D1] bg-[#FAF9F6] px-3 text-xs font-medium text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none"
            >
              <option value="doc_national">국립의대 + 전문의 봉직의 코스</option>
              <option value="doc_private">사립의대 + 전문의 후 개원 코스</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="pilot-preset-select"
              className="block text-xs font-semibold text-[#1E3A8A]"
            >
              민간조종사 세부 경로 선택
            </label>
            <select
              id="pilot-preset-select"
              value={pilotPresetId}
              onChange={(e) => setPilotPresetId(e.target.value)}
              className="mt-2 min-h-[42px] w-full border border-[#D6D3D1] bg-[#FAF9F6] px-3 text-xs font-medium text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none"
            >
              <option value="pilot_domestic">국내 비행훈련 + LCC 부기장/기장 코스</option>
              <option value="pilot_abroad">해외 비행유학 + FSC 대형사 기장 코스</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="horizon-slider"
                className="text-xs font-semibold text-[#1C1917]"
              >
                경과 연차 설정
              </label>
              <span className="font-tabular text-sm font-bold text-[#1C1917]">
                입문 {horizonYear}년차
              </span>
            </div>
            <input
              id="horizon-slider"
              type="range"
              min={3}
              max={25}
              step={1}
              value={horizonYear}
              onChange={(e) => setHorizonYear(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer accent-[#1C1917]"
            />
            <div className="mt-1.5 flex justify-between font-tabular text-[11px] text-[#78716C]">
              <span>3년차</span>
              <span>10년차</span>
              <span>15년차</span>
              <span>25년차</span>
            </div>
          </div>
        </div>

        {/* Visual Comparison Bars */}
        <div className="mt-7 space-y-5 border-t border-[#E7E5E4] pt-6">
          {/* Doctor Result */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-semibold text-[#14532D]">의사</span>
                <span className="text-xs text-[#57534E]">{docPreset.label}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-xs text-[#78716C] tabular-nums">
                  초기 교육비 약 {formatManwonToEok(docPreset.initialTotalCostManwon)}
                  {simResult.docBreakEven
                    ? ` · 흑자 전환 ${simResult.docBreakEven}년차`
                    : ''}
                </span>
                <span className="font-tabular text-base font-bold text-[#1C1917]">
                  {formatManwonToEok(simResult.docCum)}
                </span>
              </div>
            </div>
            <div className="mt-2 h-3 w-full bg-[#F5F3EE]">
              <div
                className={`h-full transition-all duration-200 ${
                  simResult.docCum < 0 ? 'bg-[#B91C1C]' : 'bg-[#14532D]'
                }`}
                style={{ width: `${simResult.docWidthPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-[#57534E]">{docPreset.summaryNote}</p>
          </div>

          {/* Pilot Result */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-semibold text-[#1E3A8A]">민간조종사</span>
                <span className="text-xs text-[#57534E]">{pilotPreset.label}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-xs text-[#78716C] tabular-nums">
                  초기 교육비 약 {formatManwonToEok(pilotPreset.initialTotalCostManwon)}
                  {simResult.pilotBreakEven
                    ? ` · 흑자 전환 ${simResult.pilotBreakEven}년차`
                    : ''}
                </span>
                <span className="font-tabular text-base font-bold text-[#1C1917]">
                  {formatManwonToEok(simResult.pilotCum)}
                </span>
              </div>
            </div>
            <div className="mt-2 h-3 w-full bg-[#F5F3EE]">
              <div
                className={`h-full transition-all duration-200 ${
                  simResult.pilotCum < 0 ? 'bg-[#B91C1C]' : 'bg-[#1E3A8A]'
                }`}
                style={{ width: `${simResult.pilotWidthPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-[#57534E]">{pilotPreset.summaryNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
