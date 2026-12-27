"use client";

import { useId, useState } from "react";
import { COMPONENTS, fourier, samplePath, TAU } from "./model";
import SpiralPlot from "./SpiralPlot";

export default function SpiralExplorer() {
  const scaleId = useId();
  const [scale, setScale] = useState(75);
  const [active, setActive] = useState<boolean[]>([true, true, true]);
  const influence = scale / 100;
  const count = active.filter(Boolean).length;
  const signal = samplePath(360, TAU, (t) => [
    5 + 300 * t / TAU,
    32.5 - 53 * influence * fourier(t, active),
  ]);

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#324247] bg-[#101e23] text-[#f1f1e8] shadow-xl lg:grid lg:grid-cols-[1.35fr_1fr]">
      <div className="flex min-w-0 flex-col justify-between border-b border-[#35484b] bg-[radial-gradient(ellipse_at_center,#243c41_0%,#14282d_60%,#102027_100%)] px-4 py-5 sm:px-7 lg:border-b-0 lg:border-r">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-medium">Spiral × Fourier</span>
          <span className="text-[#adbfba]">Radial modulation</span>
        </div>
        <SpiralPlot influence={influence} active={active} className="mx-auto my-3 max-w-[650px]" />
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#c3d4ce] sm:text-sm">
          <span className="flex items-center gap-2"><span className="h-[2px] w-6 bg-[#ecd293]" /> 결합 곡선</span>
          <span className="flex items-center gap-2"><span className="w-6 border-t border-dashed border-[#a1b9b5]" /> 기본 로그나선</span>
          <span className="flex items-center gap-2"><span className="h-[2px] w-6 bg-[#91ccbf]" /> 합성 신호</span>
        </div>
      </div>

      <section className="min-w-0 p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a8bdb9]">Interactive experiment</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">푸리에 성분의 영향</h2>
        <p className="mt-2 text-sm leading-7 text-[#b6c6c2]">
          슬라이더를 움직이면 선택된 푸리에 성분이 나선의 반지름을 실시간으로 변조합니다.
        </p>
        <div className="mt-6 flex items-end justify-between gap-3">
          <label htmlFor={scaleId} className="text-sm font-medium">Fourier scale · λ</label>
          <output htmlFor={scaleId} className="font-serif text-5xl leading-none text-[#e3c483] tabular-nums">
            {scale}<span className="ml-1 text-xl">%</span>
          </output>
        </div>
        <input
          id={scaleId}
          type="range"
          min={0}
          max={150}
          step={1}
          value={scale}
          aria-valuetext={scale + " 퍼센트"}
          onChange={(event) => setScale(Number(event.target.value))}
          className="mt-5 w-full cursor-pointer accent-[#e3c483] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e3c483]"
        />
        <div className="mt-1 flex justify-between text-xs text-[#a9bab7]">
          <span>0%</span><span>50%</span><span>100%</span><span>150%</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[0, 50, 100, 150].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={scale === value}
              onClick={() => setScale(value)}
              className={
                "rounded-md border px-3 py-1.5 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3c483] " +
                (scale === value
                  ? "border-[#e3c483] bg-[#333b32] text-[#f1d49b]"
                  : "border-[#4e6265] text-[#d0dad6] hover:bg-[#2f4448]")
              }
            >
              {value === 0 ? "기본 나선" : value + "%"}
            </button>
          ))}
        </div>
        <div className="mt-6 border-t border-[#405155] pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium">Fourier components</h3>
            <button
              type="button"
              onClick={() => { setScale(75); setActive([true, true, true]); }}
              className="rounded-md border border-[#4e6265] px-3 py-1.5 text-xs text-[#d0dad6] hover:bg-[#2f4448]"
            >
              초기화
            </button>
          </div>
          <fieldset className="mt-2 space-y-1">
            <legend className="sr-only">푸리에 성분 선택</legend>
            {COMPONENTS.map((term, index) => (
              <label key={term.frequency} className="flex cursor-pointer items-center gap-3 py-2 text-sm text-[#d4ded8]">
                <input
                  type="checkbox"
                  checked={active[index]}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setActive((previous) => previous.map((selected, j) => j === index ? checked : selected));
                  }}
                  className="h-4 w-4 shrink-0 accent-[#91ccbf]"
                />
                <span>{term.label}</span>
                <span className="ml-auto text-xs text-[#b1c6bf] tabular-nums">
                  A<sub>{term.frequency}</sub> = {term.amplitude.toFixed(2)}
                </span>
              </label>
            ))}
          </fieldset>
          <div className="mt-3 rounded-md border border-[#354a4c] bg-[#152a30] px-3 py-2">
            <div className="flex justify-between gap-2 text-xs text-[#b8c9c3]">
              <span>λ · F(θ)</span><span>한 주기 2π</span>
            </div>
            <svg viewBox="0 0 310 65" role="img" aria-label="선택된 푸리에 성분의 합성 파형" className="h-16 w-full">
              <path d="M5 32.5 H305" stroke="#6f8e8a" strokeDasharray="3 4" opacity=".65" />
              <path d={signal} fill="none" stroke="#91ccbf" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </div>
          <p className="mt-3 min-h-10 text-xs leading-6 text-[#c0d3ca] sm:text-sm" aria-live="polite">
            {scale === 0 || count === 0
              ? "변조가 없는 상태입니다. 결합 곡선과 기본 로그나선이 일치합니다."
              : count + "개 성분이 적용되었습니다. 합성 신호가 " + influence.toFixed(2) + "배로 반지름을 변조합니다."}
          </p>
        </div>
      </section>
    </div>
  );
}
