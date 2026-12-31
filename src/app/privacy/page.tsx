import type { Metadata } from "next";
import Link from "next/link";
import { CREDIT, CREDIT_URL, PRIVACY_OFFICER } from "@/lib/config";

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
        <p className="legal__date">시행일 2026년 12월 31일</p>
        <p>
          퇴근돌 키우기(makecirclerock.com)는 회원가입이 없고, 게임 기록을 받아 두는 서버도 없어요. 다만 방문 통계와 광고를 위해 Google
          서비스를 쓰고 있어서, 어떤 정보가 어떻게 쓰이는지 알려드려요.
        </p>

        <h2>1. 내 기기에만 저장되는 정보</h2>
        <p>
          돌 이름, 출퇴근 시간, 문지른 횟수와 완성 기록, 퇴근포인트, 꾸밈과 돌 종류, 색깔은 지금 쓰는 브라우저의 저장 공간(localStorage)에만
          저장돼요. 운영자에게 전송되지 않고, 운영자가 볼 수도 없어요. 사진도 기기 안에서 만들어져요.
        </p>

        <h2>2. 처리하는 정보와 목적, 보유 기간</h2>
        <h3>방문 통계 (Google 애널리틱스)</h3>
        <dl>
          <dt>항목</dt>
          <dd>
            쿠키에 담긴 구분값, 방문한 페이지와 시각, 들어온 경로, 스크롤, 외부 링크 클릭, 광고 치트키를 보거나 누른 기록, 기기·브라우저
            종류, 언어, 화면 크기, IP 주소와 이를 바탕으로 한 대략적인 지역
          </dd>
          <dt>목적</dt>
          <dd>이용 현황 파악과 서비스 개선. 돌 이름과 출퇴근 시간은 보내지 않아요.</dd>
          <dt>보유 기간</dt>
          <dd>이용자·이벤트 단위 정보는 최대 14개월. 쿠키(_ga)는 최대 2년이고, 브라우저에 따라 더 일찍 지워져요.</dd>
        </dl>
        <h3>광고 (Google AdSense)</h3>
        <dl>
          <dt>항목</dt>
          <dd>광고 쿠키, IP 주소, 기기·브라우저 정보, 광고를 보거나 누른 기록, 이 사이트와 다른 사이트의 방문 기록</dd>
          <dt>목적</dt>
          <dd>광고 표시, 맞춤 광고, 광고 성과 측정</dd>
          <dt>보유 기간</dt>
          <dd>
            Google은 서버에 남은 광고 기록에서 IP 주소 일부를 9개월 뒤, 쿠키 정보를 18개월 뒤에 지워요. 광고 쿠키는 종류에 따라 최대 24개월
            동안 남아요.
          </dd>
        </dl>
        <h3>사이트 접속 기록 (GitHub Pages)</h3>
        <dl>
          <dt>항목</dt>
          <dd>IP 주소</dd>
          <dt>목적</dt>
          <dd>GitHub의 보안 유지</dd>
          <dt>보유 기간</dt>
          <dd>GitHub이 따로 기간을 밝히지 않았고, GitHub 정책에 따라 보관돼요. 운영자는 이 기록을 볼 수 없어요.</dd>
        </dl>
        <p>이 서비스는 만 14세 미만 아동을 대상으로 하지 않아요.</p>

        <h2>3. 맞춤 광고와 제3자의 정보 수집</h2>
        <p>아래 도구는 Google이 이 사이트에서 직접 정보를 수집하도록 넣은 자바스크립트예요.</p>
        <ul>
          <li>Google 태그 (gtag.js): 방문 통계</li>
          <li>AdSense 광고 코드 (adsbygoogle.js): 광고 표시와 맞춤 광고</li>
        </ul>
        <ul>
          <li>Google을 포함한 제3자 광고 사업자는 쿠키를 사용해, 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여줘요.</li>
          <li>Google은 광고 쿠키를 통해 Google과 파트너가 이 사이트와 인터넷의 다른 사이트 방문 기록에 맞는 광고를 보여줄 수 있게 해요.</li>
        </ul>
        <p>
          <Ext href="https://www.google.com/policies/privacy/partners/">Google이 파트너 사이트의 정보를 사용하는 방법</Ext>에서 자세히 볼 수
          있어요.
        </p>

        <h2>4. 쿠키와 맞춤 광고 거부하기</h2>
        <p>쿠키는 사이트가 브라우저에 저장하는 작은 파일이에요. 거부해도 돌은 똑같이 문지를 수 있어요.</p>
        <ul>
          <li>
            맞춤 광고 끄기: <Ext href="https://www.google.com/settings/ads">Google 광고 설정</Ext>, 다른 광고 사업자는{" "}
            <Ext href="https://www.aboutads.info/choices/">aboutads.info</Ext>
          </li>
          <li>
            방문 통계 막기: <Ext href="https://tools.google.com/dlpage/gaoptout">애널리틱스 차단 도구</Ext> (PC 브라우저용)
          </li>
          <li>크롬 (PC): 더보기 → 설정 → 개인 정보 보호 및 보안 → 서드 파티 쿠키</li>
          <li>엣지 (PC): 설정에서 &lsquo;쿠키&rsquo;를 검색</li>
          <li>사파리 (Mac): Safari → 설정 → 고급 → 모든 쿠키 차단</li>
          <li>사파리 (아이폰): 설정 → 앱 → Safari → 고급 → 모든 쿠키 차단</li>
        </ul>
        <p>&lsquo;모든 쿠키 차단&rsquo;을 켜면 게임 기록이 저장되지 않을 수 있어요.</p>

        <h2>5. 처리 위탁과 국외 이전</h2>
        <p>
          방문 통계 분석은 Google LLC에, 사이트 운영에 필요한 서버는 GitHub, Inc.에 맡기고 있어요. 광고를 위한 정보는 Google LLC가 수집해요. 이
          정보는 해외에서 처리돼요.
        </p>
        <h3>Google LLC</h3>
        <dl>
          <dt>연락처</dt>
          <dd>googlekrsupport@google.com</dd>
          <dt>이전 항목</dt>
          <dd>2번의 방문 통계와 광고 항목</dd>
          <dt>국가</dt>
          <dd>미국 등 Google 데이터 센터가 있는 국가</dd>
          <dt>시기와 방법</dt>
          <dd>사이트를 이용할 때마다 인터넷으로 전송</dd>
          <dt>목적과 기간</dt>
          <dd>2번에 적은 목적과 보유 기간</dd>
          <dt>거부 방법</dt>
          <dd>4번의 방법으로 거부할 수 있고, 거부해도 게임 이용에는 영향이 없어요.</dd>
        </dl>
        <h3>GitHub, Inc.</h3>
        <dl>
          <dt>연락처</dt>
          <dd>privacy@github.com</dd>
          <dt>이전 항목</dt>
          <dd>IP 주소</dd>
          <dt>국가</dt>
          <dd>미국 등 GitHub과 협력사가 운영되는 국가</dd>
          <dt>시기와 방법</dt>
          <dd>사이트에 접속할 때마다 인터넷으로 전송</dd>
          <dt>목적과 기간</dt>
          <dd>
            사이트 제공과 보안. 기간은{" "}
            <Ext href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub 개인정보처리방침</Ext>을 따라요.
          </dd>
          <dt>거부 방법</dt>
          <dd>사이트를 열 때 꼭 필요한 전송이라, 원하지 않으면 접속하지 않는 방법뿐이에요.</dd>
        </dl>

        <h2>6. 파기</h2>
        <ul>
          <li>방문 통계: 보유 기간이 지난 정보는 Google 애널리틱스에서 매달 자동으로 삭제돼요.</li>
          <li>광고와 접속 기록: Google과 GitHub이 각자의 정책에 따라 지우거나 익명으로 바꿔요.</li>
          <li>게임 기록: 설정의 &lsquo;처음부터 다시 하기&rsquo;를 누르거나, 브라우저에서 이 사이트의 데이터를 지우면 바로 사라져요. 지운 기록은 되살릴 수 없어요.</li>
        </ul>

        <h2>7. 안전하게 지키는 방법</h2>
        <ul>
          <li>게임 기록을 모으는 서버를 두지 않고, 기기 안에만 저장해요.</li>
          <li>사이트와 주고받는 내용은 HTTPS로 암호화해요.</li>
          <li>방문 통계에 돌 이름과 출퇴근 시간을 넣지 않아요.</li>
        </ul>

        <h2>8. 이용자의 권리</h2>
        <p>
          이용자와 법정대리인은 개인정보 열람, 정정, 삭제, 처리정지를 요청할 수 있어요. 9번의 연락처로 보내주세요. 회원가입이 없어서 누구의
          정보인지 확인하려면 쿠키 값 같은 추가 정보가 필요할 수 있고, 확인이 안 되면 그 이유를 알려드려요.
        </p>
        <p>개인정보 침해에 대한 상담이나 신고는 아래 기관에서 할 수 있어요.</p>
        <ul>
          <li>
            <Ext href="https://privacy.kisa.or.kr/">개인정보침해 신고센터</Ext>: 국번 없이 118
          </li>
          <li>
            <Ext href="https://www.kopico.go.kr/">개인정보 분쟁조정위원회</Ext>: 1833-6972
          </li>
        </ul>

        <h2>9. 개인정보 보호책임자</h2>
        <dl>
          <dt>이름</dt>
          <dd>{PRIVACY_OFFICER.name || "작성 예정"}</dd>
          <dt>이메일</dt>
          <dd>{PRIVACY_OFFICER.email ? <a href={`mailto:${PRIVACY_OFFICER.email}`}>{PRIVACY_OFFICER.email}</a> : "작성 예정"}</dd>
          <dt>인스타그램</dt>
          <dd>
            <Ext href={CREDIT_URL}>{CREDIT}</Ext>
          </dd>
        </dl>

        <h2>10. 변경 안내</h2>
        <p>내용이 바뀌면 이 페이지에 시행일과 바뀐 점을 알려드려요.</p>
        <ul>
          <li>2026년 12월 31일: 보유 기간, 국외 이전, 파기, 안전 조치, 이용자의 권리, 보호책임자 항목을 추가하고 수집 항목을 자세히 적음</li>
          <li>2026년 12월 30일: 처음 공개</li>
        </ul>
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
