// Persistent adventures are separate from the quarterly ladder.
const realmRules=(()=>{
 const limonOpening=[
    "Limón’s family had a secret code for crowded places. Three taps on his paw meant “I’m here.” Four meant “I know.” At Saffron Quay he used to close his eyes in the crowd just to feel his mother find him.",
    "The night the levee broke, Veyr’s guards put the children on the last bus. His mother ran beside it, tapping the glass. Limón had to stand on the seat to reach her. He got to three before the bus turned.",
    "A volunteer read him the names of the dead. His whole family. That night he sent a voice message to the family chat. “I got here okay.” For months he kept the phone charged in case someone typed back.",
   "At the House of the Little Lamp, a woman named Mara warmed his paws in her apron. The refuge had one bed left. He slept on its very edge, leaving room for his brothers.",
    "In spring a family adopted him. They put his height on the kitchen wall and added him to their group chat. One afternoon he left his phone downstairs and fell asleep. It was the first time in a year.",
    "“Wait here.” They left him at the refuge gate with his blanket. His phone lit up. You’ve been removed from the group. When Mara came out at midnight, he was folding the blanket small enough to fit on his lap for the ride home.",
    "Mara sat on the curb and read Psalm 27:10 about the Lord taking you in when your parents leave. “My mom tried to keep up,” he said. “I saw her running.” Mara closed her Bible. “Tell me about her.” They missed breakfast.",
    "That night Limón found James 1:5 in Mara’s Bible. He prayed, “God, You promised wisdom to anyone who asks. What do I say to the next kid who sits out there? Because I know all the things that hurt.”",
   "God answered with a calling. Limón would become the wisest Grandmaster the twelve kingdoms had ever known. Beside King Mango, he would govern MOTIFF so that families could live in peace, earn a living and raise their little ones safely.",
   "At dawn a basket appeared on the refuge steps. Inside, a frightened kitten would not let anyone near. Limón lay down beside the basket and tapped the wicker three times. After a long silence, one small paw came through."
 ]
 const limonEnding=[
   "King Mango drew a second chair up to the community kitchen table. From that day, he and Grandmaster Limón governed MOTIFF, the principal kingdom of the Twelve Lands. They signed the Peace of the Twelve Lands. The old war tolls would pay for seed, apprenticeships and a refuge in every town. That winter, for the first time, every family had grain to spare.",
    "Years later a storm woke every child at the Little Lamp. Grandmaster Limón tapped a tiny paw three times. Four taps came back. He sat there crying and laughing. “Lord, I thought our little language died on that bus.” All down the hall, the children were teaching it to each other."
 ]
 const book=[
  {"title": ["Prologue", "Prólogo"], "scenes": [["ward", "Room 307 · 3:17 a.m.", "Habitación 307 · 3:17 a. m.", ["(The vending machine hums in the hall. Eleven minutes since the baby last cried. Lucía puts a finger under his nose. A little patch of warmth.)", "(La máquina del pasillo zumba. Hace once minutos que el bebé dejó de llorar. Lucía le pone un dedo bajo la nariz. Un puntico de calor.)"], ["LUCÍA — Mango. Like the fruit. Your grandmother used to bring me one after school. She’d already peeled it on the way.", "LUCÍA — Mango. Como la fruta. Tu abuela me llevaba uno a la salida del colegio. Lo iba pelando por el camino."], ["(Her phone has 14% left. She presses record. Andrés comes in with two coffees. His sleeve catches on the handle again.)", "(Al celular le queda un 14 %. Pulsa grabar. Andrés entra con dos cafés. Se le vuelve a enganchar la manga en la manija.)"]], ["song", "Peace in the Storm", "Paz en la tormenta", ["(Lucía sings low and close to his ear. The same lullaby her mother sang through the long nights when the roof leaked.)", "(Lucía canta en voz baja, grave, junto a su oído. La misma canción de cuna que le cantaba su mamá en las noches largas de goteras.)"], ["Where’s my little Mango?", "¿Dónde está mi Manguito?"], ["Where’s my little Mango?", "¿Dónde está mi Manguito?"], ["(Andrés laughs softly. Lucía takes a breath. What comes next is a promise she means to keep. A click cuts it short.)", "(Andrés se ríe bajito. Lucía toma aire. Lo que sigue es una promesa que piensa cumplir. Un clic la deja a medias.)"]], ["file", "Office of Records · 0417", "Oficina de Registro · 0417", ["VEYR — Director of Records. I’m here for file 0417.", "VEYR — Director de la Oficina de Registro. Vengo por el expediente 0417."], ["ANDRÉS — That’s my son.", "ANDRÉS — Ese es mi hijo."], ["VEYR — No father on record. No fixed address. No verifiable income.", "VEYR — Sin padre registrado, sin domicilio estable, sin ingresos verificables."], ["LUCÍA — I love him.", "LUCÍA — Yo lo amo."], ["VEYR — There’s no box for love on the form.", "VEYR — El amor no aparece en el formulario."], ["(Two guards walk in. Coffee runs down Andrés’s wrist. At last the baby cries.)", "(Dos guardias entran caminando. A Andrés le escurre café por la muñeca. Por fin llora el bebé.)"]], ["cut", "The last copy", "La última copia", ["VEYR — Record a neonatal death. Leave the blanket in the crib. Delete the heir’s name.", "VEYR — Registre una defunción neonatal. Deje la cobija en la cuna. Borre el nombre del heredero."], ["(He cuts the recording before the sixth note. He files the laugh separately as risa_0417.wav. Thousands of other laughs sit beside it.)", "(Corta la grabación antes de la sexta nota. Guarda la risa aparte, como risa_0417.wav. Hay miles de risas junto a ella.)"], ["(The brass locket synced a copy. Veyr snaps it in two and takes the half with the laugh. The nurse pockets the five notes.)", "(El relicario de latón sincronizó una copia. Veyr lo parte y se lleva la mitad que guarda la risa. La enfermera se mete las cinco notas en el bolsillo.)"]], ["river", "The canal · 4:02 a.m.", "El canal · 4:02 a. m.", ["(In the service lift the nurse switches carts. At the fire exit she hands Lucía a blanket, half a locket and a very much living son.)", "(En el ascensor de servicio la enfermera cambia los carritos. En la salida de emergencias le entrega a Lucía una cobija, medio relicario y un hijo muy vivo.)"], ["LUCÍA — The bakery has a grate across the water. I’ll catch you there. I can run that fast.", "LUCÍA — En la panadería hay una reja que atraviesa el agua. Allá te alcanzo. Yo sí corro así de rápido."], ["(She lowers a fruit basket into the current. Runs barefoot beside it. Veyr deletes her memories one by one. She forgets the bakery. Then the basket. She keeps running.)", "(Baja una canasta de frutas a la corriente. Corre descalza a su lado. Veyr le borra los recuerdos uno por uno. Olvida la panadería. Después la canasta. Sigue corriendo.)"]], ["bread", "El Molino bakery · 5:40 a.m.", "Panadería El Molino · 5:40 a. m.", ["(Don Ramón lifts a soaked white and cream kitten off the grate. He puts his apron in the dryer twice so he can wrap the baby in it warm.)", "(Don Ramón recoge de la reja a un gatito empapado, blanco y naranja crema. Mete dos veces el delantal en la secadora para envolverlo calientico.)"], ["RAMÓN — Mango. It says so here on the hem. Well, Mango, I’ve got a problem. I open at six and I don’t know how to put you down.", "RAMÓN — Mango. Aquí dice, en el dobladillo. Bueno, Mango, tengo un problema. Abro a las seis y no sé cómo soltarte."], ["(He makes his first batch of rolls with one hand.)", "(Amasa la primera tanda de pan con una sola mano.)"]], ["guitar", "The alley shepherd", "El pastor del callejón", ["(Years later. Mango counts the strays at closing time. One short. He finds her under a bus and carries her home inside his jacket.)", "(Años después. Al cerrar, Mango cuenta a los callejeros. Falta una. La encuentra debajo de un bus y la lleva a casa dentro de la chaqueta.)"], ["RAMÓN — The Lord saw you go back for her. Remember that if they ever ask you to lead anyone.", "RAMÓN — El Señor te vio volver por ella. Acuérdate de eso si algún día te piden que gobiernes."], ["(Mango tries the five notes on a secondhand guitar. One string is loose. He has tried every fret. The question still hangs there.)", "(Mango ensaya las cinco notas en una guitarra de segunda. Tiene una cuerda floja. Ya probó todos los trastes. La pregunta sigue en el aire.)"], ["A VOICE — Will you guide Mango home? Count the thorns at the gate. Someone left him a thread.", "UNA VOZ — ¿Guiarás a Mango a casa? Cuenta las espinas de la puerta. Alguien le dejó un hilo."]]]},
  {"title": ["Whisper Alley", "Callejón de los Susurros"], "scenes": [["thorn", "File 0417 · Active", "Expediente 0417 · Activo", ["(Veyr’s handwriting in the margin. “Subject responds to music. Believes the baker chose him. Good. Let him learn to follow instructions.”)", "(De puño y letra de Veyr, en el margen. «El sujeto responde a la música. Cree que el panadero lo eligió. Bien. Que aprenda a seguir instrucciones».)"], ["JACK — Lose count and you start over. Fourth time, kid. Why bother?", "JACK — Si pierdes la cuenta, empiezas de nuevo. Van cuatro, muchacho. ¿Para qué insistes?"], ["MANGO — Someone left me something. I want to know who.", "MANGO — Alguien me dejó algo. Quiero saber quién."], ["(Jack unhooks a scrap of blanket from the gate. A name in silver thread. Someone had taken the time to stitch all five letters before sending him downriver.)", "(Jack desengancha de la puerta un retazo de cobija. Un nombre en hilo de plata. Alguien se tomó el tiempo de bordar las cinco letras antes de echarlo al río.)"]]]},
  {"title": ["Bell Workshop", "Taller de Campanas"], "scenes": [["bells", "A voice on the speaker", "Una voz en el altavoz", ["(Five bells. A flour sack hits the floor.)", "(Cinco campanadas. Un bulto de harina cae al piso.)"], ["MANGO — Who taught you that song?", "MANGO — ¿Quién le enseñó esa canción?"], ["SEXTON — A woman comes every spring. Pays me to play it toward the hills. Asks about a little Mango. Sometimes she’s barefoot.", "SACRISTÁN — Una mujer viene cada primavera. Me paga para tocarla hacia las colinas. Pregunta por un Manguito. A veces viene descalza."], ["(The speaker clicks. “Will you guide Mango home?”)", "(Un clic en el altavoz. «¿Guiarás a Mango a casa?».)"], ["SEXTON — That voice belongs to the man with the folder. I installed the intercom in room 307. I heard him that night.", "SACRISTÁN — Esa voz es del hombre de la carpeta. Yo instalé el intercomunicador de la 307. Lo oí esa noche."], ["MANGO — Veyr?", "MANGO — ¿Veyr?"], ["SEXTON — Veyr.", "SACRISTÁN — Veyr."]]]},
  {"title": ["Copper Pier", "Muelle de Cobre"], "scenes": [["stone", "Sports desk · Shepherd downs giant", "Deportes · Un pastor tumba al gigante", ["(Admiral Verdigris sends a demolition rig to stop the food trucks. Our challenger declines the oversized armor. Five smooth stones from the river. One quiet prayer to the Lord who watched over the strays.)", "(El Almirante Verdín manda una demoledora a detener los camiones de comida. Nuestro retador rechaza la armadura que le queda grande. Cinco piedras lisas del río. Una oración al Señor que cuidaba a los callejeros.)"], ["(First throw. Straight through the gap in the control panel. The engine dies. The crowd goes wild.)", "(Primer lanzamiento. Justo por la ranura del tablero de control. Se apaga el motor. La tribuna enloquece.)"], ["MANGO — Why was it that easy?", "MANGO — ¿Por qué fue tan fácil?"], ["(Inside the panel, a label. “Office of Records · Training equipment · 0417.”)", "(Dentro del tablero, una etiqueta. «Oficina de Registro · Equipo de entrenamiento · 0417».)"]]]},
  {"title": ["Mirror Park", "Parque de los Espejos"], "scenes": [["letter", "Unsent · Dad", "Sin enviar · Papá", ["Dad, today they sang my name in the square. I spent my whole life wanting someone to see me. Then I went and hid.", "Papá, hoy cantaron mi nombre en la plaza. Me pasé la vida queriendo que alguien me viera. Y fui y me escondí."], ["The mayor sent the police. Sister Argent showed them my reflection going the wrong way. Down in the subway tunnels people with no records gave me bread. I played the five notes. A woman cried. Her son had a fruit name too.", "El alcalde mandó a la policía. La Hermana Argenta les mostró mi reflejo corriendo al revés. En los túneles del metro, gente sin registro me dio pan. Toqué las cinco notas. Una mujer lloró. Su hijo también tenía nombre de fruta."], ["Dad, did you know there were more of us? I keep my thumb over Send. If I lift it you’ll have to answer.", "Papá, ¿tú sabías que había más como yo? Tengo el pulgar encima de Enviar. Si lo levanto te va a tocar contestar."], ["Mango.", "Mango."]]]},
  {"title": ["Golden Building", "Edificio Dorado"], "scenes": [["bread", "Five shots · No dialogue", "Cinco planos · Sin diálogo", ["1 · The Tithe King changes the locks. A woman stands outside holding a doorknob.", "1 · El Rey del Diezmo cambia las cerraduras. Una mujer se queda afuera con un pomo en la mano."], ["2 · In the tunnel Mango breaks his last roll in half. She takes the smaller piece. He switches them.", "2 · En el túnel Mango parte su último pan. Ella escoge el pedazo pequeño. Él se los cambia."], ["3 · A grill. Two trestles. A door laid flat across them.", "3 · Una parrilla. Dos caballetes. Una puerta acostada encima."], ["4 · Five notes. The woman screws the knob onto their first table.", "4 · Cinco notas. La mujer atornilla el pomo a su primera mesa."], ["5 · A notice on the wall. “This place does not exist. — V.”", "5 · Un aviso en la pared. «Este espacio no existe. — V.»"]]]},
  {"title": ["Clock Station", "Estación del Reloj"], "scenes": [["clock", "The mayor, alone", "El alcalde, a solas", ["MAYOR — I’m afraid. There. I said it. The day they find out I don’t know how to run this city, who’ll save my seat? That cat with his guitar?", "ALCALDE — Tengo miedo. Ya. Lo dije. El día que descubran que no sé gobernar esta ciudad, ¿quién me va a guardar el puesto? ¿Ese gato con su guitarra?"], ["(The Pale Mechanist stops the station clock. In the dark Mango can reach the mayor’s throat. He cuts a corner off his coat instead.)", "(El Mecánico Pálido detiene el reloj de la estación. A oscuras, Mango alcanza el cuello del alcalde. Corta una esquina del abrigo.)"], ["(At dawn the mayor gets the cloth back with a note. “I’ll wait for God’s time.” He folds it carefully into the pocket Veyr told him to keep empty for a badge.)", "(Al amanecer el alcalde recibe la tela con una nota. «Esperaré el tiempo de Dios». La guarda con cuidado en el bolsillo que Veyr le ordenó dejar vacío para una insignia.)"]]]},
  {"title": ["Orchid Greenhouse", "Invernadero de las Orquídeas"], "scenes": [["mirror", "Two sides of the glass", "A los dos lados del vidrio", ["MANGO — In the Empress’s mirror a woman runs beside the canal. Her knees are bleeding. I want to stop the video and carry her.", "MANGO — En el espejo de la Emperatriz una mujer corre junto al canal. Le sangran las rodillas. Quiero parar el video y cargarla."], ["LUCÍA — Every spring I take coins to the bells. Lately the old man gives them back. He says a baker paid for the year.", "LUCÍA — Cada primavera llevo monedas a las campanas. Últimamente el viejito me las devuelve. Dice que un panadero pagó el año."], ["MANGO — Dad, you knew where she was?", "MANGO — Papá, ¿tú sabías dónde estaba?"], ["RAMÓN — Yes. I paid for the bells. I told myself Veyr would follow you to her. Son, I was scared you wouldn’t come back to me.", "RAMÓN — Sí. Yo pagué las campanas. Me decía que Veyr te seguiría hasta ella. Hijo, me daba miedo que no volvieras conmigo."], ["LUCÍA — I have a name in my mouth. Mango. It must belong to somebody.", "LUCÍA — Tengo un nombre en la boca. Mango. Tiene que ser de alguien."], ["MANGO — Dad, somebody really did keep looking for me that long.", "MANGO — Papá, sí hubo alguien que me buscó hasta tan tarde."], ["(The glass cracks. On the other side a guard calls for the director’s son.)", "(El vidrio se agrieta. Al otro lado un guardia llama al hijo del director.)"]]]},
  {"title": ["Tower of Seven Flashes", "Torre de los Siete Destellos"], "scenes": [["halves", "Two voices", "Dos voces", ["LIMÓN — I saw my mother run too. My dad has a folder. It says you’re dead.", "LIMÓN — Yo también vi a mi mamá correr. Mi papá tiene una carpeta. Dice que estás muerto."], ["MANGO — Who’s your dad?", "MANGO — ¿Quién es tu papá?"], ["LIMÓN — Veyr. He adopted me after they took me back to the refuge. He sent me to spy on you.", "LIMÓN — Veyr. Me adoptó después de que me devolvieron al refugio. Me mandó a espiarte."], ["MANGO — And what did you write?", "MANGO — ¿Y qué escribiste?"], ["LIMÓN — That you gave her the bigger piece. I tore up the report. I’d like to be your friend. If you’ll let me.", "LIMÓN — Que le diste el pedazo grande. Rompí el informe. Quisiera ser tu amigo. Si me dejas."], ["MANGO — Give me your paw. What’s that in it?", "MANGO — Dame la pata. ¿Qué tienes ahí?"], ["LIMÓN — The other half. I stole it from his drawer. It says risa_0417.wav. The Prism Warden locked it until the archive opens.", "LIMÓN — La otra mitad. Se la robé del cajón. Dice risa_0417.wav. El Guardián del Prisma la bloqueó hasta que se abra el archivo."], ["MANGO — Keep it safe for me. Please stay.", "MANGO — Guárdamela. Quédate, por favor."]]]},
  {"title": ["Hollow Factory", "Fábrica Hueca"], "scenes": [["truck", "You", "Tú", ["You take the neighborhood vans. The Glass General is retreating. You want everyone to see the cat with the loose string win.", "Tú tomas las camionetas del barrio. El General de Cristal se retira. Quieres que todos vean ganar al gato de la cuerda floja."], ["Sol asks how her dad will get to dialysis. You know exactly how long it takes to walk to the hospital. You shut the door.", "Sol te pregunta cómo va a llegar su papá a diálisis. Sabes exactamente cuánto se tarda a pie hasta el hospital. Cierras la puerta."], ["In the morning he’s dead. You knew he wouldn’t get there in time. You keep quiet. On the radio someone asks about the empty seat beside you.", "Por la mañana ha muerto. Sabías que no iba a llegar a tiempo. Te callas. Por la radio alguien pregunta por el asiento vacío a tu lado."], ["“Not my problem.” You hear Veyr. Your paw is still on the talk button.", "«No es mi problema». Oyes a Veyr. Todavía tienes la pata en el botón del micrófono."]]]},
  {"title": ["Black Harbor", "Puerto Negro"], "scenes": [["guitar", "Public hearing · Sol in the front row", "Audiencia pública · Sol en primera fila", ["MANGO — I took the vans. Sol warned me. Her father died without reaching the hospital. I knew. I kept quiet.", "MANGO — Tomé las camionetas. Sol me avisó. Su papá murió sin llegar al hospital. Yo lo sabía. Me callé."], ["(The Ink Serpent slides him a clean statement. Mango turns it over and signs his confession on the back.)", "(La Serpiente de Tinta le pasa una declaración en limpio. Mango le da la vuelta y firma su confesión al dorso.)"], ["MANGO — The keys are here. I sold my guitar to pay for the lost harvest. May I walk with you on Tuesdays?", "MANGO — Aquí están las llaves. Vendí mi guitarra para pagar la cosecha perdida. ¿Puedo acompañarte los martes?"], ["SOL — Half a block behind me.", "SOL — Media cuadra atrás."], ["(Every Tuesday, all the way to the hospital, he keeps that distance. Even when it rains.)", "(Cada martes, hasta el hospital, respeta esa distancia. También cuando llueve.)"]]]},
  {"title": ["Eclipse Bridge", "Puente del Eclipse"], "scenes": [["bridge", "In the dark", "A oscuras", ["LIMÓN — Give me your paw.", "LIMÓN — Dame la pata."], ["MANGO — If you let go, I fall.", "MANGO — Si me sueltas, caigo."], ["LIMÓN — The Ash Regent offered me a throne to leave you here. I’m lying on the stones. Reach a little farther.", "LIMÓN — El Regente de Ceniza me ofreció un trono por dejarte aquí. Estoy tendido en las piedras. Estírate un poquito más."], ["MANGO — If I fall, tell my dad I love him. The baker. And the other one. Tell them both.", "MANGO — Si caigo, dile a mi papá que lo quiero. Al panadero. Y al otro. Díselo a los dos."], ["LIMÓN — My dad taught me love had to fit on a form. There. I’ve got you.", "LIMÓN — Mi papá me enseñó que el amor tenía que caber en un formulario. Ya. Te tengo."], ["MANGO — I can still hear only five.", "MANGO — Todavía oigo solo cinco."], ["LIMÓN — Then we’ll listen to those five all the way across.", "LIMÓN — Entonces cruzamos escuchando esas cinco."]]]},
  {"title": ["The Archive Without a History", "El Archivo sin Historia"], "scenes": [["table", "Community kitchen · Night", "Comedor comunitario · Noche", ["(Veyr walks in with the same gray folder. On the table, a scrap of blanket. Ramón’s cap. Sol’s photo of her father. A bell. A smooth stone. An orchid.)", "(Veyr entra con la misma carpeta gris. Sobre la mesa, un retazo de cobija. La gorra de Ramón. La foto del papá de Sol. Una campana. Una piedra lisa. Una orquídea.)"], ["VEYR — This place does not exist. No record, no family. Erase them.", "VEYR — Este lugar no existe. Sin registro no hay familia. Bórrenlos."], ["(Nobody moves.)", "(Nadie se mueve.)"], ["MANGO — Who told you to erase my name? To leave the blanket in the crib?", "MANGO — ¿Quién le dijo que borrara mi nombre? ¿Que dejara la cobija en la cuna?"], ["VEYR — I did.", "VEYR — Yo."]], ["file", "File 0001", "Expediente 0001", ["VEYR — I was the first. Nobody came for me. When I grew up they gave me a folder. “Your turn.” If it was a procedure, what they did to me had to be all right.", "VEYR — Yo fui el primero. Nadie me reclamó. Cuando crecí me dieron una carpeta. «Ahora tú». Si era un procedimiento, lo que me hicieron tenía que estar bien."], ["VEYR — I taught you to count, to obey, to choose who got a ride. You were supposed to take my place.", "VEYR — Te enseñé a contar, a obedecer, a escoger quién se subía. Tú ibas a ocupar mi puesto."], ["MANGO — They erased me too. I won’t erase anyone. Sol, will you put my statement in the archive? All of it.", "MANGO — A mí también me borraron. Yo no voy a borrar a nadie. Sol, ¿guardas mi declaración en el archivo? Completa."], ["(Sol opens the archive. The folder falls. Veyr walks out alone. His file stays on the table.)", "(Sol abre el archivo. Cae la carpeta. Veyr sale solo. Su expediente se queda en la mesa.)"]], ["join", "Riverbank · Dawn", "Orilla del río · Amanecer", ["(Limón opens his paw. Across from El Molino a woman in worn shoes is counting the bars of the grate. Mango joins the halves. Presses play once.)", "(Limón abre la pata. Frente a El Molino una mujer con los zapatos gastados cuenta los barrotes de la reja. Mango junta las mitades. Pulsa reproducir una sola vez.)"], ["Where’s my little Mango?", "¿Dónde está mi Manguito?"], ["Where’s my little Mango?", "¿Dónde está mi Manguito?"], ["(Five notes. Andrés laughing. Silence where the recording ends. Mango draws breath.)", "(Cinco notas. La risa de Andrés. Silencio donde termina la grabación. Mango toma aire.)"]], ["answer", "The sixth note", "La sexta nota", ["MANGO (his voice breaking) — I’m coming home.", "MANGO (con la voz quebrada) — Vuelvo a casa."], ["(For one terrible moment Lucía doesn’t recognize him. Her hand rises to his nose, feeling for that little patch of warmth. Her body remembers.)", "(Durante un instante terrible Lucía no lo reconoce. Le acerca la mano a la nariz, buscando aquel puntico de calor. El cuerpo se acuerda.)"], ["LUCÍA (in the same low lullaby voice) — I’m coming home.", "LUCÍA (con la misma voz grave de cuna) — Vuelvo a casa."], ["(She holds him. The bells fall silent.)", "(Lo abraza. Las campanas callan.)"]], ["film", "Fourteen times", "Catorce veces", ["(Ramón slips away, cap in hand.)", "(Ramón se va apartando, gorra en mano.)"], ["MANGO — Dad. Where are you going?", "MANGO — Papá. ¿Adónde vas?"], ["RAMÓN — I have videos.", "RAMÓN — Tengo videos."], ["(On the curb Lucía watches one fourteen times. A tiny paw reaches out for the camera. On the fifteenth she reaches back.)", "(Sentada en el andén, Lucía ve uno catorce veces. Una patita se estira para agarrar la cámara. A la decimoquinta, ella también estira la mano.)"], ["LUCÍA — Is this you? And this one?", "LUCÍA — ¿Este eres tú? ¿Y este?"], ["MANGO — Yes, Mom. That’s me too.", "MANGO — Sí, mamá. Ese también."]], ["table", "Epilogue · A king’s heart", "Epílogo · El corazón de un rey", ["At his coronation in the community kitchen, King Mango pulls up a second chair for Grandmaster Limón. Together they govern MOTIFF, the principal kingdom of the Twelve Lands.", "En su coronación en el comedor comunitario, el rey Mango acerca una segunda silla para el gran maestro Limón. Juntos gobiernan MOTIFF, el reino principal de las Doce Tierras."], ["(They sign the Peace of the Twelve Lands. Their first order sends food trucks to the neighborhoods cut off by winter. Sol keeps the hospital keys.)", "(Firman la Paz de las Doce Tierras. Su primera orden envía camiones de comida a los barrios aislados por el invierno. Sol conserva las llaves del transporte al hospital.)"]], ["home", "One short", "Falta uno", ["(In the yard a new guitar rests on a chair. One string is loose. Mango plays the question. Lucía still can’t remember his name. She hums the sixth note.)", "(En el patio hay una guitarra nueva sobre una silla. Una cuerda floja. Mango toca la pregunta. Lucía todavía no recuerda su nombre. Tararea la sexta nota.)"], ["(At closing time he counts the trucks. One short. Before he can ask, his mother is standing at the door with his coat and hers.)", "(A la hora de cerrar cuenta los camiones. Falta uno. Antes de que pueda pedirlo, su mamá ya está en la puerta con el abrigo de él y el de ella.)"], ["LUCÍA — I can run that fast.", "LUCÍA — Yo sí corro así de rápido."], ["(This time they go looking together.)", "(Esta vez salen a buscarlo juntos.)"]]]}
 ]
 const scriptText=scene=>scene.slice(3).map(line=>line[0]).join(' ')
 const mangoOpening=book[0].scenes.map(scriptText)
 const mangoEnding=book[12].scenes.map(scriptText)
 // Each localized pair is [English, Spanish]. Missions precede their chapter reveals.
 const journeys=[
  {
    "hero": [
      "Ember",
      "The Last Hearth",
      "Cinderfen"
    ],
    "intro": [
      [
        "On the night Veyr closed the public ovens of MOTIFF, Ember and her sister Inés slept in shifts. One fox kept the fire alive. The other tucked her cold paws under her sister’s ribs.",
        "La noche en que Veyr cerró los hornos públicos de MOTIFF, Ember e Inés durmieron por turnos. Una zorrita mantenía vivo el fuego. La otra se calentaba las patas contra el pecho de su hermana."
      ],
      [
        "In the morning Inés was gone. In a cracked teacup a flame whispered, “Two more minutes.” The exact words Inés used every morning when Ember shook her awake.",
        "Por la mañana Inés había desaparecido. Dentro de una taza agrietada, una llama susurró «Dos minuticos más». Justo lo que decía Inés cada mañana cuando Ember la sacudía para despertarla."
      ],
      [
        "The Ash Regent had taken twelve bakers to feed the palace. Ember read the words about sharing bread on the oven door. She packed one roll for the journey. At the gate a boy was staring at it.",
        "El Regente de Ceniza se había llevado a doce panaderos para alimentar al palacio. Ember leyó en la puerta del horno las palabras sobre compartir el pan. Empacó un pan para el viaje. En la entrada un niño lo miraba fijamente."
      ]
    ],
    "missions": [
      [
        "Check the ration count at Jack’s gate.",
        "Revisa la cuenta de raciones en la puerta de Jack."
      ],
      [
        "Restore the oven shifts in the bell register.",
        "Recupera los turnos del horno en el registro de campanas."
      ],
      [
        "Verify the admiral’s flour shipment.",
        "Verifica el envío de harina del almirante."
      ],
      [
        "Piece together the two halves of the oven plan.",
        "Une las dos mitades del plano del horno."
      ],
      [
        "Compare the bread counts on the two ledgers.",
        "Compara los panes de ambos libros de cuentas."
      ],
      [
        "Count the minutes when the guards change shifts.",
        "Cuenta los minutos en que cambia la guardia."
      ],
      [
        "Find the last chimney that still draws air.",
        "Encuentra la última chimenea por la que aún sale aire."
      ],
      [
        "Combine the light from the furnace windows.",
        "Suma la luz de las ventanas de los hornos."
      ],
      [
        "Find the strongest knock behind the glass.",
        "Busca el golpe más fuerte detrás del vidrio."
      ],
      [
        "Recover the clearest signature on the work orders.",
        "Recupera la firma más clara de las órdenes de trabajo."
      ],
      [
        "Trace an unbroken route for the bakers.",
        "Traza una ruta continua para los panaderos."
      ],
      [
        "Trace the shifts that kept all twelve ovens open.",
        "Rastrea los turnos que mantuvieron abiertos los doce hornos."
      ]
    ],
    "chapters": [
      [
        "Ember broke the roll. The boy took his half, then turned to the thorns. “My dad’s behind there.” Together they counted twelve aprons caught on the barbs. One had a crooked pocket Ember had sewn herself.",
        "Ember partió el pan. El niño tomó su mitad y se volvió hacia las espinas. «Mi papá está allá». Contaron doce delantales enganchados. Uno tenía un bolsillo torcido que Ember había cosido."
      ],
      [
        "The Iron Sexton rang for the night shift. A voice rose through the cup. “Too hot. Open the vent.” Ember turned the cup over. Its maker’s mark matched the clay lining of the palace ovens.",
        "El Sacristán de Hierro anunció el turno nocturno. De la taza salió una voz. «Hace mucho calor. Abran el tiro». Ember le dio la vuelta. El sello del alfarero coincidía con el del revestimiento de los hornos de palacio."
      ],
      [
        "The admiral swore every sack went to the palace. Flour on the pier led the other way, to a ferry full of hungry families. Ember washed the trail away before his patrol returned.",
        "El almirante juró que todos los sacos iban al palacio. Un rastro de harina llevaba en dirección contraria, hasta un ferry lleno de familias hambrientas. Ember lo lavó antes de que volviera la patrulla."
      ],
      [
        "Sister Argent held the plans against a mirror. Twelve ovens shared one flue. The cup carried sound both ways. “Inés?” A spoon dropped. Then a breath. “Did you remember to eat?”",
        "La Hermana Argenta puso los planos frente al espejo. Doce hornos compartían una chimenea. La taza transmitía en ambos sentidos. «¿Inés?». Cayó una cuchara. Una respiración. «¿Te acordaste de comer?»."
      ],
      [
        "The Tithe King offered to release one baker. Ember circled Inés before he finished speaking. Outside, the boy was still saving half his bread for his father. She went back for the paper.",
        "El Rey del Diezmo ofreció soltar a un panadero. Ember marcó a Inés antes de que terminara de hablar. Afuera, el niño aún guardaba medio pan para su papá. Ember volvió por el papel."
      ],
      [
        "The ink had dried. At midnight Inés walked out alone. “You chose me?” Ember nodded. Inés sat beside her on the steps. For an hour the sisters listened to eleven people working.",
        "La tinta estaba seca. A medianoche Inés salió sola. «¿Me escogiste a mí?». Ember asintió. Inés se sentó junto a ella en la escalera. Durante una hora escucharon trabajar a once personas."
      ],
      [
        "Inés ran a rosemary sprig through a crack in the greenhouse wall. Its leaves bent toward a buried vent. “I spent every shift trying to remember how your hair smells after we bake.”",
        "Inés pasó una ramita de romero por una grieta del invernadero. Las hojas se inclinaron hacia un respiradero enterrado. «Me pasé los turnos tratando de recordar cómo te huele el pelo cuando horneamos»."
      ],
      [
        "The prism scattered firelight across the ceiling. Eleven shadows lifted eleven spoons. Ember held the cup close. “I signed for one of you. I’m sorry.” A long silence. Then a man asked her to find his son.",
        "El prisma esparció la luz del fuego por el techo. Once sombras levantaron once cucharas. Ember acercó la taza. «Firmé por una sola persona. Perdónenme». Un largo silencio. Después un hombre le pidió que buscara a su hijo."
      ],
      [
        "The boy knocked their breakfast rhythm against the glass. His father answered. The Glass General ordered the guards to seal the vent. One guard put down his tools. His wife had answered too.",
        "El niño golpeó el vidrio al ritmo que usaban para llamar a desayunar. Su padre respondió. El General de Cristal ordenó sellar el conducto. Un guardia soltó las herramientas. Su esposa también había respondido."
      ],
      [
        "The Ink Serpent left Veyr’s signature intact. His order said a baker could leave when a replacement took the shift. By morning the line of volunteers ran all the way to the pier.",
        "La Serpiente de Tinta dejó intacta la firma de Veyr. La orden permitía salir con un relevo. Al amanecer la fila de voluntarios llegaba hasta el muelle."
      ],
      [
        "The Ash Regent blocked the bridge. Ember tipped the last flame into the first volunteer’s lamp. He lit the next. By the time the Regent crossed to put it out, eleven bakers had walked past him in the light.",
        "El Regente de Ceniza cerró el puente. Ember volcó la última llama en la lámpara del primer voluntario. Él encendió la siguiente. Cuando el regente cruzó para apagarla, once panaderos ya habían pasado a su lado bajo esa luz."
      ],
      [
        "Veyr demanded the name of the new owner. Twelve floury paws signed the deed to MOTIFF’s first public bakery. At dawn Ember went to wake her sister. “Two more minutes,” Inés murmured. Ember pulled the quilt over them both. Someone else had already started the bread.",
        "Veyr exigió el nombre del nuevo dueño. Doce patas enharinadas firmaron la escritura de la primera panadería comunitaria de MOTIFF. Al alba Ember fue a despertar a su hermana. «Dos minuticos más», murmuró Inés. Ember las tapó a las dos. Alguien ya había puesto a hacer el pan."
      ]
    ]
  },
  {
    "hero": [
      "Moss",
      "The Mountain That Walked",
      "Verdant Gate"
    ],
    "intro": [
      [
        "Moss woke inside his father’s armor. The panda had padded the helmet with folded seed packets so it would fit his son. Through the visor Moss watched his whole city walk away.",
        "Moss despertó dentro de la armadura de su padre. El panda había rellenado el casco con sobres de semillas para ajustarlo a la cabeza de su hijo. Por la visera Moss vio alejarse a su ciudad entera."
      ],
      [
        "Twelve stone legs carried Verdant Gate toward the salt flats. Inside its walls his father tended the last orchard in MOTIFF. The Glass General had taken the steering bells.",
        "Doce patas de piedra llevaban a Puerta Verde hacia las salinas. Dentro de sus muros su padre cuidaba el último huerto de MOTIFF. El General de Cristal se había llevado las campanas del timón."
      ],
      [
        "On the smallest envelope Dad had written, “God is our refuge.” Moss tried to stand. The armor pitched him face first into the dirt. From underground someone knocked twice.",
        "En el sobre más pequeño papá había escrito «Dios es nuestro refugio». Moss intentó levantarse. La armadura lo tumbó de cara al suelo. Desde abajo alguien dio dos golpes."
      ]
    ],
    "missions": [
      [
        "Check the city’s footprint count.",
        "Revisa la cuenta de huellas de la ciudad."
      ],
      [
        "Restore the steering bell sequence.",
        "Restablece la secuencia de las campanas del timón."
      ],
      [
        "Check the water depth at the old ford.",
        "Comprueba la profundidad del agua en el viejo vado."
      ],
      [
        "Join the reflections of the western gate.",
        "Une los reflejos de la puerta occidental."
      ],
      [
        "Compare the water reserves on either side.",
        "Compara las reservas de agua de ambos lados."
      ],
      [
        "Count the pauses between stone footsteps.",
        "Cuenta las pausas entre las pisadas de piedra."
      ],
      [
        "Locate the last root reaching fresh water.",
        "Localiza la última raíz que llega al agua dulce."
      ],
      [
        "Combine the signals from the garden towers.",
        "Suma las señales de las torres del jardín."
      ],
      [
        "Find the strongest signal from a steering bell.",
        "Busca la señal más fuerte de las campanas del timón."
      ],
      [
        "Recover the clearest instruction in the margin.",
        "Recupera la instrucción más clara del margen."
      ],
      [
        "Trace the longest stretch of firm riverbank.",
        "Rastrea el tramo más largo de orilla firme."
      ],
      [
        "Find a continuous landing place for twelve feet.",
        "Busca un lugar continuo donde apoyar las doce patas."
      ]
    ],
    "chapters": [
      [
        "Briar Jack pulled a thorn from a buried bell. Two knocks meant slow down. Moss answered with his helmet. A stone heel stopped inches from a family of field mice.",
        "Jack el Espinoso sacó una espina de una campana enterrada. Dos golpes querían decir «más despacio». Moss respondió con el casco. Un talón de piedra se detuvo a centímetros de una familia de ratones."
      ],
      [
        "The sexton taught him three commands. One ring for forward, two for slow, three to kneel. “How do I turn?” The old man pointed at the seed packets. “Ask the roots.”",
        "El sacristán le enseñó tres órdenes. Un toque para avanzar, dos para frenar, tres para arrodillarse. «¿Cómo giro?». El anciano señaló los sobres de semillas. «Pregúntales a las raíces»."
      ],
      [
        "The admiral had marked the ford safe. Moss sank a measuring rod into the mud. It came up crusted white. The river had changed course while the city slept.",
        "El almirante había marcado el vado como seguro. Moss hundió una vara en el barro. Salió cubierta de sal. El río había cambiado de rumbo mientras la ciudad dormía."
      ],
      [
        "In the marsh mirror Dad waved from a window. Moss waved back. Dad kept waving, both arms now. Behind Moss the last stone foot was coming down.",
        "En el espejo del pantano papá saludaba desde una ventana. Moss devolvió el saludo. Papá siguió agitando los dos brazos. Detrás de Moss bajaba la última pata de piedra."
      ],
      [
        "Moss rolled clear. His armor crushed the irrigation pipe. Water poured into the Tithe King’s empty cisterns. He could leave before anyone noticed. Instead he walked up to the gardeners and handed over his wrench.",
        "Moss rodó a un lado. La armadura aplastó la tubería de riego. El agua se fue a las cisternas vacías del Rey del Diezmo. Podía irse sin que lo vieran. Se acercó a los jardineros y les entregó su llave inglesa."
      ],
      [
        "They had six breaths between steps. Moss took off the breastplate and bent it around the broken pipe. For the first time he could breathe all the way in.",
        "Tenían seis respiraciones entre pisadas. Moss se quitó la coraza y la dobló alrededor de la tubería rota. Por primera vez pudo llenar los pulmones."
      ],
      [
        "Under the Empress’s orchids a single root ran west. Moss opened the packets. Every seed was labeled with a street. His father had packed a way to grow their neighborhood again.",
        "Bajo las orquídeas de la Emperatriz una raíz se extendía al oeste. Moss abrió los sobres. Cada semilla llevaba el nombre de una calle. Su padre había empacado una forma de volver a sembrar el barrio."
      ],
      [
        "Through the prism twelve gardeners flashed their mirrors. Each could steer one leg by shifting soil. Moss rang once. Twelve feet lurched in twelve directions. A roof slid off.",
        "Por el prisma doce jardineros enviaron destellos. Cada uno podía dirigir una pata moviendo tierra. Moss tocó una vez. Doce patas se fueron en doce direcciones. Se desprendió un techo."
      ],
      [
        "The Glass General showed him Veyr’s evacuation order. Only the palace was to survive the crossing. Moss passed the bell to the gardener whose roof had fallen. “You set the pace.”",
        "El General de Cristal le mostró la orden de evacuación de Veyr. Solo el palacio debía sobrevivir al cruce. Moss le pasó la campana a la jardinera que había perdido el techo. «Usted marca el paso»."
      ],
      [
        "Rain lifted the serpent’s ink from a seed packet. Dad’s tiny writing appeared. “If the bells fail, son, put your ear to the ground.” Below him a dozen slow heartbeats found one rhythm.",
        "La lluvia levantó la tinta de la serpiente de un sobre. Apareció la letra diminuta de papá. «Si fallan las campanas, hijo, pon el oído en el suelo». Debajo de él doce latidos lentos encontraron un mismo ritmo."
      ],
      [
        "One last step and the bridge would give way. Moss put his helmet down. The mice climbed inside and hammered twice with their spoons. The whole mountain listened.",
        "Un paso más y caería el puente. Moss puso el casco en el suelo. Los ratones se metieron dentro y golpearon dos veces con sus cucharas. La montaña entera escuchó."
      ],
      [
        "Veyr rang once. The gardeners rang three times together. Verdant Gate knelt by the river. Dad opened the western gate and reached for the buckle he always undid for Moss. His paws met a cotton shirt. “You grew,” he said. They planted their street first.",
        "Veyr tocó una vez. Los jardineros tocaron tres veces al unísono. Puerta Verde se arrodilló junto al río. Papá abrió la puerta occidental y buscó la hebilla que siempre le soltaba a Moss. Sus patas encontraron una camiseta de algodón. «Creciste», dijo. Sembraron primero su calle."
      ]
    ]
  },
  {
    "hero": [
      "Vesper",
      "The Atlas of Unborn Stars",
      "The Sky Archive"
    ],
    "intro": [
      [
        "Every owl in the Sky Archive of MOTIFF received a star at birth. In Vesper’s photograph her mother points proudly at a patch of empty sky. For years Vesper kept the photograph face down.",
        "Cada búho del Archivo Celeste de MOTIFF recibía una estrella al nacer. En la foto de Vesper su mamá señala orgullosa un pedazo de cielo vacío. Durante años Vesper guardó la foto boca abajo."
      ],
      [
        "When her mother died, Vesper inherited a desk and a letter opener. Inside the desk the Ink Serpent was eating tomorrow’s birth notices. It had already swallowed her own.",
        "Cuando murió su mamá, Vesper heredó un escritorio y un abrecartas. Dentro del escritorio la Serpiente de Tinta se comía los anuncios de los nacimientos de mañana. El suyo ya se lo había tragado."
      ],
      [
        "“He calls them all by name,” her mother used to say when they counted stars. Vesper opened the atlas. Twelve children were due before dawn. Every space for a name was gone.",
        "«A todas llama por su nombre», decía su mamá cuando contaban estrellas. Vesper abrió el atlas. Antes del amanecer nacerían doce niños. Habían desaparecido todos los espacios para los nombres."
      ]
    ],
    "missions": [
      [
        "Check Jack’s count of missing stars.",
        "Comprueba la cuenta de estrellas perdidas de Jack."
      ],
      [
        "Restore the order of the birth bells.",
        "Restaura el orden de las campanas de nacimiento."
      ],
      [
        "Verify the course recorded by the admiral.",
        "Verifica el rumbo registrado por el almirante."
      ],
      [
        "Join the two sides of the photograph.",
        "Une las dos partes de la fotografía."
      ],
      [
        "Compare the price of a name in both registers.",
        "Compara el precio de un nombre en ambos registros."
      ],
      [
        "Count the seconds before the next page disappears.",
        "Cuenta los segundos antes de que desaparezca la siguiente página."
      ],
      [
        "Find the last leaf marked by the archivist.",
        "Busca la última hoja marcada por la archivista."
      ],
      [
        "Combine the seven beams over the atlas.",
        "Suma los siete rayos sobre el atlas."
      ],
      [
        "Recover the strongest light from the harbor.",
        "Recupera la luz más intensa del puerto."
      ],
      [
        "Find the darkest ink on the recovered page.",
        "Identifica la tinta más oscura de la página recuperada."
      ],
      [
        "Trace the longest chain of lights across the bridge.",
        "Rastrea la cadena de luces más larga sobre el puente."
      ],
      [
        "Find room for every newborn in the atlas.",
        "Encuentra espacio para todos los recién nacidos en el atlas."
      ]
    ],
    "chapters": [
      [
        "Jack held a leaf to the sky. Starlight came through twelve pinholes. “I’ve been making these since your mother ran out of paper.” He saved the smallest leaf for her.",
        "Jack levantó una hoja hacia el cielo. Por doce agujeritos entró luz de estrellas. «Las hago desde que a tu mamá se le acabó el papel». Le había guardado la hoja más pequeña."
      ],
      [
        "Inside the first bell Vesper found a letter addressed to “the owl at my desk.” She recognized the way her mother pressed so hard with the pen that the words came through the back.",
        "En la primera campana Vesper encontró una carta para «la búha de mi escritorio». Reconoció la costumbre de su mamá de apretar tanto el bolígrafo que las palabras se sentían al dorso."
      ],
      [
        "The admiral’s compass pointed straight up. Every ship in the harbor was steering by a different child’s star. One by one their lights blinked out. Vesper lit her desk lamp on the pier.",
        "La brújula del almirante apuntaba hacia arriba. Cada barco del puerto se guiaba por la estrella de un niño distinto. Una a una se apagaron. Vesper encendió la lámpara del escritorio en el muelle."
      ],
      [
        "The marsh reflected the back of her photograph. A second set of eyes looked out through the paper. Her mother had taken two exposures. In the first, she was crying.",
        "El pantano reflejó el dorso de la foto. Otro par de ojos asomaba por el papel. Su mamá había hecho dos exposiciones. En la primera estaba llorando."
      ],
      [
        "The Tithe King charged one month’s wages for a star. The receipt in his vault said Vesper’s mother had paid twelve times. Under child’s name, twelve strangers.",
        "El Rey del Diezmo cobraba un mes de sueldo por estrella. El recibo de la bóveda decía que la mamá de Vesper había pagado doce veces. En el espacio para el nombre, doce desconocidos."
      ],
      [
        "The Pale Mechanist lent her a minute. Vesper spent it writing her own name in the first empty space. A newborn’s light went out above the harbor. She scraped the letters off until the paper tore.",
        "El Mecánico Pálido le prestó un minuto. Vesper lo gastó escribiendo su nombre en el primer espacio. Sobre el puerto se apagó la luz de un recién nacido. Raspó las letras hasta romper el papel."
      ],
      [
        "In the greenhouse she laid Jack’s leaf over the tear. A little light came through. She ran a claw over the letter’s raised words. “Turn the page toward the lamp.”",
        "En el invernadero puso la hoja de Jack sobre el desgarrón. Pasó un poquito de luz. Recorrió con una garra las letras en relieve de la carta. «Vuelve la página hacia la lámpara»."
      ],
      [
        "The prism lit up writing between the lines. “I could afford one star for you. I paid for twelve others on credit. I thought I’d have more time.” Vesper put the letter down and let herself be angry.",
        "El prisma iluminó una frase entre renglones. «Me alcanzaba para una estrella para ti. Saqué otras doce a crédito. Creí que tendría más tiempo». Vesper dejó la carta y se permitió sentir rabia."
      ],
      [
        "The general brought twelve sailors to arrest her. The oldest carried a leaf with a pinhole. The youngest had her mother’s handwriting stitched inside his coat. They had come to pay a debt.",
        "El general trajo a doce marineros para arrestarla. El mayor llevaba una hoja perforada. El menor tenía bordadas dentro del abrigo unas palabras de su mamá. Venían a pagar una deuda."
      ],
      [
        "The serpent spat out a page. Veyr had written the price in ink that ate everything beside it. Vesper cut out the price with her mother’s letter opener. The page stopped shrinking.",
        "La serpiente escupió una página. Veyr había escrito el precio con tinta que devoraba todo a su alrededor. Vesper recortó el precio con el abrecartas de su mamá. La página dejó de encogerse."
      ],
      [
        "The sailors held their leaves above the bridge. Twelve points of light drew the outline of an owl at a desk. Vesper turned the photograph over. Her mother had been pointing at the chair.",
        "Los marineros alzaron sus hojas sobre el puente. Doce puntos de luz dibujaron una búha ante un escritorio. Vesper volteó la fotografía. Su mamá señalaba la silla."
      ],
      [
        "Veyr offered her the brightest star if she kept the price list. Vesper opened the archive windows. Families wrote their own names in the margins until the sky filled up. At her desk she signed the first free chart “Vesper” and stood the photograph beside the lamp, facing her.",
        "Veyr le ofreció la estrella más brillante si conservaba la lista de precios. Vesper abrió las ventanas del archivo. Las familias escribieron sus nombres en los márgenes hasta llenar el cielo. En su escritorio firmó «Vesper» en el primer mapa gratuito y dejó la foto junto a la lámpara, de cara a ella."
      ]
    ]
  },
  {
    "hero": [
      "Nova",
      "Courier of the Broken Moon",
      "Tideglass"
    ],
    "intro": [
      [
        "At eight, Nova learned to read addresses upside down across her grandfather’s post office counter. At eighteen, the young cat took his route. He still came down in slippers to wave her boat out.",
        "A los ocho años Nova aprendió a leer direcciones al revés desde el otro lado del mostrador del correo de su abuelo. A los dieciocho la gatita heredó su ruta. Él todavía bajaba en pantuflas a despedir la lancha."
      ],
      [
        "On her first night alone a substitute postmaster handed her a letter addressed to the moon. She broke the wax at the lighthouse. The moon split. The tide froze with twelve people inside it. She could see a pair of slippers.",
        "La primera noche que salió sola, un jefe de correos suplente le entregó una carta para la luna. Rompió el lacre en el faro. La luna se partió. La marea quedó inmóvil con doce personas dentro. Alcanzó a ver unas pantuflas."
      ],
      [
        "“Speak the truth to one another,” Grandpa had painted above the counter. When Veyr asked if she had checked the seal, Nova heard herself say yes.",
        "«Hablen con verdad unos a otros», había pintado el abuelo sobre el mostrador. Cuando Veyr le preguntó si había revisado el sello, Nova se oyó decir que sí."
      ]
    ],
    "missions": [
      [
        "Check the number of seals on Jack’s mailbag.",
        "Comprueba la cantidad de sellos de la valija de Jack."
      ],
      [
        "Restore the timestamp on the night delivery.",
        "Restaura la hora de la entrega nocturna."
      ],
      [
        "Verify the admiral’s passenger list.",
        "Verifica la lista de pasajeros del almirante."
      ],
      [
        "Reassemble the mirrored postmark.",
        "Reconstruye el matasellos reflejado."
      ],
      [
        "Compare the two postage receipts.",
        "Compara los dos recibos de envío."
      ],
      [
        "Count the seconds between the swapped letters.",
        "Cuenta los segundos entre los cambios de carta."
      ],
      [
        "Locate the last drop of moving water.",
        "Encuentra la última gota de agua en movimiento."
      ],
      [
        "Combine the prism beams over the sorting room.",
        "Suma los rayos del prisma sobre la sala de clasificación."
      ],
      [
        "Identify the strongest distress light.",
        "Identifica la luz de auxilio más intensa."
      ],
      [
        "Find the clearest surviving address.",
        "Busca la dirección que mejor se conserva."
      ],
      [
        "Follow the longest clear route to the lighthouse.",
        "Sigue la ruta despejada más larga hasta el faro."
      ],
      [
        "Trace the uninterrupted tide signal back to shore.",
        "Rastrea la señal continua de la marea hasta la orilla."
      ]
    ],
    "chapters": [
      [
        "Jack pulled two broken seals out of the thorns. Both bore her grandfather’s initials. One had the little nick Nova made the day he let her use the stamp. The one she’d delivered was smooth.",
        "Jack sacó dos sellos rotos de las espinas. Ambos tenían las iniciales de su abuelo. Uno tenía la muesca que Nova le hizo el día que él la dejó usar el sello. El que había entregado era liso."
      ],
      [
        "The sexton had cast a copy of the stamp from bell metal. “The postmaster said your grandfather lost his.” Nova slid the copy into her pocket, where nobody would find it.",
        "El sacristán había fundido una copia con metal de campana. «El jefe dijo que tu abuelo había perdido el suyo». Nova escondió la copia en el bolsillo, donde nadie la encontraría."
      ],
      [
        "The admiral listed eleven passengers. A diver passed Nova a bottle from inside the wave. A child’s drawing showed a twelfth person holding the boat rope with both paws. Grandpa had gone in after them.",
        "El almirante anotó once pasajeros. Un buzo le pasó a Nova una botella desde la ola. Un dibujo infantil mostraba a un duodécimo pasajero aferrado a la cuerda con ambas patas. El abuelo había entrado a rescatarlos."
      ],
      [
        "Sister Argent turned the stamp toward the mirror. In the metal, backwards, was the address of Veyr’s office. “Why haven’t you filed a report?” Nova looked down at her pocket.",
        "La Hermana Argenta giró el sello hacia el espejo. Grabada al revés en el metal estaba la dirección de la oficina de Veyr. «¿Por qué no has puesto la denuncia?». Nova miró su bolsillo."
      ],
      [
        "The Tithe King had charged for two letters. A clerk was being led away for losing one. Nova recognized the girl who always saved her a window seat on the ferry. She let the guards pass.",
        "El Rey del Diezmo había cobrado dos cartas. Se llevaban detenida a una empleada por perder una. Nova reconoció a la muchacha que siempre le guardaba un puesto junto a la ventana del ferry. Dejó pasar a los guardias."
      ],
      [
        "The Mechanist replayed six seconds at the counter. The substitute switched envelopes while Nova waved to Grandpa. She ran to the station. “I lied. Check my pocket.” They released the clerk and took Nova’s badge.",
        "El Mecánico repitió seis segundos en el mostrador. El suplente cambió los sobres mientras Nova saludaba al abuelo. Corrió a la comisaría. «Mentí. Revisen mi bolsillo». Soltaron a la empleada y le quitaron la placa a Nova."
      ],
      [
        "A drop slid down the orchids. The clerk caught it in a thimble. “I’m still angry. I also know where they send undelivered mail.” Nova followed her through the greenhouse.",
        "Una gota resbaló por las orquídeas. La empleada la recogió en un dedal. «Todavía estoy furiosa. También sé adónde mandan el correo sin entregar». Nova la siguió por el invernadero."
      ],
      [
        "Inside the drop the two halves of the moon touched. Seven beams made a path over the frozen sea. At the far end hung a canvas bag with the old post office knot.",
        "Dentro de la gota se tocaron las dos mitades de la luna. Siete rayos trazaron un camino sobre el mar inmóvil. Al final colgaba una valija con el viejo nudo del correo."
      ],
      [
        "The Glass General held up the mailbag. “Badge?” Nova shook her head. The clerk held hers out. “I’ll sign for it.” Nova untied the knot with shaking paws.",
        "El General de Cristal levantó la valija. «¿Placa?». Nova negó con la cabeza. La empleada mostró la suya. «Yo firmo». A Nova le temblaban las patas al desatar el nudo."
      ],
      [
        "The serpent had washed the address away. A drop of seawater brought it back in blue. “To the moon, from the twelve tide keepers of MOTIFF.” The last signature sloped downhill like Grandpa’s shopping lists.",
        "La serpiente había lavado la dirección. Una gota de mar la devolvió en azul. «Para la luna, de los doce guardianes de las mareas de MOTIFF». La última firma iba cuesta abajo como las listas de mercado del abuelo."
      ],
      [
        "The Regent offered to erase her statement and give the badge back. Nova pinned the statement to the lighthouse door where the morning queue would see it. Then she checked the nick in the seal twice.",
        "El Regente ofreció borrar su declaración y devolverle la placa. Nova fijó la declaración en la puerta del faro, a la vista de la fila de la mañana. Luego revisó dos veces la muesca del sello."
      ],
      [
        "Veyr reached for the letter. Nova read it aloud into the drop. “You may come in now. We’re all clear.” The moon closed over its seam. Twelve people stumbled onto the sand. Grandpa sat beside her, wringing out his slippers. “Start at the beginning,” he said. This time she did.",
        "Veyr intentó tomar la carta. Nova leyó en voz alta sobre la gota. «Ya puedes entrar. Estamos a salvo». Se cerró la costura de la luna. Doce personas salieron a tumbos a la arena. El abuelo se sentó a su lado a escurrir las pantuflas. «Empieza por el principio», dijo. Esta vez lo hizo."
      ]
    ]
  }
]
 const tales=[
 ...journeys.map(({hero,intro,chapters})=>[...hero,...intro.map(pair=>pair[0]),chapters.at(-1)[0]]),
 ['Mango','The Shepherd and the Sixth Note','MOTIFF',...mangoOpening.slice(0,3),book[12].scenes.at(-2)[3][0]],
 ['Limón','The House of the Little Lamp','Saffron Quay',...limonOpening.slice(0,3),limonEnding.join(' ')]
 ]
 const memories=book.slice(1,12).map(c=>c.scenes[0].at(-1)[0])
 const bosses=[
 ['Briar Jack','Whisperwood','Untangle the gate’s counting vines','A thorn uncurls into a trail.'],
 ['The Iron Sexton','Bell Foundry','Repair the register of stolen bells','A buried bell tolls once.'],
 ['Admiral Verdigris','Copper Sound','Decode the convoy’s cargo manifest','A ship returns from the mist.'],
 ['Sister Argent','Mirror Marsh','Find the lie among the reflected records','One reflection refuses to vanish.'],
 ['The Tithe King','Gilded Steps','Reconcile the tribute ledger','A gold key falls from the ledger.'],
 ['The Pale Mechanist','Clockwork Reach','Restart the stalled sequence','Time moves forward again.'],
 ['Thorn Empress','Orchid Vault','Trace a signal through the roots','The roots draw a map in the soil.'],
 ['Prism Warden','Sevenfold Spire','Reassemble the broken light paths','Seven banners rise over the pass.'],
 ['The Glass General','Hollow Citadel','Find the flaw in the sentry formation','The sentries lower their blades.'],
 ['The Ink Serpent','Black Estuary','Read the records before the ink dries','A page escapes the black tide.'],
 ['The Ash Regent','Eclipse Bridge','Stabilize the last crossing','The eclipse cracks like an eggshell.'],
 ['Veyr the Unwriter','The Unwritten Throne','Restore the final line of reality','The lost kingdom returns.']
 ]
 const gear=[
 ['Skin','Glacier spirit',65,'#99eaff'],['Skin','Rose dusk',95,'#ffafcb'],['Skin','Aurora royal',145,'#cbb6ff'],
 ['Hat','Daybreak flower crown',75,'#ffcf4c'],['Hat','Star beanie',45,'#9d86ff'],['Hat','Forest beret',35,'#63deae'],
 ['Gem','Ruby heart collar',30,'#f63666'],['Gem','Sea bell collar',45,'#26f8fc'],['Gem','Amethyst tag collar',40,'#be80ff'],
 ['Cape','Sunset bandana',50,'#ff5148'],['Cape','Peacock bandana',60,'#14bfa4'],['Cape','Midnight bandana',80,'#3545ba'],
 ['Glasses','Moon harness',35,'#ffde82'],['Glasses','Storm harness',55,'#23315d'],
 ['Relic','Feather teaser',90,'#c38cff',[0,2,4]],['Relic','Bell ball',110,'#ffac35',[0,2,4]],
 ['Relic','Bamboo chew',80,'#4edccb',[1]],['Relic','Ironwood bone',100,'#ffa448',[1]],
 ['Relic','Comet yarn ball',95,'#44eeff',[3,5]],['Relic','Solar toy mouse',120,'#ffab39',[3,5]],
 // Saves store positions in this list. Only append.
 ['Skin','Siamese coat',110,'#efe0c8',[3,4,5]],['Skin','Tuxedo coat',90,'#3a3744',[3,4,5]],
 ['Skin','Silver tabby coat',100,'#a9b0b6',[3,4,5]],['Skin','Tortoiseshell coat',130,'#a8622f',[3,4,5]],
 ['Skin','Arctic fox coat',110,'#eef3f8',[0]],['Skin','Silver fox coat',130,'#4b4e59',[0]],
 ['Skin','Qinling brown coat',120,'#7a4f33',[1]],['Skin','Snowy owl plumage',110,'#f7f7f5',[2]],['Skin','Barn owl plumage',130,'#d9a45c',[2]]
 ]
 const slots={Skin:'Coat',Hat:'Hat',Gem:'Collar',Cape:'Bandana',Glasses:'Harness',Relic:'Toy'}
 const start=()=>({coins:60,owned:[],looks:{},seen:[],wins:[],chapters:[0,0,0,0,0,0],peak:0,track:-1,skills:[],active:null})
 function fit(hero,id){return !!gear[id]&&!!tales[hero]&&(!gear[id][4]||gear[id][4].includes(hero))}
 function buy(s,h,id){
   if(!fit(h,id))return false
   const [slot,,price]=gear[id]
   if(!s.owned.includes(id)){
     if(price>s.coins)return false
     s.coins-=price;s.owned.push(id)
   }
   const look=s.looks[h]??={}
   if(look[slot]===id)delete look[slot]
   else look[slot]=id
   return true
 }
 function challenge(hero,n){
   const m=[0,0,1,2,3,4,5,6,7,8,9,10][n]
   return 'm'+m+'-'+([0,10,20,30,40,50,60,70,80,80,90,90][n]+[1,2,3,4,0,5][hero])
 }
 function choose(s,t){
   if(!Number.isInteger(t)||t< -1||t>6||(t!==-1&&s.peak<7))return false
   s.track=t;return true
 }
 function begin(s,h){
   const n=s.chapters[h]
   if(!tales[h]||n>=bosses.length||n>s.peak)return false
   s.active={h,n,key:challenge(h,n)};return true
 }
 function win(s,h,key,tier){
   let gain=0,chapter=-1
   if(!s.wins.includes(key)){s.wins.push(key);gain=[10,15,25][tier]}
   const a=s.active
   if(a&&a.h===h&&a.n===s.chapters[h]&&a.n<=s.peak&&a.key===key&&key===challenge(h,a.n)){
     chapter=a.n;s.chapters[h]++;s.active=null;gain+=40+chapter*5
   }
   s.coins+=gain
   return {gain,chapter}
 }
 return {journeys,book,start,mangoOpening,mangoEnding,limonOpening,limonEnding,tales,bosses,memories,gear,slots,fit,buy,begin,choose,win,challenge}
})()
// Specializations are independent of marks. Each lab models one engineering decision.
const guilds=(()=>{
 const paths=[
 ['High Warden of the Obsidian Kernel','Linux administrator','Read permissions, reason about capacity and plan disk blocks.'],
 ['Archon of the Eternal Forge','Backend engineer','Protect request budgets and understand queues and retries.'],
 ['Oracle of the Thousand Minds','AI engineer','Evaluate predictions, batch examples and budget context.'],
 ['Dawnweaver of the Crystal Veil','Frontend engineer','Lay out cards, size images and reason about frame budgets.'],
 ['Sentinel of the Unbroken Seal','Cybersecurity','Apply least privilege, manage sessions and interpret security alerts.'],
 ['Stormlord of the Celestial Fleet','DevOps','Plan replicas, rolling releases and reliability budgets.'],
 ['Legendary Master of the Six Crowns','Legendary Master','Complete all 18 trials across the six orders. Each victory carries over.']
 ]
 // title, problem, underlying principle, correct decision, distractor, integer model
 const labs=[
 ['The permission scroll','x is one octal permission digit (0–7). Print 1 if it grants writing and 0 otherwise. Ignore y.','In chmod, read is 4, write is 2 and execute is 1. Look at the second binary digit.','6 grants read and write','5 grants read and write',(x,y)=>Math.floor(x/2)%2],
 ['The crowded archive','x MiB are used on a y MiB volume. Print the whole percentage used, rounding down.','df reports capacity by filesystem. du estimates space used by a directory tree. Multiply before integer division.','Use df for filesystem capacity','Use pwd for filesystem capacity',(x,y)=>Math.floor(100*x/y)],
 ['The last block','Store an x-byte file in blocks of y bytes. Print unused bytes inside the final block. An empty file wastes zero.','Partial blocks still occupy a whole allocation unit. A file ending exactly on a boundary has zero slack.','Count a partial block once','Discard the partial block',(x,y)=>(y-x%y)%y],
 ['A flood of orders','x requests arrive while the worker can serve y. Print the number left waiting. The queue begins empty.','Excess work accumulates in a queue. A bounded queue limits memory growth and lets the service reject excess demand.','Bound the waiting queue','Always accept an unlimited backlog',(x,y)=>Math.max(0,x-y)],
 ['The duplicate courier','x events arrive, including y duplicate deliveries. Print how many distinct events remain.','A retried message can reach the same handler twice. Recording a stable event ID with the change can prevent repeating a side effect.','Reuse the original event ID','Issue a fresh ID on every retry',(x,y)=>x-y],
 ['The last millisecond','The caller gives x milliseconds. Two serial calls each cost y milliseconds. Reserve another 5 ms for the response. Print the nonnegative time remaining.','A deadline applies to the entire request. Pass remaining time downstream and bound each retry.','Share a single deadline','Give every retry the full budget again',(x,y)=>Math.max(0,x-2*y-5)],
 ['The oracle’s judgment','x predictions are true positives and y are false positives. Print precision as a whole percent rounded down.','Precision answers how many positive predictions were correct. Recall measures how many actual positives were detected.','Use predicted positives as denominator','Use all actual positives as denominator',(x,y)=>Math.floor(100*x/(x+y))],
 ['The caravan of samples','Divide x examples into batches of size y. Print the number of batches, including a partial last one.','A batch is a group of examples processed together. Dropping an incomplete final batch can exclude evaluation examples.','Keep every evaluation example','Silently drop the remainder',(x,y)=>Math.ceil(x/y)],
 ['Window of prophecy','A model has an x-token context limit. Reserve y tokens for the answer and 8 tokens for fixed instructions. Print the remaining nonnegative input capacity.','Input and output share a finite context in this model. Keep essential instructions and trim low-priority material first.','Reserve answer space before adding documents','Fill the entire budget with documents',(x,y)=>Math.max(0,x-y-8)],
 ['The responsive hall','Fit cards of width y in a container of width x. Each adjacent pair needs a 2 px gap. Print the maximum number that fits.','For n cards there are n − 1 gaps. Add one gap to the container and to each card before dividing.','Count gaps only between cards','Add a gap after every card',(x,y)=>Math.floor((x+2)/(y+2))],
 ['Paint the banner','An image is x CSS pixels wide. The device has integer pixel ratio y. Print the minimum source width for a one-to-one physical pixel match.','A dense screen uses multiple device pixels per CSS pixel. Responsive image candidates let browsers select an appropriate source.','Offer width variants','Always fetch the largest image',(x,y)=>x*y],
 ['The frozen frame','A scene has a 16 ms frame budget. Scripting takes x ms and rendering takes y ms. Print how far over budget the frame runs, or zero.','Long tasks can delay input and paint. Profile the expensive stage before changing rendering behavior.','Measure both stages','Ignore rendering time',(x,y)=>Math.max(0,x+y-16)],
 ['Narrow the gate','An account holds x permissions and needs exactly y of them. Return how many unnecessary grants should be removed.','Least privilege limits each identity to permissions required for its role. Review inherited grants as well as direct ones.','Review effective permissions','Give every account an admin role',(x,y)=>x-y],
 ['The expired seal','A session is x minutes old with lifetime y. Print 1 if still valid, 0 at expiry or later.','Expiry must be enforced when the service handles a request. A visible countdown is only feedback.','Validate expiry on the server','Trust a client countdown',(x,y)=>Number(x<y)],
 ['The signal tower','x alerts are confirmed incidents. Another y are false alarms. Print false alarms as a whole percentage of all alerts, rounded down.','This measures the fraction of raised alerts that are false. It differs from the false positive rate over all actual negatives.','Review a labeled alert sample','Treat every alert as a confirmed incident',(x,y)=>Math.floor(100*y/(x+y))],
 ['The replica fleet','x requests arrive per second. Each replica can handle y. Print the minimum replica count with at least one spare beyond estimated demand.','Round demand up to the next whole replica before adding spare capacity. Real sizing also considers latency and peak load.','Plan capacity for a replica failure','Assume all replicas remain healthy',(x,y)=>Math.ceil(x/y)+1],
 ['A rolling dawn','x replicas are desired. At most y may be unavailable during a rollout. Print the minimum available count.','Readiness determines which instances can serve traffic. Wait for replacements to be ready before retiring more old instances.','Gate replacement on readiness','Route requests to every starting process',(x,y)=>x-y],
 ['The error treasury','A 99% success objective allows one failure per 100 requests. x requests have completed and y failed. Print the remaining whole failure budget, clamped at zero.','A service level objective defines a target over a window. An exhausted budget is a reason to prioritize reliability work.','Review failures before expanding the rollout','Reset the counter at every deployment',(x,y)=>Math.max(0,Math.floor(x/100)-y)]
 ]
 function fixtures(i){
   let pairs=[[5,2],[0,3],[8,4],[7,7],[1,4],[19,3],[24,6],[35,9],[100,11],[13,1]]
   if(i===0)pairs=Array.from({length:8},(_,x)=>[x,1])
   if(i===1)pairs=[[2,5],[0,3],[4,4],[3,7],[7,11],[4,32],[8,13],[9,91]]
   if([4,12,16].includes(i))pairs=[[4,4],[5,2],[7,3],[19,3],[11,7],[32,4],[13,8],[91,9]]
   if(i===17)pairs=[[500,2],[99,1],[200,2],[1900,6],[120,9],[900,1],[1099,1],[2000,25]]
   return pairs.map(([x,y])=>[x+'\n'+y,String(labs[i][5](x,y))])
 }
 function order(t){return t===6?Array.from({length:18},(_,i)=>i):[0,1,2].map(j=>t*3+j)}
 function next(s){return s.peak>=7&&s.track>=0?order(s.track).find(i=>!s.skills.includes(i)):undefined}
 function complete(s,i){
   if(!labs[i]||next(s)!==i)return false
   s.skills.push(i);s.coins+=30;return true
 }
 return {paths,labs,fixtures,order,next,complete}
})()
// Self-assessed project milestones are separate from graded Diamond trials.
const studyPlan=(()=>{
 const resources={
  "0":["https://developer.android.com/courses/pathways/android-basics-compose-unit-1-pathway-1", "https://developer.android.com/courses/pathways/android-basics-compose-unit-1-pathway-1?hl=es-419", "Kotlin basics", "Fundamentos de Kotlin"],
  "40":["https://developer.android.com/courses/pathways/android-basics-compose-unit-2-pathway-1", "https://developer.android.com/courses/pathways/android-basics-compose-unit-2-pathway-1?hl=es-419", "Kotlin classes", "Clases en Kotlin"],
  "41":["https://developer.android.com/courses/pathways/android-basics-compose-unit-3-pathway-1", "https://developer.android.com/courses/pathways/android-basics-compose-unit-3-pathway-1?hl=es-419", "Kotlin collections", "Colecciones en Kotlin"],
  "1":["https://git-scm.com/book/en/v2", "https://git-scm.com/book/es/v2", "Pro Git", "Pro Git"],
  "11":["https://www.debian.org/doc/manuals/debian-reference/ch01.en.html", "https://www.debian.org/doc/manuals/debian-reference/ch01.es.html", "Debian · 1", "Debian · 1"],
  "2":["https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview", "https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Overview", "HTTP overview", "Fundamentos de HTTP"],
  "27":["https://www.debian.org/doc/manuals/debian-reference/ch04.en.html", "https://www.debian.org/doc/manuals/debian-reference/ch04.es.html", "Debian · 4", "Debian · 4"],
  "26":["https://www.debian.org/doc/manuals/debian-reference/ch09.en.html", "https://www.debian.org/doc/manuals/debian-reference/ch09.es.html", "Debian · 9", "Debian · 9"],
  "12":["https://www.debian.org/doc/manuals/debian-reference/ch05.en.html", "https://www.debian.org/doc/manuals/debian-reference/ch05.es.html", "Debian · 5", "Debian · 5"],
  "23":["https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring", "https://learn.microsoft.com/es-es/azure/architecture/patterns/health-endpoint-monitoring", "Health checks", "Controles de estado"],
  "24":["https://refactoring.guru/design-patterns", "https://refactoring.guru/es/design-patterns", "Design patterns", "Patrones de diseño"],
  "3":["https://learn.microsoft.com/en-us/training/modules/introduction-to-transact-sql/", "https://learn.microsoft.com/es-es/training/modules/introduction-to-transact-sql/", "SQL queries", "Consultas SQL"],
  "28":["https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design", "https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-design", "API design", "Diseño de API"],
  "4":["https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status", "https://developer.mozilla.org/es/docs/Web/HTTP/Reference/Status", "Status codes", "Códigos de estado"],
  "5":["https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication", "https://developer.mozilla.org/es/docs/Web/HTTP/Guides/Authentication", "HTTP authentication", "Autenticación HTTP"],
  "19":["https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview", "https://learn.microsoft.com/es-es/security/zero-trust/zero-trust-overview", "Zero trust", "Confianza cero"],
  "29":["https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-implementation", "https://learn.microsoft.com/es-es/azure/architecture/best-practices/api-implementation", "API implementation", "Implementación de API"],
  "30":["https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-gradle", "https://docs.github.com/es/actions/tutorials/build-and-test-code/java-with-gradle", "Java + Gradle", "Java + Gradle"],
  "48":["https://dev.java/learn/api/streams/", "https://www.ibm.com/es-es/think/topics/java", "Java", "Java"],
  "42":["https://developer.android.com/kotlin/coroutines", "https://developer.android.com/kotlin/coroutines?hl=es-419", "Kotlin coroutines", "Corrutinas de Kotlin"],
  "43":["https://developer.android.com/kotlin/flow", "https://developer.android.com/kotlin/flow?hl=es-419", "Kotlin Flow", "Kotlin Flow"],
  "6":["https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside", "https://learn.microsoft.com/es-es/azure/architecture/patterns/cache-aside", "Cache-aside", "Caché bajo demanda"],
  "7":["https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling", "https://learn.microsoft.com/es-es/azure/architecture/patterns/queue-based-load-leveling", "Queue leveling", "Nivelación de carga"],
  "49":["https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber", "https://learn.microsoft.com/es-es/azure/architecture/patterns/publisher-subscriber", "Publish and subscribe", "Publicación y suscripción"],
  "8":["https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker", "https://learn.microsoft.com/es-es/azure/architecture/patterns/circuit-breaker", "Circuit breaker", "Disyuntor"],
  "39":["https://learn.microsoft.com/en-us/azure/architecture/patterns/retry", "https://learn.microsoft.com/es-es/azure/architecture/patterns/retry", "Retry pattern", "Patrón de reintento"],
  "9":["https://learn.microsoft.com/en-us/azure/architecture/patterns/saga", "https://learn.microsoft.com/es-es/azure/architecture/patterns/saga", "Saga", "Saga"],
  "47":["https://google.github.io/comprehensive-rust/", "https://google.github.io/comprehensive-rust/es/", "Comprehensive Rust", "Comprehensive Rust"],
  "13":["https://docs.python.org/3/tutorial/", "https://docs.python.org/es/3/tutorial/", "Python tutorial", "Tutorial de Python"],
  "37":["https://developers.google.com/edu/python/lists", "https://developers.google.com/edu/python/lists?hl=es-419", "Python lists", "Listas de Python"],
  "34":["https://developers.google.com/machine-learning/crash-course/overfitting/overfitting", "https://developers.google.com/machine-learning/crash-course/overfitting/overfitting?hl=es-419", "Overfitting", "Sobreajuste"],
  "14":["https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall", "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419", "Classification metrics", "Métricas de clasificación"],
  "15":["https://huggingface.co/learn/llm-course/chapter1/1", "https://huggingface.co/learn/llm-course/es/chapter1/1", "LLM course", "Curso de modelos de lenguaje"],
  "35":["https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview", "https://learn.microsoft.com/es-es/azure/search/retrieval-augmented-generation-overview", "Retrieval and generation", "Recuperación y generación"],
  "16":["https://developer.mozilla.org/en-US/docs/Learn_web_development", "https://developer.mozilla.org/es/docs/Learn_web_development", "Web development", "Desarrollo web"],
  "17":["https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide", "JavaScript guide", "Guía de JavaScript"],
  "38":["https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise", "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise", "Promises", "Promesas"],
  "18":["https://react.dev/learn", "https://es.react.dev/learn", "React quick start", "Inicio rápido de React"],
  "31":["https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility", "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Accessibility", "Web accessibility", "Accesibilidad web"],
  "32":["https://developer.mozilla.org/en-US/docs/Web/Performance", "https://developer.mozilla.org/es/docs/Web/Performance", "Web performance", "Rendimiento web"],
  "20":["https://learn.microsoft.com/en-us/azure/architecture/patterns/gatekeeper", "https://learn.microsoft.com/es-es/azure/architecture/patterns/gatekeeper", "Gatekeeper", "Guardián"],
  "36":["https://docs.github.com/en/code-security/getting-started/securing-your-repository", "https://docs.github.com/es/code-security/getting-started/securing-your-repository", "Repository security", "Seguridad del repositorio"],
  "21":["https://docs.github.com/en/actions/get-started/understand-github-actions", "https://docs.github.com/es/actions/get-started/understand-github-actions", "GitHub Actions", "GitHub Actions"],
  "33":["https://learn.microsoft.com/en-us/azure/architecture/patterns/throttling", "https://learn.microsoft.com/es-es/azure/architecture/patterns/throttling", "Throttling", "Limitación de tráfico"],
  "45":["https://kubernetes.io/docs/concepts/containers/", "https://kubernetes.io/es/docs/concepts/containers/", "Containers", "Contenedores"],
  "22":["https://kubernetes.io/docs/concepts/overview/", "https://kubernetes.io/es/docs/concepts/overview/", "Kubernetes", "Kubernetes"]
 }
 const groups={
  "core":[
   {"area": "core", "id": "core-0", "lab": "0.0", "minutes": 30, "title": ["Your first Kotlin program", "Tu primer programa en Kotlin"], "task": ["Predict the price of three tickets, then write a function using val and Int. Test zero tickets and reject negative counts.", "Predice el costo de tres entradas y escribe una función con val e Int. Prueba con cero entradas y rechaza cantidades negativas."], "refs": [0], "optional": false, "book": ["Kotlin in Action (1 ed.)", "2"]},
   {"area": "core", "id": "core-1", "lab": "0.15", "minutes": 45, "title": ["Decisions and missing data", "Decisiones y datos ausentes"], "task": ["Use when and nullable types to price a delivery. Show why a missing distance must give a different result from zero.", "Usa when y tipos anulables para calcular un envío. Demuestra por qué una distancia desconocida debe dar un resultado distinto de cero."], "refs": [40], "optional": false, "book": ["Kotlin in Action (1 ed.)", "2"]},
   {"area": "core", "id": "core-2", "lab": "1.1", "minutes": 60, "title": ["Collections and complexity", "Colecciones y complejidad"], "task": ["Count duplicate order IDs with a list, then a map. Double the input and compare the number of lookups.", "Cuenta pedidos duplicados con una lista y luego con un mapa. Duplica la entrada y compara la cantidad de búsquedas."], "refs": [41], "optional": false, "book": ["Kotlin in Action (1 ed.)", "3"]},
   {"area": "core", "id": "core-3", "lab": "terminal", "minutes": 40, "title": ["Version control", "Control de versiones"], "task": ["Read Pro Git chapters 1–3. In a local repository, commit two changes on a branch and undo one without losing the other.", "Lee los capítulos 1 a 3 de Pro Git. En un repositorio local guarda dos cambios en una rama y revierte uno sin perder el otro."], "refs": [1], "optional": false},
   {"area": "core", "id": "core-4", "lab": "terminal", "minutes": 40, "title": ["Shell and files", "Consola y archivos"], "task": ["In the terminal, locate a project, list hidden files and filter a log. Explain the working directory before each command.", "En la terminal localiza un proyecto, lista archivos ocultos y filtra un registro. Explica el directorio de trabajo antes de cada comando."], "refs": [11], "optional": false},
   {"area": "core", "id": "core-5", "lab": "architecture", "minutes": 45, "title": ["From browser to server", "Del navegador al servidor"], "task": ["Draw DNS lookup, connection, HTTP request and response. Label the method, path, headers and status of one request.", "Dibuja la consulta DNS, la conexión, la solicitud HTTP y la respuesta. Identifica método, ruta, cabeceras y estado de una solicitud."], "refs": [2], "optional": false}
  ],
  "linux":[
   {"area": "linux", "id": "linux-0", "lab": "terminal", "minutes": 45, "title": ["Users and permissions", "Usuarios y permisos"], "task": ["Read Debian Reference `4. Give a service read access to one file. Explain why it cannot edit it and check with a second user in a sandbox.", "Lee la sección 4 de la Referencia de Debian. Da a un servicio permiso de lectura sobre un archivo. Explica por qué no puede editarlo y compruébalo con otro usuario en un entorno de prueba."], "refs": [27], "optional": false},
   {"area": "linux", "id": "linux-1", "lab": "terminal", "minutes": 50, "title": ["Processes and logs", "Procesos y registros"], "task": ["Identify a process by PID, find its log and write down the first error before restarting it in a test VM.", "Identifica un proceso por PID, ubica su registro y anota el primer error antes de reiniciarlo en una máquina virtual de prueba."], "refs": [26], "optional": false},
   {"area": "linux", "id": "linux-2", "lab": "terminal", "minutes": 50, "title": ["Network diagnosis", "Diagnóstico de red"], "task": ["Trace a failed local request. Check address resolution, listening port and HTTP status separately. Name the failed layer.", "Rastrea una solicitud local fallida. Comprueba por separado resolución de nombres, puerto y estado HTTP. Identifica la capa que falló."], "refs": [12], "optional": false},
   {"area": "linux", "id": "linux-3", "lab": "terminal", "minutes": 45, "title": ["Storage and recovery", "Almacenamiento y recuperación"], "task": ["Compare df and du on a test directory. Archive it, restore to another path and compare the files.", "Compara df y du en un directorio de prueba. Empaquétalo, restaura en otra ruta y compara los archivos."], "refs": [11], "optional": false},
   {"area": "linux", "id": "linux-4", "lab": "terminal", "minutes": 90, "title": ["Project · Restore a service", "Proyecto · Recuperar un servicio"], "task": ["Write a runbook for a stopped service. Have someone follow it in a VM and confirm recovery with a health request and a log entry.", "Redacta una guía para recuperar un servicio detenido. Pide que la prueben en una máquina virtual y confirma la recuperación con una solicitud de estado y una entrada de registro."], "refs": [23], "optional": false}
  ],
  "backend":[
   {"area": "backend", "id": "backend-0", "lab": "2.5", "minutes": 50, "title": ["Model the domain", "Modelar el dominio"], "task": ["Define Order, Money and a payment interface. Prevent negative totals and substitute a fake payment provider in a test.", "Define Pedido, Dinero y una interfaz de pago. Impide totales negativos y sustituye al proveedor por uno simulado en una prueba."], "refs": [40], "optional": false, "book": ["Kotlin in Action (1 ed.)", "4"]},
   {"area": "backend", "id": "backend-1", "lab": "3.3", "minutes": 50, "title": ["Functional transformations", "Transformaciones funcionales"], "task": ["Filter paid orders, group by customer and reduce to totals. Verify the input list is unchanged and the empty case works.", "Filtra pedidos pagados, agrupa por cliente y suma sus valores. Comprueba que la lista original quedó intacta y que funciona el caso vacío."], "refs": [41], "optional": false, "book": ["Kotlin in Action (1 ed.)", "5"]},
   {"area": "backend", "id": "backend-2", "lab": "6.0", "minutes": 55, "title": ["Design patterns", "Patrones de diseño"], "task": ["Read Strategy and Factory Method. Replace a discount conditional with two interchangeable rules. Explain who chooses the rule and who creates it.", "Lee Estrategia y Método Fábrica. Sustituye una condición de descuentos por dos reglas intercambiables. Explica quién escoge la regla y quién la crea."], "refs": [24], "optional": false, "book": ["Head First Design Patterns", "1"]},
   {"area": "backend", "id": "backend-3", "lab": "7.6", "minutes": 80, "title": ["Relational data and SQL", "Datos relacionales y SQL"], "task": ["Create customers and orders with primary and foreign keys. Compare INNER JOIN and LEFT JOIN for a customer with no orders. Check totals against a hand count.", "Crea clientes y pedidos con claves primarias y foráneas. Compara INNER JOIN y LEFT JOIN para un cliente sin pedidos. Contrasta los totales con un cálculo manual."], "refs": [3], "optional": false},
   {"area": "backend", "id": "backend-4", "lab": "8.1", "minutes": 90, "title": ["Build a Spring Boot API", "Crear una API con Spring Boot"], "task": ["Implement POST and GET for orders with a controller, service and repository. Show 201, 400 and 404 responses using three requests.", "Implementa POST y GET de pedidos con controlador, servicio y repositorio. Demuestra las respuestas 201, 400 y 404 con tres solicitudes."], "refs": [28, 4], "optional": false},
   {"area": "backend", "id": "backend-5", "lab": "8.2", "minutes": 60, "title": ["Identity and ownership", "Identidad y propiedad"], "task": ["Separate authentication from authorization. Test an anonymous request, an owner and a second account. Only the owner may read the order.", "Separa autenticación de autorización. Prueba una solicitud anónima, el propietario y otra cuenta. Solo el propietario debe poder leer el pedido."], "refs": [5, 19], "optional": false},
   {"area": "backend", "id": "backend-6", "lab": "8.9", "minutes": 75, "title": ["Integration tests and Java", "Pruebas de integración y Java"], "task": ["Run a Gradle build on a clean checkout. Test invalid input, persistence and rollback. Break a validation rule and confirm the test fails.", "Ejecuta Gradle desde una copia limpia. Prueba entradas inválidas, persistencia y reversión. Rompe una regla de validación y confirma que la prueba falla."], "refs": [29, 30], "optional": false},
   {"area": "backend", "id": "backend-7", "lab": "9.3", "minutes": 60, "title": ["Java streams and Kotlin collections", "Flujos de Java y colecciones de Kotlin"], "task": ["Implement the same customer report in Java and Kotlin. Compare stream filtering with Kotlin sequences and verify both totals on duplicate rows.", "Implementa el mismo informe de clientes en Java y Kotlin. Compara el filtrado de flujos con las secuencias de Kotlin y verifica ambos totales con filas duplicadas."], "refs": [48, 41], "optional": false, "book": ["Modern Java in Action", "4"]},
   {"area": "backend", "id": "backend-8", "lab": "4.5", "minutes": 75, "title": ["Coroutines and cancellation", "Corrutinas y cancelación"], "task": ["Fetch two independent quotes inside a structured scope. Delay one source and prove a timeout releases its resources.", "Consulta dos cotizaciones independientes en un ámbito estructurado. Retrasa una fuente y demuestra que al vencer el plazo se liberan sus recursos."], "refs": [42, 43], "optional": false},
   {"area": "backend", "id": "backend-9", "lab": "5.1", "minutes": 75, "title": ["Threads and race conditions", "Hilos y condiciones de carrera"], "task": ["Trace two withdrawals reading the same balance. Force the interleaving with a barrier, protect the update and rerun the test.", "Rastrea dos retiros que leen el mismo saldo. Fuerza el intercalado con una barrera, protege la actualización y repite la prueba."], "refs": [42], "optional": false, "book": ["Java Concurrency in Practice", "2"]},
   {"area": "backend", "id": "backend-10", "lab": "7.8", "minutes": 60, "title": ["Indexes and caching", "Índices y caché"], "task": ["Compare a query plan before and after adding an index. Cache the result, update the order and verify the next read is fresh.", "Compara el plan de consulta antes y después de agregar un índice. Guarda el resultado en caché, actualiza el pedido y verifica la siguiente lectura."], "refs": [6], "optional": false},
   {"area": "backend", "id": "backend-11", "lab": "messages", "minutes": 75, "title": ["Queues and event delivery", "Colas y entrega de eventos"], "task": ["Trace one order through Kafka, RabbitMQ and NATS in the simulator. Replay a delivery and show how an event ID prevents a second charge.", "Sigue un pedido por Kafka, RabbitMQ y NATS en el simulador. Repite una entrega y muestra cómo el identificador del evento evita un segundo cobro."], "refs": [7, 49], "optional": false},
   {"area": "backend", "id": "backend-12", "lab": "flow", "minutes": 60, "title": ["Timeouts and circuit breakers", "Tiempos de espera y disyuntores"], "task": ["Slow the payment service. Compare retries with an open circuit and record queue depth, latency and the recovery condition.", "Retrasa el servicio de pagos. Compara reintentos con un circuito abierto y registra la cola, la latencia y la condición de recuperación."], "refs": [8, 39], "optional": false},
   {"area": "backend", "id": "backend-13", "lab": "flow", "minutes": 150, "title": ["Project · Reliable checkout", "Proyecto · Compra confiable"], "task": ["Connect orders, stock and payment with a saga. Fail payment after reserving stock. Show compensation, a safe duplicate retry and an observable final state.", "Conecta pedidos, inventario y pagos con una saga. Provoca un fallo de pago después de reservar inventario. Demuestra compensación, reintento seguro y estado final observable."], "refs": [9, 23], "optional": false},
   {"area": "backend", "id": "backend-14", "lab": "10.6", "minutes": 60, "title": ["Extension · Rust ownership", "Ampliación · Propiedad en Rust"], "task": ["Port the order parser to Rust. Borrow its input and return Result. Demonstrate a valid order and malformed data without a panic.", "Pasa el lector de pedidos a Rust. Toma la entrada prestada y devuelve Result. Demuestra un pedido válido y datos mal formados sin provocar un pánico."], "refs": [47], "optional": true, "book": ["The Rust Programming Language", "4"]},
   {"area": "backend", "id": "backend-15", "lab": "11.0", "minutes": 75, "title": ["Extension · Rust workers", "Ampliación · Trabajadores en Rust"], "task": ["Decode a binary order ID, send it through a channel and join the worker. Test shutdown when the sender closes.", "Decodifica un identificador binario, envíalo por un canal y espera al hilo trabajador. Prueba el cierre al desconectar el emisor."], "refs": [47], "optional": true, "book": ["The Rust Programming Language", "16"]}
  ],
  "ai-engineer":[
   {"area": "ai-engineer", "id": "ai-engineer-0", "lab": "ide", "minutes": 60, "title": ["Python for datasets", "Python para conjuntos de datos"], "task": ["Read Python tutorial sections 3–5. Parse labeled support tickets into lists and dictionaries. Report missing labels separately.", "Lee las secciones 3 a 5 del tutorial de Python. Convierte solicitudes etiquetadas en listas y diccionarios. Informa por separado las etiquetas ausentes."], "refs": [13, 37], "optional": false},
   {"area": "ai-engineer", "id": "ai-engineer-1", "lab": "ide", "minutes": 60, "title": ["Training and validation", "Entrenamiento y validación"], "task": ["Split tickets by customer before training. Build a majority baseline and confirm no customer appears in both sets.", "Divide las solicitudes por cliente antes de entrenar. Crea una referencia con la clase mayoritaria y confirma que ningún cliente aparece en ambos grupos."], "refs": [34], "optional": false},
   {"area": "ai-engineer", "id": "ai-engineer-2", "lab": "ide", "minutes": 50, "title": ["Evaluate a classifier", "Evaluar un clasificador"], "task": ["Build a confusion matrix for 20 tickets. Compute precision and recall, then justify which error is costlier.", "Construye una matriz de confusión para 20 solicitudes. Calcula precisión y exhaustividad y justifica qué error cuesta más."], "refs": [14], "optional": false},
   {"area": "ai-engineer", "id": "ai-engineer-3", "lab": "ide", "minutes": 75, "title": ["Tokens and inference", "Tokens e inferencia"], "task": ["Compare two prompts on five fixed tickets. Reserve output space and record input length, latency and wrong labels.", "Compara dos instrucciones con cinco solicitudes fijas. Reserva espacio de salida y registra longitud de entrada, latencia y errores."], "refs": [15], "optional": false},
   {"area": "ai-engineer", "id": "ai-engineer-4", "lab": "architecture", "minutes": 120, "title": ["Project · Grounded assistant", "Proyecto · Asistente con fuentes"], "task": ["Index five help articles. Test ten questions including three with no answer. Require a matching source or an explicit abstention and record failures.", "Indexa cinco artículos de ayuda. Prueba diez preguntas, tres sin respuesta. Exige una fuente pertinente o una abstención explícita y registra los errores."], "refs": [35], "optional": false}
  ],
  "frontend":[
   {"area": "frontend", "id": "frontend-0", "lab": "ide", "minutes": 60, "title": ["HTML and responsive CSS", "HTML y CSS adaptable"], "task": ["Build an order form with semantic labels and a grid. Check at 320 and 1024 pixels without horizontal scrolling.", "Construye un formulario de pedidos con etiquetas semánticas y una cuadrícula. Comprueba anchos de 320 y 1024 píxeles sin desplazamiento horizontal."], "refs": [16], "optional": false},
   {"area": "frontend", "id": "frontend-1", "lab": "ide", "minutes": 55, "title": ["JavaScript and events", "JavaScript y eventos"], "task": ["Render the order list from an array. Handle submit and prevent duplicate rows on a second click.", "Muestra pedidos desde un arreglo. Gestiona el envío y evita filas duplicadas al hacer clic dos veces."], "refs": [17], "optional": false},
   {"area": "frontend", "id": "frontend-2", "lab": "ide", "minutes": 55, "title": ["Asynchronous requests", "Solicitudes asíncronas"], "task": ["Fetch orders and show loading, empty, success and error states. Test an offline request and a retry.", "Consulta pedidos y muestra los estados de carga, vacío, éxito y error. Prueba sin conexión y reintenta."], "refs": [38, 4], "optional": false},
   {"area": "frontend", "id": "frontend-3", "lab": "ide", "minutes": 75, "title": ["React components and state", "Componentes y estado en React"], "task": ["Split the screen into a filter, list and detail view. Keep a single selected ID and test selection after filtering.", "Divide la pantalla en filtro, lista y detalle. Mantén un único identificador seleccionado y prueba la selección después de filtrar."], "refs": [18], "optional": false},
   {"area": "frontend", "id": "frontend-4", "lab": "ide", "minutes": 100, "title": ["Project · Accessible dashboard", "Proyecto · Panel accesible"], "task": ["Finish an order dashboard. Complete a search with the keyboard, announce failures and compare render times before and after one change.", "Termina un panel de pedidos. Completa una búsqueda con el teclado, anuncia los errores y compara tiempos de renderizado antes y después de un cambio."], "refs": [31, 32], "optional": false}
  ],
  "cyber-security":[
   {"area": "cyber-security", "id": "cyber-security-0", "lab": "architecture", "minutes": 45, "title": ["Trust boundaries", "Límites de confianza"], "task": ["Diagram the browser, API and database. Mark where identity, sensitive data and requests cross each boundary.", "Dibuja navegador, API y base de datos. Marca dónde cruzan cada límite la identidad, los datos sensibles y las solicitudes."], "refs": [12, 2], "optional": false},
   {"area": "cyber-security", "id": "cyber-security-1", "lab": "terminal", "minutes": 50, "title": ["Least privilege", "Privilegio mínimo"], "task": ["Make an access matrix for a reader, editor and service. Remove one unused permission and prove the allowed task still works.", "Crea una matriz de acceso para lector, editor y servicio. Retira un permiso innecesario y demuestra que la tarea permitida sigue funcionando."], "refs": [19, 27], "optional": false},
   {"area": "cyber-security", "id": "cyber-security-2", "lab": "8.2", "minutes": 55, "title": ["Sessions and access checks", "Sesiones y controles de acceso"], "task": ["Write tests for expired sessions, logout and cross-account access using synthetic data. Confirm denials reveal no private fields.", "Prueba sesiones vencidas, cierre de sesión y acceso entre cuentas con datos ficticios. Confirma que los rechazos no muestran campos privados."], "refs": [5, 20], "optional": false},
   {"area": "cyber-security", "id": "cyber-security-3", "lab": "terminal", "minutes": 55, "title": ["Repository safeguards", "Protección del repositorio"], "task": ["Review a practice repository for dependency alerts and CI permissions. Document who reviews updates and how to roll back.", "Revisa alertas de dependencias y permisos de integración continua en un repositorio de práctica. Documenta quién revisa actualizaciones y cómo revertirlas."], "refs": [36, 21], "optional": false},
   {"area": "cyber-security", "id": "cyber-security-4", "lab": "architecture", "minutes": 100, "title": ["Project · Incident exercise", "Proyecto · Simulacro de incidentes"], "task": ["Use simulated alerts to reconstruct a timeline. Identify false positives and write containment, recovery and verification steps without logging secrets.", "Reconstruye una cronología con alertas simuladas. Identifica falsos positivos y redacta pasos de contención, recuperación y verificación sin registrar secretos."], "refs": [23, 33], "optional": false}
  ],
  "devops":[
   {"area": "devops", "id": "devops-0", "lab": "terminal", "minutes": 45, "title": ["Service operations", "Operación de servicios"], "task": ["Document how to start a local service, locate logs, check its port and stop it cleanly. Repeat from a fresh shell.", "Documenta cómo iniciar un servicio local, localizar registros, verificar el puerto y detenerlo. Repite desde otra consola."], "refs": [26, 12], "optional": false},
   {"area": "devops", "id": "devops-1", "lab": "terminal", "minutes": 60, "title": ["Continuous integration", "Integración continua"], "task": ["Run a Gradle test job on pull requests. Demonstrate one failing build and one passing build for the same test.", "Ejecuta pruebas de Gradle al proponer cambios. Demuestra una compilación fallida y otra exitosa para la misma prueba."], "refs": [21, 30], "optional": false},
   {"area": "devops", "id": "devops-2", "lab": "terminal", "minutes": 65, "title": ["Containers and images", "Contenedores e imágenes"], "task": ["Package the service with a versioned image. Start it twice with different configuration and verify the image stays unchanged.", "Empaqueta el servicio en una imagen versionada. Inícialo dos veces con distinta configuración y verifica que la imagen no cambie."], "refs": [45], "optional": false},
   {"area": "devops", "id": "devops-3", "lab": "architecture", "minutes": 80, "title": ["Kubernetes and rollouts", "Kubernetes y despliegues graduales"], "task": ["Sketch a deployment, service and readiness check. Calculate how many replicas must stay ready during an update.", "Dibuja un despliegue, un servicio y un control de disponibilidad. Calcula cuántas réplicas deben estar listas durante una actualización."], "refs": [22], "optional": false},
   {"area": "devops", "id": "devops-4", "lab": "flow", "minutes": 120, "title": ["Project · Recovery drill", "Proyecto · Ensayo de recuperación"], "task": ["Set an availability target and calculate its error budget. Simulate a bad release, roll back and prove recovery against the target.", "Define un objetivo de disponibilidad y calcula su presupuesto de errores. Simula una versión defectuosa, revierte el despliegue y comprueba la recuperación."], "refs": [23, 8], "optional": false}
  ],
  "legend":[
   {"area": "legend", "id": "legend-0", "lab": "architecture", "minutes": 180, "title": ["Project · MOTIFF service desk", "Proyecto · Centro de ayuda de MOTIFF"], "task": ["Connect a web client, API, knowledge assistant and Linux deployment. Demonstrate a denied request, a failed release and recovery. Hand over a diagram, tests and runbook.", "Integra cliente web, API, asistente y despliegue Linux. Demuestra una solicitud denegada, una versión fallida y la recuperación. Entrega diagrama, pruebas y guía operativa."], "refs": [9, 35], "optional": false}
  ]
 }
 const roles=['linux','backend','ai-engineer','frontend','cyber-security','devops','legend']
 const links=['linux','backend','ai-engineer','frontend','cyber-security','devops','system-design']
 const words=[
 ['Study routes','Rutas de estudio'],['Explore study route','Explorar ruta de estudio'],['Shared foundations','Bases comunes'],['Resume study','Continuar estudiando'],['Next project task','Siguiente tarea del proyecto'],['Study plan complete','Plan de estudio completado'],['Completed steps','Pasos completados'],['Mark task complete','Marcar tarea completada'],['Undo completion','Desmarcar tarea'],['Try first, read in either language, then repeat without notes. Mark a task when you can demonstrate the result.','Intenta primero, lee en el idioma que prefieras y repite sin apuntes. Marca la tarea cuando puedas demostrar el resultado.'],
 ['Open related exercise','Abrir ejercicio relacionado'],['Terminal simulator','Simulador de terminal'],['Design lab','Laboratorio de diseño'],['Message simulator','Simulador de mensajes'],['Workflow simulator','Simulador de flujos'],['Exercise passed','Ejercicio aprobado'],['Study time','Tiempo de estudio'],['Required steps','Pasos obligatorios'],['Optional extensions','Ampliaciones opcionales'],['Book chapter','Capítulo del libro'],['Roadmap sources','Mapas de referencia'],['Available from day one. Self-checks do not award coins or unlock ranks. Diamond IV unlocks the graded trials.','Disponible desde el primer día. Las autoevaluaciones no otorgan monedas ni desbloquean rangos. Diamante IV habilita las pruebas calificadas.'],
 ['Use the linked exercise or simulator for practice. Build full projects in your own environment.','Practica con el ejercicio o simulador enlazado. Desarrolla los proyectos completos en tu propio entorno.'],['Study resources','Recursos de estudio'],['View next step','Ver siguiente paso'],['Back to career paths','Volver a las rutas profesionales'],['All six specialties share one foundation. Completed tasks count across plans.','Las seis especialidades comparten las bases. Las tareas completadas cuentan en todos los planes.'],['Close study plan','Cerrar plan de estudio'],['English','Inglés'],['Spanish','Español'],['Practice online','Practicar en línea'],['Spring guide','Guía de Spring'],['Route','Ruta'],['Open plan','Abrir plan'],['Show all steps','Mostrar todos los pasos']
 ]
 const entries=Object.values(groups).flat()
 if(typeof spanish!=='undefined'){
   for(const [,,en,es] of Object.values(resources))spanish.register(en,es)
   for(const [en,es] of words)spanish.register(en,es)
   for(const {title,task} of entries){spanish.register(...title);spanish.register(...task)}
 }
 function stages(t){
   return [groups.core,...(t===6?[0,1,3,5,4,2,6]:[t]).map(k=>groups[roles[k]])].flat()
 }
 function summary(t,done=[]){
   const list=stages(t),required=list.filter(x=>!x.optional)
   return {list,required,count:required.filter(x=>done.includes(x.id)).length,next:required.find(x=>!done.includes(x.id))}
 }
 return {summary,resources,roles,links}
})()


