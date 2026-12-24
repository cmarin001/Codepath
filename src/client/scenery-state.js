// What the learner has really done, told as facts a landscape can show. Pure rules, no page and no drawing.
// Nothing new is stored: the scenery is read from the saved record, so it survives a reload, a sign-out and another device.
const obj=x=>x&&typeof x==='object'?x:{},list=x=>Object.entries(obj(x))
const solved=(s,w)=>list(obj(s).levels).filter(([k,r])=>r&&(typeof r.s==='number'?r.s&1:r.s)&&(!w||k.startsWith('w'+w+'-'))).length
export const eraWorlds=15,riftChapters=10
export function facts(read){
 const history=read('codepath-history-v1'),journey=read('codepath-journey-v1'),drills=read('codepath-drills-v1'),quest=read('codepath-quest-v1'),cases=obj(read('codepath-detective-v1')).cases,era=read('codepath-era-v1'),rift=read('codepath-rift-v1')
 const lessons=list(history).filter(([,r])=>r?.passed).length+Object.keys(obj(obj(journey).proven)).length+list(drills).filter(([,r])=>r?.passed||r?.done).length
 const adventure=solved(quest),found=list(cases).filter(([,c])=>c?.closed||c?.before).length
 const boss=Array.from({length:13},(_,i)=>!!obj(obj(quest).levels)['w'+(i+1)+'-100']?.s)
 return {
  kingdom:{windows:lessons+adventure,banners:Array.from({length:13},(_,i)=>solved(quest,i+1)>=40).filter(Boolean).length,sun:boss.filter(Boolean).length},
  archive:{books:found,lamps:[found,adventure,solved(era),solved(rift)].map(n=>n>0)},
  era:{worlds:Array.from({length:eraWorlds},(_,i)=>Math.min(1,solved(era,i+1)/100))},
  rift:{lights:solved(rift),repairs:Array.from({length:riftChapters},(_,c)=>{let k=0;for(let n=c*10+1;n<=c*10+10;n++)if(obj(obj(rift).levels)['w1-'+String(n).padStart(3,'0')]?.s&1)k++;return k>=8}).filter(Boolean).length}
 }
}
// The same facts in words, for the caption under the scene.
export function caption(realm,f,es){
 const n=(k,one,many)=>k+' '+(k===1?one:many),x=f[realm]
 if(realm==='kingdom')return es?n(x.windows,'ventana encendida','ventanas encendidas')+' · '+n(x.banners,'estandarte','estandartes'):n(x.windows,'window lit','windows lit')+' · '+n(x.banners,'banner raised','banners raised')
 if(realm==='archive'){const lamps=x.lamps.filter(Boolean).length;return es?n(x.books,'libro recuperado','libros recuperados')+' · '+lamps+' de 4 lámparas':n(x.books,'book restored','books restored')+' · '+lamps+' of 4 lamps'}
 if(realm==='era'){const done=x.worlds.filter(w=>w===1).length,begun=x.worlds.filter(w=>w>0&&w<1).length;return es?n(done,'distrito terminado','distritos terminados')+' · '+begun+' en obra':n(done,'district finished','districts finished')+' · '+begun+' being built'}
 return es?n(x.lights,'señal recuperada','señales recuperadas')+' · '+x.repairs+' de '+riftChapters+' edificios reparados':n(x.lights,'signal restored','signals restored')+' · '+x.repairs+' of '+riftChapters+' buildings repaired'
}
