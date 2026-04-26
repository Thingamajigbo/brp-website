import { PageHero } from '@/components/layout/PageHero';
import { Users, TrendingUp, Globe, Briefcase, Heart, AlertTriangle } from 'lucide-react';

export const metadata = {
  title: '윤리경영',
  description: '주식회사 비알피의 윤리경영 철학과 윤리규정을 소개합니다.',
};

const ethicsCategories = [
  {
    icon: Heart,
    title: '고객에 대한 책임과 의무',
    items: [
      { sub: '고객만족', desc: '고객은 회사의 존립기반이라는 신념을 가지고 고객만족과 고객존중을 모든 의사결정의 최우선 기준으로 삼는다.' },
      { sub: '고객보호', desc: '고객과의 약속은 반드시 지키며 모든 거래는 건전하고 공정한 거래질서 위에서 이루어지도록 한다.' },
    ],
  },
  {
    icon: TrendingUp,
    title: '주주와 투자자에 대한 책임과 의무',
    items: [
      { sub: '주주의 권익보호', desc: '회사는 주주의 권리를 보호하고 정당한 요구와 제안을 존중한다.' },
      { sub: '평등한 대우', desc: '회사는 소액주주를 포함한 모든 주주를 공정하고 평등하게 대우한다.' },
      { sub: '적극적 정보제공', desc: '회사는 회계자료를 일반적으로 인정된 회계원칙에 따라 기록·관리하여 투명하게 제공한다.' },
    ],
  },
  {
    icon: Globe,
    title: '국가와 사회에 대한 책임과 의무',
    items: [
      { sub: '국내외 법규 준수', desc: '국가 및 지역사회의 일원으로서 각종 법규 및 국제적으로 통용되는 제반 법규를 준수한다.' },
      { sub: '국가경제 및 사회발전 기여', desc: '생산성 향상, 고용 창출, 조세의 성실한 납부, 사회공헌 등을 통해 국가경제 발전에 이바지한다.' },
      { sub: '재해예방과 환경보호', desc: '안전 관련 제반 법규와 환경 관련 법규를 준수하고 깨끗한 환경 보전을 위해 노력한다.' },
    ],
  },
  {
    icon: Briefcase,
    title: '경쟁사와 거래업체에 대한 책임과 의무',
    items: [
      { sub: '경쟁사와 공정한 경쟁', desc: '자유경쟁의 원칙에 따른 공정하고 자유로운 시장경제 질서를 존중한다.' },
      { sub: '거래업체와 공정한 거래', desc: '공정하고 투명한 업무수행을 통해 상호신뢰 및 협력관계를 구축한다.' },
    ],
  },
  {
    icon: Users,
    title: '임직원에 대한 책임과 의무',
    items: [
      { sub: '인격존중과 공정한 대우', desc: '임직원 개개인의 인격과 사생활을 존중하며 부당한 차별 없이 평등한 기회를 부여한다.' },
      { sub: '인재육성', desc: '임직원 개개인의 자율과 창의를 존중하고 능력 향상을 위한 직무 기회를 공정하게 부여한다.' },
      { sub: '삶의 질 향상', desc: '일과 삶이 조화를 이룰 수 있는 여건과 건강·안전을 위한 근무환경을 조성한다.' },
    ],
  },
];

const reportTypes = [
  { title: '부정/비리', desc: '공금횡령, 부당한 업무처리, 내부자 거래, 겸업·지분투자 등 임직원 법률적·윤리적 기준 위배 사안' },
  { title: '협력사·공급사 고충', desc: '공정거래법/하도급법 위반, 영업비밀 침해, 인권침해 등 상생경영에 위배되는 사안' },
  { title: '조직문화 저해', desc: '직장 내 괴롭힘, 신체적·언어적 폭력, 성희롱, 업무몰입도 저해행위 등 조직문화 저해 사안' },
];

