import type { Metadata } from "next";
import Link from "next/link";
import SpiralExplorer from "../../components/atlas/SpiralExplorer";
import { ALL, fourier, samplePath, spiralPath, TAU } from "../../components/atlas/model";

export const metadata: Metadata = {
  title: "Atlas — Concept Paper | DUSTYDRAFT",
  description: "DustyDraft Lab의 부동산 정보 분석 연구 프로젝트 Atlas. 로그나선과 푸리에 성분을 결합한 인터랙티브 개념서.",
  alternates: { canonical: "https://dustydraft.com/atlas" },
};

const math = [
  {
    title: "Logarithmic spiral",
    name: "로그나선",
    formula: <>r₀(θ) = a e<sup>bθ</sup></>,
    description: "순환하면서 중심으로부터 거리가 변화하는 구조입니다. 수요와 공급의 시차, 거미집 모형에서 생각할 수 있는 수렴·발산을 시각적으로 연상시킵니다. 거미집 모형 자체의 해는 아닙니다.",
    type: "spiral",
  },
  {
    title: "Fourier series",
    name: "푸리에 급수",
    formula: <>F(θ) = Σ A<sub>k</sub> cos(kθ + φ<sub>k</sub>)</>,
    description: "복합 파형을 서로 다른 주파수·위상의 성분으로 표현합니다. 시장 데이터의 계절성이나 반복 변동을 탐색할 수 있으나, 주기 성분만으로 인과관계를 알 수는 없습니다.",
    type: "fourier",
  },
  {
    title: "Radial modulation",
    name: "반지름 변조",
    formula: <>r(θ) = r₀(θ) [1 + <span className="text-[#8b6b34]">λ F(θ)</span>]</>,
    description: "기본 나선의 반지름에 푸리에 성분의 영향을 반영합니다. λ가 0이면 기본 나선으로 돌아가고, 커지면 파형의 영향이 커집니다. 실제 분석 모형과는 구별되는 시각화 공식입니다.",
    type: "combined",
  },
] as const;

