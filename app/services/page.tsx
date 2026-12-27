import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Business Solutions | DUSTYDRAFT",
  description: "인텔리전스 서비스, 정보 수집 및 모니터링, 다국어 콘텐츠 자동화 등 고객의 업무에 맞춘 개발과 분석.",
};

const automation = [
  {
    title: "데이터 수집 및 모니터링",
    en: "Data Collection & Monitoring",
    description: "업무에 필요한 공개 또는 이용 권한을 가진 정보의 수집, 정규화, 중복 및 변경 확인을 자동화하는 맞춤형 프로그램을 구축합니다.",
    href: "/services/data-collection",
  },
  {
    title: "다국어 콘텐츠 자동화",
    en: "Multilingual Content",
    description: "블로그 및 웹사이트 원문을 여러 언어로 번역하고, 검수 및 발행 흐름을 연결하는 맞춤형 프로그램을 구축합니다.",
    href: "/services/multilingual-content",
  },
];

const intelligence = [
  {
    title: "빌딩 인텔리전스",
    en: "Building Intelligence",
    description: "건물, 시설 및 운영 환경의 현재 상태와 개선 가능성을 진단합니다.",
    href: "/services/building-intelligence",
  },
  {
    title: "비즈니스 인텔리전스",
    en: "Business Intelligence",
    description: "비즈니스 모델, 운영 구조 및 실행 가능성을 분석합니다.",
    href: "/services/business-intelligence",
  },
  {
    title: "AI 준비도",
    en: "AI Readiness",
    description: "데이터, 업무 흐름 및 시스템의 실질적인 AI 적용 가능성을 진단합니다.",
    href: "/services/ai-readiness",
  },
  {
    title: "프로퍼티 인텔리전스",
    en: "Property Intelligence",
    description: "부동산 정보와 근거를 연결하고 검증하여, 비교 분석과 의사결정을 지원합니다.",
    href: "/services/property-intelligence",
  },
];

export default function ServicesPage() {
  return (
    <div lang="ko" className="min-h-screen bg-dd-ivory text-dd-ink">
      <div className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-12">
        <section className="overflow-hidden rounded-[30px] bg-[#101820] px-7 py-12 text-white md:px-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#d8c3a5]">DUSTYDRAFT / B2B</p>
          <h1 className="mt-12 font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.05em]">
            Business<br /><span className="text-[#d8c3a5]">Solutions.</span>
          </h1>
          <h2 className="mt-7 text-2xl font-semibold tracking-tight">고객의 업무에 맞춘 분석과 개발.</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
            관찰, 분석, 검증과 실행을 통해 현실의 문제를 탐구합니다. 많은 프로젝트는 내부 실험에서 시작됩니다. 우리 자신을 첫 번째 고객으로 생각하며 실제 수행 경험과 사례를 축적합니다.
          </p>
        </section>

        <section className="py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Automation Solutions</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">반복 업무 자동화.</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-black/65">고객의 요구에 맞춰 필요한 기능부터 구축하는 경량 프로그램 개발 서비스입니다.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {automation.map((service) => (
              <Link key={service.href} href={service.href} className="flex flex-col rounded-[24px] border border-black/10 bg-[#faf8f3] p-7 transition hover:bg-white md:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#776242]">{service.en}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-black/65">{service.description}</p>
                <span className="mt-6 text-sm font-medium underline decoration-black/30 underline-offset-4">자세히 보기</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-black/10 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Intelligence Services</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">인텔리전스 서비스.</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {intelligence.map((service) => (
              <Link key={service.href} href={service.href} className="flex flex-col rounded-[24px] border border-black/10 bg-white/55 p-7 transition hover:bg-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#776242]">{service.en}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-black/65">{service.description}</p>
                <span className="mt-5 text-sm font-medium underline decoration-black/30 underline-offset-4">자세히 보기</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-black/10 py-10">
          <h2 className="text-2xl font-semibold tracking-tight">기업 홍보와 콘텐츠 제작.</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-black/65">제조업의 기술과 현장을 고객이 이해할 수 있는 영업 콘텐츠로 발전시키는 PR 서비스도 함께 제공합니다.</p>
          <Link href="/pr" className="mt-5 inline-flex rounded-full border border-black/20 px-5 py-3 text-sm font-semibold hover:bg-white">PR & Content Production</Link>
        </section>

        <section className="mb-12 rounded-[24px] bg-[#e7d7bc] px-7 py-9 md:flex md:items-center md:justify-between md:gap-8 md:px-10">
          <div><h2 className="text-2xl font-semibold tracking-tight">업무와 필요한 결과를 알려주세요.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-black/65">자료와 환경을 확인한 뒤 분석 또는 개발의 범위를 함께 정리합니다.</p></div>
          <Link href="/support" className="mt-7 inline-flex shrink-0 rounded-full bg-[#101820] px-6 py-3 text-sm font-semibold text-white hover:bg-black md:mt-0">문의하기</Link>
        </section>
      </div>
    </div>
  );
}
