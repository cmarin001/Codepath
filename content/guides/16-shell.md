# CLI vs GUI
A graphical interface shows options to click. A command line waits for words you know. | Una interfaz gráfica muestra opciones para pulsar. Una línea de comandos espera palabras que conoces.
Commands can be saved, repeated on a hundred servers and sent to a colleague. Clicks cannot. | Los comandos se guardan, se repiten en cien servidores y se envían a un colega. Los clics no.
! Pasting a command from the internet without reading it, above all with sudo. | Pegar un comando de internet sin leerlo, sobre todo con sudo.
? You must do the same change on 40 servers. What do you use? | Debes hacer el mismo cambio en 40 servidores. ¿Qué usas?
+ A command in a script | Un comando en un script
- Forty windows | Cuarenta ventanas
- A screenshot | Una captura de pantalla
= A command does exactly the same each time. | Un comando hace exactamente lo mismo cada vez.

# What is Bash?
A shell: the program that reads your commands and starts others. A script is a file with those commands. | Una terminal (shell): el programa que lee tus comandos y arranca otros. Un script es un archivo con esos comandos.
It is on almost every Linux server, in CI and in most containers. Its settings live in ~/.bashrc. | Está en casi todo servidor Linux, en CI y en muchos contenedores. Su configuración vive en ~/.bashrc.
>sh
echo "Hello from $BASH_VERSION" | cut -c1-10    # Hello from
type cd                                          # cd is a shell builtin
<
! Writing long programs in it. Beyond a hundred lines another language is usually clearer. | Escribir programas largos con ella. Más allá de cien líneas suele ser más claro otro lenguaje.
? Which task suits a Bash script? | ¿Qué tarea encaja en un script de Bash?
+ Compress and copy the logs each night | Comprimir y copiar los registros cada noche
- Calculate invoices | Calcular facturas
- A web page | Una página web
= It is best at joining existing programs. | Lo suyo es unir programas que ya existen.

# Popular Shells
sh is the common base. dash is small and fast, bash the usual one, zsh the default on macOS, fish friendly but different, ksh and tcsh older. | sh es la base común. dash es pequeña y rápida, bash la habitual, zsh la de macOS, fish amable pero distinta, ksh y tcsh más antiguas.
Use the one you like on your computer. Write scripts for bash or sh, which servers have. | Usa la que quieras en tu computadora. Escribe scripts para bash o sh, que están en los servidores.
>sh?
echo $SHELL            # your login shell
cat /etc/shells        # the ones installed here
<
! Using bash features in a script that starts with #!/bin/sh. On Debian that is dash and it fails. | Usar cosas de bash en un script que empieza con #!/bin/sh. En Debian eso es dash y falla.
? A script works on your Mac (zsh) and fails in the container. What do you check first? | Un script funciona en tu Mac (zsh) y falla en el contenedor. ¿Qué miras primero?
+ Which shell runs it | Qué shell lo ejecuta
- The size of the screen | El tamaño de la pantalla
- The network | La red
= Similar shells differ in arrays, tests and wildcards. | Shells parecidas difieren en arreglos, comprobaciones y comodines.

# PowerShell and cmd
The Windows shells. cmd is the old one. PowerShell passes objects between commands instead of text. | Las shells de Windows. cmd es la antigua. PowerShell pasa objetos entre comandos en vez de texto.
PowerShell also runs on Linux. With WSL or Git Bash you can use Bash on Windows. | PowerShell también corre en Linux. Con WSL o Git Bash puedes usar Bash en Windows.
>txt
Bash         ps aux | sort -nrk 4 | head -3
PowerShell   Get-Process | Sort-Object WS -Descending | Select-Object -First 3
<
! Copying Bash lines into PowerShell. Quotes, variables and escapes differ. | Copiar líneas de Bash a PowerShell. Comillas, variables y escapes son distintos.
? What travels through a pipe in PowerShell? | ¿Qué viaja por una tubería en PowerShell?
+ Objects with properties | Objetos con propiedades
- Only lines of text | Solo líneas de texto
- Images | Imágenes
= You sort by a property instead of cutting columns. | Ordenas por una propiedad en vez de cortar columnas.

# Moving Between Directories
pwd says where you are, ls shows what is there, cd moves you. .. is the parent, ~ your home, - the previous place. | pwd dice dónde estás, ls muestra qué hay, cd te mueve. .. es el padre, ~ tu casa, - el lugar anterior.
Always know where you are before deleting or moving. | Sabe siempre dónde estás antes de borrar o mover.
>sh
mkdir -p shop/logs && cd shop/logs
basename "$PWD"        # logs
cd .. && ls            # logs
<
! Writing cd folder and then rm in a script. If cd fails, rm runs in the wrong place. | Escribir cd carpeta y luego rm en un script. Si cd falla, rm corre en otro lugar.
? Which path works from any place? | ¿Qué ruta funciona desde cualquier lugar?
+ /var/log/nginx
- logs/nginx
- ../log
= It begins at the root, so it does not depend on where you are. | Empieza en la raíz, así que no depende de dónde estés.

# Files and Directories
touch creates an empty file, mkdir a folder, cp copies, mv moves or renames, rm deletes, rmdir removes an empty folder. | touch crea un archivo vacío, mkdir una carpeta, cp copia, mv mueve o renombra, rm borra, rmdir quita una carpeta vacía.
There is no bin to recover from. rm is final. | No hay papelera. rm es definitivo.
>sh
mkdir -p site/img && touch site/a.txt
cp site/a.txt site/b.txt && mv site/b.txt site/img/
ls -R site | tail -1   # b.txt
rm -r site
<
! rm -rf "$DIR/" with DIR empty. It becomes rm -rf /. | rm -rf "$DIR/" con DIR vacía. Se convierte en rm -rf /.
? How do you rename old.txt to new.txt? | ¿Cómo renombras old.txt a new.txt?
+ mv old.txt new.txt
- cp old.txt new.txt
- touch new.txt
= Renaming is moving to another name. cp would leave both. | Renombrar es mover a otro nombre. cp dejaría ambos.

# Viewing Files
cat prints everything, less lets you scroll and search, head and tail show the beginning and the end. | cat lo imprime todo, less permite desplazarte y buscar, head y tail muestran el principio y el final.
tail -f follows a log while it grows: the first thing you do in an incident. | tail -f sigue un registro mientras crece: lo primero en un incidente.
>sh
seq 1 100 > n.txt
head -2 n.txt | tail -1      # 2
tail -1 n.txt                # 100
<
! cat on a file of 5 GB. Use less, which reads only what you see. | cat sobre un archivo de 5 GB. Usa less, que lee solo lo que ves.
? How do you look for a word inside less? | ¿Cómo buscas una palabra dentro de less?
+ Press / and type it | Pulsar / y escribirla
- Press Ctrl+C | Pulsar Ctrl+C
- Close it and start again | Cerrarlo y empezar otra vez
= n goes to the next match and q leaves. | n va a la siguiente coincidencia y q sale.