export default function EthicsPage() {
  return (
    <>
      <PageHero
        category="ETHICS"
        title="윤리경영"
        description="윤리와 이익이 상충될 때는 윤리를 택하는 것이 주식회사 비알피의 경영철학입니다."
        breadcrumbs={[
          { label: '지속가능경영', href: '/sustainability/ethics' },
          { label: '윤리경영', href: '/sustainability/ethics' },
        ]}
      />

      {/* CEO Message */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              CEO MESSAGE
            </div>
            <h2 className="text-display-md text-neutral-900">
              윤리경영 CEO 메시지
            </h2>
          </div>

          <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed space-y-5">
            <p>
              우리 주식회사 비알피는 사람과 자원의 가치를 소중히 여기는 기업으로서
              회사의 의무와 책임을 성실하게 수행하여 신뢰와 존경을 받는 기업이 되고자 최선의 노력을 하고 있습니다.
            </p>
            <p>
              법과 윤리를 준수하여 정도 경영을 실천하는 것은 주식회사 비알피의 현재를 만든 기반입니다.
              미래를 향한 비알피의 비전을 열어갈 최고의 가치 기준이기도 합니다.
              우리 회사는 윤리와 준법을 경영의 최우선에 두고 글로벌 최고의 자원순환 기업으로 나아가고자 합니다.
            </p>
            <div className="my-8 p-6 bg-primary-50 border-l-4 border-primary-700 rounded-r-2xl">
              <p className="text-primary-900 font-medium mb-0">
                &ldquo;윤리와 이익이 상충될 때는 윤리를 택하는 것이 주식회사 비알피의 경영철학입니다.
                모든 임직원이 윤리를 항상 판단과 행동의 최우선 기준으로 삼겠습니다.&rdquo;
              </p>
            </div>
            <p>
              건전하고 바람직한 기업문화가 없는 성공은 지속적이지 않습니다.
              회사는 다양한 이해관계자와 성장 발전할 수 있도록 윤리경영을 적극 실천하겠습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Ethics Code */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700 justify-center">
              <span className="w-8 h-px bg-accent-500" />
              ETHICS CODE
              <span className="w-8 h-px bg-accent-500" />
            </div>
            <h2 className="text-display-md text-neutral-900 mb-4">윤리규정</h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              주식회사 비알피는 사람과 자원의 가치를 소중히 여기며, 이해관계자별 책임과 의무를 규정합니다.
            </p>
          </div>

          <div className="space-y-6">
            {ethicsCategories.map((cat, i) => (
              <div
                key={cat.title}
                className="p-8 bg-white rounded-2xl border border-neutral-200"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary-900 text-white flex items-center justify-center shrink-0">
                    <cat.icon size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-accent-600 mb-1">
                      CHAPTER 0{i + 1}
                    </div>
                    <h3 className="text-xl font-display font-bold text-neutral-900">
                      {cat.title}
                    </h3>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pl-0 md:pl-16">
                  {cat.items.map((item) => (
                    <div key={item.sub} className="p-4 bg-neutral-50 rounded-xl">
                      <div className="font-semibold text-primary-900 mb-2 text-sm">
                        {item.sub}
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <AlertTriangle size={32} className="text-accent-600 mx-auto mb-4" />
            <h2 className="text-display-md text-neutral-900 mb-4">
              윤리 신고 제도
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              임직원의 불공정한 업무 처리나 부정·위법 사실에 대한 제보를 받습니다.
              제보된 모든 내용은 책임부서의 관리하에 독립적으로 처리되며,
              모든 제보자의 신분과 내용은 익명성이 보장됩니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reportTypes.map((type, i) => (
              <div
                key={type.title}
                className="p-6 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200"
              >
                <div className="text-xs font-mono text-accent-600 mb-2">
                  TYPE 0{i + 1}
                </div>
                <h3 className="text-xl font-display font-bold text-neutral-900 mb-3">
                  {type.title}
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {type.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-neutral-600 italic">
              공정한 기업문화를 위하여 언제나 최선을 다하는 기업이 되겠습니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
