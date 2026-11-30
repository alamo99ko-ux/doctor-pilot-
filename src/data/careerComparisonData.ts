export type ComparisonCategory =
  | 'all'
  | 'education'
  | 'duration_cost'
  | 'salary'
  | 'welfare';

export interface ComparisonRow {
  id: string;
  category: Exclude<ComparisonCategory, 'all'>;
  categoryLabel: string;
  item: string;
  doctor: {
    headline: string;
    detail: string;
  };
  pilot: {
    headline: string;
    detail: string;
  };
  keyDifference: string;
}

export interface KpiMetric {
  id: string;
  profession: '의사' | '민간조종사';
  label: string;
  value: string;
  subtext: string;
}

export interface PathwayStage {
  step: string;
  title: string;
  doctor: {
    period: string;
    stageName: string;
    description: string;
    financialNote: string;
  };
  pilot: {
    period: string;
    stageName: string;
    description: string;
    financialNote: string;
  };
}

export interface WelfareItem {
  id: string;
  dimension: string;
  doctorBenefit: string;
  pilotBenefit: string;
  remarks: string;
}

export interface SimulatorPreset {
  id: string;
  role: 'doctor' | 'pilot';
  label: string;
  initialYearsUnpaid: number; // 기간 중 무급 또는 순수 지출 연수
  initialTotalCostManwon: number; // 총 교육·수련 투자비 (만원)
  yearlyEarningsByPeriod: {
    fromYear: number; // 입문 시점부터 몇 년차
    toYear: number;
    annualNetPreTaxManwon: number; // 세전 연 소득(만원), 지출 연차는 음수 처리 가능
  }[];
  summaryNote: string;
}

export const KPI_METRICS: KpiMetric[] = [
  {
    id: 'doc-duration',
    profession: '의사',
    label: '전문의까지 평균 소요 기간',
    value: '10 ~ 11년',
    subtext: '의대 6년 + 인턴 1년 + 레지던트 3~4년 (군 복무 별도)',
  },
  {
    id: 'doc-cost',
    profession: '의사',
    label: '의대 6년 평균 학비',
    value: '4,500만 ~ 8,500만 원',
    subtext: '국립대·사립대 등록금 합계 (수련 기간부터 급여 수령)',
  },
  {
    id: 'pilot-duration',
    profession: '민간조종사',
    label: '민항기 부기장 입사까지',
    value: '3 ~ 5년',
    subtext: '면장 취득 2년 + 비행시간·취업 준비 1~3년 (비전공 기준)',
  },
  {
    id: 'pilot-cost',
    profession: '민간조종사',
    label: '면장·훈련 평균 비용',
    value: '1.0억 ~ 1.6억 원',
    subtext: '국내외 비행훈련원 + 자비 한정자격(Type Rating) 포함 시',
  },
];