const collectionLab=(()=>{
 const lessons=[
  {"chapter": 6, "title": ["Lists and positions", "Listas y posiciones"], "explain": ["A list preserves order and repeated values. Positions start at zero. A missing element can be represented by null instead of an exception.", "Una lista conserva el orden y las repeticiones. Las posiciones empiezan en cero. Un elemento ausente se puede representar con null en lugar de una excepción."], "example": "listOf(8, 8, 2).getOrNull(2) // 2", "tasks": [{"solution": ".size", "prompt": ["Count all delivery attempts, including repeats.", "Cuenta todos los intentos de entrega, incluidos los repetidos."]}, {"solution": ".firstOrNull()", "prompt": ["Return the earliest reading or null if empty.", "Devuelve la primera lectura o null si no hay datos."]}, {"solution": ".lastOrNull()", "prompt": ["Return the most recent reading or null.", "Devuelve la lectura más reciente o null."]}, {"solution": ".take(3)", "prompt": ["Show at most the first three events.", "Muestra como máximo los tres primeros eventos."]}, {"solution": ".drop(2).firstOrNull()", "prompt": ["Skip two headers and return the next value or null.", "Omite dos cabeceras y devuelve el siguiente valor o null."]}]},
  {"chapter": 9, "title": ["Type parameters", "Parámetros de tipo"], "explain": ["A type parameter gives a name to a relationship. In identity, the argument and result have the same type. Any? would lose that promise.", "Un parámetro de tipo da nombre a una relación. En identity, el argumento y el resultado tienen el mismo tipo. Any? perdería esa garantía."], "example": "fun <T> identity(x: T): T = x", "tasks": [{"code": "fun <T> echo(x: T): □ = x", "choices": ["T", "Any?", "String"], "prompt": ["Preserve the precise input type for every caller.", "Conserva el tipo exacto de la entrada para cada llamada."], "reason": ["echo(3) must still be usable as an Int.", "echo(3) debe poder usarse como Int."]}, {"code": "data class Box<T>(val value: □)", "choices": ["T", "Any", "Int"], "prompt": ["Tie the stored value to the type declared on Box.", "Vincula el valor almacenado al tipo declarado en Box."], "reason": ["Box<String> must expose a String.", "Box<String> debe exponer un String."]}, {"code": "fun <T> wrap(x: T): □ = listOf(x)", "choices": ["List<T>", "T", "List<Any?>"], "prompt": ["Return a read-only list preserving the element type.", "Devuelve una lista de solo lectura que conserve el tipo del elemento."], "reason": ["The outer type describes the container and the inner type describes x.", "El tipo externo describe el contenedor y el interno describe x."]}, {"code": "fun <A, B> flip(p: Pair<A, B>): □ = p.second to p.first", "choices": ["Pair<B, A>", "Pair<A, B>", "Pair<A, A>"], "prompt": ["Reverse a pair whose elements may have different types.", "Invierte un par cuyos elementos pueden tener tipos diferentes."], "reason": ["The first output comes from the second input.", "La primera salida viene de la segunda entrada."]}, {"code": "fun <T> head(xs: List<T>): □ = xs.firstOrNull()", "choices": ["T?", "T", "List<T>"], "prompt": ["Preserve the element type while allowing an empty list.", "Conserva el tipo del elemento y admite una lista vacía."], "reason": ["Even List<Int> can be empty, so the result can be null.", "Incluso List<Int> puede estar vacía, por lo que el resultado puede ser null."]}]},
  {"chapter": 6, "title": ["Sets and duplicates", "Conjuntos y duplicados"], "explain": ["Use a set to represent membership. distinct returns a list in first-occurrence order. Sorting changes order, so decide when to discard duplicates.", "Usa un conjunto para representar pertenencia. distinct devuelve una lista en orden de primera aparición. Ordenar cambia ese orden, así que decide cuándo eliminar duplicados."], "example": "listOf(3, 1, 3).distinct() // [3, 1]", "tasks": [{"solution": ".distinct()", "prompt": ["Keep one copy of each ID in a list, in arrival order.", "Conserva una copia de cada identificador en una lista por orden de llegada."]}, {"solution": ".toSet()", "prompt": ["Return a set of observed IDs, not a list.", "Devuelve un conjunto de identificadores observados en lugar de una lista."]}, {"solution": ".toSet().size", "prompt": ["Count unique visitors.", "Cuenta visitantes únicos."]}, {"solution": ".distinct().sorted()", "prompt": ["List unique values from smallest to largest.", "Enumera valores únicos de menor a mayor."]}, {"solution": ".distinct().take(2)", "prompt": ["Return the first two different IDs, if available.", "Devuelve los dos primeros identificadores distintos si existen."]}]},
  {"chapter": 6, "title": ["Read-only and mutable types", "Tipos de lectura y mutables"], "explain": ["A read-only view hides writes. It can still reflect updates through another alias. Copy a list when the caller needs a snapshot.", "Una vista de lectura oculta la escritura. Puede reflejar cambios hechos desde otra referencia. Copia la lista si necesitas una instantánea."], "example": "val source = mutableListOf(1)\nval view: List<Int> = source\nsource.add(2) // view.size == 2", "tasks": [{"code": "val items: □ = listOf(\"a\", \"b\")", "choices": ["List<String>", "MutableList<String>", "Set<String>"], "prompt": ["Expose ordered strings without write methods.", "Expón cadenas ordenadas sin métodos de escritura."], "reason": ["listOf returns a read-only List.", "listOf devuelve una List de solo lectura."]}, {"code": "val items: □ = mutableListOf(1)\nitems.add(2)", "choices": ["MutableList<Int>", "List<Int>", "MutableList<String>"], "prompt": ["Allow appending an integer to this list.", "Permite agregar un entero a esta lista."], "reason": ["val fixes the reference. The mutable interface allows add.", "val fija la referencia. La interfaz mutable permite add."]}, {"code": "val ids: □ = mutableSetOf(3)\nids.add(3)", "choices": ["MutableSet<Int>", "Set<Int>", "MutableList<Int>"], "prompt": ["Allow insertion while keeping IDs unique.", "Permite insertar sin repetir identificadores."], "reason": ["Adding an existing set member leaves the size unchanged.", "Agregar un elemento existente al conjunto no cambia su tamaño."]}, {"code": "val totals: □ = mutableMapOf(\"a\" to 1)\ntotals[\"b\"] = 2", "choices": ["MutableMap<String, Int>", "Map<String, Int>", "MutableMap<Int, String>"], "prompt": ["Write integer totals under string keys.", "Guarda totales enteros con claves de texto."], "reason": ["Map parameters are key first, value second. Assignment needs a mutable map.", "Map recibe primero la clave y después el valor. Asignar requiere un mapa mutable."]}, {"code": "fun snapshot(xs: MutableList<Int>): List<Int> = □", "choices": ["xs.toList()", "xs", "xs.asReversed()"], "prompt": ["Keep the original order and isolate the result from later edits.", "Conserva el orden original y aísla el resultado de cambios posteriores."], "reason": ["toList copies the elements. Returning xs preserves the alias.", "toList copia los elementos. Devolver xs mantiene la referencia compartida."]}]},
  {"chapter": 5, "title": ["Filter and transform", "Filtrar y transformar"], "explain": ["filter decides which elements survive. map produces one result per surviving element. Swap the calls and compare the intermediate lists.", "filter decide qué elementos se conservan. map produce un resultado por elemento conservado. Intercambia las llamadas y compara las listas intermedias."], "example": "listOf(-2, 3).filter { it > 0 }.map { it * 2 } // [6]", "tasks": [{"solution": ".filter { it > 0 }", "prompt": ["Keep positive payments and discard refunds and zero.", "Conserva pagos positivos y descarta reembolsos y ceros."]}, {"solution": ".map { it * 2 }", "prompt": ["Double every reading, including negatives.", "Duplica cada lectura, incluidas las negativas."]}, {"solution": ".filter { it % 2 == 0 }.sorted()", "prompt": ["Sort the even readings in ascending order.", "Ordena las lecturas pares de menor a mayor."]}, {"solution": ".map { it * it }.distinct()", "prompt": ["Return distinct squares in first-occurrence order.", "Devuelve cuadrados distintos en orden de primera aparición."]}, {"solution": ".filter { it > 0 }.sum()", "prompt": ["Sum only positive credits. Empty input returns zero.", "Suma solo los abonos positivos. Una entrada vacía devuelve cero."]}]},
  {"chapter": 9, "title": ["Bounds and transformations", "Límites y transformaciones"], "explain": ["By default T can be nullable. A bound after a colon restricts acceptable types and makes the bound’s operations available. A second parameter R lets a transformation change type.", "Por defecto T admite nulos. Un límite tras dos puntos restringe los tipos y habilita sus operaciones. Un segundo parámetro R permite cambiar el tipo."], "example": "fun <T : Number> decimal(x: T) = x.toDouble()", "tasks": [{"code": "fun <T : □> lengthOf(x: T) = x.length", "choices": ["CharSequence", "Any", "Number"], "prompt": ["Accept both String and StringBuilder and access length.", "Acepta String y StringBuilder y accede a length."], "reason": ["Both implement CharSequence, which exposes length.", "Ambos implementan CharSequence, que expone length."]}, {"code": "fun <T : □> smaller(a: T, b: T) = if (a < b) a else b", "choices": ["Comparable<T>", "Number", "Any"], "prompt": ["Require natural ordering between two values of type T.", "Exige orden natural entre dos valores de tipo T."], "reason": ["The less-than operator needs compareTo for this type.", "El operador de comparación necesita compareTo para este tipo."]}, {"code": "fun <T : □> requireValue(x: T): T = x", "choices": ["Any", "Any?", "String"], "prompt": ["Accept every non-null Kotlin type and exclude nullable types.", "Acepta cualquier tipo de Kotlin no nulo y excluye tipos anulables."], "reason": ["The default upper bound is Any?. Remove its nullability.", "El límite superior predeterminado es Any?. Elimina su nulabilidad."]}, {"code": "fun <T, R> apply(x: T, f: □): R = f(x)", "choices": ["(T) -> R", "(R) -> T", "(T) -> T"], "prompt": ["Describe a function consuming T and producing R.", "Describe una función que consume T y produce R."], "reason": ["The left side receives x. The right side must match the result.", "La izquierda recibe x. La derecha debe coincidir con el resultado."]}, {"code": "fun <K, V> lookup(m: Map<K, V>, key: K): □ = m[key]", "choices": ["V?", "K?", "V"], "prompt": ["Represent an absent key without losing the value type.", "Representa una clave ausente sin perder el tipo del valor."], "reason": ["A missing key returns null even if V excludes null.", "Una clave ausente devuelve null aunque V excluya null."]}]},
  {"chapter": 5, "title": ["Maps and grouping", "Mapas y agrupación"], "explain": ["groupBy keeps every item under its key. associateWith keeps one value per key. groupingBy with eachCount counts occurrences without building a list for every group.", "groupBy conserva todos los elementos de cada clave. associateWith conserva un valor por clave. groupingBy con eachCount cuenta apariciones sin crear una lista por grupo."], "example": "listOf(2, 2, 1).groupingBy { it }.eachCount() // {2=2, 1=1}", "tasks": [{"solution": ".groupingBy { it }.eachCount()", "prompt": ["Count occurrences of each event code.", "Cuenta las apariciones de cada código de evento."]}, {"solution": ".groupBy { it % 2 == 0 }", "prompt": ["Group readings by whether they are even. Keep duplicates.", "Agrupa las lecturas según sean pares o no. Conserva duplicados."]}, {"solution": ".associateWith { it * it }", "prompt": ["Map each distinct reading to its square.", "Asocia cada lectura distinta con su cuadrado."]}, {"solution": ".filter { it > 0 }.groupingBy { it }.eachCount()", "prompt": ["Count only positive event codes by value.", "Cuenta por valor solo los códigos de evento positivos."]}, {"solution": ".groupBy { it > 0 }", "prompt": ["Group readings by whether they are strictly positive.", "Agrupa las lecturas según sean estrictamente positivas."]}]},
  {"chapter": 9, "title": ["Variance and projections", "Varianza y proyecciones"], "explain": ["A producer returns T and can use out. A consumer accepts T and can use in. A mutable container generally does both, so its element type is invariant.", "Un productor devuelve T y puede usar out. Un consumidor recibe T y puede usar in. Un contenedor mutable suele hacer ambas cosas, por eso su tipo es invariante."], "example": "val ints: List<Int> = listOf(1)\nval nums: List<Number> = ints", "tasks": [{"code": "interface Source<□> { fun read(): T }", "choices": ["out T", "in T", "T"], "prompt": ["Allow Source<Int> wherever Source<Number> is expected.", "Permite usar Source<Int> donde se espera Source<Number>."], "reason": ["A producer can safely return a more specific type.", "Un productor puede devolver un tipo más específico de forma segura."]}, {"code": "interface Sink<□> { fun write(x: T) }", "choices": ["in T", "out T", "T"], "prompt": ["Allow Sink<Number> where Sink<Int> is expected.", "Permite usar Sink<Number> donde se espera Sink<Int>."], "reason": ["An object accepting all numbers can also accept integers.", "Un objeto que acepta todos los números también acepta enteros."]}, {"code": "interface Cell<□> { fun get(): T; fun set(x: T) }", "choices": ["T", "in T", "out T"], "prompt": ["Support reading and writing the same T without unsafe annotations.", "Permite leer y escribir el mismo T sin anotaciones inseguras."], "reason": ["Both positions require invariance.", "Ambas posiciones requieren invariancia."]}, {"code": "fun sum(xs: MutableList<□>) = xs.sumOf { it.toDouble() }", "choices": ["out Number", "in Number", "Number"], "prompt": ["Accept mutable lists of Int or Double for reading as numbers.", "Acepta listas mutables de Int o Double para leer como números."], "reason": ["Project the mutable list as a producer of Number.", "Proyecta la lista mutable como productora de Number."]}, {"code": "fun append(xs: MutableList<□>) = xs.add(1)", "choices": ["in Int", "out Int", "Int"], "prompt": ["Allow MutableList<Int>, MutableList<Number> and MutableList<Any>.", "Acepta MutableList<Int>, MutableList<Number> y MutableList<Any>."], "reason": ["A destination able to consume Int can accept this write.", "Un destino capaz de consumir Int admite esta escritura."]}]},
  {"chapter": 5, "title": ["Pipeline challenges", "Retos de procesamiento"], "explain": ["Order matters. Limiting before sorting can discard the best result. Test empty lists, ties, zeros and negative values before trusting an aggregation.", "El orden importa. Limitar antes de ordenar puede descartar el mejor resultado. Prueba listas vacías, empates, ceros y negativos antes de confiar en un cálculo."], "example": "listOf(3, 8, 8, 5).distinct().sortedDescending().take(2) // [8, 5]", "tasks": [{"solution": ".sortedDescending().take(3)", "prompt": ["Select the three largest readings, keeping ties.", "Selecciona las tres lecturas mayores y conserva empates."]}, {"solution": ".distinct().sortedDescending().drop(1).firstOrNull()", "prompt": ["Return the second highest distinct value or null.", "Devuelve el segundo valor distinto más alto o null."]}, {"solution": ".filter { it % 2 == 0 }.map { it * it }.sum()", "prompt": ["Sum the squares of all even readings.", "Suma los cuadrados de las lecturas pares."]}, {"solution": ".filter { it > 0 }.distinct().sorted().take(3).sum()", "prompt": ["Total the three smallest distinct positive charges, or all available if fewer.", "Suma los tres menores cargos positivos distintos o los disponibles si hay menos."]}, {"solution": ".filter { it > 0 }.take(3).groupingBy { it }.eachCount()", "prompt": ["Count occurrences among the first three positive codes, preserving repeats until counting.", "Cuenta apariciones entre los primeros tres códigos positivos. Conserva repeticiones hasta contar."]}]},
  {"chapter": 9, "title": ["Erasure and safe inspection", "Borrado de tipos e inspección segura"], "explain": ["At runtime a List usually loses its element type argument. Inspect unknown lists through a star projection. A reified parameter can check a runtime class but cannot restore erased nested arguments.", "En ejecución una List suele perder el argumento de tipo de sus elementos. Inspecciona listas desconocidas con una proyección estrella. Un parámetro reificado puede comprobar una clase, pero no recuperar argumentos internos borrados."], "example": "fun count(x: Any) = if (x is List<*>) x.size else 0", "tasks": [{"code": "fun isList(x: Any) = x is □", "choices": ["List<*>", "List<String>", "List<Int>"], "prompt": ["Check that x is a list regardless of its elements.", "Verifica que x sea una lista sin importar sus elementos."], "reason": ["The JVM can test the outer list class, not its erased element type.", "La JVM puede comprobar la clase externa de la lista, pero no el tipo borrado del elemento."]}, {"code": "fun peek(xs: List<*>): □ = xs.firstOrNull()", "choices": ["Any?", "String?", "Any"], "prompt": ["Give the safest result type for an unknown list.", "Elige el resultado seguro para una lista desconocida."], "reason": ["The item can have any type or be null.", "El elemento puede ser de cualquier tipo o nulo."]}, {"code": "inline fun <□> matches(x: Any) = x is T", "choices": ["reified T", "T", "out T"], "prompt": ["Make T available to the runtime type check.", "Haz que T esté disponible para la comprobación en ejecución."], "reason": ["An inline function can substitute a reified type at the call site.", "Una función en línea puede sustituir un tipo reificado en el punto de llamada."]}, {"code": "fun strings(xs: List<*>) = xs.□", "choices": ["filterIsInstance<String>()", "filterNotNull()", "distinct()"], "prompt": ["Keep only strings from a mixed list.", "Conserva solo cadenas de una lista mixta."], "reason": ["Check each element individually. Removing nulls still leaves numbers.", "Comprueba cada elemento. Eliminar nulos aún deja números."]}, {"code": "fun names(x: Any): List<String>? = (x as? List<*>)?.□", "choices": ["filterIsInstance<String>()", "toList()", "filterNotNull()"], "prompt": ["Safely return null for a non-list and only strings for a list.", "Devuelve null si no es lista y solo las cadenas si lo es."], "reason": ["The safe cast verifies the outer list. The element filter establishes List<String>.", "La conversión segura verifica la lista externa. El filtro establece List<String>."]}]}
 ]
 const words=[
 ['Generics & Collections','Genéricos y colecciones'],['Kotlin practice','Práctica de Kotlin'],['Beginner','Inicial'],['Intermediate','Intermedio'],['Advanced','Avanzado'],['Next exercise','Siguiente ejercicio'],['Lesson index','Índice de lecciones'],['Load example','Cargar ejemplo'],['Check answer','Comprobar respuesta'],['Check all cases','Comprobar todos los casos'],['Completed','Completado'],['Practice again','Volver a practicar'],['Continue practice','Continuar práctica'],['Start practice','Empezar práctica'],['Type challenge','Reto de tipos'],['Pipeline challenge','Reto de operaciones'],['Expected','Esperado'],['Actual','Resultado'],['Input','Entrada'],['Example','Ejemplo'],['Why this works','Por qué funciona'],['Step through the pipeline','Recorre las operaciones'],['Hint','Pista'],['Previous step','Paso anterior'],['Next step','Paso siguiente'],['Chapter','Capítulo'],['Review mistakes','Repasar errores'],['Back to study routes','Volver a las rutas de estudio'],['Needs practice','Requiere práctica'],['Use the operation buttons or edit the expression. This simulator supports only the operations shown.','Usa los botones o edita la expresión. Este simulador solo admite las operaciones indicadas.'],['Choose a replacement for the square. This checks the requested contract, not arbitrary Kotlin code.','Elige un reemplazo para el cuadrado. Se comprueba el contrato solicitado, no código Kotlin arbitrario.'],['Check the position of T and the required return type.','Revisa la posición de T y el tipo de retorno solicitado.'],['Try another choice','Prueba otra opción'],['Compare the first mismatch and try again.','Compara la primera diferencia y vuelve a intentarlo.'],['Start with xs and use up to eight supported operations. A scalar, set or map ends the pipeline.','Comienza con xs y usa hasta ocho operaciones admitidas. Un escalar, conjunto o mapa termina la cadena.'],['Your expression','Tu expresión'],['Clear expression','Borrar expresión'],['Pass all 50 exercises for approval. Failed submissions return first.','Aprueba los 50 ejercicios para completar el módulo. Los fallos se repasan primero.'],['Module approved','Módulo aprobado'],['Which input would break a different solution?','¿Qué entrada haría fallar otra solución?'],['Which assignment would become unsafe if you changed the type?','¿Qué asignación dejaría de ser segura si cambiaras el tipo?'],['Reflection','Reflexión'],['Test cases','Casos de prueba'],['First operation','Primera operación'],['Official reference','Referencia oficial'],['Correct','Correcto'],['Run sample','Ejecutar ejemplo'],['Choose a type or expression first.','Elige primero un tipo o expresión.'],['Your choice','Tu elección'],['Read-only and mutable types','Tipos de lectura y mutables'],['Start here','Comienza aquí'],['Show the solution','Mostrar la solución'],['Read the example, then solve the task without looking at the solution.','Lee el ejemplo y resuelve la tarea sin mirar la solución.'],['Return to lessons','Volver a las lecciones']
 ]
 const tasks=[]
 for(const [k,l] of lessons.entries()){
   words.push(l.title,l.explain)
   for(const item of l.tasks){
     item.lesson=k
     words.push(item.prompt)
     if(item.reason)words.push(item.reason)
     tasks.push(item)
   }
 }
 if(typeof spanish!=='undefined')for(const pair of words)spanish.register(...pair)
 const samples=[[3,-2,3,0,5,8,-2,4],[],[0],[7,7,7],[-3,-1,-2,-4],[4,2,5,1,2,8,6,9],[1,2,-1,-2,0,1,7],[8,0,9,-2,8,6,3,4,5]]
 const group=(xs,key)=>{const m=new Map();for(const x of xs){const k=key(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return m}
 const ops={
   '.size':xs=>xs.length,'.firstOrNull()':xs=>xs[0]??null,'.lastOrNull()':xs=>xs.at(-1)??null,
   '.take(2)':xs=>xs.slice(0,2),'.take(3)':xs=>xs.slice(0,3),'.drop(1)':xs=>xs.slice(1),'.drop(2)':xs=>xs.slice(2),
   '.distinct()':xs=>[...new Set(xs)],'.toSet()':xs=>new Set(xs),'.sorted()':xs=>[...xs].sort((a,b)=>a-b),'.sortedDescending()':xs=>[...xs].sort((a,b)=>b-a),
   '.filter { it > 0 }':xs=>xs.filter(x=>x>0),'.filter { it % 2 == 0 }':xs=>xs.filter(x=>x%2===0),
   '.map { it * 2 }':xs=>xs.map(x=>Math.imul(x,2)),'.map { it * it }':xs=>xs.map(x=>Math.imul(x,x)),
   '.sum()':xs=>xs.reduce((a,b)=>(a+b)|0,0),
   '.groupingBy { it }.eachCount()':xs=>new Map([...group(xs,x=>x)].map(([k,v])=>[k,v.length])),
   '.groupBy { it % 2 == 0 }':xs=>group(xs,x=>x%2===0),'.groupBy { it > 0 }':xs=>group(xs,x=>x>0),
   '.associateWith { it * it }':xs=>new Map(xs.map(x=>[x,Math.imul(x,x)]))
 }
 const format=v=>Array.isArray(v)?'['+v.map(format).join(', ')+']':v instanceof Set?'Set('+[...v].join(', ')+')':v instanceof Map?'{'+[...v].map(([k,x])=>k+'='+format(x)).join(', ')+'}':String(v)
 const same=(a,b)=>a instanceof Map&&b instanceof Map?a.size===b.size&&[...a].every(([k,v])=>b.has(k)&&same(v,b.get(k))):a instanceof Set&&b instanceof Set?a.size===b.size&&[...a].every(v=>b.has(v)):format(a)===format(b)
 const names=Object.keys(ops)
 const tokens=s=>s.match(/[a-zA-Z_]\w*|\d+|==|\S/g)||[]
 function run(src,xs){
   if(typeof src!=='string'||src.length>400)return null
   const rest=tokens(src)
   if(rest.shift()!=='xs')return null
   let value=xs
   const steps=[['xs',format(xs)]]
   while(rest.length){
     const op=names.find(k=>tokens(k).every((v,i)=>v===rest[i]))
     if(!op||steps.length>8)return null
     rest.splice(0,tokens(op).length)
     if(Array.isArray(value))value=ops[op](value)
     else if(op==='.size'&&(value instanceof Set||value instanceof Map))value=value.size
     else return null
     steps.push([op,format(value)])
   }
   return {steps,value}
 }
 function check(id,src){
   const q=tasks[id]
   if(q.choices)return {pass:q.choices[0]===src}
   const cases=samples.map(xs=>{
     const expected=run('xs'+q.solution,xs).value,actual=run(src,xs)
     return {input:format(xs),expected:format(expected),actual:actual?format(actual.value):'—',pass:!!actual&&same(actual.value,expected)}
   })
   return {pass:cases.every(c=>c.pass),cases}
 }
 return {lessons,tasks,samples,names,run,check,format}
})()

// A single companion moves between the page and the active modal. Only
// preferences persist. Typing, pointer positions and messages stay ephemeral.
// A taller frame with the same animal. Low spirits use the sad picture.
function companionBody(h,portrait,mood=0,floating=false){
 if(mood>=3)portrait=portrait.replace(/href="[^"]*"/,'href="pet-'+petNames[h]+'-sad.webp"')
 if(floating&&h===4)return portrait
 return portrait.replace('0 0 120 120','0 -46 120 166')
}
globalThis.companionBody=companionBody

// Mango's pocket upright. Chord-based piano arrangements, no streamed recordings.
const mangoPiano=(()=>{
 const titles=['Perfume a tus pies','Himno de victoria','Al estar aquí','Será llena la tierra']
 const choose=(last,random=Math.random)=>{const pool=[0,1,2,3].filter(i=>i!==last);return pool[Math.floor(random()*pool.length)]}
 const channels={
   piano:['Piano','Piano',92],guitar:['Guitar','Guitarra',62],bass:['Bass','Bajo',72],
   drums:['Drums','Batería',56],brass:['Trumpet','Trompeta',58]
 }
 // Each voicing starts with the bass note, including inversions.
 const chords={
   Am:[45,60,64,69],A:[45,57,61,64],A2:[45,59,64,69],'A/C#':[37,57,61,64],'A/E':[40,57,61,64],'A/B':[35,57,61,64],
   B:[35,59,63,66],'B/D#':[39,59,63,66],Bm7:[35,57,62,66],
   'C#m':[37,56,61,64],'C#m7':[37,59,64,68],'C#7':[37,56,59,65],
   D:[38,57,62,66],D2:[38,57,62,64,69],'D/E':[40,57,62,66],'D/F#':[42,57,62,69],
   Dm:[38,57,62,65],'Dm/F':[41,57,62,69],
   E:[40,59,64,68],Esus4:[40,57,59,64],'E/G#':[44,59,64,68],'E/D':[38,59,64,68],
   'F#m7':[42,57,61,64]
 }
 function arrange(id){
  // The Barrientos chart counts half notes against a 148.2 BPM quarter-note pulse.
  const events=[],sections=[],beat=id===3?120/148.2:60/[74,82,70][id]
  const voices=id===3?{guitar:'electric',bass:'fingerBass',brass:'horns'}:{}
  const at=b=>.92+b*beat
  function section(b,en,es){sections.push({time:at(b),en,es})}
  function add(track,b,n,d,v,hand){
    events.push({track,voice:voices[track]||track,time:at(b),n,d:d*beat,v,hand})
  }
  function note(b,n,d,v,hand=1){add('piano',b,n,d,v,hand)}
  function bass(b,n){note(b,n,1.9,.58,0);note(b+.035,n+12,1.38,.27,0)}
  function chord(b,ns,d,v){ns.forEach((n,j)=>note(b+j*.027,n,d,v*(j===ns.length-1?1:.63)))}
  function strum(b,ns,d,v){
    ns.forEach((n,j)=>add('guitar',b+j*.018,n,d,v))
  }
  function drums(b,beats,energy){
    for(let i=0;i<beats;i++){
      const t=b+i
      add('drums',t,'hat',.16,.24*energy)
      add('drums',t+.5,'hat',.18,.4*energy)
      add('drums',t,i%2?'snare':'kick',.45,(i%2 ? .64 : .88)*energy)
      if(i%4===2)add('drums',t+.5,'kick',.32,.48*energy)
    }
  }
  // Each section shares one beat grid. The right hand carries the tune over the band.
  function line(start,changes,chorus=false){
    let b=start
    for(const [name,len,lead,answer] of changes){
      const [low,...ns]=chords[name]
      note(b,low,Math.min(1.75,len-.1),.43,0)
      chord(b+.035,ns,Math.min(len-.2,1.85),chorus ? .5 : .38)
      note(b+.04,lead,answer ? len*.48 : Math.min(len-.13,2.55),chorus ? .78 : .69)
      if(answer)note(b+len/2,answer,len*.45,.61)
      add('bass',b,low>=40?low-12:low,len*.83,.7)
      strum(b+.04,ns,Math.min(1.35,len*.65),.39)
      if(len>=2){
        note(b+len-.5,ns[1],.43,.29,0)
        strum(b+len-.5,ns.slice(1),.28,.26)
      }
      if(len>=4){
        chord(b+2,ns.slice(0,2),1.38,.38)
        add('bass',b+2.5,low>=40?low-5:low+7,.95,.47)
        if(chorus){
          add('brass',b+2.5,ns[1]+12,.42,.48)
          add('brass',b+3,ns[2]+12,.81,.56)
        }
      }
      b+=len
    }
    drums(start,b-start,chorus ? 1 : .65)
    return b
  }
  function finish(b,name){
    const [low,...ns]=chords[name]
    bass(b,low);chord(b+.04,[...ns,ns[1]+12],2.55,.64)
    strum(b,ns,2.32,.44);add('bass',b,low-12,2.35,.64);add('drums',b,'kick',.52,.74)
  }
  if(id!==0)section(0,'Intro','Intro')
  if(id===0){
    // https://acordes.lacuerda.net/en_espiritu_y_en_verdad/perfume_a_tus_pies.shtml
    // Two beats per figure. Hold A on the first pass through the pre-chorus.
    const E=[40,59,64,68],B=[35,59,63,66],A=[33,57,61,64],Csm=[37,56,61,64]
    const harmony=[E,B,A,B, E,B,A,B, Csm,B,A,A, Csm,B,A]
    const treble=[
      [76,71],[75,71],[73,76],[75,78], [80,76],[78,75],[76,73],[71],
      [76,80],[78,75],[76,73],[69,71], [80,76],[78,75],[76]
    ]
    harmony.forEach(([low,x,y,z],i)=>{
      const b=i*2,[lead,answer]=treble[i]
      bass(b,low);note(b+.5,x,1.35,.31,0);note(b+1,y,.92,.35);note(b+1.5,z,.48,.4)
      note(b+.04,lead,answer ? .94 : 1.76,i<8 ? .64 : .73)
      if(answer)note(b+1.04,answer,.86,.55)
    })
    // A/C# – B/D# – E. Release each passing bass before the next step.
    note(30,37,.93,.55,0);chord(30.04,[57,61,64,73],.86,.56)
    note(31,39,.93,.59,0);chord(31.04,[59,63,66,75],.86,.61)
    section(0,'Verse','Estrofa')
    section(16,'Pre-chorus','Pre-coro')
    for(let i=4;i<harmony.length;i++){
      const [low,...ns]=harmony[i]
      add('bass',i*2,low,1.74,.56)
      strum(i*2+.5,ns,1.18,.33)
    }
    drums(16,16,.55)
    section(32,'Chorus','Coro')
    const chorus=[['E',4,76,80],['B',4,78,75],['C#m',3,76,73],['B',1,71],['A',2,73,76],['A/C#',1,73],['B/D#',1,75]]
    const next=line(32,chorus,true)
    const end=line(next,[['E',4,80,76],['B',4,78,75],['C#m',3,76,80],...chorus.slice(3)],true)
    finish(end,'A')
  }else if(id===1){
    // https://acordes.lacuerda.net/danny_berrios/himno_de_victoria-3.shtml
    const A=[45,59,64,69],Dm=[45,57,62,65,76],Fs=[42,57,61,64],E=[40,56,59,66],D=[38,57,62,64,69]
    ;[A,Dm,A,A,Dm,A,Fs,E,D].forEach(([low,...ns],i)=>{
      const b=i*4;bass(b,low);chord(b+.08,ns,1.75,.66)
      if(i>=3){
        add('bass',b,low-12,2.75,.61)
        strum(b+.5,ns,1.27,.32);strum(b+2.5,ns,.82,.29)
      }
      note(b+1.48,ns[0],1,.36,0);chord(b+2,ns.slice(1),1.3,.49)
      if(i===6)note(b+3,73,.94,.8)
      else if(i===7){note(b+3,78,.45,.72);note(b+3.5,76,.48,.63)}
      else if(i<8)note(b+3,ns[1],.85,.39)
    })
    drums(24,12,.48)
    section(36,'Verse','Estrofa')
    const verse=[['A2',4,76,73],['C#m7',4,75,76],['D2',2,78,76],['A/C#',1,73],['Bm7',3,74,71],
      ['F#m7',2,73,76],['A/E',1,73],['D2',2,74,78],['A/C#',1,76],['Bm7',2,74,71],['A/B',2,73,76],['D/E',2,74],['E',2,71]]
    const second=line(36,verse)
    const refrain=line(second,[...verse.slice(0,-2),['D/E',1,74],['E',1,75],['A2',2,76,73]])
    section(refrain,'Chorus','Coro')
    const chorus=[['A2',3,76,80],['E/G#',1,78],['F#m7',4,76,73],['Bm7',3,74,78],
      ['A/C#',1,76],['D2',2,74,78],['D/E',1,76],['E',1,71]]
    const end=line(refrain,[...chorus,...chorus,['A2',2,73,76],['D/E',1,74],['E',1,71]],true)
    finish(end,'A2')
  }else if(id===2){
    // https://acordes.lacuerda.net/danilo_montero/al_estar_aqui-6.shtml
    // A descending bass under sustained voicings.
    const h=[[42,57,62,69],[40,57,61,64],[38,57,62,66],[37,57,61,64],[35,54,57,62],[31,55,59,62],[40,57,59,64],[40,56,59,64],[45,61,64,69],[43,61,64,69],[42,57,62,69],[41,57,62,69],[40,57,61,64],[40,57,59,62,64]]
    h.forEach(([low,...ns],i)=>{
      const b=i*2;bass(b,low);chord(b+.055,ns,1.81,.65)
      note(b+.72,ns[0]+12,1.05,.41);note(b+1.45,ns[1],.51,.3)
    })
    section(28,'Verse','Estrofa')
    const verse=[['A',3,73,76],['E/G#',1,71],['F#m7',4,73,76],['D',2,74,78],['Bm7',2,74,71],
      ['E/G#',2,71,76],['D/F#',2,74,78],['A',2,76,73],['C#7',2,77,80],['E/D',1,76],
      ['D',2,74,78],['A/C#',1,76],['Bm7',4,74,71],['Esus4',2,73,69],['E',2,71]]
    const second=line(28,verse)
    const refrain=line(second,[['A2',3,76,73],...verse.slice(1)])
    section(refrain,'Chorus','Coro')
    const end=line(refrain,[['A',4,76,73],['F#m7',4,73,76],['D',3,78,74],['A/C#',1,73],
      ['Bm7',2,74,78],['Esus4',1,76],['E',1,71],['A',4,76,81],['C#m7',4,80,76],
      ['D',2,78,74],['Dm/F',2,77,74],['Esus4',2,76,73],['E',2,71,76],['D',2,74,78],['Dm',2,77,74]],true)
    finish(end,'A')
  }else{
    // Marco Barrientos, Más de Ti (https://youtu.be/iuZoHiz5Dq4).
    // Keep the piano pickup and guitar shapes from the LaCuerda chart.
    // https://acordes.lacuerda.net/marcos_witt/sera_llena_la_tierra.shtml
    const riff=[[0,57],[2,60],[4,55],[6,57],[9,60],[11,55],[13,55],[15,57],[19,60],[22,55],[24,57]]
    const hit=(b,drum,v,d=.3)=>add('drums',b,drum,d,v)
    // One bar is two half notes. The shaker runs in eighths behind the backbeat.
    function kit(b,lift,fill){
      const accents=[.48,.25,.63,.34,.47,.29,.69,.32]
      accents.forEach((v,j)=>hit(b+j/4+(j%2 ? .012 : 0),'shaker',v*lift,.13))
      hit(b,'kick',.91*lift)
      hit(b+.51,'rim',.76*lift)
      hit(b+.75,'conga',.49*lift)
      hit(b+1,'kick',.7*lift)
      hit(b+1.26,'conga',.34*lift)
      hit(b+1.51,'snare',.69*lift)
      if(fill){
        hit(b+1.625,'tom',.63);hit(b+1.75,'floorTom',.76);hit(b+1.875,'snare',.59)
      }else hit(b+1.76,'hat',.37*lift)
    }
    function playRiff(b,band){
      for(const [step,n] of riff){
        const t=b+step/4,d=step===24 ? 1.14 : step===15 ? .57 : .3
        note(t,n,d,n===55 ? .57 : .74)
        if(band){
          add('bass',t,n-12,d*.84,.79)
          add('guitar',t+.015,n,d*.7,.54)
        }
      }
      if(!band)return
      // Chromatic approaches into A, played under the unchanged piano figure.
      for(const at of [1.25,3.5,5.75])add('bass',b+at,44,.16,.44)
      for(let bar=0;bar<4;bar++)kit(b+bar*2,.81,bar===3)
      hit(b,'cymbal',.51,1.25)
    }
    playRiff(0,false);playRiff(8,true);playRiff(16,true)
    const Am=[45,60,64,69],G=[43,59,62,67],E=[40,59,64,68],F=[41,57,60,65]
    const verse=[Am,G,[41,60,65,69],[40,64,67,71]]
    function bar(b,[low,...ns],next,lift,fill){
      const root=low-12,fifth=root+7
      // Fingered bass alternates octaves, then walks into the following root.
      add('bass',b,root,.43,.85)
      add('bass',b+.5,low,.4,.71)
      add('bass',b+1,fifth,.39,.76)
      add('bass',b+1.5,fifth,.17,.57)
      add('bass',b+1.75,next-12+(next>low?-1:1),.19,.5)
      // Muted upstrokes, high string first. Piano and guitar leave each other space.
      strum(b+.51,ns.slice().reverse(),.135,.64*lift)
      strum(b+1.51,ns.slice().reverse(),.115,.56*lift)
      note(b,low,.64,.35,0)
      chord(b+.24,ns.slice(0,2),.28,.43*lift)
      chord(b+1.24,ns.slice(0,2),.24,.38*lift)
      kit(b,lift,fill)
    }
    section(24,'Verse','Estrofa')
    const phrases=[[76,72,71,74,72,69,67,71],[72,76,74,71,69,72,71,67],
      [76,79,74,71,72,69,71,76],[76,72,74,71,72,69,68,71]]
    phrases.forEach((phrase,i)=>{
      const b=24+i*8
      for(let j=0;j<4;j++){
        const t=b+j*2,last=i===3&&j===3
        bar(t,last?E:verse[j],last?41:verse[(j+1)%4][0],.87,last)
        note(t+.02,phrase[2*j],.64,.66)
        note(t+(j%2?1:.75),phrase[2*j+1],j%2 ? .62 : .46,.56)
        if(j%2===0)note(t+1.5,phrase[2*j],.27,.43)
      }
    })
    ;[60,62,64,60].forEach((n,j)=>add('guitar',38+j*.5,n,.39,.76))
    section(56,'Chorus','Coro')
    // The second pair of lines opens out into harmonized brass answers.
    for(const b of [56,64,72,80]){
      hit(b,'cymbal',b%16===8 ? .68 : .43,1.4)
      bar(b,F,43,1,false);bar(b+2,G,40,1,false)
      bar(b+4,E,45,1,false);bar(b+6,Am,b===80?45:41,1,b===80)
      chord(b+1.75,F.slice(1),.18,.5)
      const lead=[[0,77,1.13],[1.5,76,.35],[2,74,.58],[2.75,79,.97],
        [4,76,.55],[4.75,80,.56],[5.5,76,.34],[6,81,.81],[7,b%16===8?76:72,.7]]
      for(const [t,n,d] of lead)note(b+t,n,d,.74)
      for(const [t,n] of [[1,72],[1.5,77],[3.5,74],[5.5,71],[6,72]]){
        add('brass',b+t,n,.32,.49)
        if(b>=72)add('brass',b+t+.012,n===72?69:n===77?72:n===74?71:68,.3,.33)
      }
    }
    section(88,'Trumpet break','Trompetas')
    for(const b of [88,96]){
      playRiff(b,true)
      const calls=[69,72,74,75,76,75,76,75,76,75,76,75,76,75]
      calls.forEach((n,i)=>add('brass',b+(i<4?i*.5:2+(i-4)*.25),n,i<4 ? .45 : .2,i%2 ? .58 : .74))
      add('brass',b+5,b===88?72:79,.81,.76)
      add('brass',b+6,b===88?69:78,1.3,.72)
    }
    hit(104,'cymbal',.8,1.85)
    finish(104,'Am')
  }
  events.sort((a,b)=>a.time-b.time)
  const duration=events.reduce((end,e)=>Math.max(end,e.time+e.d),0)+1.1
  return {events,sections,duration,beat}
 }
 // A struck string has a short bright attack and a slower, slightly detuned unison.
 function keyBuffer(ctx,n){
   const rate=ctx.sampleRate,len=Math.ceil(rate*3.4),buf=ctx.createBuffer(2,len,rate)
   const f=440*2**((n-69)/12),tau=1.55*(220/f)**.32
   for(let ch=0;ch<2;ch++){
     const data=buf.getChannelData(ch)
     for(let k=1;k<=10;k++){
       const freq=f*k*Math.sqrt(1+.000095*k*k)*(1+(ch?1:-1)*.00046)
       const phase=2*Math.PI*freq/rate,fall=Math.exp(-(1+.31*(k-1)**1.24)/(rate*tau))
       let amp=[0,.53,.31,.19,.098,.075,.044,.028,.011,.013,.006][k]
       // Recurrence keeps note preparation inexpensive on phones.
       let a=0,b=Math.sin(phase),factor=2*Math.cos(phase)
       for(let j=0;j<len;j++){data[j]+=a*amp;const next=b*factor-a;a=b;b=next;amp*=fall}
     }
     for(let j=0;j<len;j++)data[j]*=Math.min(1,j/(rate*.004))*(1+(ch?1:-1)*(n-60)/145)
   }
   return buf
 }
 // The live arrangement uses different articulations on the same mixer channels.
 function stageSample(ctx,voice,n){
   const rate=Math.min(ctx.sampleRate,24000)
   const horn=voice==='horns',bass=voice==='fingerBass',guitar=voice==='electric'
   const cymbal=n==='cymbal',shell={rim:415,conga:228,tom:143,floorTom:99}[n]
   const length=Math.ceil(rate*(horn||bass||guitar ? 2.6 : cymbal ? 1.8 : .5))
   const buf=ctx.createBuffer(1,length,rate),data=buf.getChannelData(0)
   let seed=1931,previous=0,phase=0
   if(horn||bass||guitar){
     const f=440*2**((n-69)/12)
     // A short pitch scoop on the horns and a brighter initial string attack.
     const partials=horn?[.31,.25,.24,.19,.15,.1,.08,.06,.04]:bass?[.57,.35,.16,.11,.03,.052]:[.36,.21,.13,.04,.11,.1,.04,.06,.03]
     partials.forEach((weight,k)=>{
       const step=2*Math.PI*f*(k+1)/rate
       if(step>=Math.PI)return
       const decay=Math.exp(-(horn ? .24 : (bass?1.5:3.6)*(1+.51*k))/rate)
       let a=0,b=Math.sin(step),factor=2*Math.cos(step)
       for(let j=0;j<length;j++){
         if(horn&&j%24===0){
           const t=j/rate
           factor=2*Math.cos(step*(1-.023*Math.exp(-t*63)+.002*Math.sin(t*34)))
         }
         data[j]+=a*weight
         const next=b*factor-a;a=b;b=next;weight*=decay
       }
     })
     const attack=rate*(horn ? .032 : bass ? .006 : .002)
     for(let j=0;j<attack;j++)data[j]*=j/attack
     if(!horn)for(let j=0;j<rate*.022;j++){
       seed=seed*16807%2147483647
       data[j]+=(seed/1073741824-1)*(guitar ? .13 : .055)*Math.exp(-j/(rate*.006))
     }
   }else{
     for(let j=0;j<length;j++){
       const t=j/rate
       seed=seed*16807%2147483647
       const noise=seed/1073741824-1
       if(shell){
         phase+=2*Math.PI*shell*(1+.23*Math.exp(-t*46))/rate
         const tone=.61*Math.sin(phase)+.22*Math.sin(phase*1.57)
         data[j]=tone*Math.exp(-t*(n==='rim'?37:14))+.26*noise*Math.exp(-t*78)
       }else{
         const hiss=noise-previous
         data[j]=cymbal ? .26*hiss*Math.exp(-t*3.8) : .42*hiss*Math.min(1,t*210)*Math.exp(-t*30)
       }
       previous=noise
     }
   }
   return buf
 }
 // Short, reusable mono samples for the backing tracks. Note releases are scheduled by the player.
 function sample(ctx,track,n){
   if(track==='piano')return keyBuffer(ctx,n)
   if(!Object.hasOwn(channels,track)||(track==='drums'&&!['kick','hat','snare'].includes(n)))return stageSample(ctx,track,n)
   const rate=Math.min(ctx.sampleRate,24000)
   const drum=track==='drums',length=Math.ceil(rate*(drum ? .55 : 3.2))
   const buf=ctx.createBuffer(1,length,rate),data=buf.getChannelData(0)
   if(drum){
     let phase=0,seed=1977,previous=0
     for(let j=0;j<length;j++){
       const t=j/rate
       seed=seed*16807%2147483647
       const noise=seed/1073741824-1
       phase+=2*Math.PI*(49+110*Math.exp(-t*32))/rate
       if(n==='kick')data[j]=.89*Math.sin(phase)*Math.exp(-t*10)
       else if(n==='snare')data[j]=(.55*noise+.34*Math.sin(1156*t))*Math.exp(-t*17)
       else data[j]=.42*(noise-previous)*Math.exp(-t*41)
       previous=noise
     }
   }else{
     const f=440*2**((n-69)/12),horn=track==='brass',pluck=track==='guitar'
     const harmonics=horn?[.34,.27,.23,.19,.13,.095,.07,.05]:pluck?[.43,.18,.21,.05,.12,.056]:[.64,.24,.09,.052]
     harmonics.forEach((weight,i)=>{
       const angle=2*Math.PI*f*(i+1)/rate,decay=Math.exp(-(horn ? .32 : (pluck?2.6:1.06)*(1+i*.36))/rate)
       let a=0,b=Math.sin(angle),factor=2*Math.cos(angle)
       for(let j=0;j<length;j++){
         data[j]+=weight*a
         const next=b*factor-a;a=b;b=next;weight*=decay
       }
     })
     const attack=rate*(horn ? .045 : .004)
     for(let j=0;j<attack;j++)data[j]*=j/attack
   }
   return buf
 }
 const release=track=>track==='piano' ? .095 : track==='guitar' ? .033 : .05
 const mixer=`<div class="mpMusic" hidden>
   <select class="mpSelect"><option value="-1"></option>${titles.map((title,i)=>'<option value="'+i+'">'+title+'</option>').join('')}</select>
   <button type="button" data-pal="piano"></button>
   <details class="mpMixer"><summary></summary>
     ${Object.keys(channels).map(track=>`<label><span class="mpName-${track}"></span><input type="range" min="0" max="100" data-track="${track}"><output class="mpLevel-${track}"></output></label>`).join('')}
   </details>
   <button type="button" data-pal="sound"></button>
 </div>`
 const keyboard=Array.from({length:22},(_,i)=>'<i data-key="'+i+'"></i>').join('')
 const instrument='<span class="mpInstrument" aria-hidden="true"><span class="mpTitle"></span><span class="mpBoard">'+keyboard+'</span><span class="mpPaw bass"></span><span class="mpPaw treble"></span></span>'
 function player(root){
   let ctx,master,last=-1,raf=0,timer,enabled=true,buses={}
   const notes=new Map(),voices=new Set()
   const levels=Object.fromEntries(Object.entries(channels).map(([track,[,,level]])=>[track,level]))
   try{
     enabled=localStorage.getItem('motiff-piano-muted')!=='1'
     const saved=JSON.parse(localStorage.getItem('motiff-band-mix'))
     for(const track of Object.keys(levels)){
       const v=saved?.[track]
       if(Number.isInteger(v)&&v>=0&&v<=100)levels[track]=v
     }
   }catch{}
   function level(track,value){
     if(!Object.hasOwn(levels,track)||!Number.isFinite(value))return
     levels[track]=Math.max(0,Math.min(100,value))
     if(buses[track])buses[track].gain.setTargetAtTime(levels[track]/100,ctx.currentTime,.015)
     try{localStorage.setItem('motiff-band-mix',JSON.stringify(levels))}catch{}
   }
   function unlock(){
     if(!enabled)return
     try{
       const Audio=globalThis.AudioContext||globalThis.webkitAudioContext
       if(!Audio)return
       ctx??=new Audio()
       if(ctx.state==='suspended')ctx.resume().catch(()=>{})
     }catch{}
   }
   function stop(){
     if(raf)cancelAnimationFrame(raf)
     if(timer)clearInterval(timer)
     timer=raf=0
     if(!master)return
     const now=ctx.currentTime
     master.gain.cancelScheduledValues(now);master.gain.setTargetAtTime(0,now,.012)
     for(const src of voices)src.stop(now+.07)
     voices.clear();master=null;buses={}
   }
   function play(id){
     stop();unlock()
     last=Number.isInteger(id)&&id>=0&&id<titles.length?id:choose(last)
     const {events,sections,duration}=arrange(last),title=titles[last],audio=enabled&&ctx&&ctx.state!=='closed'
     const heading=root.querySelector('.mpTitle')
     heading.textContent=(audio?'♫ ':'♩ ')+title
     const keys=root.querySelectorAll('.mpBoard i'),paws=root.querySelectorAll('.mpPaw')
     const clock=()=>audio?ctx.currentTime:performance.now()/1000
     const start=clock()
     if(audio){
       master=ctx.createGain();master.gain.value=.26
       const pan=last===3?{guitar:-.33,brass:.3}:{}
       for(const track of Object.keys(channels)){
         const bus=buses[track]=ctx.createGain()
         bus.gain.value=levels[track]/100
         if(pan[track]&&ctx.createStereoPanner){
           const side=ctx.createStereoPanner()
           side.pan.value=pan[track]
           bus.connect(side);side.connect(master)
         }else bus.connect(master)
       }
       const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-12;limiter.ratio.value=4
       master.connect(limiter);limiter.connect(ctx.destination)
       const delay=ctx.createDelay(),room=ctx.createGain(),tone=ctx.createBiquadFilter()
       delay.delayTime.value=.073;room.gain.value=.14;tone.frequency.value=2900
       master.connect(delay);delay.connect(tone);tone.connect(room);room.connect(limiter)
       // Schedule a short window on the audio clock, even on long songs.
       let next=0
       function schedule(){
         const until=clock()-start+1.2
         while(next<events.length&&events[next].time<=until){
           const e=events[next++],key=e.voice+':'+e.n,t=start+e.time
           if(t+e.d<=clock())continue
           if(!notes.has(key))notes.set(key,sample(ctx,e.voice,e.n))
           const src=ctx.createBufferSource(),gain=ctx.createGain()
           src.buffer=notes.get(key);gain.gain.setValueAtTime(e.v,t)
           gain.gain.setTargetAtTime(0,t+e.d,release(e.track))
           src.connect(gain);gain.connect(buses[e.track])
           voices.add(src);src.onended=()=>voices.delete(src)
           src.start(t);src.stop(t+e.d+.54)
         }
       }
       schedule();timer=setInterval(schedule,150)
       master.gain.setValueAtTime(.26,start+duration-1);master.gain.linearRampToValueAtTime(0,start+duration-.1)
     }
     let cursor=0,section=0
     function frame(){
       const now=clock()-start
       while(section<sections.length&&sections[section].time<=now){
         const part=sections[section++]
         heading.textContent=(audio?'♫ ':'♩ ')+title+' · '+(document.documentElement.lang==='es'?part.es:part.en)
       }
       while(cursor<events.length&&events[cursor].time<=now){
         const e=events[cursor++]
         if(e.track!=='piano'||now-e.time>.3)continue
         const idx=Math.max(0,Math.min(21,Math.round((e.n-31)*.42)))
         const paw=paws[e.hand],key=keys[idx]
         paw.style.left=(5+idx*4.25)+'%'
         paw.animate([{translate:'0 -3px'},{translate:'0 3px',offset:.35},{translate:'0 -3px'}],{duration:245})
         key.animate([{backgroundColor:'#ffbb52',transform:'translateY(2px)'},{backgroundColor:'#fff6de',transform:'none'}],{duration:320})
       }
       if(cursor<events.length)raf=requestAnimationFrame(frame)
     }
     raf=requestAnimationFrame(frame)
     return {title,duration}
   }
   return {play,stop,unlock,level,levels,enabled:()=>enabled,toggle(){enabled=!enabled;try{localStorage.setItem('motiff-piano-muted',enabled?'0':'1')}catch{};if(enabled)unlock();else stop()}}
 }
 return {titles,choose,arrange,keyBuffer,sample,release,channels,mixer,instrument,player}
})()

// The 3D animals, by hero.
const petNames=['ember','moss','vesper','nova','mango','limon']
// A packaged picture shows at once, then the current outfit replaces it.
const petStills=new Map()
let petQueue=Promise.resolve()
function petPortrait(h,outfit={},sad=false){
 const who=petNames[h],worn=Object.values(outfit).filter(v=>v.id<14||v.id>19)
 const key=[who,sad?'sad':'sit',...worn.map(v=>v.id).sort((a,b)=>a-b)].join('-'),plain='pet-'+who+(sad?'-sad':'')+'.webp'
 if(worn.length&&!petStills.has(key)&&typeof WebGLRenderingContext!=='undefined'){
   petStills.set(key,'')
   petQueue=petQueue.then(async()=>{
     const url=await (await import('./pal3d.js')).portrait(who,outfit,sad)
     petStills.set(key,url)
     for(const n of document.querySelectorAll('image[data-still="'+key+'"]'))n.setAttribute('href',url)
   }).catch(()=>petStills.delete(key))
 }
 return `<svg class="rgFace" data-pet="${who}" viewBox="0 0 120 120" role="img" aria-label="${realmRules.tales[h][0]}"><image data-still="${key}" href="${petStills.get(key)||plain}" width="120" height="120"/></svg>`
}
function createStudyPal({read,write,hero,avatar,look=()=>({})}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const root=document.createElement('aside')
 root.className='studyPal'
 root.setAttribute('translate','no')
 root.innerHTML=`<div class="palBubble" role="status" hidden></div>
 <div class="palPanel" hidden>
   <strong></strong><p></p>
   <button type="button" data-pal="tip"></button><button type="button" data-pal="play"></button>
   ${mangoPiano.mixer}
   <button type="button" data-pal="mode"></button><button type="button" data-pal="hide"></button>
 </div>
 <button type="button" class="palFace" data-pal="open" aria-expanded="false">
   <span class="palShadow"></span><span class="palToy" aria-hidden="true"></span><span class="palActor"><span class="palSkin"></span><i></i><i></i></span>
   ${mangoPiano.instrument}<span class="palEffects" aria-hidden="true"></span>
 </button>
 <button type="button" class="palToggle" data-pal="mode"></button>
 <button type="button" class="palShow" data-pal="show" hidden></button>`
 const el=q=>root.querySelector(q),face=el('.palFace'),panel=el('.palPanel'),bubble=el('.palBubble'),toggle=el('.palToggle'),show=el('.palShow')
 const t=(a,b)=>document.documentElement.lang==='es'?b:a
 const names=['Ember','Moss','Vesper','Nova','Mango','Limón']
 const cheers=[['The hearth is glowing!','¡El hogar vuelve a brillar!'],['Another step for our city!','¡Otro paso para nuestra ciudad!'],['A new star for the atlas!','¡Una estrella más para el atlas!'],['Delivered, safe and sound!','¡Entrega completada!'],['One more note for our song!','¡Una nota más para nuestra canción!'],['Our little lamp shines brighter!','¡Nuestra lámpara brilla más!']]
 const symbols=['✦','❧','★','☾','♫','☀']
 const colors=['#ffb36a','#7cedc7','#d2b3ff','#89ddff','#ffd17b','#bbed84']
 const recover=[['Ember’s flame jumps back up!','¡La llama de Ember vuelve a saltar!'],['Moss bounces. The guard is back.','Moss rebota. El guardia ha vuelto.'],['Vesper’s eyes brighten.','Los ojos de Vesper se iluminan.'],['Nova flicks a signal. Onward.','Nova hace una señal. Adelante.'],['Mango is happy again!','¡Mango está feliz otra vez!'],['Limón’s lamp burns bright.','La lámpara de Limón brilla fuerte.']]
 const worry=[
  [['Ember’s flame flickers. Try a smaller step.','La llama de Ember parpadea. Prueba un paso más pequeño.'],['Ember’s tail goes still.','La cola de Ember se queda quieta.'],['Ember curls up. The hearth is low.','Ember se acurruca. El hogar está bajo.'],['Ember is trying not to cry.','Ember intenta no llorar.']],
  [['Moss hugs the bamboo tighter.','Moss abraza más fuerte el bambú.'],['Moss looks at the floor.','Moss mira al suelo.'],['Moss’s shoulders slump.','Los hombros de Moss se hunden.'],['A tear rolls into Moss’s fur.','Una lágrima rueda por el pelaje de Moss.']],
  [['Vesper blinks slowly.','Vesper parpadea despacio.'],['Vesper tucks his head.','Vesper esconde la cabeza.'],['Vesper’s wings droop.','Las alas de Vesper caen.'],['Vesper hides his face in a wing.','Vesper esconde la cara en un ala.']],
  [['Nova’s tail stops signaling.','La cola de Nova deja de señalar.'],['Nova crouches and goes quiet.','Nova se agacha y se queda en silencio.'],['Nova will not scout ahead.','Nova no quiere explorar delante.'],['Nova’s eyes shine with tears.','Los ojos de Nova brillan con lágrimas.']],
  [['Mango’s ears dip. One smaller step.','Las orejas de Mango bajan. Un paso más pequeño.'],['Mango sits down. That one stung.','Mango se sienta. Eso dolió.'],['Mango will not look at the page.','Mango no quiere mirar la página.'],['Mango’s eyes are wet. He needs a win.','Los ojos de Mango están húmedos. Necesita un acierto.']],
  [['Limón’s lamp dims a little.','La lámpara de Limón se apaga un poco.'],['Limón holds the lamp with both paws.','Limón sujeta la lámpara con las dos patas.'],['The little lamp flickers.','La pequeña lámpara parpadea.'],['Limón sniffles. The flame is almost out.','Limón solloza. La llama casi se apaga.']]
 ]
 const piano=mangoPiano.player(root)
 // Everyone also turns a full circle, gives a high five and sits tall.
 const antics=[['sniff','dig','cinder','tail'],['bamboo','roll','tumble','yawn'],['tilt','preen','swoop','perch'],['stalk','signal','leap','watch'],['scratch','ball','jump','hunt','piano'],['polish','moth','glow','doze']].map(list=>[...list,'spin','five','beg'])
 const toys=['<b class="spark"></b><b class="dirt"></b>','<b class="bamboo"></b>','<b class="feather"></b><b class="perch"></b>','<b class="ledge"></b><b class="moon"></b>','<b class="post"></b><b class="yarn"></b><b class="mouse"></b>','<b class="lamp"></b><b class="moth"></b>']
 const playLine={
  sniff:['Ember sniffs the trail.','Ember olfatea el rastro.'],dig:['Ember digs for a spark.','Ember escarba buscando una chispa.'],cinder:['Ember chases a cinder.','Ember persigue una brasa.'],tail:['Ember spins after that tail.','Ember gira tras su cola.'],
  bamboo:['Moss munches a stalk.','Moss mordisquea un tallo.'],roll:['Moss rolls over.','Moss rueda.'],tumble:['Moss tumbles onto his back.','Moss se deja caer de espaldas.'],yawn:['Moss yawns on duty.','Moss bosteza de guardia.'],
  tilt:['Vesper turns his head.','Vesper gira la cabeza.'],preen:['Vesper preens a feather.','Vesper se arregla una pluma.'],swoop:['Vesper swoops at a crumb.','Vesper se lanza a una migaja.'],perch:['Vesper settles on the branch.','Vesper se posa en la rama.'],
  stalk:['Nova stalks the margin.','Nova acecha el margen.'],signal:['Nova raises a scout signal.','Nova levanta una señal de explorador.'],leap:['Nova leaps to the ledge.','Nova salta a la cornisa.'],watch:['Nova watches the path.','Nova vigila el camino.'],
  scratch:['Mango scratches the post.','Mango araña el poste.'],ball:['Mango bats the yarn.','Mango juega con el ovillo.'],jump:['Mango jumps at a speck.','Mango salta hacia una mota.'],hunt:['Mango hunts the toy mouse.','Mango caza el ratón de juguete.'],
  spin:['# turns all the way round.','# da una vuelta completa.'],five:['# gives you a high five!','¡# te choca esos cinco!'],beg:['# sits up on two paws.','# se sienta en dos patas.'],
  polish:['Limón polishes the lamp.','Limón pule la lámpara.'],moth:['Limón chases a moth.','Limón persigue una polilla.'],glow:['Limón lifts the little lamp.','Limón alza la pequeña lámpara.'],doze:['Limón dozes beside the flame.','Limón dormita junto a la llama.']
 }
 const playful=new Set(antics.flat())
 const moodNote=['',['A little worried. A correct step helps.','Un poco preocupado. Un acierto ayuda.'],['Feeling down. A correct step helps.','Está decaído. Un acierto ayuda.'],['Quite sad now.','Ahora está bastante triste.'],['Trying not to cry.','Intenta no llorar.']]
 let mode=read(),identity,skin='',anchor=1,offset=.88,drag=null,moved=false,rest,lastInput=Date.now(),pose='idle',message=null,frame,motionAllowed=false,mood=0,cried=false
 // A single activity lasts the full excursion. Travel and play alternate without rerolling it.
 const quietMs=5*60*1000,activityMs=30000
 let flight,previous='',captionTimer,stage=null,opening='',manualSong=false
 function stopFlight(){
   clearTimeout(captionTimer)
   if(stage){stage.home();return}
   if(flight){flight.cancel();flight=null}
   root.dataset.roam='off'
 }
 function wake(){
   lastInput=Date.now()
   if(!manualSong&&(playful.has(pose)||pose==='cry'||pose==='mope'))clear()
 }
 function screen(){
   const vv=window.visualViewport
   return {x:vv?.offsetLeft||0,y:vv?.offsetTop||0,w:vv?.width||innerWidth,h:vv?.height||innerHeight}
 }
 // Swap the picture for the living animal. Any failure leaves the picture in place.
 async function enter(){
   const who=petNames[identity]
   if(who===opening)return
   opening=who
   stage?.close();stage=null
   root.classList.toggle('pal3d',false)
   if(typeof WebGLRenderingContext==='undefined'){position(true);return}
   try{
     const lib=await import('./pal3d.js')
     if(opening!==who)return
     const next=await lib.open({root,face,who,view:screen,place(x,y,size){
       const v=screen()
       root.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
       root.dataset.edge=x+size/2>v.x+v.w/2?'right':'left'
       root.dataset.side=y-v.y>v.y+v.h-y-size?'above':'below'
       panel.style.maxHeight=Math.max(100,Math.max(y-v.y,v.y+v.h-y-size)-15)+'px'
     }})
     if(opening!==who){next.close();return}
     stage=next
     root.classList.toggle('pal3d',true)
     stage.look(look(identity));position(true)
     stage.mode(mode==='hidden'?'hidden':isFree()?'free':'paused');stage.pose(pose,mood)
   }catch(error){console.warn('3D companion unavailable, using the picture.',error)}
 }
 function explore(){
   if(stage){stage.roam(activityMs);captionTimer=setTimeout(()=>{bubble.hidden=true},2400);return}
   const vv=window.visualViewport,w=vv?.width||innerWidth,h=vv?.height||innerHeight
   const size=root.offsetWidth||100
   const box=root.getBoundingClientRect()
   const left=(vv?.offsetLeft||0)-box.left,top=(vv?.offsetTop||0)-box.top
   const margin=Math.min(42,Math.max(0,(Math.min(w,h)-size)/2))
   const point=(x,y)=>'translate3d('+(left+margin+Math.max(0,w-size-2*margin)*x)+'px,'+(top+margin+Math.max(0,h-size-2*margin)*y)+'px,0)'
   const high=.08+Math.random()*.23,low=.68+Math.random()*.26
   const a=point(anchor ? .73:.27,high),b=point(.36+Math.random()*.28,.41+Math.random()*.18),c=point(anchor ? .12:.88,low)
   const home='translate3d(0,0,0)'
   root.dataset.roam='on'
   flight=face.animate([[0,home],[.14,a],[.29,a],[.41,b],[.59,b],[.72,c],[.86,c],[1,home]].map(([offset,transform])=>({offset,transform,easing:'cubic-bezier(.42,0,.34,1)'})),{duration:activityMs,iterations:1})
   captionTimer=setTimeout(()=>{bubble.hidden=true},2400)
 }
 const isFree=()=>mode==='free'&&(!reduced.matches||motionAllowed)
 const moving=()=>isFree()&&panel.hidden&&!drag&&!document.hidden
 const name=()=>names[identity]
 const speak=(event,fallback)=>globalThis.mentor?.voice(identity,event)??fallback
 function tip(){
   const host=root.parentElement
   const has=selector=>!!host?.querySelector(selector)
   if(has('#gcType'))return t('Does this type go in, come out, or both?','¿Este tipo entra, sale o hace ambas cosas?')
   if(has('#gcSrc'))return t('Try the empty list. Which step changes the result type?','Prueba con una lista vacía. ¿Qué paso cambia el tipo del resultado?')
   if(has('#ideCode, #lessonIDE'))return speak('tip',t('Predict one result.','Predice un resultado.'))
   if(has('.study'))return t('Try today’s project task before opening the reading.','Intenta la tarea de hoy antes de abrir la lectura.')
   if(has('.script, .narration'))return t('Which detail would you save from this scene?','¿Qué detalle guardarías de esta escena?')
   if(has('.shop'))return t('Equip a piece and I’ll wear it on our next adventure.','Equipa un accesorio y lo llevaré en nuestra próxima aventura.')
   if(has('#tform'))return t('Check the working directory and the last exit code.','Revisa el directorio actual y el último código de salida.')
   if(has('#mplay'))return t('Follow one message from publication to acknowledgment.','Sigue un mensaje desde la publicación hasta la confirmación.')
   if(has('#wform,.blueprint'))return t('Where would requests wait if one worker slowed down?','¿Dónde esperarían las solicitudes si un trabajador se retrasara?')
   if(has('#readingList'))return t('Close the book and explain one idea in your own words.','Cierra el libro y explica una idea con tus palabras.')
   if(has('form'))return t('Find a small example that would disprove your answer.','Busca un ejemplo pequeño que contradiga tu respuesta.')
   return speak('tip',t('Choose one small goal.','Elige una meta pequeña.'))
 }
 function labels(){
   const paused=!isFree(),action=paused?t('Set free','Liberar'):t('Pause companion','Pausar acompañante')
   const label=(b,v)=>{b.title=v;b.setAttribute('aria-label',v)}
   label(root,t('Study companion','Acompañante de estudio'))
   label(face,name()+' · '+t('Companion controls','Controles del acompañante'))
   label(toggle,action);toggle.textContent=paused?'▶':'Ⅱ'
   label(show,t('Show companion','Mostrar acompañante'));show.textContent='✦'
   el('strong').textContent=name()+' · '+(paused?t('Paused','En pausa'):t('Free','Libre'))
   el('p').textContent=mood?t(...moodNote[mood]):t('Drag me to either side.','Arrástrame a cualquier lado.')
   el('[data-pal=tip]').textContent=t('Give me a hint','Dame una pista')
   el('[data-pal=play]').textContent=t('High five!','¡Choca esos cinco!')
   el('[data-pal=mode]').textContent=action
   const song=el('[data-pal=piano]'),sound=el('[data-pal=sound]')
   el('.mpMusic').hidden=identity!==4
   const select=el('.mpSelect')
   label(select,t('Choose a song','Elige una canción'))
   el('.mpSelect option').textContent=t('Random song','Canción al azar')
   select.disabled=pose==='piano'
   el('.mpMixer summary').textContent=t('Mixer','Mezclador')
   for(const [track,[en,es]] of Object.entries(mangoPiano.channels)){
     el('.mpName-'+track).textContent=t(en,es)
     el('[data-track='+track+']').value=piano.levels[track]
     el('.mpLevel-'+track).textContent=piano.levels[track]+'%'
   }
   song.disabled=paused||!piano.enabled()
   song.textContent=pose==='piano'?t('■ Stop music','■ Detener música'):t('♫ Play song','♫ Tocar canción')
   sound.textContent=piano.enabled()?t('Mute music','Silenciar música'):t('Enable music','Activar música')
   el('[data-pal=hide]').textContent=t('Hide companion','Ocultar acompañante')
   if(!bubble.hidden&&message)bubble.textContent=message()
 }
 function position(instant=false){
   const vv=window.visualViewport,w=vv?.width||innerWidth,h=vv?.height||innerHeight
   const size=mode==='hidden'?38:Math.min(w<600?92:128,Math.floor(h*.27))
   const x=anchor?Math.max(4,w-size-12):10,y=Math.max(4,Math.min(h-size-12,offset*(h-size)))
   root.style.setProperty('--pal-size',size+'px')
   if(stage){root.classList.toggle('palInstant',true);stage.layout(size);return}
   root.dataset.edge=anchor?'right':'left'
   root.dataset.side=y>h/2?'above':'below'
   root.classList.toggle('palInstant',instant||!isFree())
   root.style.transform=`translate3d(${Math.round(x+(vv?.offsetLeft||0))}px,${Math.round(y+(vv?.offsetTop||0))}px,0)`
   panel.style.maxHeight=Math.max(100,Math.max(y,h-y-size)-15)+'px'
 }
 function clear(){
   const playing=pose==='piano'
   if(playing){piano.stop();manualSong=false}
   stopFlight()
   clearTimeout(rest);bubble.hidden=true;bubble.removeAttribute?.('aria-hidden');message=null;pose='idle';root.dataset.pose=pose
   stage?.pose(pose,mood)
   if(playing)labels()
 }
 function paintMood(){
   root.dataset.mood=String(mood)
     el('.palSkin').innerHTML=companionBody(identity,skin,mood,true)
     el('.palSkin svg').setAttribute('aria-hidden','true')
     el('.palSkin svg').querySelectorAll('g[transform="translate(41 53)"],g[transform="translate(79 53)"],ellipse[cy="53"][rx="6.5"],circle[cy="49"][r="2.7"]').forEach(n=>n.classList.add('palEye'))
 }
 function act(kind,songId){
   if(manualSong)return
   if(!moving()&&!(kind==='tip'&&mode!=='hidden'))return
   if(['type','think','run'].includes(kind)&&['win','retry','tip','play','cry','mope'].includes(pose))return
   if(pose===kind&&kind==='type'){clearTimeout(rest);rest=setTimeout(clear,1500);return}
   if(kind==='retry'){mood=Math.min(4,mood+1);cried=false}
   const wasSad=mood>0
   if(kind==='win'){mood=0;cried=false}
   if(kind==='cry'||kind==='mope')cried=true
   if(root.dataset.mood!==String(mood))paintMood()
   clear()
   pose=kind;root.dataset.pose=pose;stage?.pose(pose,mood)
   const hero=identity??4
   const lines={
     win:()=>wasSad?t(...recover[hero]):speak('win',t(...cheers[hero])),
     retry:()=>t(...worry[hero][Math.min(3,Math.max(0,mood-1))]),
     play:()=>speak('play',t('High five!','¡Choca esos cinco!')),tip,
     trace:()=>speak('trace',t('Watch what changes at each step.','Observa qué cambia en cada paso.')),
     cry:()=>t(...worry[hero][3]),
     mope:()=>t(...worry[hero][2])
   }
   let durationMs=activityMs
   if(kind==='piano'){
     manualSong=songId!==undefined
     const {title,duration}=piano.play(songId)
     durationMs=Math.ceil(duration*1000)
     labels()
     lines.piano=()=>t('Mango at the piano','Mango al piano')+' · '+title
   }
   if(playLine[kind])lines[kind]=()=>(kind==='beg'&&identity===2?t('Vesper stands tall and opens both wings.','Vesper se yergue y abre las alas.'):t(...playLine[kind])).replace('#',names[identity])
   message=lines[kind]&&(()=>kind==='tip'?tip():lines[kind]())
   if(message){bubble.textContent=message();bubble.hidden=false;if(playful.has(kind))bubble.setAttribute('aria-hidden','true')}
   if(playful.has(kind)){
     if(kind==='piano'&&(stage||manualSong))captionTimer=setTimeout(()=>{bubble.hidden=true},2600)
     else if(kind==='piano'){
       const rect=root.getBoundingClientRect(),vv=window.visualViewport
       const x=(vv?.offsetLeft||0)+((vv?.width||innerWidth)-rect.width)*.5-rect.left
       const y=(vv?.offsetTop||0)+((vv?.height||innerHeight)-rect.height)*.67-rect.top
       const stage='translate3d('+x+'px,'+y+'px,0) scale(1.42)'
       root.dataset.roam='on'
       flight=face.animate([{transform:'none'},{transform:stage,offset:900/durationMs},{transform:stage,offset:1-1000/durationMs},{transform:'none'}],{duration:durationMs,easing:'linear'})
       captionTimer=setTimeout(()=>{bubble.hidden=true},2600)
     }else explore()
     rest=setTimeout(clear,durationMs);return}
   rest=setTimeout(clear,(kind==='tip'?6500:message?3200:1500))
 }
 function menu(open){
   if(!manualSong)clear()
   panel.hidden=!open
   face.setAttribute('aria-expanded',String(open))
   if(open){labels();el(manualSong?'[data-pal=piano]':'[data-pal=tip]').focus({preventScroll:true})}
 }
 function setMode(value,remember=true){
   if(manualSong)clear()
   mode=value
   if(remember){motionAllowed=mode==='free';write(mode,beforeHide)}
   menu(false)
   root.dataset.mode=mode==='hidden'?'hidden':isFree()?'free':'paused'
   face.hidden=toggle.hidden=mode==='hidden';show.hidden=!face.hidden
   el('[data-pal=play]').disabled=!isFree()
   stage?.mode(root.dataset.mode)
   position(true);labels()
   if(remember)(face.hidden?show:face).focus({preventScroll:true})
 }
 function sync(){
   const dialogs=[...document.querySelectorAll('dialog[open]')]
   const host=dialogs.at(-1)||document.body
   const h=hero()??4,next=avatar(h)
   const initial=identity===undefined
   if(root.parentElement!==host){
     wake()
     panel.hidden=true;face.setAttribute('aria-expanded','false');host.append(root);position(true)
   }
   if(identity!==h||skin!==next){
     if(identity!==h){if(manualSong)clear();mood=0;cried=false;previous='';wake()}
     identity=h;skin=next
     root.dataset.who=petNames[h]
     paintMood()
     root.style.setProperty('--pal-color',colors[h]);root.style.setProperty('--paw',['#ffe1b8','#fcf8ef','#dacbff','#ffe39f','#fff9ef','#ffb953'][h])
     el('.palToy').innerHTML=toys[h]
     el('.palEffects').innerHTML=[0,1,2,3,4].map((_,i)=>`<b style="--i:${i}">${symbols[h]}</b>`).join('')
     if(!initial){menu(false);act('play')}
   }
   if(initial)setMode(mode,false)
   else labels()
   enter();stage?.look(look(h))
 }
 function schedule(){
   if(frame)return
   frame=requestAnimationFrame(()=>{frame=0;sync()})
 }
 function idle(){
   if(document.querySelector?.('#bookReader')||document.querySelector?.('#mt:not([data-session=lesson])')||!moving()||pose!=='idle'||root.matches(':hover')||root.querySelector(':focus-visible')||Date.now()-lastInput<quietMs)return
   if(mood>=4){if(!cried)act('cry');return}
   if(mood===3){if(!cried)act('mope');return}
   const list=antics[identity]||antics[4]
   const pool=list.filter(k=>k!==previous&&(k!=='piano'||piano.enabled()))
   previous=pool[Math.floor(Math.random()*pool.length)]
   act(previous)
 }
 root.addEventListener('input',e=>{
   const track=e.target.dataset.track
   if(!Object.hasOwn(mangoPiano.channels,track))return
   piano.level(track,Number(e.target.value))
   el('.mpLevel-'+track).textContent=piano.levels[track]+'%'
 })
 root.addEventListener('click',e=>{
   const b=e.target.closest('[data-pal]')
   if(!b)return
   if(moved&&e.detail&&b===face){moved=false;return}
   switch(b.dataset.pal){
     case 'sound':if(manualSong)clear();piano.toggle();labels();break
     case 'piano':
       if(manualSong){clear();break}
       if(identity===4&&piano.enabled()){
         menu(false);previous='piano';act('piano',Number(el('.mpSelect').value ?? -1))
       }
       break
     case 'open': menu(panel.hidden);break
     case 'mode':setMode(isFree()?'paused':'free');break
     case 'hide':beforeHide=isFree()?'free':'paused';setMode('hidden');break
     case 'show':setMode(reduced.matches?'paused':beforeHide);break
     case 'play':case 'tip':if(manualSong)clear();menu(false);face.focus({preventScroll:true});act(b.dataset.pal);break
   }
 })
 let beforeHide=read(true)==='free'?'free':'paused'
 face.addEventListener('pointerdown',e=>{
   if(e.button!==0||drag)return
   moved=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY}
   face.setPointerCapture(e.pointerId)
 })
 face.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return
   if(!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
   if(!moved)menu(false)
   moved=true
   if(stage){stage.drag(e.clientX,e.clientY);return}
   const vv=window.visualViewport
   anchor=Number(e.clientX>(vv?.width||innerWidth)/2)
   const size=root.offsetWidth
   offset=Math.min(1,Math.max(0,(e.clientY-size/2)/Math.max(1,(vv?.height||innerHeight)-size)))
   position(true)
 })
 face.addEventListener('lostpointercapture',()=>{if(drag&&moved)stage?.drop();drag=null})
 face.addEventListener('pointercancel',()=>{drag=null;moved=false})
 face.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
   e.preventDefault()
   if(stage){stage.nudge({ArrowLeft:-1,ArrowRight:1}[e.key]||0,{ArrowUp:-1,ArrowDown:1}[e.key]||0);return}
   if(e.key==='ArrowLeft'||e.key==='ArrowRight')anchor=Number(e.key==='ArrowRight')
   else offset=Math.max(0,Math.min(1,offset+(e.key==='ArrowUp'?-.15:.15)))
   position(true)
 })
 root.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();menu(false);face.focus()}
 })
 for(const type of ['pointerdown','touchend','keydown','click']){
   document.addEventListener(type,()=>{if(identity===4&&hero()===4&&isFree())piano.unlock()},{capture:true,passive:true})
 }
 for(const event of ['pointermove','pointerdown','keydown','wheel','scroll','touchstart','touchmove','input','click','focusin']){
   document.addEventListener(event,wake,{capture:true,passive:true})
 }
 window.addEventListener('blur',wake)
 document.addEventListener('pointerdown',e=>{
   if(root.contains(e.target))return
   lastInput=Date.now()
   if(!manualSong&&playful.has(pose))clear()
   if(!panel.hidden)menu(false)
 },true)
 document.addEventListener('keydown',e=>{
   if(root.contains(e.target))return
   lastInput=Date.now()
   if(!manualSong&&playful.has(pose))clear()
 },true)
 document.addEventListener('input',e=>{
   if(root.contains(e.target))return
   lastInput=Date.now()
   act(e.target.matches('textarea,input[type=text],#tinput')?'type':'think')
 },true)
 document.addEventListener('click',e=>{
   if(root.contains(e.target))return
   if(e.target.closest('#ideRun'))requestAnimationFrame(()=>{
     const tests=e.target.closest('dialog')||document
     act(tests.querySelector('#ideTests .error')?'retry':tests.querySelector('#ideTests .done')?'win':'run')
   })
   else if(e.target.closest('#idePlay,#mplay,#wfplay,#ideNext'))act('trace')
   else if(e.target.closest('.gcOps,summary,.choices,.wnode'))act('think')
 },true)
 document.addEventListener('submit',e=>{if(e.target.id==='wform')act('trace')},true)
 document.addEventListener('focusin',e=>{
   if(!moving()||root.contains(e.target)||!e.target.getBoundingClientRect)return
   const a=e.target.getBoundingClientRect(),b=root.getBoundingClientRect()
   if(a.right>b.left&&a.left<b.right&&a.bottom>b.top&&a.top<b.bottom){
     if(stage){stage.avoid(a);return}
     offset=b.top>innerHeight/2 ? 0.1 : 0.88;position(true)
   }
 })
 const observer=new MutationObserver(records=>{
   if(!root.isConnected||records.some(r=>r.type==='attributes'&&r.target.nodeName==='DIALOG'))schedule()
 })
 observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open'],childList:true})
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const resize=()=>{wake();position(true)}
 window.addEventListener('resize',resize)
 window.visualViewport?.addEventListener('resize',resize)
 window.visualViewport?.addEventListener('scroll',resize)
 reduced.addEventListener('change',()=>{motionAllowed=false;setMode(mode,false)})
 document.addEventListener('visibilitychange',()=>{wake();if(document.hidden)clear();else schedule()})
 sync()
 setInterval(idle,500)
 return {act,schedule}
}

