/* 負責人管理頁：沿用 index.html 的資料、草稿與送出流程，只換成左側選單的管理版面 */
Object.assign(V,{s:'home',tab:'over',q:'',hg:'',mg:''});
const PATHS={
  cross:'<path d="M12 3v10M8.5 6.5h7M3 20l5-6 4 3.5L16 13l5 7z"/>',
  call:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/>',
  mem:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.500 2.400 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>',
  hist:'<path d="M4 4v5h5M4.500 9A8 8 0 1 1 4 13M12 8v5l3 2"/>',
  over:'<rect x="4" y="4" width="6.500" height="8" rx="1"/><rect x="13.500" y="4" width="6.500" height="5" rx="1"/><rect x="4" y="15" width="6.500" height="5" rx="1"/><rect x="13.500" y="12" width="6.500" height="8" rx="1"/>',
  yes:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',no:'<path d="M7 12h10"/>',plus:'<path d="M12 5v14M5 12h14"/>'
};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[k]}</svg>`;
const NAV=[['over','當週總表','當週總表','六組的回報狀況和每個人的出席，都在這一頁。'],['call','小組點名','小組點名','選擇小組與聚會日期，確認出席後送出。'],['mem','成員管理','成員管理','新增、移除組員，或調整小組與身分。'],['hist','歷史紀錄','歷史紀錄','查看每次點名，需要時可以打開修改。']];
const clock=t=>new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(t));
const full=d=>d.replace(/-/g,'/')+'（'+dow(d)+'）';
const badge=s=>!s?'<span class="status no">未送出</span>':s.paused?'<span class="status off">暫停</span>':'<span class="status">已送出</span>';
const roleTag=r=>`<span class="role r${ROLES.indexOf(r)}">${esc(r)}</span>`;
const bars=(list,max,tall)=>`<div class="bars ${tall?'tall':''}">${list.map(([t,n,x])=>`<div class="bar"><span>${esc(t)}</span><span class="track"><i style="width:${max?Math.round(n/max*100):0}%"></i></span><b class="num">${x===undefined?n:x}</b></div>`).join('')}</div>`;

render=function(){
  if(!D){
    app.innerHTML=`<div class="center"><p>${esc(loadErr||'正在讀取試算表…')}</p>${loadErr?'<p style="margin-top:16px"><button class="main" data-a="reload">再試一次</button></p>':''}</div>`;return;
  }
  const el=document.activeElement,mark=el&&app.contains(el)?(el.id?'#'+el.id:el.dataset.a?`[data-a="${el.dataset.a}"]`+['id','i','v','g','d'].filter(k=>el.dataset[k]!==undefined).map(k=>`[data-${k}="${CSS.escape(el.dataset[k])}"]`).join(''):''):'';
  const pos=el&&el.type==='text'?el.selectionStart:null;
  V.s=V.tab==='call'?'call':'home';
  if(!V.date)V.date=lastSat();
  if(!groupOf(V.group)){const g=groupOf(ls.get('group'))||D.groups[0];V.group=g.id;draft=null;}
  if(!draft)openDraft();
  const n=NAV.find(x=>x[0]===V.tab);
  app.innerHTML=`<div class="app"><aside class="sidebar">
  <div class="brand"><span class="brand-icon">${mascot({id:'G1'})}</span><div><strong>學青</strong><small>小組管理系統</small></div></div>
  <div class="space"><i>學</i><div><b>學青區</b><small>${D.groups.length} 個小組，${D.members.filter(m=>m.active).length} 人</small></div></div>
  <nav aria-label="主選單">${NAV.map(x=>`<button data-a="nav" data-v="${x[0]}" ${x[0]===V.tab?'aria-current="page"':''}>${ic(x[0])}${x[1]}</button>`).join('')}</nav>
  <button class="side-btn link" data-a="openLink">開啟組長點名</button><button class="side-btn link" data-a="copyLink">複製組長連結</button>
  <div class="side-foot"><small>${D.test?'測試版，資料寫到副本':'已連動正式試算表'}${seen?'<br>更新於 '+clock(seen):''}</small><button class="side-btn" data-a="reload">重新整理</button></div></aside>
  <div class="shell"><div class="topbar"><span class="crumb">學青區 / ${n[1]}</span><span class="mbrand">學青</span><div class="top-end">${loadErr?'<span class="pill off">連線失敗</span>':!seen?'<span class="pill">更新中…</span>':D.test?'<span class="pill test">測試版</span>':'<span class="pill">已自動連動</span>'}</div></div>
  <div class="page">${loadErr?`<div class="note"><span>${esc(loadErr)} 目前顯示的是上次的資料。</span><button data-a="reload">再試一次</button></div>`:''}
  <div class="page-head"><div><h1>${n[2]}</h1><p>${n[3]}</p></div>${V.tab==='mem'?`<button class="main" data-a="add">${ic('plus')} 新增成員</button>`:V.tab==='call'?`<span class="date-tag">${full(V.date)}</span>`:V.tab==='over'?parade():''}</div>
  ${{call:aCall,mem:aMem,hist:aHist,over:aOver,year:aYear}[V.tab]()}</div></div></div>`;
  filterRows();
  if(mark){const e=$(mark,app);if(e){e.focus({preventScroll:true});if(pos!==null&&e.type==='text')try{e.setSelectionRange(pos,pos)}catch(x){}}}
};
const gsel=(sel,all)=>(all?`<option value="">${all}</option>`:'')+gopts(sel);

const strip=(list,cur,act,info)=>`<div class="chips" role="group" aria-label="選擇日期">${list.map(d=>{const [t,p]=info(d);return `<button class="chip ${p===1?'done':''}" data-a="${act}" data-d="${d}" aria-pressed="${d===cur}">${md(d)}${dow(d)==='六'?'':'（'+dow(d)+'）'}<small>${t}</small><span class="track"><i style="width:${Math.round(p*100)}%"></i></span></button>`}).join('')}<button class="chip" data-a="other">其他<small>日期</small><span class="track" style="visibility:hidden"></span></button></div>`;
function aCall(){
  const s=sess(V.date,V.group),ms=callMembers(),t=tally(),p=draft.paused,x=noteOf(V.date);
  const st=draft.dirty?'<span class="status draft">修改未送出</span>':s?badge(s):'<span class="status no">尚未回報</span>';
  const btn=c=>`<button class="main ${c}" data-a="submit" ${busy||clash?'disabled':''}>${s?'更新點名':'確認並送出'}</button>`;
  return (clash?'<div class="note"><span>這筆點名在你填寫之後被更新過，要用哪一份？</span><div class="btns"><button data-a="useNew">看最新的</button><button data-a="useMine">用我填的</button></div></div>':'')
  +strip(dates(V.group,12),V.date,'date',d=>{const q=sess(d,V.group);return [q?(q.paused?'暫停':q.n[4]+' 人'):'未送出',q?1:0]})+`<div class="form-grid"><div>
  <section class="card"><div class="card-head"><h2>聚會資訊</h2>${st}</div><div class="fields">
  <div><label for="cg">小組</label><select id="cg">${gsel(V.group)}</select></div>
  <div><label for="cd">聚會日期</label><input type="date" id="cd" value="${V.date}" min="2020-01-01" max="${shift(today(),7)}"></div>
  ${p?`<div class="full"><label for="reason">暫停原因（可不填）</label><input type="text" id="reason" maxlength="80" value="${esc(draft.reason)}" autocomplete="off"></div>`:`<div class="full"><label for="topic">聚會主題${x?'（'+esc(x)+'）':''}</label><input type="text" id="topic" maxlength="80" value="${esc(draft.topic)}" placeholder="例如：禱告與彼此分享" autocomplete="off"></div>`}</div>
  <label class="check"><input type="checkbox" id="paused" ${p?'checked':''}>本次小組暫停</label></section>
  ${p?'':`<section class="card"><div class="card-head"><h2>成員出席 <span class="muted">${ms.length} 位</span></h2><button class="main" data-a="add">${ic('plus')} 新增成員</button></div>
  <div class="search"><input type="text" id="q" value="${esc(V.q)}" placeholder="搜尋成員或身分" aria-label="搜尋成員或身分" autocomplete="off"><div class="btns"><button data-a="all">聚會全選</button><button data-a="none">聚會全取消</button></div></div>
  <table><thead><tr><th>成員姓名</th><th>身分</th><th class="c">小組聚會</th><th class="c">晚崇拜</th></tr></thead><tbody>${ms.map(m=>{const k=draft.marks[m.id]||[0,0],b=(i,l)=>`<td class="c"><button class="pres" data-a="mark" data-id="${esc(m.id)}" data-i="${i}" aria-pressed="${!!k[i]}" aria-label="${esc(m.name)} ${l}">${ic(k[i]?'yes':'no')} ${k[i]?'出席':'未到'}</button></td>`;
    return `<tr data-f="${esc(m.name+' '+m.role)}"><td><span class="who"><span class="ava">${esc(m.name[0])}</span>${esc(m.name)}</span></td><td>${m.gone?'<span class="muted">已移除</span>':`<select data-c="role" data-id="${esc(m.id)}" aria-label="${esc(m.name)} 的身分">${ropts(m.role)}</select>`}</td>${b(0,'小組聚會')}${b(1,'晚崇拜')}</tr>`}).join('')}</tbody></table>${ms.length?'<p class="empty" id="nohit" hidden>找不到符合的成員</p>':'<p class="empty">這組還沒有成員，先按「新增成員」。</p>'}</section>`}
  </div><aside class="rightcol"><section class="card"><h2>本次出席統計</h2><div class="totals"><div><b class="num">${t.c}</b><span>聚會出席</span></div><div><b class="num">${t.w}</b><span>晚崇拜</span></div></div>${bars(ROLES.map((r,i)=>[r,t.n[i]]),Math.max(t.c,1))}
  ${btn('submit')}<p class="cap">${s?'上次送出 '+clock(s.at):'尚未回報'}</p>${draft.dirty?'<p class="cap"><button data-a="useNew">放棄修改</button></p>':''}</section></aside></div>
  <div class="msub"><span>${p?'<b>本次暫停</b>':`<b class="num">聚會 ${t.c}</b>　晚崇拜 ${t.w}`}</span>${btn('')}</div>`;
}
function filterRows(){
  const q=(V.q||'').trim().toLowerCase(),rs=[...app.querySelectorAll('tr[data-f]')];if(!rs.length)return;
  let n=0;rs.forEach(r=>{r.hidden=!!q&&!r.dataset.f.toLowerCase().includes(q);if(!r.hidden)n++});const e=$('#nohit');if(e)e.hidden=n>0;
}
function aMem(){
  const on=D.members.filter(m=>m.active&&(!V.mg||m.group===V.mg)),off=D.members.filter(m=>!m.active&&(!V.mg||m.group===V.mg)),gn=m=>esc((groupOf(m.group)||{name:'—'}).name);
  const o=m=>D.groups.findIndex(g=>g.id===m.group)*10+ROLES.indexOf(m.role);on.sort((a,b)=>o(a)-o(b));
  return `<div class="filters"><div><label for="mgf">小組</label><select id="mgf">${gsel(V.mg,'全部小組')}</select></div><div class="grow"><label for="q">搜尋</label><input type="text" id="q" value="${esc(V.q)}" placeholder="姓名、小組或身分" autocomplete="off"></div></div>
  <section class="card"><div class="card-head"><h2>成員名單 <span class="muted">${on.length} 位</span></h2></div><table><thead><tr><th>姓名</th><th>小組</th><th>身分</th><th></th></tr></thead><tbody>${on.map(m=>`<tr data-f="${esc(m.name+' '+m.role)} ${gn(m)}"><td><span class="who"><span class="ava">${esc(m.name[0])}</span>${esc(m.name)}</span></td><td>${gn(m)}</td><td>${roleTag(m.role)}</td><td style="text-align:right"><button data-a="manage" data-id="${esc(m.id)}" aria-label="編輯 ${esc(m.name)}">編輯</button></td></tr>`).join('')}</tbody></table><p class="empty" id="nohit" hidden>找不到符合的成員</p></section>
  ${off.length?`<section class="card"><div class="card-head"><h2>已移除 <span class="muted">${off.length} 位，過去紀錄仍保留</span></h2></div><table><tbody>${off.map(m=>`<tr><td>${esc(m.name)}</td><td>${gn(m)}</td><td style="text-align:right"><button data-a="restore" data-id="${esc(m.id)}">加回名單</button></td></tr>`).join('')}</tbody></table></section>`:''}`;
}
function aHist(){
  const all=D.sessions.filter(s=>groupOf(s.group)&&(!V.hg||s.group===V.hg)).sort((a,b)=>b.date.localeCompare(a.date)||a.group.localeCompare(b.group)),ls2=all.slice(0,V.hn||24);
  return `<div class="filters"><div><label for="hgf">小組</label><select id="hgf">${gsel(V.hg,'全部小組')}</select></div><p class="muted" style="padding-bottom:11px">共 ${all.length} 筆</p></div>
  ${ls2.length?`<div class="hist">${ls2.map(s=>`<article><div><span class="muted">${full(s.date)}　${esc(groupOf(s.group).name)}</span><b>${esc(s.paused?'暫停'+(s.reason?'：'+s.reason:''):s.topic||'（未填主題）')}</b><span class="muted">${s.paused?'本次沒有聚會':`聚會 ${s.n[4]} 人，晚崇拜 ${s.n[5]} 人`}</span></div><button data-a="open" data-g="${esc(s.group)}" data-d="${s.date}">查看</button></article>`).join('')}</div>${all.length>ls2.length?'<p style="text-align:center;margin-top:16px"><button data-a="more">顯示更多</button></p>':''}`:'<p class="empty">還沒有點名紀錄</p>'}`;
}
const weekList=(g,s)=>{const l=active(g.id),h=new Set(l.map(m=>m.id));if(s)Object.keys(s.d).forEach(i=>{if(!h.has(i)){const m=D.members.find(x=>x.id===i);if(m)l.push(m)}});return l.map((m,i)=>[m,i]).sort((a,b)=>ROLES.indexOf(a[0].role)-ROLES.indexOf(b[0].role)||a[1]-b[1]).map(x=>({m:x[0],k:s&&s.d[x[0].id]||[0,0]}));};
function roster(d,rows){
  const dot=(v,t)=>`<span class="dot ${v?'y':''}" aria-label="${t}${v?'有到':'未到'}">${v?ic('yes'):'–'}</span>`,f=V.of||'';
  return `<section class="card"><div class="card-head"><h2>每個人的出席</h2><div class="btns">${[['','全部'],['in','有來的'],['out','沒來的']].map(([v,t])=>`<button data-a="of" data-v="${v}" aria-pressed="${f===v}">${t}</button>`).join('')}<button data-a="copyWeek">複製名單</button></div></div><div class="roster">${rows.map(({g,s})=>{
    const l=weekList(g,s).filter(x=>!s||s.paused||!f||(f==='in'?x.k[0]||x.k[1]:!x.k[0]&&!x.k[1]));
    return `<div class="rg"><div class="rh" style="${tone(g)}">${mascot(g)}<b>${esc(g.name)}</b>${s&&!s.paused?`<span class="num">聚會 ${s.n[4]}　晚崇拜 ${s.n[5]}</span>`:badge(s)}</div>${s&&!s.paused?(l.length?`<table><thead><tr><th>姓名</th><th class="c">聚會</th><th class="c">晚崇拜</th></tr></thead><tbody>${l.map(({m,k})=>`<tr><td>${esc(m.name)} <span class="muted">${esc(m.role)}</span></td><td class="c">${dot(k[0],'聚會')}</td><td class="c">${dot(k[1],'晚崇拜')}</td></tr>`).join('')}</tbody></table>`:'<p class="muted" style="padding:12px 0">沒有符合的人</p>'):`<p class="muted" style="padding:12px 0">${s?'本週暫停'+(s.reason?'：'+esc(s.reason):''):'還沒點名，共 '+l.length+' 位成員'}</p>`}</div>`}).join('')}</div></section>`;
}
function aOver(){
  const d=V.date,{n}=weekSum(d),reg=regular(d),rows=D.groups.map(g=>({g,s:sess(d,g.id)})).filter(r=>reg||r.s),un=rows.filter(r=>!r.s),wk=[];
  for(let i=0;i<8;i++){const x=shift(lastSat(),-7*i),t=weekSum(x);wk.push([md(x),t.n[4],t.ss.length?t.n[4]:'–']);}
  return themeBar()+strip(dates(null,12),d,'odate',x=>{const c=D.groups.filter(g=>sess(x,g.id)).length;return [c+'/'+D.groups.length,c/D.groups.length]})+`<div class="card-head"><h2>${full(d)}</h2><div class="btns"><button data-a="openLink">開啟組長點名</button><button data-a="copyStat">複製統計</button><button data-a="copyLink">複製組長連結</button></div></div>
  <div class="stats"><div class="stat">聚會出席<b class="num">${n[4]}</b>人</div><div class="stat">晚崇拜<b class="num">${n[5]}</b>人</div><div class="stat">已回報小組<b class="num">${rows.length-un.length} / ${rows.length}</b>組</div><div class="stat">名單總人數<b class="num">${D.members.filter(m=>m.active).length}</b>人</div></div>
  ${un.length?`<div class="note"><span>還沒點名：${un.map(r=>esc(r.g.name)).join('、')}</span><button data-a="remind">複製 LINE 提醒</button></div>`:''}
  <section class="card"><div class="card-head"><h2>各組狀況</h2></div><div class="scroll"><table><thead><tr><th>小組</th><th>狀態</th>${ROLES.map(r=>`<th class="c">${r}</th>`).join('')}<th class="c">聚會</th><th class="c">晚崇拜</th><th>主題</th><th></th></tr></thead><tbody>${rows.map(({g,s})=>`<tr><td><b>${esc(g.name)}</b></td><td>${badge(s)}</td>${[0,1,2,3,4,5].map(i=>`<td class="c num">${s&&!s.paused?(i===4?'<b>'+s.n[i]+'</b>':s.n[i]):'–'}</td>`).join('')}<td>${esc(s?(s.paused?s.reason:s.topic):'')}</td><td><button data-a="open" data-g="${esc(g.id)}" data-d="${d}" aria-label="${s?'查看':'代點'} ${esc(g.name)}">${s?'查看':'代點'}</button></td></tr>`).join('')}</tbody></table></div></section>
  ${roster(d,rows)}
  <div class="two"><section class="card"><h2>身分統計</h2>${bars(ROLES.map((r,i)=>[r,n[i]]),Math.max(1,n[4]),1)}</section><section class="card"><h2>近 8 週聚會出席</h2>${bars(wk,Math.max(1,...wk.map(x=>x[1])),1)}</section></div>`;
}
Object.assign(A,{
  nav(b){V.tab=b.dataset.v;V.q='';draft=null;render();scrollTo(0,0);},
  open(b){V.group=b.dataset.g;V.date=b.dataset.d;V.tab='call';V.q='';draft=null;ls.set('group',V.group);render();scrollTo(0,0);},
  mark(b){const k=draft.marks[b.dataset.id]=draft.marks[b.dataset.id]||[0,0],i=+b.dataset.i;k[i]=k[i]?0:1;touch();keepScroll();},
  none(){Object.values(draft.marks).forEach(k=>k[0]=0);touch();keepScroll();},
  date(b){V.date=b.dataset.d;draft=null;keepScroll();},
  of(b){V.of=b.dataset.v;keepScroll();},
  copyWeek(){const d=V.date;copy([full(d)+' 學青出席'].concat(D.groups.map(g=>{const s=sess(d,g.id);if(!s)return g.name+'：還沒點名';if(s.paused)return g.name+'：暫停';const l=weekList(g,s),p=i=>l.filter(x=>x.k[i]).map(x=>x.m.name).join('、')||'無';return `${g.name}\n聚會 ${s.n[4]} 人：${p(0)}\n晚崇拜 ${s.n[5]} 人：${p(1)}`;})).join('\n\n'),'已複製這週的名單');},
  more(){V.hn=(V.hn||24)+24;keepScroll();}
});
app.addEventListener('input',e=>{if(e.target.id==='q'){V.q=e.target.value;filterRows();}});
app.addEventListener('change',e=>{
  const {id,value:v}=e.target;
  if(id==='cg'){V.group=v;ls.set('group',v);V.q='';draft=null;keepScroll();}
  else if(id==='cd'){if(/^\d{4}-\d\d-\d\d$/.test(v)&&v>='2020-01-01'&&v<=shift(today(),7)){V.date=v;draft=null;keepScroll();}else e.target.value=V.date;}
  else if(id==='mgf'){V.mg=v;keepScroll();}
  else if(id==='hgf'){V.hg=v;V.hn=24;keepScroll();}
});

/* ---------- 歷年統計：舊表整理的「歷年點名」＋目前系統的紀錄 ---------- */
let H=null,hErr='',hBusy=false;
PATHS.year='<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>';
NAV.push(['year','歷年統計','歷年統計','2023 年 9 月至今，舊表單與現在的點名合在一起看。']);
async function loadHist(){
  if(hBusy)return;hBusy=true;hErr='';
  try{H=(await call({action:'history'},60000)).rows;}catch(e){hErr=msg(e);}
  hBusy=false;if(V.tab==='year')render();
}
function allRows(){
  const low=x=>x.toLowerCase(),live=D.sessions.filter(s=>groupOf(s.group)).map(s=>{
    const nm={};if(!s.paused)Object.keys(s.d).forEach(id=>{const m=D.members.find(x=>x.id===id);if(m&&s.d[id][0]){const k=m.role==='小羊'?1:m.role==='Best'?2:0;(nm[k]=nm[k]||[]).push(m.name)}});
    const p=s.paused||!s.n[4];return {d:s.date,g:groupOf(s.group).name,t:s.topic||s.reason,on:!p,n:[s.n[0]+s.n[1],s.n[2],s.n[3]],c:s.n[4],w:s.paused?null:s.n[5],nm:[0,1,2].map(i=>nm[i]||[]),note:''}});
  const has=new Set(live.map(r=>r.d+'|'+low(r.g))),sp=x=>x?String(x).split('、'):[];
  return H.filter(r=>!has.has(r[0]+'|'+low(r[1]))).map(r=>({d:r[0],g:low(r[1])==='infinite'?'Infinite':r[1],t:r[2],on:r[3]==='已聚會',n:[r[4],r[5],r[6]],c:Number(r[7])||0,w:r[8]===''?null:Number(r[8]),nm:[sp(r[9]),sp(r[10]),sp(r[11])],note:r[12]}))
    .concat(live.map(r=>low(r.g)==='infinite'?{...r,g:'Infinite'}:r)).sort((a,b)=>b.d.localeCompare(a.d)||a.g.localeCompare(b.g));
}
function yStat(rs){
  const wk={},ww={};rs.forEach(r=>{if(r.on)wk[r.d]=(wk[r.d]||0)+r.c;if(r.w)ww[r.d]=(ww[r.d]||0)+r.w;});
  const sum=o=>Object.values(o).reduce((a,b)=>a+b,0),n=Object.keys(wk).length,m=Object.keys(ww).length,top=Object.entries(wk).sort((a,b)=>b[1]-a[1])[0];
  return {n,sum:sum(wk),avg:n?sum(wk)/n:0,wavg:m?sum(ww)/m:0,top};
}
const f1=x=>x?(Math.round(x*10)/10).toFixed(1):'–';
function aYear(){
  if(!H){if(!hErr&&!hBusy)setTimeout(loadHist);return hErr?`<div class="note"><span>${esc(hErr)}</span><button data-a="hist">再試一次</button></div>`:'<p class="empty">正在讀取歷年資料…</p>';}
  if(!H.length)return '<p class="empty">還沒有匯入歷年資料</p>';
  const all=allRows(),years=[...new Set(all.map(r=>r.d.slice(0,4)))].sort().reverse(),gs=[...new Set(all.map(r=>r.g))].filter(g=>g!=='全體');
  if(V.yy&&!years.includes(V.yy))V.yy='';
  const rs=all.filter(r=>(!V.yy||r.d.startsWith(V.yy))&&(!V.yg||r.g===V.yg)),s=yStat(rs);V.yr=rs;
  let trend;
  if(V.yy){const ms=[];for(let i=1;i<=12;i++){const p=V.yy+'-'+String(i).padStart(2,'0'),x=yStat(rs.filter(r=>r.d.startsWith(p)));ms.push([i+' 月',x.avg,f1(x.avg)]);}trend=[V.yy+' 年各月平均聚會人數',bars(ms,Math.max(1,...ms.map(x=>x[1])),1)];}
  else trend=['各年比較',`<div class="scroll"><table><thead><tr><th>年度</th><th class="c">聚會次數</th><th class="c">總人次</th><th class="c">平均聚會</th><th class="c">平均晚崇拜</th><th>最多人的一次</th></tr></thead><tbody>${years.map(y=>{const x=yStat(rs.filter(r=>r.d.startsWith(y)));return `<tr><td><button data-a="yy" data-v="${y}">${y}${y==='2023'?'（9 月起）':''}</button></td><td class="c num">${x.n}</td><td class="c num">${x.sum}</td><td class="c num"><b>${f1(x.avg)}</b></td><td class="c num">${f1(x.wavg)}</td><td>${x.top?md(x.top[0])+'，'+x.top[1]+' 人':'–'}</td></tr>`}).join('')}</tbody></table></div>`];
  const gt=gs.map(g=>{const q=rs.filter(r=>r.g===g&&r.on);return {g,n:q.length,a:q.length?q.reduce((a,r)=>a+r.c,0)/q.length:0,f:q.length?q[q.length-1].d:'',l:q.length?q[0].d:''}}).filter(x=>x.n).sort((a,b)=>b.l.localeCompare(a.l)||b.n-a.n);
  return `<div class="filters"><div><label for="yy">年度</label><select id="yy"><option value="">全部年度</option>${years.map(y=>`<option ${y===V.yy?'selected':''}>${y}</option>`).join('')}</select></div><div><label for="yg">小組</label><select id="yg"><option value="">全部小組</option>${gs.map(g=>`<option ${g===V.yg?'selected':''}>${esc(g)}</option>`).join('')}</select></div><div class="btns"><button data-a="yCopy">複製這份紀錄</button></div></div>
  <div class="stats"><div class="stat">聚會次數<b class="num">${s.n}</b>次</div><div class="stat">總人次<b class="num">${s.sum}</b>人次</div><div class="stat">平均聚會人數<b class="num">${f1(s.avg)}</b>人</div><div class="stat">平均晚崇拜<b class="num">${f1(s.wavg)}</b>人</div></div>
  <section class="card"><div class="card-head"><h2>${trend[0]}</h2></div>${trend[1]}</section>
  <section class="card"><div class="card-head"><h2>各組平均</h2><span class="muted">小組改過名，依當時名稱分開列</span></div><div class="scroll"><table><thead><tr><th>小組</th><th class="c">聚會次數</th><th class="c">平均人數</th><th>期間</th></tr></thead><tbody>${gt.map(x=>`<tr><td><b>${esc(x.g)}</b></td><td class="c num">${x.n}</td><td class="c num">${f1(x.a)}</td><td>${x.f.replace(/-/g,'/')} 到 ${x.l.replace(/-/g,'/')}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="card"><div class="card-head"><h2>逐次紀錄</h2></div><div class="search"><input type="text" id="yq" value="${esc(V.yq||'')}" placeholder="輸入姓名、主題或日期，例如 2024/12" aria-label="搜尋歷年紀錄" autocomplete="off"></div><div id="yres">${yList()}</div></section>`;
}
function yList(){
  const q=(V.yq||'').trim(),dq=q.replace(/\//g,'-'),who=r=>r.nm.some(a=>a.some(n=>n.includes(q))),hit=!q?V.yr:V.yr.filter(r=>r.d.includes(dq)||r.t.includes(q)||who(r)),n=V.yn||20;
  const p=q?V.yr.filter(r=>r.on&&r.nm.some(a=>a.includes(q))).length:0,part=(t,a)=>a.length?`<p style="margin-top:6px"><span class="muted">${t}</span>　${a.map(esc).join('、')}</p>`:'';
  return `<p class="muted" style="margin-bottom:10px">${p?`${esc(q)} 在小組名單上出現 ${p} 次。`:''}共 ${hit.length} 筆</p>${hit.slice(0,n).map(r=>`<details class="ln"><summary><span class="num">${r.d.replace(/-/g,'/')}</span><b>${esc(r.g)}</b><span class="tp">${esc(r.t||'')}</span><span class="num">${r.on?r.c+' 人':'未聚會'}${r.w!==null?`　晚崇拜 ${r.w}`:''}</span></summary><div>${r.on&&r.n[0]!==''?`<p>隊工 ${r.n[0]}、小羊 ${r.n[1]}、Best ${r.n[2]}</p>`:''}${part('隊工',r.nm[0])}${part('小羊',r.nm[1])}${part('Best',r.nm[2])}${r.note?`<p class="muted" style="margin-top:6px">${esc(r.note)}</p>`:''}</div></details>`).join('')}${hit.length>n?'<p style="text-align:center;margin-top:14px"><button data-a="yMore">顯示更多</button></p>':''}`;
}
Object.assign(A,{
  hist(){hErr='';render();},
  yy(b){V.yy=b.dataset.v;V.yn=20;render();scrollTo(0,0);},
  yMore(){V.yn=(V.yn||20)+40;$('#yres').innerHTML=yList();},
  yCopy(){copy([['日期','小組','主題','狀態','隊工','小羊','Best','合計','晚崇拜']].concat(V.yr.slice().reverse().map(r=>[r.d,r.g,r.t.replace(/\s+/g,' '),r.on?'已聚會':'未聚會',...r.n,r.c,r.w===null?'':r.w])).map(r=>r.join('\t')).join('\n'),'已複製 '+V.yr.length+' 筆，可以貼到 Excel 或試算表');}
});
app.addEventListener('input',e=>{if(e.target.id==='yq'){V.yq=e.target.value;V.yn=20;$('#yres').innerHTML=yList();}});
app.addEventListener('change',e=>{const {id,value:v}=e.target;if(id==='yy'||id==='yg'){V[id]=v;V.yn=20;keepScroll();}});
