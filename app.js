"use strict";

/* =========================================================
   PHYSICS LAB 관리용 설정
   =========================================================

   아래 CONFIG 안의 값만 수정하면 화면에 반영됩니다.

   [기본 수정 방법]
   1. 글과 링크는 반드시 따옴표 " " 안에 입력합니다.
   2. 날짜는 "YYYY.MM.DD" 형식으로 입력합니다.
      연도 4자리, 월 2자리, 일 2자리를 사용합니다.
   3. 날짜를 아직 입력하지 않으려면 ""로 둡니다.
      화면에는 "미입력"으로 표시됩니다.
   4. 신규·업데이트 표시는 true 또는 false로 설정합니다.
      true와 false에는 따옴표를 붙이지 않습니다.
   5. 항목 사이의 쉼표 , 를 지우지 않도록 주의하세요.

   [전체 사이트 날짜]
   lastUpdated에 통합 사이트를 실제 수정한 날짜를 입력합니다.
   개별 사이트 날짜와는 별개이며 자동으로 변경되지 않습니다.

   [사이트 카드]
   sites 배열에 있는 순서대로 카드가 표시됩니다.

   name       : 사이트 이름
   description: 사이트 소개
   url        : 사이트 주소 전체
   updatedAt  : 해당 사이트를 실제 수정한 날짜
   changes    : 해당 사이트의 최근 수정 내용
   isNew      : 신규 표시 여부
   isUpdated  : 업데이트 표시 여부
   icon       : "wave", "atom", "book" 중 하나

   수정 내용을 여러 줄로 적으려면 문자열 안에 \n을 넣습니다.
   예: changes: "첫 번째 수정 내용\n두 번째 수정 내용"

   신규·업데이트 표시는 날짜와 관계없이 직접 켜고 끕니다.
   시간이 지나도 자동으로 사라지지 않습니다.

   [사이트 추가 방법]
   sites 안의 기존 { ... } 한 묶음을 복사해서 추가합니다.
   이전 묶음과 새 묶음 사이에는 쉼표 , 가 필요합니다.
   사이트 수와 카드 번호는 자동으로 반영됩니다.

   [업데이트 기록]
   history 배열에 기록을 추가합니다.
   배열에 적힌 순서대로 표시하므로 최신 기록을 맨 위에 넣으세요.

   아래 구조를 참고해 history 배열 안에 추가하면 됩니다.

   {
     date: "",
     title: "업데이트 제목",
     details: [
       "첫 번째 변경 내용",
       "두 번째 변경 내용"
     ]
   }

   실제 날짜와 수정 내용을 확인하기 전에는 빈칸으로 두세요.
   최초 설정에는 임의의 날짜나 수정 이력을 넣지 않았습니다.
   ========================================================= */

const CONFIG = {
  // 통합 사이트를 실제 수정한 날짜. 미입력 시 "" 유지
  lastUpdated: "2026.12.11",

  // 제작자 이름
  author: "임승현",

  // 카카오톡 문의 버튼이 연결될 주소
  kakaoUrl: "https://open.kakao.com/o/sLmVsW0i",

  // 사이트 카드 목록. 이 배열에 추가하면 카드가 생성됩니다.
  sites: [
    {
      name: "정상파 시뮬레이션",
      description:
        "두 진행파의 진폭·파장·속력·위상을 바꾸며 정상파와 중첩 현상을 관찰해 보세요.",
      url: "https://lsh99071-art.github.io/standingwave/",

      updatedAt: "",
      changes: "",

      isNew: false,
      isUpdated: false,
      icon: "wave"
    },

    {
      name: "가상 물리 실험실",
      description:
        "벡터와 중력의 분해부터 자유낙하, 수평·비스듬히 던지기까지 운동을 실험하고 계산 과정을 살펴보세요.",
      url: "https://lsh99071-art.github.io/physicsss/",

      updatedAt: "",
      changes: "",

      isNew: false,
      isUpdated: false,
      icon: "atom"
    },

    {
      name: "물리 학습 노트",
      description:
        "도르래와 경사면의 조건을 바꾸고 자유물체도, 운동 그래프, 8단계 풀이로 힘과 운동을 연결해 보세요.",
      url: "https://lsh99071-art.github.io/physics-notebook/",

      updatedAt: "",
      changes: "",

      isNew: false,
      isUpdated: false,
      icon: "book"
    }
  ],

  // 업데이트 기록. 아직 작성하지 않았다면 [] 그대로 유지합니다.
  history: []
};

/* =========================================================
   관리용 설정 끝
   아래는 화면 생성 코드입니다. 일반적으로 수정할 필요가 없습니다.
   ========================================================= */

