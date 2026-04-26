'use client';

import { useState } from 'react';
import { PageHero } from '@/components/layout/PageHero';
import { Phone, Mail, MapPin, Send, Battery, MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    type: '산업용 배터리',
    quantity: '',
    message: '',
    privacy: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacy) {
      alert('개인정보 수집·이용에 동의해 주세요.');
      return;
    }
    // 실제 운영 시 API 연동
    alert('문의가 접수되었습니다. 빠른 시일 내 연락드리겠습니다.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <>
      <PageHero
        category="CONTACT"
        title="문의하기"
        description="배터리 매입 견적, 사업 제휴, 기타 문의사항을 남겨주세요. 빠르게 답변드리겠습니다."
        breadcrumbs={[
          { label: '커뮤니티', href: '/community/notice' },
          { label: '문의하기', href: '/community/contact' },
        ]}
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-8 bg-gradient-to-br from-primary-900 to-primary-950 text-white rounded-2xl">
                <div className="text-xs font-mono tracking-widest text-accent-400 mb-3">
                  CONTACT INFO
                </div>
                <h3 className="text-2xl font-display font-bold mb-8">
                  연락처 안내
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-accent-400 shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-primary-300 mb-1">대표전화</div>
                      <a href={`tel:${COMPANY_INFO.phone}`} className="text-white font-mono hover:text-accent-300 transition-colors">
                        {COMPANY_INFO.phoneFormatted}
                      </a>
                      <div className="text-xs text-primary-300 mt-1">
                        {COMPANY_INFO.workingHours}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-accent-400 shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-primary-300 mb-1">이메일</div>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:text-accent-300 transition-colors">
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-accent-400 shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="text-xs text-primary-300 mb-1">주소</div>
                      <div className="text-white text-sm leading-relaxed">
                        {COMPANY_INFO.address}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-accent-50 border border-accent-200 rounded-2xl">
                <Battery size={24} className="text-accent-700 mb-3" />
                <h4 className="font-display font-bold text-neutral-900 mb-2">
                  빠른 견적이 필요하신가요?
                </h4>
                <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                  배터리 사진과 모델명을 알려주시면 더 빠른 견적이 가능합니다.
                </p>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 transition-colors"
                >
                  <Phone size={14} />
                  바로 전화하기
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8">
              <div className="p-8 lg:p-10 bg-white rounded-2xl border border-neutral-200 shadow-sm">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-neutral-200">
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-700">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-neutral-900">
                      온라인 문의 양식
                    </h3>
                    <p className="text-sm text-neutral-500">
                      필수 항목(*)을 모두 입력해 주세요.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        성함 <span className="text-accent-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
                        placeholder="홍길동"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        회사명
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
                        placeholder="(주)회사명"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        연락처 <span className="text-accent-600">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
                        placeholder="010-0000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        이메일
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        문의 유형 <span className="text-accent-600">*</span>
                      </label>
                      <select
                        name="type"
                        required
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all bg-white"
                      >
                        <option>산업용 배터리</option>
                        <option>지게차용 배터리</option>
                        <option>차량용 배터리</option>
                        <option>사업 제휴 / 협력 문의</option>
                        <option>기타</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        예상 수량 / 규모
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all"
                        placeholder="예: 50개, 약 2톤"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      문의 내용 <span className="text-accent-600">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:outline-none focus:border-primary-700 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                      placeholder="자세한 내용을 적어주세요. (배터리 종류, 상태, 운반 가능 여부 등)"
                    />
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-neutral-50 rounded-xl">
                    <input
                      type="checkbox"
                      id="privacy"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-primary-700"
                    />
                    <label htmlFor="privacy" className="text-sm text-neutral-700 leading-relaxed">
                      <strong>(필수)</strong> 개인정보 수집·이용에 동의합니다.
                      문의 처리를 위해 성함, 연락처, 이메일을 수집하며,
                      문의 처리 완료 후 1년간 보관 후 파기됩니다.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary-900 hover:bg-primary-800 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    문의 보내기
                    <Send size={18} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
