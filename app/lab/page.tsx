import type { Metadata } from "next";
import Link from "next/link";
import SpiralPlot from "../../components/atlas/SpiralPlot";
import VideoGallery from "../../components/dusty/VideoGallery";
import { labFilms, projectFilms, youtubeChannel } from "../../config/videos";

export const metadata: Metadata = {
  title: "Lab | DUSTYDRAFT",
  description: "DustyDraft Lab의 데이터 분석, 정보 자동화, 소프트웨어 연구개발과 적용 프로젝트.",
};

export default function LabPage() {
  return (
    <div lang="ko" className="bg-dd-ivory text-dd-ink">
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-12">
        <section className="overflow-hidden rounded-[30px] bg-[#111b20] px-7 py-12 text-white md:px-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d8c3a5]">DUSTYDRAFT / LAB</p>
          <h1 className="mt-16 font-serif text-[clamp(3.7rem,9vw,7rem)] leading-[0.92] tracking-[-0.05em]">Ideas into<br /><span className="text-[#d8c3a5]">Assets.</span></h1>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <h2 className="text-2xl font-semibold tracking-tight">연구하고, 축적하고, 적용합니다.</h2>
            <p className="text-base leading-8 text-white/75">데이터와 소프트웨어, 자동화 방법론을 개발하고 지식재산으로 축적합니다. 연구 결과는 자체 브랜드와 고객 업무에 목적에 맞게 적용합니다.</p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Research project</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">현재 공개하는 연구.</h2>
          <article className="mt-7 overflow-hidden rounded-[26px] border border-black/10 bg-[#faf8f3] md:grid md:grid-cols-2">
            <div className="flex items-center bg-[radial-gradient(ellipse_at_center,#2b4147_0%,#13262d_65%,#101e23_100%)]">
              <SpiralPlot className="mx-auto max-w-xl" />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-11">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#776242]">Concept & Research</p>
              <h3 className="mt-3 font-serif text-6xl tracking-[-0.05em]">Atlas</h3>
              <p className="mt-4 text-xl font-semibold tracking-tight">부동산 시장 데이터 분석 연구</p>
              <p className="mt-4 text-sm leading-7 text-black/65">서로 다른 주기와 시장 변수의 관계를 이해하기 위한 연구 프로젝트입니다. 개념 시각화부터 시작해 데이터 구조와 분석 방법론을 단계적으로 검증할 계획이며, 활용 결과는 AssetPicker를 통해 전달하는 방향입니다.</p>
              <Link href="/atlas" className="mt-7 w-fit rounded-full bg-[#17272b] px-6 py-3 text-sm font-semibold text-white hover:bg-black">Concept paper</Link>
            </div>
          </article>
        </section>

        <section className="border-t border-black/10 py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Lab / Research Films</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">연구와 생각의 기록.</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-black/65">AI와 업무 자동화, 데이터 품질 및 검증을 주제로 공개한 DustyDraft Lab 영상입니다.</p>
            </div>
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline decoration-black/30 underline-offset-4">YouTube 채널</a>
          </div>
          <div className="mt-7"><VideoGallery videos={labFilms} columns={2} /></div>
        </section>

        <section className="grid gap-7 border-t border-black/10 py-12 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Project archive</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Grounding.</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-black/65">자산 권리, 기록과 출처를 주제로 소개한 PropTech 프로젝트 영상입니다. DustyDraft와 AssetPicker의 연구 기록을 함께 살펴볼 수 있습니다.</p>
          </div>
          <VideoGallery videos={projectFilms} />
        </section>

        <section className="border-t border-black/10 py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Research domains</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">공통 개발 역량.</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              ["Data & Intelligence", "데이터 수집·정규화·연계와 검증 가능한 분석 방법론."],
              ["AI & Automation", "반복 업무와 정보·콘텐츠 처리의 경량 자동화."],
              ["Digital Products", "연구 결과를 사용자 도구와 소프트웨어의 형태로 발전시키는 개발."],
            ].map(([title, description]) => (
              <article key={title} className="rounded-[22px] border border-black/10 bg-white/55 p-6">
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-black/65">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-7 text-sm leading-7 text-black/60">연구 프로젝트의 공개 범위는 진행 상황에 맞춰 확대합니다. 계획 단계의 연구와 제공 중인 서비스를 구분합니다.</p>
        </section>
      </div>
    </div>
  );
}
