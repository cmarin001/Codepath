// Night shift, volumes 13 to 15: orders that change the records, build the database or walk it with a cursor.
// Each try runs inside a transaction that is undone, so the evidence is always the same. detective-db.js compares what
// the learner's order leaves behind (sees) with what ours leaves, on the file and on a slightly different one.
export const repairs=[
 ['kitchen','The corrected page|La página corregida','INSERT, UPDATE and DELETE|INSERT, UPDATE y DELETE',
  'Rain washed the kitchen register. Some lines are wrong, some are missing and some never belonged there.|La lluvia lavó el registro de la cocina. Unas líneas están mal, otras faltan y otras nunca debieron estar.',
  'Sol reads the page aloud. Nobody has to correct a single line.|Sol lee la página en voz alta. Nadie tiene que corregir una sola línea.',
  'Corrected lines|Líneas corregidas','row put fix raise wipe orphan'],
 ['vault','The new shelves|Los estantes nuevos','Managing the database|Administrar la base de datos',
  'The old vault kept everything in one heap. Elias wants shelves, labels and doors that close.|La bóveda vieja guardaba todo en un montón. Elias quiere estantes, etiquetas y puertas que cierren.',
  'Each shelf has a label and each door a key. Elias finds a file with the light off.|Cada estante tiene una etiqueta y cada puerta una llave. Elias encuentra un expediente con la luz apagada.',
  'Shelf labels|Etiquetas de estante','make column index rule view grant'],
 ['theatre','One line at a time|Una línea a la vez','Cursors|Cursores',
  'The prompter lost the script and can only read one line at a time. The play starts in an hour.|Quien apunta la obra perdió el guion y solo puede leer una línea a la vez. La función empieza en una hora.',
  'The last line arrives on time. The whole theatre answers it.|La última línea llega a tiempo. Todo el teatro le responde.',
  'Script lines|Líneas del guion','peek jump walk stop current gap']
]
// What the database of these volumes has besides the three registers.
export const extras={1:"do $$ begin create role clerk; exception when duplicate_object then null; end $$;",2:'create table tally(ticket integer, amount integer);'}

const quiet=(...orders)=>'do $$ begin\n'+orders.map(s=>'begin '+s+'; exception when integrity_constraint_violation then null; end;').join('\n')+'\nend $$'
const walk=(order,vars,body)=>'do $$\ndeclare\n  c cursor for select * from logs where gate = '+order+' order by minute_no, ticket;\n  r record;\n'+vars+'begin\n  open c;\n  loop\n    fetch c into r;\n    exit when not found;\n'+body+'  end loop;\n  close c;\nend $$'

