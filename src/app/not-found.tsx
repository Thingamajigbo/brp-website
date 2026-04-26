import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 to-primary-950 px-6 py-24">
      <div className="text-center max-w-2xl">
        <div className="text-[clamp(8rem,20vw,16rem)] font-display font-bold text-accent-500 leading-none tabular-nums">
          404
        </div>
        <h1 className="text-display-md text-white mb-4 -mt-4">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-lg text-primary-200 leading-relaxed mb-12">
          요청하신 페이지가 존재하지 않거나, 이동되었을 수 있습니다.<br />
          홈페이지로 돌아가서 다시 시도해 주세요.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent-500 hover:bg-accent-400 text-primary-950 font-semibold rounded-full transition-all"
          >
            <Home size={18} />
            홈으로 돌아가기
          </Link>
          <Link
            href="/community/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-medium backdrop-blur-sm transition-all"
          >
            <ArrowLeft size={18} />
            문의하기
          </Link>
        </div>
      </div>
    </div>
  );
}
