import { ALL, spiralPath, spiralPoint, TAU, THETA_MAX } from "./model";
import type { Selection } from "./model";

type Props = {
  influence?: number;
  active?: Selection;
  className?: string;
};

export default function SpiralPlot({
  influence = 0.75,
  active = ALL,
  className = "",
}: Props) {
  const base = spiralPath(0);
  const curve = spiralPath(influence, active);
  const [x, y] = spiralPoint(THETA_MAX, influence, active);

  return (
    <svg
      viewBox="0 0 600 470"
      role="img"
      aria-label="기본 로그나선과 푸리에 성분으로 변조된 금색 결합 곡선"
      className={"h-auto w-full " + className}
    >
      <g fill="none" stroke="#7b9f9a" strokeOpacity="0.22" strokeWidth="0.8">
        {[35, 70, 105, 140, 175, 210].map((r) => (
          <circle key={r} cx="300" cy="235" r={r} />
        ))}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = i * TAU / 12;
          return (
            <line
              key={i}
              x1="300"
              y1="235"
              x2={(300 + 216 * Math.cos(angle)).toFixed(2)}
              y2={(235 - 216 * Math.sin(angle)).toFixed(2)}
            />
          );
        })}
      </g>
      <g fill="#97afb0" fontSize="11" fontFamily="Arial, sans-serif">
        <text x="307" y="22">π/2</text>
        <text x="567" y="239">0</text>
        <text x="18" y="239">π</text>
        <text x="307" y="457">3π/2</text>
      </g>
      <path d={base} fill="none" stroke="#a1b9b5" strokeWidth="1.1" strokeDasharray="4 6" opacity=".8" />
      <path d={curve} fill="none" stroke="#e5c77e" strokeWidth="5" opacity=".12" />
      <path d={curve} fill="none" stroke="#ecd293" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="300" cy="235" r="2.5" fill="#c4d1c6" />
      <circle
  cx={x.toFixed(2)}
  cy={y.toFixed(2)}
  r="8"
  fill="#e5c77e"
  opacity=".15"
/>

<circle
  cx={x.toFixed(2)}
  cy={y.toFixed(2)}
  r="3.5"
  fill="#f9deb0"
/>
    </svg>
  );
}