export function repair(key,{gate:g,base:b,start:m}){
 const f='gate = '+g,few=g%2+2,far=g%3+3,limit=5*b+60
 const task=(en,es,answer,sees,hints,more)=>({ask:'Gate '+g+'. '+en+'|Puesto '+g+'. '+es,answer,sees,hints,...more})
 const all=c=>'select ticket, '+c+' from logs order by ticket',tally='select ticket, amount from tally order by ticket'
 const loop='FETCH c INTO r; EXIT WHEN NOT FOUND;',cursor={must:'\\bfetch\\b|\\bfor\\s+\\w+\\s+in\\b'}
 const starter='do $$\ndeclare\n  c cursor for select * from logs where '+f+' order by minute_no, ticket;\n  r record;\nbegin\n  open c;\n  loop\n    fetch c into r;\n    exit when not found;\n    -- ?\n  end loop;\n  close c;\nend $$;'
 switch(key){
 // ---- changing rows
 case 'row':{const k=g%9+1;return task('It needs a night clerk. Add one row to roster: badge '+(100000+g)+", name 'Gate "+g+"', watch 'night', sector "+k+'.','Necesita a alguien de noche. Agrega una fila a roster: badge '+(100000+g)+", name 'Gate "+g+"', watch 'night', sector "+k+'.',
  'insert into roster (badge, name, watch, sector) values ('+(100000+g)+", 'Gate "+g+"', 'night', "+k+')','select badge, name, watch, sector from roster order by badge desc',['INSERT INTO roster (badge, name, watch, sector)','VALUES (…, …, …, …)'])}
 case 'put':return task("The unsigned reading (note is NULL) has no receipt. Add it to receipts: its ticket, and the token 'FOUND-"+g+"'. Take the ticket from logs.","La lectura sin firma (note es NULL) no tiene recibo. Agrégalo a receipts: su ticket y el token 'FOUND-"+g+"'. Toma el ticket de logs.",
  "insert into receipts select ticket, 'FOUND-"+g+"' from logs where "+f+' and note is null','select ticket, token from receipts order by token, ticket',['INSERT can take its rows from a SELECT.|INSERT puede tomar sus filas de un SELECT.',"INSERT INTO receipts SELECT ticket, '…' FROM logs WHERE …"])
 case 'fix':return task("Someone checked the unsigned reading. Put 'checked' in note where it is NULL, only at this gate.","Alguien revisó la lectura sin firma. Pon 'checked' en note donde sea NULL, solo en este puesto.",
  "update logs set note = 'checked' where "+f+' and note is null',all('note'),["UPDATE logs SET note = '…'",'WHERE '+f+' AND note IS NULL'])
 case 'raise':return task('The scale read 5 units too few when a load was over '+(b+29)+'. Add 5 to those readings, only at this gate.','La balanza marcó 5 unidades de menos cuando la carga pasaba de '+(b+29)+'. Suma 5 a esas lecturas, solo en este puesto.',
  'update logs set units = units + 5 where '+f+' and units > '+(b+29),all('units'),['SET units = units + 5','WHERE '+f+' AND units > …'])
 case 'wipe':return task('The clock broke after minute '+(m+8)+'. Delete the later readings of this gate and leave the rest.','El reloj se dañó después del minuto '+(m+8)+'. Borra las lecturas posteriores de este puesto y deja las demás.',
  'delete from logs where '+f+' and minute_no > '+(m+8),all('minute_no'),['Try the condition first with SELECT.|Prueba primero la condición con SELECT.','DELETE FROM logs WHERE '+f+' AND minute_no > …'])
 case 'orphan':return task('Delete the readings of this gate whose ticket is not in receipts.','Borra las lecturas de este puesto cuyo ticket no está en receipts.',
  'delete from logs where '+f+' and not exists (select 1 from receipts p where p.ticket = logs.ticket)',all('badge'),['A DELETE accepts a subquery in its WHERE.|Un DELETE acepta una subconsulta en su WHERE.','AND NOT EXISTS (SELECT 1 FROM receipts p WHERE p.ticket = logs.ticket)'])
 // ---- the database itself
 case 'make':return task('It needs a shelf for returns. Create the table returns_'+g+": ticket integer, primary key; badge integer, never NULL; reason varchar(40), 'unknown' by default.",'Necesita un estante de devoluciones. Crea la tabla returns_'+g+": ticket integer, clave primaria; badge integer, nunca NULL; reason varchar(40), 'unknown' por defecto.",
  'create table returns_'+g+" (ticket integer primary key, badge integer not null, reason varchar(40) default 'unknown')",'select ticket, badge, reason from returns_'+g+' order by ticket, badge',['ticket integer PRIMARY KEY, badge integer NOT NULL',"reason varchar(40) DEFAULT '…'"],
  {then:quiet(...['1, 5','1, 6','2, null','3, 7'].map(v=>'insert into returns_'+g+' (ticket, badge) values ('+v+')'))})
 case 'column':return task('We want to mark the readings we have seen. Add to logs a boolean column called seen_'+g+' that is false by default.','Queremos marcar las lecturas que ya vimos. Agrega a logs una columna booleana llamada seen_'+g+' que sea false por defecto.',
  'alter table logs add column seen_'+g+' boolean default false','select ticket, seen_'+g+' from logs order by ticket',['ALTER TABLE logs ADD COLUMN …','boolean DEFAULT false'],{then:quiet('insert into logs (ticket) values (900000001)')})
 case 'index':{const [t,c,u]=[['logs','gate, minute_no'],['logs','badge'],['receipts','token',1],['roster','watch, sector']][g%4],name=t+'_'+g
  return task('Searches are slow. Create '+(u?'a unique index':'an index')+' called '+name+' on '+t+' ('+c+').'+(u?' Unique also forbids two equal tokens.':''),'Las búsquedas van lentas. Crea un índice'+(u?' único':'')+' llamado '+name+' en '+t+' ('+c+').'+(u?' Único también prohíbe dos token iguales.':''),
   'create '+(u?'unique ':'')+'index '+name+' on '+t+' ('+c+')',"select indexname, substring(indexdef from '\\((.*)\\)') as columns, indexdef like '%UNIQUE%' as is_unique from pg_indexes where tablename = '"+t+"' order by 1",['CREATE'+(u?' UNIQUE':'')+' INDEX … ON …','The order of the columns matters.|El orden de las columnas importa.'])}
 case 'rule':{const [c,test,good,bad]=[['units','units is 0 or more|units sea 0 o más',0,-1],['minute_no','minute_no goes from 0 to 1440|minute_no vaya de 0 a 1440',1440,1441],['units','units is less than 1000|units sea menor que 1000',999,1000]][g%3],says=test.split('|')
  return task('A machine wrote impossible numbers. Add to logs the constraint sane_'+g+', which checks that '+says[0]+'.','Una máquina escribió números imposibles. Agrega a logs la restricción sane_'+g+', que comprueba que '+says[1]+'.',
   'alter table logs add constraint sane_'+g+' check ('+[ 'units >= 0','minute_no between 0 and 1440','units < 1000'][g%3]+')',"select l.ticket, (select count(*) from pg_constraint where conname = 'sane_"+g+"') as rules from logs l where ticket > 900000000 order by 1",['ALTER TABLE logs ADD CONSTRAINT … CHECK (…)','The condition says what is allowed, not what is wrong.|La condición dice lo que se permite, no lo que está mal.'],
   {then:quiet('insert into logs (ticket, '+c+') values (900000001, '+good+')','insert into logs (ticket, '+c+') values (900000002, '+bad+')')})}
 case 'view':return task('Every night someone asks for the same sum. Create the view loads_'+g+' with badge and total: the sum of units of each badge at this gate.','Cada noche alguien pide la misma suma. Crea la vista loads_'+g+' con badge y total: la suma de units de cada placa en este puesto.',
  'create view loads_'+g+' as select badge, sum(units) as total from logs where '+f+' group by badge','select badge, total from loads_'+g+' order by badge',['CREATE VIEW loads_'+g+' AS SELECT …','sum(units) AS total … GROUP BY badge'],{then:'insert into logs (ticket, gate, badge, units) values (900000001, '+g+', 5, 41), (900000002, 0, 5, 9)'})
 case 'grant':{const [t,r]=[['logs','select'],['receipts','select, insert'],['roster','select, update'],['logs','insert']][g%4]
  return task('The role clerk works here and cannot do anything yet. Give it only this on '+t+': '+r.toUpperCase()+'.','El rol clerk trabaja aquí y todavía no puede hacer nada. Dale solo esto sobre '+t+': '+r.toUpperCase()+'.',
   'grant '+r+' on '+t+' to clerk',"select t as table_name, p as permission, has_table_privilege('clerk', t, p) as allowed from unnest(array['logs','receipts','roster']) t, unnest(array['select','insert','update','delete']) p order by 1, 2",['GRANT … ON … TO …','Give nothing extra. Less permission is less risk.|No des nada de más. Menos permiso es menos riesgo.'])}
 // ---- cursors
 case 'peek':return task('With a cursor over badge and units, from most to fewest units, FETCH only the first '+few+' rows.','Con un cursor sobre badge y units, de más a menos units, trae con FETCH solo las primeras '+few+' filas.',
  'declare c cursor for select badge, units from logs where '+f+' order by units desc;\nfetch '+few+' from c','',['DECLARE c CURSOR FOR SELECT …;','FETCH '+few+' FROM c;'],{must:'\\bfetch\\b',ordered:true})
 case 'jump':return task('With a scroll cursor over badge and units, from most to fewest units, jump straight to row '+far+' and return only that one.','Con un cursor scroll sobre badge y units, de más a menos units, salta directo a la fila '+far+' y devuelve solo esa.',
  'declare c scroll cursor for select badge, units from logs where '+f+' order by units desc;\nfetch absolute '+far+' from c','',['DECLARE c SCROLL CURSOR FOR SELECT …;','FETCH ABSOLUTE '+far+' FROM c;'],{must:'\\bfetch\\b',ordered:true})
 case 'walk':return task('Walk its readings by minute_no and ticket. For each one, write in tally its ticket and the units added up so far.','Recorre sus lecturas por minute_no y ticket. Por cada una, escribe en tally su ticket y las units sumadas hasta ahí.',
  walk(g,'  t integer := 0;\n','    t := t + r.units;\n    insert into tally values (r.ticket, t);\n'),tally,[loop,'t := t + r.units;'],{...cursor,starter})
 case 'stop':return task('Walk its readings by minute_no and ticket, writing in tally the ticket and the units added up so far. Stop after the first sum over '+limit+'.','Recorre sus lecturas por minute_no y ticket, y escribe en tally el ticket y las units sumadas hasta ahí. Para después de la primera suma mayor que '+limit+'.',
  walk(g,'  t integer := 0;\n','    t := t + r.units;\n    insert into tally values (r.ticket, t);\n    exit when t > '+limit+';\n'),tally,['A cursor can stop early. That is one good reason to use one.|Un cursor puede parar antes. Es una buena razón para usarlo.','EXIT WHEN t > …; after the INSERT.|EXIT WHEN t > …; después del INSERT.'],{...cursor,starter})
 case 'current':return task("Walk its readings. When units is over "+(b+19)+", put 'heavy' in note of the row under the cursor, with WHERE CURRENT OF.","Recorre sus lecturas. Cuando units pase de "+(b+19)+", pon 'heavy' en note de la fila donde está el cursor, con WHERE CURRENT OF.",
  'do $$\ndeclare\n  c cursor for select * from logs where '+f+';\n  r record;\nbegin\n  open c;\n  loop\n    fetch c into r;\n    exit when not found;\n    if r.units > '+(b+19)+" then\n      update logs set note = 'heavy' where current of c;\n    end if;\n  end loop;\n  close c;\nend $$",all('note'),['IF r.units > … THEN … END IF;',"UPDATE logs SET note = 'heavy' WHERE CURRENT OF c;"],{must:'\\bcurrent\\s+of\\b',starter:starter.replace(' order by minute_no, ticket','')})
 case 'gap':return task('Walk its readings by minute_no and ticket. For each one, write in tally its ticket and the minutes since the one before. The first one gets 0.','Recorre sus lecturas por minute_no y ticket. Por cada una, escribe en tally su ticket y los minutos desde la anterior. La primera lleva 0.',
  walk(g,'  before integer;\n','    insert into tally values (r.ticket, r.minute_no - coalesce(before, r.minute_no));\n    before := r.minute_no;\n'),tally,['Keep the last minute in a variable.|Guarda el último minuto en una variable.','COALESCE(before, r.minute_no) is the minute itself the first time.|COALESCE(before, r.minute_no) es el mismo minuto la primera vez.'],{...cursor,starter})
 }
}
