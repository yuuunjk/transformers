/* 트랜스포머 도감 서비스 워커
   삼성 인터넷·크롬이 웹앱(WebAPK)으로 설치할 수 있게 해 주는 최소 SW.
   - 설치 시: 앱 화면과 116명(오토봇 55 + 디셉티콘 52 + 그 외 9) 공식 자료 모습을 미리 받아 둔다.
   - v12: 🎮 미니게임 탭(1:1 VS·키 줄세우기·퀴즈·최애 3인 팀) 추가.
   - v12: 📲 앱 설치 버튼 + 설치 안내 모달(삼성 인터넷·아이폰 사파리).
   - v13: 🔒 오늘의 공부 완료로 해금 + 잠금 안내 팝업 · 미니게임 글씨 확대 · VS/최애 3인 팀 상세 전투 분석.
   - v14: 👀 가독성 개선 — 작은 글씨(11~12px) 키움 · 라이트 테마 글자 대비 강화 · 줄바꿈(단어 유지) · 카드·목차·필터가 휴대폰에서 잘리지 않게 정리.
   - v15: 🔒 미니게임 잠금 안내 팝업의 중복 ✕ 닫기 버튼 제거 — 「알겠어요」 버튼 하나로 닫는다.
   - v16: 헤더의 📲 앱 설치 버튼과 설치 안내 모달 제거 — 설치는 브라우저 메뉴(홈 화면에 추가 / 앱 설치)로. 매니페스트·아이콘·SW는 그대로.
   - v17: ✨ 그 외 진영(고대 프라임·옵티머스 강화 형태) 추가 · 미수록 캐릭터 31명 보강 — 도감 53명.
   - v18: ⚔️ 컨스트럭티콘 램페이지(데바스테이터 왼쪽 다리) 추가 — 도감 54명.
   - v19: 🗂️ 미수록 캐릭터 53명 대확장(컨스트럭티콘 6·드레드·인섹티콘·시커·맥시멀·유니크론 등) — 도감 108명.
   - v20: 🧩 관계에 이름만 있던 8명 추가(본크러셔·노크 아웃·에어래크니드·스우프·인페르노·브레이크다운·알파 트라이온·브루티쿠스) — 도감 116명 · 유니크론 키 정렬·이름 링크 6쌍 수정.
   - v21: 🔐 부모님 확인(4자리 비밀번호·3×3 패턴, 비상 비밀번호 1004) + ⚙️ 잠금 설정 · 미니게임 잠금 팝업 문구를 감독실처럼 차분하게.
   - v22: 🧹 미니게임 잠금 팝업에서 「남은 할 일 N개」 줄을 뺐다 — 바로 아래 「오늘의 공부 N / M 완료」와 같은 말이라 겹친다.
   - v23: 🌙 밤 9시 ~ 아침 9시 자동 잠금 — 그 시간에는 도감도 미니게임도 열리지 않고, 아침 9시가 되면 저절로 열린다(부모님 확인으로 그 밤만 열 수 있음).
   - v23-r4: 🗓️ 미니게임은 주말(토·일)에만 열린다 — 평일에 열려고 하면 게임 화면 대신「미니게임은 주말(토·일)에만 열려요!」 안내 팝업(부모님 확인은 그대로 열 수 있음).
   - v23-r5: 🧮 인원수 문구 정리 — 옛 108명 표기를 실제 수록 인원 116명(오토봇 55 · 디셉티콘 52 · 그 외 9)으로 바꿨다(meta description·미니게임 타일·줄세우기 진영 칩). 화면 표시 버전은 v23 그대로, 캐시만 올린다.
   - 화면(index.html·매니페스트)은 네트워크 우선 → 새 버전이 바로 반영된다.
   - 그림·아이콘은 캐시 우선 → 오프라인에서도 그림이 보인다.
*/
/* v23-r6 — 🏠 2026-12-18 — 보던 탭·화면 기억(localStorage)을 sessionStorage 로 옮겨, 앱을 끝까지 닫았다 새로 열면 기본 홈 화면부터 연다 (같은 창 새로고침은 그대로). 화면 버전 그대로, 캐시만 올림 */
/* v23-r7 — 📡 2026-12-26 — 루틴 확인(routine-check) 앱의 원격 잠금 해제 수신부: 5초 폴링(잠금 화면에서도 계속)으로 드라이브 신호(2099-12-31)의 state.ctl.cmds 에서 transformers_unlock 을 읽어 새로고침 없이 그 밤 잠금을 풀고, 확인 파일(2099-12-30)의 ctl 에 적용한 id 를 합쳐 적는다. 잠금 설정에 '원격 제어 주소' 칸(?exec= 자동 저장). 화면 버전 그대로, 캐시만 올림 */
/* v23-r8 — 🔐 2026-12-26 — 잠금 화면 2단 스튜디오(work/lock-mocks/transformers.html 이식): 좌 웰컴 일러스트·안내 + 우 메탈 프레임 비밀번호/패턴 세그먼트 · 4점 · 3×4 스텔스 키패드 · 3×3 패턴 패드. 비번·패턴·비상 비번·야간 잠금·원격 잠금 해제 그대로. Jua · TMW · Pretendard 글꼴 4종 추가. 화면 버전 v23 그대로, 캐시만 올림 */
/* v23-r9 — 🔒 2026-12-27 — 원격 잠금(transformers_lock) 수신부 추가: 신호의 state.ctl.cmds 에서 transformers_lock 이 오면 기존 원격 해제·허용 상태를 비우고 강제 잠금(autobotDex.remoteLock.v1)으로 바꿔 새로고침 없이 잠금 화면을 덮는다 · transformers_unlock 은 그대로 해제. 토스트 글자색을 밝은 테마에서도 읽히게 #eaf2ff 로 고정. 화면 버전 v23 그대로, 캐시만 올림 */
const VERSION = "transformers-dex-v23-r10";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./app-icon-180.png",
  "./app-icon-192.png",
  "./app-icon-512.png",
  "./app-icon-maskable-192.png",
  "./app-icon-maskable-512.png",
  "./assets/fonts/Jua-Regular.woff2",
  "./assets/fonts/TmoneyRoundWindRegular.woff",
  "./assets/fonts/TmoneyRoundWindExtraBold.woff",
  "./assets/fonts/PretendardVariable.woff2",
  "./assets/bots/optimus.webp",
  "./assets/bots/bumblebee.webp",
  "./assets/bots/ironhide.webp",
  "./assets/bots/ratchet.webp",
  "./assets/bots/jazz.webp",
  "./assets/bots/wheeljack.webp",
  "./assets/bots/arcee.webp",
  "./assets/bots/prowl.webp",
  "./assets/bots/grimlock.webp",
  "./assets/bots/ultramagnus.webp",
  "./assets/bots/hound.webp",
  "./assets/bots/mirage.webp",
  "./assets/bots/megatron.webp",
  "./assets/bots/starscream.webp",
  "./assets/bots/soundwave.webp",
  "./assets/bots/shockwave.webp",
  "./assets/bots/barricade.webp",
  "./assets/bots/blackout.webp",
  "./assets/bots/lockdown.webp",
  "./assets/bots/brawl.webp",
  "./assets/bots/scourge.webp",
  "./assets/bots/nightbird.webp",
  "./assets/bots/sideswipe.webp",
  "./assets/bots/crosshairs.webp",
  "./assets/bots/drift.webp",
  "./assets/bots/jolt.webp",
  "./assets/bots/jetfire.webp",
  "./assets/bots/wheelie.webp",
  "./assets/bots/brains.webp",
  "./assets/bots/leadfoot.webp",
  "./assets/bots/topspin.webp",
  "./assets/bots/roadbuster.webp",
  "./assets/bots/skids.webp",
  "./assets/bots/mudflap.webp",
  "./assets/bots/chromia.webp",
  "./assets/bots/moonracer.webp",
  "./assets/bots/scorn.webp",
  "./assets/bots/slug.webp",
  "./assets/bots/strafe.webp",
  "./assets/bots/slash.webp",
  "./assets/bots/slog.webp",
  "./assets/bots/snarl.webp",
  "./assets/bots/sentinel.webp",
  "./assets/bots/fallen.webp",
  "./assets/bots/devastator.webp",
  "./assets/bots/scorponok.webp",
  "./assets/bots/mixmaster.webp",
  "./assets/bots/hatchet.webp",
  "./assets/bots/dispensor.webp",
  "./assets/bots/jetpower.webp",
  "./assets/bots/jetwing.webp",
  "./assets/bots/knight.webp",
  "./assets/bots/dynasty.webp",
  "./assets/bots/rampage.webp",
  "./assets/bots/onslaught.webp",
  "./assets/bots/cliffjumper.webp",
  "./assets/bots/brawn.webp",
  "./assets/bots/hotrod.webp",
  "./assets/bots/kup.webp",
  "./assets/bots/blurr.webp",
  "./assets/bots/springer.webp",
  "./assets/bots/wreckgar.webp",
  "./assets/bots/perceptor.webp",
  "./assets/bots/blaster.webp",
  "./assets/bots/sunstreaker.webp",
  "./assets/bots/smokescreen.webp",
  "./assets/bots/redalert.webp",
  "./assets/bots/trailbreaker.webp",
  "./assets/bots/elita1.webp",
  "./assets/bots/bulkhead.webp",
  "./assets/bots/stratosphere.webp",
  "./assets/bots/sqweeks.webp",
  "./assets/bots/cogman.webp",
  "./assets/bots/daytrader.webp",
  "./assets/bots/canopy.webp",
  "./assets/bots/longhaul.webp",
  "./assets/bots/scrapper.webp",
  "./assets/bots/scavenger.webp",
  "./assets/bots/hightower.webp",
  "./assets/bots/overload.webp",
  "./assets/bots/skipjack.webp",
  "./assets/bots/sideways.webp",
  "./assets/bots/grindor.webp",
  "./assets/bots/frenzy.webp",
  "./assets/bots/ravage.webp",
  "./assets/bots/laserbeak.webp",
  "./assets/bots/thundercracker.webp",
  "./assets/bots/skywarp.webp",
  "./assets/bots/crankcase.webp",
  "./assets/bots/crowbar.webp",
  "./assets/bots/mohawk.webp",
  "./assets/bots/dreadbot.webp",
  "./assets/bots/berserker.webp",
  "./assets/bots/dropkick.webp",
  "./assets/bots/shatter.webp",
  "./assets/bots/blitzwing.webp",
  "./assets/bots/battletrap.webp",
  "./assets/bots/cyclonus.webp",
  "./assets/bots/kickback.webp",
  "./assets/bots/shrapnel.webp",
  "./assets/bots/bombshell.webp",
  "./assets/bots/galvatron.webp",
  "./assets/bots/transit.webp",
  "./assets/bots/unicron.webp",
  "./assets/bots/optimusprimal.webp",
  "./assets/bots/cheetor.webp",
  "./assets/bots/rhinox.webp",
  "./assets/bots/airazor.webp",
  "./assets/bots/bonecrusher.webp",
  "./assets/bots/knockout.webp",
  "./assets/bots/airachnid.webp",
  "./assets/bots/swoop.webp",
  "./assets/bots/inferno.webp",
  "./assets/bots/breakdown.webp",
  "./assets/bots/alphatrion.webp",
  "./assets/bots/bruticus.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(SHELL).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    } catch (e) { /* 캐시 정리 실패는 무시하고 제어권만 넘긴다 */ }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  const isDoc = req.mode === "navigate" || /\.(html|webmanifest)$/.test(url.pathname);

  if (isDoc) {
    // 화면은 네트워크 우선, 오프라인일 때만 캐시
    event.respondWith((async () => {
      try {
        const res = await fetch(req, { cache: "no-cache" });
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      } catch (err) {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        const shell = await caches.match("./index.html", { ignoreSearch: true });
        if (shell) return shell;
        throw err;
      }
    })());
    return;
  }

  // 그림·아이콘은 캐시 우선
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    } catch (err) {
      throw err;
    }
  })());
});
