/* 學青點名的插畫：剪紙、限定色。每組一個角色，看 id 對應，新的小組會輪流使用 */
const INK='#1D2B4F',CREAM='#FFF6E3',RED='#D9481C',PINK='#F5A9C3',YEL='#F8C62E',GRN='#2E6E48',BLU='#2459A9',SKY='#A9D0EA';
const face=(x,y,s=1,c=INK,k=PINK)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-7" r="2.3" fill="${c}"/><circle cx="7" cy="-.6" r="2.3" fill="${c}"/><path d="M-5 6Q0 11.500 5.500 5.500" fill="none" stroke="${c}" stroke-width="2.400" stroke-linecap="round"/><ellipse cx="-13" cy="5.500" rx="3.600" ry="2.400" fill="${k}"/><ellipse cx="13.500" cy="5" rx="3.600" ry="2.400" fill="${k}"/></g>`;
const ART={
  G1:[BLU,CREAM,`<path d="M49 3l7 17 14-12-1 18 18-3-10 15 19 6-17 9 12 14-19-1 3 19-15-11-7 18-9-17-15 12 1-19-19 3 11-15L3 49l18-8L10 26l19 2-3-19 15 11z" fill="${YEL}"/><path d="M50 25c16-1 26 10 25 25S64 76 49 75 24 63 25 49s10-23 25-24z" fill="#FFDD66"/>${face(50,48,1.15,INK,'#F08A5D')}`],
  G2:[PINK,INK,`<path d="M31 55C34 34 45 19 62 9M70 57C70 36 68 22 62 9" fill="none" stroke="${GRN}" stroke-width="5" stroke-linecap="round"/><path d="M61 11C72 0 88 3 95 13 84 23 69 22 61 11z" fill="${GRN}"/><path d="M28 47c14-3 25 7 25 21S42 93 28 93 4 83 4 69s10-19 24-22z" fill="${RED}"/><path d="M72 51c13-2 24 7 24 20S86 95 73 95 50 86 50 73s9-20 22-22z" fill="#E8623A"/>${face(28,68,.95,CREAM)}${face(73,72,.9,CREAM)}`],
  G3:[YEL,INK,`<path d="M35 76v18M47 78v18M61 78v18M72 75v18" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M26 80C14 82 8 72 13 64 3 58 5 45 15 43 13 31 24 24 33 29 38 17 54 16 60 26 70 19 83 26 82 37 94 39 98 52 89 59 95 69 87 80 76 78 69 88 56 87 51 81 44 89 31 88 26 80z" fill="${CREAM}"/><path d="M27 43C17 38 10 42 9 49 17 54 25 52 30 49zM71 43c10-5 17-1 18 6-8 5-16 3-21 0z" fill="${INK}"/><path d="M50 34c15 0 23 9 22 21S63 75 50 75 28 67 28 55s7-21 22-21z" fill="${INK}"/><path d="M36 37c-3-9 5-13 10-9 4-7 14-5 14 2 7 0 8 8 2 10-8 3-20 3-26-3z" fill="${CREAM}"/>${face(50,56,1.1,CREAM)}<path d="M62 27c4-8 12-6 11 0 6 1 5 9-1 9-6 1-11-3-10-9z" fill="${RED}"/>`],
  G4:[GRN,CREAM,`<path d="M39 78l-4 17M60 78l5 17" stroke="${CREAM}" stroke-width="7" stroke-linecap="round"/><path d="M38 83l-2 7M61 83l2 7" stroke="${RED}" stroke-width="7"/><path d="M50 4l13 25 30 3-20 22 7 29-30-12-28 14 5-31L5 34l31-6z" fill="${YEL}"/>${face(50,46,1.1,INK,'#F08A5D')}`],
  G5:[SKY,INK,`<path d="M12 74C12 32 30 14 50 14s38 18 38 60" fill="none" stroke="${RED}" stroke-width="12"/><path d="M24 74c0-32 11-48 26-48s26 16 26 48" fill="none" stroke="${YEL}" stroke-width="12"/><path d="M36 74c0-23 5-36 14-36s14 13 14 36" fill="none" stroke="${BLU}" stroke-width="12"/><path d="M14 92C4 92 1 82 8 77c1-9 13-11 17-4 5-6 14-4 15 3 7-6 17-4 19 2 5-8 17-7 20 0 8-4 17 1 15 8 0 5-5 6-10 6z" fill="${CREAM}"/>${face(50,81,.95)}`],
  G6:[RED,CREAM,`<path d="M50 50C40 30 31 25 23 25 11 25 4 36 4 50s8 25 19 25c9 0 17-6 27-25 9-19 17-25 27-25 12 0 19 11 19 25S88 75 77 75c-10 0-18-6-27-25z" fill="none" stroke="${PINK}" stroke-width="17" stroke-linejoin="round"/>${face(23,72,.72,INK,RED)}${face(77,28,.72,INK,RED)}<path d="M36 31l5 6M59 63l5 6" stroke="${CREAM}" stroke-width="3.500" stroke-linecap="round"/>`]
};
const artOf=g=>{if(ART[g.id])return ART[g.id];const k=Object.keys(ART),i=[...String(g.id)].reduce((a,c)=>a+c.charCodeAt(0),0);return ART[k[i%k.length]];};
const mascot=g=>`<svg class="ms" viewBox="-4 -4 108 108" aria-hidden="true">${artOf(g)[2]}</svg>`;
const tone=g=>`--c:${artOf(g)[0]};--t:${artOf(g)[1]}`;
const put=(id,x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r} ${s/2} ${s/2}) scale(${s/100})">${ART[id][2]}</g>`;
/* 組長頁上方的插圖：六個角色住在同一個家 */
/* 年度主題：要換主題或經文，改這裡就好 */
const THEME={year:'2027',title:'一家人的關係',ref:'約翰一書 4:18',verse:'愛裡沒有懼怕；愛既完全，就把懼怕除去。因為懼怕裡含著刑罰，懼怕的人在愛裡未得完全。'};
const themeBar=()=>`<section class="theme"><div><small>${THEME.year} 年度主題</small><b>${THEME.title}</b></div><p>${THEME.verse}<cite>${THEME.ref}</cite></p></section>`;
const heart=(x,y,s,c,r=0)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 9C-12 1-11-9-5-9-2-9 0-6 0-4 1-7 3-9 6-9 12-8 11 2 0 9z" fill="${c}"/>`;
const hero=()=>`<div class="hero"><svg viewBox="0 0 480 246" aria-hidden="true">
<g class="rough"><path d="M412 84c4-8 17-7 20 1 8-4 17 3 14 9-2 5-8 5-13 5h-25c-9 0-8-12 4-15z" fill="${CREAM}"/>
<path d="M-10 186c40-22 90-24 130-14 90-20 260-20 380 6v80H-10z" fill="#A9CB7C"/>
<path d="M346 34l27-3 2 60-27-6z" fill="${INK}"/>
<path d="M46 126l389-4-5 108-381 2z" fill="${SKY}"/>
<path d="M22 134L286 46l172 82-8 13-162-9-258 14z" fill="${RED}"/>
<path d="M283 72c14-1 21 8 21 19s-9 19-21 19-20-8-20-19 7-18 20-19z" fill="${CREAM}"/>${heart(284,92,1.05,PINK,-6)}
${heart(372,20,.95,PINK,10)}${heart(403,33,.7,CREAM,-12)}${heart(426,16,.8,PINK,14)}
<path d="M-10 226c90-14 200-10 270-5 80-8 160-5 230 5v90H-10z" fill="${GRN}"/></g>
<g class="rough">${put('G1',50,158,66,-6)}${put('G2',116,158,62,4)}${put('G3',178,158,67,-3)}${put('G4',243,157,66,6)}${put('G5',306,161,63,-3)}${put('G6',370,169,54,5)}</g></svg><h1>學青點名</h1>
<div class="yt"><small>${THEME.year} 年度主題</small><b>${THEME.title}</b><p>${THEME.verse.replace(/[^，；。]+[，；。]/g,'<span>$&</span>')}</p><cite>${THEME.ref}</cite></div></div>`;
const parade=()=>`<svg class="parade" viewBox="0 0 470 84" aria-hidden="true"><g class="rough">${['G1','G2','G3','G4','G5','G6'].map((k,i)=>put(k,4+i*78+(i===5?6:0),i===5?14:i%2?8:2,i===5?58:72,i%2?5:-5)).join('')}</g></svg>`;
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.200"/></filter></svg>');