export const CATEGORY_TABS: { id: ComparisonCategory; label: string }[] = [
  { id: 'all', label: '전체 비교' },
  { id: 'education', label: '교육·자격과정' },
  { id: 'duration_cost', label: '기간·비용' },
  { id: 'salary', label: '연봉·보상' },
  { id: 'welfare', label: '복지·근무환경' },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'entry-route',
    category: 'education',
    categoryLabel: '교육·자격과정',
    item: '진입 경로 및 선발 방식',
    doctor: {
      headline: '의과대학 입학 (수능·내신 최상위권)',
      detail:
        '정시/수시 입학을 통해 의대 6년 과정에 진입하며, 졸업 후 의사국가고시 합격 시 면허를 취득합니다. 인턴·레지던트 선발은 성적과 병원별 경쟁을 거칩니다.',
    },
    pilot: {
      headline: '대학 운항과·사설 비행교육원·항공사 훈련생·군 전역',
      detail:
        '대학 항공운항학과 진학 외에도 비전공자가 국내 울진/무안 훈련원이나 미국·호주 등 해외 비행학교를 통해 면장을 취득해 항공사 공채에 지원하는 경로가 열려 있습니다.',
    },
    keyDifference: '의사는 입시 단계가 절대적 관문이며, 조종사는 면장 취득 후 항공사 공채 관문이 핵심입니다.',
  },
  {
    id: 'curriculum',
    category: 'education',
    categoryLabel: '교육·자격과정',
    item: '핵심 교육 및 자격 요건',
    doctor: {
      headline: '의예과(2년) + 의학과(4년) + 수련의(4~5년)',
      detail:
        '기초의학·임상실습 6년 이수 후 의사면허(MD)를 취득합니다. 이후 인턴(1년)과 전공과목 레지던트(3~4년)를 거쳐 전문의 자격시험에 합격해야 전문의로 독립 진료합니다.',
    },
    pilot: {
      headline: '자가용·계기·다발·사업용 면장 + 항공영어(EPTA)',
      detail:
        'PPL(자가용) → IR(계기비행) → MEL(다발엔진) → CPL(사업용) 면장을 취득하고, 항공영어구술능력(EPTA) 4급 이상 및 항공신체검사 1종(화이트카드)을 유지해야 합니다.',
    },
    keyDifference: '의사는 단일 국가면허+전문의 제도이고, 조종사는 단계별 비행면허와 누적 비행시간이 필수입니다.',
  },
  {
    id: 'total-duration',
    category: 'duration_cost',
    categoryLabel: '기간·비용',
    item: '실질 취업·독립까지 소요 기간',
    doctor: {
      headline: '일반의 6년 / 전문의 10~11년',
      detail:
        '의대 졸업(6년) 직후에도 일반의로 취업 가능하나, 대부분 전문의 취득까지 10~11년이 걸립니다. 남성 기준 공중보건의·군의관(3년) 포함 시 평균 13~14년이 소요됩니다.',
    },
    pilot: {
      headline: '부기장 입사 3~5년 (기장 승급은 입사 후 +7~10년)',
      detail:
        '비행교육(1.5~2년) 후 교관 근무 등으로 비행시간(250~1,000시간)을 쌓아 항공사 부기장으로 입사하기까지 통상 3~5년(항공운항과 4년제 기준 5~6년)이 걸립니다.',
    },
    keyDifference: '사회 진출 시점은 조종사가 약 5~6년 빠르며, 기장 승급까지는 유사한 누적 연차가 필요합니다.',
  },
  {
    id: 'training-cost',
    category: 'duration_cost',
    categoryLabel: '기간·비용',
    item: '초기 교육·훈련 총 비용',
    doctor: {
      headline: '약 4,500만 ~ 8,500만 원 (등록금 기준)',
      detail:
        '국립의대 6년 등록금 합계 약 4,000만~5,500만 원, 사립의대 약 6,500만~8,500만 원 수준입니다. 7년차(인턴)부터는 급여를 받는 피교육생으로 전환됩니다.',
    },
    pilot: {
      headline: '약 1.0억 ~ 1.6억 원 (자비 훈련 기준)',
      detail:
        '국내·해외 비행훈련비와 체류비로 1억 원 이상이 투입되며, 저비용항공사(LCC) 지원 시 B737/A320 기종 한정자격(Type Rating) 자비 취득비(약 3,000만 원)가 추가되기도 합니다.',
    },
    keyDifference: '단기 현금 지출 규모는 조종사 자비 유학 코스가 의대 등록금보다 크고 회수 불확실성도 존재합니다.',
  },
  {
    id: 'early-salary',
    category: 'salary',
    categoryLabel: '연봉·보상',
    item: '초기 수습·초봉 평균 연봉',
    doctor: {
      headline: '수련의 4,500만~6,500만 원 → 전문의 초봉 1.3억~1.8억 원',
      detail:
        '인턴·전공의 4~5년은 근로시간 대비 낮은 수련 급여를 받지만, 전문의 취득 직후 봉직의(페이닥터)로 취업하면 세전 연 1.2억~1.8억 원대(과목·지역별 차이)로 급상승합니다.',
    },
    pilot: {
      headline: '부기장 초봉 7,500만 ~ 9,500만 원',
      detail:
        '훈련 부기장(F/O) 입사 후 기본급과 비행수당(기본 비행시간 70~75시간 기준)을 합산해 초봉 약 7,500만~9,500만 원 수준으로 시작하며(FSC/LCC 차이), 조기 소득 확보가 가능합니다.',
    },
    keyDifference: '의사는 수련 직후 연봉 점프 폭이 매우 크고, 조종사는 입사 초기부터 안정적인 고연봉 구간에 진입합니다.',
  },
  {
    id: 'senior-salary',
    category: 'salary',
    categoryLabel: '연봉·보상',
    item: '경력·고연차 평균 연봉',
    doctor: {
      headline: '경력 봉직의 1.8억~2.8억 원 / 개원의 2.5억~4억 원+',
      detail:
        '진료과(정형·영상·피부·성형·내과 등)와 개원 성공 여부에 따라 편차가 크나, 평균 세전 소득 상단이 열려 있으며 대학병원 교수는 1.3억~2억 원대 대신 연구·정년 안정성을 갖습니다.',
    },
    pilot: {
      headline: '선임 부기장 1.1억~1.4억 원 / 기장 1.8억~2.6억 원+',
      detail:
        '기장(Captain) 승급 후 대형항공사(FSC) 장거리 노선·교관 기장 기준으로 2억 원 초중반대를 기록합니다. 중동·중국 등 외항사 기장 이직 시 세후 연봉이 더 높아지기도 합니다.',
    },
    keyDifference: '조종사는 항공사 호봉·직급 체계 안에서 예측 가능하게 상승하고, 의사는 개원·과목에 따라 상한이 열려 있습니다.',
  },
  {
    id: 'welfare-perks',
    category: 'welfare',
    categoryLabel: '복지·근무환경',
    item: '핵심 복지 및 부가 혜택',
    doctor: {
      headline: '본인·가족 진료비 감면, 학회비, 책임보험 지원',
      detail:
        '대학·종합병원 소속 시 본인 및 직계가족 진료비 감면, 국내외 학회 참석 경비, 의료배상책임보험 지원 등이 제공됩니다. 개원의는 법인/사업자 비용 처리 및 자산 운용 자율성이 높습니다.',
    },
    pilot: {
      headline: '가족 무료/할인 항공권(ZED/ID), 해외 체류 특급호텔·체류비',
      detail:
        '본인·배우자·자녀·양가 부모까지 전 세계 항공권 대폭 할인/무료(ZED/ID 티켓) 혜택이 대표적입니다. 레이오버 시 4~5성급 호텔 숙박 및 외화 체류비(Per Diem), 자녀 학자금(FSC)이 지급됩니다.',
    },
    keyDifference: '조종사는 항공권·체류·휴무 분리 등 라이프스타일 복지가 탁월하고, 의사는 의료·학술 및 사업자 자율성이 강점입니다.',
  },
  {
    id: 'work-life-retirement',
    category: 'welfare',
    categoryLabel: '복지·근무환경',
    item: '근무 형태 · 정년 · 주요 리스크',
    doctor: {
      headline: '정년 사실상 없음 / 당직·의료분쟁 리스크',
      detail:
        '70세 이상까지 진료·촉탁의 활동이 가능할 만큼 직업 수명이 깁니다. 다만 주 5~6일 고강도 대면 진료, 응급·필수과 당직 피로, 의료사고 민·형사 소송 부담이 존재합니다.',
    },
    pilot: {
      headline: '정년 만 60세(국적사) / 완벽한 온·오프, 건강검진 리스크',
      detail:
        '법정 비행근무시간 제한(FTL)으로 월 10일 내외의 확정 휴무(OFF)가 보장되고 퇴근 후 업무 연락이 없습니다. 단, 야간·시차 비행 피로, 경기 변동에 따른 채용 공백, 매 반기 신체검사 탈락 시 면허 정지 리스크가 있습니다.',
    },
    keyDifference: '의사는 커리어 수명과 경기 방어력이 압도적이며, 조종사는 근무 외 완전한 여가 보장이 큰 장점입니다.',
  },
];

