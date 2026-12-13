/* Berkeley Looks Out · bear art shared by bear-join.html (phone) and bear-wall.html (projection).
   Rebuilt from the playtest app's Figma bear parts (200 x 300 canvas). */
window.BEAR=(function(){
const INK='#141414';
/* ── bear art, rebuilt from the app's Figma exports (200 × 300 canvas) ── */
const BASE={
  shadow:'M114 297C149.3 297 178 292.1 178 286C178 279.9 149.3 275 114 275C78.7 275 50 279.9 50 286C50 292.1 78.7 297 114 297Z',
  legL:'M86 250C86 242.3 79.7 236 72 236C64.3 236 58 242.3 58 250V270C58 277.7 64.3 284 72 284C79.7 284 86 277.7 86 270V250Z',
  legR:'M142 250C142 242.3 135.7 236 128 236C120.3 236 114 242.3 114 250V270C114 277.7 120.3 284 128 284C135.7 284 142 277.7 142 270V250Z',
  earL:'M70 100C77.7 100 84 93.7 84 86C84 78.3 77.7 72 70 72C62.3 72 56 78.3 56 86C56 93.7 62.3 100 70 100Z',
  earR:'M130 100C137.7 100 144 93.7 144 86C144 78.3 137.7 72 130 72C122.3 72 116 78.3 116 86C116 93.7 122.3 100 130 100Z',
  body:'M100 74C132 74 148 96 146 128C145 144 140 152 142 164C156 190 160 236 146 256C134 272 66 272 54 256C40 236 44 190 58 164C60 152 55 144 54 128C52 96 68 74 100 74Z',
  armR:'M140 172C158 178 170 200 166 218C164 228 151 228 150 218C148 206 144 198 138 192L140 172Z',
  armL:'M60 172C42 178 30 200 34 218C36 228 49 228 50 218C52 206 56 198 62 192L60 172Z',
  muzzle:'M100 150C111 150 120 143.7 120 136C120 128.3 111 122 100 122C89 122 80 128.3 80 136C80 143.7 89 150 100 150Z',
  nose:'M100 135.5C104.7 135.5 108.5 132.6 108.5 129C108.5 125.4 104.7 122.5 100 122.5C95.3 122.5 91.5 125.4 91.5 129C91.5 132.6 95.3 135.5 100 135.5Z'
};
const FUR={polar:{fur:'#fff',limb:'#fff',muz:'#EFECE6'},sun:{fur:'#F3E3B5',limb:'#F3E3B5',muz:'#FBF3DC'},grizzly:{fur:'#BEB9AF',limb:'#BEB9AF',muz:'#DDD9D0'},panda:{fur:'#fff',limb:'#232323',muz:'#EFECE6'}};
const st=(f,s='',w='')=>`fill="${f}"${s?` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`:''}`;
const FACE={
  happy:`<path d="M77 117C81.7 110.3 86.3 110.3 91 117M109 117C113.7 110.3 118.3 110.3 123 117" ${st('none',INK,4.5)}/><path d="M92 141C97.3 147.7 102.7 147.7 108 141" ${st('none',INK,3.5)}/><g fill="${INK}" fill-opacity=".45">${[[68,124],[72,124],[76,124],[70,128],[74,128],[124,124],[128,124],[132,124],[126,128],[130,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`,
  dot:`<circle cx="84" cy="114" r="4.5" fill="${INK}"/><circle cx="116" cy="114" r="4.5" fill="${INK}"/><path d="M94 142C98 145.3 102 145.3 106 142" ${st('none',INK,3)}/>`,
  sleepy:`<path d="M77 115H91M109 115H123" ${st('none',INK,4.5)}/><ellipse cx="100" cy="145" rx="3.5" ry="4" fill="${INK}"/>`
};
const HAT={
  /* colors and details follow the fixed artwork (bears-hazel-complete, Dec 11) */
  tophat:`<path d="M123 16H77C74.2 16 72 18.2 72 21V73C72 75.8 74.2 78 77 78H123C125.8 78 128 75.8 128 73V21C128 18.2 125.8 16 123 16Z" ${st('#3A333D',INK,5)}/><path d="M78 22V72" stroke="#524758" stroke-width="7" stroke-linecap="round"/><path d="M75 58H125V68H75Z" fill="#A89062"/><path d="M76 61H124" stroke="#E2CF9E" stroke-width="1.4" stroke-dasharray="3 2.5"/><path d="M100 87C126.5 87 148 83 148 78C148 73 126.5 69 100 69C73.5 69 52 73 52 78C52 83 73.5 87 100 87Z" ${st('#4A4152',INK,5)}/><path d="M64 78C80 82 120 82 136 78" stroke="#6E6377" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  bow:`<g transform="translate(66 74)"><path d="M6 6C14 2 20 5 21 11C15 13 9 11 6 6Z" fill="#9DB9A4" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-6.5" rx="5" ry="6" transform="rotate(${a})" fill="#F3E6C8" stroke="${INK}" stroke-width="2.4"/>`).join('')}<circle r="4" fill="#D9A441" stroke="${INK}" stroke-width="2"/></g>`,
  bucket:`<path d="M64 82C64 48 136 48 136 82Z" ${st('#F0E7CF',INK,5)}/><path d="M78 58C84 54 92 52 98 52M110 58C116 60 121 64 123 70" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M68 76C88 72 112 72 132 76" fill="none" stroke="#B8A57E" stroke-width="1.6" stroke-dasharray="3 2.5"/><path d="M50 90C54 74 146 74 150 90C142 98 58 98 50 90Z" ${st('#E7DBBB',INK,5)}/><path d="M60 89C80 85 120 85 140 89" fill="none" stroke="#B8A57E" stroke-width="1.6" stroke-dasharray="3 2.5"/>`
};
const NECK={
  bowtie:`<path d="M100 168L78 154V182ZM100 168L122 154V182Z" ${st('#4A4352',INK,5)}/><path d="M82 160L95 167M82 176L95 169M118 160L105 167M118 176L105 169" stroke="#6E6377" stroke-width="1.8" stroke-linecap="round"/><circle cx="100" cy="168" r="6.5" ${st('#5A5163',INK,4)}/>`,
  scarf:`<path d="M60 192L82 178L84 226L64 230Z" ${st('#9DB9A4',INK,5)}/><path d="M62 204L83 198M63 216L84 210" ${st('none','#D6E7D8',4)}/><path d="M64 230L84 226" stroke="#6E8F78" stroke-width="2" stroke-dasharray="2 2"/><path d="M54 156C80 172 120 172 146 156L148 172C120 190 80 190 52 172Z" ${st('#9DB9A4',INK,5)}/><path d="M55 163C80 178 120 178 146 163" fill="none" stroke="#D6E7D8" stroke-width="3.5"/><path d="M56 169C80 184 120 184 146 169" fill="none" stroke="#6E8F78" stroke-width="1.4" stroke-dasharray="3 2.5"/>`,
  beads:[[64,160],[71.2,164.9],[78.4,169.4],[85.6,172.9],[92.8,175.2],[100,176],[107.2,175.2],[114.4,172.9],[121.6,169.4],[128.8,164.9],[136,160]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.6" ${st('#F0E7EA','#4D4452',2.6)}/><circle cx="${x-1.8}" cy="${y-1.8}" r="1.4" fill="#fff"/>`).join('')
};
const ICON={
  epipen:`<g transform="rotate(-40)"><rect x="-3.6" y="-12" width="7.2" height="17" rx="2.4" fill="#003262"/><rect x="-3.6" y="5" width="7.2" height="4" rx="1" fill="none" stroke="#003262" stroke-width="2.2"/><path d="M0 9v4" stroke="#003262" stroke-width="2.4" stroke-linecap="round"/></g>`,
  tools:`<rect x="-11" y="-4" width="22" height="13" rx="2.4" fill="#003262"/><path d="M-5-4v-4h10v4" fill="none" stroke="#003262" stroke-width="2.4" stroke-linejoin="round"/><path d="M-11 2h22" stroke="#fff" stroke-width="1.8"/>`,
  asl:`<path d="M-7 10V-1l-3-4a1.8 1.8 0 0 1 3-2l2 2v-7a1.8 1.8 0 0 1 3.6 0v6V-10a1.8 1.8 0 0 1 3.6 0v4-2a1.8 1.8 0 0 1 3.6 0v3-1a1.8 1.8 0 0 1 3.4 0V4c0 4-3 6-6 6Z" fill="#003262"/>`,
  electronics:`<rect x="-7" y="-11.5" width="14" height="23" rx="3" fill="none" stroke="#003262" stroke-width="2.6"/><path d="M-2.5 8h5" stroke="#003262" stroke-width="2.4" stroke-linecap="round"/><path d="M2-5-2 1h3l-2 4" fill="none" stroke="#003262" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  umbrella:`<path d="M-12 1a12 11 0 0 1 24 0Z" fill="#003262"/><path d="M0 1v8a3.2 3.2 0 0 1-6.4 0" fill="none" stroke="#003262" stroke-width="2.6" stroke-linecap="round"/><path d="M0-10v-2" stroke="#003262" stroke-width="2.6" stroke-linecap="round"/>`,
  charger:`<rect x="-7.5" y="-11" width="15" height="22" rx="3.5" fill="none" stroke="#003262" stroke-width="2.6"/><path d="M1.5-6.5-3.5 1h4l-1.5 5.5L4-1.5H0l1.5-5z" fill="#003262"/>`,
  other:`<path d="M0-11.5l3.3 6.7 7.4 1.1-5.4 5.2 1.3 7.3L0 5.3l-6.6 3.5 1.3-7.3-5.4-5.2 7.4-1.1z" fill="#003262"/>`,
  nert:`<path d="M-12 6a12 12 0 0 1 24 0Z" fill="#003262"/><path d="M-14 6h28" stroke="#003262" stroke-width="3" stroke-linecap="round"/><path d="M0-6v12" stroke="#fff" stroke-width="2.4"/>`,
  firstaid:`<path d="M-4-11h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill="#003262"/>`,
  fixit:`<path d="M-8 9 3-2M2-9a6 6 0 1 0 7 7l-4-1-2-2z" fill="none" stroke="#003262" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  bike:`<circle cx="-6" cy="3" r="5" fill="none" stroke="#003262" stroke-width="2.6"/><circle cx="7" cy="3" r="5" fill="none" stroke="#003262" stroke-width="2.6"/><path d="M-6 3-1-6h7L7 3M-1-6l3 9" fill="none" stroke="#003262" stroke-width="2.4" stroke-linejoin="round"/>`
};
const badge=(id,x)=>`<g transform="translate(${x+16} 226) scale(.82)"><circle r="18" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-dasharray="4 3"/>${ICON[id]||''}</g>`;
const UMB_STYLES=[
  {n:4,R:96,tilt:-15,side:1,h:55},
  {n:6,R:90,tilt:12,side:-1,h:62},
  {n:6,R:100,tilt:-9,side:1,h:48},
  {n:4,R:92,tilt:18,side:-1,h:52},
  {n:6,R:94,tilt:-20,side:1,h:58},
  {n:4,R:88,tilt:8,side:-1,h:46}
];
function umbrellaSVG(st){
  const L=220,R=st.R,rim=-L,dome=st.h||55,top=-L-dome,n=st.n;
  const xs=[...Array(n+1)].map((_,i)=>R-i*2*R/n);
  const canopy=`M${-R} ${rim}C${-R} ${top+8} ${R} ${top+8} ${R} ${rim}`+xs.slice(1).reverse().map((x,i,arr)=>{const prev=i?arr[i-1]:-R;return `Q${(prev+x)/2} ${rim-11} ${x} ${rim}`}).join('')+'Z';
  const rib=x=>`Q${(x*.55).toFixed(1)} ${top+dome*.33} ${x.toFixed(1)} ${rim}`;
  const panels=xs.slice(0,-1).map((x,i)=>{const y=xs[i+1];return `<path d="M0 ${top}${rib(x)}Q${(x+y)/2} ${rim-11} ${y.toFixed(1)} ${rim}Q${(y*.55).toFixed(1)} ${top+dome*.33} 0 ${top}Z" fill="${i%2?st.b:st.a}"/>`}).join('');
  const ribs=xs.slice(1,-1).filter(x=>Math.abs(x)>1).map(x=>`M0 ${top}${rib(x)}`).join('');
  const op=st.clear?' fill-opacity=".38"':'';
  const sd=st.side||1;
  return `<g transform="translate(${sd>0?158:42} 224) rotate(${st.tilt})">
    <path d="M0 ${rim}V-6a8 8 0 0 ${sd>0?1:0} ${sd>0?-16:16} 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <g${op}>${panels}</g>
    ${st.dots?`<path d="${canopy}" fill="url(#umbDots)"/>`:''}
    ${st.clear?`<path d="M${-R*.55} ${rim-8}Q${-R*.5} ${top+dome*.3} ${-R*.1} ${top+6}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`:''}
    <path d="${ribs}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-opacity="${st.clear?.45:.65}"/>
    <path d="${canopy}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M0 ${top}v-12" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="${top-13}" r="3.5" fill="${st.tip||'#fdb515'}" stroke="${INK}" stroke-width="2"/></g>`;
}

/* Sticker bears (team artwork, Dec 11): the outfit comes from the first skill someone picks.
   People choose only a face and one small accessory, drawn on top of the sticker.
   STICKER holds each picture's size and where its eyes, nose and mouth are (measured from the PNGs). */
const ART_DIR=(typeof window!=='undefined'&&window.BEAR_ART_DIR)||'art/';
const STICKER={"plain":{"W":458,"H":687,"L":[169.5,151.0,25],"R":[259.5,151.0,25],"nose":[215.5,189.0,47,36],"mouth":[215.5,226.5,41,15],"fur":"#d1cecc","muz":"#f5f3f3","bottom":662},"accessories":{"W":411,"H":698,"L":[162.0,214.0,22],"R":[249.0,214.0,22],"nose":[205.5,252.5,45,33],"mouth":[205.5,289.0,41,14],"fur":"#f7e5ba","muz":"#fdf1d9","bottom":673},"bike":{"W":400,"H":698,"L":[158.0,201.5,24],"R":[238.5,202.0,23],"nose":[199.0,236.5,42,31],"mouth":[199.5,269.5,39,15],"fur":"#fcfdfd","muz":"#e7e7e5","bottom":673},"firstaid":{"W":458,"H":687,"L":[169.5,151.0,25],"R":[259.5,151.0,25],"nose":[215.5,189.0,47,36],"mouth":[215.5,226.5,41,15],"fur":"#d1cecc","muz":"#f5f3f3","bottom":662},"multilingual":{"W":458,"H":562,"L":[190.0,165.0,18],"R":[251.5,165.5,17],"nose":[220.5,193.0,31,24],"mouth":[221.0,219.0,28,10],"fur":"#f7e4bc","muz":"#f9f1e3","bottom":537},"nert":{"W":419,"H":698,"L":[165.5,179.5,25],"R":[250.5,180.0,25],"nose":[207.5,217.0,43,34],"mouth":[208.0,252.0,38,14],"fur":"#c6beb6","muz":"#efeae4","bottom":673},"tech":{"W":431,"H":698,"L":[168.0,157.0,26],"R":[258.5,157.5,25],"nose":[214.5,199.0,47,36],"mouth":[214.0,238.0,42,16],"fur":"#fcfcfd","muz":"#eeebea","bottom":673},"tools":{"W":458,"H":666,"L":[191.0,143.5,24],"R":[278.5,143.5,23],"nose":[235.0,183.0,46,34],"mouth":[234.5,221.0,41,14],"fur":"#fefefe","muz":"#eeedee","bottom":641},"fixit":{"W":434,"H":698,"L":[175.0,154.0,24],"R":[262.5,154.0,23],"nose":[218.5,195.0,45,34],"mouth":[218.5,232.0,39,14],"fur":"#fefefe","muz":"#f1f0ee","bottom":673}};
const OUTFIT={bike:'bike',firstaid:'firstaid',nert:'nert',electronics:'tech',fixit:'fixit',tools:'tools',asl:'multilingual'};
function unlocked(skills){const o=['accessories'];for(const k of (skills||[]))if(OUTFIT[k]&&!o.includes(OUTFIT[k]))o.push(OUTFIT[k]);return o}
function outfitOf(skills){for(const k of (skills||[]))if(OUTFIT[k])return OUTFIT[k];return 'accessories'}
const BODY={cream:['#f7e5ba','#fdf1d9'],white:['#fbfbfb','#ecebea'],grey:['#c9c3bd','#efeae4'],brown:['#c99566','#efd6b5']},COLORS=Object.keys(BODY);
const NATIVE={plain:'grey',accessories:'cream',bike:'white',firstaid:'grey',multilingual:'cream',nert:'grey',tech:'white',tools:'white',fixit:'white'};
const FACES=['smile','happy','wink','sleepy','wow'];
const ACCS=['none','hardhat','medkit','wrench','flashlight'];
function faceLayer(m,face){
  const [lx,ly,ew]=m.L,[rx,ry]=m.R,d=rx-lx,e=ew,sw=(e*.3).toFixed(1),I=INK;
  const hide=(x,y)=>`<circle cx="${x}" cy="${y}" r="${(e*.78).toFixed(1)}" fill="${m.fur}"/>`;
  const arc=(x,y)=>`<path d="M${x-e*.65} ${y+e*.25}Q${x} ${y-e*.75} ${x+e*.65} ${y+e*.25}" fill="none" stroke="${I}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const line=(x,y)=>`<path d="M${x-e*.6} ${y}H${x+e*.6}" stroke="${I}" stroke-width="${sw}" stroke-linecap="round"/>`;
  const mo=m.mouth;
  if(face==='happy')return hide(lx,ly)+hide(rx,ry)+arc(lx,ly)+arc(rx,ry);
  if(face==='wink')return hide(rx,ry)+arc(rx,ry);
  if(face==='sleepy')return hide(lx,ly)+hide(rx,ry)+line(lx,ly+e*.1)+line(rx,ry+e*.1);
  if(face==='wow'&&mo)return `<ellipse cx="${mo[0]}" cy="${mo[1]}" rx="${(mo[2]*.62).toFixed(1)}" ry="${(mo[3]*.9).toFixed(1)}" fill="${m.muz}"/><ellipse cx="${mo[0]}" cy="${mo[1]+1}" rx="${(e*.3).toFixed(1)}" ry="${(e*.38).toFixed(1)}" fill="${I}"/>`;
  return '';
}
/* accessories that would repeat what the outfit already has */
let HAT_W=1.55,HAT_B=.57,HAT_T=1.55;
const SKIP={accessories:['hardhat'],bike:['hardhat'],nert:['hardhat'],firstaid:['medkit'],tools:['wrench'],fixit:['wrench']};
function accsFor(key){return ACCS.filter(a=>!(SKIP[key]||[]).includes(a))}
function accLayer(m,acc,key){
  if(!accsFor(key).includes(acc))return '';
  const [lx,ly]=m.L,[rx,ry]=m.R,d=rx-lx,I=INK,f=v=>v.toFixed(1),sw=f(d*.055);
  const cx=(lx+rx)/2,ey=(ly+ry)/2,ny=m.nose[1];
  /* yellow hard hat with a white cross: "I help on the ground" */
  if(acc==='hardhat'){const w=d*HAT_W,base=ey-d*HAT_B,top=base-d*HAT_T,bw=w*1.2;return `<g stroke="${I}" stroke-width="${sw}" stroke-linejoin="round"><path d="M${f(cx-w)} ${f(base)}C${f(cx-w)} ${f(top)} ${f(cx+w)} ${f(top)} ${f(cx+w)} ${f(base)}Z" fill="#FDB515"/><path d="M${f(cx-w*.18)} ${f(base)}C${f(cx-w*.2)} ${f(top+d*.25)} ${f(cx+w*.2)} ${f(top+d*.25)} ${f(cx+w*.18)} ${f(base)}" fill="#F2A000"/><rect x="${f(cx-bw)}" y="${f(base-d*.04)}" width="${f(bw*2)}" height="${f(d*.2)}" rx="${f(d*.1)}" fill="#FDB515"/><g transform="translate(${f(cx+w*.55)} ${f(base-d*.38)})" fill="#fff" stroke="none"><rect x="${f(-d*.07)}" y="${f(-d*.2)}" width="${f(d*.14)}" height="${f(d*.4)}"/><rect x="${f(-d*.2)}" y="${f(-d*.07)}" width="${f(d*.4)}" height="${f(d*.14)}"/></g></g>`}
  /* first-aid kit held at the side */
  if(acc==='medkit'){const x=lx-d*1.2,y=ny+d*1.9,w=d*1.3,h=d*1.0;return `<g transform="translate(${f(x)} ${f(y)}) rotate(-6)" stroke="${I}" stroke-width="${sw}" stroke-linejoin="round"><path d="M${f(-w*.22)} ${f(-h/2)}V${f(-h*.82)}H${f(w*.22)}V${f(-h/2)}" fill="none"/><rect x="${f(-w/2)}" y="${f(-h/2)}" width="${f(w)}" height="${f(h)}" rx="${f(d*.12)}" fill="#E4574F"/><g fill="#fff" stroke="none"><rect x="${f(-d*.11)}" y="${f(-d*.33)}" width="${f(d*.22)}" height="${f(d*.66)}"/><rect x="${f(-d*.33)}" y="${f(-d*.11)}" width="${f(d*.66)}" height="${f(d*.22)}"/></g></g>`}
  /* big wrench */
  if(acc==='wrench'){const x=lx-d*1.15,y=ny+d*1.55,L=d*2.0,t=d*.28,R=d*.45;return `<g transform="translate(${f(x)} ${f(y)}) rotate(-30)" stroke="${I}" stroke-width="${sw}" stroke-linejoin="round"><path d="M${f(-t/2)} ${f(-L/2+R*.6)}V${f(L/2)}A${f(t/2)} ${f(t/2)} 0 0 0 ${f(t/2)} ${f(L/2)}V${f(-L/2+R*.6)}Z" fill="#B9C0C8"/><path d="M${f(-R*.35)} ${f(-L/2-R*.9)}A${f(R)} ${f(R)} 0 1 0 ${f(R*.35)} ${f(-L/2-R*.9)}V${f(-L/2-R*.15)}H${f(-R*.35)}Z" fill="#B9C0C8"/></g>`}
  /* flashlight with a little beam */
  if(acc==='flashlight'){const x=lx-d*1.1,y=ny+d*1.75,L=d*1.3,t=d*.36;return `<g transform="translate(${f(x)} ${f(y)}) rotate(-35)"><path d="M${f(-t*.75)} ${f(-L/2)}L${f(-t*2.6)} ${f(-L*1.45)}Q0 ${f(-L*1.7)} ${f(t*2.6)} ${f(-L*1.45)}L${f(t*.75)} ${f(-L/2)}Z" fill="#FFE27A" opacity=".75"/><g stroke="${I}" stroke-width="${sw}" stroke-linejoin="round"><rect x="${f(-t/2)}" y="${f(-L/2+t*.6)}" width="${f(t)}" height="${f(L-t*.6)}" rx="${f(t*.3)}" fill="#2A6FDB"/><path d="M${f(-t*.75)} ${f(-L/2)}H${f(t*.75)}L${f(t/2)} ${f(-L/2+t*.7)}H${f(-t/2)}Z" fill="#FDB515"/></g></g>`}
  return '';
}
/* Drawn in the same 0 -60 200 360 box as before: eyes centered at x=100, y=114, feet at y=284. */
function bearSVG(p,{umbrella=false,badges=true}={}){
  const key=p.outfit||outfitOf(p.kit||p.skills),col=BODY[p.color]&&p.color!==NATIVE[key]?p.color:null,m=col?{...STICKER[key],fur:BODY[col][0],muz:BODY[col][1]}:STICKER[key];
  const ex=(m.L[0]+m.R[0])/2,ey=(m.L[1]+m.R[1])/2,s=(284-114)/(m.bottom-ey),tx=100-ex*s,ty=114-ey*s;
  return `<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${s.toFixed(4)})"><image href="${ART_DIR}stickers/${key}${col?'_'+col:''}.png" width="${m.W}" height="${m.H}"/>${faceLayer(m,p.face)}${accLayer(m,p.acc,key)}</g>${umbrella?umbrellaSVG(umbrella):''}`;
}



/* options the phone offers, in the app's order */
const OPTIONS={bear:['polar','sun','grizzly','panda'],hat:['none','bucket','tophat','bow'],neck:['none','scarf','bowtie','beads'],face:FACES,acc:ACCS};
const SKILLS=[{id:'bike',kind:'bike',label:'Bike repair',sub:'Flats, chains, brakes'},{id:'firstaid',kind:'kit',label:'First aid',sub:'Bandages, staying calm, calling for help'},{id:'fixit',kind:'wrench',label:'Fix-it',sub:'Tools, loose screws, wobbly chairs'},{id:'nert',kind:'helmet',label:'NERT/CERT',sub:'Trained for campus emergencies'},{id:'umbrella',kind:'umbrella',label:'Spare umbrella',sub:'Can lend or share one when it rains'},{id:'charger',kind:'charger',label:'Power bank',sub:'Phone charger or battery to share'}];
const EXTRA=[{id:'epipen',kind:'epipen',label:'Has an EpiPen'},{id:'tools',kind:'tools',label:'Tools to lend'},{id:'asl',kind:'asl',label:'Knows ASL'},{id:'electronics',kind:'electronics',label:'Fix electronics'}];
const OTHER={id:'other',kind:'other',label:'Something else',sub:'Write what you can help with'};
/* full SVG for one bear, for pages that just need a picture */
function bearPicture(p,h){return `<svg viewBox="0 -60 200 360" height="${h}" width="${Math.round(h*200/360)}" aria-hidden="true"><defs><clipPath id="bodyClip"><path d="${BASE.body}"/></clipPath></defs>${bearSVG(p,{badges:false})}</svg>`;}
return {INK,BASE,FUR,FACE,HAT,NECK,ICON,UMB_STYLES,umbrellaSVG,bearSVG,bearPicture,OPTIONS,SKILLS,OTHER,EXTRA,STICKER,OUTFIT,outfitOf,FACES,ACCS,accsFor,unlocked,COLORS,BODY,NATIVE,setHat:(a,b,c)=>{HAT_W=a;HAT_B=b;HAT_T=c}};
})();
