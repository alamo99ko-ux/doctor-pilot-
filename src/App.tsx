import { useEffect, useState } from 'react';
import { ArrowUp, Printer } from 'lucide-react';
import { EditorialImage } from './components/EditorialImage';
import { MasterComparisonTable } from './components/MasterComparisonTable';
import { PathwayTimeline } from './components/PathwayTimeline';
import { WelfareMatrix } from './components/WelfareMatrix';
import { FOOTNOTES, KPI_METRICS } from './data/careerComparisonData';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917]">
      {/* Top Bar: Strictly 3-Zone Contract + Thin Reading Progress Line */}
      <header className="sticky top-0 z-30 border-b border-[#E7E5E4] bg-[#FAF9F6]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#overview"
            className="font-editorial text-base font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            커리어 비교 리포트
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="본문 섹션 이동"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-[#57534E]"
          >
            <a
              href="#overview"
              className="py-1 hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              개요
            </a>
            <a
              href="#comparison-table"
              className="py-1 hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              종합 비교표
            </a>
            <a
              href="#pathway"
              className="py-1 hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              교육 로드맵
            </a>
            <a
              href="#welfare"
              className="py-1 hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              복지·근무환경
            </a>
            <a
              href="#footnotes"
              className="py-1 hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              총평·주석
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] items-center gap-2 border border-[#1C1917] bg-[#1C1917] px-4 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#44403C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>인쇄 / PDF 저장</span>
            </button>
          </div>
        </div>

        {/* Thin Editorial Reading Depth Indicator */}
        <div className="h-[2px] w-full bg-[#E7E5E4]" aria-hidden="true">
          <div
            className="h-full bg-[#1C1917] transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
          />
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Hero / Editorial Lead */}
        <section
          id="overview"
          aria-labelledby="hero-heading"
          className="border-b border-[#E7E5E4] pt-10 pb-12 md:pt-14 md:pb-16"
        >
          {/* Unboxed Metadata Line with typographic separators */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57534E]">
            <span>전문직 진로 분석 보고서</span>
            <span aria-hidden="true">·</span>
            <span>대한민국 일반 민간 과정 기준</span>
            <span aria-hidden="true">·</span>
            <span className="font-tabular">2026년 개정판</span>
          </div>

          {/* 2-Column Editorial Header + Visual Plates */}
          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-6">
              <h1
                id="hero-heading"
                className="font-editorial text-[clamp(2rem,3.8vw,3.125rem)] font-bold leading-[1.2] tracking-tight text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                의사와 민간조종사, 두 전문직의 경로와 보상 비교
              </h1>

              <p className="mt-5 max-w-prose text-base leading-relaxed text-[#44403C] md:first-letter:float-left md:first-letter:mr-3 md:first-letter:mt-1 md:first-letter:font-serif md:first-letter:text-4xl md:first-letter:font-bold md:first-letter:text-[#1C1917]">
                의료인과 민항기 조종사는 고도의 전문성과 막중한 인명 책임을 동반하는 대표 직군입니다. 그러나 자격 취득에 드는 시간의 길이, 초기 교육비의 자본 부담, 취업 직후와 고연차의 연봉 곡선, 그리고 직무 외 복지 구조는 극명하게 갈립니다. 본 리포트는 대한민국 일반 과정을 기준으로 두 직군의 핵심 지표를 표와 단계별 데이터로 정리했습니다.
              </p>

              {/* Quick Anchor Links for Mobile Convenience */}
              <div className="no-print mt-7 flex flex-wrap items-center gap-3 md:hidden">
                <a
                  href="#comparison-table"
                  className="min-h-[44px] inline-flex items-center border border-[#1C1917] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917]"
                >
                  종합 비교표 바로가기
                </a>
                <a
                  href="#pathway"
                  className="min-h-[44px] inline-flex items-center border border-[#D6D3D1] bg-[#F5F3EE] px-4 py-2 text-xs font-medium text-[#44403C]"
                >
                  손익 시뮬레이터
                </a>
              </div>
            </div>

            {/* Dual Editorial Documentary Plates */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              <EditorialImage
                src="/src/assets/images/doctor_study_editorial_1796036075388.jpg"
                alt="병원 복도와 의학 서적, 청진기가 놓인 의대 학습 책상"
                figureNumber="Fig. 01"
                caption="의학 교육 및 병원 수련 과정 (예과·본과 6년 + 전공의 수련)"
                domain="medical"
              />
              <EditorialImage
                src="/src/assets/images/pilot_cockpit_editorial_1796036075952.jpg"
                alt="여명 속 구름 위를 비행하는 민항기 조종석 내부 계기판과 조종사"
                figureNumber="Fig. 02"
                caption="민간항공기 운항 현장 (사업용 면장 취득 및 부기장·기장 승급)"
                domain="aviation"
              />
            </div>
          </div>

          {/* 4-Column Key Metrics Strip (Full-Width Row Below Hero Split) */}
          <div className="mt-10 grid grid-cols-1 border border-[#E7E5E4] bg-white sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E5E4]">
            {KPI_METRICS.map((kpi) => (
              <div key={kpi.id} className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      kpi.profession === '의사'
                        ? 'text-[#14532D]'
                        : 'text-[#1E3A8A]'
                    }`}
                  >
                    {kpi.profession}
                  </span>
                  <span className="text-[11px] text-[#78716C]">핵심 지표</span>
                </div>
                <p className="mt-2 text-xs font-medium text-[#57534E]">
                  {kpi.label}
                </p>
                <p className="font-tabular mt-1.5 text-xl font-bold tracking-tight text-[#1C1917]">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#78716C]">
                  {kpi.subtext}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 01: Master Interactive Comparison Table */}
        <MasterComparisonTable />

        {/* Section 02: Pathway Roadmap & Cumulative Simulator */}
        <PathwayTimeline />

        {/* Section 03: Detailed Welfare & Lifestyle Comparison */}
        <WelfareMatrix />

        {/* Section 04: Editorial Summary & Institutional Footnotes */}
        <section
          id="footnotes"
          aria-labelledby="summary-heading"
          className="py-12 md:py-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#57534E]">
                04. 종합 정리 및 진로 선택 기준
              </p>
              <h2
                id="summary-heading"
                className="font-editorial mt-1.5 text-2xl font-bold tracking-tight text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                장기 안정성과 소득 상한인가, 조기 안착과 명확한 여가 분리인가
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="border border-[#E7E5E4] bg-white p-5">
                  <p className="text-xs font-semibold text-[#14532D]">
                    의사 경로의 구조적 강점
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    입시 장벽과 10년 이상의 수련 기간을 견디면 정년 제한이 거의 없는 평생 면허와 경기 불황에 흔들리지 않는 소득 기반을 확보합니다. 개원 및 비급여 전문화에 따른 연봉 상단도 열려 있습니다.
                  </p>
                </div>

                <div className="border border-[#E7E5E4] bg-white p-5">
                  <p className="text-xs font-semibold text-[#1E3A8A]">
                    민간조종사 경로의 구조적 강점
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    초기 훈련비 자본이 필요하지만 입문 3~5년 내 고연봉 정규직 진입이 가능하며, 비행근무시간 제한(FTL)을 통해 퇴근 후 완전한 휴무가 보장되고 가족 항공권 등 특화 복지가 뛰어납니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Institutional Footnotes */}
            <aside className="border border-[#E7E5E4] bg-[#F5F3EE] p-6 lg:col-span-5">
              <h3 className="text-xs font-bold tracking-wide text-[#1C1917]">
                산정 기준 및 참고 주석
              </h3>
              <ol className="mt-4 space-y-3 text-xs leading-relaxed text-[#57534E]">
                {FOOTNOTES.map((note, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-tabular font-semibold text-[#1C1917] shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#E7E5E4] bg-white py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <span className="font-editorial font-bold text-[#1C1917]">
              커리어 비교 리포트
            </span>
            <span aria-hidden="true">·</span>
            <span>의사 vs 민간조종사 교육·연봉·복지 비교 데이터</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="no-print inline-flex min-h-[40px] items-center gap-1.5 border border-[#D6D3D1] bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-[#1C1917] hover:bg-[#E7E5E4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>맨 위로 이동</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
