/* ===== BF Checker / KICKA v2 detail pages — portfolio integration ===== */
(function(){
"use strict";
const NS='http://www.w3.org/2000/svg';
function svg(vb,inner){return `<svg viewBox="${vb}" xmlns="${NS}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;}
function grid(w,h,s,c){s=s||28;c=c||'#1c1c1c';let l='';for(let x=0;x<=w;x+=s)l+=`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${c}" stroke-width="1"/>`;for(let y=0;y<=h;y+=s)l+=`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${c}" stroke-width="1"/>`;return l;}
function bgr(w,h,f){return `<rect width="${w}" height="${h}" fill="${f||'#0d0f10'}"/>`;}
function rng(s){return function(){s=(s*9301+49297)%233280;return s/233280;};}
function shade(hex,a){let n=parseInt(hex.slice(1),16),r=(n>>16)+a,g=((n>>8)&255)+a,b=(n&255)+a;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
function isoCity(cols,rows,seed,ox,oy,tw,th){const pal=['#7CB342','#C0CA33','#FBC02D','#EF9A9A','#CE93D8','#A5D6A7','#90CAF9','#FFCC80'];const r=rng(seed);let cells=[];for(let gy=0;gy<rows;gy++)for(let gx=0;gx<cols;gx++)cells.push([gx,gy]);cells.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));let p='';cells.forEach(function(cc){const gx=cc[0],gy=cc[1],h=8+Math.floor(r()*54),sx=ox+(gx-gy)*tw/2,sy=oy+(gx+gy)*th/2,col=pal[Math.floor(r()*pal.length)];p+=`<polygon points="${sx-tw/2},${sy-h+th/2} ${sx},${sy-h+th} ${sx},${sy+th} ${sx-tw/2},${sy+th/2}" fill="${shade(col,-34)}"/><polygon points="${sx+tw/2},${sy-h+th/2} ${sx},${sy-h+th} ${sx},${sy+th} ${sx+tw/2},${sy+th/2}" fill="${shade(col,-58)}"/><polygon points="${sx},${sy-h} ${sx+tw/2},${sy-h+th/2} ${sx},${sy-h+th} ${sx-tw/2},${sy-h+th/2}" fill="${col}" stroke="rgba(0,0,0,.18)" stroke-width="1"/>`;});return p;}
function citySvg(vb,inner,b){return `<svg viewBox="${vb}" xmlns="${NS}" preserveAspectRatio="xMidYMid slice"><rect width="100%" height="100%" fill="${b}"/>${inner}</svg>`;}

let bfTimer=null;

/* receive embed self-reported heights → size the iframe to its active tab
   (fixes the fixed-height iframe leaving whitespace on shorter tabs) */
window.addEventListener('message',function(e){
  var d=e&&e.data;if(!d||d.type!=='embedAutoHeight'||!d.height)return;
  var frames=document.querySelectorAll('.ui-embed iframe');
  for(var i=0;i<frames.length;i++){
    if(frames[i].contentWindow===e.source){
      frames[i].style.transition='height .25s ease';
      frames[i].style.height=d.height+'px';
      break;
    }
  }
});

/* ---------------- BF DETAIL ---------------- */
function renderBFDetail(){
  return `<div class="addinpage t-bf">
  <section class="hero">
    <div class="hero-bg" id="ap_heroBg"></div>
    <div class="hero-inner"><div class="wrap">
      <div class="hero-cat">Tool Project &middot; Revit Add-in</div>
      <h1 class="hero-h">BF Auto<br>Check Tool</h1>
      <p class="hero-sum">Revit 모델 안에서 BF(장애물 없는 생활환경) 인증 기준을 검토하고, 설계자에게 모델 기반 피드백을 즉시 제공하는 툴</p>
      <div class="strip"><span>팀 프로토타입</span><span>6인</span><span>프로토타입 v0.2.0</span><span class="me">담당 &middot; 기획 / Revit API 로직 / 테스트 지원</span></div>
      <div class="metrics"><div class="metric"><div class="mk">프로토타입</div><div class="mv disp">v0.2.0</div></div><div class="metric"><div class="mk">검토 범위</div><div class="mv disp">BF 항목 18종</div></div><div class="metric"><div class="mk">모듈</div><div class="mv disp">4개 모듈</div></div><div class="metric"><div class="mk">검토</div><div class="mv disp">모델 내 즉시</div></div></div>
    </div></div>
  </section>
  <section class="sec"><div class="wrap reveal">
    <h2 class="ktitle">개발 이유</h2>
    <p class="klead">BF(장애물 없는 생활환경) 인증 검토는 도면 위에서 일일이 치수를 재고 기준과 대조하는 수작업이었고, 대부분 대행업체에 의존해 설계 단계에서는 충족 여부를 즉시 확인하기 어려웠습니다. 설계자가 Revit 모델 안에서 직접, 즉시 BF 기준 통과 여부를 확인할 수 있게 하려고 개발했습니다.</p>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <h2 class="ktitle">대상 사용자 & 기대 효과</h2>
    <p class="klead">건축 설계사 중심의 서류 준비 프로세스 구축.</p>
    <div class="impact">
      <div class="icard"><div class="inum">주 사용자</div><h4>건축 설계사</h4><p>설계 단계에서 BF 기준을 주도적으로 검토. 대행업체 의존 없이 자체 품질 확인이 가능합니다.</p></div>
      <div class="icard"><div class="inum">협업</div><h4>대행업체와의 원활한 협의</h4><p>검토 결과 데이터를 근거로 협의 → 불필요한 왕복 커뮤니케이션을 최소화합니다.</p></div>
      <div class="icard"><div class="inum">속도</div><h4>신속한 심의 통과</h4><p>항목별 즉각적인 등급 판정으로 보완 사항을 설계 단계에서 선제 수정합니다.</p></div>
    </div>
    <blockquote class="iquote"><b>설계자 중심</b>의 서류 준비 프로세스를 구축하여, 인증 업무의 주도권을 설계 현장으로 되돌립니다.</blockquote>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">UI &middot; 재설계</div><h2 class="ktitle">실제 검토 화면</h2>
    <p class="klead">분야 선택 → 법적검토 시작 → 그리드 생성, ErrorList의 Excel 내보내기까지 동작합니다.</p>
    <div class="ui-embed tall"><iframe src="./bf_ui_embed.html" loading="lazy" title="BF Checker UI"></iframe></div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">01 &middot; Revit 내부</div><h2 class="ktitle">도킹된 검사 패널</h2>
    <p class="klead">레빗에서 실행되어 모델을 검사하고, 뷰포트에 PASS/FAIL을 표시하며 결과를 엑셀로 내보낼 수 있습니다</p>
    <div class="revit">
      <div class="rv-bar"><span class="d"></span>Autodesk Revit 2024 — BF_Review.rvt<span class="wc">— ▢ ✕</span></div>
      <div class="rv-ribbon"><span class="tab">Architecture</span><span class="tab">Insert</span><span class="tab">Annotate</span><span class="tab on">Add-Ins</span><span class="rbtn"><span class="ic"></span><b>BF Checker</b></span></div>
      <div class="rv-main">
        <div class="rv-browser"><div class="t">Project Browser</div>Views (all)<br>&nbsp;Floor Plans<br>&nbsp;&nbsp;<span class="b">Level 1</span><br>&nbsp;&nbsp;Level 2<br>&nbsp;3D Views<br>&nbsp;&nbsp;{3D}<br>Schedules<br>Sheets</div>
        <div class="rv-view"><div id="ap_rvCity"></div><div id="ap_rvOvl"></div></div>
        <div class="rv-panel"><div class="rv-ph">BF <b>CHECKER</b></div><div class="rv-pb">
          <div class="rv-sub">Check items</div>
          <div class="rv-irow"><span class="nm">Door width</span><span class="rv-chip ok">PASS</span></div>
          <div class="rv-irow"><span class="nm">Corridor</span><span class="rv-chip ok">PASS</span></div>
          <div class="rv-irow"><span class="nm">Ramp slope</span><span class="rv-chip no">FAIL</span></div>
          <div class="rv-irow"><span class="nm">Stair</span><span class="rv-chip ok">PASS</span></div>
          <div class="rv-irow"><span class="nm">Route</span><span class="rv-chip rv">REVIEW</span></div>
          <div class="rv-sub" style="margin-top:12px">Summary</div><div style="color:#cfcfcf">14 PASS &middot; 3 FAIL &middot; 1 REVIEW</div>
        </div><div class="rv-go">Run Check</div></div>
      </div>
      <div class="rv-status"><span>Ready &middot; BF criteria loaded</span><span>1 : 100</span></div>
    </div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">02 &middot; 검토 결과</div><h2 class="ktitle">결과 매트릭스</h2>
    <p class="klead">막대 그래프 대신 검수 도구답게 항목 × 판정 매트릭스로 한눈에 표시합니다.</p>
    <div class="mtx">
      <div class="mrow"><span class="ml">Door clear width</span><span class="mc ok">PASS</span></div>
      <div class="mrow"><span class="ml">Corridor width</span><span class="mc ok">PASS</span></div>
      <div class="mrow"><span class="ml">Ramp slope</span><span class="mc no">FAIL</span></div>
      <div class="mrow"><span class="ml">Stair riser / tread</span><span class="mc ok">PASS</span></div>
      <div class="mrow"><span class="ml">Handrail height</span><span class="mc ok">PASS</span></div>
      <div class="mrow"><span class="ml">Door front clearance</span><span class="mc ok">PASS</span></div>
      <div class="mrow"><span class="ml">Threshold step</span><span class="mc no">FAIL</span></div>
      <div class="mrow"><span class="ml">Route continuity</span><span class="mc rv">REVIEW</span></div>
    </div>
    <div class="mtot"><span><b class="p">14</b> PASS</span><span><b class="f">3</b> FAIL</span><span><b class="r">1</b> REVIEW</span></div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">03 &middot; 수작업 vs 자동</div><h2 class="ktitle">끌어서 비교</h2>
    <p class="klead">왼쪽은 도면 위 수작업 측정·마킹, 오른쪽은 모델 기반 자동 검토. 핸들을 끌어 비교하세요.</p>
    <div class="compare" id="ap_compare"><div class="layer before" id="ap_before"></div><div class="layer after" id="ap_after"></div><span class="c-tag l">Manual review</span><span class="c-tag r">BF Checker</span><div class="c-handle" id="ap_chandle"></div></div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">04 &middot; 검사 모듈</div><h2 class="ktitle">4가지 기하 검사</h2>
    
    <div class="sw-grid"><div class="sw-list" id="ap_swList"></div><div class="sw-stage" id="ap_swStage"></div></div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">05 &middot; 기술 로직</div>
    <div class="tcol"><div class="ktitle" style="font-size:24px">신뢰할 수 있는<br>측정</div>
      <div class="body"><p>BoundingBox 단독 판정의 신뢰성 문제를 피하기 위해 방향 벡터, <strong>GetBoundarySegments</strong>, ReferenceIntersector 레이캐스팅으로 유효폭·단차·경사를 측정합니다. Revit API 호출은 <strong>ExternalEvent</strong>로 직렬화해 모달리스 UI에서도 안전합니다.</p></div></div>
  </div></section>
  <section class="sec" style="border-bottom:none"><div class="wrap reveal">
    <div class="kid">06 &middot; 로드맵</div><h2 class="ktitle">다음 개발 단계</h2>
    <div class="fan" id="ap_fan">
      <div class="fcard"><div class="fl"></div><h4>실제 검토 화면</h4><p>Revit 패널·뷰포트 스크린샷으로 검토 흐름을 보강.</p><div class="fi"><i></i><i></i><i></i></div></div>
      <div class="fcard"><div class="fl"></div><h4>검사 항목 확장</h4><p>검사 항목 확장 · 지하주차장 모듈 보완.</p><div class="fi"><i></i><i></i><i></i><i></i></div></div>
      <div class="fcard"><div class="fl"></div><h4>경로 연속성</h4><p>경로 연속성 판정 로직 추가.</p><div class="fi"><i></i><i></i></div></div>
      <div class="fcard"><div class="fl"></div><h4>리포트 출력</h4><p>결과 리포트 출력 / 항목 근거 링크.</p><div class="fi"><i></i></div></div>
    </div>
  </div></section>
</div>`;
}

function initBFDetail(){
  const root=document.querySelector('.addinpage.t-bf'); if(!root) return;
  const $=function(s){return root.querySelector(s);};
  clearInterval(bfTimer);
  $('#ap_heroBg').innerHTML=svg('0 0 1200 760',bgr(1200,760,'#0c0e0f')+grid(1200,760,40,'#15181a')+`<g transform="translate(660,150)" opacity="0.9"><polygon points="0,200 220,90 440,200 220,310" fill="#161a1c" stroke="#2a2f31" stroke-width="2"/><polygon points="0,200 0,360 220,470 220,310" fill="#101315" stroke="#2a2f31" stroke-width="2"/><polygon points="440,200 440,360 220,470 220,310" fill="#0c0f10" stroke="#2a2f31" stroke-width="2"/><polygon points="120,150 260,75 360,130 220,205" fill="rgba(200,82,42,.18)" stroke="#c8522a" stroke-width="2"/></g>`);
  $('#ap_rvCity').innerHTML=citySvg('0 0 600 360',isoCity(6,5,7,300,90,46,26),'#eef0f2');
  $('#ap_rvOvl').innerHTML=[['ok','PASS',55,28],['no','FAIL',60,56],['ok','PASS',68,72]].map(function(o){return `<span class="rv-ovl ${o[0]}" style="left:${o[2]}%;top:${o[3]}%">${o[1]}</span>`;}).join('');

  function modDoor(){return svg('0 0 800 600',bgr(800,600)+grid(800,600,32)+`<rect x="120" y="288" width="230" height="24" fill="#3a4042"/><rect x="550" y="288" width="230" height="24" fill="#3a4042"/><rect x="338" y="284" width="12" height="32" fill="#5a6264"/><rect x="550" y="284" width="12" height="32" fill="#5a6264"/><line x1="350" y1="300" x2="350" y2="110" stroke="#c8522a" stroke-width="7"/><path d="M350 110 A190 190 0 0 1 540 300" fill="none" stroke="#c8522a" stroke-width="2" stroke-dasharray="7 7"/><g stroke="#1AAD52" stroke-width="2"><line x1="350" y1="352" x2="550" y2="352"/><line x1="350" y1="342" x2="350" y2="362"/><line x1="550" y1="342" x2="550" y2="362"/></g><text x="450" y="388" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" fill="#1AAD52">유효폭 1,050</text><text x="450" y="414" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" fill="#7a7f81">기준 ≥ 1,000 (우수)</text><g transform="translate(600,80)"><rect width="120" height="34" rx="17" fill="rgba(26,173,82,.16)" stroke="#1AAD52"/><text x="60" y="23" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="#1AAD52">PASS</text></g>`);}
  function modCorridor(){return svg('0 0 800 600',bgr(800,600)+grid(800,600,32)+`<rect x="120" y="178" width="560" height="20" fill="#3a4042"/><rect x="120" y="402" width="560" height="20" fill="#3a4042"/><line x1="140" y1="300" x2="660" y2="300" stroke="#4a5052" stroke-width="2" stroke-dasharray="10 8"/><g stroke="#1AAD52" stroke-width="2"><line x1="380" y1="198" x2="380" y2="402"/><line x1="370" y1="198" x2="390" y2="198"/><line x1="370" y1="402" x2="390" y2="402"/></g><text x="404" y="292" font-family="IBM Plex Mono" font-size="20" fill="#1AAD52">유효폭 1,240</text><text x="404" y="318" font-family="IBM Plex Mono" font-size="13" fill="#7a7f81">기준 ≥ 1,200 (우수)</text><g transform="translate(600,80)"><rect width="120" height="34" rx="17" fill="rgba(26,173,82,.16)" stroke="#1AAD52"/><text x="60" y="23" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="#1AAD52">PASS</text></g>`);}
  function modStair(){const pts="160,440 230,440 230,400 300,400 300,360 370,360 370,320 440,320 440,280 510,280 510,240 580,240";return svg('0 0 800 600',bgr(800,600)+grid(800,600,32)+`<polyline points="${pts}" fill="none" stroke="#3a4042" stroke-width="5"/><g stroke="#c8522a" stroke-width="2"><line x1="272" y1="360" x2="272" y2="400"/><line x1="264" y1="360" x2="280" y2="360"/><line x1="264" y1="400" x2="280" y2="400"/></g><text x="150" y="388" font-family="IBM Plex Mono" font-size="15" fill="#cfcfcf">챌면 165</text><text x="150" y="408" font-family="IBM Plex Mono" font-size="12" fill="#7a7f81">≤ 180</text><g stroke="#c8522a" stroke-width="2"><line x1="370" y1="300" x2="440" y2="300"/><line x1="370" y1="292" x2="370" y2="308"/><line x1="440" y1="292" x2="440" y2="308"/></g><text x="368" y="286" font-family="IBM Plex Mono" font-size="15" fill="#cfcfcf">디딤판 300</text><text x="368" y="266" font-family="IBM Plex Mono" font-size="12" fill="#7a7f81">≥ 280</text><g transform="translate(600,80)"><rect width="120" height="34" rx="17" fill="rgba(26,173,82,.16)" stroke="#1AAD52"/><text x="60" y="23" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="#1AAD52">PASS</text></g>`);}
  function modRamp(){return svg('0 0 800 600',bgr(800,600)+grid(800,600,32)+`<line x1="120" y1="460" x2="680" y2="460" stroke="#3a4042" stroke-width="3"/><polygon points="160,460 620,300 620,460" fill="rgba(232,32,42,.09)" stroke="none"/><line x1="160" y1="460" x2="620" y2="300" stroke="#c8522a" stroke-width="6"/><line x1="620" y1="300" x2="620" y2="460" stroke="#3a4042" stroke-width="3"/><g stroke="#7a8284" stroke-width="2" fill="none"><line x1="160" y1="400" x2="620" y2="240"/><line x1="160" y1="412" x2="620" y2="252"/><line x1="160" y1="460" x2="160" y2="400"/><line x1="320" y1="404.4" x2="320" y2="344.4"/><line x1="410" y1="373.1" x2="410" y2="313.1"/><line x1="500" y1="341.8" x2="500" y2="281.8"/><line x1="620" y1="300" x2="620" y2="240"/></g><g transform="translate(380,420)"><polygon points="0,0 150,0 150,-12.5" fill="none" stroke="#7a7f81" stroke-width="2"/><text x="75" y="22" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="#cfcfcf">12</text><text x="160" y="-2" font-family="IBM Plex Mono" font-size="15" fill="#cfcfcf">1</text></g><text x="300" y="244" font-family="IBM Plex Mono" font-size="20" fill="#E8202A">기울기 1/11</text><text x="300" y="270" font-family="IBM Plex Mono" font-size="13" fill="#7a7f81">기준 ≤ 1/12</text><g transform="translate(600,80)"><rect width="120" height="34" rx="17" fill="rgba(232,32,42,.16)" stroke="#E8202A"/><text x="60" y="23" text-anchor="middle" font-family="IBM Plex Mono" font-size="15" fill="#E8202A">FAIL</text></g>`);}

  $('#ap_before').innerHTML=svg('0 0 960 540',bgr(960,540,'#101010')+grid(960,540,30,'#191919')+`<g stroke="#444" stroke-width="3" fill="none"><rect x="180" y="120" width="600" height="300"/><line x1="180" y1="270" x2="780" y2="270"/><line x1="480" y1="120" x2="480" y2="420"/></g><g stroke="#E8202A" stroke-width="2" fill="none"><circle cx="300" cy="200" r="26"/><circle cx="620" cy="340" r="26"/><path d="M250 430 l20 -20 M270 430 l20 -20"/></g><g font-family="IBM Plex Mono" font-size="16" fill="#888"><text x="200" y="470">hand measure · lookup · Excel</text></g>`);
  $('#ap_after').innerHTML=svg('0 0 960 540',bgr(960,540,'#0b0d0e')+grid(960,540,30,'#16191a')+`<rect x="0" y="0" width="960" height="40" fill="#141414"/><circle cx="24" cy="20" r="6" fill="#E8202A"/><circle cx="46" cy="20" r="6" fill="#c8922a"/><circle cx="68" cy="20" r="6" fill="#1AAD52"/><text x="120" y="26" font-family="IBM Plex Mono" font-size="14" fill="#9aa">BF Checker — Revit</text><g stroke="#3a4042" stroke-width="3" fill="none"><rect x="180" y="140" width="600" height="300"/><line x1="180" y1="290" x2="780" y2="290"/><line x1="480" y1="140" x2="480" y2="440"/></g><g font-family="IBM Plex Mono" font-size="15"><circle cx="300" cy="210" r="9" fill="#1AAD52"/><text x="318" y="216" fill="#cfcfcf">PASS</text><circle cx="620" cy="360" r="9" fill="#1AAD52"/><text x="638" y="366" fill="#cfcfcf">PASS</text><circle cx="500" cy="180" r="9" fill="#E8202A"/><text x="518" y="186" fill="#cfcfcf">FAIL</text></g>`);

  const mods=[
    {name:'Door',mod:'BFDoorLib',body:'개구부 가로 레이캐스트로 통과 유효폭 측정.',tags:['Clear width','Raycast'],draw:modDoor},
    {name:'Corridor',mod:'BFCorridorLib',body:'BoundingBox 대신 경계 세그먼트로 복도 유효폭 측정.',tags:['Width','GetBoundarySegments'],draw:modCorridor},
    {name:'Stair',mod:'BFStairLib',body:'챌면/디딤판·참·손잡이 높이 검사.',tags:['Riser/Tread','Handrail'],draw:modStair},
    {name:'Ramp',mod:'BFSlopeLib',body:'경사로 기울기와 난간 유무 검사.',tags:['Slope','Handrail'],draw:modRamp}
  ];
  const swStage=$('#ap_swStage'),swList=$('#ap_swList');
  mods.forEach(function(m,i){
    const f=document.createElement('div');f.className='frame'+(i===0?' on':'');f.innerHTML=m.draw();swStage.appendChild(f);
    const c=document.createElement('button');c.className='sw-card'+(i===0?' active':'');
    c.innerHTML=`<div class="sw-top"><span class="sw-name">${m.name}</span><span class="sw-mod">${m.mod}</span></div><div class="sw-body">${m.body}</div><div class="sw-tags">${m.tags.map(function(t){return `<span>${t}</span>`;}).join('')}</div>`;
    c.addEventListener('click',function(){pick(i);restart();});swList.appendChild(c);
  });
  const swCap=document.createElement('div');swCap.className='sw-cap';swStage.appendChild(swCap);
  let mc=0;
  function pick(i){mc=i;swStage.querySelectorAll('.frame').forEach(function(f,k){f.classList.toggle('on',k===i);});swList.querySelectorAll('.sw-card').forEach(function(c,k){c.classList.toggle('active',k===i);});swCap.innerHTML=`<span class="idx">0${i+1}/0${mods.length}</span>${mods[i].name} &middot; ${mods[i].mod}`;}
  function mnext(){pick((mc+1)%mods.length);}
  function restart(){clearInterval(bfTimer);bfTimer=setInterval(mnext,4000);}
  pick(0);restart();
  const swg=$('.sw-grid');
  swg.addEventListener('mouseenter',function(){clearInterval(bfTimer);});
  swg.addEventListener('mouseleave',restart);

  const comp=$('#ap_compare'),after=$('#ap_after'),ch=$('#ap_chandle');
  let drag=false;
  function split(px){const r=comp.getBoundingClientRect();let p=((px-r.left)/r.width)*100;p=Math.max(2,Math.min(98,p));after.style.clipPath=`inset(0 0 0 ${p}%)`;ch.style.left=p+'%';}
  comp.addEventListener('pointerdown',function(e){drag=true;split(e.clientX);});
  comp.addEventListener('pointermove',function(e){if(drag||e.pointerType==='mouse')split(e.clientX);});
  comp.addEventListener('pointerup',function(){drag=false;});
  comp.addEventListener('pointerleave',function(){drag=false;});

  fanLayout(root);
  revealObserve(root);
}

/* ---------------- KICKA DETAIL ---------------- */
function renderKickaDetail(){
  return `<div class="addinpage t-kicka">
  <section class="hero">
    <div class="hero-bg" id="ap_heroBg"></div>
    <div class="hero-inner"><div class="wrap">
      <div class="hero-cat">Tool Project &middot; Revit Add-in</div>
      <h1 class="hero-h">Auto<br>Modeler</h1>
      <p class="hero-sum">CAD 라인, 룸 경계, 커브, Rhino / Grasshopper 좌표 데이터를 건축·구조·MEP 전반의 Revit 네이티브 요소로 변환하는 Revit 모델링 자동화 툴킷.</p>
      <div class="strip"><span>작동 프로토타입</span><span>2인</span><span>Revit API / C#</span><span class="me">담당 &middot; 기획 / API 개발</span></div>
      <div class="metrics"><div class="metric"><div class="mk">분야</div><div class="mv disp">건축·구조·MEP</div></div><div class="metric"><div class="mk">모듈</div><div class="mv disp">6개 모듈</div></div><div class="metric"><div class="mk">입력</div><div class="mv disp">CAD · 그리드 · GH</div></div><div class="metric"><div class="mk">UI</div><div class="mv disp">모드리스</div></div></div>
    </div></div>
  </section>
  <section class="sec"><div class="wrap reveal">
    <h2 class="ktitle">개발이유</h2>
    <p class="klead">설계가 진행되며 도면(CAD)이 바뀌면, 그에 연동된 Revit 요소와 데이터를 일일이 손으로 다시 수정해야 했습니다. AutoModeler는 바뀐 값만 입력하고 룸·요소를 다시 생성하면 관련 데이터가 한 번에 함께 갱신되도록 자동화해, 설계 변경마다 반복되는 수정 부담을 없앱니다.</p>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <h2 class="ktitle">대상 사용자 & 기대 효과</h2>
    <p class="klead">반복 모델링을 자동화해 BIM 모델러의 작업 부담을 줄입니다.</p>
    <div class="impact">
      <div class="icard"><div class="inum">주 사용자</div><h4>BIM 모델러 (건축·구조·MEP)</h4><p>입력 데이터로 Revit 모델을 구축·갱신하는 담당자. 분야를 가리지 않고 동일한 흐름으로 사용합니다.</p></div>
      <div class="icard"><div class="inum">설계 변경 대응</div><h4>값만 고쳐 일괄 갱신</h4><p>도면이 바뀌어도 바뀐 값만 입력해 재생성하면 연관된 요소와 데이터가 한 번에 함께 갱신됩니다.</p></div>
      <div class="icard"><div class="inum">반복 제거</div><h4>수작업 → 한 번의 생성</h4><p>룸·요소마다 반복하던 수작업을 선택 한 번과 버튼 한 번으로 대체합니다.</p></div>
    </div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">UI &middot; 재설계</div><h2 class="ktitle">실제 애드인 화면</h2>
    
    <div class="ui-embed"><iframe src="./kicka_ui_embed.html" loading="lazy" title="KICKA Main UI"></iframe></div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">01 &middot; 6개 모듈</div><h2 class="ktitle">생성 모듈</h2>
    <p class="klead">입력 데이터를 Revit 요소로 변환하는 6개 모듈입니다.</p>
    <div class="mod3"><div class="sw-list" id="ap_kListL"></div><div class="sw-stage" id="ap_kStage"></div><div class="sw-list" id="ap_kListR"></div></div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">02 &middot; 수작업 → 원클릭</div><h2 class="ktitle">손으로 하나씩 → 버튼 한 번</h2>
    <p class="klead">룸·요소마다 반복하던 수작업을 선택 한 번과 버튼 한 번으로 전체 생성으로 바꿉니다.</p>
    <div class="mvsa">
      <div class="mvsa-col manual">
        <div class="mvsa-h">Manual<span>by hand</span></div>
        <div id="ap_manualSteps"></div>
        <div class="mrepeat" id="ap_manualRepeat"></div>
        <div class="mvsa-foot" id="ap_manualFoot"></div>
      </div>
      <div class="mvsa-arrow">→</div>
      <div class="mvsa-col auto">
        <div class="mvsa-h">AutoModeler<span>one click</span></div>
        <div class="oneclick"><div class="obtn">▶ Generate</div><div class="ostat" id="ap_autoStat"></div></div>
        <div class="mvsa-foot" id="ap_autoFoot"></div>
      </div>
    </div>
    <div class="effb">
      <span class="eff-ex" id="ap_effEx">예시 수치</span>
      <div class="effbar">
        <div class="lab">Manual</div><div class="track"><div class="fill man" id="ap_barMan"></div></div>
        <div class="lab">AutoModeler</div><div class="track"><div class="fill aut" id="ap_barAut"></div></div>
      </div>
      <div class="effstats" id="ap_effStats"></div>
    </div>
  </div></section>
  <section class="sec"><div class="wrap reveal">
    <div class="kid">03 &middot; 기술 로직</div>
    <div class="tcol"><div class="ktitle" style="font-size:24px">데이터를<br>Revit 요소로</div>
      <div class="body"><p>각 모듈은 CAD detail curve, room boundary, grid 교차점, Rhino / Grasshopper 좌표 파일 같은 입력을 읽어 <strong>FilteredElementCollector</strong>로 컨텍스트를 모으고, 좌표·방향을 Revit 내부 변환에 맞춰 정렬한 뒤 요소를 생성합니다. 바닥 높이는 <strong>ReferenceIntersector</strong> 레이캐스트로 보정하고, 모든 모델 변경은 <strong>ExternalEvent</strong>로 직렬화해 모드리스 UI에서도 트랜잭션 규칙을 지킵니다.</p></div></div>
  </div></section>
  <section class="sec" style="border-bottom:none"><div class="wrap reveal">
    <div class="kid">04 &middot; 로드맵</div><h2 class="ktitle">다음 개발 단계</h2>
    <div class="fan" id="ap_fan">
      <div class="fcard"><div class="fl"></div><h4>실제 검토 화면</h4><p>정리된 리본·폼 화면으로 검토 흐름을 보강.</p><div class="fi"><i></i><i></i><i></i></div></div>
      <div class="fcard"><div class="fl"></div><h4>타입 / 레벨 UI</h4><p>MEP 타입·레벨 선택 UI 추가.</p><div class="fi"><i></i><i></i></div></div>
      <div class="fcard"><div class="fl"></div><h4>공통 예외 처리</h4><p>모듈 공통 예외 처리·검증 정리.</p><div class="fi"><i></i><i></i><i></i><i></i></div></div>
      <div class="fcard"><div class="fl"></div><h4>데이터 내보내기</h4><p>생성 결과 집계표 / Excel 연동 정리.</p><div class="fi"><i></i></div></div>
    </div>
  </div></section>
</div>`;
}

function initKickaDetail(){
  const root=document.querySelector('.addinpage.t-kicka'); if(!root) return;
  const $=function(s){return root.querySelector(s);};
  clearInterval(bfTimer);
  const G='#C8922A', GR='#3a4042', GH='#7a8284';
  $('#ap_heroBg').innerHTML=svg('0 0 1200 760',bgr(1200,760,'#0c0e0f')+grid(1200,760,40,'#15181a')+`<g transform="translate(660,150)" opacity="0.92"><polygon points="0,200 220,90 440,200 220,310" fill="#161a1c" stroke="#2a2f31" stroke-width="2"/><polygon points="0,200 0,360 220,470 220,310" fill="#101315" stroke="#2a2f31" stroke-width="2"/><polygon points="440,200 440,360 220,470 220,310" fill="#0c0f10" stroke="#2a2f31" stroke-width="2"/><polygon points="120,150 260,75 360,130 220,205" fill="rgba(200,146,42,.18)" stroke="${G}" stroke-width="2"/></g>`);
  function badge(label,col){return `<g transform="translate(600,80)"><rect width="150" height="34" rx="17" fill="${col==='g'?'rgba(200,146,42,.16)':'rgba(122,130,132,.14)'}" stroke="${col==='g'?G:GH}"/><text x="75" y="23" text-anchor="middle" font-family="IBM Plex Mono" font-size="14" fill="${col==='g'?G:GH}">${label}</text></g>`;}
  function cap(t,s){return `<text x="120" y="392" font-family="IBM Plex Mono" font-size="20" fill="${G}">${t}</text><text x="120" y="418" font-family="IBM Plex Mono" font-size="13" fill="#7a7f81">${s}</text>`;}

  // ---- isometric helpers (plan → 3D) ----
  var TX=1.04, TY=0.58, CX=400, CY=250;
  function PT(x,y,z){return (CX+(x-y)*TX).toFixed(1)+','+(CY+(x+y)*TY-(z||0)).toFixed(1);}
  function SX(x,y){return (CX+(x-y)*TX).toFixed(1);}
  function SY(x,y,z){return (CY+(x+y)*TY-(z||0)).toFixed(1);}
  function gl(x0,y0,x1,y1,st,w,dash){return '<line x1="'+SX(x0,y0)+'" y1="'+SY(x0,y0)+'" x2="'+SX(x1,y1)+'" y2="'+SY(x1,y1)+'" stroke="'+st+'" stroke-width="'+(w||1.4)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
  function gdot(x,y,r,f){return '<circle cx="'+SX(x,y)+'" cy="'+SY(x,y)+'" r="'+(r||4)+'" fill="'+f+'"/>';}
  function isoGrid(mn,mx,st,col){var s='';for(var v=mn;v<=mx+0.01;v+=st){s+=gl(mn,v,mx,v,col,1)+gl(v,mn,v,mx,col,1);}return s;}
  function box(x0,y0,x1,y1,h,z0,col,op){col=col||G;z0=z0||0;op=(op==null?1:op);var t=col,r=shade(col,-36),l=shade(col,-62);var zt=z0+h;
    return '<polygon points="'+PT(x1,y0,zt)+' '+PT(x1,y1,zt)+' '+PT(x1,y1,z0)+' '+PT(x1,y0,z0)+'" fill="'+r+'" fill-opacity="'+op+'"/>'
         + '<polygon points="'+PT(x1,y1,zt)+' '+PT(x0,y1,zt)+' '+PT(x0,y1,z0)+' '+PT(x1,y1,z0)+'" fill="'+l+'" fill-opacity="'+op+'"/>'
         + '<polygon points="'+PT(x0,y0,zt)+' '+PT(x1,y0,zt)+' '+PT(x1,y1,zt)+' '+PT(x0,y1,zt)+'" fill="'+t+'" fill-opacity="'+op+'" stroke="rgba(0,0,0,.22)" stroke-width="1"/>';}
  function rise(inner){return '<g class="rise">'+inner+'</g>';}

  function mCad(){
    var g=isoGrid(-78,78,26,'#191d1f');
    var plan=gl(-72,-46,72,-46,GR,2,'8 7')+gl(72,-46,72,46,GR,2,'8 7')+gl(72,46,-72,46,GR,2,'8 7')+gl(-72,46,-72,-46,GR,2,'8 7')+gl(-72,0,72,0,GR,1.6,'7 7');
    var floor=box(-72,-46,72,46,5,0,G,0.16);
    var H=64;
    var walls=box(-72,-46,-64,46,H)+box(-64,-46,72,-38,H)+box(64,-38,72,38,H)+box(-64,38,72,46,H);
    return svg('0 0 800 600',bgr(800,600)+grid(800,600,32,'#141414')+g+plan+rise(floor+walls)+cap('detail curve → walls','dashed CAD 라인 → 벽·보·바닥 (3D)')+badge('GENERATE','g'));
  }

  function mColumn(){
    var g=isoGrid(-78,78,26,'#191d1f');
    var ax='';for(var i=-60;i<=60;i+=40){ax+=gl(i,-72,i,72,GR,2)+gl(-72,i,72,i,GR,2);}
    var xs=[-60,-20,20,60],ys=[-44,0,44],dots='',cl=[];
    for(var a=0;a<xs.length;a++)for(var b=0;b<ys.length;b++){dots+=gdot(xs[a],ys[b],3.5,GH);cl.push([xs[a],ys[b]]);}
    cl.sort(function(p,q){return (p[0]+p[1])-(q[0]+q[1]);});
    var cols='';cl.forEach(function(c){cols+=box(c[0]-6,c[1]-6,c[0]+6,c[1]+6,70);});
    var arrow='<path d="M602 250 a42 42 0 0 1 36 42" fill="none" stroke="'+G+'" stroke-width="2"/><path d="M630 288 l9 5 l4 -10" fill="none" stroke="'+G+'" stroke-width="2"/>';
    return svg('0 0 800 600',bgr(800,600)+grid(800,600,32,'#141414')+g+ax+dots+rise(cols)+arrow+cap('grid × → column','교차점·중심점 → 기둥 (3D) + 방향 자동 회전')+badge('GENERATE','g'));
  }

  function mBeam(){
    var g=isoGrid(-78,78,26,'#191d1f');
    var s1=box(-66,-9,-54,9,42), s2=box(54,-9,66,9,42);
    var beam=box(-60,-7,60,7,15,42);
    var txt='<g font-family="IBM Plex Mono" font-size="13" fill="#8b9093"><rect x="66" y="150" width="156" height="124" rx="6" fill="#131414" stroke="'+GR+'"/><text x="82" y="178">H300 x W150</text><text x="82" y="202">H400 x W200</text><text x="82" y="226">H500 x W250</text><text x="82" y="256" fill="#6c7072">beam_types.txt</text></g>';
    var dim='<text x="'+SX(0,-7)+'" y="'+(SY(0,-7,57)-6)+'" font-family="IBM Plex Mono" font-size="13" fill="'+G+'">H</text><text x="'+SX(0,9)+'" y="'+(parseFloat(SY(0,9,0))+18)+'" font-family="IBM Plex Mono" font-size="13" fill="'+G+'">W</text>';
    return svg('0 0 800 600',bgr(800,600)+grid(800,600,32,'#141414')+g+txt+rise(s1+s2+beam)+dim+cap('txt → beam types','텍스트 파일 → 보 타입 (3D) · W/H 설정')+badge('BUILD','g'));
  }

  function mRoom(){
    var g=isoGrid(-78,78,26,'#191d1f');
    var plan=gl(-70,-40,-6,-40,GR,2)+gl(-6,-40,-6,40,GR,2)+gl(-6,40,-70,40,GR,2)+gl(-70,40,-70,-40,GR,2)
            +gl(6,-40,70,-40,GR,2)+gl(70,-40,70,40,GR,2)+gl(70,40,6,40,GR,2)+gl(6,40,6,-40,GR,2);
    var f1=box(-70,-40,-6,40,4,0,G,0.20), f2=box(6,-40,70,40,4,0,G,0.20);
    var H=26;
    var w1=box(-70,-40,-64,40,H)+box(-64,-40,-6,-34,H)+box(-64,34,-6,40,H)+box(-12,-34,-6,34,H);
    var w2=box(6,-40,12,40,H)+box(12,-40,70,-34,H)+box(12,34,70,40,H)+box(64,-34,70,34,H);
    var tags='<g font-family="IBM Plex Mono" font-size="13" fill="#9aa0a3"><circle cx="'+SX(-38,0)+'" cy="'+SY(-38,0,40)+'" r="6" fill="'+G+'"/><text x="'+(parseFloat(SX(-38,0))+12)+'" y="'+(parseFloat(SY(-38,0,40))+4)+'">F_01</text><circle cx="'+SX(38,0)+'" cy="'+SY(38,0,40)+'" r="6" fill="'+G+'"/><text x="'+(parseFloat(SX(38,0))+12)+'" y="'+(parseFloat(SY(38,0,40))+4)+'">F_02</text></g>';
    return svg('0 0 800 600',bgr(800,600)+grid(800,600,32,'#141414')+g+plan+rise(f1+f2+w1+w2)+tags+cap('room → finish','룸 경계 → 바닥·벽·천장 마감 (3D) + 태그')+badge('GENERATE','g'));
  }

  function mOpening(){
    var g=isoGrid(-78,78,26,'#191d1f');
    var plan=gl(-72,0,72,0,GR,2)+gl(-2,-52,-2,52,GR,1.6,'8 7');
    var H=76;
    var wa=box(-72,-4,-24,4,H), wb=box(22,-4,72,4,H);
    var leaf=box(-24,-3,-22,3,52);
    var swing='<path d="M'+SX(-22,0)+' '+SY(-22,0,52)+' Q '+SX(22,-30)+' '+SY(22,-30,40)+' '+SX(22,0)+' '+SY(22,0,30)+'" fill="none" stroke="'+G+'" stroke-width="1.6" stroke-dasharray="6 6"/>';
    var ray='<line x1="'+SX(-1,0)+'" y1="'+SY(-1,0,H)+'" x2="'+SX(-1,0)+'" y2="'+SY(-1,0,0)+'" stroke="'+G+'" stroke-width="1.4" stroke-dasharray="6 6"/><text x="'+(parseFloat(SX(-1,0))+10)+'" y="'+SY(-1,0,40)+'" font-family="IBM Plex Mono" font-size="12" fill="'+G+'">raycast</text>';
    return svg('0 0 800 600',bgr(800,600)+grid(800,600,32,'#141414')+g+plan+rise(wa+wb+leaf)+swing+ray+cap('curve × wall → opening','문·창호 배치 (3D) + 바닥 높이 raycast')+badge('PLACE','g'));
  }

  function mMep(){
    var g=isoGrid(-78,78,26,'#191d1f');
    var route=[[-70,-30,8],[-30,-30,48],[-30,34,48],[34,34,80],[64,-6,54]];
    var proj='',drops='',pipe='',joints='';
    for(var i=0;i<route.length-1;i++){var a=route[i],b=route[i+1];proj+=gl(a[0],a[1],b[0],b[1],GR,1.4,'6 7');}
    route.forEach(function(p){drops+='<line x1="'+SX(p[0],p[1])+'" y1="'+SY(p[0],p[1],p[2])+'" x2="'+SX(p[0],p[1])+'" y2="'+SY(p[0],p[1],0)+'" stroke="'+GR+'" stroke-width="1.2" stroke-dasharray="5 6"/>';});
    for(var i=0;i<route.length-1;i++){var a=route[i],b=route[i+1];pipe+='<line x1="'+SX(a[0],a[1])+'" y1="'+SY(a[0],a[1],a[2])+'" x2="'+SX(b[0],b[1])+'" y2="'+SY(b[0],b[1],b[2])+'" stroke="'+G+'" stroke-width="12" stroke-linecap="round"/>';}
    route.forEach(function(p){joints+='<circle cx="'+SX(p[0],p[1])+'" cy="'+SY(p[0],p[1],p[2])+'" r="6" fill="'+shade(G,-28)+'" stroke="#0d0d0d" stroke-width="1.5"/>';});
    return svg('0 0 800 600',bgr(800,600)+grid(800,600,32,'#141414')+g+proj+drops+rise(pipe+joints)+cap('GH coords → duct / pipe','좌표 파일 → placeholder → 덕트·파이프 (3D)')+badge('ROUTE','g'));
  }

  const mods=[
    {name:'CAD / Curve Model',mod:'ModelFromCurve',body:'detail curve · edge · face 기반 보·벽·바닥 생성.',tags:['Detail curve','Wall/Beam/Floor'],draw:mCad},
    {name:'Column Automation',mod:'ColumnPlacer',body:'Grid 교차점 또는 CAD polyline 중심점에 기둥 생성 + 방향 자동 회전.',tags:['Grid','Auto-rotate'],draw:mColumn},
    {name:'Beam Type Builder',mod:'BeamTypeBuilder',body:'텍스트 파일 기반 보 타입 복제 및 폭/높이 파라미터 설정.',tags:['txt input','W/H params'],draw:mBeam},
    {name:'Room Finish',mod:'RoomFinish',body:'Room 경계 기반 바닥·벽·천장 마감 생성·삭제·재생성 + 태그 추적.',tags:['Room boundary','Tag tracking'],draw:mRoom},
    {name:'Opening Placement',mod:'OpeningPlacer',body:'detail curve와 벽 교차점에 문·창호 배치, 바닥 높이 raycast 보정.',tags:['Curve × wall','Raycast'],draw:mOpening},
    {name:'MEP Route Builder',mod:'MepRoute',body:'Rhino / Grasshopper 좌표 파일 기반 duct·pipe placeholder 생성 후 실제 요소 변환.',tags:['GH coords','Duct/Pipe'],draw:mMep}
  ];
  const stage=$('#ap_kStage'),listL=$('#ap_kListL'),listR=$('#ap_kListR');
  mods.forEach(function(m,i){
    const f=document.createElement('div');f.className='frame'+(i===0?' on':'');f.innerHTML=m.draw();stage.appendChild(f);
    const c=document.createElement('button');c.className='sw-card'+(i===0?' active':'');
    c.innerHTML=`<div class="sw-top"><span class="sw-name">${m.name}</span><span class="sw-mod">${m.mod}</span></div><div class="sw-body">${m.body}</div><div class="sw-tags">${m.tags.map(function(t){return `<span>${t}</span>`;}).join('')}</div>`;
    c.addEventListener('click',function(){pick(i);restart();});
    (i<3?listL:listR).appendChild(c);
  });
  const swCap=document.createElement('div');swCap.className='sw-cap';stage.appendChild(swCap);
  const allCards=function(){return root.querySelectorAll('.mod3 .sw-card');};
  let mc=0;
  function pick(i){mc=i;stage.querySelectorAll('.frame').forEach(function(f,k){f.classList.toggle('on',k===i);});allCards().forEach(function(c,k){c.classList.toggle('active',k===i);});swCap.innerHTML=`<span class="idx">0${i+1}/0${mods.length}</span>${mods[i].name} &middot; ${mods[i].mod}`;}
  function mnext(){pick((mc+1)%mods.length);}
  function restart(){clearInterval(bfTimer);bfTimer=setInterval(mnext,4200);}
  pick(0);restart();
  const swg=$('.mod3');
  swg.addEventListener('mouseenter',function(){clearInterval(bfTimer);});
  swg.addEventListener('mouseleave',restart);

  /* ===== MANUAL → ONE CLICK + EFFICIENCY =====
     ▼▼ 실제 수치로 교체하세요 (한 곳에서 관리) ▼▼ */
  const eff={
    scope:'방 30개 마감 기준',          // 비교 기준
    manualSteps:['Room 선택','마감 타입 지정','바닥 생성','벽 생성','천장 생성','태그 부착'],
    repeatN:30,                          // 위 과정 반복 횟수
    manualTime:'2시간 10분',
    autoTime:'3분',
    timeSaved:'97%',
    speed:'≈ 43×',
    clicks:'180+ → 1'
  };
  /* ▲▲ 여기까지 ▲▲ */

  $('#ap_manualSteps').innerHTML=eff.manualSteps.map(function(s,i){return `<div class="mstep"><i></i>${s}<span class="n">0${i+1}</span></div>`;}).join('');
  $('#ap_manualRepeat').textContent=`↻ 위 과정 ${eff.scope.includes('방')?'방':'요소'}마다 반복 ×${eff.repeatN}`;
  $('#ap_manualFoot').textContent=`${eff.scope} · 약 ${eff.manualTime}`;
  $('#ap_autoStat').innerHTML=['Select','Generate','Done'].map(function(s){return `<span>${s}</span>`;}).join('');
  $('#ap_autoFoot').textContent=`선택 → 한 번에 전체 생성 · 약 ${eff.autoTime}`;
  $('#ap_effEx').textContent=`예시 수치 · ${eff.scope}`;
  $('#ap_barMan').textContent=eff.manualTime;
  $('#ap_barAut').textContent=eff.autoTime;
  $('#ap_effStats').innerHTML=[
    ['Time saved',eff.timeSaved,`${eff.manualTime} → ${eff.autoTime}`],
    ['Speed',eff.speed,'manual 대비'],
    ['Clicks',eff.clicks,'반복 클릭 → 1회']
  ].map(function(s){return `<div class="effstat"><div class="ek">${s[0]}</div><div class="ev">${s[1]}</div><div class="es">${s[2]}</div></div>`;}).join('');

  fanLayout(root);
  revealObserve(root);
}

function fanLayout(root){
  const cards=Array.prototype.slice.call(root.querySelectorAll('#ap_fan .fcard')),n=cards.length;
  cards.forEach(function(c,i){const off=i-(n-1)/2;c.style.transform=`translateX(${off*210-114}px) rotate(${off*16}deg)`;c.style.zIndex=10+i;});
}
function revealObserve(root){
  const io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  root.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
}

function openOverlay(){
  document.getElementById('overlay').classList.add('open');
  document.body.classList.add('detail-open');
  const s=document.getElementById('overlayScroll'); if(s) s.scrollTop=0;
}
/* ---------------- GRASSHOPPER — 3 detail pages ---------------- */
const GH_DIR='./selected/gh/';
function ghFig(src,full,cap){
  var c = cap || decodeURIComponent(src.split('/').pop().replace(/\.[^.]+$/,''));
  var alt = c.replace(/"/g,'&quot;');
  return `<figure${full?' class="full"':''}><div class="gh-frame"><img src="${GH_DIR}${src}" alt="${alt}" loading="lazy"></div><figcaption class="gh-cap">${c}</figcaption></figure>`;
}
function ghLab(id,tag,hgt){return `<section class="gh-lab"><span class="gh-lab-tag">${tag}</span><canvas id="${id}" width="1280" height="${hgt}"></canvas><div class="gh-ctrl"><button class="gh-play" type="button">PAUSE</button><input type="range" min="0" max="1000" value="0"><span class="gh-time">00 %</span></div></section>`;}

function renderGhChaoyang(){
  const ghCap={'조감도5':'Aerial render — view 1','조감도7':'Aerial render — view 2','조감도10':'Aerial render — view 3'};
  const grid=['조감도5','조감도7','조감도10']
    .map(function(n){return ghFig('Chaoyang Park Plaza-'+n+'.jpg',false,ghCap[n]);}).join('');
  return `<div class="addinpage t-gh">
  <header class="gh-header"><div class="gh-wrap">
    <div class="gh-hero-cat">Computational Design &middot; Grasshopper Modeling</div>
    <h1 class="gh-hero-h">Chaoyang Park Plaza</h1>
    <p class="gh-hero-sum">MAD Architects 곡면 트윈타워 — Sweep2 &middot; Loft &middot; NetworkSrf 재구성</p>
  </div></header>
  <div class="gh-band"><div class="gh-band-frame"><img src="${GH_DIR}Chaoyang Park Plaza-조감도2.jpg" alt="Chaoyang Park Plaza render" loading="lazy"></div><div class="gh-cap">Aerial render — main view</div></div>
  <div class="gh-band"><div class="gh-band-frame"><img src="${GH_DIR}Chaoyang Park Plaza-모델링1-white.jpg" alt="" loading="lazy"></div><div class="gh-cap">Wireframe — 곡선 / 직선 구간 분할</div></div>
  <div class="gh-band"><div class="gh-band-frame"><img src="${GH_DIR}Chaoyang Park Plaza-모델링2-white.jpg" alt="" loading="lazy"></div><div class="gh-cap">Surface — Sweep2 &middot; Loft &middot; NetworkSrf</div></div>
  <div class="gh-band"><div class="gh-band-frame"><img src="${GH_DIR}Chaoyang Park Plaza-floor plan-white.jpg" alt="" loading="lazy"></div><div class="gh-cap">Floor plan</div></div>
  <div class="gh-grid cols3">${grid}</div>
</div>`;
}

function renderGhStudies(){
  return `<div class="addinpage t-gh">
  <header class="gh-header"><div class="gh-wrap">
    <div class="gh-hero-cat">Computational Design &middot; Grasshopper Studies</div>
    <h1 class="gh-hero-h">Parametric Design</h1>
    <p class="gh-hero-sum">Space Frame &amp; Form Studies — Parametric structure &amp; free-form studies</p>
  </div></header>
  ${ghLab('ap_ghSF','Interactive · Space frame generation',540)}
  <div class="gh-wrap"><div class="gh-note" style="padding:26px 0 18px"><b>Space Frame</b> — 곡면 위 점 격자 &rarr; 삼각분할 &rarr; 스페이스프레임 생성.</div></div>
  <div class="gh-band"><div class="gh-band-frame"><img src="${GH_DIR}그래스호퍼-1.jpg" alt="" loading="lazy"></div><div class="gh-cap">Grasshopper canvas</div></div>
  <div class="gh-grid">${ghFig('Walt Disney Museum-white.jpg',false,'Walt Disney Hall — surface study')}${ghFig('Rolex Center-white.jpg',false,'Rolex Center — surface study')}${ghFig('twist 뮤지엄-white.jpg',true,'Twist Museum — surface study')}</div>
</div>`;
}

function renderGhTerrain(){
  return `<div class="addinpage t-gh">
  <header class="gh-header"><div class="gh-wrap">
    <div class="gh-hero-cat">Computational Design &middot; Grasshopper Studies</div>
    <h1 class="gh-hero-h">Terrain &amp; Solar</h1>
    <p class="gh-hero-sum">Terrain from point data &middot; Solar exposure analysis</p>
  </div></header>
  ${ghLab('ap_ghTR','Interactive · Terrain + Solar analysis',600)}
  <div class="gh-wrap"><div class="gh-note" style="padding:26px 0 64px"><b>Terrain &amp; Solar</b> — 포인트 데이터 &rarr; 지형 메쉬 생성 &rarr; 태양 경로 기반 일조 히트맵.</div></div>
</div>`;
}

/* --- animation core (RAF + scrub, leak-safe) --- */
let ghRaf=null;
function ghCleanup(){if(ghRaf!==null){cancelAnimationFrame(ghRaf);ghRaf=null;}}
window.ghCleanup=ghCleanup;

function ss(t,a,b){const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x);}
function hexLerp(a,b,t){
  const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);
  const r=Math.round(((pa>>16)&255)+(((pb>>16)&255)-((pa>>16)&255))*t);
  const g=Math.round(((pa>>8)&255)+(((pb>>8)&255)-((pa>>8)&255))*t);
  const bl=Math.round((pa&255)+((pb&255)-(pa&255))*t);
  return `rgb(${r},${g},${bl})`;
}
function heatColor(v){return v<.5?hexLerp('#1A5CB0','#d8c23a',v*2):hexLerp('#d8c23a','#E8202A',(v-.5)*2);}

function ghMakeLab(root,id,duration,draw){
  const cv=root.querySelector('#'+id);if(!cv)return;
  const wrap=cv.closest('.gh-lab');
  const btn=wrap.querySelector('.gh-play'),rng=wrap.querySelector('input[type=range]'),tm=wrap.querySelector('.gh-time');
  const ctx=cv.getContext('2d');
  let t=0,playing=true,last=null;
  function frame(ts){
    if(last===null)last=ts;
    if(playing){t+=(ts-last)/duration;if(t>1)t-=1;rng.value=String(Math.round(t*1000));}
    last=ts;
    draw(ctx,cv.width,cv.height,t);
    tm.textContent=String(Math.round(t*100)).padStart(2,'0')+' %';
    ghRaf=requestAnimationFrame(frame);
  }
  btn.addEventListener('click',function(){playing=!playing;btn.textContent=playing?'PAUSE':'PLAY';});
  rng.addEventListener('input',function(){t=rng.value/1000;playing=false;btn.textContent='PLAY';});
  ghRaf=requestAnimationFrame(frame);
}

/* --- space frame: curved surface -> point grid -> triangulated truss --- */
function initSpaceFrame(){
  const root=document.querySelector('.addinpage.t-gh');if(!root)return;
  const nx=26,ny=7;
  let pts=null,edges=null,porder=null;
  function build(w,h){
    pts=[];
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const u=i/(nx-1),v=j/(ny-1);
      const crest=Math.sin(u*Math.PI*1.45+.35)*h*.17+Math.sin(u*6.2)*h*.025;
      pts.push([w*.05+u*w*.88+v*h*.09, h*.8-crest-v*h*.4-Math.sin(u*Math.PI)*v*h*.05]);
    }
    edges=[];
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const a=j*nx+i;
      if(i<nx-1)edges.push([a,a+1,i*2+j]);
      if(j<ny-1)edges.push([a,a+nx,i*2+j]);
      if(i<nx-1&&j<ny-1)edges.push([a,a+nx+1,i*2+j]);
    }
    edges.sort(function(e1,e2){return e1[2]-e2[2];});
    porder=pts.map(function(_,k){return k;}).sort(function(a,b){return (a%nx)*2+Math.floor(a/nx)-((b%nx)*2+Math.floor(b/nx));});
  }
  function draw(ctx,w,h,t){
    if(!pts)build(w,h);
    ctx.fillStyle='#0c0b12';ctx.fillRect(0,0,w,h);
    const p1=ss(t,0,.2),p2=ss(t,.12,.45),p3=ss(t,.3,.88),p4=ss(t,.86,.97);
    if(p1>0){
      const lim=Math.max(2,Math.round(p1*nx));
      ctx.beginPath();
      for(let i=0;i<lim;i++){const p=pts[i];if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);}
      ctx.lineTo(pts[lim-1][0],h*.94);ctx.lineTo(pts[0][0],h*.94);ctx.closePath();
      ctx.fillStyle='rgba(232,32,42,.13)';ctx.fill();
      ctx.beginPath();
      for(let i=0;i<lim;i++){const p=pts[i];if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);}
      ctx.strokeStyle='#E8202A';ctx.lineWidth=2;ctx.stroke();
    }
    const elim=Math.floor(p3*edges.length);
    ctx.strokeStyle='rgba(155,140,201,.5)';ctx.lineWidth=1;
    ctx.beginPath();
    for(let k=0;k<elim;k++){const e=edges[k];ctx.moveTo(pts[e[0]][0],pts[e[0]][1]);ctx.lineTo(pts[e[1]][0],pts[e[1]][1]);}
    ctx.stroke();
    const plim=Math.floor(p2*porder.length);
    const r=2+1.4*p4*(1+Math.sin(t*60))*.5;
    ctx.fillStyle='#cfc6ec';
    for(let k=0;k<plim;k++){const p=pts[porder[k]];ctx.beginPath();ctx.arc(p[0],p[1],k>plim-14?3.2:r,0,6.283);ctx.fill();}
  }
  ghMakeLab(root,'ap_ghSF',9000,draw);
}

