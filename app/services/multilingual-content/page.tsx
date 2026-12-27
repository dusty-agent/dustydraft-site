import type { Metadata } from "next";
import ServiceOverview from "../../../components/dusty/ServiceOverview";

export const metadata: Metadata = {
  title: "Multilingual Content | DUSTYDRAFT",
  description: "블로그와 웹 콘텐츠의 다국어 번역, 검수 및 발행 과정을 연결하는 맞춤형 자동화 프로그램 구축.",
};

export default function MultilingualContentPage() {
  return (
    <ServiceOverview
      category="Multilingual content"
      title={<>하나의 콘텐츠를,<br />여러 언어로.</>}
      introduction="블로그와 웹사이트의 콘텐츠를 다국어로 운영할 수 있도록 원문 수집, 번역, 검수 및 발행 지원 과정을 연결하는 맞춤형 자동화 프로그램 구축 서비스입니다."
      valueTitle="내용은 하나인데, 운영하는 언어는 여러 개."
      valueDescription="같은 글을 언어별로 반복 복사하고 번역하는 작업을 줄이고, 브랜드의 용어와 표현 기준에 맞춰 관리할 수 있는 흐름을 설계합니다."
      uses={[
        { title: "블로그 다국어 운영", description: "원문 게시물에서 승인된 언어의 번역 초안을 생성하고 검수하는 업무." },
        { title: "기업 소개·제품 콘텐츠", description: "제품과 서비스 설명의 전문용어 또는 브랜드 표기를 언어별로 일관되게 유지하는 업무." },
        { title: "웹 콘텐츠 연계", description: "Markdown·HTML 등 기존 콘텐츠 형식과 발행 환경에 맞춰 번역 결과를 정리하는 업무." },
      ]}
      steps={[
        { title: "Source", description: "권한을 가진 원문과 번역 대상 언어, 글의 형식을 확인합니다." },
        { title: "Translate", description: "프로젝트별 용어집과 스타일 기준을 적용해 번역 초안을 생성합니다." },
        { title: "Review", description: "고유명사·숫자·링크·마크업 등을 확인하고 필요한 경우 사람이 검수합니다." },
        { title: "Publish", description: "승인된 초안을 저장하거나 지원되는 발행 환경에 연계합니다." },
      ]}
      deliverables={["원문 및 다국어 결과를 관리하는 자동화 프로그램", "언어별 용어집·표현 지침 설정", "번역 초안 파일과 검수 상태 관리", "기존 블로그 또는 CMS 연동 가능 범위 검토"]}
      scope="고객이 제공하거나 이용·변환 권한을 확보한 콘텐츠를 대상으로 합니다. 실제 번역 품질은 언어와 전문 분야에 따라 달라질 수 있으며, 자동 발행 여부와 API 연동은 플랫폼 정책·권한과 검수 절차를 확인한 뒤 결정합니다."
      illustration={
        <div className="w-full max-w-sm text-sm" aria-label="다국어 번역 및 검수 과정 도식">
          <p className="mb-4 text-xs uppercase tracking-[0.16em] text-[#d8c3a5]">Content localization</p>
          <div className="rounded-lg border border-white/20 bg-white/5 p-4">
            <span className="text-xs text-[#d8c3a5]">Source</span>
            <p className="mt-1 font-medium">원문 콘텐츠</p>
            <div className="mt-3 space-y-2" aria-hidden="true"><div className="h-1.5 w-full rounded bg-white/30" /><div className="h-1.5 w-4/5 rounded bg-white/20" /></div>
          </div>
          <div className="mx-auto h-6 w-px bg-[#d8c3a5]/60" />
          <div className="grid grid-cols-3 gap-2">
            {["EN", "JA", "ZH"].map((language) => <div key={language} className="rounded-md border border-[#d8c3a5]/40 bg-[#d8c3a5]/10 py-4 text-center font-medium text-[#e7d7bc]">{language}</div>)}
          </div>
          <div className="mx-auto h-6 w-px bg-[#d8c3a5]/60" />
          <div className="rounded-md border border-white/20 bg-white/5 p-4 text-center">검수 · 승인 · 발행 지원</div>
          <p className="mt-4 text-xs leading-5 text-white/55">예시 언어이며, 지원 범위는 프로젝트별 협의합니다.</p>
        </div>
      }
    />
  );
}
