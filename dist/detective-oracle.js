// Oracle syntax for the Oracle cases, run by the same PostgreSQL that runs the others.
// shortcut: only what the cases teach is translated (blocks, functions, procedures, triggers, synonyms, packages without
// package variables, and cursors with their %found and %rowtype). For anything else the page offers the real Oracle database.
const keywords=new Set('if elsif while return values select insert update delete raise execute null commit rollback exit continue end begin case when for in and or not exists into set with loop then else open close fetch declare call perform exception'.split(' '))
const place=/(^|;|\bbegin\b|\bthen\b|\belse\b|\bloop\b)(\s*)([a-z_][\w$#.]*)(?=\s*[(;])/gi

// Strings become numbered marks so that no rule below can touch their content. Comments disappear.
function mask(sql){
 const strings=[]
 const code=sql.replace(/'(?:[^']|'')*'|--[^\n]*|\/\*[\s\S]*?\*\//g,x=>x[0]==="'"?'\u0001'+(strings.push(x)-1)+'\u0001':' ')
 return [code,text=>text.replace(/\u0001(\d+)\u0001/g,(_,i)=>strings[i])]
}
const types=s=>s.replace(/\bvarchar2\s*\(\s*(\d+)(?:\s+(?:char|byte))?\s*\)/gi,'varchar($1)').replace(/\bvarchar2\b/gi,'varchar').replace(/\bnumber\b/gi,'numeric').replace(/\bpls_integer\b/gi,'integer')
const cursors=s=>s.replace(/\bcursor\s+(\w+)\s*(\([^)]*\))?\s+is\b/gi,'$1 cursor$2 for').replace(/\b\w+%rowtype\b/gi,'record').replace(/\b\w+%notfound\b/gi,'not found').replace(/\b\w+%found\b/gi,'found')
const words=s=>cursors(types(s)).replace(/\bnvl\s*\(/gi,'coalesce(').replace(/\bsysdate\b/gi,'localtimestamp(0)').replace(/\bminus\b/gi,'except')
function body(s){
 return words(s).replace(/:(new|old)\./gi,'$1.')
  .replace(/\bdbms_output\s*\.\s*put_line\s*(?=\()/gi,"raise notice '%', ")
  .replace(/\braise_application_error\s*\(\s*-?\s*\d+\s*,/gi,"raise exception '%', (")
  .replace(/\bexecute\s+immediate\b/gi,'execute')
  .replace(/\bselect\b([^;]*?)\binto\b(?!\s+strict)/gi,'select$1into strict')
  .replace(/\b(inserting|updating|deleting)\b/gi,x=>"(tg_op = '"+{inserting:'INSERT',updating:'UPDATE',deleting:'DELETE'}[x.toLowerCase()]+"')")
  .replace(place,(all,before,gap,name,at,whole)=>keywords.has(name.toLowerCase())?all:before+gap+'call '+name+(/^\s*;/.test(whole.slice(at+all.length))?'()':''))
}
// "for r in (select ...)" declares r by itself in Oracle. PostgreSQL wants to see it declared.
const loops=s=>[...new Set([...s.matchAll(/\bfor\s+(\w+)\s+in\b([\s\S]*?)\bloop\b/gi)].filter(m=>!m[2].includes('..')).map(m=>m[1].toLowerCase()))].map(n=>n+' record; ').join('')
function block(declared,code){
 const inside=code.replace(/\bend\b\s*[\w$#]*\s*;?\s*$/i,'')
 return 'declare '+loops(code)+words(declared)+' '+body(inside)+' end'
}
const params=s=>(s||'').trim().replace(/^\(|\)$/g,'').split(',').map(p=>p.trim()).filter(Boolean).map(p=>types(p.replace(/^(\w+)\s+in\s+out\s+/i,'inout $1 ').replace(/^(\w+)\s+out\s+/i,'out $1 ').replace(/^(\w+)\s+in\s+/i,'$1 '))).join(', ')
const routine=/^(function|procedure)\s+([\w$#.]+)\s*(\([^)]*\))?\s*(?:return\s+([\w%.]+(?:\s*\([^)]*\))?))?\s*(?:deterministic\s*)?\b(?:is|as)\b([\s\S]*?)(\bbegin\b[\s\S]*)$/i
function makeRoutine(text,schema){
 const m=text.trim().match(routine)
 if(!m)throw Error('oracle:routine')
 const [,kind,name,args,result,declared,code]=m,full=(schema?schema+'.':'')+name,isF=/^f/i.test(kind)
 if(isF!==!!result)throw Error('oracle:return')
 return ['drop '+kind+' if exists '+full,'create '+kind+' '+full+'('+params(args)+')'+(isF?' returns '+types(result):'')+' language plpgsql '+(schema?'set search_path to '+schema+', public ':'')+'as $ora$ '+block(declared,code)+' $ora$']
}
// One "function ... end;" or "procedure ... end;" after another, counting what opens and closes.
function pieces(text){
 const out=[],words=/\b(end\s+(?:if|loop|case)|end|begin|if|loop|case|function|procedure)\b/gi
 let start=-1,depth=0,m
 while((m=words.exec(text))){
  const w=m[1].toLowerCase()
  if(/^(function|procedure)$/.test(w)){if(start<0)start=m.index}
  else if(w.startsWith('end')){depth--;if(!depth&&start>=0){const stop=text.indexOf(';',m.index);if(stop<0)break;out.push(text.slice(start,stop+1));start=-1;words.lastIndex=stop+1}else if(depth<0)break}
  else if(start>=0)depth++
 }
 if(start>=0)throw Error('oracle:end')
 return out
}
function one(code){
 const s=code.trim();let m
 if((m=s.match(/^create\s+(?:or\s+replace\s+)?(?:public\s+)?synonym\s+(\w+)\s+for\s+([\w.]+)$/i)))
  return ['drop view if exists '+m[1],'create view '+m[1]+' as select * from '+m[2],"delete from user_synonyms where synonym_name = '"+m[1].toUpperCase()+"'","insert into user_synonyms values ('"+m[1].toUpperCase()+"', '"+m[2].toUpperCase()+"')"]
 if((m=s.match(/^drop\s+(?:public\s+)?synonym\s+(\w+)$/i)))return ['drop view '+m[1],"delete from user_synonyms where synonym_name = '"+m[1].toUpperCase()+"'"]
 if((m=s.match(/^drop\s+package\s+(?:body\s+)?(\w+)$/i)))return ['drop schema '+own(m[1])+' cascade']
 if((m=s.match(/^create\s+(?:or\s+replace\s+)?((?:function|procedure)\b[\s\S]*)$/i)))return makeRoutine(m[1])
 if((m=s.match(/^create\s+(?:or\s+replace\s+)?trigger\s+(\w+)\s+((?:before|after)\b[\s\S]*?\bon\s+[\w.]+)\s*(for\s+each\s+row)?\s*(?:when\s*(\([\s\S]*?\)))?\s*(?:declare\b([\s\S]*?))?(\bbegin\b[\s\S]*)$/i))){
  const [,name,when,row,only,declared='',code]=m
  return ['create or replace function '+name+'_fire() returns trigger language plpgsql as $ora$ '+block(declared,code).replace(/ end$/,row?' return coalesce(new, old); end':' return null; end')+' $ora$',
   'create or replace trigger '+name+' '+when+' '+(row||'for each statement')+(only?' when '+only:'')+' execute function '+name+'_fire()']
 }
 if((m=s.match(/^create\s+(?:or\s+replace\s+)?package\s+body\s+(\w+)\s+(?:is|as)\b([\s\S]*)$/i))){
  const list=pieces(m[2])
  if(!list.length)throw Error('oracle:package')
  return list.flatMap(x=>makeRoutine(x,own(m[1])))
 }
 if((m=s.match(/^create\s+(?:or\s+replace\s+)?package\s+(\w+)\s+(?:is|as)\b/i)))return ['drop schema if exists '+own(m[1])+' cascade','create schema '+m[1]]
 if((m=s.match(/^(?:declare\b([\s\S]*?))?(\bbegin\b[\s\S]*)$/i)))return ['do $ora$ '+block(m[1]||'',m[2])+' $ora$']
 if((m=s.match(/^exec(?:ute)?\s+([\s\S]+)$/i)))return ['call '+words(m[1])+(m[1].includes('(')?'':'()')]
 return [words(s)]
}
function own(name){if(/^(public|information_schema|pg_\w*)$/i.test(name))throw Error('oracle:package');return name}
// In Oracle a program ends with a line that holds only "/". Everything else ends with ";".
export function translate(sql){
 const [code,back]=mask(sql.replace(/\r/g,'')),out=[]
 let rest=code
 while((rest=rest.replace(/^[\s;]*(?:\/[ \t]*(?=\n|$)[\s;]*)*/,''))){
  const program=/^(?:create\s+(?:or\s+replace\s+)?(?:trigger|function|procedure|package)\b|declare\b|begin\b)/i.test(rest)
  const stop=rest.search(program?/\n[ \t]*\/[ \t]*(?=\n|$)/:/;/)
  const s=stop<0?rest:rest.slice(0,stop)
  rest=stop<0?'':rest.slice(stop+1)
  out.push(...one(s).map(back))
 }
 return out
}
export const prelude=['create table dual(dummy varchar(1))',"insert into dual values ('X')",'create table user_synonyms(synonym_name varchar(128), table_name varchar(128))']