globalThis.saga=(()=>{
 const R=realmRules,G=guilds,{gear,slots,tales,bosses}=R
 const storeKey=(globalThis.accountPrefix||'')+'codepath-saga-v1'
 const storage=()=>globalThis.progressStore||localStorage
 let s=R.start(),box,clock,preview,slot='Skin',offline=false
 try{s={...s,...JSON.parse(storage().getItem(storeKey)||'{}')}}catch{offline=true}
 const save=()=>{try{storage().setItem(storeKey,JSON.stringify(s))}catch{offline=true}}
 function player(){
   const p=ranked.player()
   const peak=Math.max(...[p,...p.archive].map(a=>ladder.ranks[a.rank]?.l||0))
   if(peak>s.peak){s.peak=peak;save()}
   return p.hero
 }
 const coin=n=>`<b class="gold">◈ ${n}</b>`
 const btn=(label,action,cls='')=>`<button class="${cls}" onclick="saga.${action}">${label}</button>`
 const portrait=(h,trial)=>petPortrait(h,outfit(h,trial))
 function foe(n){
   const c=ladder.leagues[n][1]
   const sigils=[
    'M9 99 26 88 10 60 25 70 14 43 32 57 42 75ZM141 99 124 88 140 60 125 70 136 43 118 57 108 75Z',
    'M38 59Q42 -2 75 5Q108 -2 112 59ZM24 54H126V62H24Z',
    'M12 49 32 14 75 24 118 14 138 49 75 39Z',
    'M18 57 37 20 54 58 75 4 96 58 113 20 132 57 75 38Z',
    'M35 49 24 7 59 30 75 2 91 30 126 7 115 49Z',
    'M20 70H6V45H32V60H118V45H144V70H130V83H20Z',
    'M75 49Q-8 -20 30 39Q-8 5 31 68ZM75 49Q158 -20 120 39Q158 5 119 68Z',
    'M20 41 75 3 130 41 75 62Z',
    'M27 53 39 10 75 29 111 10 123 53Z',
    'M14 96Q-3 16 75 32Q153 16 136 96L110 64 75 46 40 64Z',
    'M30 48 39 5 57 31 87 1 85 31 115 12 111 48Z',
    'M8 47 9 8 43 32 52 2 75 30 98 2 107 32 141 8 142 47 75 35Z'
   ]
   return `<svg class="foe" viewBox="0 0 150 150" aria-label="${bosses[n][0]}" role="img"><g stroke="${c}" stroke-width="3" fill="#191233"><path d="M8 142Q11 96 48 94L13 76 36 69 13 18 59 49 75 18 91 49 137 18 114 69 137 76 102 94Q139 96 142 142Z"/><path d="${sigils[n]}" fill="#432f61"/><path d="M40 62 75 38 110 62 100 99 75 119 50 99Z" fill="#372450"/><path d="M49 68 69 76 61 82ZM101 68 81 76 89 82Z" fill="${c}"/><path d="M65 99 75 89 85 99" fill="none"/><path fill="${c}" d="M75 7 84 29 75 49 66 29Z"/>${Array.from({length:n+1},(_,i)=>`<circle cx="${75+56*Math.cos(Math.PI*i/12)}" cy="${73-55*Math.sin(Math.PI*i/12)}" r="2"/>`).join('')}</g></svg>`
 }
 // Replay uses the light earned at that point in the story.
 function sky(stage,motif){
   const p=stage/12
   const many=(length,fn)=>Array.from({length},(_,i)=>fn(i)).join('')
   const tone=(night,day)=>'rgb('+night.map((v,i)=>Math.round(v+(day[i]-v)*p)).join(',')+')'
   const roof=tone([21,22,50],[57,87,126]),wall=tone([35,39,72],[255,205,145])
   const warm=tone([75,81,120],[255,218,143])
   return `<svg viewBox="0 0 800 270" preserveAspectRatio="xMidYMid slice" class="hills" aria-hidden="true">
   <defs>
    <linearGradient id="dawn" x2="0" y2="1"><stop stop-color="${tone([6,10,31],[51,167,218])}"/><stop offset=".5" stop-color="${tone([31,45,82],[255,177,149])}"/><stop offset=".8" stop-color="${warm}"/></linearGradient>
    <radialGradient id="halo"><stop stop-color="#fffbd2"/><stop offset="1" stop-color="#ffd08c" stop-opacity="0"/></radialGradient>
   </defs>
   <path fill="url(#dawn)" d="M0 0H800V270H0Z"/>
   <g class="orb" opacity="${.32+.68*p}"><circle cx="475" cy="${165-96*p}" r="${88+110*p}" fill="url(#halo)"/><circle cx="475" cy="${165-96*p}" r="${26+16*p}" fill="#fffbd9"/></g>
   <g class="veil" fill="#d7eaff" opacity=".2"><path d="M-100 71Q5 58 55 60T220 71ZM440 91Q518 80 570 82T905 91ZM140 38Q199 28 320 38Z"/></g>
   <path fill="${tone([36,43,78],[154,131,176])}" d="M0 140 122 54 196 121 258 94 409 175 602 64 660 111 768 44 800 72V240H0Z"/>
   <path fill="${tone([24,32,62],[77,139,154])}" d="M0 112 96 158 199 127 419 194 650 126 720 140 800 98V240H0Z"/>
   <g fill="${wall}">${[294,338,412,456,375].map((x,i)=>{
    const y=[124,88,97,128,51][i]
    return `<g transform="translate(${x} ${y})"><path d="M0 160V38H42V160" /><path d="M-6 41L21 0 48 41Z" fill="${roof}"/><path d="M0 42H42" stroke="${warm}" stroke-width="3"/>${many(6,j=>`<path fill="${(i*6+j)*12<stage*30?'#fff5a1':roof}" d="M${8+j%2*18} ${67+Math.floor(j/2)*22}v-9q4-8 8 0v9Z"/>`)}</g>`
   }).join('')}
   <path d="M286 211V177H506V211Z"/><path d="M380 211V195Q396 170 412 195V211" fill="${roof}"/>
   <path d="M396 53V18" stroke="${warm}" stroke-width="2"/><path class="pennant" d="M396 18q13-5 29 1t25-1q-8 18-29 13t-25 1" fill="#fc6375"/></g>
   <path fill="${tone([14,22,45],[33,111,96])}" d="M0 158Q270 232 393 209T800 156V270H0Z"/>
   <path d="M396 209Q490 230 342 270H225Q448 227 396 209" fill="${tone([51,63,94],[113,218,213])}"/>
   <path class="current" d="M398 212Q467 231 285 269" fill="none" stroke="${warm}" stroke-width="3" stroke-dasharray="18 26"/>
   ${many(stage*4,i=>`<g transform="translate(${i%2?445+i*53%341:225+i*71%111} ${229+i*37%48})"><g class="bloom" style="animation-delay:${i*.04}s"><path d="M0 0q-7 8 1 15" stroke="#98d087" fill="none"/><path d="M0 4Q-16-5-4-3Q0-16 4-3Q16-5 0 4" fill="${['#ff9ea9','#ffe387','#fff6e4'][i%3]}"/></g></g>`)}
   ${stage>=6?`<g class="flock" stroke="${roof}" stroke-width="2" fill="none">${many(stage-4,i=>`<path class="wings" d="M${260+i*22} ${55-i*19%33}q6-1 9 5q3-6 10-5"/>`)}</g>`:''}
   ${stage<5?`<g stroke="#b0c5ed" opacity=".36">${many(65-stage*13,i=>`<path class="shower" style="animation-delay:-${i*.137}s" d="M${i*113%870} -16l-4 16"/>`)}</g>`:''}
   </svg>${many(7+stage*2,i=>`<i style="left:${i*37%99}%;top:${i*51%85}%;animation-delay:-${i*.2}s"></i>`)}
   <svg class="keepsake" viewBox="0 0 180 98" aria-hidden="true">
   ${motif==='tap'||motif==='bus'?many(motif==='bus'?6:7,i=>`<circle class="tap" style="animation-delay:${i*.39+(i>2?.6:0)}s" cx="${20+i*22+(i>2?9:0)}" cy="56" r="6" fill="${i<3?'#ffb269':'#fff6c3'}"/>`):
   motif==='song'||motif==='answer'?many(motif==='song'?5:6,i=>`<path class="note" style="animation-delay:${i*.62}s" fill="#ffe7a1" d="M${22+i*26} ${67-i*7%22}v-24l13-4v6l-10 3v19a7 5-20 1 1-3-5Z"/>`):
   motif==='cup'?'<path d="M110 49q32-6 16 13l-18 5" fill="none" stroke="#ffdea3" stroke-width="5"/><path d="M62 45h55q-2 41-27 40T62 45" fill="#ffe6b7"/><path d="M90 46l-6 10 9 3-7 13" stroke="#985443" fill="none"/><path class="flame" fill="#ff9837" d="M89 46Q74 41 88 22L93 5Q119 42 89 46"/>' :
   motif==='bell'?'<g transform="translate(90 14)"><g class="steeringBell"><circle cy="63" r="9" fill="#ffc67b"/><path d="M-30 58Q-21 47-20 25C-20-6 20-6 20 25Q21 47 30 58Z" fill="#ffda86" stroke="#9f5433" stroke-width="3"/></g></g>':
   motif==='star'?many(Math.max(1,stage),i=>`<path class="atlasStar" style="animation-delay:-${i*.22}s" transform="translate(${25+i*31%135} ${18+i*27%64})" d="M0-12L3-3 10 0 3 3 0 12-3 3-10 0-3-3Z" fill="#fff5b2"/>`):
   motif==='letter'?`<g class="moonMail"><path fill="#fff4bd" d="M${stage===12?90:84} 7a28 28 0 0 0 0 56ZM${stage===12?90:96} 7a28 28 0 0 1 0 56Z"/><rect x="57" y="43" width="66" height="40" rx="4" fill="#fff1d7"/><path d="M57 44l33 21 33-21" fill="none" stroke="#b58054" stroke-width="3"/><circle cx="90" cy="65" r="7" fill="#b54350"/></g>`:
   motif==='voice'?many(19,i=>`<rect class="signal" style="animation-delay:-${i*.17}s" x="${17+i*8}" y="${31+i*19%21}" rx="2" width="4" height="${48-2*(i*19%21)}" fill="#ffefa8"/>`):
   motif==='heart'||motif==='join'?[-1,1].map(d=>`<g transform="translate(90 0) scale(${d} 1)"><path class="${motif==='join'?'join':'split'}" fill="#ffc85c" stroke="#fff3cb" stroke-width="3" d="M0 82L29 53C52 26 15 9 0 34Z"/></g>`).join(''):''}
   </svg>`
 }
 function scene(h,n=-1,together=false,lamp=false,stage=h==null?0:s.chapters[h],motif='',grieving=false){
   if(h!=null&&h<4)motif=['cup','bell','star','letter'][h]
   const hero=h==null?'':petPortrait(h,outfit(h),grieving)
   return `<div class="vista" data-light="${stage}" data-motif="${motif}" style="--sky:${ladder.leagues[Math.max(0,n)][1]}">
   ${sky(stage,motif)}
   ${hero}${lamp?'<svg class="lantern" aria-hidden="true" viewBox="0 0 64 96" style="position:absolute;bottom:1%;left:45%;width:10%;max-height:43%;filter:drop-shadow(0 0 14px #ffb242)"><path d="M23 21V14a9 9 0 1 1 18 0v7" stroke="#ffbc57" stroke-width="5" fill="none"/><path d="M6 36 23 18H41L58 36 52 83H12Z" fill="#542c3e" stroke="#ffce66" stroke-width="3"/><path fill="#ffae46" d="M15 39H49L45 76H19Z"/><path class="flame" fill="#fffbd4" d="M32 74Q16 68 34 44Q31 54 39 58Q47 70 32 74"/></svg>':''}${together?ranked.avatar(h===4?5:4).replace('class="rgFace"','class="rgFace" style="left:auto;right:8%"'):n<0?'':foe(n)}</div>`
 }
 function language(){
   const selector=document.getElementById('language')
   selector.value=selector.value==='es'?'en':'es'
   selector.dispatchEvent(new Event('change',{bubbles:true}))
 }
 const book=R.book
 const place=(h,i)=>h>=4?book[i+1].title[0]:bosses[i][1]
 const question=book[0].scenes[1][4][0],answer='I’m coming home.'
 const labels=[
   [answer,'Vuelvo a casa.'],['Listen · 5 notes','Escuchar · 5 notas'],['Stop music','Detener música'],
   ['Original · 0:52.5','Original · 0:52,5'],['Extended · 2:30','Extendida · 2:30'],
   ['Instrumental · F major · 3/4 · 72 BPM','Instrumental · Fa mayor · 3/4 · 72 ppm'],
   ['Audio unavailable','Audio no disponible'],['Shepherd of the alley','Pastor del callejón'],['Keeper of the Little Lamp','Custodio de la Pequeña Lámpara'],
   ['Recovered threads','Hilos recuperados'],['The archive is open.','El archivo está abierto.'],
   ['Inspired by David · 1 Samuel 16–17, 24 · Psalm 23','Inspirado en David · 1 Samuel 16–17, 24 · Salmo 23'],
   ['Lyrics','Letra'],['The call','La llamada'],['The threads','Los hilos'],['The fall','La caída'],
   ['The song breaks off after five notes. Help Mango find the first silver thread.','La canción se corta después de cinco notas. Ayuda a Mango a encontrar el primer hilo de plata.']
 ]
 // Beat offsets are measured in quarter notes. The five-note excerpt never resolves.
 function score(mode){
   const notes=[],add=(at,key,len,line='',step=-1)=>notes.push({at,key,len,line,step})
   let t=0
   const ask=()=>{[65,69,72,69,67].forEach((k,i)=>add(t+i,k,i===4?2:1,question,i));t+=6}
   if(!mode){ask();ask();return {notes,beats:t}}
   function bars(n){
     for(let b=0;b<n;b++){
       const chord=[[41,48,57],[38,45,53],[34,41,50],[36,43,52]][b%4]
       chord.forEach((k,j)=>add(t+j,k,2))
       t+=3
     }
   }
   bars(2)
   for(let verse=0;verse<3;verse++){
     if(mode===2)bars(13)
     ask();ask()
     for(let j=0;j<(verse===2?2:1);j++){add(t,65,3,answer,5);t+=3}
   }
   bars(2);add(t,53,3)
   return {notes,beats:t+3}
 }
 let audio,timer,resolved=false
 function quiet(){
   if(timer)clearInterval(timer)
   if(audio)audio.close().catch(()=>{})
   audio=null
 }
 function listen(mode){
   if(![0,1,2].includes(mode)||player()!==4||mode&&(!resolved||s.chapters[4]!==12))return
   const out=box.querySelector('.lyric')
   const pause=box.querySelector('[data-autoplay]')
   if(pause){
     const b=pause.querySelector('button')
     b.textContent='Play'
     b.setAttribute('onclick',b.getAttribute('onclick').replace('false','true'))
     pause.removeAttribute('data-autoplay')
   }
   if(!out)return
   const marks=box.querySelectorAll('.staff i')
   const paint=(line='',step=-1)=>{out.textContent=line||'Peace in the Storm';marks.forEach((el,i)=>el.classList.toggle('ring',i===step))}
   if(clock){clearTimeout(clock);clock=null}
   if(audio){quiet();paint()}
   try{
     const ctx=audio=new (globalThis.AudioContext||globalThis.webkitAudioContext)()
     const {notes,beats}=score(mode),start=ctx.currentTime+.07,beat=60/72
     for(const {at,key,len,step} of notes){
       const o=ctx.createOscillator(),g=ctx.createGain(),a=start+at*beat,b=a+len*beat
       o.frequency.value=440*2**((key-69)/12)
       g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(step<0?.065:.14,a+.09)
       g.gain.exponentialRampToValueAtTime(.0001,b)
       o.connect(g);g.connect(ctx.destination);o.start(a);o.stop(b)
     }
     let index=0
     timer=setInterval(()=>{
       const pos=(ctx.currentTime-start)/beat
       while(notes[index]?.at<=pos){const n=notes[index++];paint(n.line,n.step)}
       if(pos>=beats){quiet();paint()}
     },40)
   }catch{quiet();out.textContent='Audio unavailable'}
 }
 function illustration(id,c){
   const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
   const folder='<path fill="#c29768" d="M236 55h83l18 16h124v110H236z"/><path d="M222 84h255l-16 97H236z" fill="#f9dfb2"/><text x="350" y="146" text-anchor="middle" fill="#594348" font-size="40">'+(c===12?'0001':'0417')+'</text>'
   const heart='<path d="M350 162Q225 69 306 54Q330 50 350 76Z" fill="#ffd481"/>'
   const bells=repeat(5,i=>`<g transform="translate(${180+i*85} ${[60,43,26,43,60][i]})"><g class="chime" style="animation-delay:${i*833}ms"><path d="M0 0v-70" stroke="#dbaf78"/><circle cy="70" r="11" fill="#e49554"/><path d="M-31 69Q-19 55-20 28Q0-12 20 28Q19 55 31 69Z" fill="#ffde96"/></g></g>`)
   const guitar='<g transform="rotate(-30 350 100)"><path d="M260 48C175 48 175 162 260 162C302 162 297 141 339 145C388 150 388 60 339 65C297 69 302 48 260 48" fill="#dc8a46"/><circle cx="320" cy="105" r="29" fill="#341f32"/><path stroke="#966446" stroke-width="22" d="M362 105h150"/><path stroke="#ffe7ac" fill="none" d="M246 100H511M246 106Q320 123 511 106M246 112H511"/></g>'
   const images={
    ward:'<text x="350" y="95" text-anchor="middle" font-size="60" fill="#b3e5ed">307</text><path class="trace" d="M90 150H295l15-14 12 14 14-54 16 85 15-31h243" fill="none" stroke="#7cf7e0" stroke-width="4"/>',
    song:bells,bells,file:'<g class="fall">'+folder+'</g>',cut:folder+'<path class="trace" stroke="#351e32" stroke-width="35" d="M275 130h150"/>',
    river:`<path d="M0 145Q90 112 220 145T480 145T730 145V220H0Z" fill="#4485a1"/><g class="drift"><path d="M295 103Q350 0 405 103" stroke="#eeb068" fill="none" stroke-width="7"/><ellipse cx="350" cy="104" rx="63" ry="23" fill="#fff2d9"/><g transform="translate(326 63) scale(.4)">${ranked.avatar(4).replace('<svg ','<svg width="120" height="120" ')}</g><path d="M279 103h142l-24 52h-94Z" fill="#bf8046"/></g>`,
    bread:'<path fill="#5f3243" d="M222 178V108a128 85 0 0 1 256 0v70Z"/><ellipse class="warm" cx="350" cy="117" rx="100" ry="60" fill="#ff9444"/><ellipse cx="350" cy="140" rx="70" ry="26" fill="#ffd08a"/><path d="M310 145l14-26m15 26 14-30m15 30 14-26" stroke="#c57437" stroke-width="7"/>',
    guitar,home:guitar,thorn:'<path class="trace" fill="none" stroke="#fff4cc" stroke-width="4" d="M45 136Q200 16 350 108T655 85"/>'+repeat(12,i=>`<path fill="#6b485a" d="M${70+i*48} 193l25-${49+i%4*23} 12 115Z"/>`),
    stone:repeat(5,i=>`<ellipse class="${i===4?'throwStone':''}" cx="${195+i*57}" cy="140" rx="25" ry="16" fill="#cbd3df"/>`),
    letter:'<rect x="222" y="32" width="256" height="149" rx="5" fill="#ffe0aa"/>'+repeat(4,i=>`<path class="trace" stroke="#835263" stroke-width="3" d="M250 ${68+i*26}h${190-i*20}"/>`),
    clock:'<circle cx="350" cy="104" r="76" stroke="#ffdd95" stroke-width="6" fill="#2d2846"/><path stroke="#fff2ce" stroke-width="6" d="M350 104l-36-20"/><path class="hand" stroke="#ffad70" stroke-width="4" d="M350 104V42"/>',
    mirror:'<ellipse cx="350" cy="105" rx="125" ry="89" stroke="#f9cb8d" stroke-width="5" fill="#a6ecff77"/><path class="trace" stroke="#fff" stroke-width="4" fill="none" d="M369 18l-39 54 33 37-31 28 23 58"/>',
    truck:'<g class="drive"><path fill="#415672" d="M242 56h133v50h29l35 24v28H242Z"/><path stroke="#ff735f" stroke-width="15" d="M242 143h14"/><circle cx="285" cy="160" r="21"/><circle cx="398" cy="160" r="21"/></g>',
    bridge:'<path d="M0 90H299L270 128H0M700 116H396l45 45h259" fill="#54485e"/><path class="reach" stroke-linecap="round" stroke="#ff9749" stroke-width="29" d="M214 66l136 29"/><path class="reachRight" stroke-linecap="round" stroke="#fff0d5" stroke-width="29" d="M488 94L364 99"/>',
    film:'<rect x="217" y="31" width="266" height="150" rx="18" fill="#271f38" stroke="#ca9c76" stroke-width="4"/><g class="warm" fill="#ffe1bd"><ellipse cx="350" cy="128" rx="34" ry="23"/>'+repeat(4,i=>`<ellipse cx="${311+26*i}" cy="${i===0||i===3?96:80}" rx="11" ry="15"/>`)+'</g>',
    table:'<path stroke="#9c6449" stroke-width="13" d="M216 104V52h80v52m-57 23v66m222 0v-66"/><path class="seat" stroke="#9c6449" stroke-width="13" d="M404 104V52h80v52"/><rect x="190" y="103" width="320" height="31" rx="6" fill="#f0b265"/>'
   }
   const joined=`<g class="leftHalf">${heart}</g><g transform="translate(700 0) scale(-1 1)"><g class="leftHalf">${heart}</g></g>`
   return `<div class="chapterStage ${id}" aria-hidden="true" data-light="${c}" style="--horizon:${c===12&&!['file','table'].includes(id)?'#ffc485':c===9||c===11?'#241f37':c<5?'#355071':'#8f6475'}"><svg viewBox="0 0 700 210" width="100%" height="100%">${repeat(28,i=>`<circle cx="${i*73%700}" cy="${i*i*21%160}" r="1.3" fill="#ffe0a3"/>`)}${images[id]||joined}</svg>${['guitar','answer','home','halves','table','thorn','mirror','bridge'].includes(id)?ranked.avatar(4):''}${['halves','table','bridge'].includes(id)?ranked.avatar(5):''}</div>`
 }
 function mangoScene(c,i=0,auto=false){
   if(player()!==4||!Number.isInteger(c)||c<0||c>s.chapters[4]||!Number.isInteger(i))return
   const {title,scenes}=book[c],frame=scenes[i]
   if(!frame)return
   const [id,en,,...lines]=frame,full=c===12&&i>=scenes.findIndex(f=>f[0]==='answer')
   const next=i+1<scenes.length?[c,i+1]:c<s.chapters[4]?[c+1,0]:null
   const prev=i?[c,i-1]:c?[c-1,book[c-1].scenes.length-1]:null
   const act=c===0?'Prologue':c<5?'The call':c<9?'The threads':c<12?'The fall':'The sixth note'
   draw(illustration(id,c)+`<div class="folio script"><small><span>${act}</span> · ${c?`<span>${ladder.leagues[c-1][0]}</span> · <span>${bosses[c-1][0]}</span>`:'0417'} · ${i+1}/${scenes.length}</small>
   <h1>${c?title[0]:tales[4][1]}</h1><h3>${en}</h3>
   <section>${lines.map(([line])=>`<p class="${line.startsWith('(')?'direction':'dialogue'}">${line}</p>`).join('')}</section>
   ${c===0&&!i?'<small>Inspired by David · 1 Samuel 16–17, 24 · Psalm 23</small>':''}
   <div class="tools">${prev?btn('Back','mangoScene('+prev+')'):''}${next?btn('Next scene →','mangoScene('+next+','+auto+')','bright'):''}${next?(auto?'<span data-autoplay>':'')+btn(auto?'Pause':'Play','mangoScene('+c+','+i+','+!auto+')')+(auto?'</span>':''):''}${btn('Enter the kingdom','finish()') }${!c?btn('Skip','finish(true)'):''}</div>
   <div class="score"><div class="staff">${[0,4,7,4,2,...(full?[0]:[])].map(k=>'<i style="bottom:'+k*2+'px"></i>').join('')}</div><strong class="lyric">Peace in the Storm</strong>
   <div class="tools">${full?btn('Original · 0:52.5','listen(1)')+btn('Extended · 2:30','listen(2)'):btn('Listen · 5 notes','listen(0)')}${btn('Stop music','stopSong()')}</div><small>Instrumental · F major · 3/4 · 72 BPM</small>${full?'<details><summary>Lyrics</summary>'+[1,1,2].map(n=>'<p><span>'+question+'</span><br><span>'+question+'</span><br>'+('<span>'+answer+'</span><br>').repeat(n)+'</p>').join('')+'</details>':''}</div></div>`)
   resolved=full
   if(auto&&next&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)clock=setTimeout(()=>mangoScene(...next,true),Math.max(8000,lines.map(l=>l[1]).join(' ').split(' ').length*430))
 }
 function stopSong(){quiet();const out=box.querySelector('.lyric');if(out)out.textContent='Peace in the Storm';box.querySelectorAll('.staff i').forEach(el=>el.classList.remove('ring'))}
 function draw(content){
   quiet();resolved=false;clearTimeout(clock)
   if(!box){
     box=document.createElement('dialog');box.className='realm';box.setAttribute('aria-label','Kingdoms of the Lost Sun')
     document.body.append(box);box.oncancel=e=>{e.preventDefault();close()}
   }
   box.innerHTML='<div class="realmLanguage"><strong>MOTIFF</strong><button onclick="saga.language()" aria-label="Change language">Change language</button></div>'+content+(offline?'<p>Storage unavailable · progress lasts for this tab.</p>':'')
   if(!box.open)box.showModal()
   box.scrollTop=0;pal?.schedule()
 }
 function close(){
   quiet();resolved=false;clearTimeout(clock);box?.close()
   if(!s.dismissed){s.dismissed=true;save()}
   if(page===10)ranked.show()
   else if(page===0&&!document.querySelector('#rgContext')&&!d.open)render()
 }
 function prologue(){
   draw(`${scene(null)}<div class="folio"><small>THE CHRONICLES OF MOTIFF</small><h1>Kingdoms of the Lost Sun</h1><p>MOTIFF is the heart of the Twelve Lands. When Veyr stole the last line of history, twelve kingdoms woke without a future. Six travelers still remember a fragment. Choose whose story you will restore.</p>
   <div class="cast">${tales.map(([name,title],i)=>btn(ranked.avatar(i)+'<b>'+name+'</b><small>'+title+'</small>','pick('+i+')')).join('')}</div>
   ${btn('Skip opening','skip()')}</div>`)
 }
 function pick(h){ranked.select(h,true);pal?.schedule();story(0)}
 function skip(){s.dismissed=true;save();close()}
 const limonTasks=[
   "When the gatehouse reports zero beds, use the refuge’s spare count. Repair the rule so a family has somewhere to sleep.",
   "Choose the first shelter’s bed count unless it is zero. Then return the backup shelter’s count.",
   "Rescue boats and landing crews each have a capacity. Verify the predicted number of safe arrivals using the smaller capacity.",
   "Two refuges each have x rooms with y beds per room. Find their combined capacity.",
   "Each village earns two seed sacks for every unit above its quota. Find the absolute difference between their awards.",
   "Count the clocks whose remaining time meets or exceeds the evacuation time.",
   "Each road can carry only as much as its narrower section. Find the last road with the requested capacity.",
   "Each hall has x tables seating y people. Find the largest gathering the council can host.",
   "Each village signals 1 if its grain meets its needs and 0 otherwise. Find the highest signal.",
   "Each refuge houses x people in rooms of capacity y. Include partly filled rooms. Find the largest room count needed.",
   "Add the travelers from both banks each day. Find the longest stretch with the target total.",
   "Each town sends 1 if its harvest meets its needs and 0 otherwise. Find the longest uninterrupted run of the requested signal."
 ]
 function replay(chapter){
   const h=player()
   if(h==null||!Number.isInteger(chapter)||chapter<1||chapter>s.chapters[h])return
   if(h===4)return mangoScene(chapter)
   if(h<4)return story(2+chapter,true)
   if(chapter===12)return story(10)
   const partner=h>=4&&[8,11].includes(chapter)
   const motif=h===5?['','tap','','voice','','tap','','voice','','','tap'][chapter-1]:''
   draw(scene(h,-1,partner,h===5,chapter,motif)+`<div class="folio"><small>${tales[h][0]} · ${chapter} / 12</small><h1>${place(h,chapter-1)}</h1><p class="narration">${memory(h,chapter-1)}</p><div class="tools">${chapter>1?btn('Back','replay('+(chapter-1)+')'):''}${chapter<s.chapters[h]?btn('Next scene →','replay('+(chapter+1)+')','bright'):''}${btn('Kingdom','open()')}</div></div>`)
 }
 function story(i=0,paused=false){
   const h=player()
   if(h===null)return prologue()
   if(h===4)return mangoScene(0,i,false)
   const [name,title,land,first,second,third,last]=tales[h],n=s.chapters[h]
   const opening=h===5?R.limonOpening:[first,second,third]
   const ending=h===5?R.limonEnding:[last]
   const call=h===5?'Will you walk with him? Briar Jack has sealed the road to the refuge. Help Limón repair the gatehouse register before nightfall.':clue(h,0)
   const unlocked=h<4?R.journeys[h].chapters.slice(0,n).map(([line])=>line):n===12?ending:[memory(h,n-1)]
   const script=[...opening,...(n?unlocked:[call])]
   if(!Number.isInteger(i)||i<0||i>=script.length)return
   const final=i===script.length-1
   const intro=i<opening.length
   const light=intro?0:h<4&&n?i-2:n
   const motif=h===5?['tap','bus','voice','','voice','voice','','','','tap','','tap'][i]:''
   const cue=!intro&&n<12?'':motif||''
   const enemy=h<4?(light?light-1:intro?-1:0):final&&n<12?n:i===1?11:-1
   const together=i>=opening.length&&h===5&&[8,11,12].includes(n)
   draw(`${scene(h,enemy,together,h===5&&i>=3,light,cue,intro&&(h===5&&[1,2,3,5,6,7].includes(i)))}<div class="folio"><small><span>${light&&h<4?place(h,light-1):land}</span> · ${name} · ${i+1} / ${script.length}${light&&h<4?` · <span>${ladder.leagues[light-1][0]}</span> · <span>${bosses[light-1][0]}</span>`:''}</small><h1>${title}</h1><p class="narration">${script[i]}</p>
   <div class="tools">${i?btn('Back','story('+(i-1)+',true)'):''}${final?btn('Enter the kingdom','finish()','bright'):btn('Next scene →','story('+(i+1)+','+paused+')','bright')}${!final?btn(paused?'Play':'Pause','story('+i+','+!paused+')'):''}${btn('Skip','finish(true)')}</div></div>`)
   if(!final&&!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)clock=setTimeout(()=>story(i+1),Math.max(10500,script[i].split(/\s+/).length*360))
 }
 function finish(skip=false){
   const h=player()
   if(!s.seen.includes(h))s.seen.push(h)
   s.dismissed=true;save()
   if(skip){close();go(0)}else open()
 }
 const fragments=[
 ...R.journeys.map(j=>j.chapters.slice(0,11).map(([line])=>line)),
 R.memories,
 [
   "Briar Jack’s thorns fell away. Beyond them stood six families in the rain. The gatekeeper wanted their papers. Limón fetched six blankets first.",
   "The Iron Sexton rang the closing bell while a mother was still on the road. Limón stayed on the steps with her son. When she arrived, he asked her to teach him the safest way through the hills.",
   "The admiral’s ships could carry twice as many people as the docks could receive. Limón nearly sent them all. A deckhand stopped him. He thanked her in front of the fleet and gave her command of the landing.",
   "In Mirror Park, Limón saw the family who had left him. All these years he had wondered what he had done wrong. This time he looked at the little orange face in the glass. “You were a child,” he said. “They were meant to come back.”",
   "The Tithe King had fined families for borrowing grain during the flood. Limón found his mother’s name in the ledger. He read every other name before closing the book. By morning the council had forgiven every flood debt.",
   "The Pale Mechanist offered him one hour with his mother in exchange for a year from every child in the refuge. Limón put his paw on the dial. He stood there a long time before he let go.",
   "The Empress’s orchards were heavy with fruit while the hillside villages went hungry. Limón gave the growers carts and paid the villagers to mend the roads. By harvest both sides had work.",
   "At the Tower of Seven Flashes he met Mango. “Veyr adopted me after I went back to the refuge. He sent me to spy on you.” Limón opened his paw. The missing half of the locket. “I’d like to be your friend. If you’ll let me.”",
   "At the Hollow Factory Limón waited beside Sol until the vans came back. One by one he wrote down the empty seats. He gave the list to Mango. “You have to tell them yourself.”",
   "The twelve teachers named Limón Grandmaster. Asked for his first decree, he unfolded a letter from Mara. “We turned away a family last night.” He took off his ceremonial cloak, handed it to a cold child and went to find them.",
   "The Ash Regent offered Limón the throne if he would abandon Mango at the bridge. “Someone once told me to wait,” he said. “I know how long that road can be.” He crossed back for his friend."
 ]
 ]
 const riddles=[
 'Briar Jack has woven a scrap of Mango’s blanket into x rows of y thorns. Count every thorn to free it.',
 'The sexton hid y bells on each of x shelves. Restore the missing multiplication rule.',
 'The demolition rig’s panel has eight plates per row, numbered from zero. Check the predicted position of the latch at row x, column y.',
 'Each mirror shows x villagers and y guards. Combine the populations behind the two mirrors.',
 'Subtract tribute y from harvest x in each village. How far apart are their remaining stores?',
 'Each clock spends x beats asleep and y awake. Count clocks with the exact target cycle length.',
 'Each branch carries x amber and y emerald leaves. Find the last branch with the requested total.',
 'A prism fuses x red and y blue sparks. Find the brightest combined flash.',
 'Each van signals 1 when fuel x meets the hospital trip requirement y. Find the highest signal.',
 'Ink flows through two pipes in series. Each pair yields its smaller capacity. Find the strongest pair.',
 'Guide Limón back across the bridge to Mango. A stone glows with 1 when its markings match, otherwise 0. Find the longest run of the target glow.',
 'Veyr forged the second entry in each birth record. Read only the first. The longest consecutive run of the target opens the archive.'
 ]
 function clue(h,n){
   if(h===5)return limonTasks[n]
   if(h===4)return riddles[n]
   return R.journeys[h].missions[n][0]
 }
 // Register the original English text with the live language switcher.
 if(typeof spanish!=='undefined'){
   const pair=(source,translations)=>{
     if(source.length!==translations.length)throw Error('Incomplete MOTIFF translation')
     source.forEach((line,i)=>spanish.register(line,translations[i]))
   }
   for(const {intro,missions,chapters} of R.journeys)
     for(const line of [...intro,...missions,...chapters])spanish.register(...line)
   spanish.register('Replay chapter','Repetir capítulo')
   for(const [en,es] of labels)spanish.register(en,es)
   for(const {title,scenes} of book){
     spanish.register(...title)
     for(const [,en,es,...lines] of scenes){
       spanish.register(en,es)
       lines.forEach(line=>spanish.register(...line))
       spanish.register(...[0,1].map(k=>lines.map(line=>line[k]).join(' ')))
     }
   }
   const limonEnd=[
    'El rey Mango acercó una segunda silla a la mesa del comedor comunitario. Desde aquel día, él y el gran maestro Limón gobernaron juntos MOTIFF, el reino principal de las Doce Tierras. Firmaron la Paz de las Doce Tierras. Los antiguos peajes de guerra pagarían semillas, formación en oficios y un refugio en cada pueblo. Aquel invierno, por primera vez, a todas las familias les sobró grano.',
    "Años después, una tormenta despertó a todos los niños de la Pequeña Lámpara. El gran maestro Limón dio tres toques en una patita. Le respondieron con cuatro. Se quedó ahí, llorando y riendo. «Señor, yo creía que nuestro idioma se había muerto en ese bus». Por todo el pasillo, los niños se lo enseñaban unos a otros."
   ]
   pair(R.limonEnding,limonEnd)
   spanish.register(tales[5][6],limonEnd.join(' '))
   pair(R.limonOpening,[
    "La familia de Limón tenía un código secreto para cuando había mucha gente. Tres toques en la pata querían decir «Aquí estoy». Cuatro, «Ya sé». En el muelle de Azafrán, a Limón le gustaba cerrar los ojos entre la gente solo para sentir que su mamá lo encontraba.",
    "La noche en que cedió el dique, los guardias de Veyr subieron a los niños al último bus. Su mamá corría al lado, tocando el vidrio. Limón tuvo que pararse en el asiento para alcanzarla. Iba por el tercer toque cuando el bus dobló la esquina.",
    "Una voluntaria le leyó los nombres de quienes habían muerto. Toda su familia. Esa noche mandó un audio al chat familiar. «Ya llegué bien». Durante meses mantuvo el celular cargado por si alguien le contestaba.",
    'En la Casa de la Pequeña Lámpara, una mujer llamada Mara le calentó las patas con su delantal. Solo quedaba una cama en el refugio. Durmió en la orilla, dejando espacio para sus hermanos.',
    "En primavera lo adoptó una familia. Marcaron su estatura en la pared de la cocina y lo agregaron al chat familiar. Una tarde dejó el celular en el primer piso y se quedó dormido. Era la primera vez en un año.",
    "«Espéranos aquí». Lo dejaron con su cobija a la entrada del refugio. Se iluminó la pantalla. Te eliminaron del grupo. Cuando Mara salió a medianoche, Limón doblaba la cobija para que le cupiera en las piernas cuando volvieran a recogerlo.",
    "Mara se sentó en el andén y le leyó el Salmo 27:10 sobre cómo el Señor te recoge cuando tus padres te dejan. «Mi mamá sí intentó alcanzarme. La vi correr». Mara cerró la Biblia. «Cuéntame de ella». Se les pasó la hora del desayuno.",
    "Esa noche Limón encontró Santiago 1:5 en la Biblia de Mara. «Dios, prometiste sabiduría a quien te la pida —oró—. ¿Qué le digo al próximo niño que se siente ahí afuera? Porque ya me sé todo lo que duele».",
    'Dios le respondió con un llamado. Limón se convertiría en el gran maestro más sabio que los doce reinos hubieran conocido. Junto al rey Mango gobernaría MOTIFF para que las familias pudieran vivir en paz, ganarse el sustento y criar a sus pequeños a salvo.',
    'Al amanecer apareció una cesta en los escalones del refugio. Dentro había un gatito asustado que no dejaba acercarse a nadie. Limón se acostó junto a la cesta y dio tres golpecitos en el mimbre. Tras un largo silencio, asomó una patita.'
   ])
   pair(fragments[5],[
    'Cayeron las espinas de Jack. Al otro lado esperaban seis familias bajo la lluvia. El guardia pidió sus documentos. Limón fue primero por seis mantas.',
    'El Sacristán de Hierro tocó la campana de cierre cuando una madre seguía en camino. Limón esperó con su hijo en las escaleras. Cuando llegó, le pidió que le enseñara la ruta más segura por las colinas.',
    'Los barcos del almirante podían llevar el doble de personas de las que cabían en los muelles. Limón casi los envió a todos. Una marinera lo detuvo. Él le dio las gracias ante la flota y le confió el desembarco.',
    'En el Parque de los Espejos, Limón vio a la familia que lo había dejado. Durante años se había preguntado qué hizo mal. Esta vez miró la carita naranja en el espejo. «Eras un niño —dijo—. Ellos tenían que volver por ti».',
    'El Rey del Diezmo había multado a las familias por pedir grano durante la inundación. Limón encontró el nombre de su mamá en el libro. Leyó todos los demás antes de cerrarlo. Al amanecer, el consejo había perdonado cada deuda de la inundación.',
    'El Mecánico Pálido le ofreció una hora con su mamá a cambio de un año de vida de cada niño del refugio. Limón puso la pata en la esfera del reloj. Pasó mucho tiempo antes de retirarla.',
    'Los árboles de la emperatriz se doblaban bajo el peso de la fruta mientras las aldeas pasaban hambre. Limón dio carros a los agricultores y pagó a los aldeanos por reparar los caminos. Al llegar la cosecha, todos tenían trabajo.',
   "En la Torre de los Siete Destellos conoció a Mango. «Veyr me adoptó después de que volví al refugio. Me mandó a espiarte». Limón abrió la pata. La mitad perdida del relicario. «Quisiera ser tu amigo. Si me dejas».",
   "En la Fábrica Hueca, Limón esperó junto a Sol hasta que volvieron las camionetas. Anotó uno por uno los asientos vacíos. Le pasó la lista a Mango. «Tienes que contárselo tú».",
    'Los doce maestros nombraron gran maestro a Limón. Al pedirle su primer decreto, desplegó una carta de Mara. «Anoche tuvimos que rechazar a una familia». Se quitó la capa ceremonial, abrigó a un niño y salió a buscarla.',
    'El Regente de Ceniza le ofreció el trono si abandonaba a Mango en el puente. «Una vez alguien me dijo que esperara —respondió—. Sé lo largo que puede hacerse ese camino». Volvió a cruzar por su amigo.'
   ])
   pair(riddles,[
    'Jack entretejió un retazo de la manta de Mango en x filas de y espinas. Cuenta todas las espinas para liberarlo.',
    'El sacristán escondió y campanas en cada uno de los x estantes. Restaura la multiplicación que falta.',
    'La consola de la demoledora tiene ocho placas por fila, numeradas desde cero. Verifica la posición prevista del cerrojo en la fila x y columna y.',
    'Cada espejo muestra x aldeanos y y guardias. Suma las poblaciones de los dos espejos.',
    'En cada aldea resta el tributo y de la cosecha x. ¿Cuál es la diferencia absoluta entre las reservas restantes?',
    'Cada reloj pasa x pulsos dormido y otros y despierto. Cuenta los relojes cuyo ciclo dura exactamente lo indicado.',
    'Cada rama tiene x hojas de ámbar y otras y de esmeralda. Encuentra la última rama con el total solicitado.',
    'Un prisma combina x chispas rojas con y chispas azules. Encuentra el destello combinado más brillante.',
    'Cada camioneta devuelve 1 si el combustible x alcanza para el viaje al hospital de costo y. Encuentra la señal más alta.',
    'La tinta pasa por dos tuberías en serie. Cada par aporta su menor capacidad. Encuentra el mayor de esos valores.',
    'Guía a Limón de vuelta a Mango por el puente. Una piedra emite 1 si coinciden sus marcas y 0 en caso contrario. Halla la racha más larga del valor solicitado.',
    'Veyr falsificó el segundo dato de cada acta de nacimiento. Lee solo el primero. La racha más larga del valor buscado abre el archivo.'
   ])
   pair(limonTasks,[
    'Cuando la entrada registre cero camas, usa la reserva del refugio. Corrige la regla para que una familia tenga dónde dormir.',
    'Usa el número de camas del primer refugio, salvo si es cero. En ese caso devuelve el número del refugio de respaldo.',
    'Los barcos de rescate y los equipos de desembarco tienen capacidades distintas. Verifica la predicción de llegadas seguras usando la menor capacidad.',
    'Dos refugios tienen cada uno x habitaciones con y camas por habitación. Calcula la capacidad total.',
    'Cada aldea gana dos sacos de semillas por unidad que supera su cuota. Calcula la diferencia absoluta entre los premios.',
    'Cuenta los relojes cuyo tiempo restante sea igual o superior al tiempo de evacuación.',
    'La capacidad de cada camino es la del tramo más estrecho. Encuentra el último camino con la capacidad solicitada.',
    'Cada salón tiene x mesas con y plazas por mesa. Encuentra el mayor número de personas que puede reunir el consejo.',
    'Cada aldea envía 1 si tiene suficiente grano y 0 en caso contrario. Encuentra la señal más alta.',
    'Cada refugio aloja x personas en habitaciones de capacidad y. Incluye las habitaciones parcialmente ocupadas. Encuentra el mayor número de habitaciones necesarias.',
    'Suma los viajeros de ambas orillas cada día. Encuentra la racha más larga con el total solicitado.',
    'Cada pueblo envía 1 si su cosecha cubre sus necesidades y 0 en caso contrario. Encuentra la racha más larga de la señal indicada.'
   ])
   const enemies=['Jack el Espinoso','El Sacristán de Hierro','El Almirante Verdín','Hermana Argenta','El Rey del Diezmo','El Mecánico Pálido','La Emperatriz de las Espinas','El Guardián del Prisma','El General de Cristal','La Serpiente de Tinta','El Regente de Ceniza','Veyr, el que borra la historia']
   const lands=['Bosque de los Susurros','Fundición de Campanas','Bahía de Cobre','Pantano de los Espejos','Escalinata Dorada','Confines del Reloj','Cámara de las Orquídeas','Torre de los Siete Destellos','Ciudadela Hueca','Estuario Negro','Puente del Eclipse','El Trono sin Historia']
   const tiers=['Madera','Hierro','Bronce','Plata','Oro','Platino','Esmeralda','Diamante','Maestro','Gran Maestro','Retador','Soberano']
   bosses.forEach(([enemy,land],i)=>{
     const league=ladder.leagues[i][0]
     pair([enemy,land,'Challenge '+enemy,enemy+' defeated!',league,'Reach '+league],[enemies[i],lands[i],'Desafiar a '+enemies[i],'¡Victoria sobre '+enemies[i]+'!',tiers[i],'Alcanza '+tiers[i]])
   })
   for(const [hero] of tales)spanish.register('Pass the concept check and every code test to break the seal for '+hero+'.','Supera la pregunta conceptual y todas las pruebas de código para romper el sello de '+hero+'.')
   for(let i=0;i<=12;i++)spanish.register(i+' / 12 victories',i+' / 12 victorias')
   pair(gear.map(item=>item[1]),['Espíritu glaciar','Ocaso rosado','Aurora real','Corona de flores del alba','Gorro de estrella','Boina del bosque','Collar corazón de rubí','Collar cascabel marino','Collar placa amatista','Pañoleta del ocaso','Pañoleta pavo real','Pañoleta de medianoche','Arnés lunar','Arnés de tormenta','Varita de plumas','Pelota cascabel','Bambú para morder','Hueso de palo de hierro','Ovillo cometa','Ratón de juguete solar','Pelaje siamés','Pelaje esmoquin','Pelaje atigrado plateado','Pelaje carey','Pelaje de zorro ártico','Pelaje de zorro plateado','Pelaje pardo de Qinling','Plumaje de búho nival','Plumaje de lechuza'])
   pair(Object.values(slots),['Pelaje','Sombrero','Collar','Pañoleta','Arnés','Juguete'])
   for(const slot of Object.values(slots))spanish.register('Remove '+slot,'Quitar '+spanish.translate(slot).toLowerCase())
   for(let n=1;n<=145;n++)spanish.register('Earn '+n+' more coins','Consigue '+n+' monedas más')
 }
 function memory(h,n){return n===11?tales[h][6]:fragments[h][n]}
 let pal
 function react(kind){pal?.act(kind)}
 function onSelect(h){pal?.schedule();if(!s.seen.includes(h))story()}
 function start(){
   if(!pal&&typeof window!=='undefined'&&typeof MutationObserver!=='undefined'){
     pal=createStudyPal({
       look:h=>outfit(h),
       read:previous=>previous?s.beforeHide:s.palMode||'free',
       write:(mode,prior)=>{s.palMode=mode;s.beforeHide=prior;save()},
       hero:()=>ranked.player().hero,
       avatar:h=>ranked.avatar(h)
     })
   }
   const h=player()
   if(location.hash==='#generics')return collections()
   if(location.hash==='#roadmaps')return study()
   if(!s.dismissed&&(!location.hash||location.hash==='#realm')){if(h==null)prologue();else story()}
   else if(location.hash==='#realm')open()
 }
 function nav(tab){
   return `<div class="tools head">${['Kingdom','Market','Paths','Story'].map((v,i)=>btn(v,'open('+i+')',i===tab?'bright':'')).join('')}${coin(s.coins)}${btn('Close ×','close()')}</div>`
 }
 function open(tab=0){
   const h=player()
   preview=undefined
   if(h==null)return prologue()
   if(tab===3)return story()
   if(tab===1)return market()
   if(tab===2)return paths()
   const n=s.chapters[h],b=bosses[n],ready=n<=s.peak
   const done=n===12,lead=done?tales[h][6]:n?memory(h,n-1):h===4?labels.at(-1)[0]:h===5?'At the Little Lamp, Mara put the register in his paws. “When you have counted the beds,” she said, “go out and count the people waiting.”':tales[h][3]
   const task=done?'':ladder.byKey.get(R.challenge(h,n))
   draw(nav(0)+scene(h,done?-1:n,h>=4&&done,h===5)+`<div class="folio">
   <small>${tales[h][0]} · ${tales[h][1]} · ${n} / 12 victories</small><h1>${done?(h===5?'The Peace of the Twelve Lands':h===4?'The sixth note':'A kingdom restored'):place(h,n)}</h1><p>${lead}</p>${h===4?`<small>0417 · <span>Recovered threads</span> · ${n}/12</small>${n&&!done?btn('Replay chapter','replay('+n+')'):''}`:''}
   ${done?'':`<div class="call"><small>${ladder.leagues[n][0]} · ${ladder.levels[task.tier]} · ${coin(40+5*n)} bounty</small>
   <h2>${b[0]}</h2><span>${clue(h,n)}</span> <p>${esc(task.title)} · ${modules[task.m]}</p>${ready?btn('Challenge '+b[0],'fight()','bright'):btn('Reach '+ladder.leagues[n][0]+' · View leagues','league()','bright')}</div>`}
   ${done&&h===4?btn('Watch the homecoming','replay(12)','bright'):''}
   <div class="tools">${btn('Switch hero','switchHero()')}${btn('Ranked play','league()')}${btn(s.track===-1?'Explore paths':G.paths[s.track][1],'open(2)')}</div>
   <details><summary>Atlas of the twelve lands</summary>${bosses.map(([enemy,land],i)=>`<div class="land"><b>${i<n?'✓':i===n?'◆':'◇'} <span>${place(h,i)}</span></b> · ${enemy} · ${ladder.leagues[i][0]}${i<n?'<p>'+memory(h,i)+'</p>'+btn('Replay chapter','replay('+(i+1)+')'):''}</div>`).join('')}</details></div>`)
 }
 function league(){box.close();ranked.show()}
 function switchHero(){box.close();ranked.show(true)}
 function fight(){
   const h=player()
   if(!R.begin(s,h))return
   save();box.close()
   const e=ladder.byKey.get(s.active.key)
   course.open(e.m,e.i)
 }
 // Short thematic excerpts for Ember and Nova, paired with each hero’s journey.
 const passages=[
   ['Isaiah 58:7','Isaías 58:7','Is it not to share your bread with the hungry and bring the homeless poor into your house?','¿No es que compartas tu pan con el hambriento y recibas en tu casa a los pobres sin hogar?'],
   ['Psalm 46:1','Salmo 46:1','God is our refuge and strength, an ever-present help in trouble.','Dios es nuestro refugio y nuestra fuerza, nuestra ayuda siempre presente en la angustia.'],
   ['Psalm 147:4','Salmo 147:4','He counts the stars and calls them all by name.','Él cuenta las estrellas y a todas llama por su nombre.'],
   ['Zechariah 8:16','Zacarías 8:16','Speak the truth to one another. Render true judgments that lead to peace at your gates.','Hablen con verdad unos a otros. En las puertas de su ciudad, dicten sentencias justas que conduzcan a la paz.'],
   ['Isaiah 41:10','Isaías 41:10',
    'Do not fear, for I am with you. Do not lose heart, for I am your God. I will strengthen you, I will always help you, and I will always uphold you with my righteous right hand.',
    'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia'],
   ['Isaiah 11:2','Isaías 11:2',
    'The Spirit of the Lord will rest upon him, the spirit of wisdom and understanding, the spirit of counsel and might, the spirit of knowledge and reverence for the Lord.',
    'Y reposará sobre él el Espíritu de Jehová; espíritu de sabiduría y de inteligencia, espíritu de consejo y de poder, espíritu de conocimiento y de temor de Jehová']
 ]
 if(typeof spanish!=='undefined'){
   spanish.register('Before the challenge','Antes del desafío')
   for(const [ref,refEs,en,es] of passages){
     spanish.register(ref,refEs)
     spanish.register(en,es)
   }
 }
 function invocation(){
   const h=ranked.player().hero
   if(!Number.isInteger(h)||!passages[h])return ''
   const [ref,,verse]=passages[h]
   return `<details class="motiffPrayer" open><summary>Before the challenge</summary><div><figure>${ranked.avatar(h)}<figcaption><strong>${tales[h][0]}</strong> · <cite>${ref}</cite></figcaption><blockquote>${verse}</blockquote></figure></div></details>`
 }
 function banner(key){
   const a=s.active
   return invocation()+(a&&a.key===key&&a.h===player()?`<div class="siege" id="bossBrief">${foe(a.n)}<div><b>${bosses[a.n][0]} · ${place(a.h,a.n)}</b><br><span>${clue(a.h,a.n)}</span> Pass the concept check and every code test to break the seal for ${tales[a.h][0]}. ${btn('Kingdom','open()')}</div></div>`:'')
 }
 function reward(key){
   const h=player(),e=ladder.byKey.get(key)
   if(!e&&!/^core\d+$/.test(key))return ''
   const {chapter:n,gain}=R.win(s,h,key,e?.tier||0)
   if(n>=0&&typeof document!=='undefined')document.getElementById('bossBrief')?.remove()
   if(!gain)return ''
   save()
   return `<div class="siege">${h==null?'':ranked.avatar(h)}<div>${coin('+'+gain)} ${n<0?'First clear':`<b>${bosses[n][0]} defeated!</b><p>${h===4?(n===11?'The archive is open.':place(h,n)):n===11&&h===5?R.limonEnding[0]:memory(h,n)}</p>`} ${btn(n<0?'Market':n===11&&h===4?'Watch the homecoming':'Continue the story',n<0?'open(1)':'replay('+(n+1)+')')}</div></div>`
 }
 const L=collectionLab
 const safeCode=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 let labId,frame,choice,labDraft={}
 const labState=()=>s.collectionProgress||{}
 const labNext=()=>[false,undefined].map(v=>L.tasks.findIndex((_,i)=>labState()[i]===v)).find(i=>i>=0)??0
 const labTitle='Generics & Collections'
 function collections(id){
   const state=labState(),count=L.tasks.filter((_,i)=>state[i]===true).length
   const top=`<div class="tools head">${btn('Lesson index','collections()')}${btn('Back to study routes','study()')}${btn('Close ×','close()')}</div><div class="folio gc"><small>Kotlin practice</small> · <span id="gcCount">${count}/50</span><progress value="${count}" max="50"></progress>`
   if(!Number.isInteger(id)||!L.tasks[id]){
     labId=null
     draw(top+`<h1>Generics &amp; Collections</h1><p>Pass all 50 exercises for approval. Failed submissions return first.</p>
       ${count===50?'<h3>Module approved</h3>':''}
       ${btn(count===50?'Practice again':count?'Continue practice':'Start practice','collections('+labNext()+')','bright')}
       ${L.lessons.map((l,k)=>`<article><small>${k<3?'Beginner':k<7?'Intermediate':'Advanced'}</small> · ${l.tasks.filter((_,j)=>state[5*k+j]===true).length}/5
       <h2>${k+1}. <span>${l.title[0]}</span></h2><p>${l.explain[0]}</p>
       <div class="tools">${l.tasks.map((q,j)=>{const i=k*5+j;return btn((state[i]===true?'✓ ':state[i]===false?'↻ ':'')+(i+1),'collections('+i+')',i===labNext()?'bright':'')}).join('')}</div></article>`).join('')}</div>`)
     return
   }
   labId=id;choice=null;frame=0
   const q=L.tasks[id],l=L.lessons[q.lesson],type=!!q.choices
   const doc=type&&q.lesson!==3?'generics':q.lesson===6?'collection-grouping':q.lesson===4?'collection-transformations':'collections-overview'
   const options=type?q.choices.map((_,j)=>(j+[1,0,2,1,2,0,1][id%7])%3):[]
   const editor=type?`<p>Choose a replacement for the square. This checks the requested contract, not arbitrary Kotlin code.</p>
     <pre><code id="gcType">${safeCode(q.code)}</code></pre><div class="tools">${options.map(k=>`<button aria-pressed="false" onclick="saga.chooseType(${k},this)"><code>${safeCode(q.choices[k])}</code></button>`).join('')}</div>`:
     `<p>Use the operation buttons or edit the expression. This simulator supports only the operations shown.</p>
     <pre><code>val xs = listOf(${L.samples[0].join(', ')})</code></pre>
     <label for="gcSrc">Your expression</label><textarea spellcheck="false" rows="2" maxlength="400" id="gcSrc" oninput="saga.labEdit()">${safeCode(labDraft[id]??'xs')}</textarea>
     <div class="gcOps">${L.names.map((n,k)=>btn('<code>'+safeCode(n)+'</code>','labEdit('+k+')')).join('')}</div>
     <div class="tools">${btn('Clear expression','labEdit(-1)')}${btn('Run sample','labStep(99)')}</div>
     <small>Step through the pipeline</small><div id="gcTrace"></div><div class="tools">${btn('Previous step','labStep(-1)')}${btn('Next step','labStep(1)')}</div>
     <p><span>Expected</span> · <code>${L.format(L.run('xs'+q.solution,L.samples[0]).value)}</code></p>`
   draw(top+`<h1>${l.title[0]}</h1><small>${type?'Type challenge':'Pipeline challenge'}</small> · ${id+1}/50 · ${q.lesson<3?5:q.lesson<7?10:15} min
     <p>${l.explain[0]}</p><details><summary>Example</summary><pre><code>${safeCode(l.example)}</code></pre></details>
     ${invocation()}<h2>${q.prompt[0]}</h2>${editor}
     ${btn(type?'Check answer':'Check all cases','labGrade()','bright')}
     <div id="gcResult" aria-live="polite"></div>
     <details><summary>Hint</summary>${type?'<p>'+q.reason[0]+'</p>':'<p><span>First operation</span> · <code>'+safeCode(L.run('xs'+q.solution,[]).steps[1][0])+'</code></p>'}</details>
     <p><small>Reflection</small><br><span>${type?'Which assignment would become unsafe if you changed the type?':'Which input would break a different solution?'}</span></p>
     <p>Kotlin in Action · 2017 · <span>Chapter</span> ${l.chapter}</p>${typeof pdfLink==='function'?pdfLink('K'):''}
     <a href="https://kotlinlang.org/docs/${doc}.html" target="_blank" rel="noopener noreferrer">Official reference</a>
     <div class="tools">${id?btn('Back','collections('+(id-1)+')'):''}${id<49?btn('Next exercise','collections('+(id+1)+')'):btn('Return to lessons','collections()')}</div></div>`)
   if(!type)labEdit()
 }
 function chooseType(k,button){
   const q=L.tasks[labId]
   choice=q.choices[k]
   for(const b of button.parentElement.children)b.setAttribute('aria-pressed',String(button===b))
   box.querySelector('#gcType').textContent=q.code.replace('□',choice)
   box.querySelector('#gcResult').innerHTML=''
 }
 function labEdit(k){
   const el=box.querySelector('#gcSrc')
   if(k===-1)el.value='xs'
   else if(L.names[k]&&el.value.length+L.names[k].length<=400)el.value+=L.names[k]
   labDraft[labId]=el.value
   box.querySelector('#gcResult').innerHTML=''
   labStep(99)
 }
 function labStep(delta){
   const trace=box.querySelector('#gcTrace'),run=L.run(box.querySelector('#gcSrc').value,L.samples[0])
   if(!run){trace.innerHTML='<p>Start with xs and use up to eight supported operations. A scalar, set or map ends the pipeline.</p>';return}
   frame=Math.max(0,Math.min(run.steps.length-1,frame+delta))
   trace.innerHTML=run.steps.map(([op,value],i)=>`<div class="${i===frame?'gcActive':''}"><code>${safeCode(op)}</code><code>${i<=frame?safeCode(value):'…'}</code></div>`).join('')
 }
 function labGrade(){
   const q=L.tasks[labId],result=box.querySelector('#gcResult')
   if(q.choices&&choice===null){result.innerHTML='<p>Choose a type or expression first.</p>';return}
   const {pass,cases}=L.check(labId,q.choices?choice:box.querySelector('#gcSrc').value)
   react(pass?'win':'retry')
   s.collectionProgress={...labState(),[labId]:pass}
   save()
   const total=Object.values(labState()).filter(Boolean).length
   box.querySelector('.gc progress').value=total
   box.querySelector('#gcCount').textContent=total+'/50'
   result.innerHTML=`<h3>${pass?'Correct':cases?'Compare the first mismatch and try again.':'Try another choice'}</h3>
     ${cases?`<div class="gcCases"><table><thead><tr><th>Input</th><th>Expected</th><th>Actual</th></tr></thead><tbody>${cases.map(c=>`<tr><td><code>${c.input}</code></td><td><code>${c.expected}</code></td><td>${c.pass?'✓':'✕'} <code>${c.actual}</code></td></tr>`).join('')}</tbody></table></div>`:'<p>'+q.reason[0]+'</p>'}
     ${total===50?'<h3>Module approved</h3>':pass?btn('Continue practice','collections('+labNext()+')','bright'):''}`
 }

 function shortcuts(){
   const h=player()
   return `<div class="realmLinks">${btn("Study routes","study()","bright")}${btn(labTitle,"collections()")}${btn(h==null?'Choose a hero':'Kingdom · '+s.chapters[h]+'/12','open()')}${btn('Market · ◈ '+s.coins,'open(1)')}${btn(s.track<0?'Career paths':G.paths[s.track][1],'open(2)')}</div>`
 }
 function market(){
   const h=player(),look=s.looks[h]||{},item=gear[preview],owned=s.owned.includes(preview),on=look[slot]===preview
   const fitted=()=>{
     const room=box.querySelector?.('.fitting')
     if(room&&typeof WebGLRenderingContext!=='undefined')import('./pal3d.js').then(m=>m.fitting(room,petNames[h],outfit(h,preview),matchMedia('(prefers-reduced-motion: reduce)').matches)).catch(()=>{})
   }
   draw(nav(1)+`<div class="folio"><small>THE NIGHT BAZAAR · ${tales[h][0]}</small><h1>Outfit your companion</h1>
   <div class="shop"><div class="fitting">${ranked.avatar(h,preview)}<h2>${item?item[1]:'Current outfit'}</h2>
   ${item?owned?btn(on?'Unequip':'Equip','trade()','bright'):s.coins>=item[2]?btn('Buy & equip · ◈ '+item[2],'trade()','bright'):'Earn '+(item[2]-s.coins)+' more coins':''}
   ${look[slot]!=null&&(!item||!on)?btn('Remove '+slots[slot],'remove()'):''}</div>
   <div><div class="tools">${[...new Set(gear.map(i=>i[0]))].map(k=>btn(slots[k],"category('"+k+"')",slot===k?'bright':'')).join('')}</div>
   ${gear.map(([k,title,price,c],i)=>slot===k&&R.fit(h,i)?btn(`<i style="background:${c}"></i><b>${title}</b> ${look[k]===i?'Equipped':s.owned.includes(i)?'Owned':coin(price)}`,'tryOn('+i+')','item '+(i===preview?'chosen':'')):'').join('')}</div></div>
   <p>Preview any item before buying. Compatible heroes share purchases and keep separate outfits. Toys and natural coats depend on the animal. All gear is cosmetic.</p>
   <small>Earn ◈ 10 / 15 / 25 on the first clear of each Easy / Medium / Hard challenge, plus boss bounties. No real money.</small></div>`)
   fitted()
 }
 // What each hero wears, with the item being tried on.
 function outfit(h,trial){
   const look={...s.looks[h]}
   if(R.fit(h,trial))look[gear[trial][0]]=trial
   return Object.fromEntries(Object.entries(look).filter(([,id])=>gear[id]).map(([k,id])=>[k,{id,color:gear[id][3]}]))
 }
 function category(k){slot=k;preview=undefined;market()}
 function tryOn(i){if(R.fit(player(),i)){preview=i;market()}}
 function trade(){if(R.buy(s,player(),preview))save();preview=undefined;market()}
 function remove(){const h=player();if(s.looks[h])delete s.looks[h][slot];preview=undefined;save();market()}
 const P=studyPlan
 const defaultPlan=()=>s.studyRoute??(s.track>=0?s.track:1)
 const studyDone=()=>Array.isArray(s.studyDone)?s.studyDone:[]
 const external=(url,label,lang='en')=>`<a href="${url}" hreflang="${lang}" target="_blank" rel="noopener noreferrer"><span>${label}</span> ↗</a>`
 function study(t=defaultPlan(),focus){
   if(!Number.isInteger(t)||!P.roles[t])return
   const done=studyDone(),{list,required,count,next}=P.summary(t,done)
   const current=list.find(x=>x.id===focus)||next||required.at(-1)
   const row=x=>{
     const i=list.indexOf(x),checked=done.includes(x.id),module=x.lab.includes('.')
     const linkLabel={terminal:'Terminal simulator',architecture:'Design lab',messages:'Message simulator',flow:'Workflow simulator'}
     const [m,j]=x.lab.split('.').map(Number)
     const online=x.id==='core-3'?external('https://roadmap.sh/git-github','roadmap.sh/git-github'):x.lab==='ide'?external(x.area==='frontend'?'https://playcode.io/javascript':'https://colab.research.google.com/','Practice online'):m===8?external('https://spring.io/guides/gs/rest-service','Spring guide'):m>=10?external('https://play.rust-lang.org/','Practice online'):''
     return `<details class="studyStep" id="step-${x.id}" ${current===x?'open':''}>
       <summary><b>${checked?'✓':String(i+1).padStart(2,'0')}</b><span>${x.title[0]}</span><small>${x.minutes} min</small></summary>
       <div><p>${x.task[0]}</p>
       ${x.book?`<p><small>Book chapter</small> · <em>${x.book[0]}</em> · ${x.book[1]}</p>`:''}
       ${x.refs.map(id=>{const [en,es,topic]=P.resources[id];return `<div class="studyRef"><strong><span>${topic}</span> · ${en.split("/")[2]}</strong>${external(en,'English')}${external(es,'Spanish','es')}</div>`}).join('')}
       <div class="tools">${x.lab==='ide'||x.id==='core-3'?'':btn(module?'Open related exercise':linkLabel[x.lab],`studyPractice(${t},${i})`)}${['core-2','backend-0','backend-1','backend-7'].includes(x.id)?btn(labTitle,'collections()'):''}${online}${module&&course.hasPass(m+'-'+j)?'<small>Exercise passed</small>':''}</div>
       ${btn(checked?'Undo completion':'Mark task complete',`studyCheck(${t},${i})`,checked?'':'bright')}</div></details>`
   }
   const sections=list.map((x,i)=>{
     const prev=list[i-1],heading=x.area==='core'?'Shared foundations':G.paths[P.roles.indexOf(x.area)][1]
     return (prev?.area!==x.area||prev?.optional!==x.optional?`<h2>${x.optional?'Optional extensions':heading}</h2>`:'')+row(x)
   }).join('')
   const maps=['kotlin','git-github',P.links[t],...(t===1?['sql','spring-boot','java','system-design','rust']:t===6?P.links.slice(0,6):t===5?['docker']:[])]
   draw(`<div class="folio study"><div class="tools">${btn('Close study plan','close()')}${player()!=null?btn('Back to career paths','open(2)'):''}</div>
     <small>Study routes</small><h1>${G.paths[t][1]}</h1>
     <div class="tools">${G.paths.map((p,k)=>btn(p[1],`study(${k})`,t===k?'bright':'')).join('')}</div>
     <div class="call"><small>Required steps</small> · ${count}/${required.length}<progress max="${required.length}" value="${count}"></progress>
     ${next?`<small>Next project task</small><h3>${next.title[0]}</h3>${btn('View next step',`study(${t},'${next.id}')`,'bright')}`:'<h3>Study plan complete</h3>'}</div>
     ${t===6?'<p>All six specialties share one foundation. Completed tasks count across plans.</p>':''}
     <p>Try first, read in either language, then repeat without notes. Mark a task when you can demonstrate the result.</p>
     <p>Use the linked exercise or simulator for practice. Build full projects in your own environment.</p>
     <details class="mapSources"><summary>Roadmap sources</summary>${maps.map(slug=>external('https://roadmap.sh/'+slug,'roadmap.sh/'+slug)).join(' ')}</details>
     ${sections}<p>Available from day one. Self-checks do not award coins or unlock ranks. Diamond IV unlocks the graded trials.</p></div>`)
   if(s.studyRoute!==t){s.studyRoute=t;save()}
   if(focus){
     const el=box.querySelector('#step-'+current.id)
     el?.querySelector('summary').focus({preventScroll:true})
     el?.scrollIntoView({block:'start'})
   }
 }
 function studyCheck(t,i){
   if(!P.roles[t])return
   const {list}=P.summary(t),x=list[i]
   if(!x)return
   const d=new Set(studyDone()),undo=d.has(x.id)
   if(undo)d.delete(x.id);else d.add(x.id)
   s.studyDone=[...d];save()
   study(t,undo||x.optional?x.id:P.summary(t,s.studyDone).next?.id)
 }
 function studyPractice(t,i){
   if(!P.roles[t])return
   const x=P.summary(t).list[i]
   if(!x||x.lab==='ide')return
   box.close()
   if(x.lab.includes('.'))return course.open(...x.lab.split('.').map(Number))
   if(x.lab==='terminal')return go(6)
   go(5)
   if(x.lab==='messages')campaign.messages()
   if(x.lab==='flow')campaign.flow()
 }

 function paths(){
   const ready=s.peak>=7,next=G.next(s)
   draw(nav(2)+`<div class="folio"><small>THE SEVEN ORDERS · ${s.skills.length}/18</small><h1>Choose your calling</h1>
   <p>${ready?'Choose a parallel curriculum. Change orders anytime and keep your victories.':'Reach Diamond IV to open the orders. Preview their trials below.'} League challenges continue independently.</p>
   ${btn('Study routes','study()','bright')}
   ${btn('Leagues only','join(-1)',s.track===-1?'bright':'')}
   ${s.track>=0?`<div class="call"><small>${G.paths[s.track][0]}</small><h2>${next==null?'Order mastered':G.labs[next][0]}</h2>${next!=null?btn('Begin trial · ◈ 30','trial()','bright'):''}</div>`:''}
   <div class="orders">${G.paths.map(([name,role,desc],t)=>{
    const list=G.order(t),count=list.filter(i=>s.skills.includes(i)).length
    return `<article><small>${role} · ${count}/${list.length}</small><h3>${name}</h3><p>${desc}</p><progress max="${list.length}" value="${count}"></progress>
    ${btn('Explore study route','study('+t+')')}<details><summary>Trials</summary>${list.map(i=>'<p>'+(s.skills.includes(i)?'✓ ':'◇ ')+G.labs[i][0]+'</p>').join('')}</details>${ready?btn(s.track===t?'Active':'Join order','join('+t+')',s.track===t?'bright':''):''}</article>`
   }).join('')}</div></div>`)
 }
 function join(t){if(R.choose(s,t)){if(t>=0)s.studyRoute=t;save();paths()}}
 function trial(){
   const i=G.next(s)
   if(i==null)return
   const [title,task,why,a,b]=G.labs[i],cases=G.fixtures(i),right=[1,0,0,1,0,1,1,1,0,0,1,0,1,0,0,1,1,0][i]
   liveIDE.stop();campaign.clean();stopTrace();box.close();page=11
   main.innerHTML=`<section class="card pad"><button class="outline" onclick="saga.returnPath()">← Career paths</button><p>${G.paths[Math.floor(i/3)][1]} · Kotlin simulation</p>
   ${invocation()}<h1>${title}</h1><p>${why}</p><h3>Choose the sound engineering decision</h3>
   ${(right?[b,a]:[a,b]).map((v,k)=>`<label style="display:block;padding:8px"><input type="radio" name="judgment" value="${k}"> ${v}</label>`).join('')}
   <h3>Implement the rule</h3><p>${task} Inputs are nonnegative integers and y is positive. Replace -1 with your result.</p></section>
   <div id="trialIDE"></div><button class="primary" id="resolve">Submit trial</button><div role="status" id="verdict"></div>`
   scrollTo(0,0)
   liveIDE.show($('#trialIDE'),['guild-'+i,'fun main() {\n    val x = readln().toInt()\n    val y = readln().toInt()\n    println(-1)\n}',cases.slice(0,3)])
   $('#resolve').onclick=()=>{
     const picked=$('input[name="judgment"]:checked'),failed=liveIDE.check($('#ideCode').value,cases).find(c=>!c.pass)
     react(picked&&Number(picked.value)===right&&!failed?'win':'retry')
     if(!picked||Number(picked.value)!==right)$('#verdict').textContent='Revisit your decision. '+why
     else if(failed)$('#verdict').textContent='Try again. Input '+failed.input.replace('\n',', ')+' should produce '+failed.expected+'. Your result was '+failed.actual
     else if(G.complete(s,i)){
       save();$('#resolve').disabled=true
       $('#verdict').innerHTML=`<div class="siege">${coin('+30')} ${cases.length} tests passed. ${btn('Continue','returnPath()')}</div>`
     }
     $('#verdict').scrollIntoView({block:'nearest'})
   }
 }
 function returnPath(){go(0);open(2)}
 return {refreshCompanion:()=>pal?.schedule(),react,collections,chooseType,labGrade,labStep,labEdit,study,studyCheck,studyPractice,mangoScene,score,listen,stopSong,open,replay,close,language,player,portrait,shortcuts,story,pick,finish,skip,onSelect,start,fight,league,switchHero,invocation,banner,reward,category,tryOn,remove,trade,join,trial,returnPath}
})()
