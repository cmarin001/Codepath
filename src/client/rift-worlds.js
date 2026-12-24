export const files={1:async()=>{const [a,b]=await Promise.all([import('./rift-w1.js'),import('./rift-w1b.js')]);return [...a.first,...b.second]}}
export const load=async w=>(await files[w]()).map((r,i)=>({id:'w'+w+'-'+String(i+1).padStart(3,'0'),world:w,n:i+1,mode:r[0],kind:r[1],title:r[2],story:r[3],learn:r[4],data:r[5]}))
