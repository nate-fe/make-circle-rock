import type { Metadata } from "next";
import Link from "next/link";
import { CREDIT, CREDIT_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "개인정보처리방침 · 퇴근돌 키우기",
  description: "퇴근돌 키우기가 어떤 정보를 다루고, Google 애널리틱스와 광고가 쿠키를 어떻게 쓰는지 안내해요.",
  alternates: { canonical: "/privacy/" },
};

// 저장 항목, GA 이벤트, 광고 설정이 바뀌면 이 내용과 시행일도 함께 고친다.
export default function PrivacyPage() {
  return (
    <main className="legal">
      <article className="legal__paper">
        <Link className="legal__back" href="/">
          ← 돌 문지르러 가기
        </Link>
        <h1>개인정보처리방침</h1>
        <p className="legal__date">시행일 2026년 12월 30일</p>
        <p>
          퇴근돌 키우기(makecirclerock.com)는 회원가입이 없고, 게임 기록을 받아 두는 서버도 없어요. 다만 방문 통계와 광고를 위해 Google
          서비스를 쓰고 있어서, 어떤 정보가 어떻게 쓰이는지 알려드려요.
        </p>

        <h2>1. 내 기기에만 저장되는 정보</h2>
        <p>
          돌 이름, 출퇴근 시간, 문지른 횟수와 완성 기록, 퇴근포인트, 꾸밈과 색깔은 지금 쓰는 브라우저의 저장 공간(localStorage)에만
          저장돼요. 운영자에게 전송되지 않고, 운영자가 볼 수도 없어요. 사진도 기기 안에서 만들어져요.
        </p>

        <h2>2. 방문 통계 (Google 애널리틱스)</h2>
        <p>
          서비스를 개선하려고 Google 애널리틱스를 써요. Google은 쿠키 등을 이용해 방문한 페이지, 방문 시각, 기기와 브라우저 종류, 대략적인
          지역, 광고 치트키를 보거나 누른 기록을 수집하고 처리해요. 운영자는 이 정보를 통계로 확인해요. 돌 이름과 출퇴근 시간은 보내지
          않아요.
        </p>
        <p>
          <Ext href="https://www.google.com/policies/privacy/partners/">Google이 파트너 사이트의 정보를 사용하는 방법</Ext>에서 자세히 볼 수 있고,{" "}
          <Ext href="https://tools.google.com/dlpage/gaoptout">애널리틱스 차단 도구</Ext>로 수집을 막을 수 있어요.
        </p>

        <h2>3. 광고 (Google AdSense)</h2>
        <ul>
          <li>Google을 포함한 제3자 광고 사업자는 쿠키를 사용해, 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여줘요.</li>
          <li>Google은 광고 쿠키를 통해 Google과 파트너가 이 사이트와 인터넷의 다른 사이트 방문 기록에 맞는 광고를 보여줄 수 있게 해요.</li>
          <li>
            맞춤 광고를 원하지 않으면 <Ext href="https://www.google.com/settings/ads">Google 광고 설정</Ext>에서 끌 수 있어요. 다른 광고
            사업자의 맞춤 광고 쿠키는 <Ext href="https://www.aboutads.info/choices/">aboutads.info</Ext>에서 거부할 수 있어요.
          </li>
        </ul>

        <h2>4. 사이트 접속 기록 (GitHub Pages)</h2>
        <p>
          이 사이트는 GitHub Pages에서 열려요. GitHub은 보안을 위해 방문자의 IP 주소를 기록할 수 있어요.{" "}
          <Ext href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub 개인정보처리방침</Ext>에서
          자세히 볼 수 있어요.
        </p>

        <h2>5. 정보의 해외 처리</h2>
        <p>2~4번의 정보는 사이트를 이용할 때 인터넷을 통해 Google과 GitHub으로 전송되고, 미국 등 해외 서버에서 처리될 수 있어요. 보관 기간은 각 회사의 정책을 따라요.</p>

        <h2>6. 지우거나 거부하는 방법</h2>
        <ul>
          <li>게임 기록: 설정의 &lsquo;처음부터 다시 하기&rsquo;를 누르거나, 브라우저에서 이 사이트의 데이터를 지우면 돼요. 지운 기록은 되살릴 수 없어요.</li>
          <li>쿠키: 브라우저 설정에서 지우거나 막을 수 있어요. 쿠키를 막아도 돌은 문지를 수 있어요.</li>
        </ul>

        <h2>7. 문의와 변경 안내</h2>
        <p>
          개인정보에 관한 문의는 운영자 인스타그램 <Ext href={CREDIT_URL}>{CREDIT}</Ext>로 보내주세요. 내용이 바뀌면 이 페이지에 시행일과 함께
          알려드려요.
        </p>
      </article>
    </main>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