# find
Walks through folders and lists what meets your conditions: name, type, size, age. | Recorre carpetas y lista lo que cumple tus condiciones: nombre, tipo, tamaño, antigüedad.
It can act on each result. Look at the list before you add -delete. | Puede actuar sobre cada resultado. Mira la lista antes de añadir -delete.
>sh
mkdir -p d && touch d/app.log d/app.txt
find d -name '*.log' -type f        # d/app.log
find d -type f | wc -l              # 2
<
! Writing *.log without quotes. The shell expands it before find sees it. | Escribir *.log sin comillas. La shell lo expande antes de que find lo vea.
? What does -mtime +7 mean? | ¿Qué significa -mtime +7?
+ Modified more than 7 days ago | Modificado hace más de 7 días
- Larger than 7 MB | Mayor de 7 MB
- The first seven | Los siete primeros
= Useful for deleting old logs. | Útil para borrar registros viejos.

# File Permissions
Read (4), write (2) and execute (1), for the owner, the group and everybody else. chmod changes them. | Leer (4), escribir (2) y ejecutar (1), para el dueño, el grupo y los demás. chmod los cambia.
754 means rwx for the owner, r-x for the group and r-- for the rest. | 754 significa rwx para el dueño, r-x para el grupo y r-- para el resto.
>sh?
chmod 640 config.yml       # owner writes, group reads, others nothing
chmod +x deploy.sh         # may be executed
ls -l deploy.sh            # -rwxr-xr-x
<
! chmod 777 to make an error go away. Now anybody can change the file. | chmod 777 para quitar un error. Ahora cualquiera puede cambiar el archivo.
? Which mode is right for a private SSH key? | ¿Qué modo va bien para una clave SSH privada?
+ 600
- 644
- 777
= Only you read and write. ssh refuses anything more open. | Solo tú lees y escribes. ssh rechaza algo más abierto.

# File Ownership
Each file has an owner and a group. chown changes both, chgrp only the group. | Cada archivo tiene dueño y grupo. chown cambia ambos; chgrp, solo el grupo.
Many “permission denied” errors come from a file created by root that the service must read. | Muchos «permission denied» vienen de un archivo creado por root que el servicio debe leer.
>sh?
sudo chown app:app /var/lib/shop/data.db
sudo chgrp -R developers /srv/site
ls -l /var/lib/shop
<
! chown -R on a path typed in a hurry. On /etc or / it breaks the system. | chown -R en una ruta escrita con prisa. En /etc o / rompe el sistema.
? A service runs as user app and cannot write a file of root. What is the clean fix? | Un servicio corre como app y no puede escribir un archivo de root. ¿Cuál es el arreglo limpio?
+ Give that file to app | Dar ese archivo a app
- Run the service as root | Ejecutar el servicio como root
- chmod 777
= It gets just what it needs and nothing else. | Recibe justo lo que necesita y nada más.

# Wildcards and Globs
Patterns the shell turns into file names: * any text, ? one character, [ab] one of these, {a,b} each of these words. | Patrones que la shell convierte en nombres: * cualquier texto, ? un carácter, [ab] uno de estos, {a,b} cada palabra.
The command receives the list already made. echo shows what will happen before rm does it. | El comando recibe la lista ya hecha. echo muestra qué pasará antes de que rm lo haga.
>sh
touch a1.txt a2.txt b1.txt
echo a?.txt             # a1.txt a2.txt
echo [b]*.txt           # b1.txt
echo {dev,prod}.yml     # dev.yml prod.yml
<
! rm * .txt with a space. It deletes everything and then complains about .txt. | rm * .txt con un espacio. Borra todo y luego se queja de .txt.
? Which one does not look at existing files? | ¿Cuál no mira los archivos que existen?
+ {a,b}
- *
- ?
= Braces only write words, so mkdir {in,out} works. | Las llaves solo escriben palabras, por eso mkdir {in,out} funciona.

# Shell Shortcuts
Tab completes names, Ctrl+R searches old commands, !! repeats the last, Ctrl+C stops, and an alias gives a short name to a long command. | Tab completa nombres, Ctrl+R busca comandos viejos, !! repite el último, Ctrl+C detiene y un alias da nombre corto a un comando largo.
Tab also prevents typing mistakes in paths. | Tab además evita errores al escribir rutas.
>sh?
alias gs='git status -sb'      # put it in ~/.bashrc to keep it
sudo !!                        # repeat the last one as administrator
<
! Using your aliases in a script. Other people and servers do not have them. | Usar tus alias en un script. Otras personas y servidores no los tienen.
? A command does not end. Which keys stop it? | Un comando no termina. ¿Qué teclas lo detienen?
+ Ctrl+C
- Ctrl+S
- Tab
= Ctrl+S only freezes the screen; Ctrl+Q wakes it. | Ctrl+S solo congela la pantalla; Ctrl+Q la despierta.

# Help Commands
man opens the manual, --help a summary, type tells what a name is, and help explains the shell’s own commands. | man abre el manual, --help un resumen, type dice qué es un nombre y help explica los comandos propios de la shell.
The manual matches the version you have. A web page may not. | El manual coincide con la versión que tienes. Una página web quizá no.
>sh
type -t if                   # keyword
type -t cd                   # builtin
help pwd | head -1 | cut -d: -f1     # pwd
<
! Trying options at random on a command that deletes. | Probar opciones al azar con un comando que borra.
? man cd shows nothing useful. Why? | man cd no muestra nada útil. ¿Por qué?
+ cd belongs to the shell: use help cd | cd es de la shell: usa help cd
- cd does not exist | cd no existe
- You need the internet | Necesitas internet
= Only programs normally bring a manual page of their own. | Normalmente solo los programas traen página de manual propia.

# Text Editors in the Terminal
nano shows its keys at the bottom. vi and vim have modes: one to move, another to write. Emacs uses key combinations. | nano muestra sus teclas abajo. vi y vim tienen modos: uno para moverte y otro para escribir. Emacs usa combinaciones.
vi is on almost every server, so learn at least to open, change, save and leave. | vi está en casi todo servidor; aprende al menos a abrir, cambiar, guardar y salir.
>txt
vim    i write     Esc stop writing     :w save     :q! leave without saving     /word search
nano   Ctrl+O save      Ctrl+X leave      Ctrl+W search
<
! Editing files directly in production. The next deployment erases the change. | Editar archivos en producción. El próximo despliegue borra el cambio.
? You opened vim by accident. How do you leave without changes? | Abriste vim por accidente. ¿Cómo sales sin cambios?
+ Esc, then :q!
- Ctrl+X
- exit
= Esc returns to the mode where commands work. | Esc vuelve al modo donde funcionan los comandos.

# stdin, stdout and stderr
Every program has three channels: input (0), normal output (1) and errors (2). | Todo programa tiene tres canales: entrada (0), salida normal (1) y errores (2).
Keeping errors apart lets you save the data and still see the problems. | Separar los errores permite guardar los datos y seguir viendo los problemas.
>sh
{ echo data; echo problem >&2; } 2> errors.txt    # data
cat errors.txt                                     # problem
<
! Printing messages for people on stdout. They end up inside the file of data. | Imprimir mensajes para personas en stdout. Acaban dentro del archivo de datos.
? Where should a script write “file not found”? | ¿Dónde debe escribir un script «archivo no encontrado»?
+ stderr
- stdout
- stdin
= Then the next program does not read it as data. | Así el siguiente programa no lo lee como dato.