export const PATHWAY_STAGES: PathwayStage[] = [
  {
    step: '01',
    title: '입문 및 기초 교육',
    doctor: {
      period: '1 ~ 6년차',
      stageName: '의예과(2년) 및 의학과(4년)',
      description: '해부학·생리학·병리학 등 기초의학 이수 후 본과 3~4학년 대학병원 임상실습을 수행합니다.',
      financialNote: '연간 등록금 약 750만~1,400만 원 지출',
    },
    pilot: {
      period: '1 ~ 2년차 (대학 진학 시 4년)',
      stageName: '비행이론 및 자가용·계기·다발 면장',
      description: '항공법·기상·항법 이론시험과 단발/다발 프로펠러기 조종 훈련으로 기초 비행시간을 확보합니다.',
      financialNote: '훈련비 약 6,000만~9,000만 원 선투자',
    },
  },
  {
    step: '02',
    title: '핵심 면허 취득 및 자격 완성',
    doctor: {
      period: '6년차 말',
      stageName: '의사 국가고시 합격 및 의사면허 취득',
      description: '필기·실기 시험 통과 후 일반의(GP) 자격을 획득합니다. 대부분의 졸업생은 전문의 수련으로 진학합니다.',
      financialNote: '일반의 취업 시 연 7,000만~1억 원대 가능',
    },
    pilot: {
      period: '2 ~ 3년차',
      stageName: '사업용 조종사(CPL) · 항공영어(EPTA) 4급+',
      description: '사업용 면장 및 무선통신사 자격, 항공신체검사 1종을 완료하고 250~1,000시간 비행시간을 축적(타임빌딩/교관)합니다.',
      financialNote: '추가 타임빌딩·한정자격 시 3,000만~5,000만 원 소요',
    },
  },
  {
    step: '03',
    title: '수련 및 실무 경력 축적',
    doctor: {
      period: '7 ~ 11년차',
      stageName: '인턴(1년) 및 전공의/레지던트(3~4년)',
      description: '수련병원에서 전공과목별 실제 진료·당직·수술 보조를 수행하며 전문의 시험 자격을 갖춥니다.',
      financialNote: '피교육 근로자로 연 4,500만~6,500만 원 수령',
    },
    pilot: {
      period: '4 ~ 10년차',
      stageName: '항공사 입사 및 부기장(First Officer) 비행',
      description: '시뮬레이터(SIM) 기종 훈련과 노선 관숙(OE) 심사를 통과한 뒤 민항기 우측 좌석에서 기장을 보좌하며 수천 시간의 제트기 경력을 쌓습니다.',
      financialNote: '연봉 약 7,500만~1.3억 원 수령',
    },
  },
  {
    step: '04',
    title: '최상위 자격 독립 및 전성기',
    doctor: {
      period: '12년차 이후 ~ 70세+',
      stageName: '전문의 (봉직의 · 개원의 · 교수)',
      description: '전문의 취득 후 종합병원/클리닉 봉직의, 단독·공동 개원의, 의과대학 교수 등 원하는 형태로 커리어를 확장합니다.',
      financialNote: '연 1.5억~3.5억 원+ (정년 제한 사실상 없음)',
    },
    pilot: {
      period: '11년차 이후 ~ 만 60세',
      stageName: '기장(Captain) 승급 및 교관 기장',
      description: '최소 비행시간(보통 3,500~4,000시간 이상)과 엄격한 기장 승급 심사를 통과해 항공기 최종 지휘 책임을 맡습니다.',
      financialNote: '연 1.8억~2.6억 원+ (만 60세 정년 후 외항사/계약직 가능)',
    },
  },
];