export default function AtlasPage() {
  return (
    <div lang="ko" className="bg-[#f8f8f5] text-[#162426]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="py-10 md:py-16">
          <Link href="/lab" className="text-xs font-semibold uppercase tracking-[0.17em] text-[#8b713f] hover:underline">
            DustyDraft Lab / Concept Paper
          </Link>
          <div className="mb-9 mt-6 grid gap-7 md:grid-cols-2 md:items-end">
            <h1 className="font-serif text-[clamp(3.5rem,8.6vw,7rem)] leading-[0.95] tracking-[-0.06em]">
              AssetPicker<br /><span className="text-[#8b713f]">Atlas.</span>
            </h1>
            <div>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em]">복잡한 시장에서,<br />의미 있는 신호를 찾다.</h2>
              <p className="mt-4 max-w-lg text-base leading-8 text-[#586869]">
                DustyDraft Lab의 부동산 데이터 분석 연구 프로젝트입니다. 시장의 순환과 다양한 변수의 상호작용을 이해하고, 연구 성과를 AssetPicker를 통해 전달하는 것을 지향합니다.
              </p>
            </div>
          </div>
          <SpiralExplorer />
          <p className="mt-4 text-sm leading-6 text-[#586869]">
            이 곡선은 Atlas의 연구 철학을 표현하는 개념 시각화입니다. 실제 부동산 지수, 추정된 영향 계수 또는 시장 예측 결과가 아닙니다.
          </p>
        </section>

        <section className="border-t border-[#d7ddda] py-12">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8b713f]">Mathematical concept</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">순환, 신호, 그리고 결합.</h2>
            </div>
            <p className="self-end text-base leading-8 text-[#586869]">
              주기적인 변화와 장기 구조가 공존하는 시장을 이해하기 위해 서로 다른 수학적 관점을 연결합니다. 나선은 순환의 시각적 은유이고, 푸리에는 복합 신호를 분해하는 도구입니다.
            </p>
          </div>
          <div className="mt-8 grid divide-y divide-[#d7ddda] border-y border-[#d7ddda] md:grid-cols-3 md:divide-x md:divide-y-0">
            {math.map((item) => (
              <article key={item.title} className="min-w-0 py-6 md:px-6 md:first:pl-0 md:last:pr-0">
                <svg viewBox="0 0 280 110" role="img" aria-label={item.name + " 시각화"} className="h-32 w-full bg-[#eef0eb]">
                  {item.type === "fourier" ? (
                    <>
                      <path d="M10 55 H270" stroke="#b7c5bc" strokeDasharray="4 4" />
                      <path d={samplePath(200, TAU, (t) => [10 + 260 * t / TAU, 55 - 95 * fourier(t, [true, false, false])])} fill="none" stroke="#a4aca5" />
                      <path d={samplePath(200, TAU, (t) => [10 + 260 * t / TAU, 55 - 95 * fourier(t, [false, true, false])])} fill="none" stroke="#9cab9f" />
                      <path d={samplePath(300, TAU, (t) => [10 + 260 * t / TAU, 55 - 95 * fourier(t)])} fill="none" stroke="#497d70" strokeWidth="2" />
                    </>
                  ) : (
                    <>
                      <g fill="none" stroke="#cbd4ce"><circle cx="140" cy="55" r="17" /><circle cx="140" cy="55" r="34" /><path d="M90 55 H190 M140 5 V105" /></g>
                      {item.type === "combined" && <path d={spiralPath(0, ALL, 140, 55, 0.255)} fill="none" stroke="#aab7af" strokeDasharray="2 3" />}
                      <path d={spiralPath(item.type === "combined" ? 0.95 : 0, ALL, 140, 55, 0.255)} fill="none" stroke="#a17e42" strokeWidth="1.7" />
                    </>
                  )}
                </svg>
                <p className="mt-4 break-words font-serif text-xl text-[#253b3c]">{item.formula}</p>
                <h3 className="mt-3 text-lg font-semibold">{item.title} · {item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[#586869]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#d7ddda] py-12">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8b713f]">Research architecture</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] md:text-4xl">Atlas가 바라보는 시장.</h2>
            </div>
            <p className="self-end text-base leading-8 text-[#586869]">
              뉴스의 모음을 넘어 여러 관측값을 시간과 공간 위에서 연결하는 데이터 분석 엔진을 구상합니다. 출처를 보존하고 검증 가능한 가설부터 축적합니다.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-[#d7ddda] p-6">
              <h3 className="text-xl font-semibold">관측할 변수</h3>
              <dl className="mt-4 divide-y divide-[#d7ddda]">
                {[
                  ["자금과 금융", "금리, 유동성, 환율, 자본시장 동향"],
                  ["부동산 수요", "거래량, 가격, 인구·가구 변화"],
                  ["공급과 도시", "인허가, 착공, 입주, 정비사업 진행 단계"],
                  ["정책과 제도", "고시·공고, 규제 변경, 주요 정책 이벤트"],
                ].map(([name, desc]) => (
                  <div key={name} className="grid grid-cols-[100px_1fr] gap-3 py-4 text-sm">
                    <dt className="font-semibold">{name}</dt><dd className="leading-6 text-[#586869]">{desc}</dd>
                  </div>
                ))}
              </dl>
            </article>
            <article className="rounded-2xl bg-[#e9eeea] p-6">
              <h3 className="text-xl font-semibold">데이터에서 의사결정까지</h3>
              <ol className="mt-4 space-y-5 border-l border-[#9eaeaa] pl-5">
                {[
                  ["Collect · 수집", "원자료·기준일·출처를 기록하고 중복을 줄입니다."],
                  ["Connect · 연결", "시계열과 지역·사업·정책의 관계를 구조화합니다."],
                  ["Estimate · 추정", "추세·계절성·변동을 분석하고 상태공간 모형 등을 검토합니다."],
                  ["Communicate · 전달", "확인된 사실과 해석, 불확실성을 구분해 전달합니다."],
                ].map(([label, desc]) => (
                  <li key={label}><p className="font-semibold">{label}</p><p className="mt-1 text-sm leading-6 text-[#586869]">{desc}</p></li>
                ))}
              </ol>
            </article>
          </div>
          <p className="mt-6 border-l-2 border-[#b39a60] pl-4 text-sm leading-7 text-[#586869]">
            연구 방향: 데이터 품질, 관측 시차, 비정상성, 모형 가정과 표본 외 검증을 고려해야 합니다. 칼만 필터 등은 잠재 상태를 추정하기 위한 후보 방법이며, 현재 구현된 예측 기능은 아닙니다.
          </p>
        </section>
        <div className="flex flex-col justify-between gap-5 border-t border-[#d7ddda] py-8 md:flex-row md:items-center">
          <div><p className="font-semibold">DustyDraft Lab × AssetPicker</p><p className="mt-1 font-serif text-xl text-[#314746]">Knowledge for Better Decisions.</p></div>
          <Link href="/brands/assetpicker" className="inline-flex w-fit rounded-full border border-[#b9bdb8] px-5 py-3 text-sm font-semibold hover:bg-white">AssetPicker 소개</Link>
        </div>
      </div>
    </div>
  );
}
