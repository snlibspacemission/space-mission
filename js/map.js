/* 미션 지도 (우주체험관 3층)
   ---------------------------------------------------------
   설계 평면도(EX-103)를 보고 다시 그린 안내용 그림이에요.
   방의 순서와 전시물 배치는 도면과 같고, 정거장이 몰려 있는 '달' 구역은
   번호가 겹치지 않게 조금 크게, 홀은 짧게 그렸어요. (축척이 정확한 도면이 아니에요)
   pins : 정거장 코드 → 지도에서의 위치 [가로 0~820, 세로 0~660] (왼쪽 위가 0, 0)
          QR 카드를 다른 곳으로 옮기면 여기 숫자만 바꾸면 돼요.
          한 정거장을 두 곳에 표시하려면 위치를 두 개 적어요.
   names: 지도 아래 목록에 나오는 짧은 이름 */
window.MISSION_MAP = {
  box: [0, 0, 820, 660],
  pins: {
    tel7k: [[622, 222]],
    sky2m: [[536, 208]],
    moon5p: [[712, 310]],
    rab8x: [[528, 308]],
    pol3n: [[612, 310]],
    ship9d: [[452, 172]],
    com4t: [[552, 36]],
    bh6w: [[150, 238]],
    wc1z: [[124, 392]]
  },
  names: {
    tel7k: "우주망원경", sky2m: "별자리", moon5p: "달의 모양",
    rab8x: "옥토끼 패널", pol3n: "북극성 패널", ship9d: "태양계 여행",
    com4t: "태양계 구역", bh6w: "우리은하 구역", wc1z: "통로"
  },
  svg:
    // 바닥: 우리은하, 태양계, 달, 홀, 통로
    '<path d="M10 10H290V340H10Z" fill="#1b2350"/>' +
    '<path d="M290 10H470V340H290Z" fill="#5a4326"/>' +
    '<path d="M470 10H811V340H470L414 236L470 199Z" fill="#35529a"/>' +
    '<path d="M296 340H463V650H296Z" fill="#26316b"/>' +
    '<path d="M10 346H296V414H10Z" fill="#1f5a63"/>' +
    // 체험관이 아닌 곳: 계단, 승강기, 다른 방
    '<g fill="none" stroke="#2c3874" stroke-width="3">' +
      '<path d="M20 422H288V480H20ZM20 488H288V544H20ZM60 552H288V648H60ZM475 350H810V430H475ZM475 438H650V500H475Z"/>' +
      '<path d="M60 430V460M85 430V460M110 430V460M135 430V460M160 430V460M185 430V460M210 430V460M235 430V460"/>' +
      '<path d="M590 362V418M615 362V418M640 362V418M665 362V418M690 362V418M715 362V418M740 362V418M765 362V418"/>' +
      '<path d="M490 448H550V490H490ZM575 448H635V490H575Z"/>' +
    '</g>' +
    // 우리은하 원형 전시실
    '<circle cx="150" cy="175" r="136" fill="#4a3580" stroke="#c9b6ff" stroke-width="7"/>' +
    '<path d="M80 152L104 128Q151 116 201 128L223 152L210 168Q151 146 92 168Z" fill="#e9e4ff"/>' +
    '<path d="M122 276H178" stroke="#e9e4ff" stroke-width="8"/>' +
    // 화성 탐사 구역, 행성 책상
    '<path d="M294 14H464V104L344 126L294 119Z" fill="#a8562f" stroke="#f0b48a" stroke-width="4"/>' +
    '<path d="M342 14Q388 72 436 14Z" fill="#d9824f"/>' +
    '<path d="M308 238L334 204L362 222L350 240L334 232L322 268L308 270Z" fill="#fff1d6"/>' +
    '<path d="M414 198L444 178L456 202L426 224Z" fill="#fff1d6"/>' +
    // 오리엔테이션 방
    '<path d="M313 325L411 219L457 378L378 464Q360 476 348 446Z" fill="#2b6f86" stroke="#a9e4ee" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M325 348L415 252M335 380L425 285M346 412L436 318M360 441L447 350" stroke="#a9e4ee" stroke-width="3" opacity=".5"/>' +
    '<path d="M413 222L423 248L471 199L509 262" fill="none" stroke="#dfe7ff" stroke-width="6" stroke-linejoin="round"/>' +
    // 달 구역 전시물 (도면 좌표를 1.26배로)
    '<g transform="translate(470 10) scale(1.26) translate(-1147 -262)">' +
      '<path d="M1147 262H1276Q1270 336 1147 340Z" fill="#5a4326"/>' +
      '<rect x="1154" y="281" width="78" height="23" rx="11" fill="#fff1d6"/>' +
      '<path d="M1178 398L1240 358Q1246 354 1250 362L1282 420Q1285 428 1278 432L1210 474Z" fill="#6f8bd6"/>' +
      '<path d="M1184 446L1262 400" stroke="#fff" stroke-width="7"/>' +
      '<path d="M1176 382L1214 362L1220 376L1182 396Z" fill="#fff"/>' +
      '<circle cx="1368" cy="473" r="40" fill="#ffd166"/><circle cx="1368" cy="473" r="33" fill="none" stroke="#7a5a10" stroke-width="7" stroke-dasharray="7 19"/>' +
      '<rect x="1390" y="372" width="22" height="54" rx="4" fill="#fff"/><circle cx="1401" cy="399" r="8" fill="#8fa3cf"/>' +
      '<path d="M1344 266H1390L1414 290V334H1374L1344 306Z" fill="#ffe08a"/>' +
      '<path d="M1160 519H1222M1230 519H1290M1306 519H1370M1176 266H1246" stroke="#fff" stroke-width="7"/>' +
    '</g>' +
    // 벽
    '<path d="M313 340H10V10H811V340H463V650H296V414H10M10 346H296" fill="none" stroke="#dfe7ff" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M84 411H164" stroke="#fff" stroke-width="8"/>' +
    // 안내데스크
    '<circle cx="342" cy="585" r="25" fill="#5ee6b4"/><path d="M314 552A44 44 0 0 1 378 612" fill="none" stroke="#5ee6b4" stroke-width="8"/>' +
    // 이름표
    '<g font-family="Jua, sans-serif" font-size="30" fill="#fff" text-anchor="middle" stroke="#0b1026" stroke-width="6" paint-order="stroke" stroke-linejoin="round">' +
      '<text x="150" y="92">우리은하</text><text x="342" y="152">태양계</text><text x="640" y="96">달</text><text x="738" y="124" font-size="21">우주선 조종실</text>' +
      '<text x="384" y="362" font-size="21">오리엔테이션</text><text x="380" y="512" font-size="28">스테이션 홀</text><text x="380" y="641" font-size="28">안내데스크</text>' +
      '<text x="226" y="390" font-size="28">통로</text>' +
    '</g>'
};
