// Stable order is part of the saved-progress format. Append only in a new version.
const drills = (() => {
  const rules=[]
  const add=(name,task,expression,score,ref=4)=>rules.push({name,task,expression,score,ref})
  const abs='if (x >= y) x - y else y - x'
  const small='if (x < y) x else y', big='if (x > y) x else y'
  add('Invoice','Charge x cents per unit for y units.','x * y',(x,y)=>x*y,0)
  add('Combined balance','Combine balances x and y.','x + y',(x,y)=>x+y,0)
  add('Reconciliation','Find the absolute difference between x and y.',abs,(x,y)=>Math.abs(x-y),2)
  add('Shared capacity','Two stages can process x and y items. Find the smaller capacity.',small,Math.min,2)
  add('Parallel requests','Two calls start together and take x and y ms. Find the completion time.',big,Math.max,15)
  add('Packing','Pack x items into boxes of capacity y. Count full boxes only.','x / y',(x,y)=>Math.floor(x/y),1)
  add('Paging','Find pages needed for x records with y records per page. Include a partial page.','(x + y - 1) / y',(x,y)=>Math.ceil(x/y),1)
  add('Remainders','After making full groups of y out of x items, count the leftovers.','x % y',(x,y)=>x%y,1)
  add('Rounded midpoint','Average x and y, rounding halves up.','(x + y + 1) / 2',(x,y)=>Math.round((x+y)/2),1)
  add('Excess demand','Demand is x and capacity is y. Count requests that must wait.','if (x > y) x - y else 0',(x,y)=>Math.max(x-y,0),2)
  add('Time budget','A call takes x ms out of a budget of y. Return unused time, never negative.','if (x < y) y - x else 0',(x,y)=>Math.max(y-x,0),15)
  add('Bulk discount','Charge x per unit for y units. At 10 or more units subtract one fifth of the total, rounded down.','if (y >= 10) x * y - x * y / 5 else x * y',(x,y)=>x*y-(y>=10?Math.floor(x*y/5):0),20)
  add('Two rates','Bill the first five units of x at y each. Bill extra units at double rate.','if (x <= 5) x * y else (2 * x - 5) * y',(x,y)=>y*(x+Math.max(0,x-5)),20)
  add('Transfer fee','Charge a fixed y cents plus 5% of x cents rounded up.','y + (x + 19) / 20',(x,y)=>y+Math.ceil(x/20),12)
  add('Currency conversion','Convert x using a rate of y tenths. Round to the nearest integer, halves up.','(x * y + 5) / 10',(x,y)=>Math.round(x*y/10),10)
  add('Weighted quote','Average three copies of x with one copy of y. Round down.','(3 * x + y) / 4',(x,y)=>Math.floor((3*x+y)/4),12)
  add('Square distance','Compute the squared distance from (0,0) to (x,y).','x * x + y * y',(x,y)=>x*x+y*y,1)
  add('Border','Count unit edges around a rectangle of width x and height y.','2 * (x + y)',(x,y)=>2*(x+y),0)
  add('Grid interior','Count interior grid points of a rectangle with side lengths x and y. Exclude the boundary.','(x - 1) * (y - 1)',(x,y)=>(x-1)*(y-1),1)
  add('Row addresses','A grid has 32 columns. Convert one-based row x and column y to a zero-based linear index.','(x - 1) * 32 + y - 1',(x,y)=>32*x+y-33,7)
  add('Interval sum','Sum all integers between x and y inclusive in either order.','(('+abs+') + 1) * (x + y) / 2',(x,y)=>(Math.abs(x-y)+1)*(x+y)/2,7)
  add('Pair count','Count unordered pairs of distinct positions among x + y positions.','(x + y) * (x + y - 1) / 2',(x,y)=>(x+y)*(x+y-1)/2,8)
  add('Cross team','Count pairs within each team of size x and y separately, then add the two counts.','(x * (x - 1) + y * (y - 1)) / 2',(x,y)=>(x*x-x+y*y-y)/2,8)
  add('Arithmetic series','Sum y consecutive integers starting at x.','y * (2 * x + y - 1) / 2',(x,y)=>y*x+y*(y-1)/2,4)
  add('Tile padding','Count empty cells needed to round x up to a multiple of y. Return zero for an exact fit.','(y - x % y) % y',(x,y)=>(y-x%y)%y,1)
  add('Clock distance','On a 24-hour clock find hours forward from x to y. Equal times mean zero.','(y - x + 24) % 24',(x,y)=>(y-x+24)%24,2)
  add('Shortest route','Positions x and y lie on a 24-position ring. Find the shorter circular distance.','{ val gap = '+abs+'; return if (gap > 12) 24 - gap else gap }',(x,y)=>Math.min(Math.abs(x-y),24-Math.abs(x-y)),8)
  add('Time decoding','Convert x hours and y minutes into total minutes.','60 * x + y',(x,y)=>60*x+y,1)
  add('High byte','Decode x as the high byte and y as the low byte of an unsigned integer.','256 * x + y',(x,y)=>256*x+y,32)
  add('Low byte','Decode x as the low byte and y as the high byte of an unsigned integer.','x + 256 * y',(x,y)=>x+256*y,32)
  add('Bucket routing','Combine key x and salt y using 31 times the key plus the salt. Return the remainder modulo 17.','(31 * x + y) % 17',(x,y)=>(31*x+y)%17,5)
  add('Ring buffer','Advance a cursor by y slots from zero-based slot x in a 32-slot ring.','(x + y) % 32',(x,y)=>(x+y)%32,4)
  add('Worker rounds','Each of y workers handles two jobs per round. Count rounds for x jobs.','(x + 2 * y - 1) / (2 * y)',(x,y)=>Math.ceil(x/(2*y)),28)
  add('Oversubscription','Each of x threads needs y MB. Count MB above a 64 MB limit, with zero as the minimum.','{ val n = x * y - 64; return if (n > 0) n else 0 }',(x,y)=>Math.max(0,x*y-64),28)
  add('Retry delay','There are x retries with delays y, 2y, 3y and so on. Compute the total wait.','y * x * (x + 1) / 2',(x,y)=>y*x*(x+1)/2,16)
  add('Snapshot fanout','Send x events to y listeners. One listener leaves after the first event. Count callbacks.','x * (y - 1) + 1',(x,y)=>y+(x-1)*(y-1),21)
  add('Batch receipts','Out of x payments each worth y, every third payment fails. Sum successful amounts.','(x - x / 3) * y',(x,y)=>(x-Math.floor(x/3))*y,13)
  add('Cache misses','There are x reads and every y-th read misses. Each miss costs 10 units and each hit costs 1. Compute total cost.','x + 9 * (x / y)',(x,y)=>x+9*Math.floor(x/y),1)
  add('Shard replicas','Distribute x records evenly over y shards. Allocate equal space for every shard and count total slots needed.','((x + y - 1) / y) * y',(x,y)=>Math.ceil(x/y)*y,4)
  add('Lock order','Encode a pair of lock IDs as the smaller ID times 32 plus the larger ID.','if (x < y) x * 32 + y else y * 32 + x',(x,y)=>Math.min(x,y)*32+Math.max(x,y),19)
  const gcd=(a,b)=>b?gcd(b,a%b):a
  const euclid='var a = x; var b = y; while (b != 0) { val r = a % b; a = b; b = r }'
  add('Common stride','Find the greatest common divisor of x and y.','{ '+euclid+'; return a }',gcd)
  add('Synchronized timers','Two timers repeat every x and y ticks. Find their first positive shared tick.','{ '+euclid+'; return x / a * y }',(x,y)=>x*y/gcd(x,y))
  add('Binary width','Count bits needed to represent the positive product of x and y.','{ var v = x * y; var k = 0; while (v > 0) { k++; v /= 2 }; return k }',(x,y)=>(x*y).toString(2).length)
  add('Set bits','Count the ones in the binary representation of x + y.','{ var v = x + y; var k = 0; while (v > 0) { k += v % 2; v /= 2 }; return k }',(x,y)=>(x+y).toString(2).split('1').length-1)
  add('Digit sum','Sum the decimal digits of x times y.','{ var v = x * y; var k = 0; while (v > 0) { k += v % 10; v /= 10 }; return k }',(x,y)=>[...String(x*y)].reduce((s,c)=>s+Number(c),0))
  add('Reverse digits','Reverse the decimal digits of x times y. Ignore leading zeroes in the result.','{ var v = x * y; var k = 0; while (v > 0) { k = 10 * k + v % 10; v /= 10 }; return k }',(x,y)=>Number([...String(x*y)].reverse().join('')))
  add('Square root','Find the largest integer whose square is at most x times y.','{ var k = 0; while ((k + 1) * (k + 1) <= x * y) k++; return k }',(x,y)=>Math.floor(Math.sqrt(x*y)),7)
  add('Common factors','Count positive integers that divide both x and y.','{ var k = 0; for (i in 1..x) { if (x % i == 0 && y % i == 0) k++ }; return k }',(x,y)=>Array.from({length:x},(_,i)=>i+1).filter(i=>!(x%i||y%i)).length)
  add('Double until ready','Count how often x must double to reach or exceed y.','{ var a = x; var k = 0; while (a < y) { a *= 2; k++ }; return k }',(x,y)=>Math.max(0,Math.ceil(Math.log2(y/x))),7)
  add('Polynomial checksum','Start at x. Repeat y times, multiplying by 3 and adding 1. Reduce modulo 97 after every update.','{ var a = x; for (i in 1..y) a = (3 * a + 1) % 97; return a }',(x,y)=>Array.from({length:y}).reduce(a=>(3*a+1)%97,x))
  const filters=[
    ['All rows','Keep every row.','true',()=>true],
    ['Even tags','Keep rows with an even tag, including zero.','tag % 2 == 0',t=>t%2===0],
    ['Priority','Keep rows with tag 2 or 3.','tag >= 2',t=>t>=2],
    ['Changes','Keep the first row and each row whose tag differs from the preceding input row.','tag != prior', (t,p)=>t!==p],
    ['Rising tags','Skip the first row. Keep rows whose tag is greater than the preceding input tag.','prior >= 0 && tag > prior',(t,p)=>p>=0&&t>p]
  ]
  const sum=a=>a.reduce((s,v)=>s+v,0)
  const reports=[
    ['Total','Print the sum of retained scores.','Accumulate each accepted score.','answer += v',sum],
    ['Peak','Print the largest retained score.','Track a running maximum.','if (seen == 0 || v > answer) answer = v',a=>Math.max(...a)],
    ['Minimum','Print the smallest retained score.','Initialize from the first retained score.','if (seen == 0 || v < answer) answer = v',a=>Math.min(...a)],
    ['Mean','Print the average retained score rounded down.','Divide by the number kept only after the loop.','answer += v',a=>Math.floor(sum(a)/a.length),'if (seen > 0) answer /= seen'],
    ['Spread','Print the maximum retained score minus the minimum.','Update both bounds on every accepted row.','if (seen == 0 || v > hi) hi = v; if (seen == 0 || v < lo) lo = v; answer = hi - lo',a=>Math.max(...a)-Math.min(...a)],
    ['Weighted total','Multiply each retained score by its one-based position among retained rows. Print the sum.','Skipped rows do not increase the weight.','answer += v * (seen + 1)',a=>sum(a.map((v,i)=>v*(i+1)))],
    ['Alternating balance','Add the first retained score, subtract the second and keep alternating. Print the resulting balance.','Use the parity of the retained count before incrementing it.','if (seen % 2 == 0) answer += v else answer -= v',a=>sum(a.map((v,i)=>i%2?-v:v))],
    ['Total ascent','Between consecutive retained scores, add only positive increases. Print the total increase.','Compare with the last accepted score and ignore decreases.','if (seen > 0 && v > last) answer += v - last; last = v',a=>sum(a.slice(1).map((v,i)=>Math.max(0,v-a[i])))]
  ]
  const items=[]
  for(let m=0;m<reports.length;m++)for(let f=0;f<filters.length;f++)for(let k=0;k<rules.length;k++){
    const id=items.length+1,rule=rules[k],filter=filters[f],report=reports[m]
    const depth=Number(k>=10)+Number(k>=40)+Number(m>=3)+Number(f>=3)
    items.push({id,k,f,m,rule,filter,report,title:[rule.name,filter[0],report[0]].join(' · '),level:depth<2?'Easy':depth<3?'Medium':'Hard',time:10+depth*5})
  }
  // All drills use the same wire format. Separate the oracle from the interpreter.
  function expected(item,rows){
    const values=rows.filter((r,i)=>item.filter[3](r[2],rows[i-1]?.[2]??-1)).map(([x,y])=>item.rule.score(x,y))
    return values.length?item.report[4](values):0
  }
  function fixtures(item,privateCases=false){
    let seed=item.id+(privateCases?700001:31)
    function random(){seed=seed*16807%2147483647;return 1+seed%24}
    const row=t=>[random(),random(),t]
    const sets=privateCases?[[0,3,2,3,0,1],[3,2,2,1,1],[0,2,0,2],[1,0,3,3,0,2]].map(tags=>tags.map(row)):
      [[0,2,2,3,0].map(row),[],[[4,4,1]],[[1,24,0],[24,1,3],[6,9,2],[2,12,3]], [2,2,2].map(row)]
    // Include a nonzero counterexample so a blank accumulator can never pass.
    if(!sets.some(rows=>expected(item,rows)!==0)){
      let low=[1,1],high=[1,1]
      for(let x=1;x<=24;x++)for(let y=1;y<=24;y++){
        if(item.rule.score(x,y)<item.rule.score(...low))low=[x,y]
        if(item.rule.score(x,y)>item.rule.score(...high))high=[x,y]
      }
      // For minimum and alternating totals isolate a single large score.
      sets.push(item.m===4||item.m===7?[[...low,0],[...low,2],[...high,3],[...high,0]]:
        item.f===4?[[...low,0],[...high,2]]:[[...high,2]])
    }
    return sets.map(rows=>[[rows.length,...rows.flat()].join('\n'),String(expected(item,rows))])
  }
  function code(item,solved=false){
    const body=solved?item.rule.expression:'0 // TODO 1'
    const gate=solved?item.filter[2]:'false'
    const update=solved?item.report[3].split('; ').join('\n            '):'// TODO 3'
    return `fun score(x: Int, y: Int): Int ${body.startsWith('{')?'':'= '}${body}

fun main() {
    val n = readln().toInt()
    var answer = 0
    var seen = 0
    var prior = -1${item.m===4?'\n    var lo = 0\n    var hi = 0':item.m===7?'\n    var last = 0':''}
    for (i in 0 until n) {
        val x = readln().toInt()
        val y = readln().toInt()
        val tag = readln().toInt()
        if (${gate}) { // TODO 2
            val v = score(x, y)
            ${update}
            seen++
        }
        prior = tag
    }
    ${solved?item.report[5]||'':item.m===3?'// TODO: finish mean':''}
    println(answer)
}`
  }
  return {items,filters,reports,rules,fixtures,code,expected}
})()