# Pipes
The vertical bar joins two programs: the output of the first is the input of the second. Both run at once. | La barra vertical une dos programas: la salida del primero es la entrada del segundo. Ambos corren a la vez.
Small tools joined this way answer questions nobody programmed for. | Herramientas pequeñas unidas así responden preguntas que nadie programó.
>sh
printf '500\n200\n500\n' | sort | uniq -c | sort -rn | head -1 | xargs     # 2 500
<
! Forgetting that the result is that of the last command. A failure at the start goes unnoticed. | Olvidar que el resultado es el del último comando. Un fallo al principio pasa inadvertido.
? Does an error message travel through the pipe? | ¿Viaja un mensaje de error por la tubería?
+ No, it goes to the screen | No, va a la pantalla
- Yes, always | Sí, siempre
- Only in zsh | Solo en zsh
= Only stdout is connected, unless you add 2>&1. | Solo se conecta stdout, salvo que añadas 2>&1.

# Redirection
The sign > writes the output to a file, >> adds to it, < reads from a file, 2> catches errors and 2>&1 joins them with the output. | El signo > escribe la salida en un archivo, >> añade, < lee de un archivo, 2> captura errores y 2>&1 los une a la salida.
Order matters: first the file, then 2>&1. | El orden importa: primero el archivo, luego 2>&1.
>sh
echo one > f.txt; echo two >> f.txt
wc -l < f.txt | xargs                 # 2
ls missing > out.txt 2>&1 || cat out.txt | wc -l | xargs     # 1
<
! sort f.txt > f.txt. The shell empties the file before sort reads it. | sort f.txt > f.txt. La shell vacía el archivo antes de que sort lo lea.
? You want to keep yesterday’s lines in the log. Which one? | Quieres conservar las líneas de ayer en el registro. ¿Cuál?
+ >>
- >
- <
= A single > starts from an empty file. | Un solo > empieza con un archivo vacío.

# Command Substitution
$( … ) runs a command and puts its output in that place. | $( … ) ejecuta un comando y pone su salida en ese lugar.
Used for dates in file names, versions and counts. | Se usa para fechas en nombres, versiones y recuentos.
>sh
files=$(printf 'a\nb\n' | wc -l | xargs)
echo "There are $files files"          # There are 2 files
name="backup-$(date +%Y)".tar && echo "${#name}"     # 15
<
! Leaving out the quotes. rm $(ls) breaks on names with spaces. | Olvidar las comillas. rm $(ls) se rompe con nombres con espacios.
? Why prefer $( ) to backquotes? | ¿Por qué preferir $( ) a las comillas invertidas?
+ It can be nested and is easier to read | Se puede anidar y se lee mejor
- It is faster | Es más rápido
- Backquotes were removed | Las invertidas se eliminaron
= One inside another needs no strange escapes. | Uno dentro de otro no pide escapes raros.

# Process Substitution
Writing <( … ) lets a command read the output of another as if it were a file. | Escribir <( … ) deja que un comando lea la salida de otro como si fuera un archivo.
Perfect for diff, which wants two files. It is a feature of bash and zsh, not of sh. | Perfecto para diff, que pide dos archivos. Es de bash y zsh, no de sh.
>sh
diff <(printf 'a\nb\n') <(printf 'a\nc\n') | tail -1      # > c
comm -12 <(printf '1\n2\n') <(printf '2\n3\n')            # 2
<
! Using it in a script that starts with #!/bin/sh. | Usarla en un script que empieza con #!/bin/sh.
? You want to compare the sorted content of two files without creating others. Which one? | Quieres comparar dos archivos ordenados sin crear otros. ¿Cuál?
+ diff <(sort a) <(sort b)
- diff a > b
- sort a b
= Each part looks like a file to diff. | Cada parte parece un archivo para diff.

# Here Documents and Here Strings
Writing <<END passes several lines to a command until the word END. <<< passes one single text. | Escribir <<END pasa varias líneas a un comando hasta la palabra END. <<< pasa un solo texto.
Handy for writing a configuration file or a query from a script. With 'END' in quotes, variables are not replaced. | Útil para escribir una configuración o consulta desde un script. Con 'END' entre comillas no se reemplazan variables.
>sh
port=8080
cat <<END                       # listen 8080
listen $port
END
tr a-z A-Z <<< "hello"          # HELLO
<
! Spaces before the final END. The shell keeps reading until the end of the file. | Espacios antes del END final. La shell sigue leyendo hasta el final del archivo.
? The text contains $HOME and must stay as it is. What do you write? | El texto contiene $HOME y debe quedar igual. ¿Qué escribes?
+ <<'END'
- <<END
- <<<END
= The quotes turn off every substitution. | Las comillas desactivan toda sustitución.

# grep
Prints the lines that match a pattern. -i ignores case, -v inverts, -c counts, -r searches folders, -C 3 shows context. | Imprime las líneas que coinciden con un patrón. -i ignora mayúsculas, -v invierte, -c cuenta, -r busca en carpetas, -C 3 da contexto.
It ends with 0 if it found something and 1 if not, so it works inside an if. | Termina con 0 si halló algo y 1 si no, así que sirve dentro de un if.
>sh
printf 'GET 200\nPOST 500\nget 500\n' > log
grep -c 500 log             # 2
grep -i get log | wc -l | xargs     # 2
grep -v 500 log             # GET 200
<
! Searching for 1.2.3 and matching 1x2y3. A dot means any character: use -F. | Buscar 1.2.3 y encontrar 1x2y3. El punto es cualquier carácter: usa -F.
? In a script with set -e, grep finds nothing. What may happen? | En un script con set -e, grep no halla nada. ¿Qué puede pasar?
+ The script stops | El script se detiene
- grep waits | grep espera
- Nothing ever | Nunca nada
= “Not found” is exit code 1, which looks like a failure. | «No encontrado» es código 1, que parece un fallo.

# Regular Expressions in the Shell
Patterns for text: ^ start, $ end, . any character, * zero or more, [0-9] a digit. | Patrones de texto: ^ inicio, $ final, . cualquier carácter, * cero o más, [0-9] un dígito.
Basic mode needs a backslash before + ? ( ) { }. Extended mode, grep -E or sed -E, does not. | El modo básico pide barra invertida antes de + ? ( ) { }. El extendido, grep -E o sed -E, no.
>sh
printf 'id=7\nid=\nid=42\n' | grep -E '^id=[0-9]+$' | wc -l | xargs     # 2
[[ "v1.20.3" =~ ^v([0-9]+)\. ]] && echo "${BASH_REMATCH[1]}"               # 1
<
! Confusing them with wildcards. In a file pattern * is any text; here it repeats what is before. | Confundirlas con comodines. En nombres de archivo * es cualquier texto; aquí repite lo anterior.
? What does ab*c match? | ¿Con qué coincide ab*c?
+ ac, abc and abbbc | ac, abc y abbbc
- Only ab*c | Solo ab*c
- abXc
= The star repeats the b, even zero times. | El asterisco repite la b, incluso cero veces.

