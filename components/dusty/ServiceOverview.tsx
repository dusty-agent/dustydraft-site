import Link from "next/link";
import type { ReactNode } from "react";

type Item = { title: string; description: string };

type Props = {
  category: string;
  title: ReactNode;
  introduction: string;
  valueTitle: string;
  valueDescription: string;
  uses: Item[];
  steps: Item[];
  deliverables: string[];
  scope: string;
  illustration: ReactNode;
};

export default function ServiceOverview(props: Props) {
  return (
    <div lang="ko" className="bg-dd-ivory text-dd-ink">
      <div className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-12">
        <section className="overflow-hidden rounded-[30px] bg-[#101820] text-white md:grid md:grid-cols-[1.2fr_0.8fr]">
          <div className="px-7 py-12 md:px-12 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#d8c3a5]">DUSTYDRAFT / B2B / {props.category}</p>
            <h1 className="mt-10 text-[clamp(2.5rem,5.5vw,4.8rem)] font-semibold leading-[1.07] tracking-[-0.055em]">{props.title}</h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70">{props.introduction}</p>
            <Link href="/support" className="mt-8 inline-flex rounded-full bg-[#dec79f] px-6 py-3 text-sm font-semibold text-[#101820] transition hover:bg-white">구축 상담</Link>
          </div>
          <div className="flex items-center justify-center border-t border-white/10 bg-[#17272d] p-6 md:border-l md:border-t-0 md:p-9">
            {props.illustration}
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="grid gap-5 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Use cases</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] md:text-4xl">{props.valueTitle}</h2>
            </div>
            <p className="text-base leading-8 text-black/65">{props.valueDescription}</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {props.uses.map((item) => (
              <article key={item.title} className="rounded-[24px] border border-black/10 bg-white/65 p-6">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-black/65">{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#d8c3a5]">Workflow</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">업무 범위에서 시작하는 개발.</h2>
          <div className="mt-8 grid divide-y divide-white/15 border-y border-white/15 md:grid-cols-4 md:divide-x md:divide-y-0">
            {props.steps.map((item, index) => (
              <article key={item.title} className="py-6 md:px-5 md:first:pl-0 md:last:pr-0">
                <p className="text-sm font-medium tabular-nums text-[#d8c3a5]">0{index + 1}</p>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Deliverables</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">협의할 구축 결과물.</h2>
            <p className="mt-4 text-sm leading-7 text-black/65">아래는 일반적인 협의 항목입니다. 실제 제공 범위는 원천 자료·업무 환경·요구사항을 확인한 후 정합니다.</p>
          </div>
          <ul className="divide-y divide-black/10 border-y border-black/10">
            {props.deliverables.map((item) => <li key={item} className="py-4 text-sm font-medium">{item}</li>)}
          </ul>
        </section>
        <p className="mt-6 border-l-2 border-[#b9a384] pl-4 text-sm leading-7 text-black/65">{props.scope}</p>

        <section className="mt-12 rounded-[24px] bg-[#e7d7bc] px-7 py-9 md:flex md:items-center md:justify-between md:gap-8 md:px-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">현재 업무를 먼저 살펴봅시다.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-black/65">업무에서 반복되는 과정, 사용하는 자료와 원하는 결과물을 알려주시면 필요한 개발 범위를 함께 정리할 수 있습니다.</p>
          </div>
          <Link href="/support" className="mt-7 inline-flex shrink-0 rounded-full bg-[#101820] px-6 py-3 text-sm font-semibold text-white hover:bg-black md:mt-0">문의하기</Link>
        </section>
      </div>
    </div>
  );
}
