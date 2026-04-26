import { PageHero } from '@/components/layout/PageHero';
import { Bell, Calendar, FileText } from 'lucide-react';

export const metadata = {
  title: '공지사항',
  description: '주식회사 비알피의 공지사항을 확인하세요.',
};

const notices = [
  // 실제 운영 시 데이터베이스/CMS와 연동될 예정
];

export default function NoticePage() {
  return (
    <>
      <PageHero
        category="COMMUNITY"
        title="공지사항"
        description="비알피의 새로운 소식과 안내사항을 전해드립니다."
        breadcrumbs={[
          { label: '커뮤니티', href: '/community/notice' },
          { label: '공지사항', href: '/community/notice' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          {notices.length > 0 ? (
            <div className="space-y-3">
              {/* 게시글 목록 */}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-50 flex items-center justify-center">
                <Bell size={32} className="text-primary-700" />
              </div>
              <h3 className="text-2xl font-display font-bold text-neutral-900 mb-3">
                등록된 공지사항이 없습니다
              </h3>
              <p className="text-neutral-600 max-w-md mx-auto">
                새로운 공지사항이 등록되면 이곳에 표시됩니다.
                중요한 소식은 이메일로도 발송해 드릴 예정입니다.
              </p>
            </div>
          )}

          {/* Coming soon notice */}
          <div className="mt-12 p-8 bg-gradient-to-br from-primary-50 to-accent-50/30 rounded-2xl border border-primary-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent-500 text-primary-950 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-neutral-900 mb-2">
                  곧 공유될 콘텐츠
                </h4>
                <ul className="space-y-2 text-sm text-neutral-700">
                  <li className="flex items-start gap-2">
                    <Calendar size={14} className="text-accent-600 mt-1 shrink-0" />
                    <span>이노비즈·MAIN-BIZ 인증 획득 안내</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar size={14} className="text-accent-600 mt-1 shrink-0" />
                    <span>2025년 ISO 14001/45001 인증 획득 발표</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar size={14} className="text-accent-600 mt-1 shrink-0" />
                    <span>종합재활용업 허가 획득 관련 안내</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
