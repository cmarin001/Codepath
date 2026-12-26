// The drawing kit of the visual lessons: a thick plate with notched corners, words, wires and small marks.
// Colours come from the tokens through see.css, so every drawing has a day and a night. Nothing here knows about a lesson.
export const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const n=x=>Math.round(x*10)/10
const outline=(w,h,c)=>`M${c} 0H${n(w-c)}V${c}H${n(w)}V${n(h-c)}H${n(w-c)}V${n(h)}H${c}V${n(h-c)}H0V${c}H${c}Z`
// tone: plain, data, message, safety, edge, good, bad, hot, ghost
export const plate=(w,h,{tone='plain',deep=5,cut=4}={})=>`<g class="sv-${tone}">${deep?`<path class="svSide" d="${outline(w,h,cut)}" transform="translate(0 ${deep})"/>`:''}<path class="svFace" d="${outline(w,h,cut)}"/></g>`
export const words=(x,y,s,{size=14,at='start',kind='',mono=false}={})=>`<text x="${n(x)}" y="${n(y)}" font-size="${size}" text-anchor="${at}" class="${mono?'svMono ':''}${kind?'sv'+kind:''}">${esc(s)}</text>`
// Long words are broken at spaces. The caller says how many letters fit.
export function lines(x,y,s,fit,opt={}){
 const out=[''];for(const w of String(s).split(' ')){if((out.at(-1)+' '+w).trim().length>fit&&out.at(-1))out.push(w);else out[out.length-1]=(out.at(-1)+' '+w).trim()}
 return out.map((l,i)=>words(x,y+i*(opt.size||14)*1.25,l,opt)).join('')
}
export const box=(id,x,y,w,h,inner,opt={})=>({id,x,y,svg:plate(w,h,opt)+inner,...opt})
// A wire bends sideways, or downwards when the end is far below.
export function wire(id,[a,b],[c,d],{tone='line',dash=false,down=false,head=true}={}){
 const k=down?Math.max(18,Math.abs(d-b)/2):Math.max(18,Math.abs(c-a)/2),way=down?(d>=b?1:-1):(c>=a?1:-1)
 const path=down?`M${n(a)} ${n(b)}C${n(a)} ${n(b+k*way)} ${n(c)} ${n(d-k*way)} ${n(c)} ${n(d)}`:`M${n(a)} ${n(b)}C${n(a+k*way)} ${n(b)} ${n(c-k*way)} ${n(d)} ${n(c)} ${n(d)}`
 const tip=down?`M${n(c-5)} ${n(d-8*way)}L${n(c)} ${n(d)}L${n(c+5)} ${n(d-8*way)}`:`M${n(c-8*way)} ${n(d-5)}L${n(c)} ${n(d)}L${n(c-8*way)} ${n(d+5)}`
 return {id,x:0,y:0,z:0,svg:`<g class="svWire sv-${tone}${dash?' svDash':''}"><path d="${path}"/>${head?`<path d="${tip}"/>`:''}</g>`}
}
const marks={yes:'M-6 0-2 5 7-6',no:'M-5-5 5 5M-5 5 5-5',ask:'M0 4.500V5M-4-3a4 4 0 1 1 5 4L0 2'}
export const mark=(x,y,kind)=>`<g transform="translate(${n(x)} ${n(y)})" class="svMark sv-${kind==='yes'?'good':kind==='no'?'bad':'plain'}"><circle r="11"/><path d="${marks[kind]}"/></g>`