# sed
Edits text as it passes: replaces, deletes or prints lines. s/old/new/g is its best-known command. | Edita texto mientras pasa: reemplaza, borra o imprime líneas. s/viejo/nuevo/g es su orden más conocida.
The option -i changes the file itself. Try first without it. | La opción -i cambia el propio archivo. Prueba antes sin ella.
>sh
echo "port=80 port=80" | sed 's/80/8080/'       # port=8080 port=80
echo "port=80 port=80" | sed 's/80/8080/g'      # port=8080 port=8080
seq 5 | sed -n '2,3p' | xargs                   # 2 3
<
! sed -i without a copy. On macOS it even needs another argument: -i ''. | sed -i sin copia. En macOS incluso pide otro argumento: -i ''.
? The text to replace is a path with slashes. What do you do? | El texto a reemplazar es una ruta con barras. ¿Qué haces?
+ Use another separator: s#/old#/new# | Usar otro separador: s#/old#/new#
- It is impossible | Es imposible
- Delete the slashes | Quitar las barras
= Any character after s works as the separator. | Cualquier carácter tras s sirve de separador.

# awk
A small language for columns. For each line it runs: condition { action }. $1 is the first column. | Un lenguaje pequeño para columnas. En cada línea ejecuta: condición { acción }. $1 es la primera columna.
It adds, averages and groups without leaving the terminal. | Suma, promedia y agrupa sin salir de la terminal.
>sh
printf 'ana 30\nluis 20\nana 5\n' > sales
awk '{ t += $2 } END { print t }' sales               # 55
awk '$1 == "ana" { t += $2 } END { print t }' sales   # 35
awk '$2 > 25 { print $1 }' sales                      # ana
<
! Putting the program in double quotes. The shell replaces $1 before awk sees it. | Poner el programa entre comillas dobles. La shell reemplaza $1 antes que awk.
? What does -F, do? | ¿Qué hace -F,?
+ Splits the columns at commas | Separa las columnas por comas
- Finds commas | Busca comas
- Formats numbers | Da formato a números
= Without it, columns are split at spaces. | Sin ella, las columnas se separan por espacios.

# cut, paste, join and split
cut takes columns, paste puts files side by side, join unites two sorted files by a key, split breaks a large file into pieces. | cut toma columnas, paste pone archivos lado a lado, join une dos ordenados por una clave y split parte un archivo grande.
Enough for simple text. For real CSV, with commas inside quotes, use a proper tool. | Suficiente para texto simple. Para CSV real, con comas entre comillas, usa una herramienta adecuada.
>sh
echo "ana,30,cali" | cut -d, -f1,3                       # ana,cali
paste -d= <(printf 'a\nb\n') <(printf '1\n2\n') | head -1     # a=1
join <(printf '1 ana\n2 luis\n') <(printf '1 cali\n')     # 1 ana cali
<
! Using join on files that are not sorted. Lines disappear without an error. | Usar join con archivos sin ordenar. Desaparecen líneas sin aviso claro.
? A 10 GB file must be loaded in parts. Which one helps? | Un archivo de 10 GB debe cargarse por partes. ¿Cuál ayuda?
+ split
- cut
- paste
= split -l 1000000 creates files of a million lines. | split -l 1000000 crea archivos de un millón de líneas.

# sort, uniq, wc and nl
sort orders lines, uniq removes or counts repeated neighbours, wc counts lines, words and bytes, nl numbers lines. | sort ordena líneas, uniq quita o cuenta vecinas repetidas, wc cuenta líneas, palabras y bytes, nl numera líneas.
sort, then uniq -c, then sort -rn is the most useful trio for logs. | sort, luego uniq -c, luego sort -rn es el trío más útil para registros.
>sh
printf '10\n9\n100\n' | sort | xargs        # 10 100 9
printf '10\n9\n100\n' | sort -n | xargs     # 9 10 100
printf 'a\nb\na\n' | uniq | wc -l | xargs   # 3
<
! uniq without sort. It only sees repeated lines that are next to each other. | uniq sin sort. Solo ve repetidas que están juntas.
? Why did sort put 100 before 9? | ¿Por qué sort puso 100 antes que 9?
+ It compared text | Comparó texto
- It has a bug | Tiene un error
- 100 is smaller | 100 es menor
= The character 1 comes before 9. -n compares numbers. | El carácter 1 va antes que 9. -n compara números.

# tr
Changes or deletes characters, one by one: lower to upper, commas to lines, removes what you do not want. | Cambia o borra caracteres, uno a uno: minúsculas a mayúsculas, comas a líneas, quita lo que no quieres.
It cleans Windows line endings, which break scripts with strange messages. | Limpia los finales de línea de Windows, que rompen scripts con mensajes raros.
>sh
echo "a,b,c" | tr ',' '\n' | wc -l | xargs     # 3
echo "aa  bb" | tr -s ' '                      # aa bb
printf 'ok\r\n' | tr -d '\r'                   # ok
<
! Expecting it to replace words. tr abc xyz changes letters, not “abc”. | Esperar que reemplace palabras. tr abc xyz cambia letras, no «abc».
? Which tool replaces one word with another? | ¿Qué herramienta reemplaza una palabra por otra?
+ sed
- tr
- wc
= tr only knows single characters. | tr solo conoce caracteres sueltos.

# Bash Script Anatomy
A first line that says who runs it, safe options, variables, functions, and the steps. # starts a comment. | Una primera línea que dice quién lo ejecuta, opciones seguras, variables, funciones y los pasos. # inicia un comentario.
Comments explain why: the odd order, the strange limit, the incident behind it. | Los comentarios explican el porqué: el orden raro, el límite extraño, el incidente detrás.
>sh
#!/usr/bin/env bash
set -euo pipefail
readonly KEEP=3                 # the disk of this server holds three copies
main() { echo "keeping $KEEP copies"; }
main "$@"                       # keeping 3 copies
<
! Leaving out the first line. Another shell may run it and behave differently. | Olvidar la primera línea. Otra shell puede ejecutarlo y actuar distinto.
? What does #!/usr/bin/env bash do? | ¿Qué hace #!/usr/bin/env bash?
+ Finds bash and runs the file with it | Encuentra bash y ejecuta el archivo con ella
- It is only a comment | Es solo un comentario
- Installs bash | Instala bash
= The system reads those first two characters when you run the file. | El sistema lee esos dos primeros caracteres al ejecutar el archivo.

# Running Shell Scripts
bash x.sh runs it in a new shell. ./x.sh does the same but needs permission. source x.sh runs it inside your current shell. | bash x.sh lo ejecuta en una shell nueva. ./x.sh hace lo mismo pero necesita permiso. source x.sh lo ejecuta en tu shell actual.
Use source only for files that set variables or functions. | Usa source solo con archivos que definen variables o funciones.
>sh
echo 'COLOR=blue' > env.sh
bash env.sh;   echo "${COLOR:-empty}"      # empty
source env.sh; echo "${COLOR:-empty}"      # blue
<
! source on a script that calls exit. Your terminal closes. | source sobre un script que llama a exit. Se cierra tu terminal.
? A script sets a variable and later it is not there. Why? | Un script define una variable y luego no está. ¿Por qué?
+ It ran in another process | Corrió en otro proceso
- Variables last one second | Las variables duran un segundo
- Bash deleted it | Bash la borró
= A child cannot change its parent. | Un hijo no puede cambiar a su padre.

