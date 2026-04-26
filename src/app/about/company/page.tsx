import { PageHero } from '@/components/layout/PageHero';
import { COMPANY_INFO } from '@/lib/constants';
import { CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: '기업소개',
  description: '주식회사 비알피는 지게차 및 자동차 폐배터리 처리 전문 기업입니다.',
};

const companyInfo = [
  { label: '기업명', value: '주식회사 비알피 (BRP Co., Ltd.)' },
  { label: '대표이사', value: '황상용' },
  { label: '설립일', value: '2017.03.24' },
  { label: '자본금', value: '50백만원' },
  { label: '업태', value: '폐기물처리, 원료재생업' },
  { label: '종목', value: '배터리 재활용/수정' },
  { label: '임직원', value: '17명' },
  { label: '웹사이트', value: 'brp3360.co.kr' },
];

const strengths = [
  '관련 법령에 따른 인허가 모두 보유',
  '중금속·유해화학물질 안전 처리 시스템',
  '유가금속 회수 및 재활용률 극대화',
  'ESG 경영 실현 파트너',
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        category="ABOUT US"
        title="배터리 처리업의 선두주자, 주식회사 비알피"
        description="기술을 통한 미래의 발전을 완성하는 기업으로 친환경 자원순환을 실현합니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: '기업소개', href: '/about/company' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-4 text-xs font-mono tracking-widest uppercase text-primary-700">
                <span className="w-8 h-px bg-accent-500" />
                OUR COMPANY
              </div>
              <h2 className="text-display-md text-neutral-900 mb-8">
                친환경 자원순환을<br />실현하는 전문 기업
              </h2>

              <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed space-y-5">
                <p>
                  주식회사 비알피는 지게차 및 자동차에서 발생하는 배터리를 전문적으로 수거하고,
                  안전하게 분류 및 처리하여 친환경적 자원순환을 실현하는 폐기물 처리 전문기업입니다.
                  환경 보호와 지속가능한 미래를 위해 최선을 다하고 있습니다.
                </p>
                <p>
                  지게차 및 자동차의 배터리는 적절한 처리 없이는 환경오염의 주범이 될 수 있습니다.
                  당사는 이러한 문제를 해결하기 위해 설립된 전문 폐기물 처리 기업으로,
                  배터리의 수거부터 운반, 해체, 분류, 재활용에 이르는 전 과정을 체계적으로 운영하고 있습니다.
                </p>
                <p>
                  각종 산업 현장에서 발생하는 배터리는 중금속과 유해화학물질을 포함하고 있어
                  고도의 기술과 안전한 시스템이 요구되며, 저희는 이러한 기준에 부합하는 설비와 전문 인력을 갖추고 있습니다.
                </p>
                <p>
                  또한, 관련 법령에 따른 인허가를 모두 보유하고 있으며, 배터리의 자원화를 통해
                  유가금속 회수 및 재활용률을 극대화하고 있습니다. 고객사의 환경 규제 대응을 지원하고
                  ESG 경영 실현에 기여하는 파트너로서 신뢰받는 기업이 되겠습니다.
                </p>
              </div>

              <div className="mt-10 p-6 bg-primary-50 rounded-2xl border-l-4 border-primary-700">
                <div className="text-sm font-semibold text-primary-700 mb-2">
                  앞으로도 주식회사 비알피는
                </div>
                <p className="text-neutral-700 leading-relaxed">
                  지속적인 기술 개발과 서비스 품질 향상을 통해 친환경 산업 발전에 기여하며,
                  자원순환 사회 구현을 위한 선도적 역할을 수행해 나가겠습니다.
                </p>
              </div>
            </div>

            {/* Right - Info Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="bg-gradient-to-br from-primary-900 to-primary-950 text-white p-8 rounded-2xl">
                <div className="text-xs font-mono tracking-widest text-accent-400 mb-2">
                  COMPANY PROFILE
                </div>
                <h3 className="text-2xl font-display font-bold mb-8">
                  회사 정보
                </h3>
                <dl className="space-y-4">
                  {companyInfo.map((item) => (
                    <div key={item.label} className="flex justify-between gap-4 pb-3 border-b border-white/10 last:border-0 last:pb-0">
                      <dt className="text-sm text-primary-200 shrink-0">{item.label}</dt>
                      <dd className="text-sm text-white text-right font-medium">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 bg-white p-6 rounded-2xl border border-neutral-200">
                <div className="text-xs font-mono tracking-widest text-primary-700 mb-3">
                  OUR STRENGTHS
                </div>
                <h4 className="font-display font-bold text-lg text-neutral-900 mb-4">
                  핵심 경쟁력
                </h4>
                <ul className="space-y-3">
                  {strengths.map((strength) => (
                    <li key={strength} className="flex items-start gap-3 text-sm text-neutral-700">
                      <CheckCircle2 size={18} className="text-accent-600 shrink-0 mt-0.5" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
