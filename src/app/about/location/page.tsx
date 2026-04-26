import { PageHero } from '@/components/layout/PageHero';
import { MapPin, Phone, Mail, Car, Bus, Clock } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';

export const metadata = {
  title: '오시는 길',
  description: '주식회사 비알피 본사 위치 및 교통 안내입니다.',
};

const transportInfo = [
  {
    icon: Car,
    title: '자동차 이용 시',
    items: ['네비게이션에서 한글로 "비알피"로 검색', '본사 부지 내 주차 가능'],
  },
  {
    icon: Bus,
    title: '버스 이용 시',
    items: ['21-1번 → 내삼공단입구 하차', '하차 후 도보 약 12분 (840m)'],
  },
];

export default function LocationPage() {
  return (
    <>
      <PageHero
        category="LOCATION"
        title="찾아오시는 길"
        description="주식회사 비알피 본사 위치 및 교통편을 안내해드립니다."
        breadcrumbs={[
          { label: '기업소개', href: '/about/company' },
          { label: '오시는 길', href: '/about/location' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Map placeholder */}
          <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100 mb-12 relative">
            <iframe
              src="https://maps.google.com/maps?q=경상남도%20김해시%20주촌면%20서부로1541번안길%2010-1&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="주식회사 비알피 위치"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            {/* Address */}
            <div className="lg:col-span-2 p-8 bg-gradient-to-br from-primary-900 to-primary-950 text-white rounded-2xl">
              <div className="text-xs font-mono tracking-widest text-accent-400 mb-3">
                HEADQUARTERS
              </div>
              <h3 className="text-2xl font-display font-bold mb-6">본사</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-primary-300 mb-1">주소</div>
                    <div className="text-white">{COMPANY_INFO.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={20} className="text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-primary-300 mb-1">대표전화</div>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-white hover:text-accent-300 transition-colors font-mono">
                      {COMPANY_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={20} className="text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-primary-300 mb-1">이메일</div>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-accent-300 transition-colors">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-8 bg-accent-50 border border-accent-200 rounded-2xl">
              <Clock size={24} className="text-accent-700 mb-4" />
              <div className="text-xs font-mono tracking-widest text-accent-700 mb-2">
                BUSINESS HOURS
              </div>
              <h3 className="text-xl font-display font-bold text-neutral-900 mb-4">
                운영 시간
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-700">평일</span>
                  <span className="font-medium text-neutral-900">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>주말 / 공휴일</span>
                  <span>휴무</span>
                </div>
              </div>
            </div>
          </div>

          {/* Transport */}
          <div className="grid md:grid-cols-2 gap-6">
            {transportInfo.map((info) => (
              <div
                key={info.title}
                className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700">
                    <info.icon size={20} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-neutral-900">
                    {info.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-neutral-700 pl-2">
                  {info.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
