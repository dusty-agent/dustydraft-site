import Link from "next/link";

export default function PRPage() {
  return (
    <main className="min-h-screen bg-[#efe2c6] text-[#101820]">
      {/* HERO */}
      <section className="px-5 pt-8 md:px-8 md:pt-12">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[30px] bg-[#101820] text-white">
          <div className="px-7 py-12 md:px-14 md:py-20">
            <div className="flex items-start justify-between gap-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/55">
                DUSTY DRAFT / PR
              </p>
              <span className="rounded-full border border-white/15 px-4 py-2 text-[9px] uppercase tracking-[0.18em] text-white/45">
                Manufacturing · Content · Sales
              </span>
            </div>

            <div className="mt-24 max-w-4xl md:mt-32">
              <p className="text-sm uppercase tracking-[0.2em] text-white/55">
                MAKE YOUR WORK VISIBLE.
              </p>
              <h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-[-0.055em] md:text-7xl">
                기술은 있는데,
                <br />
                보여줄 방법이 없으신가요?
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
                CNC · MCT · 정밀가공 · 자동화기계 · 산업장비.
                <br className="hidden md:block" />
                만드는 기술을 고객이 이해하고, 기억하고, 문의하도록
                콘텐츠로 정리합니다.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 px-7 py-5 md:px-14">
            <div className="flex flex-col justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-white/35 sm:flex-row">
              <span>DUSTY DRAFT</span>
              <span>Manufacturing · Content · Sales</span>
            </div>
          </div>
        </div>
      </section>

      {/* MESSAGE */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-black/45">
              Why PR
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-5xl">
              좋은 기계는
              <br />
              설명보다 보여주는 게 빠릅니다.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-black/55 md:col-span-5">
            홈페이지에 제품 사진 몇 장만 올려두는 것과,
            실제 제작 과정과 작동 모습을 고객이 한 번에 이해하게 만드는 것은
            다릅니다. DUSTY DRAFT가 그 사이를 채웁니다.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            ["01", "기술을 정리합니다", "복잡한 제작 기술과 장비를 고객이 이해할 수 있는 언어로 바꿉니다."],
            ["02", "현장을 보여줍니다", "공장·장비·가공품·작동 장면을 촬영하고 실제 작업의 가치를 보여줍니다."],
            ["03", "영업에 쓰이게 합니다", "영상 하나로 끝내지 않고 홈페이지·블로그·SNS·영업자료까지 연결합니다."],
          ].map(([num, title, body]) => (
            <div key={num} className="rounded-[24px] border border-black/10 bg-white/45 p-7">
              <p className="text-[10px] tracking-[0.2em] text-black/35">{num}</p>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.025em]">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-black/55">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">
            Manufacturing Content
          </p>

          <div className="mt-4 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
              제조업체가 바로 쓸 수 있는
              <br />
              영업 콘텐츠.
            </h2>

            <p className="max-w-md text-sm leading-7 text-white/50">
              큰 광고보다 먼저 필요한 건 고객에게 “무엇을 만드는 회사인지”
              정확하게 보여주는 기본 영업자산입니다.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {[
              ["PRODUCT FILM", "제품·기계 작동 영상"],
              ["FACTORY FILM", "공장·생산현장 소개 영상"],
              ["SHORTS", "30~60초 기술·제품 숏폼"],
              ["WEB / BLOG", "홈페이지·네이버 블로그용 콘텐츠"],
              ["SALES PDF", "영업용 회사·제품 소개자료"],
              ["PHOTO", "가공품·장비·현장 사진"],
            ].map(([eyebrow, title]) => (
              <div
                key={eyebrow}
                className="group flex items-center justify-between border-t border-white/10 py-6"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                    {eyebrow}
                  </p>

                  <h3 className="mt-2 text-lg font-medium">
                    {title}
                  </h3>
                </div>

                <span className="text-white/25 transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* FOOTER CTA */}
<section className="px-5 pb-8 md:px-8">
  <div className="mx-auto max-w-6xl rounded-[30px] bg-[#ff6a00] px-7 py-12 text-white md:px-14 md:py-16">
    <p className="text-[10px] uppercase tracking-[0.24em] text-white/65">
      DUSTY DRAFT / PR
    </p>

    <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
      만드는 기술을,
      <br />
      팔리는 이야기로.
    </h2>

    <div className="mt-10 flex flex-col gap-3 text-sm text-white/85 sm:flex-row sm:items-center sm:gap-6">
      <a
        href="tel:01066605368"
        className="font-semibold underline underline-offset-4"
      >
        010-6660-5368
      </a>

      <span className="hidden text-white/35 sm:inline">·</span>

      <span>KakaoTalk ID : ralalife</span>
    </div>
  </div>
</section>
</main>
  );
}