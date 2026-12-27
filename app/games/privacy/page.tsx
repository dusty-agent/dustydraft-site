import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Games Privacy Policy | DustyDraft",
  description: "Privacy policy for Gem Match and Gem Atelier.",
};

const korean = [
  [
    "적용 범위",
    "드래프트(draft)의 소프트웨어 브랜드 DustyDraft가 제공하는 Gem Match (com.dustydraft.gem_match) 및 Gem Atelier (com.dustydraft.gem_atelier)의 초기 출시 버전에 적용됩니다."
  ],
  [
    "앱에서 처리하는 정보",
    "게임은 회원가입이나 로그인을 요구하지 않습니다. 게임 진행 상황, 최고 점수, 별 기록, 잠금 해제 상태 및 음악·효과음 설정은 기기의 앱 저장 공간에 저장됩니다. 이 정보는 게임 진행 저장 및 설정 복원에 사용되며, 개발자가 운영하는 서버로 전송되지 않습니다."
  ],
  [
    "수집 및 공유",
    "현재 버전은 앱에서 개인정보를 수집하거나 제3자에게 공유하지 않습니다. 앱에 광고, 분석·추적 SDK, 인앱 결제 또는 온라인 계정 기능을 포함하지 않습니다. 게임 음악과 효과음은 앱에 포함된 파일을 재생합니다. Google Play 및 Android 운영체제의 서비스는 해당 서비스의 개인정보처리방침을 따릅니다."
  ],
  [
    "보관과 삭제 및 안전 조치",
    "게임 데이터는 기기의 앱 저장 공간에 보관됩니다. Android 설정에서 앱의 저장 공간 데이터를 삭제하면 기기의 게임 기록 및 설정이 초기화됩니다. 앱을 제거하면 일반적으로 로컬 앱 데이터가 삭제되지만 운영체제의 백업 및 복원 설정에 따라 일부 기록이 복원될 수 있습니다. 앱은 운영체제의 앱별 저장 공간을 이용합니다."
  ],
  [
    "지원 문의",
    "이메일로 자발적으로 문의하는 경우, 문의 내용 및 회신에 필요한 이메일 주소를 문의 처리 목적으로 사용합니다. 문의가 종료되고 보관 목적이 달성되면 해당 정보를 삭제합니다. 단, 관련 법령에 따른 보관 의무나 분쟁 해결을 위해 필요한 경우 해당 목적에 필요한 기간 동안 보관할 수 있습니다. 문의 정보에 대한 열람·정정·삭제 요청은 아래 연락처로 보내실 수 있습니다."
  ],
  [
    "변경 및 연락처",
    "서비스의 데이터 처리 방식이 변경되는 경우 이 방침 및 Google Play의 데이터 보안 정보를 갱신합니다. 개인정보 관련 문의: 드래프트(draft) / DustyDraft, support@dustydraft.com."
  ]
];
const english = [
  [
    "Scope",
    "This policy applies to the initial releases of Gem Match (com.dustydraft.gem_match) and Gem Atelier (com.dustydraft.gem_atelier), provided by DustyDraft, the software brand of Draft."
  ],
  [
    "Information processed in the games",
    "The games do not require account registration or sign-in. Game progress, high scores, star ratings, unlock status, and music and sound-effect settings are saved in the app's storage on your device. This information is used to save progress and restore settings. It is not sent to a server operated by the developer."
  ],
  [
    "Collection and sharing",
    "The current releases do not collect personal data from the games or share it with third parties. The apps do not include advertising, analytics or tracking SDKs, in-app purchases, or online accounts. Music and sound effects are played from bundled assets. Google Play and Android operating system services are governed by their respective privacy policies."
  ],
  [
    "Retention, deletion and security",
    "Game data is retained in the app's storage on your device. Clearing the app's storage in Android settings resets local progress and preferences. Uninstalling generally removes local app data, though data may be restored depending on your operating system backup and restore settings. The apps use the operating system's app-specific storage."
  ],
  [
    "Support inquiries",
    "If you voluntarily contact us by email, we use the email address and inquiry content to respond to your request. We delete this information after the inquiry is resolved and the retention purpose has been fulfilled, unless retention is necessary to comply with applicable law or resolve a dispute. You may contact us to request access, correction, or deletion of your inquiry information."
  ],
  [
    "Changes and contact",
    "If our data practices change, we will update this policy and the Google Play Data safety information. Privacy contact: Draft / DustyDraft, support@dustydraft.com."
  ]
];

export default function GamesPrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-12 text-[#192a26] md:py-20">
      <header className="border-b border-black/15 pb-8">
        <p className="text-sm text-[#52605a]">DustyDraft / Gem Match &amp; Gem Atelier</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-lg">개인정보처리방침</p>
        <p className="mt-4 text-sm text-[#52605a]">시행일 · Effective date: 2026-12-27</p>
        <nav aria-label="Language" className="mt-5 flex gap-5 text-sm underline underline-offset-4">
          <a href="#ko">한국어</a>
          <a href="#en">English</a>
        </nav>
      </header>
      <section id="ko" lang="ko" className="scroll-mt-24 py-10">
        <h2 className="text-2xl font-semibold">한국어</h2>
        {korean.map(([title, body]) => (
          <section key={title} className="mt-7">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-[#414c46]">{body}</p>
          </section>
        ))}
      </section>
      <section id="en" lang="en" className="scroll-mt-24 border-t border-black/15 py-10">
        <h2 className="text-2xl font-semibold">English</h2>
        {english.map(([title, body]) => (
          <section key={title} className="mt-7">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-[#414c46]">{body}</p>
          </section>
        ))}
      </section>
      <a href="mailto:support@dustydraft.com" className="text-sm underline underline-offset-4">
        support@dustydraft.com
      </a>
    </article>
  );
}