export const SIMULATOR_PRESETS: Record<string, SimulatorPreset> = {
  doc_national: {
    id: 'doc_national',
    role: 'doctor',
    label: '국립의대 + 전문의 봉직의 코스',
    initialYearsUnpaid: 6,
    initialTotalCostManwon: 4800,
    yearlyEarningsByPeriod: [
      { fromYear: 1, toYear: 6, annualNetPreTaxManwon: -800 },
      { fromYear: 7, toYear: 11, annualNetPreTaxManwon: 5500 },
      { fromYear: 12, toYear: 15, annualNetPreTaxManwon: 15500 },
      { fromYear: 16, toYear: 25, annualNetPreTaxManwon: 21000 },
    ],
    summaryNote: '6년간 연 800만 원 등록금 지출 후, 7년차 수련의 급여를 거쳐 12년차 전문의부터 급격히 수익이 역전됩니다.',
  },
  doc_private: {
    id: 'doc_private',
    role: 'doctor',
    label: '사립의대 + 전문의 후 개원 코스',
    initialYearsUnpaid: 6,
    initialTotalCostManwon: 8100,
    yearlyEarningsByPeriod: [
      { fromYear: 1, toYear: 6, annualNetPreTaxManwon: -1350 },
      { fromYear: 7, toYear: 11, annualNetPreTaxManwon: 5500 },
      { fromYear: 12, toYear: 14, annualNetPreTaxManwon: 16000 },
      { fromYear: 15, toYear: 25, annualNetPreTaxManwon: 29000 },
    ],
    summaryNote: '사립대 학비가 더 높지만, 15년차 이후 개원 정착 시 고연차 누적 소득 증가 기울기가 가장 가파릅니다.',
  },
  pilot_domestic: {
    id: 'pilot_domestic',
    role: 'pilot',
    label: '국내 비행훈련 + LCC 부기장/기장 코스',
    initialYearsUnpaid: 3,
    initialTotalCostManwon: 11500,
    yearlyEarningsByPeriod: [
      { fromYear: 1, toYear: 2, annualNetPreTaxManwon: -4500 },
      { fromYear: 3, toYear: 3, annualNetPreTaxManwon: -2500 },
      { fromYear: 4, toYear: 8, annualNetPreTaxManwon: 8500 },
      { fromYear: 9, toYear: 11, annualNetPreTaxManwon: 11500 },
      { fromYear: 12, toYear: 25, annualNetPreTaxManwon: 17500 },
    ],
    summaryNote: '초기 2~3년 집중 비용이 크나 4년차부터 부기장 연봉이 발생해 초기 10년간 누적 현금흐름이 의사보다 앞섭니다.',
  },
  pilot_abroad: {
    id: 'pilot_abroad',
    role: 'pilot',
    label: '해외 비행유학 + FSC 대형사 기장 코스',
    initialYearsUnpaid: 4,
    initialTotalCostManwon: 15000,
    yearlyEarningsByPeriod: [
      { fromYear: 1, toYear: 2, annualNetPreTaxManwon: -6500 },
      { fromYear: 3, toYear: 4, annualNetPreTaxManwon: -1000 },
      { fromYear: 5, toYear: 10, annualNetPreTaxManwon: 10500 },
      { fromYear: 11, toYear: 13, annualNetPreTaxManwon: 14500 },
      { fromYear: 14, toYear: 25, annualNetPreTaxManwon: 23000 },
    ],
    summaryNote: '해외 체류비 포함 초기 비용이 높고 FSC 입사 대기가 길 수 있으나, 기장 승급 후 안정적 고연봉과 가족 항공 복지를 누립니다.',
  },
};

