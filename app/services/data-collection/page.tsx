import type { Metadata } from "next";
import ServiceOverview from "../../../components/dusty/ServiceOverview";

export const metadata: Metadata = {
  title: "Data Collection & Monitoring | DUSTYDRAFT",
  description: "정해진 정보 출처에서 필요한 데이터를 수집·정리하고 변화 내용을 확인하는 업무 맞춤형 자동화 프로그램 구축.",
};

export default function DataCollectionPage() {
  return (
    <ServiceOverview
      category="Data collection"
      title={<>반복해서 확인하는 정보를,<br />필요한 데이터로.</>}
      introduction="웹사이트·공공 API·뉴스·공고 등 이용 권한이 있는 출처를 대상으로 필요한 항목을 수집하고, 중복을 정리해 확인하기 쉬운 결과물로 연결하는 맞춤형 개발 서비스입니다."
      valueTitle="여러 출처를 매번 확인하고 계신가요?"
      valueDescription="자료를 모으는 작업보다 수집한 정보를 판단하고 활용하는 데 시간을 쓸 수 있도록 합니다. 특정 업무에서 필요한 항목과 주기에 맞춰 가볍게 시작할 수 있습니다."
      uses={[
        { title: "공고·공지 모니터링", description: "지정된 기관·웹사이트의 신규 게시물과 변경 사항을 확인하는 업무." },
        { title: "데이터 정리", description: "허용된 출처별로 수집한 자료를 날짜, 분야, 지역 등의 기준으로 정규화하는 업무." },
        { title: "보고서·콘텐츠 연결", description: "정리된 자료를 업무용 요약 데이터나 내부 리포트, 카드뉴스 제작 입력으로 제공하는 업무." },
      ]}
      steps={[
        { title: "Collect", description: "출처, 이용 조건, 수집 가능한 항목과 실행 주기를 정의합니다." },
        { title: "Normalize", description: "항목을 공통 형식으로 변환하고 기준일·출처를 연결합니다." },
        { title: "Detect", description: "중복을 줄이고 신규 항목 또는 변경 내용을 구분합니다." },
        { title: "Deliver", description: "CSV·JSON·로컬 DB 등 필요한 형식과 실행 로그로 전달합니다." },
      ]}
      deliverables={["업무에 맞춘 Python 수집 프로그램", "정규화된 결과 파일 또는 경량 데이터베이스", "중복 확인·변경 추적 및 실행 로그", "실행·관리 방법 안내"]}
      scope="AssetPicker의 정보 수집·콘텐츠 자동화 경험을 활용하는 맞춤형 구축 방식입니다. 출처의 접근 권한, 이용약관, 저작권과 호출 제한을 확인하며, 구체적인 연동 가능 여부와 운영비는 상담을 통해 결정합니다."
      illustration={
        <div className="w-full max-w-sm text-sm" aria-label="데이터 수집 과정 도식">
          <p className="mb-4 text-xs uppercase tracking-[0.16em] text-[#d8c3a5]">Information pipeline</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            {["API", "공고", "웹자료"].map((item) => <div key={item} className="rounded-md border border-white/20 bg-white/5 px-2 py-4">{item}</div>)}
          </div>
          <div className="mx-auto h-6 w-px bg-[#d8c3a5]/60" />
          <div className="rounded-md border border-[#d8c3a5]/55 bg-[#d8c3a5]/10 p-4 text-center font-medium text-[#e7d7bc]">수집 · 정규화 · 변경 감지</div>
          <div className="mx-auto h-6 w-px bg-[#d8c3a5]/60" />
          <div className="grid grid-cols-2 gap-2 text-center">
            {["데이터 파일 / DB", "리포트 / 로그"].map((item) => <div key={item} className="rounded-md border border-white/20 bg-white/5 px-2 py-4">{item}</div>)}
          </div>
          <p className="mt-4 text-xs leading-5 text-white/55">구축 흐름 예시 — 실제 데이터 화면이 아닙니다.</p>
        </div>
      }
    />
  );
}