/* --- terrain: point data -> mesh rise -> solar heatmap --- */
function initTerrainSolar(){
  const root=document.querySelector('.addinpage.t-gh');if(!root)return;
  const gx=30,gy=18;
  function hgt(i,j){return Math.max(0,(Math.sin(i*.52)+Math.cos(j*.61)+Math.sin((i+j)*.31)*1.2+Math.sin(i*.18-j*.43)*1.5)/4.4+.5);}
  function draw(ctx,w,h,t){
    ctx.fillStyle='#0c0b12';ctx.fillRect(0,0,w,h);
    const rise=ss(t,.05,.38),sol=ss(t,.42,.52),dots=1-ss(t,.3,.45);
    const cx=w*.96/(gx+gy),cyy=cx*.5;
    const ox=w*.5-(gx-gy)*cx*.5,oy=h*.62-(gx+gy)*cyy*.5,amp=h*.3;
    const ts=Math.max(0,Math.min(1,(t-.45)/.53));
    const sunA=Math.PI*(1-ts);
    const sx=w*.5+Math.cos(sunA)*w*.4,sy=h*.5-Math.sin(sunA)*h*.42;
    const el=Math.sin(sunA);
    function P(i,j){return [ox+(i-j)*cx,oy+(i+j)*cyy-hgt(i,j)*rise*amp];}
    if(sol>0){
      ctx.strokeStyle=`rgba(216,194,58,${.3*sol})`;ctx.setLineDash([4,6]);ctx.lineWidth=1;
      ctx.beginPath();
      for(let a=0;a<=40;a++){const an=Math.PI*a/40,px=w*.5+Math.cos(an)*w*.4,py=h*.5-Math.sin(an)*h*.42;if(a)ctx.lineTo(px,py);else ctx.moveTo(px,py);}
      ctx.stroke();ctx.setLineDash([]);
      ctx.beginPath();ctx.arc(sx,sy,9+3*el,0,6.283);
      ctx.fillStyle=`rgba(255,214,90,${.95*sol})`;ctx.fill();
    }
    const ldx=Math.cos(sunA),ldz=Math.max(.15,el);
    for(let s=0;s<=gx+gy-4;s++){
      for(let i=Math.max(0,s-gy+2);i<Math.min(gx-1,s+1);i++){
        const j=s-i;if(j<0||j>=gy-1)continue;
        const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);
        ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();
        if(sol>0){
          const dzx=hgt(i+1,j)-hgt(i,j),dzy=hgt(i,j+1)-hgt(i,j);
          let inten=.5+(-dzx*ldx*2.2)+(dzy*.6);
          inten=Math.max(0,Math.min(1,inten*ldz+hgt(i,j)*.22));
          ctx.fillStyle=heatColor(inten);
          ctx.globalAlpha=.28+.62*sol;
          ctx.fill();ctx.globalAlpha=1;
          ctx.strokeStyle='rgba(10,10,10,.5)';ctx.lineWidth=.6;ctx.stroke();
        }else{
          ctx.fillStyle=`rgba(24,23,34,${.85*rise})`;ctx.fill();
          ctx.strokeStyle=`rgba(155,140,201,${.1+.3*rise})`;ctx.lineWidth=.7;ctx.stroke();
        }
      }
    }
    if(dots>0){
      ctx.fillStyle=`rgba(207,198,236,${dots})`;
      for(let j=0;j<gy;j+=2)for(let i=0;i<gx;i+=2){const p=P(i,j);ctx.beginPath();ctx.arc(p[0],p[1],1.8,0,6.283);ctx.fill();}
    }
  }
  ghMakeLab(root,'ap_ghTR',12000,draw);
}

window.openGrasshopperDetail=function(){clearInterval(bfTimer);ghCleanup();document.getElementById('overlay-content').innerHTML=renderGhChaoyang();openOverlay();};
window.openGhStudiesDetail=function(){clearInterval(bfTimer);ghCleanup();document.getElementById('overlay-content').innerHTML=renderGhStudies();openOverlay();initSpaceFrame();};
window.openGhTerrainDetail=function(){clearInterval(bfTimer);ghCleanup();document.getElementById('overlay-content').innerHTML=renderGhTerrain();openOverlay();initTerrainSolar();};

window.openBFDetail=function(){clearInterval(bfTimer);ghCleanup();document.getElementById('overlay-content').innerHTML=renderBFDetail();openOverlay();initBFDetail();};
window.openKickaDetail=function(){clearInterval(bfTimer);ghCleanup();document.getElementById('overlay-content').innerHTML=renderKickaDetail();openOverlay();initKickaDetail();};
})();