# Shell Variables
name=value with no spaces around =. "$name" reads it. export passes it to the programs you start. | nombre=valor sin espacios alrededor de =. "$nombre" lo lee. export lo pasa a los programas que arrancas.
Quote always, give defaults with ${X:-value}, and use capitals for what comes from the environment. | Pon siempre comillas, da valores por defecto con ${X:-valor} y usa mayúsculas para lo que viene del entorno.
>sh
city="San Juan"; export city
bash -c 'echo $city'             # San Juan
echo "${PORT_X:-8080}"           # 8080
unset city; echo "[$city]"       # []
<
! x = 5 with spaces. Bash looks for a program called x. | x = 5 con espacios. Bash busca un programa llamado x.
? file="my notes.txt"; rm $file. What does it try to delete? | file="my notes.txt"; rm $file. ¿Qué intenta borrar?
+ my and notes.txt | my y notes.txt
- my notes.txt
- Nothing | Nada
= Without quotes the value is split at the space. | Sin comillas el valor se parte por el espacio.

# Variable Scopes
In Bash everything is global unless you write local inside a function. | En Bash todo es global salvo que escribas local dentro de una función.
A subshell ( … ) or a pipe gets a copy: its changes do not come back. | Una subshell ( … ) o una tubería recibe una copia: sus cambios no vuelven.
>sh
i=1
f() { local i=9; }; f; echo $i           # 1
g() { i=9; }; g; echo $i                 # 9
( i=50 ); echo $i                        # 9
<
! A function that changes i while the main loop also uses i. | Una función que cambia i mientras el bucle principal también usa i.
? n=0, and then cat f is piped into a while loop that adds 1 to n for each line. What does echo $n print after it? | n=0 y luego cat f va por una tubería a un while que suma 1 a n por línea. ¿Qué imprime echo $n después?
+ 0
- The number of lines | El número de líneas
- An error | Un error
= The loop ran in a subshell. Use done < f. | El bucle corrió en una subshell. Usa done < f.

# Special Variables
Set by the shell: $? last result, $$ its process number, $! the last background process, $HOME, $PATH, $PWD, $RANDOM. | Las pone la shell: $? último resultado, $$ su número de proceso, $! el último en segundo plano, $HOME, $PATH, $PWD, $RANDOM.
$PATH is the list of folders where commands are searched. | $PATH es la lista de carpetas donde se buscan los comandos.
>sh
false; echo $?                         # 1
sleep 0 & wait $!; echo $?             # 0
echo "$PATH" | tr ':' '\n' | head -1 | cut -c1      # /
<
! PATH=/my/folder. You lose ls and all the rest. Write PATH="$PATH:/my/folder". | PATH=/mi/carpeta. Pierdes ls y todo lo demás. Escribe PATH="$PATH:/mi/carpeta".
? “command not found”, but the program is installed. What do you check? | «command not found», pero el programa está instalado. ¿Qué miras?
+ $PATH
- $RANDOM
- $$
= Its folder is not in the list. | Su carpeta no está en la lista.

