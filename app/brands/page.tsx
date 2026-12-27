import Link from "next/link";
import SpiralPlot from "../../components/atlas/SpiralPlot";
import VideoGallery from "../../components/dusty/VideoGallery";
import { brandFilms, perspectiveFilms, youtubeChannel } from "../../config/videos";

const businesses = [
  {
    label: "B2B Business",
    title: "고객의 업무를 더 효율적으로.",
    description: "일하는 현장을 이해하고, 반복적인 정보 수집·콘텐츠 제작·번역 업무를 고객에 맞는 경량 소프트웨어로 연결합니다.",
    links: [
      { title: "PR & Content Production", href: "/pr" },
      { title: "Data Collection & Monitoring", href: "/services/data-collection" },
      { title: "Multilingual Content", href: "/services/multilingual-content" },
      { title: "Brand Support", href: "/brands" },
    ],
  },
  {
    label: "B2C Business",
    title: "필요한 정보와 도구를 일상에.",
    description: "부동산 정보와 데이터, AI 서비스, 디지털 도구를 누구나 쉽게 이용할 수 있는 형태로 전달합니다.",
    links: [
      { title: "AssetPicker", href: "/brands/assetpicker" },
      { title: "Dustie", href: "/brands/dustie" },
      { title: "Workspace", href: "/workspace" },
    ],
  },
];

export default function HomePage() {
  return (
    <div lang="ko" className="bg-dd-ivory text-dd-ink">
      <div className="mx-auto max-w-6xl px-5 pt-8 md:px-8 md:pt-12">
        <section className="overflow-hidden rounded-[30px] bg-[#111b20] text-white">
          <div className="px-7 py-12 md:px-14 md:py-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/65">Development Studio & Intelligence Lab</p>
            <div className="mt-14 grid gap-8 md:mt-24 md:grid-cols-[1.25fr_0.75fr] md:items-end">
              <h1 className="font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.92] tracking-[-0.055em]">
                Research.<br />Develop.<br /><span className="text-[#d8c3a5]">Apply.</span>
              </h1>
              <div className="max-w-md">
                <h2 className="text-2xl font-semibold leading-tight tracking-tight">기술을 연구하고,<br />고객의 문제를 해결합니다.</h2>
                <p className="mt-5 text-base leading-8 text-white/75">지식재산과 소프트웨어를 개발하고, 브랜드와 고객의 실제 업무에 적용하는 독립적인 연구개발 스튜디오입니다.</p>
                <Link href="/lab" className="mt-7 inline-flex rounded-full border border-white/30 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#111b20]">Lab 살펴보기</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Featured research</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] md:text-4xl">연구에서 실제 사업으로.</h2>
            </div>
            <Link href="/lab" className="text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black">Lab 프로젝트</Link>
          </div>
          <article className="mt-7 overflow-hidden rounded-[26px] bg-[#142b34] text-white md:grid md:grid-cols-[1fr_1fr]">
            <div className="flex flex-col justify-center px-7 py-9 md:px-11 md:py-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c3a5]">DustyDraft Lab / AssetPicker</p>
              <h3 className="mt-4 font-serif text-6xl tracking-[-0.055em] md:text-7xl">Atlas.</h3>
              <p className="mt-4 text-xl font-semibold tracking-tight">복잡한 시장에서 의미 있는 신호를 찾다.</p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
                부동산과 도시, 금융, 정책의 정보를 연결하는 데이터 분석 연구 프로젝트. 로그나선과 푸리에 성분을 결합한 인터랙티브 개념서를 공개합니다.
              </p>
              <Link href="/atlas" className="mt-7 w-fit rounded-full bg-[#dec79f] px-6 py-3 text-sm font-semibold text-[#17262c] transition hover:bg-white">Atlas 개념서</Link>
            </div>
            <div className="flex items-center justify-center bg-[radial-gradient(ellipse_at_center,#2b4147_0%,#13262d_65%,#101e23_100%)] px-3 py-5 md:py-0">
              <SpiralPlot className="max-w-[510px]" influence={1} />
            </div>
          </article>
        </section>

        <section className="border-t border-black/10 py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">DustyDraft Films</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] md:text-4xl">아이디어를 현실로.</h2>
            </div>
            <a href={youtubeChannel} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black">
              YouTube 채널
            </a>
          </div>
          <div className="mt-7"><VideoGallery videos={brandFilms} /></div>
          <div className="mt-8 grid gap-4 border-t border-black/10 pt-6 sm:grid-cols-[1fr_2fr]">
            <h3 className="text-sm font-medium text-[#776242]">Ideas & Perspectives</h3>
            <div className="flex flex-col gap-3">
              {perspectiveFilms.map((video) => (
                <a key={video.id} href={"https://www.youtube.com/watch?v=" + video.id} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 text-sm font-medium hover:underline">
                  <span>{video.title}</span>
                  <span className="shrink-0 text-xs tabular-nums text-black/50">{video.duration}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-black/10 py-12 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Business</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] md:text-4xl">서로 다른 고객, 하나의 개발 역량.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {businesses.map((business) => (
              <article key={business.label} className="rounded-[24px] border border-black/10 bg-[#faf8f3] p-6 md:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#776242]">{business.label}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{business.title}</h3>
                <p className="mt-4 text-base leading-7 text-black/65">{business.description}</p>
                <div className="mt-7 divide-y divide-black/10 border-y border-black/10">
                  {business.links.map((link) => (
                    <Link key={link.href} href={link.href} className="block py-3 text-sm font-medium transition hover:text-[#8b713f]">{link.title}</Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-black/10 py-12 md:py-16">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#776242]">Resources</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em]">데이터와 지식을 연결합니다.</h2>
              <p className="mt-4 text-base leading-7 text-black/65">공개 자료와 개발 자원, 연구 기록을 함께 살펴볼 수 있습니다.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { title: "Public API", href: "/api" },
                { title: "Data", href: "/data" },
                { title: "Library", href: "/library" },
                { title: "Insights", href: "/insights" },
                { title: "Open Source", href: "/open-source" },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="rounded-full border border-black/15 bg-white/50 px-5 py-2.5 text-sm font-medium hover:bg-white">{item.title}</Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
