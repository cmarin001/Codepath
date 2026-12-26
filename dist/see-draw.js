// The drawing kit of the visual lessons: solid blocks that stand on a table, words, wires that carry signals and small marks.
// Colours come from the tokens through see.css, so every drawing has a day and a night. Nothing here knows about a lesson.
export const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const n=x=>Math.round(x*10)/10
const outline=(w,h,c)=>`M${c} 0H${n(w-c)}V${c}H${n(w)}V${n(h-c)}H${n(w-c)}V${n(h)}H${c}V${n(h-c)}H0V${c}H${c}Z`
// tone: plain, data, message, safety, edge, good, bad, hot, ghost
// A block has a front, a top and a side, and a shadow on the table. With deep:0 it is a flat inlay.
export function plate(w,h,{tone='plain',deep=5,cut=4,series=''}={}){
 if(!deep)return `<g class="sv-${tone}"><path class="svFace" d="${outline(w,h,cut)}"/></g>`
 const a=deep*2,b=deep*1.4;w=n(w);h=n(h)
 return `<path class="svShade" d="M${n(-a*.7)} ${n(h+a*.55)}L${n(a*.5)} ${n(h-b)}H${n(w+a*1.5)}L${n(w+a*.2)} ${n(h+a*.55)}Z"/><g class="sv-${tone} ${series}"><path class="svSide" d="M${w} 0L${n(w+a)} ${n(-b)}V${n(h-b)}L${w} ${h}Z"/><path class="svTop" d="M0 0L${n(a)} ${n(-b)}H${n(w+a)}L${w} 0Z"/><path class="svFace" d="M0 0H${w}V${h}H0Z"/></g>`
}
export const words=(x,y,s,{size=14,at='start',kind='',mono=false}={})=>`<text x="${n(x)}" y="${n(y)}" font-size="${Math.max(size,13.6)}" text-anchor="${at}" class="${mono?'svMono ':''}${kind?'sv'+kind:''}">${esc(s)}</text>`
// Long words are broken at spaces. The caller says how many letters fit.
export function lines(x,y,s,fit,opt={}){
 const out=[''];for(const w of String(s).split(' ')){if((out.at(-1)+' '+w).trim().length>fit&&out.at(-1))out.push(w);else out[out.length-1]=(out.at(-1)+' '+w).trim()}
 return out.map((l,i)=>words(x,y+i*(opt.size||14)*1.25,l,opt)).join('')
}
export const box=(id,x,y,w,h,inner,opt={})=>({id,x,y,svg:plate(w,h,opt)+inner,...opt})
// A wire bends sideways, or downwards when the end is far below.
export function wire(id,[a,b],[c,d],{tone='line',dash=false,down=false,head=true,flow=tone==='hot',back=false}={}){
 const k=down?Math.max(18,Math.abs(d-b)/2):Math.max(18,Math.abs(c-a)/2),way=down?(d>=b?1:-1):(c>=a?1:-1)
 const path=down?`M${n(a)} ${n(b)}C${n(a)} ${n(b+k*way)} ${n(c)} ${n(d-k*way)} ${n(c)} ${n(d)}`:`M${n(a)} ${n(b)}C${n(a+k*way)} ${n(b)} ${n(c-k*way)} ${n(d)} ${n(c)} ${n(d)}`
 const tip=down?`M${n(c-5)} ${n(d-8*way)}L${n(c)} ${n(d)}L${n(c+5)} ${n(d-8*way)}`:`M${n(c-8*way)} ${n(d-5)}L${n(c)} ${n(d)}L${n(c-8*way)} ${n(d+5)}`
 const ride=back?(down?`M${n(c)} ${n(d)}C${n(c)} ${n(d-k*way)} ${n(a)} ${n(b+k*way)} ${n(a)} ${n(b)}`:`M${n(c)} ${n(d)}C${n(c-k*way)} ${n(d)} ${n(a+k*way)} ${n(b)} ${n(a)} ${n(b)}`):path
 return {id,x:0,y:0,z:0,svg:`<g class="svWire sv-${tone}${dash?' svDash':''}"><path d="${path}"/>${head?`<path d="${tip}"/>`:''}${flow?`<circle class="svRide" r="4" data-ride="${ride}"/><circle class="svRide svLater" r="4" data-ride="${ride}"/>`:''}</g>`}
}
const marks={yes:'M-6 0-2 5 7-6',no:'M-5-5 5 5M-5 5 5-5',ask:'M0 4.500V5M-4-3a4 4 0 1 1 5 4L0 2'}
export const mark=(x,y,kind)=>`<g transform="translate(${n(x)} ${n(y)})" class="svMark sv-${kind==='yes'?'good':kind==='no'?'bad':'plain'}"><circle r="11"/><path d="${marks[kind]}"/></g>`
// Small line pictures, so a node is known before its name is read.
const glyphs={phone:'M3 0h10v18H3zM7 15h2',server:'M0 1h18v6H0zM0 10h18v6H0zM3 4h2M3 13h2',mail:'M0 2h18v13H0zM0 2l9 7 9-7',broker:'M0 8h5l3-6 3 12 3-6h4',key:'M4.500 5a4 4 0 1 0 .1 0M8 8h10M14 8v4M17 8v3',cut:'M3 3a2.500 2.500 0 1 0 .1 0M3 11a2.500 2.500 0 1 0 .1 0M5 6l12 9M5 12L17 3',hand:'M5 9V3a1.500 1.500 0 0 1 3 0v5V1.500a1.500 1.500 0 0 1 3 0V8V3a1.500 1.500 0 0 1 3 0v8c0 4-2 6-5 6s-4-1-6-4L1 9.500c1-1.500 3-1 4 .5'}
export const glyph=(x,y,kind,size=1)=>`<path class="svGlyph" transform="translate(${n(x)} ${n(y)}) scale(${size})" d="${glyphs[kind]}"/>`
