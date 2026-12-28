import { PageSection } from "../shared";

function ActivitySection() {
  return <PageSection id="activity" title="활동">
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-bold text-neutral-700">학력 · 교육</h3>
        <ul className="divide-y divide-neutral-100 text-lg">
          <Fact period="2024.03 — 재학 중" name="한국방송통신대학교 컴퓨터과학과" detail="" />
          <Fact
            period="2023.05 — 2023.07"
            name="한국에이아이블록체인융합원"
            detail={[
              "Solidity를 활용한 스마트 컨트랙트 작성 및 React, Node.js 기반의 풀스택 프로그래밍",
              "블록체인 팀 프로젝트 대상(7팀 중 1위), 교육과정 우수상(성적·참여도 상위 2인)",
            ]}
          />
          <Fact period="2022.07 — 2023.03" name="이젠컴퓨터아카데미" detail="Java, Oracle DB, Spring Framework 기반의 풀스택 프로프래밍" />
        </ul>
      </div>
      <div className="pt-6">
        <h3 className="text-xl font-bold">자격</h3>
        <p className="mt-2 text-lg font-semibold">정보처리기능사</p>
        <time className="pt-1 text-sm tabular-nums text-neutral-900">2023.12 최종합격</time>
      </div>
    </div>
  </PageSection>;
}

function Fact({ period, name, detail }: { period: string; name: string; detail: string | string[] }) {
  const details = Array.isArray(detail) ? detail : [detail];

  return <li className="grid grid-column-[7rem_1fr] py-4">
    <p className="text-xl font-bold">{name}</p>
    <time className="pt-1 text-sm tabular-nums text-neutral-500">{period}</time>
    {detail && (
      <ul className="mt-1 list-disc pl-5 text-[16px] font-normal leading-7">
        {details.map((item) => <li key={item}>{item}</li>)}
      </ul>
    )}
  </li>;
}

export default ActivitySection;