export const WELFARE_MATRIX: WelfareItem[] = [
  {
    id: 'medical-air-perk',
    dimension: '직업 특화 대표 혜택',
    doctorBenefit: '소속 대학·종합병원 본인 및 직계가족 진료비 50~100% 감면, 건강검진 우대',
    pilotBenefit: '본인·배우자·자녀·부모 대상 전 세계 자사 및 제휴사(ZED) 항공권 무료·최대 90% 할인',
    remarks: 'FSC(대형항공사) 장기 근속 퇴직자는 은퇴 후에도 제한적 항공권 혜택 유지 가능',
  },
  {
    id: 'allowance-stay',
    dimension: '체류 · 학술 · 자기개발 지원',
    doctorBenefit: '연간 국내외 의학 학회 등록비·항공·숙박 실비 지원(병원 봉직의·교수 기준)',
    pilotBenefit: '해외 체류(Layover) 시 4~5성급 호텔 1인 1실 제공 및 일일 외화 체류비(Per Diem) 별도 지급',
    remarks: '조종사 체류비는 비과세 성격이나 실비 보전이 커 실질 가처분 소득 상승에 기여',
  },
  {
    id: 'schedule-off',
    dimension: '근무 스케줄 및 휴무 분리',
    doctorBenefit: '정규 진료 외 응급 콜·당직·차트 정리 등 연장 근무 빈번 (개원의는 자율 조정 가능)',
    pilotBenefit: '항공법상 비행근무시간(FTL) 엄격 제한, 월 9~11일 OFF 보장 및 퇴근 후 업무 연락 완전 단절',
    remarks: '비행 당일 집중도는 높으나 비번일(OFF)의 질과 개인 시간 예측 가능성은 조종사가 우위',
  },
  {
    id: 'family-education',
    dimension: '자녀 학자금 및 사내 대출',
    doctorBenefit: '대학병원 교수·대형병원 봉직의 대상 사학연금·자녀 학자금 일부 지원 (개원의는 자체 부담)',
    pilotBenefit: '대형항공사(FSC) 기준 자녀 중·고·대학 학자금 지원, 주택자금 저리 대출, 사내 콘도·휴양소 이용',
    remarks: '대기업 복지 체계가 그대로 적용되는 대형항공사 소속 조종사의 기업 복지가 체계적',
  },
  {
    id: 'insurance-stability',
    dimension: '신분 보장 · 보험 · 리스크 방어',
    doctorBenefit: '의사면허 평생 유효(보수교육 이수 조건), 경기 불황 영향 적음, 배상책임보험(병원 가입)',
    pilotBenefit: '신체검사 탈락 대비 면허상실보험(Loss of License) 가입 지원, 노조 교섭력 통한 고용 보호',
    remarks: '의사는 면허 유지 장벽이 낮고, 조종사는 매 6~12개월 항공신체검사 통과가 필수 조건',
  },
];

export const FOOTNOTES = [
  '본 리포트의 수치와 과정은 2025~2026년 기준 대한민국 일반 민간 경로(국내 의과대학 및 국내외 민항기 조종사 양성 코스)를 표준화한 참고치입니다.',
  '의사 연봉은 진료과목(내과·외과·필수과·비급여 인기과), 근무 지역(수도권/지방), 고용 형태(전공의·봉직의·개원의·대학병원 교수)에 따라 편차가 크게 나타납니다.',
  '민간조종사 연봉과 복지 수준은 소속 항공사 규모(FSC 대형항공사 vs. LCC 저비용항공사 vs. 화물/외항사), 기종, 월 평균 비행시간에 따라 달라집니다.',
  '초기 비용에는 생활비 및 기회가치(입시 재수/N수 기간, 항공사 채용 대기 기간의 무급 기회비용)가 제외된 순수 학비·직접 훈련비 중심으로 산정되었습니다.',
];