# Script Arguments
$1, $2… are the words after the script name. $0 is the script, $# how many, "$@" all of them, and shift drops the first. | $1, $2… son las palabras tras el nombre del script. $0 es el script, $# cuántas, "$@" todas, y shift quita la primera.
"$@" keeps each argument whole. "$*" glues them into a single text. | "$@" conserva cada argumento entero. "$*" los pega en un solo texto.
>sh
show() { shift; echo "$#: $1"; }
show "a b" c                          # 1: c
count() { echo $#; }; set -- "a b" c
count "$@"                            # 2
count "$*"                            # 1
<
! Not checking that they came. ${1:?missing folder} stops with a clear message. | No comprobar que llegaron. ${1:?falta la carpeta} se detiene con un mensaje claro.
? You pass all your arguments to another command. What do you write? | Pasas todos tus argumentos a otro comando. ¿Qué escribes?
+ "$@"
- $*
- $#
= It is the only one that respects spaces inside each. | Es el único que respeta los espacios de cada uno.

# Reading Input and Printing
read stores a line in variables. echo prints; printf prints with a format and is more predictable. | read guarda una línea en variables. echo imprime; printf imprime con formato y es más predecible.
Read files line by line with while IFS= read -r line. | Lee archivos línea a línea con while IFS= read -r line.
>sh
read -r name age <<< "ana 30"; echo "$age"       # 30
printf '%-5s|%3d|%.2f\n' ana 7 3.14159           # ana  |  7|3.14
while IFS= read -r l; do echo "<$l>"; done <<< "  x"     # <  x>
<
! Forgetting -r. Backslashes in the text disappear. | Olvidar -r. Desaparecen las barras invertidas del texto.
? How do you ask for a password without showing it? | ¿Cómo pides una contraseña sin mostrarla?
+ read -rs
- echo
- printf
= -s is silent. | -s es silencioso.

# String Manipulation in Bash
Bash can measure, cut, replace and change case inside ${ }. | Bash puede medir, cortar, reemplazar y cambiar mayúsculas dentro de ${ }.
Inside it, # removes from the front and % from the end; doubled, they remove as much as possible. | Dentro, # quita por delante y % por detrás; dobles, quitan lo máximo posible.
>sh
f="photo.final.JPG"
echo "${#f}"               # 15
echo "${f##*.}"            # JPG
echo "${f%.*}"             # photo.final
echo "${f/final/v2}"       # photo.v2.JPG
echo "${f:0:5} ${f,,}"     # photo photo.final.jpg
<
! Calling sed a thousand times in a loop for what ${ } does at once. | Llamar mil veces a sed en un bucle para lo que ${ } hace al momento.
? f=/var/log/app.log. What gives app.log? | f=/var/log/app.log. ¿Qué da app.log?
+ ${f##*/}
- ${f%/*}
- ${#f}
= It removes everything up to the last slash. | Quita todo hasta la última barra.

# Bash Arrays
Bash has texts, numbers inside (( )), lists and, from version 4, maps with declare -A. | Bash tiene textos, números dentro de (( )), listas y, desde la versión 4, mapas con declare -A.
An array is the safe way to keep a list of files or options with spaces. | Un arreglo es la forma segura de guardar archivos u opciones con espacios.
>sh
files=("my notes.txt" b.txt); files+=(c.txt)
echo "${#files[@]}"            # 3
echo "${files[0]}"             # my notes.txt
declare -A port=([web]=80 [db]=5432)
echo "${port[db]}"             # 5432
<
! Writing $files. It gives only the first element. | Escribir $files. Da solo el primer elemento.
? How do you go through all of them safely? | ¿Cómo los recorres con seguridad?
+ for f in "${files[@]}"
- for f in $files
- for f in files
= The quotes and the @ keep each one whole. | Las comillas y la @ conservan cada uno entero.

# Bash Operators
Numbers: -eq -lt -gt, or < > inside (( )). Texts: = != -z -n. Files: -f -d -e -r. Logic: && (and), ! (not). | Números: -eq -lt -gt, o < > dentro de (( )). Textos: = != -z -n. Archivos: -f -d -e -r. Lógica: && (y), ! (no).
Prefer [[ ]] for texts and files and (( )) for numbers. | Prefiere [[ ]] para textos y archivos y (( )) para números.
>sh
[[ 10 > 9 ]] && echo yes || echo no          # no
(( 10 > 9 )) && echo yes || echo no          # yes
[[ -d /tmp && ! -f /tmp ]] && echo folder    # folder
<
! Comparing numbers with > inside [[ ]]. It compares them as words. | Comparar números con > dentro de [[ ]]. Los compara como palabras.
? What does [[ -z "$x" ]] ask? | ¿Qué pregunta [[ -z "$x" ]]?
+ Is x empty? | ¿Está vacía x?
- Is x zero? | ¿Es cero x?
- Does the file x exist? | ¿Existe el archivo x?
= z stands for zero length. | z viene de longitud cero.

# Shell Arithmetic
$(( )) calculates with whole numbers. let and expr are older forms. bc or awk handle decimals. | $(( )) calcula con enteros. let y expr son formas antiguas. bc o awk manejan decimales.
Division drops the decimals. | La división descarta los decimales.
>sh
echo $(( 7 / 2 ))  $(( 7 % 2 ))           # 3 1
awk 'BEGIN { printf "%.1f\n", 7 / 2 }'     # 3.5
echo $(( 10#08 + 1 ))                      # 9
<
! Numbers with a zero in front, like 08. Bash reads them as octal and complains. | Números con un cero delante, como 08. Bash los lee en octal y se queja.
? You need 19.99 × 3. What do you use? | Necesitas 19,99 × 3. ¿Qué usas?
+ bc or awk | bc o awk
- $(( ))
- let
= The shell only knows whole numbers. | La shell solo conoce enteros.

# Exit Codes
Every command ends with a number: 0 is success, anything from 1 to 255 a failure. $? shows the last one. | Todo comando termina con un número: 0 es éxito y de 1 a 255, fallo. $? muestra el último.
CI, containers and && decide with it. exit 1 tells the world your script failed. | CI, los contenedores y && deciden con él. exit 1 dice al mundo que tu script falló.
>sh
true && echo "worked"                 # worked
( exit 3 ); echo $?                   # 3
grep -q x /dev/null || echo "no x"    # no x
<
! Printing “ERROR” and ending with 0. The pipeline goes on and publishes. | Imprimir «ERROR» y terminar con 0. La canalización sigue y publica.
? A container ends with 137. What does it suggest? | Un contenedor termina con 137. ¿Qué sugiere?
+ It was killed, often for memory | Lo mataron, a menudo por memoria
- It finished well | Terminó bien
- The file was missing | Faltaba el archivo
= 137 is 128 plus 9, the kill signal. | 137 es 128 más 9, la señal de matar.

# Bash Conditionals
if runs a command and looks at its result. case compares one value with several patterns. | if ejecuta un comando y mira su resultado. case compara un valor con varios patrones.
You can put any command after if: if grep -q …; then. | Tras if puede ir cualquier comando: if grep -q …; then.
>sh
if [[ 5 -gt 3 ]]; then echo big; else echo small; fi        # big
kind() { case "$1" in *.jpg|*.png) echo image;; *) echo other;; esac; }
kind a.png                                                   # image
kind a.txt                                                   # other
<
! Forgetting the spaces inside [ ]. if ["$a" = 1] looks for a program named [… | Olvidar los espacios dentro de [ ]. if ["$a" = 1] busca un programa llamado […
? What does *) mean in a case? | ¿Qué significa *) en un case?
+ Everything else | Todo lo demás
- An error | Un error
- Multiply | Multiplicar
= It goes last, like else. | Va al final, como else.

# Bash Loops
for goes through a list, while repeats as long as a command works, until as long as it fails. break leaves; continue skips. | for recorre una lista, while repite mientras un comando funcione, until mientras falle. break sale; continue salta.
until waits for a service to be ready. Always add a limit of tries. | until espera a que un servicio esté listo. Pon siempre un límite de intentos.
>sh
for i in {1..5}; do (( i == 2 )) && continue; (( i == 4 )) && break; echo $i; done | xargs    # 1 3
n=0; until (( n == 3 )); do n=$((n+1)); done; echo $n      # 3
<
! for f in $(ls). Names with spaces are split. Write for f in *. | for f in $(ls). Los nombres con espacios se parten. Escribe for f in *.
? You read a file line by line. Which loop? | Lees un archivo línea a línea. ¿Qué bucle?
+ while read
- for i in {1..5}
- until true
= read fails at the end of the file, and that stops while. | read falla al final del archivo y eso detiene while.

# Bash Functions
A name for a group of commands. It receives $1, $2 and answers with its output or its exit code. | Un nombre para un grupo de comandos. Recibe $1, $2 y responde con su salida o su código.
return gives a code from 0 to 255, not a value. To give back text, print it. | return da un código de 0 a 255, no un valor. Para devolver texto, imprímelo.
>sh
double() { echo $(( $1 * 2 )); }
x=$(double 21); echo $x                                      # 42
fact() { (( $1 < 2 )) && echo 1 || echo $(( $1 * $(fact $(( $1 - 1 ))) )); }
fact 5                                                       # 120
<
! return 300. It becomes 44, because codes have one byte. | return 300. Se convierte en 44, porque los códigos ocupan un byte.
? How do you return a text? | ¿Cómo devuelves un texto?
+ echo, and capture it with $( ) | echo, y capturarlo con $( )
- return "text"
- exit "text"
= return only accepts numbers. | return solo acepta números.

# Bash Strict Mode
set -e stops at the first failure, -u complains about unset variables, and -o pipefail sees failures inside pipes. | set -e se detiene en el primer fallo, -u se queja de variables sin definir y -o pipefail ve fallos dentro de tuberías.
Without it, a script continues after an error and may delete or publish something half done. | Sin él, un script sigue tras un error y puede borrar o publicar algo a medias.
>sh
bash -c 'false; echo continued'                          # continued
bash -c 'set -e; false; echo continued' || echo stopped  # stopped
bash -c 'false | true' && echo hidden                    # hidden
bash -c 'set -o pipefail; false | true' || echo seen     # seen
<
! Trusting it blindly. -e is ignored inside an if and to the left of &&. | Confiar a ciegas. -e se ignora dentro de un if y a la izquierda de &&.
? A command may fail and you do not mind. What do you write with set -e? | Un comando puede fallar y no te importa. ¿Qué escribes con set -e?
+ if ! command; then echo "skipped"; fi
- command &
- exit 0
= It says in the open that this failure is acceptable. | Dice abiertamente que ese fallo es aceptable.

# trap and Error Logging
trap runs something when the script ends or receives a signal: delete temporary files, release a lock. | trap ejecuta algo cuando el script termina o recibe una señal: borrar temporales, soltar un bloqueo.
trap … ERR shows the line that failed. Write errors to stderr with the date. | trap … ERR muestra la línea que falló. Escribe los errores en stderr con la fecha.
>sh
bash -c 'trap "echo cleaned" EXIT; echo working; exit 0' | xargs     # working cleaned
log() { echo "$(date +%F) $*" >&2; }
log "disk almost full" 2>&1 | cut -d" " -f2-                          # disk almost full
<
! Cleaning only on the last line. If something fails before, it is never reached. | Limpiar solo en la última línea. Si algo falla antes, no se llega.
? Which signal can no trap catch? | ¿Qué señal no puede capturar ningún trap?
+ KILL (9)
- INT, from Ctrl+C | INT, de Ctrl+C
- TERM (15)
= The system removes the process without asking it. | El sistema elimina el proceso sin preguntarle.

# Debugging Bash
bash -n checks the syntax without running, set -x prints each command with its values, and shellcheck finds typical mistakes. | bash -n revisa la sintaxis sin ejecutar, set -x imprime cada comando con sus valores y shellcheck halla errores típicos.
Put shellcheck in CI. It explains each warning with an example. | Pon shellcheck en CI. Explica cada aviso con un ejemplo.
>sh
echo 'if true; then echo hi' > bad.sh
bash -n bad.sh 2>/dev/null || echo "syntax error"     # syntax error
bash -xc 'a=5; echo $a' 2>&1 | head -1                # + a=5
<
! Leaving set -x on in a script that uses passwords. It prints them. | Dejar set -x en un script que usa contraseñas. Las imprime.
? Which one finds a missing pair of quotes around $file? | ¿Cuál detecta que faltan comillas en $file?
+ shellcheck
- bash -n
- echo
= The syntax is valid, so only an analyser notices the risk. | La sintaxis es válida; solo un analizador nota el riesgo.

# Process Management
ps aux lists the processes, kill asks one to end (TERM) and kill -9 forces it. | ps aux lista los procesos, kill pide a uno que termine (TERM) y kill -9 lo obliga.
Always ask first with TERM, so it can close files and finish requests. | Pide primero con TERM, para que cierre archivos y acabe peticiones.
>sh
sleep 60 & pid=$!
kill $pid; wait $pid 2>/dev/null || echo "ended with $?"      # ended with 143
<
! kill -9 as a habit. A database may need a long recovery afterwards. | kill -9 por costumbre. Una base de datos puede necesitar una larga recuperación.
? What does a process do when it receives TERM? | ¿Qué hace un proceso al recibir TERM?
+ It may tidy up and then leave | Puede ordenar y luego salir
- It always dies at once | Muere siempre al instante
- It restarts | Se reinicia
= It is a request, and programs can handle it. | Es una petición y los programas pueden atenderla.

# Background Jobs in the Shell
& starts a command without waiting. jobs lists them, fg brings one back, Ctrl+Z pauses and bg lets it go on. | & arranca un comando sin esperar. jobs los lista, fg trae uno de vuelta, Ctrl+Z pausa y bg lo deja seguir.
nohup or disown keep it alive when you close the session. For a real service use systemd. | nohup o disown lo mantienen vivo al cerrar la sesión. Para un servicio real usa systemd.
>sh?
nohup ./import.sh > import.log 2>&1 &
jobs             # [1]+  Running   nohup ./import.sh …
disown %1
<
! Starting a production service with & and going home. Nobody restarts it if it falls. | Arrancar un servicio con & e irte a casa. Nadie lo reinicia si cae.
? A long task is running and you need the terminal. What do you press? | Una tarea larga está corriendo y necesitas la terminal. ¿Qué haces?
+ Ctrl+Z, then bg | Ctrl+Z y luego bg
- Ctrl+C
- Ctrl+D
= Ctrl+C would end it. | Ctrl+C la terminaría.

# System Load and Memory
top and htop show processes live, uptime the load, free -h the memory. | top y htop muestran procesos en vivo, uptime la carga y free -h la memoria.
Load is how many tasks want to run. Compare it with the number of cores: 8 is calm with 16 and a queue with 2. | La carga es cuántas tareas quieren correr. Compárala con los núcleos: 8 es tranquilo con 16 y una fila con 2.
>txt
$ uptime
 10:02  up 41 days,  load average: 7.90, 4.10, 1.20        1, 5 and 15 minutes: it is growing
$ free -h
        total   used   free   buff/cache   available
Mem:     16G    6G     1G        9G           9G           look at "available", not at "free"
<
! Panic because “free” is small. Linux uses spare memory as a disk cache and gives it back. | Asustarse porque «free» es pequeño. Linux usa la memoria sobrante como caché de disco y la devuelve.
? Load 12, 4 cores, processor almost idle. What are the tasks probably waiting for? | Carga 12, 4 núcleos, procesador casi libre. ¿Qué esperan seguramente las tareas?
+ The disk | El disco
- More cores | Más núcleos
- The screen | La pantalla
= On Linux, tasks blocked on the disk also count as load. | En Linux, las tareas bloqueadas por el disco también cuentan como carga.

# Disk Usage and I/O
df -h shows the space of each disk, du -sh what a folder takes. iostat and vmstat show how busy the disk is. | df -h muestra el espacio de cada disco; du -sh, lo que ocupa una carpeta. iostat y vmstat muestran lo ocupado que está el disco.
A full disk stops databases and logs. It is one of the most common incidents. | Un disco lleno detiene bases de datos y registros. Es uno de los incidentes más comunes.
>sh?
df -h /var                              # 100% used
du -xh /var --max-depth=2 | sort -rh | head -5
df -i /var                              # no space, but plenty free? check the inodes
<
! Deleting a log a process still has open. The space returns only when it closes it. | Borrar un registro que un proceso tiene abierto. El espacio vuelve solo cuando lo cierra.
? You deleted 20 GB of logs and df shows no change. Why? | Borraste 20 GB de registros y df no cambia. ¿Por qué?
+ A process still holds the file | Un proceso aún tiene el archivo
- df is slow | df es lento
- The files are in the bin | Los archivos están en la papelera
= Restart or signal the process, or empty the file instead of deleting it. | Reinicia o avisa al proceso, o vacía el archivo en vez de borrarlo.

# Package Management
A package manager installs programs with everything they need: apt on Debian and Ubuntu, dnf (before, yum) on Fedora and Red Hat, brew on macOS. | Un gestor de paquetes instala programas con todo lo que necesitan: apt en Debian y Ubuntu, dnf (antes yum) en Fedora y Red Hat, brew en macOS.
Security updates arrive the same way. Fix versions in images so two builds are equal. | Las actualizaciones de seguridad llegan por ahí. Fija versiones en las imágenes para que dos construcciones sean iguales.
>sh?
sudo apt update && sudo apt install nginx      # Debian, Ubuntu
sudo dnf install nginx                         # Fedora, Red Hat
brew install nginx                             # macOS
<
! apt install without apt update in a new container. It does not know any package. | apt install sin apt update en un contenedor nuevo. No conoce ningún paquete.
? What does apt update do? | ¿Qué hace apt update?
+ Refreshes the list of available packages | Refresca la lista de paquetes disponibles
- Installs all the updates | Instala las actualizaciones
- Updates the kernel | Actualiza el núcleo
= apt upgrade is the one that installs. | apt upgrade es el que instala.

# Archives and Compression
tar joins many files in one. gzip, bzip2 and xz compress it: from faster to smaller. zip does both and is common on Windows. | tar une muchos archivos en uno. gzip, bzip2 y xz lo comprimen: de más rápido a más pequeño. zip hace ambas cosas y es común en Windows.
tar: c create, x extract, t list, z gzip, f file. | tar: c crear, x extraer, t listar, z gzip, f archivo.
>sh
mkdir site && echo hi > site/a.txt
tar -czf site.tar.gz site && rm -r site
tar -tzf site.tar.gz | tail -1        # site/a.txt
tar -xzf site.tar.gz && cat site/a.txt     # hi
<
! Extracting an unknown file without listing it. It may scatter files everywhere. | Extraer un archivo desconocido sin listarlo. Puede esparcir archivos por todas partes.
? What do you do before trusting a backup? | ¿Qué haces antes de fiarte de una copia?
+ Extract it and compare | Extraerla y comparar
- Look at its name | Mirar su nombre
- Compress it again | Comprimirla otra vez
= A backup that was never restored is only a hope. | Una copia nunca restaurada es solo una esperanza.

# Scheduled Tasks: cron, at and systemd
cron repeats a command by timetable, at runs it once, and systemd timers repeat it with logs and dependencies. | cron repite un comando según un horario, at lo ejecuta una vez y los timers de systemd lo repiten con registros y dependencias.
The five fields of cron: minute, hour, day of the month, month, day of the week. | Los cinco campos de cron: minuto, hora, día del mes, mes, día de la semana.
>txt
30 2 * * *     every day at 02:30
*/10 * * * *   every ten minutes
0 9 * * 1      Mondays at 09:00
0 2 * * * flock -n /tmp/b.lock /opt/backup.sh >> /var/log/backup.log 2>&1
<
! Expecting your PATH and variables. cron starts almost empty: write full paths. | Esperar tu PATH y variables. cron empieza casi vacío: escribe rutas completas.
? A task that runs each minute sometimes takes three. What prevents two at once? | Una tarea de cada minuto a veces tarda tres. ¿Qué evita que corran dos?
+ A lock such as flock | Un bloqueo como flock
- A faster clock | Un reloj más rápido
- More memory | Más memoria
= The second one sees the lock and leaves. | La segunda ve el bloqueo y se va.

# ssh
Opens a secure terminal on another machine. Keys replace passwords: the private one stays with you, the public one goes to the server. | Abre una terminal segura en otra máquina. Las claves reemplazan contraseñas: la privada se queda contigo y la pública va al servidor.
~/.ssh/config gives short names to servers. A tunnel lets you reach a database that is not public. | ~/.ssh/config da nombres cortos a servidores. Un túnel permite llegar a una base que no es pública.
>sh?
ssh-keygen -t ed25519
ssh-copy-id ana@server.example
ssh -L 5433:db.internal:5432 ana@server.example     # localhost:5433 is now that database
<
! Accepting a “host key changed” warning without asking why. It may be somebody in the middle. | Aceptar un aviso de «host key changed» sin preguntar. Puede haber alguien en medio.
? Which file do you copy to the server? | ¿Qué archivo copias al servidor?
+ id_ed25519.pub
- id_ed25519
- known_hosts
= The one without .pub never leaves your computer. | El que no lleva .pub nunca sale de tu computadora.

# scp and rsync
Both copy files over ssh. scp copies everything; rsync only what changed and can continue after a cut. | Ambos copian archivos por ssh. scp lo copia todo; rsync solo lo que cambió y puede seguir tras un corte.
Try rsync first with -n: it shows what it would do. | Prueba rsync antes con -n: muestra lo que haría.
>sh?
scp report.pdf ana@server.example:/tmp/
rsync -avzn --delete site/ ana@server.example:/srv/site/     # n = only show
<
! Forgetting the final slash. site copies the folder, site/ copies what is inside. | Olvidar la barra final. site copia la carpeta; site/ copia lo de dentro.
? What does --delete do? | ¿Qué hace --delete?
+ Deletes at the target what is not at the origin | Borra en el destino lo que no está en el origen
- Deletes the origin | Borra el origen
- Deletes the copy when it ends | Borra la copia al terminar
= With the wrong folder it empties the server, so use -n first. | Con la carpeta equivocada vacía el servidor; usa -n antes.

# curl and wget
curl speaks HTTP from the terminal: methods, headers, bodies. wget is made for downloading files. | curl habla HTTP desde la terminal: métodos, cabeceras, cuerpos. wget está hecho para descargar archivos.
curl is the quickest way to know whether the fault is in the API or in the page. | curl es la forma más rápida de saber si falla la API o la página.
>sh?
curl -i https://api.example/orders/7                          # show headers too
curl -X POST -H 'Content-Type: application/json' -d '{"id":7}' https://api.example/orders
curl -fsS --max-time 5 https://api.example/health || echo down
<
! Using curl in scripts without -f. A 500 counts as success. | Usar curl en scripts sin -f. Un 500 cuenta como éxito.
? How do you see where the time goes: DNS, connection or server? | ¿Cómo ves en qué se va el tiempo: DNS, conexión o servidor?
+ curl -w with its time variables | curl -w con sus variables de tiempo
- wget -q
- curl -s
= time_namelookup, time_connect and time_starttransfer separate the steps. | time_namelookup, time_connect y time_starttransfer separan los pasos.

# Network Diagnostics
ip addr shows your addresses (ifconfig is the old way), ping asks if a machine answers, ss -ltnp shows who listens (before, netstat). | ip addr muestra tus direcciones (ifconfig es lo antiguo), ping pregunta si una máquina responde, ss -ltnp muestra quién escucha (antes, netstat).
Go in order: does the name resolve, does the machine answer, is the port open, does HTTP work? | Ve en orden: ¿se resuelve el nombre?, ¿responde la máquina?, ¿está abierto el puerto?, ¿funciona HTTP?
>txt
$ ss -ltnp
State   Local Address:Port   Process
LISTEN  127.0.0.1:8080       java        only from this same machine
LISTEN  0.0.0.0:443          nginx       from anywhere
<
! Deciding a server is dead because ping fails. Many block ping and work well. | Decidir que un servidor murió porque falla ping. Muchos lo bloquean y funcionan bien.
? The service listens on 127.0.0.1:8080. Can another machine reach it? | El servicio escucha en 127.0.0.1:8080. ¿Llega otra máquina?
+ No
- Yes | Sí
- Only at night | Solo de noche
= That address is the machine itself. In a container it must listen on 0.0.0.0. | Esa dirección es la propia máquina. En un contenedor debe escuchar en 0.0.0.0.

# Semantic Versioning
Three numbers, MAJOR.MINOR.PATCH: breaks something, adds something, repairs something. | Tres números, MAYOR.MENOR.PARCHE: rompe algo, añade algo, repara algo.
It is a promise to whoever uses your library: 2.4.1 to 2.5.0 should not hurt. ^2.4.1 accepts every 2.x from there. | Es una promesa a quien usa tu biblioteca: de 2.4.1 a 2.5.0 no debería doler. ^2.4.1 acepta todo 2.x desde ahí.
>txt
2.4.1  ->  2.4.2   fixed a rounding error
2.4.1  ->  2.5.0   new function, the old ones stay
2.4.1  ->  3.0.0   a parameter was removed
<
! Hiding a breaking change in a patch. Builds that updated by themselves stop working. | Esconder un cambio que rompe en un parche. Las construcciones que se actualizan solas dejan de funcionar.
? You rename a public method. Which number goes up? | Renombras un método público. ¿Qué número sube?
+ The first | El primero
- The second | El segundo
- The third | El tercero
= Code that called it no longer compiles. | El código que lo llamaba ya no compila.