function hubTools() {
  const str = value => value == null ? "" : String(value);

  // 설정에 <, > 등의 문자가 있어도 글자로 안전하게 표시합니다.
  const esc = value => str(value).replace(
    /[&<>"']/g,
    character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character])
  );

  // 입력된 날짜만 표시합니다. 현재 날짜를 자동으로 넣지 않습니다.
  function date(value) {
    const input = str(value).trim();

    if (!input) {
      return '<span class="missing">미입력</span>';
    }

    const match = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(input);

    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);

      const leap =
        year % 4 === 0 &&
        (year % 100 !== 0 || year % 400 === 0);

      const days = [
        31, leap ? 29 : 28, 31, 30, 31, 30,
        31, 31, 30, 31, 30, 31
      ];

      if (
        year > 0 &&
        month >= 1 &&
        month <= 12 &&
        day >= 1 &&
        day <= days[month - 1]
      ) {
        const iso = input.replace(/\./g, "-");

        return `<time datetime="${iso}">${input}</time>`;
      }
    }

    return '<span class="missing">날짜 확인 필요</span>';
  }

  // 일반 웹 주소만 연결합니다.
  function link(value) {
    try {
      const url = new URL(str(value).trim());

      return ["https:", "http:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  }

  // 외부 아이콘 라이브러리 없이 사용하는 SVG 아이콘입니다.
  const paths = {
    wave:
      '<path d="M2 12c3-11 7-11 10 0s7 11 10 0"/>' +
      '<path d="M2 12h20" opacity=".3"/>',

    atom:
      '<ellipse cx="12" cy="12" rx="10" ry="4"/>' +
      '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>' +
      '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>' +
      '<circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>',

    book:
      '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1v15"/>' +
      '<path d="M5 8h3M16 8h3M5 12h3M16 12h3"/>',

    arrow:
      '<path d="M5 12h14m-5-5 5 5-5 5"/>',

    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="3"/>' +
      '<path d="M7 3v4m10-4v4M3 10h18m-12 4h2m2 0h2"/>'
  };

  function icon(key) {
    return `
      <svg viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.65"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">
        ${paths[key] || paths.atom}
      </svg>
    `;
  }

  function cards(sites) {
    return sites.map((site, index) => {
      const href = link(site.url);
      const name = str(site.name).trim() || "이름 미입력";
      const description =
        str(site.description).trim() || "소개 문구 미입력";
      const changes =
        str(site.changes).trim() || "아직 입력되지 않았습니다.";

      return `
        <article class="lab-card">
          <div class="card-top">
            <span class="lab-icon">
              ${icon(site.icon)}
            </span>
            <span class="lab-number">
              LAB ${String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div class="badges">
            ${
              site.isNew === true
                ? '<span class="badge new">신규</span>'
                : ""
            }
            ${
              site.isUpdated === true
                ? '<span class="badge updated">업데이트</span>'
                : ""
            }
          </div>

          <h3>${esc(name)}</h3>
          <p class="card-description">${esc(description)}</p>

          <div class="card-meta">
            <span>${icon("calendar")}최근 수정</span>
            ${date(site.updatedAt)}
          </div>

          <div class="change-note">
            <span class="change-label">최근 수정 내용</span>
            <p>${esc(changes)}</p>
          </div>

          ${
            href
              ? `
                <a class="card-link"
                  href="${esc(href)}"
                  aria-label="${esc(name)} 바로가기">
                  바로가기
                  ${icon("arrow")}
                </a>
              `
              : `
                <span class="card-link unavailable">
                  연결 준비 중
                </span>
              `
          }
        </article>
      `;
    }).join("");
  }

  function history(items) {
    if (!items.length) {
      return `
        <li class="history-empty">
          아직 등록된 업데이트 기록이 없습니다.
        </li>
      `;
    }

    return items.map(item => {
      const title =
        str(item.title).trim() || "제목 미입력";

      const details = (
        Array.isArray(item.details)
          ? item.details
          : [item.details]
      ).filter(value => str(value).trim());

      return `
        <li class="history-item">
          <div class="history-date">
            ${date(item.date)}
          </div>

          <div>
            <h3>${esc(title)}</h3>
            <ul>
              ${details.map(detail => `
                <li>${esc(detail)}</li>
              `).join("")}
            </ul>
          </div>
        </li>
      `;
    }).join("");
  }

  return {str, esc, date, link, icon, cards, history};
}

function initializeHub(config) {
  const tools = hubTools();
  const get = id => document.getElementById(id);

  const sites = Array.isArray(config.sites)
    ? config.sites
    : [];

  get("siteCards").innerHTML = sites.length
    ? tools.cards(sites)
    : '<p class="empty-state">아직 등록된 학습 공간이 없습니다.</p>';

  get("siteCount").textContent =
    String(sites.length).padStart(2, "0");

  get("lastUpdated").innerHTML =
    tools.date(config.lastUpdated);

  document.querySelectorAll("[data-author]").forEach(element => {
    element.textContent =
      tools.str(config.author).trim() || "제작자 미입력";
  });

  get("updateHistory").innerHTML = tools.history(
    Array.isArray(config.history)
      ? config.history
      : []
  );

  const kakao = tools.link(config.kakaoUrl);

  if (kakao) {
    get("kakaoLink").href = kakao;
  } else {
    get("kakaoLink").removeAttribute("href");
    get("kakaoLink").classList.add("unavailable");
    get("kakaoLink").textContent = "문의 연결 준비 중";
  }
}

initializeHub(CONFIG);
