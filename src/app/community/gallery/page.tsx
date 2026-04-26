import { PageHero } from '@/components/layout/PageHero';
import { Image as ImageIcon, Camera } from 'lucide-react';

export const metadata = {
  title: '갤러리',
  description: '주식회사 비알피의 시설, 공정, 활동 사진을 확인하세요.',
};

const categories = [
  { title: '공장 시설', count: 0, desc: '김해 본사 공장 전경 및 내부 시설' },
  { title: '처리 공정', count: 0, desc: '9단계 처리 공정 현장 모습' },
  { title: '인증서·수상', count: 0, desc: '보유 인증서 및 수상 내역' },
  { title: '회사 활동', count: 0, desc: '임직원 활동 및 사회공헌' },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        category="GALLERY"
        title="갤러리"
        description="주식회사 비알피의 시설, 공정, 활동 모습을 사진으로 확인해보세요."
        breadcrumbs={[
          { label: '커뮤니티', href: '/community/notice' },
          { label: '갤러리', href: '/community/gallery' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((cat, i) => (
              <div
                key={cat.title}
                className="group p-6 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200 hover:border-primary-700 transition-all"
              >
                <div className="aspect-video bg-neutral-100 rounded-xl mb-4 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
                  <Camera size={32} className="text-neutral-400 group-hover:text-primary-700 transition-colors" />
                </div>
                <div className="text-xs font-mono text-neutral-400 mb-1">
                  CATEGORY 0{i + 1}
                </div>
                <h3 className="font-display font-bold text-neutral-900 mb-1">
                  {cat.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed mb-3">
                  {cat.desc}
                </p>
                <div className="text-xs text-neutral-500">
                  {cat.count}개 사진
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          <div className="text-center py-20 bg-neutral-50 rounded-2xl">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white flex items-center justify-center">
              <ImageIcon size={32} className="text-primary-700" />
            </div>
            <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
              갤러리 준비 중
            </h3>
            <p className="text-neutral-600 max-w-md mx-auto leading-relaxed">
              현재 공장 시설, 처리 공정, 회사 활동 등 다양한 모습을 담은
              사진 갤러리를 준비하고 있습니다.
              빠른 시일 내에 풍성한 콘텐츠로 찾아뵙겠습니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
