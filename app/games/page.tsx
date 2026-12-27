import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Games | DustyDraft",
  description:
    "DustyDraft의 모바일 게임 Gem Match와 Gem Atelier. 원석을 매치하고 나만의 주얼리 공방을 운영해 보세요.",
  alternates: { canonical: "https://dustydraft.com/games" },
  openGraph: {
    title: "Games | DustyDraft",
    description: "A jewel puzzle and a little jewelry house. Discover two mobile games by DustyDraft.",
    url: "https://dustydraft.com/games",
    images: [
      { url: "https://dustydraft.com/images/games/gem-match-feature.png", width: 1024, height: 500, alt: "Gem Match" },
      { url: "https://dustydraft.com/images/games/gem-atelier-feature.png", width: 1024, height: 500, alt: "Gem Atelier" },
    ],
  },
};

const games = [
  {
    id: "gem-match",
    name: "Gem Match",
    subtitle: "A Jewel Puzzle",
    genre: "Match-3 Puzzle",
    korean: "반짝이는 원석을 매치하는 즐거움.",
    description:
      "같은 종류의 원석을 세 개 이상 정렬하고, 제한된 이동 횟수 안에서 수집 목표를 달성하세요. 연쇄 매칭과 힌트를 활용해 새로운 보석 컬렉션에 도전할 수 있습니다.",
    english: "Match sparkling gemstones, discover new collections, and solve 100 jewel puzzles.",
    highlights: ["100개 스테이지", "20개 보석 컬렉션", "연쇄 매칭과 힌트"],
    packageName: "com.dustydraft.gem_match",
  },
  {
    id: "gem-atelier",
    name: "Gem Atelier",
    subtitle: "A Little Jewelry House",
    genre: "Time-management Simulation",
    korean: "나만의 주얼리 공방을 열어보세요.",
    description:
      "손님의 주문을 읽고 원석과 금속을 골라 주얼리를 완성하세요. 목걸이에서 시작해 반지, 팔찌, 귀걸이를 차례로 발견하며 100일의 공방 운영에 도전합니다.",
    english: "Craft jewelry, serve your guests, and grow your little jewelry house over 100 days.",
    highlights: ["100일의 공방 운영", "4가지 주얼리 제작", "시간 제한 없는 연습 모드"],
    packageName: "com.dustydraft.gem_atelier",
  },
] as const;

export default function GamesPage() {
  return (
    <div lang="ko" className="bg-dd-ivory text-dd-ink">
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-12">
        <header className="grid gap-6 border-b border-black/10 pb-8 md:grid-cols-[1.1fr_0.9fr] md:items-end md:pb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#776242]">
              DUSTYDRAFT / Games
            </p>
            <h1 className="mt-4 font-serif text-[clamp(3.5rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.055em]">
              Play in style.
            </h1>
          </div>
          <div className="max-w-md md:pb-1">
            <p className="text-xl font-semibold tracking-tight md:text-2xl">
              일상 속 작은 보석 같은 게임.
            </p>
            <p className="mt-3 text-sm leading-7 text-black/65">
              Exotic Ordinary의 주얼리 세계에서 영감을 받아 DustyDraft가 개발한 모바일 게임을 만나보세요.
            </p>
          </div>
        </header>

        <section aria-label="게임 목록" className="grid gap-6 py-8 md:grid-cols-2 md:gap-7 md:py-10">
          {games.map((game) => (
            <article key={game.id} id={game.id} className="flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-black/10 bg-[#faf8f3]">
              <Image
                src={`/images/games/${game.id}-feature.png`}
                width={1024}
                height={500}
                unoptimized
                sizes="(max-width: 767px) 100vw, 540px"
                className="block h-auto w-full bg-[#142b26]"
                alt={`${game.name} — ${game.subtitle}, 공식 홍보 이미지`}
                priority={game.id === "gem-match"}
              />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <Image
                    src={`/images/games/${game.id}-icon.png`}
                    width={64}
                    height={64}
                    unoptimized
                    alt=""
                    className="h-16 w-16 shrink-0 rounded-[14px]"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#776242]">{game.genre}</p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-tight">{game.name}</h2>
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{game.korean}</h3>
                <p className="mt-3 text-sm leading-7 text-black/70">{game.description}</p>
                <p lang="en" className="mt-3 text-sm leading-6 text-black/60">{game.english}</p>
                <ul className="mb-6 mt-5 flex flex-wrap gap-2">
                  {game.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-full border border-black/10 bg-white/60 px-3 py-1.5 text-xs font-medium">
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto border-t border-black/10 pt-5">
                  <a
                    href={`https://play.google.com/store/apps/details?id=${game.packageName}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${game.name} Google Play에서 보기 (새 창)`}
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#17272b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#314b4c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17272b] sm:w-auto"
                  >
                    Google Play에서 보기 <span aria-hidden="true" className="ml-3">↗</span>
                  </a>
                  <p className="mt-3 text-xs leading-5 text-black/60">Android · 공개 여부 및 설치 가능 지역은 Google Play에서 확인해 주세요.</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="game-support" className="grid gap-6 border-t border-black/10 py-8 md:grid-cols-[1fr_1fr] md:py-10">
          <div>
            <h2 id="game-support" className="text-xl font-semibold tracking-tight">게임 이용 안내</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-black/65">
              두 게임은 실제 보석 거래나 금전 보상을 제공하지 않는 가상 게임입니다. 게임 이용 중 문의 사항이나 발견한 오류를 알려주세요.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <a href="mailto:support@dustydraft.com" className="text-sm font-semibold underline decoration-black/30 underline-offset-4">support@dustydraft.com</a>
            <nav aria-label="게임 이용 정책" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-black/70">
              <Link href="/games/privacy" className="underline decoration-black/25 underline-offset-4 hover:text-black">개인정보처리방침</Link>
              <Link href="/terms" className="underline decoration-black/25 underline-offset-4 hover:text-black">서비스 이용약관</Link>
              <a href="https://exoticordinary.com/" target="_blank" rel="noopener noreferrer" className="underline decoration-black/25 underline-offset-4 hover:text-black">Exotic Ordinary ↗</a>
            </nav>
          </div>
        </section>
      </div>
    </div>
  );
}
