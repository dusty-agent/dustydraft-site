import Link from "next/link";
import { visibleNavigation } from "../config/navigation";

// ==================================================
// Footer Navigation
// ==================================================

const footerLabels: Record<string, string> = {
  lab: "Lab",
  b2b: "B2B Business",
  b2c: "B2C Business",
  resources: "Resources",
  company: "Company",
};

// ==================================================
// Contact
// ==================================================

const contacts = [
  {
    label: "Research & Development",
    email: "lab@dustydraft.com",
  },
  {
    label: "Business & General Inquiries",
    email: "contact@dustydraft.com",
  },
];

// ==================================================
// External Channels
// ==================================================

const externalGroups = [
  {
    title: "Network",
    items: [
      {
        label: "draft.best",
        href: "https://draft.best",
      },
      {
        label: "Dustie Alpha",
        href: "https://www.dustie.xyz",
      },
    ],
  },
  {
    title: "Media",
    items: [
      {
        label: "DustyDraft YouTube",
        href: "https://www.youtube.com/@dustydraft",
      },
      {
        label: "AssetPicker YouTube",
        href: "https://www.youtube.com/@assetpicker",
      },
      {
        label: "Dustie Buddy",
        href: "https://instagram.com/dustiebuddy",
      },
    ],
  },
  {
    title: "Other Channels",
    items: [
      {
        label: "DraftAmbient",
        href: "https://www.youtube.com/@draftambient",
      },
      {
        label: "Mood Archives",
        href: "https://instagram.com/moodarchives.kr",
      },
    ],
  },
];

// ==================================================
// Footer
// ==================================================

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dd-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">

        {/* =========================================
            IDENTITY & CONTACT
        ========================================= */}

        <div className="grid gap-10 md:grid-cols-2 md:gap-16">

          {/* Identity */}

          <section>

            <Link
              href="/"
              className="text-2xl font-semibold tracking-wide transition hover:opacity-80"
            >
              DUSTYDRAFT®
            </Link>

            <p className="mt-3 text-sm text-neutral-400">
              Development Studio & Intelligence Lab.
            </p>

            <p className="mt-5 max-w-md text-sm leading-7 text-neutral-400">
              기술과 연구개발을 통해 브랜드와 사업의
              성장을 지원합니다.

              <br />

              <span className="text-neutral-500">
                Research, development and technology
                for brands and businesses.
              </span>
            </p>

          </section>

          {/* Contact */}

          <section className="border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">

            <h2 className="text-sm font-medium text-white">
              Contact
            </h2>

            <div className="mt-5 flex flex-col gap-5">

              {contacts.map((contact) => (
                <div key={contact.email}>

                  <p className="text-xs text-neutral-500">
                    {contact.label}
                  </p>

                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 inline-block text-sm text-neutral-300 transition hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {contact.email}
                  </a>

                </div>
              ))}

            </div>

          </section>

        </div>


        {/* =========================================
            MAIN NAVIGATION
        ========================================= */}

        <nav
          aria-label="Footer navigation"
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 pt-10 sm:grid-cols-3 lg:grid-cols-5"
        >

          {visibleNavigation.map((group) => (
            <section key={group.id}>

              <h2 className="text-sm font-medium text-white">
                {footerLabels[group.id] || group.label}
              </h2>

              <div className="mt-5 flex flex-col gap-3">

                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm leading-6 text-neutral-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}

              </div>

            </section>
          ))}

        </nav>


        {/* =========================================
            NETWORK / MEDIA / OTHER CHANNELS
        ========================================= */}

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">

          {externalGroups.map((group) => (
            <section key={group.title}>

              <h2 className="text-sm font-medium text-white">
                {group.title}
              </h2>

              <div className="mt-5 flex flex-col gap-3">

                {group.items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-6 text-neutral-400 transition hover:text-white"
                  >
                    {item.label} ↗
                  </a>
                ))}

              </div>

            </section>
          ))}

        </div>


        {/* =========================================
            POLICY
        ========================================= */}

        <section className="mt-12 border-t border-white/10 pt-8">

          <h2 className="text-sm font-medium text-white">
            Policy
          </h2>

          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-4 text-sm">

            <Link
              href="/terms"
              className="text-neutral-300 transition hover:text-white"
            >
              이용약관

              <span className="ml-2 text-neutral-500">
                Terms of Service
              </span>
            </Link>

            <Link
              href="/privacy"
              className="text-neutral-300 transition hover:text-white"
            >
              개인정보처리방침

              <span className="ml-2 text-neutral-500">
                Privacy Policy
              </span>
            </Link>

            <Link
              href="/ai-policy"
              className="text-neutral-300 transition hover:text-white"
            >
              AI 정책

              <span className="ml-2 text-neutral-500">
                AI Policy
              </span>
            </Link>

          </div>

        </section>


        {/* =========================================
            COPYRIGHT
        ========================================= */}

        <div className="mt-10 border-t border-white/10 pt-8">

          <p className="text-sm text-neutral-400">
            © 2019–{currentYear} DUSTYDRAFT®.
            All Rights Reserved.
          </p>

          <p className="mt-3 text-xs leading-6 text-neutral-500">
            DUSTYDRAFT®는 드래프트(draft)의 등록상표입니다.

            <br />

            <span className="text-neutral-500">
              DUSTYDRAFT® is a registered trademark of draft.
            </span>
          </p>

        </div>


        {/* =========================================
            LEGAL
        ========================================= */}

        <div className="mt-8 max-w-3xl space-y-5 text-xs leading-7 text-neutral-500">

          <p>
            본 웹사이트의 디자인, 데이터셋, 소스코드 및 기타
            콘텐츠의 저작권은 드래프트(draft) 또는 정당한
            권리자에게 있습니다.

            <br />

            Software, datasets, source code, documentation
            and other contents are protected by applicable
            copyright and trademark laws.
          </p>

          <p>
            일부 프로젝트는 오픈소스로 공개되며,
            각 저장소의 LICENSE에 따라 사용할 수 있습니다.

            DUSTYDRAFT® 브랜드와 상표는 해당 오픈소스
            라이선스에 포함되지 않습니다.

            <br />

            Some projects are released as open source under
            their respective licenses. The DUSTYDRAFT® name,
            trademark, logo and brand identity are not
            licensed as part of those projects.
          </p>

          <p>
            The DUSTYDRAFT® name, logo and brand identity
            may not be used without prior written permission.
          </p>

        </div>

      </div>
    </footer>
  );
}