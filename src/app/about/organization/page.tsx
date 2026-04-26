import { PageHero } from '@/components/layout/PageHero';
import { Crown, Users, Wrench, Microscope, ShieldCheck, Calculator } from 'lucide-react';

export const metadata = {
  title: '조직도',
  description: '주식회사 비알피의 조직 구조를 소개합니다.',
};

const departments = [
  {
    icon: Wrench,
    name: '생산본부',
    desc: '폐배터리 처리 공정 운영 및 설비 관리',
    teams: ['공정팀', '설비팀', '물류팀'],
  },
  {
    icon: Microscope,
    name: '연구개발본부',
    desc: '배터리 처리 기술 연구 및 신기술 개발',
    teams: ['R&D팀', '기술개발팀'],
  },
  {
    icon: ShieldCheck,
    name: '품질·안전본부',
    desc: '품질 관리 및 안전·환경 경영 총괄',
    teams: ['품질관리팀', '안전관리팀', '환경관리팀'],
  },
  {
    icon: Calculator,
    name: '경영지원본부',
    desc: '재무·인사·총무 등 경영 지원',
    teams: ['재무팀', '인사총무팀', '구매팀'],
  },
];

export default function OrganizationPage() {
  return (
    <>
      <PageHero
        category="ORGANIZATION"
        title="부서 간 협업으로 효율을 만듭니다"
        description="주식회사 비알피는 부서 간 협업을 통해 효율적인 배터리 처리 시스템을 운영하고 있습니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: '조직도', href: '/about/organization' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          {/* CEO */}
          <div className="flex justify-center mb-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-700 to-primary-950 text-white shadow-2xl mb-4">
                <Crown size={36} className="text-accent-400" />
              </div>
              <div className="text-xs font-mono tracking-widest text-accent-600 mb-1">
                CEO
              </div>
              <div className="font-display font-bold text-2xl text-neutral-900">
                대표이사
              </div>
              <div className="text-sm text-neutral-600 mt-1">황상용</div>
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center mb-12">
            <div className="w-px h-16 bg-gradient-to-b from-primary-700 to-neutral-200" />
          </div>

          {/* Department Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {departments.map((dept, i) => (
              <div
                key={dept.name}
                className="group relative p-6 bg-neutral-50 rounded-2xl border border-neutral-200 hover:border-primary-700 hover:shadow-xl transition-all"
              >
                <div className="absolute top-4 right-4 text-xs font-mono text-neutral-400">
                  0{i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl bg-white border-2 border-primary-700 flex items-center justify-center text-primary-700 mb-4 group-hover:bg-primary-700 group-hover:text-white transition-all">
                  <dept.icon size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-neutral-900 mb-2">
                  {dept.name}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                  {dept.desc}
                </p>
                <div className="pt-4 border-t border-neutral-200">
                  <div className="text-xs font-mono text-neutral-400 mb-2">TEAMS</div>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.teams.map((team) => (
                      <span
                        key={team}
                        className="px-2.5 py-1 text-xs font-medium text-primary-700 bg-primary-100 rounded-full"
                      >
                        {team}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="p-6 bg-accent-50 border border-accent-200 rounded-2xl text-center">
            <Users size={20} className="text-accent-700 mx-auto mb-2" />
            <p className="text-sm text-neutral-700">
              <strong className="text-primary-900">총 17명</strong>의 전문 인력이 각 부서에서 협업하며,
              안전하고 효율적인 배터리 처리 시스템을 운영하고 있습니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
