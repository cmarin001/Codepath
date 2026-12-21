function landscape(){
let c=document.querySelector('canvas'),g=c.getContext('2d'),seed=435;
function r(){seed=seed*16807%2147483647;return seed/2147483647}
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
for(let [x,y,w] of [[36,53,35],[102,20,27],[151,41,34],[256,26,38],[76,37,12],[294,14,14]]){
for(let i=0;i<w;i++){let h=Math.floor((Math.sin(i/w*3.14)*.47+Math.max(0,1-Math.abs(i/w-.57)*4)*.65)*w*.28);rect(x+i,y-h,1,h+1,'#ffffffdf')}}
for(let i=0;i<25;i++){let x=r()*320,y=r()*60;rect(x,y,1,1,'#fff');if(i%5==0){rect(x-1,y,3,1,'white');rect(x,y-2,1,5,'white')}}
function mountain(x,y,w,col,shade){
let noise=0;for(let i=-w;i<w;i++){noise=noise*.73+r()*2-1;let t=y+Math.abs(i)*.88+noise;rect(x+i,t,1,120,i>noise*3?shade:col);if(Math.abs(i)<12+r()*4)rect(x+i,t,1,Math.max(0,9-Math.abs(i)*.62+r()*3),i>0?'#ded6ff':'#faf8ff')}}
for(let a of [[45,86,39],[94,65,44],[138,53,58],[182,66,44],[275,58,59],[305,40,65]])mountain(...a,'#c9bbfa','#b4a2f5')
mountain(115,39,77,'#b59bf9','#987dee');mountain(161,61,63,'#ae94f6','#876be0')
function pine(x,y,h,a,b){rect(x-1,y-h,2,h,b);for(let i=0;i<h*.88;i++){let w=Math.floor(i*.23*(.7+(i%(h/4))/h*1.55));rect(x-w,y-h+i,w+1,1,a);rect(x,y-h+i,w+1,1,b)}}
for(let x=0;x<320;x+=2)pine(x,109-12*Math.sin(x*.03),8+r()*17,'#9075de','#8870d7')
for(let x=0;x<320;x++){
let y=110-54*Math.exp(-(((x-238)/72)**2))+1.8*Math.sin(x*.12)+r()*1.5
rect(x,y,1,90,'#8260da');rect(x,y,1,7+r()*6,'#ae83ff');rect(x,y,1,2+r()*2,'#d6b1ff')
for(let k=0;k<3;k++)rect(x,y+13+r()*50,2,2,'#966bee')}
for(let [x,y,h] of [[178,80,21],[187,76,31],[196,70,17],[268,69,19],[281,80,34],[305,85,50],[140,101,21],[130,105,32]])pine(x,y,h,'#5543ac','#352681')
let pole=235;rect(pole,20,2,37,'#34255e');rect(pole-1,18,4,3,'#52358d')
for(let i=0;i<27;i++){let y=22+Math.floor(2*Math.sin(i*.24));rect(pole+2+i,y,1,15-Math.max(0,5-Math.abs(i-21)),i<14?'#7239f4':'#5423cb');rect(pole+2+i,y,1,1,'#a274ff')}
for(let y=56;y<120;y++){let t=y-56,x=235-1.36*t+Math.sin(t*.16)*(5+t*.46),w=2+t*.19;rect(x-w-2,y,w*2+4,1,'#ac75dd');rect(x-w,y,w*2,1,'#ffdfbb');rect(x-w,y,2+r()*3,1,'#fff2ca');if(r()<.55)rect(x+r()*w,y,3,1,'#eab19f')}
for(let side of [0,1])for(let i=0;i<158;i++){let x=side?320-i:i,y=side?78+i*.47:87+i*.24+Math.sin(i*.06)*5;rect(x,y,1,60,'#493091');rect(x,y,1,4+r()*6,'#6949bb');if(i%7==0)pine(x,y+7,8+r()*(side?54:32)*(1-i/158),'#463398','#30216c');if(r()<.4)rect(x,y+5+r()*14,2,2,r()<.5?'#efacff':'#9974ff')}
}
