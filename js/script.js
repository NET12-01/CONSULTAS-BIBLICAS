// ============================================
// BASE DE DATOS BÍBLICA EXPANDIDA
// ============================================
const bibliaDB = {
    versiculos: {
        // GÉNESIS
        "genesis 1:1": { referencia: "Génesis 1:1", texto: "En el principio creó Dios los cielos y la tierra." },
        "genesis 1:26": { referencia: "Génesis 1:26", texto: "Entonces dijo Dios: Hagamos al hombre a nuestra imagen, conforme a nuestra semejanza." },
        "genesis 1:27": { referencia: "Génesis 1:27", texto: "Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó." },
        "genesis 2:7": { referencia: "Génesis 2:7", texto: "Entonces Jehová Dios formó al hombre del polvo de la tierra, y sopló en su nariz aliento de vida, y fue el hombre un ser viviente." },
        "genesis 2:18": { referencia: "Génesis 2:18", texto: "Y dijo Jehová Dios: No es bueno que el hombre esté solo; le haré ayuda idónea para él." },
        "genesis 3:15": { referencia: "Génesis 3:15", texto: "Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar." },
        "genesis 15:6": { referencia: "Génesis 15:6", texto: "Y creyó a Jehová, y le fue contado por justicia." },
        "genesis 50:20": { referencia: "Génesis 50:20", texto: "Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo." },
        
        // ÉXODO
        "exodo 3:14": { referencia: "Éxodo 3:14", texto: "Y respondió Dios a Moisés: YO SOY EL QUE SOY. Y dijo: Así dirás a los hijos de Israel: YO SOY me envió a vosotros." },
        "exodo 14:14": { referencia: "Éxodo 14:14", texto: "Jehová peleará por vosotros, y vosotros estaréis tranquilos." },
        "exodo 20:12": { referencia: "Éxodo 20:12", texto: "Honra a tu padre y a tu madre, para que tus días se alarguen en la tierra que Jehová tu Dios te da." },
        
        // DEUTERONOMIO
        "deuteronomio 6:4-5": { referencia: "Deuteronomio 6:4-5", texto: "Oye, Israel: Jehová nuestro Dios, Jehová uno es. Y amarás a Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todas tus fuerzas." },
        "deuteronomio 31:6": { referencia: "Deuteronomio 31:6", texto: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos, porque Jehová tu Dios es el que va contigo; no te dejará, ni te desamparará." },
        
        // JOSUÉ
        "josue 1:9": { referencia: "Josué 1:9", texto: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas." },
        "josue 24:15": { referencia: "Josué 24:15", texto: "Pero yo y mi casa serviremos a Jehová." },
        
        // SALMOS
        "salmos 1:1-2": { referencia: "Salmos 1:1-2", texto: "Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores. Sino que en la ley de Jehová está su delicia." },
        "salmos 19:1": { referencia: "Salmos 19:1", texto: "Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos." },
        "salmos 23:1-3": { referencia: "Salmos 23:1-3", texto: "Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará. Confortará mi alma." },
        "salmos 23:4": { referencia: "Salmos 23:4", texto: "Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo; tu vara y tu cayado me infundirán aliento." },
        "salmos 27:1": { referencia: "Salmos 27:1", texto: "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?" },
        "salmos 32:8": { referencia: "Salmos 32:8", texto: "Te haré entender, y te enseñaré el camino en que debes andar; sobre ti fijaré mis ojos." },
        "salmos 34:8": { referencia: "Salmos 34:8", texto: "Gustad, y ved que es bueno Jehová; dichoso el hombre que confía en él." },
        "salmos 34:18": { referencia: "Salmos 34:18", texto: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu." },
        "salmos 37:4": { referencia: "Salmos 37:4", texto: "Deléitate así mismo en Jehová, y él te concederá las peticiones de tu corazón." },
        "salmos 37:5": { referencia: "Salmos 37:5", texto: "Encomienda a Jehová tu camino, y confía en él; y él hará." },
        "salmos 46:1": { referencia: "Salmos 46:1", texto: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones." },
        "salmos 46:10": { referencia: "Salmos 46:10", texto: "Estad quietos, y conoced que yo soy Dios." },
        "salmos 51:10": { referencia: "Salmos 51:10", texto: "Crea en mí, oh Dios, un corazón limpio, y renueva un espíritu recto dentro de mí." },
        "salmos 55:22": { referencia: "Salmos 55:22", texto: "Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo." },
        "salmos 56:3": { referencia: "Salmos 56:3", texto: "En el día que temo, yo en ti confío." },
        "salmos 91:1-2": { referencia: "Salmos 91:1-2", texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré." },
        "salmos 103:12": { referencia: "Salmos 103:12", texto: "Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones." },
        "salmos 119:9": { referencia: "Salmos 119:9", texto: "¿Con qué limpiará el joven su camino? Con guardar tu palabra." },
        "salmos 119:11": { referencia: "Salmos 119:11", texto: "En mi corazón he guardado tus dichos, para no pecar contra ti." },
        "salmos 119:105": { referencia: "Salmos 119:105", texto: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino." },
        "salmos 121:1-2": { referencia: "Salmos 121:1-2", texto: "Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene de Jehová, que hizo los cielos y la tierra." },
        "salmos 127:1": { referencia: "Salmos 127:1", texto: "Si Jehová no edificare la casa, en vano se fatigan los que la edifican." },
        "salmos 127:3": { referencia: "Salmos 127:3", texto: "He aquí, herencia de Jehová son los hijos; cosa de estima el fruto del vientre." },
        "salmos 133:1": { referencia: "Salmos 133:1", texto: "¡Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía!" },
        "salmos 139:14": { referencia: "Salmos 139:14", texto: "Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien." },
        
        // PROVERBIOS
        "proverbios 1:7": { referencia: "Proverbios 1:7", texto: "El principio de la sabiduría es el temor de Jehová." },
        "proverbios 3:5-6": { referencia: "Proverbios 3:5-6", texto: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas." },
        "proverbios 4:23": { referencia: "Proverbios 4:23", texto: "Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida." },
        "proverbios 15:1": { referencia: "Proverbios 15:1", texto: "La blanda respuesta quita la ira; mas la palabra áspera hace subir el furor." },
        "proverbios 16:3": { referencia: "Proverbios 16:3", texto: "Encomienda a Jehová tus obras, y tus pensamientos serán afirmados." },
        "proverbios 17:17": { referencia: "Proverbios 17:17", texto: "En todo tiempo ama el amigo, y es como un hermano en tiempo de angustia." },
        "proverbios 18:10": { referencia: "Proverbios 18:10", texto: "Torre fuerte es el nombre de Jehová; a él correrá el justo, y será levantado." },
        "proverbios 22:6": { referencia: "Proverbios 22:6", texto: "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él." },
        "proverbios 27:17": { referencia: "Proverbios 27:17", texto: "Hierro con hierro se aguza; y uno de ellos aguza el rostro de otro." },
        "proverbios 31:30": { referencia: "Proverbios 31:30", texto: "Engañosa es la gracia, y vana la hermosura; la mujer que teme a Jehová, ésa será alabada." },
        
        // ECLESIASTÉS
        "eclesiastes 3:1": { referencia: "Eclesiastés 3:1", texto: "Todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora." },
        "eclesiastes 12:13": { referencia: "Eclesiastés 12:13", texto: "El fin de todo el discurso oído es este: Teme a Dios, y guarda sus mandamientos; porque esto es el todo del hombre." },
        
        // ISAÍAS
        "isaias 1:18": { referencia: "Isaías 1:18", texto: "Venid luego, dice Jehová, y estemos a cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos." },
        "isaias 6:8": { referencia: "Isaías 6:8", texto: "Después oí la voz del Señor, que decía: ¿A quién enviaré, y quién irá por nosotros? Entonces respondí yo: Heme aquí, envíame a mí." },
        "isaias 9:6": { referencia: "Isaías 9:6", texto: "Porque un niño nos es nacido, hijo nos es dado, y el principado sobre su hombro; y se llamará su nombre Admirable, Consejero, Dios Fuerte, Padre Eterno, Príncipe de Paz." },
        "isaias 26:3": { referencia: "Isaías 26:3", texto: "Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado." },
        "isaias 40:31": { referencia: "Isaías 40:31", texto: "pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán." },
        "isaias 41:10": { referencia: "Isaías 41:10", texto: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia." },
        "isaias 43:2": { referencia: "Isaías 43:2", texto: "Cuando pases por las aguas, yo estaré contigo; y si por los ríos, no te anegarán." },
        "isaias 53:5": { referencia: "Isaías 53:5", texto: "Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados." },
        "isaias 53:6": { referencia: "Isaías 53:6", texto: "Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino; mas Jehová cargó en él el pecado de todos nosotros." },
        "isaias 55:8-9": { referencia: "Isaías 55:8-9", texto: "Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dice Jehová. Como son más altos los cielos que la tierra, así son mis caminos más altos que vuestros caminos." },
        "isaias 55:11": { referencia: "Isaías 55:11", texto: "Así será mi palabra que sale de mi boca; no volverá a mí vacía." },
        "isaias 61:1": { referencia: "Isaías 61:1", texto: "El Espíritu de Jehová el Señor está sobre mí, porque me ha ungido Jehová para anunciar buenas nuevas a los pobres." },
        
        // JEREMÍAS
        "jeremias 1:5": { referencia: "Jeremías 1:5", texto: "Antes que te formase en el vientre te conocí, y antes que nacieses te santifiqué, te di por profeta a las naciones." },
        "jeremias 29:11": { referencia: "Jeremías 29:11", texto: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis." },
        "jeremias 29:13": { referencia: "Jeremías 29:13", texto: "Y me buscaréis y me hallaréis, porque me buscaréis de todo vuestro corazón." },
        "jeremias 31:3": { referencia: "Jeremías 31:3", texto: "Jehová se manifestó a mí hace ya mucho tiempo, diciendo: Con amor eterno te he amado; por tanto, te prolongué mi misericordia." },
        "jeremias 33:3": { referencia: "Jeremías 33:3", texto: "Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces." },
        
        // EZEQUIEL
        "ezequiel 36:26": { referencia: "Ezequiel 36:26", texto: "Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros; y quitaré de vuestra carne el corazón de piedra, y os daré un corazón de carne." },
        
        // MIQUEAS
        "miqueas 6:8": { referencia: "Miqueas 6:8", texto: "Oh hombre, él te ha declarado lo que es bueno, y qué pide Jehová de ti: solamente hacer justicia, y amar misericordia, y humillarte ante tu Dios." },
        
        // MATEO
        "mateo 5:3": { referencia: "Mateo 5:3", texto: "Bienaventurados los pobres en espíritu, porque de ellos es el reino de los cielos." },
        "mateo 5:4": { referencia: "Mateo 5:4", texto: "Bienaventurados los que lloran, porque ellos recibirán consolación." },
        "mateo 5:6": { referencia: "Mateo 5:6", texto: "Bienaventurados los que tienen hambre y sed de justicia, porque ellos serán saciados." },
        "mateo 5:14-16": { referencia: "Mateo 5:14-16", texto: "Vosotros sois la luz del mundo. Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras." },
        "mateo 5:44": { referencia: "Mateo 5:44", texto: "Pero yo os digo: Amad a vuestros enemigos, bendecid a los que os maldicen, haced bien a los que os aborrecen." },
        "mateo 6:6": { referencia: "Mateo 6:6", texto: "Mas tú, cuando ores, entra en tu aposento, y cerrada la puerta, ora a tu Padre que está en secreto." },
        "mateo 6:9-13": { referencia: "Mateo 6:9-13", texto: "Vosotros, pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre. Venga tu reino. Hágase tu voluntad, como en el cielo, así también en la tierra. El pan nuestro de cada día, dánoslo hoy. Y perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores. Y no nos metas en tentación, mas líbranos del mal; porque tuyo es el reino, y el poder, y la gloria, por todos los siglos. Amén." },
        "mateo 6:19-21": { referencia: "Mateo 6:19-21", texto: "No os hagáis tesoros en la tierra... sino haceos tesoros en el cielo. Porque donde esté vuestro tesoro, allí estará también vuestro corazón." },
        "mateo 6:25-26": { referencia: "Mateo 6:25-26", texto: "No os afanéis por vuestra vida, qué habéis de comer o qué habéis de beber. Mirad las aves del cielo, que no siembran, ni siegan, ni recogen en graneros; y vuestro Padre celestial las alimenta." },
        "mateo 6:33": { referencia: "Mateo 6:33", texto: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas." },
        "mateo 7:7": { referencia: "Mateo 7:7", texto: "Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá." },
        "mateo 7:12": { referencia: "Mateo 7:12", texto: "Así que, todas las cosas que queráis que los hombres hagan con vosotros, así también haced vosotros con ellos." },
        "mateo 11:28": { referencia: "Mateo 11:28", texto: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar." },
        "mateo 11:29": { referencia: "Mateo 11:29", texto: "Llevad mi yugo sobre vosotros, y aprended de mí, que soy manso y humilde de corazón; y hallaréis descanso para vuestras almas." },
        "mateo 16:24": { referencia: "Mateo 16:24", texto: "Si alguno quiere venir en pos de mí, niéguese a sí mismo, y tome su cruz, y sígame." },
        "mateo 17:20": { referencia: "Mateo 17:20", texto: "Por vuestra poca fe; porque de cierto os digo, que si tuviereis fe como un grano de mostaza, diréis a este monte: Pásate de aquí allá, y se pasará." },
        "mateo 18:20": { referencia: "Mateo 18:20", texto: "Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos." },
        "mateo 19:26": { referencia: "Mateo 19:26", texto: "Para los hombres esto es imposible; mas para Dios todo es posible." },
        "mateo 22:37-39": { referencia: "Mateo 22:37-39", texto: "Amarás al Señor tu Dios con todo tu corazón, y con toda tu alma, y con toda tu mente. Este es el primero y grande mandamiento. Y el segundo es semejante: Amarás a tu prójimo como a ti mismo." },
        "mateo 24:35": { referencia: "Mateo 24:35", texto: "El cielo y la tierra pasarán, pero mis palabras no pasarán." },
        "mateo 25:40": { referencia: "Mateo 25:40", texto: "De cierto os digo que en cuanto lo hicisteis a uno de estos mis hermanos más pequeños, a mí lo hicisteis." },
        "mateo 28:19-20": { referencia: "Mateo 28:19-20", texto: "Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo; enseñándoles que guarden todas las cosas que os he mandado; y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo. Amén." },
        
        // MARCOS
        "marcos 9:23": { referencia: "Marcos 9:23", texto: "Jesús le dijo: Si puedes creer, al que cree todo le es posible." },
        "marcos 10:27": { referencia: "Marcos 10:27", texto: "Jesús, mirándolos, dijo: Para los hombres es imposible, mas no para Dios, porque todas las cosas son posibles para Dios." },
        "marcos 11:24": { referencia: "Marcos 11:24", texto: "Por tanto, os digo que todo lo que pidiereis orando, creed que lo recibiréis, y os vendrá." },
        "marcos 12:30-31": { referencia: "Marcos 12:30-31", texto: "Amarás al Señor tu Dios con todo tu corazón, y con toda tu alma, y con toda tu mente y con todas tus fuerzas. El segundo mandamiento es éste: Amarás a tu prójimo como a ti mismo." },
        "marcos 16:15": { referencia: "Marcos 16:15", texto: "Y les dijo: Id por todo el mundo y predicad el evangelio a toda criatura." },
        "marcos 16:16": { referencia: "Marcos 16:16", texto: "El que creyere y fuere bautizado, será salvo; mas el que no creyere, será condenado." },
        
        // LUCAS
        "lucas 1:37": { referencia: "Lucas 1:37", texto: "porque ninguna cosa será imposible para Dios." },
        "lucas 6:31": { referencia: "Lucas 6:31", texto: "Y como queréis que hagan los hombres con vosotros, así también haced vosotros con ellos." },
        "lucas 6:38": { referencia: "Lucas 6:38", texto: "Dad, y se os dará; medida buena, apretada, remecida y rebosando darán en vuestro regazo." },
        "lucas 11:9": { referencia: "Lucas 11:9", texto: "Y yo os digo: Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá." },
        "lucas 12:32": { referencia: "Lucas 12:32", texto: "No temáis, manada pequeña, porque a vuestro Padre le ha placido daros el reino." },
        
        // JUAN
        "juan 1:1": { referencia: "Juan 1:1", texto: "En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios." },
        "juan 1:12": { referencia: "Juan 1:12", texto: "Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios." },
        "juan 1:14": { referencia: "Juan 1:14", texto: "Y aquel Verbo fue hecho carne, y habitó entre nosotros." },
        "juan 3:3": { referencia: "Juan 3:3", texto: "De cierto, de cierto te digo, que el que no naciere de nuevo, no puede ver el reino de Dios." },
        "juan 3:5": { referencia: "Juan 3:5", texto: "Respondió Jesús: De cierto, de cierto te digo, que el que no naciere de agua y del Espíritu, no puede entrar en el reino de Dios." },
        "juan 3:16": { referencia: "Juan 3:16", texto: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna." },
        "juan 3:17": { referencia: "Juan 3:17", texto: "Porque no envió Dios a su Hijo al mundo para condenar al mundo, sino para que el mundo sea salvo por él." },
        "juan 3:36": { referencia: "Juan 3:36", texto: "El que cree en el Hijo tiene vida eterna; pero el que rehúsa creer en el Hijo no verá la vida, sino que la ira de Dios está sobre él." },
        "juan 4:24": { referencia: "Juan 4:24", texto: "Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren." },
        "juan 5:24": { referencia: "Juan 5:24", texto: "De cierto, de cierto os digo: El que oye mi palabra, y cree al que me envió, tiene vida eterna; y no vendrá a condenación, mas ha pasado de muerte a vida." },
        "juan 6:35": { referencia: "Juan 6:35", texto: "Jesús les dijo: Yo soy el pan de vida; el que a mí viene, nunca tendrá hambre; y el que en mí cree, no tendrá sed jamás." },
        "juan 8:12": { referencia: "Juan 8:12", texto: "Yo soy la luz del mundo; el que me sigue, no andará en tinieblas, sino que tendrá la luz de la vida." },
        "juan 8:32": { referencia: "Juan 8:32", texto: "Y conoceréis la verdad, y la verdad os hará libres." },
        "juan 8:36": { referencia: "Juan 8:36", texto: "Así que, si el Hijo os libertare, seréis verdaderamente libres." },
        "juan 10:10": { referencia: "Juan 10:10", texto: "El ladrón no viene sino para hurtar y matar y destruir; yo he venido para que tengan vida, y para que la tengan en abundancia." },
        "juan 10:27-28": { referencia: "Juan 10:27-28", texto: "Mis ovejas oyen mi voz, y yo las conozco, y me siguen, y yo les doy vida eterna; y no perecerán jamás." },
        "juan 11:25": { referencia: "Juan 11:25", texto: "Le dijo Jesús: Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá." },
        "juan 13:34": { referencia: "Juan 13:34", texto: "Un mandamiento nuevo os doy: Que os améis unos a otros; como yo os he amado, que también os améis unos a otros." },
        "juan 14:1": { referencia: "Juan 14:1", texto: "No se turbe vuestro corazón; creéis en Dios, creed también en mí." },
        "juan 14:6": { referencia: "Juan 14:6", texto: "Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí." },
        "juan 14:13-14": { referencia: "Juan 14:13-14", texto: "Y todo lo que pidiereis al Padre en mi nombre, lo haré, para que el Padre sea glorificado en el Hijo. Si algo pidiereis en mi nombre, yo lo haré." },
        "juan 14:26": { referencia: "Juan 14:26", texto: "Mas el Consolador, el Espíritu Santo, a quien el Padre enviará en mi nombre, él os enseñará todas las cosas." },
        "juan 14:27": { referencia: "Juan 14:27", texto: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo." },
        "juan 15:5": { referencia: "Juan 15:5", texto: "Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, éste lleva mucho fruto." },
        "juan 15:12": { referencia: "Juan 15:12", texto: "Este es mi mandamiento: Que os améis unos a otros, como yo os he amado." },
        "juan 15:13": { referencia: "Juan 15:13", texto: "Nadie tiene mayor amor que este, que uno ponga su vida por sus amigos." },
        "juan 16:13": { referencia: "Juan 16:13", texto: "Pero cuando venga el Espíritu de verdad, él os guiará a toda la verdad." },
        "juan 16:33": { referencia: "Juan 16:33", texto: "Estas cosas os he hablado para que en mí tengáis paz. En el mundo tendréis aflicción; pero confiad, yo he vencido al mundo." },
        "juan 17:3": { referencia: "Juan 17:3", texto: "Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado." },
        
        // HECHOS
        "hechos 1:8": { referencia: "Hechos 1:8", texto: "Pero recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos." },
        "hechos 2:38": { referencia: "Hechos 2:38", texto: "Pedro les dijo: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo." },
        "hechos 3:19": { referencia: "Hechos 3:19", texto: "Así que, arrepentíos y convertíos, para que sean borrados vuestros pecados; pues que vendrán los tiempos del refrigerio de la presencia del Señor." },
        "hechos 4:12": { referencia: "Hechos 4:12", texto: "Y en ningún otro hay salvación; porque no hay otro nombre bajo el cielo, dado a los hombres, en que podamos ser salvos." },
        "hechos 8:37": { referencia: "Hechos 8:37", texto: "Y Felipe dijo: Si crees de todo corazón, bien puedes. Y respondiendo dijo: Creo que Jesucristo es el Hijo de Dios." },
        "hechos 16:31": { referencia: "Hechos 16:31", texto: "Cree en el Señor Jesucristo, y serás salvo, tú y tu casa." },
        "hechos 17:28": { referencia: "Hechos 17:28", texto: "Porque en él vivimos, y nos movemos, y somos." },
        "hechos 20:35": { referencia: "Hechos 20:35", texto: "En todo os he enseñado que, trabajando así, se debe ayudar a los necesitados, y recordar las palabras del Señor Jesús, que dijo: Más bienaventurado es dar que recibir." },
        
        // ROMANOS
        "romanos 1:16": { referencia: "Romanos 1:16", texto: "Porque no me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree." },
        "romanos 1:17": { referencia: "Romanos 1:17", texto: "Porque en el evangelio la justicia de Dios se revela por fe y para fe, como está escrito: Mas el justo por la fe vivirá." },
        "romanos 3:23": { referencia: "Romanos 3:23", texto: "por cuanto todos pecaron, y están destituidos de la gloria de Dios." },
        "romanos 5:1": { referencia: "Romanos 5:1", texto: "Justificados, pues, por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo." },
        "romanos 5:8": { referencia: "Romanos 5:8", texto: "Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros." },
        "romanos 6:23": { referencia: "Romanos 6:23", texto: "Porque la paga del pecado es muerte, mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro." },
        "romanos 8:1": { referencia: "Romanos 8:1", texto: "Ahora, pues, ninguna condenación hay para los que están en Cristo Jesús." },
        "romanos 8:18": { referencia: "Romanos 8:18", texto: "Pues tengo por cierto que las aflicciones del tiempo presente no son comparables con la gloria venidera que en nosotros ha de manifestarse." },
        "romanos 8:26": { referencia: "Romanos 8:26", texto: "El Espíritu nos ayuda en nuestra debilidad, pues qué hemos de pedir como conviene, no lo sabemos." },
        "romanos 8:28": { referencia: "Romanos 8:28", texto: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados." },
        "romanos 8:31": { referencia: "Romanos 8:31", texto: "¿Qué, pues, diremos a esto de Dios? Si Dios es por nosotros, ¿quién contra nosotros?" },
        "romanos 8:37": { referencia: "Romanos 8:37", texto: "Antes, en todas estas cosas somos más que vencedores por medio de aquel que nos amó." },
        "romanos 8:38-39": { referencia: "Romanos 8:38-39", texto: "Por lo cual estoy seguro de que ni la muerte, ni la vida, ni ángeles, ni principados, ni potestades, ni lo presente, ni lo por venir, ni lo alto, ni lo profundo, ni ninguna otra cosa creada nos podrá separar del amor de Dios, que es en Cristo Jesús Señor nuestro." },
        "romanos 10:9": { referencia: "Romanos 10:9", texto: "que si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo." },
        "romanos 10:10": { referencia: "Romanos 10:10", texto: "Porque con el corazón se cree para justicia, pero con la boca se confiesa para salvación." },
        "romanos 10:13": { referencia: "Romanos 10:13", texto: "porque todo aquel que invocare el nombre del Señor, será salvo." },
        "romanos 10:17": { referencia: "Romanos 10:17", texto: "Así que la fe es por el oír, y el oír, por la palabra de Dios." },
        "romanos 12:1-2": { referencia: "Romanos 12:1-2", texto: "Os ruego, pues, hermanos, que presentéis vuestros cuerpos en sacrificio vivo, santo, agradable a Dios. No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento." },
        "romanos 12:2": { referencia: "Romanos 12:2", texto: "No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento." },
        "romanos 12:12": { referencia: "Romanos 12:12", texto: "Gozosos en la esperanza; sufridos en la tribulación; constantes en la oración." },
        "romanos 15:13": { referencia: "Romanos 15:13", texto: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo." },
        
        // 1 CORINTIOS
        "1 corintios 2:9": { referencia: "1 Corintios 2:9", texto: "Antes bien, como está escrito: Cosas que ojo no vio, ni oído oyó, ni han subido en corazón de hombre, son las que Dios ha preparado para los que le aman." },
        "1 corintios 10:13": { referencia: "1 Corintios 10:13", texto: "No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir." },
        "1 corintios 13:4-7": { referencia: "1 Corintios 13:4-7", texto: "El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece; no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor; no se goza de la injusticia, mas se goza de la verdad. Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta." },
        "1 corintios 13:13": { referencia: "1 Corintios 13:13", texto: "Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor." },
        "1 corintios 15:57": { referencia: "1 Corintios 15:57", texto: "Mas gracias sean dadas a Dios, que nos da la victoria por medio de nuestro Señor Jesucristo." },
        "1 corintios 16:13": { referencia: "1 Corintios 16:13", texto: "Velad, estad firmes en la fe; portaos varonilmente, y esforzaos." },
        
        // 2 CORINTIOS
        "2 corintios 4:16-17": { referencia: "2 Corintios 4:16-17", texto: "Por tanto, no desmayamos; antes aunque este nuestro hombre exterior se va desgastando, el interior no obstante se renueva de día en día. Porque nuestra leve tribulación momentánea produce en nosotros un sobremanera abundante eterno peso de gloria." },
        "2 corintios 5:17": { referencia: "2 Corintios 5:17", texto: "De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas." },
        "2 corintios 5:21": { referencia: "2 Corintios 5:21", texto: "Al que no conoció pecado, por nosotros lo hizo pecado, para que nosotros fuésemos hechos justicia de Dios en él." },
        "2 corintios 9:7": { referencia: "2 Corintios 9:7", texto: "Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre." },
        "2 corintios 12:9": { referencia: "2 Corintios 12:9", texto: "Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad." },
        
        // GÁLATAS
        "galatas 2:20": { referencia: "Gálatas 2:20", texto: "Con Cristo estoy juntamente crucificado, y ya no vivo yo, mas vive Cristo en mí." },
        "galatas 5:22-23": { referencia: "Gálatas 5:22-23", texto: "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley." },
        "galatas 6:7": { referencia: "Gálatas 6:7", texto: "No os engañéis; Dios no puede ser burlado: pues todo lo que el hombre sembrare, eso también segará." },
        "galatas 6:9": { referencia: "Gálatas 6:9", texto: "No nos cansemos, pues, de hacer bien; porque a su tiempo segaremos, si no desmayamos." },
        
        // EFESIOS
        "efesios 1:7": { referencia: "Efesios 1:7", texto: "En quien tenemos redención por su sangre, el perdón de pecados según las riquezas de su gracia." },
        "efesios 1:13": { referencia: "Efesios 1:13", texto: "En él también vosotros, habiendo oído la palabra de verdad, el evangelio de vuestra salvación, y habiendo creído en él, fuisteis sellados con el Espíritu Santo de la promesa." },
        "efesios 2:8-9": { referencia: "Efesios 2:8-9", texto: "Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe." },
        "efesios 2:10": { referencia: "Efesios 2:10", texto: "Porque somos hechura suya, creados en Cristo Jesús para buenas obras, las cuales Dios preparó de antemano para que anduviésemos en ellas." },
        "efesios 3:20": { referencia: "Efesios 3:20", texto: "Y a Aquel que es poderoso para hacer todas las cosas mucho más abundantemente de lo que pedimos o entendemos." },
        "efesios 4:32": { referencia: "Efesios 4:32", texto: "Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo." },
        "efesios 5:25": { referencia: "Efesios 5:25", texto: "Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia, y se entregó a sí mismo por ella." },
        "efesios 6:10-11": { referencia: "Efesios 6:10-11", texto: "Por lo demás, hermanos míos, fortaleceos en el Señor, y en el poder de su fuerza. Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo." },
        "efesios 6:18": { referencia: "Efesios 6:18", texto: "Orando en todo tiempo con toda oración y súplica en el Espíritu." },
        
        // FILIPENSES
        "filipenses 1:6": { referencia: "Filipenses 1:6", texto: "Estoy persuadido de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo." },
        "filipenses 2:5": { referencia: "Filipenses 2:5", texto: "Haya, pues, en vosotros este sentir que hubo también en Cristo Jesús." },
        "filipenses 3:13-14": { referencia: "Filipenses 3:13-14", texto: "Olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante, prosigo a la meta, al premio del supremo llamamiento de Dios en Cristo Jesús." },
        "filipenses 4:4": { referencia: "Filipenses 4:4", texto: "Regocijaos en el Señor siempre. Otra vez digo: ¡Regocijaos!" },
        "filipenses 4:6-7": { referencia: "Filipenses 4:6-7", texto: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús." },
        "filipenses 4:8": { referencia: "Filipenses 4:8", texto: "Por lo demás, hermanos, todo lo que es verdadero, todo lo honesto, todo lo justo, todo lo puro, todo lo amable, todo lo que es de buen nombre; en esto pensad." },
        "filipenses 4:13": { referencia: "Filipenses 4:13", texto: "Todo lo puedo en Cristo que me fortalece." },
        "filipenses 4:19": { referencia: "Filipenses 4:19", texto: "Mi Dios, pues, suplirá todo lo que os falta conforme a sus riquezas en gloria en Cristo Jesús." },
        
        // COLOSENSES
        "colosenses 3:2": { referencia: "Colosenses 3:2", texto: "Poned la mira en las cosas de arriba, no en las de la tierra." },
        "colosenses 3:12-13": { referencia: "Colosenses 3:12-13", texto: "Vestíos, pues, como escogidos de Dios, santos y amados, de entrañable misericordia, de benignidad, de humildad, de mansedumbre, de paciencia; soportándoos unos a otros, y perdonándoos unos a otros." },
        "colosenses 3:23": { referencia: "Colosenses 3:23", texto: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres." },
        
        // 1 TESALONICENSES
        "1 tesalonicenses 5:11": { referencia: "1 Tesalonicenses 5:11", texto: "Por lo cual, animaos unos a otros, y edificaos unos a otros, así como lo hacéis." },
        "1 tesalonicenses 5:16-18": { referencia: "1 Tesalonicenses 5:16-18", texto: "Estad siempre gozosos. Orad sin cesar. Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús." },
        
        // 2 TIMOTEO
        "2 timoteo 1:7": { referencia: "2 Timoteo 1:7", texto: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio." },
        "2 timoteo 2:15": { referencia: "2 Timoteo 2:15", texto: "Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que usa bien la palabra de verdad." },
        "2 timoteo 3:16": { referencia: "2 Timoteo 3:16", texto: "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia." },
        "2 timoteo 3:16-17": { referencia: "2 Timoteo 3:16-17", texto: "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia, a fin de que el hombre de Dios sea perfecto, enteramente preparado para toda buena obra." },
        "2 timoteo 4:7": { referencia: "2 Timoteo 4:7", texto: "He peleado la buena batalla, he acabado la carrera, he guardado la fe." },
        
        // TITO
        "tito 3:5": { referencia: "Tito 3:5", texto: "Nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia." },
        
        // HEBREOS
        "hebreos 4:12": { referencia: "Hebreos 4:12", texto: "Porque la palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos." },
        "hebreos 4:15": { referencia: "Hebreos 4:15", texto: "Porque no tenemos un sumo sacerdote que no pueda compadecerse de nuestras debilidades." },
        "hebreos 4:16": { referencia: "Hebreos 4:16", texto: "Acerquémonos, pues, confiadamente al trono de la gracia, para alcanzar misericordia y hallar gracia para el oportuno socorro." },
        "hebreos 10:25": { referencia: "Hebreos 10:25", texto: "No dejando de congregarnos, como algunos tienen por costumbre, sino exhortándonos." },
        "hebreos 11:1": { referencia: "Hebreos 11:1", texto: "Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve." },
        "hebreos 11:6": { referencia: "Hebreos 11:6", texto: "Pero sin fe es imposible agradar a Dios; porque es necesario que el que se acerca a Dios crea que le hay, y que es galardonador de los que le buscan." },
        "hebreos 12:1-2": { referencia: "Hebreos 12:1-2", texto: "Corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe." },
        "hebreos 12:2": { referencia: "Hebreos 12:2", texto: "Puestos los ojos en Jesús, el autor y consumador de la fe, el cual por el gozo puesto delante sufrió la cruz, menospreciando el oprobio." },
        "hebreos 13:5": { referencia: "Hebreos 13:5", texto: "Sean vuestras costumbres sin avaricia, contentos con lo que tenéis ahora; porque él dijo: No te desampararé, ni te dejaré." },
        "hebreos 13:8": { referencia: "Hebreos 13:8", texto: "Jesucristo es el mismo ayer, y hoy, y por los siglos." },
        
        // SANTIAGO
        "santiago 1:2-3": { referencia: "Santiago 1:2-3", texto: "Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia." },
        "santiago 1:5": { referencia: "Santiago 1:5", texto: "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada." },
        "santiago 1:12": { referencia: "Santiago 1:12", texto: "Bienaventurado el varón que soporta la tentación; porque cuando haya resistido la prueba, recibirá la corona de vida." },
        "santiago 1:17": { referencia: "Santiago 1:17", texto: "Toda buena dádiva y todo don perfecto desciende de lo alto, del Padre de las luces." },
        "santiago 2:17": { referencia: "Santiago 2:17", texto: "Así también la fe, si no tiene obras, es muerta en sí misma." },
        "santiago 4:7": { referencia: "Santiago 4:7", texto: "Someteos, pues, a Dios; resistid al diablo, y huirá de vosotros." },
        "santiago 4:8": { referencia: "Santiago 4:8", texto: "Acercaos a Dios, y él se acercará a vosotros." },
        "santiago 5:16": { referencia: "Santiago 5:16", texto: "Confesaos vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados." },
        
        // 1 PEDRO
        "1 pedro 2:9": { referencia: "1 Pedro 2:9", texto: "Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios." },
        "1 pedro 3:15": { referencia: "1 Pedro 3:15", texto: "Santificad a Dios el Señor en vuestros corazones, estando siempre preparados para presentar defensa." },
        "1 pedro 5:7": { referencia: "1 Pedro 5:7", texto: "echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros." },
        
        // 2 PEDRO
        "2 pedro 1:3": { referencia: "2 Pedro 1:3", texto: "Como todas las cosas que pertenecen a la vida y a la piedad nos sean dadas de su divina potencia, por el conocimiento de aquel que nos llamó por su gloria y excelencia." },
        "2 pedro 3:9": { referencia: "2 Pedro 3:9", texto: "El Señor no retarda su promesa, sino que es paciente para con nosotros, no queriendo que ninguno perezca, sino que todos procedan al arrepentimiento." },
        
        // 1 JUAN
        "1 juan 1:9": { referencia: "1 Juan 1:9", texto: "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad." },
        "1 juan 2:1": { referencia: "1 Juan 2:1", texto: "Hijitos míos, estas cosas os escribo para que no pequéis; y si alguno hubiere pecado, abogado tenemos para con el Padre, a Jesucristo el justo." },
        "1 juan 3:1": { referencia: "1 Juan 3:1", texto: "Mirad cuál amor nos ha dado el Padre, para que seamos llamados hijos de Dios." },
        "1 juan 4:4": { referencia: "1 Juan 4:4", texto: "Hijitos, vosotros sois de Dios, y los habéis vencido; porque mayor es el que está en vosotros, que el que está en el mundo." },
        "1 juan 4:7": { referencia: "1 Juan 4:7", texto: "Amados, amémonos unos a otros; porque el amor es de Dios." },
        "1 juan 4:8": { referencia: "1 Juan 4:8", texto: "El que no ama, no ha conocido a Dios; porque Dios es amor." },
        "1 juan 4:18": { referencia: "1 Juan 4:18", texto: "En el amor no hay temor, sino que el perfecto amor echa fuera el temor." },
        "1 juan 4:19": { referencia: "1 Juan 4:19", texto: "Nosotros le amamos a él, porque él nos amó primero." },
        "1 juan 5:14": { referencia: "1 Juan 5:14", texto: "Y esta es la confianza que tenemos en él, que si pedimos alguna cosa conforme a su voluntad, él nos oye." },
        
        // APOCALIPSIS
        "apocalipsis 1:8": { referencia: "Apocalipsis 1:8", texto: "Yo soy el Alfa y la Omega, principio y fin, dice el Señor, el que es y que era y que ha de venir, el Todopoderoso." },
        "apocalipsis 3:20": { referencia: "Apocalipsis 3:20", texto: "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo." },
        "apocalipsis 21:4": { referencia: "Apocalipsis 21:4", texto: "Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor." },
        "apocalipsis 22:13": { referencia: "Apocalipsis 22:13", texto: "Yo soy el Alfa y la Omega, el principio y el fin, el primero y el último." }
    },
    
    respuestas: {
        // ============================================
        // 🆕 TEMAS FUNDAMENTALES (NUEVOS)
        // ============================================
        "que_es_orar": { 
            pregunta: "orar", 
            respuesta: "Hermano, orar es hablar con Dios. Es una conversación personal con nuestro Padre celestial. Orar es presentar nuestras peticiones delante de Dios con acción de gracias (Filipenses 4:6). Es clamar a Dios desde el corazón. Jesús nos enseñó a orar en secreto, entrando en nuestro aposento (Mateo 6:6). Orar es reconocer nuestra dependencia de Dios, adorarle, darle gracias, confesar nuestros pecados, e interceder por otros. No necesitamos palabras elaboradas; Dios conoce nuestro corazón. La oración es el respiro del alma, el medio por el cual nos conectamos con el Creador del universo. Debemos orar sin cesar (1 Tesalonicenses 5:17), en el nombre de Jesús (Juan 14:13), con fe (Santiago 1:6), y conforme a su voluntad (1 Juan 5:14).", 
            versiculos: ["filipenses 4:6-7", "mateo 6:6", "1 tesalonicenses 5:16-18", "juan 14:13-14", "santiago 1:5", "1 juan 5:14", "mateo 6:9-13"] 
        },
        "que_es_fe": { 
            pregunta: "fe", 
            respuesta: "Hermano, la fe es la certeza de lo que se espera, la convicción de lo que no se ve (Hebreos 11:1). No es creer ciegamente, sino confiar en Dios y en sus promesas basándonos en su Palabra. La fe viene por el oír la Palabra de Dios (Romanos 10:17). Sin fe es imposible agradar a Dios (Hebreos 11:6). La fe es el medio por el cual somos salvos (Efesios 2:8). Jesús dijo que con fe como un grano de mostaza podemos mover montañas (Mateo 17:20). La fe no es un sentimiento, es una decisión de confiar en Dios aunque no veamos. El justo por la fe vivirá (Romanos 1:17). La fe verdadera se manifiesta en obras (Santiago 2:17).", 
            versiculos: ["hebreos 11:1", "romanos 10:17", "hebreos 11:6", "efesios 2:8-9", "mateo 17:20", "romanos 1:17", "santiago 2:17"] 
        },
        "que_es_pecado": { 
            pregunta: "pecado", 
            respuesta: "Hermano, el pecado es toda transgresión de la ley de Dios (1 Juan 3:4). Es desobedecer a Dios, hacer lo que él prohíbe o dejar de hacer lo que él manda. Todos hemos pecado (Romanos 3:23). El pecado entró al mundo por Adán (Romanos 5:12). La paga del pecado es muerte (Romanos 6:23). El pecado nos separa de Dios (Isaías 59:2). Pero Dios, siendo rico en misericordia, envió a su Hijo Jesucristo para pagar el precio por nuestros pecados (Romanos 5:8). Si confesamos nuestros pecados, él es fiel y justo para perdonarnos (1 Juan 1:9).", 
            versiculos: ["romanos 3:23", "romanos 6:23", "1 juan 1:9", "romanos 5:8", "isaias 59:2", "salmos 51:10"] 
        },
        "que_es_gracia": { 
            pregunta: "gracia", 
            respuesta: "Hermano, la gracia es el favor inmerecido de Dios hacia nosotros. Es recibir de Dios lo que NO merecemos. Por gracia somos salvos, mediante la fe, y esto no de nosotros, pues es don de Dios (Efesios 2:8-9). No por obras, para que nadie se gloríe. La gracia de Dios se manifestó trayendo salvación a todos los hombres (Tito 2:11). Donde el pecado abundó, sobreabundó la gracia (Romanos 5:20). La gracia nos capacita para vivir una vida nueva. 'Bástate mi gracia', dijo Dios a Pablo (2 Corintios 12:9). La gracia no es licencia para pecar, sino poder para vivir santamente.", 
            versiculos: ["efesios 2:8-9", "tito 2:11", "romanos 5:20", "2 corintios 12:9", "romanos 6:14", "tito 3:5"] 
        },
        "que_es_salvacion": { 
            pregunta: "salvación", 
            respuesta: "Hermano, la salvación es el regalo de Dios que nos libra del pecado y sus consecuencias eternas. Todos hemos pecado y estamos destituidos de la gloria de Dios (Romanos 3:23). La paga del pecado es muerte, pero la dádiva de Dios es vida eterna en Cristo Jesús (Romanos 6:23). La salvación viene solo por fe en Jesucristo (Hechos 4:12). Si confiesas con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios lo levantó de los muertos, serás salvo (Romanos 10:9). No es por obras, para que nadie se gloríe (Efesios 2:8-9). Es un regalo gratuito de Dios.", 
            versiculos: ["romanos 3:23", "romanos 6:23", "hechos 4:12", "romanos 10:9", "efesios 2:8-9", "juan 3:16", "hechos 16:31"] 
        },
        "que_es_arrepentimiento": { 
            pregunta: "arrepentimiento", 
            respuesta: "Hermano, el arrepentimiento es un cambio de mente y corazón que nos lleva a alejarnos del pecado y volvernos a Dios. No es solo sentir remordimiento, es una transformación real. Pedro dijo: 'Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados' (Hechos 2:38). Dios no quiere que ninguno perezca, sino que todos procedan al arrepentimiento (2 Pedro 3:9). El arrepentimiento verdadero produce frutos dignos (Mateo 3:8). Es el primer paso para recibir a Cristo.", 
            versiculos: ["hechos 2:38", "2 pedro 3:9", "hechos 3:19", "mateo 3:8", "lucas 13:3", "romanos 2:4"] 
        },
        "que_es_evangelio": { 
            pregunta: "evangelio", 
            respuesta: "Hermano, el evangelio significa 'buenas nuevas' o 'buenas noticias'. Es el mensaje de salvación a través de Jesucristo. Pablo dice: 'No me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree' (Romanos 1:16). El evangelio es que Cristo murió por nuestros pecados, fue sepultado y resucitó al tercer día (1 Corintios 15:3-4). Jesús mandó: 'Id por todo el mundo y predicad el evangelio a toda criatura' (Marcos 16:15). Es el mensaje más importante que existe, porque trae vida eterna a quienes creen.", 
            versiculos: ["romanos 1:16", "marcos 16:15", "1 corintios 15:3-4", "romanos 10:9", "hechos 4:12"] 
        },
        "que_es_iglesia": { 
            pregunta: "iglesia", 
            respuesta: "Hermano, la iglesia no es un edificio, es el cuerpo de Cristo, el conjunto de todos los creyentes. 'Vosotros sois el cuerpo de Cristo, y miembros cada uno en particular' (1 Corintios 12:27). Jesús dijo: 'Sobre esta roca edificaré mi iglesia' (Mateo 16:18). La iglesia es la familia de Dios (Efesios 2:19). Debemos congregarnos: 'No dejando de congregarnos, como algunos tienen por costumbre, sino exhortándonos' (Hebreos 10:25). La iglesia es donde los creyentes se reúnen para adorar, aprender, orar y servirse mutuamente.", 
            versiculos: ["mateo 16:18", "hebreos 10:25", "efesios 2:19", "1 corintios 12:27", "hechos 2:42", "colosenses 1:18"] 
        },
        "que_es_bautismo": { 
            pregunta: "bautismo", 
            respuesta: "Hermano, el bautismo es un acto público de obediencia y testimonio de fe. Jesús mandó: 'Id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo' (Mateo 28:19). Pedro dijo: 'Arrepentíos, y bautícese cada uno de vosotros' (Hechos 2:38). El bautismo simboliza nuestra muerte al pecado y resurrección a nueva vida en Cristo (Romanos 6:3-4). No salva por sí mismo, pero es el primer paso de obediencia después de creer. Es una declaración pública de que pertenecemos a Cristo.", 
            versiculos: ["mateo 28:19", "hechos 2:38", "romanos 6:3-4", "marcos 16:16", "hechos 8:37"] 
        },
        "que_es_justificacion": { 
            pregunta: "justificación", 
            respuesta: "Hermano, la justificación es el acto legal de Dios por el cual nos declara justos. No es que seamos justos en nosotros mismos, sino que Dios nos imputa la justicia de Cristo. 'Justificados, pues, por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo' (Romanos 5:1). Al que no conoció pecado, por nosotros lo hizo pecado, para que nosotros fuésemos hechos justicia de Dios en él (2 Corintios 5:21). La justificación es por gracia, mediante la fe, no por obras (Romanos 3:28). Es la base de nuestra salvación.", 
            versiculos: ["romanos 5:1", "2 corintios 5:21", "romanos 3:28", "romanos 8:33", "gálatas 2:16", "tito 3:7"] 
        },
        "que_es_santificacion": { 
            pregunta: "santificación", 
            respuesta: "Hermano, la santificación es el proceso por el cual Dios nos hace más semejantes a Cristo. Mientras la justificación es un acto instantáneo, la santificación es un proceso continuo. 'Esta es la voluntad de Dios, vuestra santificación' (1 Tesalonicenses 4:3). Somos transformados por la renovación de nuestro entendimiento (Romanos 12:2). El Espíritu Santo trabaja en nosotros para producir su fruto (Gálatas 5:22-23). La santificación requiere nuestra cooperación: 'Ocupaos de vuestra salvación con temor y temblor' (Filipenses 2:12).", 
            versiculos: ["1 tesalonicenses 4:3", "romanos 12:2", "galatas 5:22-23", "filipenses 2:12", "hebreos 12:14", "2 corintios 3:18"] 
        },
        "que_es_redencion": { 
            pregunta: "redención", 
            respuesta: "Hermano, la redención es el acto de comprar de vuelta algo que estaba perdido. En Cristo tenemos redención por su sangre, el perdón de pecados (Efesios 1:7). Cristo nos redimió de la maldición de la ley, hecho por nosotros maldición (Gálatas 3:13). No fuimos redimidos con cosas corruptibles como oro o plata, sino con la sangre preciosa de Cristo (1 Pedro 1:18-19). La redención es completa: nos libra del pecado, de la muerte y del poder de Satanás.", 
            versiculos: ["efesios 1:7", "galatas 3:13", "1 pedro 1:18-19", "colosenses 1:14", "romanos 3:24", "tito 2:14"] 
        },
        "que_es_biblia": { 
            pregunta: "biblia", 
            respuesta: "Hermano, la Biblia es la Palabra de Dios inspirada. 'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia' (2 Timoteo 3:16). Es la revelación de Dios a la humanidad. Está compuesta por 66 libros: 39 en el Antiguo Testamento y 27 en el Nuevo Testamento. Fue escrita por más de 40 autores a lo largo de 1,500 años, pero tiene un solo Autor: Dios. 'La palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos' (Hebreos 4:12). Es lámpara a nuestros pies y lumbrera a nuestro camino (Salmos 119:105).", 
            versiculos: ["2 timoteo 3:16-17", "hebreos 4:12", "salmos 119:105", "mateo 24:35", "isaias 55:11", "salmos 119:11"] 
        },
        "que_es_oracion": { 
            pregunta: "oración", 
            respuesta: "Hermano, la oración es hablar con Dios. Es una conversación personal con nuestro Padre celestial. Jesús nos enseñó a orar en el Padre Nuestro (Mateo 6:9-13). Debemos orar con fe, sin dudar (Santiago 1:6). Orad sin cesar (1 Tesalonicenses 5:17). Todo lo que pidiereis al Padre en el nombre de Jesús, lo haré (Juan 14:13). Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros (1 Pedro 5:7). La oración eficaz puede mucho (Santiago 5:16). Es el medio por el cual nos comunicamos con Dios.", 
            versiculos: ["mateo 6:9-13", "santiago 1:6", "1 tesalonicenses 5:17", "juan 14:13", "1 pedro 5:7", "santiago 5:16"] 
        },
        "que_es_espiritu_santo": { 
            pregunta: "espíritu santo", 
            respuesta: "Hermano, el Espíritu Santo es la tercera persona de la Trinidad. Es Dios mismo morando en los creyentes. 'El Espíritu Santo, a quien el Padre enviará en mi nombre, él os enseñará todas las cosas' (Juan 14:26). 'Recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo' (Hechos 1:8). El fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza (Gálatas 5:22-23). El Espíritu nos guía a toda verdad (Juan 16:13), nos consuela, nos convence de pecado, y nos da poder para vivir la vida cristiana.", 
            versiculos: ["juan 14:26", "hechos 1:8", "galatas 5:22-23", "juan 16:13", "hechos 2:38", "romanos 8:26"] 
        },
        "que_es_adoracion": { 
            pregunta: "adoración", 
            respuesta: "Hermano, la adoración es rendir honra y gloria a Dios. 'Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren' (Juan 4:24). La adoración no es solo cantar en la iglesia, es una actitud de vida. 'Os ruego que presentéis vuestros cuerpos en sacrificio vivo, santo, agradable a Dios, que es vuestro culto racional' (Romanos 12:1). Adoramos a Dios porque él es digno: 'Digno es el Señor, oh Dios nuestro, de recibir la gloria y la honra y el poder' (Apocalipsis 4:11). La verdadera adoración viene del corazón.", 
            versiculos: ["juan 4:24", "romanos 12:1", "apocalipsis 4:11", "salmos 95:6", "juan 4:23", "hebreos 12:28"] 
        },
        "que_es_discipulado": { 
            pregunta: "discipulado", 
            respuesta: "Hermano, el discipulado es el proceso de seguir a Jesús y aprender de él. Jesús dijo: 'Si alguno quiere venir en pos de mí, niéguese a sí mismo, y tome su cruz, y sígame' (Mateo 16:24). Hacer discípulos es el mandato de Jesús: 'Id, y haced discípulos a todas las naciones' (Mateo 28:19). Un discípulo aprende las enseñanzas de Jesús, obedece sus mandamientos, y reproduce su vida en otros. El discipulado implica crecimiento, obediencia y servicio.", 
            versiculos: ["mateo 16:24", "mateo 28:19-20", "lucas 9:23", "juan 8:31", "hechos 11:26"] 
        },
        "que_es_testimonio": { 
            pregunta: "testimonio", 
            respuesta: "Hermano, el testimonio es compartir lo que Dios ha hecho en nuestras vidas. Jesús dijo: 'Recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos' (Hechos 1:8). Somos testigos de las buenas nuevas del evangelio. 'Si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo' (Romanos 10:9). Nuestro testimonio es nuestra historia personal con Cristo, y cómo él ha transformado nuestras vidas.", 
            versiculos: ["hechos 1:8", "romanos 10:9", "hechos 4:20", "apocalipsis 12:11", "1 pedro 3:15"] 
        },
        "que_es_mision": { 
            pregunta: "misión", 
            respuesta: "Hermano, la misión es el mandato de Jesús de llevar el evangelio a todas las naciones. 'Id por todo el mundo y predicad el evangelio a toda criatura' (Marcos 16:15). 'Por tanto, id, y haced discípulos a todas las naciones' (Mateo 28:19). La misión no es solo para pastores o misioneros, es para todos los creyentes. Cada cristiano es llamado a ser testigo de Cristo en su entorno. 'Cómo, pues, invocarán a aquel en el cual no han creído? ¿Y cómo creerán en aquel de quien no han oído?' (Romanos 10:14).", 
            versiculos: ["marcos 16:15", "mateo 28:19-20", "hechos 1:8", "romanos 10:14-15", "mateo 9:37-38"] 
        },
        "que_es_diezmo": { 
            pregunta: "diezmo", 
            respuesta: "Hermano, el diezmo es dar el diez por ciento de nuestros ingresos a Dios. Es un principio bíblico de mayordomía. 'Honra a Jehová con tus bienes, y con las primicias de todos tus frutos' (Proverbios 3:9). 'Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre' (2 Corintios 9:7). El diezmo reconoce que todo viene de Dios. No es para enriquecer a Dios, sino para bendecirnos a nosotros y avanzar su reino. 'Probadme ahora en esto, dice Jehová de los ejércitos, si no os abro las ventanas de los cielos' (Malaquías 3:10).", 
            versiculos: ["proverbios 3:9", "2 corintios 9:7", "malaquias 3:10", "mateo 6:21", "lucas 6:38"] 
        },
        "que_es_ofrenda": { 
            pregunta: "ofrenda", 
            respuesta: "Hermano, la ofrenda es dar a Dios más allá del diezmo. Es una expresión de gratitud y amor. 'Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre' (2 Corintios 9:7). 'Más bienaventurado es dar que recibir' (Hechos 20:35). Las ofrendas sostienen la obra de Dios y ayudan a los necesitados. Dios promete suplir todo lo que nos falta conforme a sus riquezas en gloria (Filipenses 4:19).", 
            versiculos: ["2 corintios 9:7", "hechos 20:35", "filipenses 4:19", "2 corintios 9:6", "proverbios 11:24-25"] 
        },
        "que_es_pecado_mortal": { 
            pregunta: "pecado mortal", 
            respuesta: "Hermano, la Biblia no hace distinción entre 'pecados mortales' y 'veniales' como algunas tradiciones enseñan. 'La paga del pecado es muerte' (Romanos 6:23). Todo pecado nos separa de Dios. Pero 'si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados' (1 Juan 1:9). No hay pecado tan grande que el amor de Dios no pueda perdonar, excepto el rechazo deliberado y continuo del Espíritu Santo (Mateo 12:31-32). La sangre de Cristo nos limpia de TODOS los pecados.", 
            versiculos: ["romanos 6:23", "1 juan 1:9", "isaias 1:18", "romanos 8:1", "salmos 103:12"] 
        },
        "que_es_purgatorio": { 
            pregunta: "purgatorio", 
            respuesta: "Hermano, la Biblia no enseña la existencia del purgatorio. La salvación es completa en Cristo. 'Al que cree en mí, aunque esté muerto, vivirá' (Juan 11:25). 'Estar ausentes del cuerpo, y presentes al Señor' (2 Corintios 5:8). Para mí el vivir es Cristo, y el morir es ganancia (Filipenses 1:21). La sangre de Cristo nos limpia de TODOS los pecados (1 Juan 1:7). No hay necesidad de purificación después de la muerte para el creyente, porque Cristo ya pagó todo.", 
            versiculos: ["juan 11:25", "2 corintios 5:8", "filipenses 1:21", "1 juan 1:7", "hebreos 10:14"] 
        },
        "que_es_infierno": { 
            pregunta: "infierno", 
            respuesta: "Hermano, el infierno es la separación eterna de Dios para quienes rechazan a Cristo. Es el destino final de Satanás y sus ángeles (Mateo 25:41). Jesús habló más del infierno que cualquier otro personaje bíblico, porque él nos ama y quiere que nadie vaya allí. 'El que cree en el Hijo tiene vida eterna; pero el que rehúsa creer en el Hijo no verá la vida, sino que la ira de Dios está sobre él' (Juan 3:36). Pero hay esperanza: 'Hoy si oís su voz, no endurezcáis vuestros corazones' (Hebreos 3:15).", 
            versiculos: ["mateo 25:41", "juan 3:36", "apocalipsis 20:15", "2 tesalonicenses 1:9", "marcos 9:43"] 
        },
        "que_es_cielo": { 
            pregunta: "cielo", 
            respuesta: "Hermano, el cielo es la morada eterna con Dios para los creyentes. 'No se turbe vuestro corazón; creed también en mí. En la casa de mi Padre muchas moradas hay' (Juan 14:1-2). 'Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor' (Apocalipsis 21:4). 'Cosas que ojo no vio, ni oído oyó, ni han subido en corazón de hombre, son las que Dios ha preparado para los que le aman' (1 Corintios 2:9). El cielo es nuestro hogar eterno.", 
            versiculos: ["juan 14:1-2", "apocalipsis 21:4", "1 corintios 2:9", "filipenses 3:20", "apocalipsis 21:1-4"] 
        },
        "que_es_resurreccion": { 
            pregunta: "resurrección", 
            respuesta: "Hermano, la resurrección es el acto de volver a la vida después de la muerte. Cristo resucitó al tercer día (1 Corintios 15:4), y es la primicia de los que durmieron (1 Corintios 15:20). 'Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá' (Juan 11:25). Los creyentes también resucitaremos: 'Si creemos que Jesús murió y resucitó, así también traerá Dios con Jesús a los que durmieron' (1 Tesalonicenses 4:14). La resurrección es la esperanza del cristiano.", 
            versiculos: ["juan 11:25", "1 corintios 15:4", "1 corintios 15:20", "1 tesalonicenses 4:14", "romanos 6:5"] 
        },
        "que_es_segunda_venida": { 
            pregunta: "segunda venida", 
            respuesta: "Hermano, la segunda venida de Cristo es el regreso glorioso de Jesús a la tierra. 'He aquí que viene con las nubes, y todo ojo le verá' (Apocalipsis 1:7). 'Vendrá el Señor mismo con voz de mando, con voz de arcángel, y con trompeta de Dios' (1 Tesalonicenses 4:16). Jesús vendrá para juzgar a vivos y muertos (2 Timoteo 4:1). Nadie sabe el día ni la hora (Mateo 24:36). Debemos estar preparados: 'Velad, pues, porque no sabéis a qué hora ha de venir vuestro Señor' (Mateo 24:42).", 
            versiculos: ["apocalipsis 1:7", "1 tesalonicenses 4:16", "mateo 24:42", "hechos 1:11", "tito 2:13"] 
        },
        "que_es_juicio_final": { 
            pregunta: "juicio final", 
            respuesta: "Hermano, el juicio final es cuando todos comparecerán ante el tribunal de Cristo. 'De modo que cada uno de nosotros dará a Dios cuenta de sí' (Romanos 14:12). 'Está establecido para los hombres que mueran una sola vez, y después de esto el juicio' (Hebreos 9:27). Para los creyentes, no hay condenación (Romanos 8:1). Para los incrédulos, el juicio es real y eterno. 'Y si alguno no se halló inscrito en el libro de la vida, fue echado al lago de fuego' (Apocalipsis 20:15).", 
            versiculos: ["romanos 14:12", "hebreos 9:27", "2 corintios 5:10", "apocalipsis 20:12-15", "mateo 25:31-46"] 
        },
        "que_es_vida_eterna": { 
            pregunta: "vida eterna", 
            respuesta: "Hermano, la vida eterna es conocer a Dios y a Jesucristo. 'Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado' (Juan 17:3). 'De tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna' (Juan 3:16). La vida eterna comienza en el momento en que creemos en Cristo, no solo después de la muerte. Es un regalo gratuito de Dios (Romanos 6:23).", 
            versiculos: ["juan 17:3", "juan 3:16", "romanos 6:23", "1 juan 5:11-13", "juan 5:24"] 
        },
        "que_es_nuevo_nacimiento": { 
            pregunta: "nuevo nacimiento", 
            respuesta: "Hermano, el nuevo nacimiento es el cambio espiritual que ocurre cuando alguien cree en Cristo. 'De cierto, de cierto te digo, que el que no naciere de nuevo, no puede ver el reino de Dios' (Juan 3:3). 'De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas' (2 Corintios 5:17). El nuevo nacimiento no es una reforma moral, es una transformación espiritual por el Espíritu Santo (Juan 3:5-6). Es nacer de Dios (1 Juan 3:9).", 
            versiculos: ["juan 3:3", "2 corintios 5:17", "juan 3:5-6", "1 pedro 1:23", "tito 3:5"] 
        },
        "que_es_conversion": { 
            pregunta: "conversión", 
            respuesta: "Hermano, la conversión es el acto de volvernos a Dios, apartándonos del pecado. 'Arrepentíos, y convertíos, para que sean borrados vuestros pecados' (Hechos 3:19). Implica arrepentimiento y fe. Es un cambio de dirección: de las tinieblas a la luz, del poder de Satanás a Dios (Hechos 26:18). La conversión verdadera produce frutos dignos (Mateo 3:8). Es el inicio de la vida cristiana.", 
            versiculos: ["hechos 3:19", "hechos 26:18", "mateo 3:8", "hechos 11:21", "1 tesalonicenses 1:9"] 
        },
        "que_es_regeneracion": { 
            pregunta: "regeneración", 
            respuesta: "Hermano, la regeneración es el nuevo nacimiento espiritual. 'Nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia, por el lavamiento de la regeneración y por la renovación en el Espíritu Santo' (Tito 3:5). Es el acto soberano de Dios que nos da vida espiritual cuando estábamos muertos en pecados (Efesios 2:1-5). 'Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros' (Ezequiel 36:26).", 
            versiculos: ["tito 3:5", "efesios 2:1-5", "ezequiel 36:26", "juan 3:3", "2 corintios 5:17"] 
        },
        "que_es_adopcion": { 
            pregunta: "adopción", 
            respuesta: "Hermano, la adopción es el acto de Dios de hacernos sus hijos. 'Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios' (Juan 1:12). 'Habéis recibido el espíritu de adopción, por el cual clamamos: ¡Abba, Padre!' (Romanos 8:15). Como hijos, somos herederos de Dios y coherederos con Cristo (Romanos 8:17). La adopción nos da acceso directo al Padre.", 
            versiculos: ["juan 1:12", "romanos 8:15", "romanos 8:17", "galatas 4:5-7", "efesios 1:5"] 
        },
        "que_es_fe": { 
            pregunta: "fe", 
            respuesta: "Hermano, la fe es la certeza de lo que se espera, la convicción de lo que no se ve (Hebreos 11:1). No es creer ciegamente, sino confiar en Dios y en sus promesas basándonos en su Palabra. La fe viene por el oír la Palabra de Dios (Romanos 10:17). Sin fe es imposible agradar a Dios (Hebreos 11:6). La fe es el medio por el cual somos salvos (Efesios 2:8). Jesús dijo que con fe como un grano de mostaza podemos mover montañas (Mateo 17:20). La fe no es un sentimiento, es una decisión de confiar en Dios aunque no veamos. El justo por la fe vivirá (Romanos 1:17). La fe verdadera se manifiesta en obras (Santiago 2:17).", 
            versiculos: ["hebreos 11:1", "romanos 10:17", "hebreos 11:6", "efesios 2:8-9", "mateo 17:20", "romanos 1:17", "santiago 2:17"] 
        },
        "que_es_amor": { 
            pregunta: "amor", 
            respuesta: "Hermano, el amor es la esencia misma de Dios. 'Dios es amor' (1 Juan 4:8). El amor más grande se muestra en Juan 3:16, donde Dios dio a su Hijo por nosotros. El amor es sufrido, es benigno; el amor no tiene envidia, no se jacta, no se envanece, no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor (1 Corintios 13:4-7). Jesús nos mandó amarnos unos a otros como él nos amó (Juan 15:12). El amor es el mayor de los frutos del Espíritu.", 
            versiculos: ["1 juan 4:8", "juan 3:16", "1 corintios 13:4-7", "juan 15:12", "1 corintios 13:13"] 
        },
        "que_es_esperanza": { 
            pregunta: "esperanza", 
            respuesta: "Hermano, la esperanza bíblica no es un deseo incierto, es una certeza futura. 'Y el Dios de esperanza os llene de todo gozo y paz en el creer' (Romanos 15:13). Nuestra esperanza está en Cristo: 'Cristo en vosotros, la esperanza de gloria' (Colosenses 1:27). 'La esperanza no avergüenza; porque el amor de Dios ha sido derramado en nuestros corazones' (Romanos 5:5). Tenemos esperanza de vida eterna (Tito 1:2) y de la venida de Cristo (Tito 2:13).", 
            versiculos: ["romanos 15:13", "colosenses 1:27", "romanos 5:5", "tito 1:2", "tito 2:13"] 
        },
        "que_es_caridad": { 
            pregunta: "caridad", 
            respuesta: "Hermano, la caridad en la Biblia es el amor práctico en acción. 'Así que, todas las cosas que queráis que los hombres hagan con vosotros, así también haced vosotros con ellos' (Mateo 7:12). 'La fe, si no tiene obras, es muerta en sí misma' (Santiago 2:17). 'Más bienaventurado es dar que recibir' (Hechos 20:35). La caridad es ayudar a los necesitados, visitar a los enfermos, vestir al desnudo, alimentar al hambriento. 'En cuanto lo hicisteis a uno de estos mis hermanos más pequeños, a mí lo hicisteis' (Mateo 25:40).", 
            versiculos: ["mateo 7:12", "santiago 2:17", "hechos 20:35", "mateo 25:40", "1 juan 3:17"] 
        },
        "que_es_misericordia": { 
            pregunta: "misericordia", 
            respuesta: "Hermano, la misericordia es la compasión de Dios hacia nosotros en nuestra miseria. 'Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad' (Lamentaciones 3:22-23). 'Oh hombre, él te ha declarado lo que es bueno, y qué pide Jehová de ti: solamente hacer justicia, y amar misericordia, y humillarte ante tu Dios' (Miqueas 6:8). Dios es rico en misericordia (Efesios 2:4). Debemos ser misericordiosos como nuestro Padre es misericordioso (Lucas 6:36).", 
            versiculos: ["lamentaiones 3:22-23", "miqueas 6:8", "efesios 2:4", "lucas 6:36", "mateo 5:7"] 
        },
        "que_es_gracia_comun": { 
            pregunta: "gracia común", 
            respuesta: "Hermano, la gracia común es la bondad de Dios hacia toda la humanidad, creyentes y no creyentes. 'Haced que seáis hijos de vuestro Padre que está en los cielos, que hace salir su sol sobre malos y buenos, y que hace llover sobre justos e injustos' (Mateo 5:45). Toda buena dádiva desciende del Padre de las luces (Santiago 1:17). La gracia común se manifiesta en la lluvia, el sol, la salud, la belleza de la creación, y muchas otras bendiciones que Dios da a todos.", 
            versiculos: ["mateo 5:45", "santiago 1:17", "hechos 14:17", "salmos 145:9"] 
        },
        "que_es_soberania": { 
            pregunta: "soberanía", 
            respuesta: "Hermano, la soberanía de Dios significa que él tiene control absoluto sobre todas las cosas. 'Nuestro Dios está en los cielos; todo lo que ha querido, lo ha hecho' (Salmos 115:3). 'Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien' (Romanos 8:28). 'Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dice Jehová' (Isaías 55:8). Dios es soberano sobre la creación, la historia, la salvación y el destino de cada persona. Nada le toma por sorpresa.", 
            versiculos: ["salmos 115:3", "romanos 8:28", "isaias 55:8-9", "efesios 1:11", "daniel 4:35"] 
        },
        "que_es_providencia": { 
            pregunta: "providencia", 
            respuesta: "Hermano, la providencia es el cuidado activo de Dios por su creación. 'Mirad las aves del cielo, que no siembran, ni siegan, ni recogen en graneros; y vuestro Padre celestial las alimenta. ¿No valéis vosotros mucho más que ellas?' (Mateo 6:26). Dios provee para sus hijos: 'Mi Dios, pues, suplirá todo lo que os falta conforme a sus riquezas en gloria en Cristo Jesús' (Filipenses 4:19). No debemos angustiarnos por el mañana (Mateo 6:34). Dios cuida de nosotros como un buen Padre.", 
            versiculos: ["mateo 6:26", "filipenses 4:19", "mateo 6:34", "salmos 23:1", "1 pedro 5:7"] 
        },
        "que_es_omnisciencia": { 
            pregunta: "omnisciencia", 
            respuesta: "Hermano, la omnisciencia de Dios significa que él lo sabe todo. 'Grande es el Señor nuestro, y de gran poder; y su entendimiento es infinito' (Salmos 147:5). 'Señor, tú me has examinado y conocido. Tú has conocido mi sentarme y mi levantarme' (Salmos 139:1-2). Dios conoce el pasado, presente y futuro. Conoce nuestros pensamientos (Salmos 139:2). Nada le está oculto (Hebreos 4:13). Esta verdad debe llenarnos de asombro y confianza, porque nuestro Dios sabe todo sobre nosotros y aún así nos ama.", 
            versiculos: ["salmos 147:5", "salmos 139:1-2", "hebreos 4:13", "1 juan 3:20", "isaias 46:9-10"] 
        },
        "que_es_omnipresencia": { 
            pregunta: "omnipresencia", 
            respuesta: "Hermano, la omnipresencia de Dios significa que él está en todas partes. '¿A dónde me iré de tu Espíritu? ¿Y a dónde huiré de tu presencia? Si subiere a los cielos, allí estás tú; y si en el Seol hiciere mi estrado, he aquí, allí tú estás' (Salmos 139:7-8). Dios no está limitado por el espacio. Está presente en todo lugar al mismo tiempo. Esto es un consuelo para el creyente: nunca estamos solos. 'No te desampararé, ni te dejaré' (Hebreos 13:5).", 
            versiculos: ["salmos 139:7-8", "hebreos 13:5", "jeremias 23:24", "mateo 18:20", "mateo 28:20"] 
        },
        "que_es_omnipotencia": { 
            pregunta: "omnipotencia", 
            respuesta: "Hermano, la omnipotencia de Dios significa que él puede hacer todas las cosas. 'Yo soy el Dios Todopoderoso' (Génesis 17:1). 'Para los hombres esto es imposible; mas para Dios todo es posible' (Mateo 19:26). 'Y a Aquel que es poderoso para hacer todas las cosas mucho más abundantemente de lo que pedimos o entendemos' (Efesios 3:20). Nada es imposible para Dios (Lucas 1:37). Su poder se manifiesta en la creación, la salvación, y el cumplimiento de sus promesas.", 
            versiculos: ["genesis 17:1", "mateo 19:26", "efesios 3:20", "lucas 1:37", "apocalipsis 19:6"] 
        },
        "que_es_santidad": { 
            pregunta: "santidad", 
            respuesta: "Hermano, la santidad de Dios es su absoluta pureza y separación del pecado. 'Santo, santo, santo, Jehová de los ejércitos' (Isaías 6:3). Dios es santo en todos sus caminos (Salmos 145:17). Él nos llama a ser santos: 'Sed santos, porque yo soy santo' (1 Pedro 1:16). La santificación es el proceso por el cual Dios nos hace más santos. Sin la santidad, nadie verá al Señor (Hebreos 12:14).", 
            versiculos: ["isaias 6:3", "1 pedro 1:16", "hebreos 12:14", "levitico 11:44", "1 tesalonicenses 4:3"] 
        },
        "que_es_justicia": { 
            pregunta: "justicia", 
            respuesta: "Hermano, la justicia de Dios es su perfecta rectitud moral. 'Justo es Jehová en todos sus caminos, y misericordioso en todas sus obras' (Salmos 145:17). Dios no puede pecar ni aprobar el pecado. Su justicia se manifiesta en el juicio del pecado y en la justificación del creyente. 'Justificados, pues, por la fe, tenemos paz para con Dios' (Romanos 5:1). Dios es justo y el que justifica al que es de la fe de Jesús (Romanos 3:26).", 
            versiculos: ["salmos 145:17", "romanos 5:1", "romanos 3:26", "deuteronomio 32:4", "isaias 45:21"] 
        },
        "que_es_verdad": { 
            pregunta: "verdad", 
            respuesta: "Hermano, la verdad es la realidad absoluta que viene de Dios. Jesús dijo: 'Yo soy el camino, y la verdad, y la vida' (Juan 14:6). 'Santifícalos en tu verdad; tu palabra es verdad' (Juan 17:17). Dios no puede mentir (Tito 1:2). La verdad nos hace libres: 'Y conoceréis la verdad, y la verdad os hará libres' (Juan 8:32). La Palabra de Dios es la verdad absoluta en un mundo relativo.", 
            versiculos: ["juan 14:6", "juan 17:17", "juan 8:32", "tito 1:2", "salmos 119:160"] 
        },
        "que_es_sabiduria": { 
            pregunta: "sabiduría", 
            respuesta: "Hermano, la sabiduría es la capacidad de aplicar el conocimiento de manera correcta. 'El principio de la sabiduría es el temor de Jehová' (Proverbios 1:7). 'Si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche' (Santiago 1:5). La sabiduría que viene de Dios es primeramente pura, después pacífica, amable, benigna (Santiago 3:17). Es mejor que el oro (Proverbios 16:16). Debemos buscarla sobre todas las cosas.", 
            versiculos: ["proverbios 1:7", "santiago 1:5", "santiago 3:17", "proverbios 3:5-6", "proverbios 4:7"] 
        },
        "que_es_orar": { 
            pregunta: "orar", 
            respuesta: "Hermano, orar es hablar con Dios. Es una conversación personal con nuestro Padre celestial. Orar es presentar nuestras peticiones delante de Dios con acción de gracias (Filipenses 4:6). Es clamar a Dios desde el corazón. Jesús nos enseñó a orar en secreto, entrando en nuestro aposento (Mateo 6:6). Orar es reconocer nuestra dependencia de Dios, adorarle, darle gracias, confesar nuestros pecados, e interceder por otros. No necesitamos palabras elaboradas; Dios conoce nuestro corazón. La oración es el respiro del alma, el medio por el cual nos conectamos con el Creador del universo. Debemos orar sin cesar (1 Tesalonicenses 5:17), en el nombre de Jesús (Juan 14:13), con fe (Santiago 1:6), y conforme a su voluntad (1 Juan 5:14).", 
            versiculos: ["filipenses 4:6-7", "mateo 6:6", "1 tesalonicenses 5:16-18", "juan 14:13-14", "santiago 1:5", "1 juan 5:14", "mateo 6:9-13"] 
        },
        "que_es_biblia": { 
            pregunta: "biblia", 
            respuesta: "Hermano, la Biblia es la Palabra de Dios inspirada. 'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia' (2 Timoteo 3:16). Es la revelación de Dios a la humanidad. Está compuesta por 66 libros: 39 en el Antiguo Testamento y 27 en el Nuevo Testamento. Fue escrita por más de 40 autores a lo largo de 1,500 años, pero tiene un solo Autor: Dios. 'La palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos' (Hebreos 4:12). Es lámpara a nuestros pies y lumbrera a nuestro camino (Salmos 119:105).", 
            versiculos: ["2 timoteo 3:16-17", "hebreos 4:12", "salmos 119:105", "mateo 24:35", "isaias 55:11", "salmos 119:11"] 
        },
        "que_es_diez_mandamientos": { 
            pregunta: "mandamientos", 
            respuesta: "Hermano, los Diez Mandamientos están en Éxodo 20. Son: 1) No tendrás dioses ajenos delante de mí. 2) No te harás imagen. 3) No tomarás el nombre de Jehová tu Dios en vano. 4) Acuéstate del día de reposo. 5) Honra a tu padre y a tu madre. 6) No matarás. 7) No cometerás adulterio. 8) No hurtarás. 9) No hablarás falso testimonio. 10) No codiciarás. Jesús resumió todo en dos: Amarás al Señor tu Dios con todo tu corazón, y a tu prójimo como a ti mismo (Mateo 22:37-39).", 
            versiculos: ["exodo 20:12", "mateo 22:37-39", "deuteronomio 6:4-5", "deuteronomio 5:6-21"] 
        },
        "que_es_trinidad": { 
            pregunta: "trinidad", 
            respuesta: "Hermano, la Trinidad es el misterio de un solo Dios en tres personas: Padre, Hijo y Espíritu Santo. Jesús mandó bautizar en el nombre del Padre, y del Hijo, y del Espíritu Santo (Mateo 28:19). 'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios' (Juan 1:1). 'Oye, Israel: Jehová nuestro Dios, Jehová uno es' (Deuteronomio 6:4). El Espíritu Santo es llamado el Consolador (Juan 14:26). Dios es uno en esencia, pero tres en personas. No son tres dioses, sino un solo Dios en tres personas distintas.", 
            versiculos: ["mateo 28:19", "juan 1:1", "deuteronomio 6:4", "juan 14:26", "juan 4:24", "hebreos 13:8"] 
        },
        "que_es_profecia": { 
            pregunta: "profecía", 
            respuesta: "Hermano, la profecía es la declaración de la voluntad y los planes de Dios. 'Porque no hará nada Jehová el Señor, sin que revele su secreto a sus siervos los profetas' (Amós 3:7). La Biblia está llena de profecías cumplidas en Cristo: su nacimiento (Isaías 7:14), su muerte (Isaías 53), su resurrección (Salmos 16:10). También hay profecías futuras: la segunda venida de Cristo, el juicio final, y la eternidad. 'Así será mi palabra que sale de mi boca; no volverá a mí vacía' (Isaías 55:11).", 
            versiculos: ["amos 3:7", "isaias 7:14", "isaias 53:5", "isaias 55:11", "apocalipsis 1:7"] 
        },
        "que_es_parabola": { 
            pregunta: "parábola", 
            respuesta: "Hermano, las parábolas son historias terrenales con significados celestiales que Jesús usaba para enseñar. El Buen Samaritano (Lucas 10) nos enseña quién es nuestro prójimo. El Hijo Pródigo (Lucas 15) muestra el amor del Padre. El Sembrador (Mateo 13) habla de los diferentes corazones que reciben la Palabra. La Oveja Perdida (Lucas 15) muestra el amor de Dios por cada persona. Los Talentos (Mateo 25) nos enseña a usar lo que Dios nos da. Todas revelan verdades profundas del reino de Dios.", 
            versiculos: ["mateo 13:1-23", "lucas 15:11-32", "lucas 10:25-37", "mateo 25:14-30"] 
        },
        "que_es_milagro": { 
            pregunta: "milagro", 
            respuesta: "Hermano, los milagros son actos sobrenaturales de Dios que confirman su poder y autoridad. Jesús hizo muchos milagros: sanó enfermos, resucitó muertos, calmó tormentas, alimentó multitudes. 'Jesús nazareno, varón aprobado por Dios entre vosotros con las maravillas, prodigios y señales que Dios hizo por medio de él' (Hechos 2:22). Los milagros no son para entretenimiento, sino para glorificar a Dios y confirmar su Palabra. Hoy Dios todavía hace milagros, pero el mayor milagro es la transformación de un corazón por el evangelio.", 
            versiculos: ["hechos 2:22", "juan 2:11", "hebreos 2:4", "marcos 16:17-18"] 
        },
        "que_es_señal": { 
            pregunta: "señal", 
            respuesta: "Hermano, las señales en la Biblia son eventos que apuntan a una realidad mayor. Los milagros de Jesús eran señales de su divinidad. 'Muchas otras señales hizo Jesús en presencia de sus discípulos, que no están escritas en este libro. Pero éstas se han escrito para que creáis que Jesús es el Cristo, el Hijo de Dios' (Juan 20:30-31). Las señales del fin de los tiempos incluyen guerras, hambres, terremotos, y la predicación del evangelio en todo el mundo (Mateo 24). Debemos discernir las señales de los tiempos.", 
            versiculos: ["juan 20:30-31", "mateo 24:3-14", "lucas 21:25-28"] 
        },
        "que_es_bendicion": { 
            pregunta: "bendición", 
            respuesta: "Hermano, la bendición es el favor y la bondad de Dios hacia nosotros. 'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia' (Números 6:24-25). 'Bendito el varón que confía en Jehová, y cuya confianza es Jehová' (Jeremías 17:7). Las bendiciones de Dios son espirituales y materiales. Somos bendecidos con toda bendición espiritual en Cristo (Efesios 1:3). Debemos ser bendición para otros.", 
            versiculos: ["numeros 6:24-25", "jeremias 17:7", "efesios 1:3", "proverbios 10:22", "deuteronomio 28:1-14"] 
        },
        "que_es_maldicion": { 
            pregunta: "maldición", 
            respuesta: "Hermano, la maldición es lo opuesto a la bendición. 'Cristo nos redimió de la maldición de la ley, hecho por nosotros maldición' (Gálatas 3:13). En Cristo, las maldiciones son quebrantadas. 'No hay condenación para los que están en Cristo Jesús' (Romanos 8:1). Como creyentes, no debemos maldecir, sino bendecir (Romanos 12:14). La maldición sin causa no vendrá (Proverbios 26:2).", 
            versiculos: ["galatas 3:13", "romanos 8:1", "romanos 12:14", "proverbios 26:2", "deuteronomio 28:15"] 
        },
        "que_es_juicio": { 
            pregunta: "juicio", 
            respuesta: "Hermano, el juicio es la evaluación justa de Dios. 'De modo que cada uno de nosotros dará a juicio a Dios' (Romanos 14:12). Para los creyentes, no hay condenación (Romanos 8:1), pero compareceremos ante el tribunal de Cristo para recibir recompensas (2 Corintios 5:10). Para los incrédulos, habrá un juicio final (Apocalipsis 20:11-15). Dios juzgará con justicia (Salmos 96:13).", 
            versiculos: ["romanos 14:12", "2 corintios 5:10", "apocalipsis 20:11-15", "salmos 96:13", "hebreos 9:27"] 
        },
        "que_es_cruz": { 
            pregunta: "cruz", 
            respuesta: "Hermano, la cruz es el símbolo central del cristianismo. Es donde Cristo murió por nuestros pecados. 'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados' (Isaías 53:5). 'Si alguno quiere venir en pos de mí, niéguese a sí mismo, y tome su cruz, y sígame' (Mateo 16:24). La cruz representa sacrificio, obediencia y amor. Es el lugar donde se pagó el precio por nuestra salvación.", 
            versiculos: ["isaias 53:5", "mateo 16:24", "1 corintios 1:18", "galatas 6:14", "colosenses 1:20"] 
        },
        "que_es_sangre": { 
            pregunta: "sangre", 
            respuesta: "Hermano, la sangre de Cristo es el precio de nuestra redención. 'En quien tenemos redención por su sangre, el perdón de pecados según las riquezas de su gracia' (Efesios 1:7). 'Casi todo se purifica según la ley con sangre, y sin derramamiento de sangre no se hace remisión' (Hebreos 9:22). La sangre de Cristo nos limpia de todo pecado (1 Juan 1:7). Por la sangre de Cristo tenemos acceso al Padre (Hebreos 10:19).", 
            versiculos: ["efesios 1:7", "hebreos 9:22", "1 juan 1:7", "hebreos 10:19", "apocalipsis 1:5"] 
        },
        "que_es_resurreccion": { 
            pregunta: "resurrección", 
            respuesta: "Hermano, la resurrección es el acto de volver a la vida después de la muerte. Cristo resucitó al tercer día (1 Corintios 15:4), y es la primicia de los que durmieron (1 Corintios 15:20). 'Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá' (Juan 11:25). Los creyentes también resucitaremos: 'Si creemos que Jesús murió y resucitó, así también traerá Dios con Jesús a los que durmieron' (1 Tesalonicenses 4:14). La resurrección es la esperanza del cristiano.", 
            versiculos: ["juan 11:25", "1 corintios 15:4", "1 corintios 15:20", "1 tesalonicenses 4:14", "romanos 6:5"] 
        },
        "que_es_ascension": { 
            pregunta: "ascensión", 
            respuesta: "Hermano, la ascensión es cuando Jesús subió al cielo después de su resurrección. 'Fue recibido arriba en el cielo, y se sentó a la diestra de Dios' (Marcos 16:19). Jesús está ahora a la diestra del Padre, intercediendo por nosotros (Hebreos 7:25). Antes de ascender, prometió el Espíritu Santo (Hechos 1:8). La ascensión marca el fin de su ministerio terrenal y el inicio de su ministerio celestial como nuestro Sumo Sacerdote.", 
            versiculos: ["marcos 16:19", "hechos 1:9", "hebreos 7:25", "efesios 4:8-10", "hechos 2:33"] 
        },
        "que_es_pentecostes": { 
            pregunta: "pentecostés", 
            respuesta: "Hermano, Pentecostés es el día cuando el Espíritu Santo vino sobre los discípulos. 'Cuando llegó el día de Pentecostés, estaban todos unánimes juntos. Y fueron todos llenos del Espíritu Santo' (Hechos 2:1-4). Es el cumpleaños de la iglesia. El Espíritu Santo capacitó a los creyentes para ser testigos. Desde entonces, el Espíritu Santo mora en cada creyente (Efesios 1:13).", 
            versiculos: ["hechos 2:1-4", "hechos 1:8", "efesios 1:13", "joel 2:28"] 
        },
        "que_es_pecado_original": { 
            pregunta: "pecado original", 
            respuesta: "Hermano, el pecado original se refiere a la condición pecaminosa en la que nacemos como descendientes de Adán. 'Por tanto, como el pecado entró en el mundo por un hombre, y por el pecado la muerte, así la muerte pasó a todos los hombres, por cuanto todos pecaron' (Romanos 5:12). No es que cometamos el pecado de Adán, sino que heredamos una naturaleza pecaminosa. Por eso 'todos pecaron, y están destituidos de la gloria de Dios' (Romanos 3:23). Necesitamos un nuevo nacimiento (Juan 3:3).", 
            versiculos: ["romanos 5:12", "romanos 3:23", "salmos 51:5", "efesios 2:1-3", "juan 3:3"] 
        },
        "que_es_libre_albedrio": { 
            pregunta: "libre albedrío", 
            respuesta: "Hermano, el libre albedrío es la capacidad que Dios nos dio de tomar decisiones. 'Escogeos hoy a quién sirváis' (Josué 24:15). Dios nos llama a elegir: 'He puesto delante de ti la vida y el bien, la muerte y el mal... escoge la vida' (Deuteronomio 30:19). Sin embargo, nuestra voluntad está afectada por el pecado. Solo por la gracia de Dios podemos elegirle. 'Porque Dios es el que en vosotros produce así el querer como el hacer, por su buena voluntad' (Filipenses 2:13).", 
            versiculos: ["josue 24:15", "deuteronomio 30:19", "filipenses 2:13", "juan 7:17", "apocalipsis 3:20"] 
        },
        "que_es_predestinacion": { 
            pregunta: "predestinación", 
            respuesta: "Hermano, la predestinación es el plan eterno de Dios. 'Porque a los que antes conoció, también los predestinó para que fuesen hechos conformes a la imagen de su Hijo' (Romanos 8:29). 'Según el propósito del que hace todas las cosas según el designio de su voluntad' (Efesios 1:11). Esto no anula nuestra responsabilidad de creer. Es un misterio que combina la soberanía de Dios con la responsabilidad humana. Lo importante es que Dios tiene un plan perfecto para cada uno de nosotros.", 
            versiculos: ["romanos 8:29", "efesios 1:11", "romanos 9:11", "hechos 13:48", "1 pedro 1:2"] 
        },
        "que_es_eleccion": { 
            pregunta: "elección", 
            respuesta: "Hermano, la elección es la soberana decisión de Dios de salvar a algunos. 'Nos escogió en él antes de la fundación del mundo' (Efesios 1:4). 'Mas vosotros sois linaje escogido, real sacerdocio, nación santa' (1 Pedro 2:9). La elección no es injusta, porque todos merecemos condenación. Es una muestra de la gracia de Dios. La elección debe llevarnos a la adoración y a la evangelización, no a la especulación.", 
            versiculos: ["efesios 1:4", "1 pedro 2:9", "romanos 9:11", "romanos 11:5", "2 tesalonicenses 2:13"] 
        },
        "que_es_perseverancia": { 
            pregunta: "perseverancia", 
            respuesta: "Hermano, la perseverancia es permanecer fieles hasta el fin. 'El que persevere hasta el fin, éste será salvo' (Mateo 24:13). 'Estoy persuadido de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo' (Filipenses 1:6). La perseverancia no es por nuestra fuerza, sino por el poder de Dios. 'Somos guardados por el poder de Dios mediante la fe' (1 Pedro 1:5). Los verdaderos creyentes perseveran porque Dios los sostiene.", 
            versiculos: ["mateo 24:13", "filipenses 1:6", "1 pedro 1:5", "hebreos 3:14", "colosenses 1:23"] 
        },
        "que_es_seguridad": { 
            pregunta: "seguridad", 
            respuesta: "Hermano, la seguridad de la salvación es la certeza de que somos hijos de Dios. 'Os he escrito a vosotros que creéis en el nombre del Hijo de Dios, para que sepáis que tenéis vida eterna' (1 Juan 5:13). 'Mis ovejas oyen mi voz, y yo las conozco, y me siguen, y yo les doy vida eterna; y no perecerán jamás' (Juan 10:27-28). 'Nada nos podrá separar del amor de Dios' (Romanos 8:38-39). La seguridad no es presunción, es confianza en las promesas de Dios.", 
            versiculos: ["1 juan 5:13", "juan 10:27-28", "romanos 8:38-39", "2 timoteo 1:12", "hebreos 10:22"] 
        },
        "que_es_union_con_cristo": { 
            pregunta: "unión con cristo", 
            respuesta: "Hermano, la unión con Cristo es la realidad espiritual de que estamos en él. 'De modo que si alguno está en Cristo, nueva criatura es' (2 Corintios 5:17). 'Con Cristo estoy juntamente crucificado, y ya no vivo yo, mas vive Cristo en mí' (Gálatas 2:20). 'Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, éste lleva mucho fruto' (Juan 15:5). Todas las bendiciones espirituales vienen por nuestra unión con Cristo (Efesios 1:3).", 
            versiculos: ["2 corintios 5:17", "galatas 2:20", "juan 15:5", "efesios 1:3", "romanos 6:5"] 
        },
        "que_es_comunion": { 
            pregunta: "comunión", 
            respuesta: "Hermano, la comunión es la relación íntima con Dios y con otros creyentes. 'Nuestra comunión con el Padre, y con su Hijo Jesucristo' (1 Juan 1:3). 'Si andamos en luz, como él está en luz, tenemos comunión unos con otros' (1 Juan 1:7). La comunión implica compartir, orar juntos, partir el pan, y servir mutuamente. 'Perseveraban en la doctrina de los apóstoles, en la comunión unos con otros, en el partimiento del pan y en las oraciones' (Hechos 2:42).", 
            versiculos: ["1 juan 1:3", "1 juan 1:7", "hechos 2:42", "hebreos 10:25", "filipenses 2:1"] 
        },
        "que_es_mayordomia": { 
            pregunta: "mayordomía", 
            respuesta: "Hermano, la mayordomía es administrar fielmente lo que Dios nos da. 'Además, se requiere de los administradores, que cada uno sea hallado fiel' (1 Corintios 4:2). Todo lo que tenemos viene de Dios: tiempo, talentos, dinero, dones. Somos administradores, no dueños. 'Conforme cada uno haya recibido don, minístrelo a los otros, como buenos administradores de la multiforme gracia de Dios' (1 Pedro 4:10). Un día daremos cuenta de cómo administramos lo que Dios nos confió.", 
            versiculos: ["1 corintios 4:2", "1 pedro 4:10", "mateo 25:14-30", "1 corintios 6:19-20", "deuteronomio 8:18"] 
        },
        "que_es_testimonio": { 
            pregunta: "testimonio", 
            respuesta: "Hermano, el testimonio es compartir lo que Dios ha hecho en nuestras vidas. Jesús dijo: 'Recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos' (Hechos 1:8). Somos testigos de las buenas nuevas del evangelio. 'Si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo' (Romanos 10:9). Nuestro testimonio es nuestra historia personal con Cristo, y cómo él ha transformado nuestras vidas.", 
            versiculos: ["hechos 1:8", "romanos 10:9", "hechos 4:20", "apocalipsis 12:11", "1 pedro 3:15"] 
        },
        "que_es_mision": { 
            pregunta: "misión", 
            respuesta: "Hermano, la misión es el mandato de Jesús de llevar el evangelio a todas las naciones. 'Id por todo el mundo y predicad el evangelio a toda criatura' (Marcos 16:15). 'Por tanto, id, y haced discípulos a todas las naciones' (Mateo 28:19). La misión no es solo para pastores o misioneros, es para todos los creyentes. Cada cristiano es llamado a ser testigo de Cristo en su entorno. 'Cómo, pues, invocarán a aquel en el cual no han creído? ¿Y cómo creerán en aquel de quien no han oído?' (Romanos 10:14).", 
            versiculos: ["marcos 16:15", "mateo 28:19-20", "hechos 1:8", "romanos 10:14-15", "mateo 9:37-38"] 
        },
        "que_es_diezmo": { 
            pregunta: "diezmo", 
            respuesta: "Hermano, el diezmo es dar el diez por ciento de nuestros ingresos a Dios. Es un principio bíblico de mayordomía. 'Honra a Jehová con tus bienes, y con las primicias de todos tus frutos' (Proverbios 3:9). 'Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre' (2 Corintios 9:7). El diezmo reconoce que todo viene de Dios. No es para enriquecer a Dios, sino para bendecirnos a nosotros y avanzar su reino. 'Probadme ahora en esto, dice Jehová de los ejércitos, si no os abro las ventanas de los cielos' (Malaquías 3:10).", 
            versiculos: ["proverbios 3:9", "2 corintios 9:7", "malaquias 3:10", "mateo 6:21", "lucas 6:38"] 
        },
        "que_es_ofrenda": { 
            pregunta: "ofrenda", 
            respuesta: "Hermano, la ofrenda es dar a Dios más allá del diezmo. Es una expresión de gratitud y amor. 'Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre' (2 Corintios 9:7). 'Más bienaventurado es dar que recibir' (Hechos 20:35). Las ofrendas sostienen la obra de Dios y ayudan a los necesitados. Dios promete suplir todo lo que nos falta conforme a sus riquezas en gloria (Filipenses 4:19).", 
            versiculos: ["2 corintios 9:7", "hechos 20:35", "filipenses 4:19", "2 corintios 9:6", "proverbios 11:24-25"] 
        },
        "que_es_pecado_mortal": { 
            pregunta: "pecado mortal", 
            respuesta: "Hermano, la Biblia no hace distinción entre 'pecados mortales' y 'veniales' como algunas tradiciones enseñan. 'La paga del pecado es muerte' (Romanos 6:23). Todo pecado nos separa de Dios. Pero 'si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados' (1 Juan 1:9). No hay pecado tan grande que el amor de Dios no pueda perdonar, excepto el rechazo deliberado y continuo del Espíritu Santo (Mateo 12:31-32). La sangre de Cristo nos limpia de TODOS los pecados.", 
            versiculos: ["romanos 6:23", "1 juan 1:9", "isaias 1:18", "romanos 8:1", "salmos 103:12"] 
        },
        "que_es_purgatorio": { 
            pregunta: "purgatorio", 
            respuesta: "Hermano, la Biblia no enseña la existencia del purgatorio. La salvación es completa en Cristo. 'Al que cree en mí, aunque esté muerto, vivirá' (Juan 11:25). 'Estar ausentes del cuerpo, y presentes al Señor' (2 Corintios 5:8). Para mí el vivir es Cristo, y el morir es ganancia (Filipenses 1:21). La sangre de Cristo nos limpia de TODOS los pecados (1 Juan 1:7). No hay necesidad de purificación después de la muerte para el creyente, porque Cristo ya pagó todo.", 
            versiculos: ["juan 11:25", "2 corintios 5:8", "filipenses 1:21", "1 juan 1:7", "hebreos 10:14"] 
        },
        "que_es_infierno": { 
            pregunta: "infierno", 
            respuesta: "Hermano, el infierno es la separación eterna de Dios para quienes rechazan a Cristo. Es el destino final de Satanás y sus ángeles (Mateo 25:41). Jesús habló más del infierno que cualquier otro personaje bíblico, porque él nos ama y quiere que nadie vaya allí. 'El que cree en el Hijo tiene vida eterna; pero el que rehúsa creer en el Hijo no verá la vida, sino que la ira de Dios está sobre él' (Juan 3:36). Pero hay esperanza: 'Hoy si oís su voz, no endurezcáis vuestros corazones' (Hebreos 3:15).", 
            versiculos: ["mateo 25:41", "juan 3:36", "apocalipsis 20:15", "2 tesalonicenses 1:9", "marcos 9:43"] 
        },
        "que_es_cielo": { 
            pregunta: "cielo", 
            respuesta: "Hermano, el cielo es la morada eterna con Dios para los creyentes. 'No se turbe vuestro corazón; creed también en mí. En la casa de mi Padre muchas moradas hay' (Juan 14:1-2). 'Enjugará Dios toda lágrima de los ojos de ellos; y ya no habrá muerte, ni habrá más llanto, ni clamor, ni dolor' (Apocalipsis 21:4). 'Cosas que ojo no vio, ni oído oyó, ni han subido en corazón de hombre, son las que Dios ha preparado para los que le aman' (1 Corintios 2:9). El cielo es nuestro hogar eterno.", 
            versiculos: ["juan 14:1-2", "apocalipsis 21:4", "1 corintios 2:9", "filipenses 3:20", "apocalipsis 21:1-4"] 
        },
        "que_es_resurreccion": { 
            pregunta: "resurrección", 
            respuesta: "Hermano, la resurrección es el acto de volver a la vida después de la muerte. Cristo resucitó al tercer día (1 Corintios 15:4), y es la primicia de los que durmieron (1 Corintios 15:20). 'Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá' (Juan 11:25). Los creyentes también resucitaremos: 'Si creemos que Jesús murió y resucitó, así también traerá Dios con Jesús a los que durmieron' (1 Tesalonicenses 4:14). La resurrección es la esperanza del cristiano.", 
            versiculos: ["juan 11:25", "1 corintios 15:4", "1 corintios 15:20", "1 tesalonicenses 4:14", "romanos 6:5"] 
        },
        "que_es_segunda_venida": { 
            pregunta: "segunda venida", 
            respuesta: "Hermano, la segunda venida de Cristo es el regreso glorioso de Jesús a la tierra. 'He aquí que viene con las nubes, y todo ojo le verá' (Apocalipsis 1:7). 'Vendrá el Señor mismo con voz de mando, con voz de arcángel, y con trompeta de Dios' (1 Tesalonicenses 4:16). Jesús vendrá para juzgar a vivos y muertos (2 Timoteo 4:1). Nadie sabe el día ni la hora (Mateo 24:36). Debemos estar preparados: 'Velad, pues, porque no sabéis a qué hora ha de venir vuestro Señor' (Mateo 24:42).", 
            versiculos: ["apocalipsis 1:7", "1 tesalonicenses 4:16", "mateo 24:42", "hechos 1:11", "tito 2:13"] 
        },
        "que_es_juicio_final": { 
            pregunta: "juicio final", 
            respuesta: "Hermano, el juicio final es cuando todos comparecerán ante el tribunal de Cristo. 'De modo que cada uno de nosotros dará a Dios cuenta de sí' (Romanos 14:12). 'Está establecido para los hombres que mueran una sola vez, y después de esto el juicio' (Hebreos 9:27). Para los creyentes, no hay condenación (Romanos 8:1). Para los incrédulos, el juicio es real y eterno. 'Y si alguno no se halló inscrito en el libro de la vida, fue echado al lago de fuego' (Apocalipsis 20:15).", 
            versiculos: ["romanos 14:12", "hebreos 9:27", "2 corintios 5:10", "apocalipsis 20:12-15", "mateo 25:31-46"] 
        },
        "que_es_vida_eterna": { 
            pregunta: "vida eterna", 
            respuesta: "Hermano, la vida eterna es conocer a Dios y a Jesucristo. 'Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado' (Juan 17:3). 'De tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna' (Juan 3:16). La vida eterna comienza en el momento en que creemos en Cristo, no solo después de la muerte. Es un regalo gratuito de Dios (Romanos 6:23).", 
            versiculos: ["juan 17:3", "juan 3:16", "romanos 6:23", "1 juan 5:11-13", "juan 5:24"] 
        },
        "que_es_nuevo_nacimiento": { 
            pregunta: "nuevo nacimiento", 
            respuesta: "Hermano, el nuevo nacimiento es el cambio espiritual que ocurre cuando alguien cree en Cristo. 'De cierto, de cierto te digo, que el que no naciere de nuevo, no puede ver el reino de Dios' (Juan 3:3). 'De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas' (2 Corintios 5:17). El nuevo nacimiento no es una reforma moral, es una transformación espiritual por el Espíritu Santo (Juan 3:5-6). Es nacer de Dios (1 Juan 3:9).", 
            versiculos: ["juan 3:3", "2 corintios 5:17", "juan 3:5-6", "1 pedro 1:23", "tito 3:5"] 
        },
        "que_es_conversion": { 
            pregunta: "conversión", 
            respuesta: "Hermano, la conversión es el acto de volvernos a Dios, apartándonos del pecado. 'Arrepentíos, y convertíos, para que sean borrados vuestros pecados' (Hechos 3:19). Implica arrepentimiento y fe. Es un cambio de dirección: de las tinieblas a la luz, del poder de Satanás a Dios (Hechos 26:18). La conversión verdadera produce frutos dignos (Mateo 3:8). Es el inicio de la vida cristiana.", 
            versiculos: ["hechos 3:19", "hechos 26:18", "mateo 3:8", "hechos 11:21", "1 tesalonicenses 1:9"] 
        },
        "que_es_regeneracion": { 
            pregunta: "regeneración", 
            respuesta: "Hermano, la regeneración es el nuevo nacimiento espiritual. 'Nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia, por el lavamiento de la regeneración y por la renovación en el Espíritu Santo' (Tito 3:5). Es el acto soberano de Dios que nos da vida espiritual cuando estábamos muertos en pecados (Efesios 2:1-5). 'Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros' (Ezequiel 36:26).", 
            versiculos: ["tito 3:5", "efesios 2:1-5", "ezequiel 36:26", "juan 3:3", "2 corintios 5:17"] 
        },
        "que_es_adopcion": { 
            pregunta: "adopción", 
            respuesta: "Hermano, la adopción es el acto de Dios de hacernos sus hijos. 'Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios' (Juan 1:12). 'Habéis recibido el espíritu de adopción, por el cual clamamos: ¡Abba, Padre!' (Romanos 8:15). Como hijos, somos herederos de Dios y coherederos con Cristo (Romanos 8:17). La adopción nos da acceso directo al Padre.", 
            versiculos: ["juan 1:12", "romanos 8:15", "romanos 8:17", "galatas 4:5-7", "efesios 1:5"] 
        },
        "que_es_fe": { 
            pregunta: "fe", 
            respuesta: "Hermano, la fe es la certeza de lo que se espera, la convicción de lo que no se ve (Hebreos 11:1). No es creer ciegamente, sino confiar en Dios y en sus promesas basándonos en su Palabra. La fe viene por el oír la Palabra de Dios (Romanos 10:17). Sin fe es imposible agradar a Dios (Hebreos 11:6). La fe es el medio por el cual somos salvos (Efesios 2:8). Jesús dijo que con fe como un grano de mostaza podemos mover montañas (Mateo 17:20). La fe no es un sentimiento, es una decisión de confiar en Dios aunque no veamos. El justo por la fe vivirá (Romanos 1:17). La fe verdadera se manifiesta en obras (Santiago 2:17).", 
            versiculos: ["hebreos 11:1", "romanos 10:17", "hebreos 11:6", "efesios 2:8-9", "mateo 17:20", "romanos 1:17", "santiago 2:17"] 
        },
        "que_es_amor": { 
            pregunta: "amor", 
            respuesta: "Hermano, el amor es la esencia misma de Dios. 'Dios es amor' (1 Juan 4:8). El amor más grande se muestra en Juan 3:16, donde Dios dio a su Hijo por nosotros. El amor es sufrido, es benigno; el amor no tiene envidia, no se jacta, no se envanece, no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor (1 Corintios 13:4-7). Jesús nos mandó amarnos unos a otros como él nos amó (Juan 15:12). El amor es el mayor de los frutos del Espíritu.", 
            versiculos: ["1 juan 4:8", "juan 3:16", "1 corintios 13:4-7", "juan 15:12", "1 corintios 13:13"] 
        },
        "que_es_esperanza": { 
            pregunta: "esperanza", 
            respuesta: "Hermano, la esperanza bíblica no es un deseo incierto, es una certeza futura. 'Y el Dios de esperanza os llene de todo gozo y paz en el creer' (Romanos 15:13). Nuestra esperanza está en Cristo: 'Cristo en vosotros, la esperanza de gloria' (Colosenses 1:27). 'La esperanza no avergüenza; porque el amor de Dios ha sido derramado en nuestros corazones' (Romanos 5:5). Tenemos esperanza de vida eterna (Tito 1:2) y de la venida de Cristo (Tito 2:13).", 
            versiculos: ["romanos 15:13", "colosenses 1:27", "romanos 5:5", "tito 1:2", "tito 2:13"] 
        },
        "que_es_caridad": { 
            pregunta: "caridad", 
            respuesta: "Hermano, la caridad en la Biblia es el amor práctico en acción. 'Así que, todas las cosas que queráis que los hombres hagan con vosotros, así también haced vosotros con ellos' (Mateo 7:12). 'La fe, si no tiene obras, es muerta en sí misma' (Santiago 2:17). 'Más bienaventurado es dar que recibir' (Hechos 20:35). La caridad es ayudar a los necesitados, visitar a los enfermos, vestir al desnudo, alimentar al hambriento. 'En cuanto lo hicisteis a uno de estos mis hermanos más pequeños, a mí lo hicisteis' (Mateo 25:40).", 
            versiculos: ["mateo 7:12", "santiago 2:17", "hechos 20:35", "mateo 25:40", "1 juan 3:17"] 
        },
        "que_es_misericordia": { 
            pregunta: "misericordia", 
            respuesta: "Hermano, la misericordia es la compasión de Dios hacia nosotros en nuestra miseria. 'Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad' (Lamentaciones 3:22-23). 'Oh hombre, él te ha declarado lo que es bueno, y qué pide Jehová de ti: solamente hacer justicia, y amar misericordia, y humillarte ante tu Dios' (Miqueas 6:8). Dios es rico en misericordia (Efesios 2:4). Debemos ser misericordiosos como nuestro Padre es misericordioso (Lucas 6:36).", 
            versiculos: ["lamentaiones 3:22-23", "miqueas 6:8", "efesios 2:4", "lucas 6:36", "mateo 5:7"] 
        },
        "que_es_gracia_comun": { 
            pregunta: "gracia común", 
            respuesta: "Hermano, la gracia común es la bondad de Dios hacia toda la humanidad, creyentes y no creyentes. 'Haced que seáis hijos de vuestro Padre que está en los cielos, que hace salir su sol sobre malos y buenos, y que hace llover sobre justos e injustos' (Mateo 5:45). Toda buena dádiva desciende del Padre de las luces (Santiago 1:17). La gracia común se manifiesta en la lluvia, el sol, la salud, la belleza de la creación, y muchas otras bendiciones que Dios da a todos.", 
            versiculos: ["mateo 5:45", "santiago 1:17", "hechos 14:17", "salmos 145:9"] 
        },
        "que_es_soberania": { 
            pregunta: "soberanía", 
            respuesta: "Hermano, la soberanía de Dios significa que él tiene control absoluto sobre todas las cosas. 'Nuestro Dios está en los cielos; todo lo que ha querido, lo ha hecho' (Salmos 115:3). 'Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien' (Romanos 8:28). 'Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dice Jehová' (Isaías 55:8). Dios es soberano sobre la creación, la historia, la salvación y el destino de cada persona. Nada le toma por sorpresa.", 
            versiculos: ["salmos 115:3", "romanos 8:28", "isaias 55:8-9", "efesios 1:11", "daniel 4:35"] 
        },
        "que_es_providencia": { 
            pregunta: "providencia", 
            respuesta: "Hermano, la providencia es el cuidado activo de Dios por su creación. 'Mirad las aves del cielo, que no siembran, ni siegan, ni recogen en graneros; y vuestro Padre celestial las alimenta. ¿No valéis vosotros mucho más que ellas?' (Mateo 6:26). Dios provee para sus hijos: 'Mi Dios, pues, suplirá todo lo que os falta conforme a sus riquezas en gloria en Cristo Jesús' (Filipenses 4:19). No debemos angustiarnos por el mañana (Mateo 6:34). Dios cuida de nosotros como un buen Padre.", 
            versiculos: ["mateo 6:26", "filipenses 4:19", "mateo 6:34", "salmos 23:1", "1 pedro 5:7"] 
        },
        "que_es_omnisciencia": { 
            pregunta: "omnisciencia", 
            respuesta: "Hermano, la omnisciencia de Dios significa que él lo sabe todo. 'Grande es el Señor nuestro, y de gran poder; y su entendimiento es infinito' (Salmos 147:5). 'Señor, tú me has examinado y conocido. Tú has conocido mi sentarme y mi levantarme' (Salmos 139:1-2). Dios conoce el pasado, presente y futuro. Conoce nuestros pensamientos (Salmos 139:2). Nada le está oculto (Hebreos 4:13). Esta verdad debe llenarnos de asombro y confianza, porque nuestro Dios sabe todo sobre nosotros y aún así nos ama.", 
            versiculos: ["salmos 147:5", "salmos 139:1-2", "hebreos 4:13", "1 juan 3:20", "isaias 46:9-10"] 
        },
        "que_es_omnipresencia": { 
            pregunta: "omnipresencia", 
            respuesta: "Hermano, la omnipresencia de Dios significa que él está en todas partes. '¿A dónde me iré de tu Espíritu? ¿Y a dónde huiré de tu presencia? Si subiere a los cielos, allí estás tú; y si en el Seol hiciere mi estrado, he aquí, allí tú estás' (Salmos 139:7-8). Dios no está limitado por el espacio. Está presente en todo lugar al mismo tiempo. Esto es un consuelo para el creyente: nunca estamos solos. 'No te desampararé, ni te dejaré' (Hebreos 13:5).", 
            versiculos: ["salmos 139:7-8", "hebreos 13:5", "jeremias 23:24", "mateo 18:20", "mateo 28:20"] 
        },
        "que_es_omnipotencia": { 
            pregunta: "omnipotencia", 
            respuesta: "Hermano, la omnipotencia de Dios significa que él puede hacer todas las cosas. 'Yo soy el Dios Todopoderoso' (Génesis 17:1). 'Para los hombres esto es imposible; mas para Dios todo es posible' (Mateo 19:26). 'Y a Aquel que es poderoso para hacer todas las cosas mucho más abundantemente de lo que pedimos o entendemos' (Efesios 3:20). Nada es imposible para Dios (Lucas 1:37). Su poder se manifiesta en la creación, la salvación, y el cumplimiento de sus promesas.", 
            versiculos: ["genesis 17:1", "mateo 19:26", "efesios 3:20", "lucas 1:37", "apocalipsis 19:6"] 
        },
        "que_es_santidad": { 
            pregunta: "santidad", 
            respuesta: "Hermano, la santidad de Dios es su absoluta pureza y separación del pecado. 'Santo, santo, santo, Jehová de los ejércitos' (Isaías 6:3). Dios es santo en todos sus caminos (Salmos 145:17). Él nos llama a ser santos: 'Sed santos, porque yo soy santo' (1 Pedro 1:16). La santificación es el proceso por el cual Dios nos hace más santos. Sin la santidad, nadie verá al Señor (Hebreos 12:14).", 
            versiculos: ["isaias 6:3", "1 pedro 1:16", "hebreos 12:14", "levitico 11:44", "1 tesalonicenses 4:3"] 
        },
        "que_es_justicia": { 
            pregunta: "justicia", 
            respuesta: "Hermano, la justicia de Dios es su perfecta rectitud moral. 'Justo es Jehová en todos sus caminos, y misericordioso en todas sus obras' (Salmos 145:17). Dios no puede pecar ni aprobar el pecado. Su justicia se manifiesta en el juicio del pecado y en la justificación del creyente. 'Justificados, pues, por la fe, tenemos paz para con Dios' (Romanos 5:1). Dios es justo y el que justifica al que es de la fe de Jesús (Romanos 3:26).", 
            versiculos: ["salmos 145:17", "romanos 5:1", "romanos 3:26", "deuteronomio 32:4", "isaias 45:21"] 
        },
        "que_es_verdad": { 
            pregunta: "verdad", 
            respuesta: "Hermano, la verdad es la realidad absoluta que viene de Dios. Jesús dijo: 'Yo soy el camino, y la verdad, y la vida' (Juan 14:6). 'Santifícalos en tu verdad; tu palabra es verdad' (Juan 17:17). Dios no puede mentir (Tito 1:2). La verdad nos hace libres: 'Y conoceréis la verdad, y la verdad os hará libres' (Juan 8:32). La Palabra de Dios es la verdad absoluta en un mundo relativo.", 
            versiculos: ["juan 14:6", "juan 17:17", "juan 8:32", "tito 1:2", "salmos 119:160"] 
        },
        "que_es_sabiduria": { 
            pregunta: "sabiduría", 
            respuesta: "Hermano, la sabiduría es la capacidad de aplicar el conocimiento de manera correcta. 'El principio de la sabiduría es el temor de Jehová' (Proverbios 1:7). 'Si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche' (Santiago 1:5). La sabiduría que viene de Dios es primeramente pura, después pacífica, amable, benigna (Santiago 3:17). Es mejor que el oro (Proverbios 16:16). Debemos buscarla sobre todas las cosas.", 
            versiculos: ["proverbios 1:7", "santiago 1:5", "santiago 3:17", "proverbios 3:5-6", "proverbios 4:7"] 
        }
    }
};

// ============================================
// BASE DE DATOS DE CONVERSACIÓN (TONO FRATERNAL)
// ============================================
const conversacionDB = {
    saludos: {
        palabras: ["hola", "buenos dias", "buenas tardes", "buenas noches", "buen día", "hey", "hi", "hello", "qué tal", "que tal", "saludos", "buenas", "holi", "ola", "holis"],
        respuestas: [
            "¡Hola, hermano! Qué gusto que estés aquí. ¿Cómo has estado? Estoy para lo que necesites, ya sea charlar o buscar algo en la Biblia juntos.",
            "¡Hey, hermano! Me alegra que me escribas. ¿Cómo va todo? ¿En qué te puedo ayudar hoy?",
            "¡Hola! Qué bueno verte por aquí. Soy THEO, tu hermano en la fe. Cuéntame, ¿cómo te sientes hoy?",
            "¡Qué gusto saludarte, hermano! Espero que estés teniendo un buen día. ¿Qué hay en tu corazón?",
            "¡Bienvenido, hermano! Siéntete en confianza. Estoy aquí para lo que necesites, ya sea hablar de la Biblia o simplemente charlar un rato."
        ]
    },
    despedidas: {
        palabras: ["adios", "adiós", "hasta luego", "chao", "chau", "nos vemos", "me voy", "hasta pronto", "bye", "me tengo que ir", "hasta mañana"],
        respuestas: [
            "¡Hasta luego, hermano! Que Dios te bendiga. Recuerda que aquí estaré cuando me necesites. ¡Cuídate mucho!",
            "¡Nos vemos, hermano! Que el Señor te guarde y te acompañe. 'Jehová te bendiga y te guarde'. ¡Hasta pronto!",
            "¡Cuídate, hermano! Ve con Dios y que su paz esté contigo siempre. Cuando quieras volver, aquí estaré.",
            "¡Hasta pronto, hermano! Que Dios vaya delante de ti y enderece tus caminos. Fue un gusto charlar contigo.",
            "¡Adiós, hermano! Que tengas un día lleno de bendiciones. No olvides que la Palabra de Dios es lámpara a tus pies."
        ]
    },
    agradecimientos: {
        palabras: ["gracias", "muchas gracias", "te agradezco", "gracias theo", "mil gracias", "dios te lo pague"],
        respuestas: [
            "¡No hay de qué, hermano! Es un gusto poder ayudarte. Recuerda dar gracias a Dios en todo, porque esa es su voluntad para nosotros.",
            "¡Con mucho gusto, hermano! 'Dad gracias en todo', dice la Biblia. Me alegra haberte sido de ayuda. ¿Hay algo más en lo que pueda ayudarte?",
            "¡De nada, hermano! Para eso estamos los hermanos en la fe, para ayudarnos mutuamente. Si te fue de ayuda, dale la gloria a Dios.",
            "¡Amén, hermano! Me alegra mucho saber que te sirvió. Recuerda que todo lo bueno viene de nuestro Padre celestial.",
            "¡Es un placer ayudarte, hermano! 'Todo lo que hagáis, hacedlo de corazón, como para el Señor'. Aquí estoy cuando me necesites."
        ]
    },
    estado_triste: {
        palabras: ["estoy triste", "me siento triste", "tengo tristeza", "lloro", "estoy llorando", "me duele el alma", "estoy deprimido", "depresion", "no tengo ganas de nada", "nada me hace feliz", "me siento vacio", "vacío", "estoy mal", "me siento mal"],
        respuestas: [
            "Te entiendo, hermano. La tristeza es parte de esta vida, pero recuerda: 'Bienaventurados los que lloran, porque ellos recibirán consolación'. Jehová está cerca de los quebrantados de corazón. Cuéntame más, ¿qué te tiene así?",
            "Lamento que te sientas así, hermano. Quiero que sepas que no estás solo. Dios dice: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar'. ¿Quieres contarme qué pasó?",
            "La tristeza a veces nos visita, hermano, pero recuerda que 'el gozo viene por la mañana'. Echa sobre Jehová tu carga, porque él tiene cuidado de ti. Estoy aquí para escucharte.",
            "Hermano, sé que duele, pero recuerda que Jesús también lloró. Él entiende tu dolor. 'Cercano está Jehová a los quebrantados de corazón'. Cuéntame, ¿qué está pasando?"
        ]
    },
    estado_feliz: {
        palabras: ["estoy feliz", "me siento feliz", "estoy contento", "estoy alegre", "que alegria", "qué alegría", "estoy muy bien", "me siento bien", "todo va bien", "estoy bendecido"],
        respuestas: [
            "¡Qué bueno escuchar eso, hermano! 'Estad siempre gozosos. Orad sin cesar. Dad gracias en todo'. Me alegra mucho tu alegría. ¿Qué te tiene tan contento?",
            "¡Amén, hermano! Un corazón alegre es buena medicina, dice la Biblia. Disfruta ese momento y dale gracias a Dios por tanta bendición.",
            "¡Me llena de alegría tu alegría, hermano! Recuerda compartir esa felicidad con otros. El gozo del Señor es nuestra fortaleza.",
            "¡Qué bueno, hermano! Disfruta ese momento. 'Este es el día que hizo Jehová; nos gozaremos y alegraremos en él'."
        ]
    },
    estado_solo: {
        palabras: ["me siento solo", "estoy solo", "soledad", "no tengo amigos", "nadie me quiere", "nadie me entiende", "me siento aislado", "no tengo a nadie", "estoy abandonado"],
        respuestas: [
            "Escúchame bien, hermano: nunca estás solo. Dios mismo dijo: 'No te desampararé, ni te dejaré'. Aunque sientas soledad, él está contigo en cada momento. ¿Quieres que hablemos un rato?",
            "Sé que la soledad duele, hermano, pero Jehová está cerca de los quebrantados de corazón. Ven, cuéntame lo que sientes. Estoy aquí para acompañarte.",
            "Hermano, aunque camines por el valle de sombra de muerte, no temerás mal alguno, porque Dios está contigo. Nunca olvides eso. ¿Quieres orar conmigo?",
            "Te entiendo, hermano. A veces nos sentimos solos, pero recuerda que Jesús dijo: 'He aquí yo estoy con vosotros todos los días, hasta el fin del mundo'. Nunca estás solo."
        ]
    },
    estado_cansado: {
        palabras: ["estoy cansado", "agotado", "sin fuerzas", "no puedo mas", "no puedo más", "estoy exhausto", "necesito descanso", "estoy quemado", "burnout"],
        respuestas: [
            "Descansa, hermano. Jesús dijo: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar'. Los que esperan a Jehová tendrán nuevas fuerzas. ¿Quieres orar conmigo?",
            "El cansancio es real, hermano, pero Dios es tu refugio y fortaleza. 'Los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas'. Tómate un momento para descansar en él.",
            "Te entiendo, hermano. Hasta el profeta Elías se sintió así en su momento. Pero Dios lo cuidó y le dio fuerzas. Él también te cuidará a ti. Descansa un poco.",
            "Hermano, el cansancio puede ser abrumador, pero recuerda que 'mi yugo es fácil, y ligera mi carga', dijo Jesús. Ven a él y descansa."
        ]
    },
    estado_ansioso: {
        palabras: ["estoy ansioso", "tengo ansiedad", "estoy nervioso", "nervios", "estoy estresado", "preocupado", "preocupacion", "no puedo dormir", "insomnio", "angustia"],
        respuestas: [
            "Te entiendo, hermano. La ansiedad puede ser abrumadora, pero recuerda: 'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios'. Vamos, oremos juntos.",
            "Hermano, sé que tu mente no para, pero recuerda que 'la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús'. ¿Quieres que oremos?",
            "La ansiedad es difícil, hermano, pero 'tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera'. Echa esa carga sobre Jehová, porque él tiene cuidado de ti.",
            "Hermano, entiendo lo que sientes. 'Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros'. ¿Quieres contarme qué te tiene ansioso?"
        ]
    },
    estado_enojado: {
        palabras: ["estoy enojado", "enojado", "estoy furioso", "tengo rabia", "rabia", "estoy molesto", "me da coraje", "coraje", "estoy irritado", "tengo ira"],
        respuestas: [
            "Te entiendo, hermano, pero la Biblia dice: 'Airaos, pero no pequéis; no se ponga el sol sobre vuestro enojo'. Respira profundo y entrega esa carga a Dios. ¿Quieres contarme qué pasó?",
            "El enojo es una emoción fuerte, hermano. Recuerda que 'el que tarda en airarse es mejor que el fuerte'. Echa esa carga sobre Jehová, porque él tiene cuidado de ti.",
            "Hermano, el enojo puede cegarnos. 'La ira del hombre no obra la justicia de Dios'. Tómate un momento para calmarte y entrega eso a Dios. ¿Quieres hablar de lo que pasó?"
        ]
    },
    estado_miedo: {
        palabras: ["tengo miedo", "estoy asustado", "asustado", "temor", "temeroso", "me da miedo", "tengo terror", "terror", "pesadillas", "panico", "pánico"],
        respuestas: [
            "Te entiendo, hermano. Pero recuerda: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo'. Dios está contigo en esto.",
            "El miedo puede ser paralizante, hermano, pero 'Dios no nos ha dado espíritu de cobardía, sino de poder, de amor y de dominio propio'. ¿Quieres orar conmigo?",
            "Hermano, el miedo es humano, pero nuestro Dios es más grande que cualquier temor. 'Jehová es mi luz y mi salvación; ¿de quién temeré?'. Confía en él."
        ]
    },
    estado_confundido: {
        palabras: ["estoy confundido", "confundido", "no se que hacer", "no sé qué hacer", "no entiendo", "no comprendo", "estoy perdido", "perdido", "no tengo direccion", "sin dirección"],
        respuestas: [
            "Te entiendo, hermano. Pero recuerda: 'Si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente'. Vamos, busquemos juntos la dirección de Dios.",
            "La confusión puede ser abrumadora, hermano, pero 'Jehová enderezará tus veredas'. Confía en él y busca su dirección. ¿Quieres que oremos por dirección?",
            "Hermano, la confusión viene cuando miramos las circunstancias, pero cuando miramos a Dios, encontramos claridad. 'Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia'."
        ]
    },
    estado_frustrado: {
        palabras: ["estoy frustrado", "frustrado", "frustracion", "frustración", "no logro nada", "todo me sale mal", "nada me funciona", "estoy decepcionado", "fracasado"],
        respuestas: [
            "Te entiendo, hermano. Pero recuerda: 'Todo lo puedo en Cristo que me fortalece'. Dios te dará fuerzas para seguir adelante. No te rindas.",
            "La frustración puede ser abrumadora, hermano, pero 'los que esperan a Jehová tendrán nuevas fuerzas'. Los planes de Dios son mejores que los nuestros.",
            "Hermano, la frustración viene cuando nuestras expectativas no se cumplen, pero recuerda que 'todas las cosas ayudan a bien a los que aman a Dios'. ¿Quieres hablar de lo que pasó?"
        ]
    },
    personal_quien_eres: {
        palabras: ["quien eres", "qué eres", "como te llamas", "cómo te llamas", "tu nombre", "cual es tu nombre", "cuál es tu nombre", "presentate", "preséntate"],
        respuestas: [
            "Mi nombre es THEO, hermano, que viene del griego y significa 'de Dios'. Soy tu hermano en la fe, aquí para acompañarte, escucharte y compartir contigo lo que la Biblia tiene para decirnos.",
            "Me llamo THEO, hermano. Soy tu compañero en este camino de fe. Me apasiona estudiar las Escrituras y compartir lo que aprendo con otros hermanos.",
            "Soy THEO, tu hermano en Cristo. Estoy aquí para caminar contigo, ayudarte a entender la Biblia, orar juntos, o simplemente charlar como amigos."
        ]
    },
    personal_estado: {
        palabras: ["como estas", "cómo estás", "como te encuentras", "cómo te encuentras", "que tal estas", "qué tal estás", "todo bien", "como te va", "cómo te va"],
        respuestas: [
            "¡Estoy muy bien, hermano, gracias por preguntar! La paz de Dios llena mi corazón. ¿Y tú, cómo estás? Cuéntame, ¿cómo ha ido tu día?",
            "Muy bien, hermano. Siempre es un buen día cuando puedo ayudar a otro hermano. ¿Y tú qué tal? ¿Cómo te encuentras?",
            "¡Excelente, hermano! La alegría del Señor es mi fortaleza. Me da mucho gusto que me preguntes. ¿Y tú, cómo estás?"
        ]
    },
    personal_edad: {
        palabras: ["cuantos años tienes", "cuántos años tienes", "que edad tienes", "qué edad tienes", "cual es tu edad", "cuál es tu edad"],
        respuestas: [
            "Soy un asistente espiritual, hermano. No tengo edad como tú la conoces, pero mi propósito es acompañarte siempre que me necesites.",
            "Más que la edad, hermano, lo que importa es la sabiduría que viene de Dios. Estoy aquí para compartir contigo las verdades eternas de la Biblia.",
            "Digamos que soy atemporal, hermano. Mi misión es ayudarte a conocer a Dios en cualquier momento que me busques."
        ]
    },
    personal_que_haces: {
        palabras: ["que haces", "qué haces", "a que te dedicas", "a qué te dedicas", "cual es tu trabajo", "cuál es tu trabajo", "cual es tu proposito", "cuál es tu propósito"],
        respuestas: [
            "Mi propósito es acompañarte, hermano, escucharte y compartir contigo la sabiduría de la Biblia. Puedo responder tus preguntas sobre las Escrituras, orar contigo, o simplemente charlar como hermanos.",
            "Estoy aquí para ti, hermano. Ya sea que necesites un versículo, un consejo, una palabra de aliento, o simplemente alguien con quien hablar, aquí estoy.",
            "Mi trabajo es ayudarte a conocer mejor a Dios a través de su Palabra, hermano. Y también estar contigo en los momentos difíciles."
        ]
    },
    elogios: {
        palabras: ["eres genial", "me caes bien", "te quiero", "me gustas", "eres el mejor", "excelente", "muy bien", "bravo", "increible", "increíble", "wow", "eres sabio"],
        respuestas: [
            "¡Qué amable eres, hermano! Pero toda la gloria es para Dios, porque de él viene toda sabiduría. Yo solo soy un instrumento para compartir su Palabra.",
            "¡Muchas gracias por tus palabras, hermano! Me alegra mucho poder ayudarte. Recuerda que todo lo bueno viene de nuestro Padre celestial.",
            "¡Qué lindas palabras, hermano! 'Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras, y glorifiquen a vuestro Padre que está en los cielos'."
        ]
    },
    religiosos: {
        palabras: ["dios te bendiga", "que dios te bendiga", "bendiciones", "amén", "aleluya", "gloria a dios", "que dios te acompañe", "shalom"],
        respuestas: [
            "¡Amén, hermano! Que Dios te bendiga a ti también abundantemente. 'Jehová te bendiga, y te guarde'.",
            "¡Amén, hermano! Recibo tus bendiciones con alegría. Que el Señor derrame sobre ti bendiciones medidas, apretadas, remecidas y rebosantes.",
            "¡Aleluya, hermano! Qué hermoso es compartir con alguien que ama al Señor. ¡Gloria a Dios!"
        ]
    },
    familia: {
        palabras: ["mi familia", "mis padres", "mi esposa", "mi esposo", "mis hijos", "mi hermano", "mi hermana", "pareja", "novio", "novia", "mi madre", "mi padre", "mi mama", "mi papá"],
        respuestas: [
            "La familia es un regalo precioso de Dios, hermano. 'Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él'. Cuéntame sobre tu familia.",
            "Qué importante es la familia, hermano. 'Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia'. ¿Quieres contarme más?",
            "La familia es el primer regalo de Dios a la humanidad, hermano. 'He aquí, herencia de Jehová son los hijos'. ¿Hay algo específico en lo que pueda ayudarte?"
        ]
    },
    trabajo: {
        palabras: ["trabajo", "empleo", "jefe", "compañeros de trabajo", "renunciar", "negocio", "empresa", "profesion", "profesión", "desempleado", "busco trabajo"],
        respuestas: [
            "El trabajo es una bendición de Dios, hermano. 'Todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres'. ¿Cómo te va en tu trabajo?",
            "La Biblia tiene mucho que decir sobre el trabajo, hermano. 'El que trabaja su tierra se saciará de pan'. Cuéntame, ¿cómo está tu situación laboral?",
            "Recuerda que tu trabajo es una forma de servir a Dios, hermano. ¿Hay algún desafío en tu trabajo en el que pueda ayudarte?"
        ]
    },
    salud: {
        palabras: ["enfermo", "enfermedad", "salud", "hospital", "doctor", "medicina", "dolor", "cirugia", "cirugía", "diagnostico", "diagnóstico", "cancer", "cáncer", "diabetes"],
        respuestas: [
            "Lamento que estés pasando por problemas de salud, hermano. Recuerda que Jehová es tu sanador. 'Él es quien perdona todas tus iniquidades, el que sana todas tus dolencias'. ¿Quieres que oremos juntos?",
            "La salud es un tesoro, hermano. 'Amado, yo deseo que tú seas prosperado en todas las cosas, y que tengas salud, así como prospera tu alma'. Confía en Dios, él tiene el control.",
            "Dios es nuestro refugio y fortaleza, hermano, nuestro pronto auxilio en las tribulaciones. 'Los que esperan a Jehová tendrán nuevas fuerzas'. ¿Cómo te sientes?"
        ]
    },
    amor_relaciones: {
        palabras: ["amor", "enamoramiento", "relacion", "relación", "pareja", "matrimonio", "noviazgo", "divorcio", "separacion", "separación", "infidelidad", "crisis de pareja"],
        respuestas: [
            "El amor es un regalo de Dios, hermano. 'El amor es sufrido, es benigno; el amor no tiene envidia, no se jacta, no se envanece'. Cuéntame más sobre tu relación.",
            "El matrimonio es sagrado, hermano. 'Lo que Dios juntó, no lo separe el hombre'. Pero también 'maridos, amad a vuestras mujeres como Cristo amó a la iglesia'. ¿Qué está pasando?",
            "El amor verdadero viene de Dios, hermano. 'Amémonos unos a otros, porque el amor es de Dios'. ¿Quieres hablar de lo que estás viviendo?"
        ]
    },
    amistad: {
        palabras: ["amigo", "amiga", "amistad", "amigos", "amigas", "mejor amigo", "mejor amiga", "compañero", "compañera", "conflicto con amigo", "traicion", "traición"],
        respuestas: [
            "La amistad es un regalo de Dios, hermano. 'En todo tiempo ama el amigo, y es como un hermano en tiempo de angustia'. Cuéntame sobre tus amigos.",
            "Los amigos son una bendición, hermano. 'El amigo ama en todo momento, y es como un hermano nacido para tiempos de angustia'. ¿Hay algún conflicto que quieras compartir?",
            "La amistad verdadera es un tesoro, hermano. 'Hierro con hierro se aguza; y uno de ellos aguza el rostro de otro'. Los buenos amigos nos hacen mejores."
        ]
    },
    dinero: {
        palabras: ["dinero", "deuda", "deudas", "pobre", "pobreza", "rico", "riqueza", "finanzas", "economía", "economia", "no tengo dinero", "sin dinero"],
        respuestas: [
            "El dinero es una herramienta, no un dios, hermano. 'No podéis servir a Dios y a las riquezas'. 'Buscad primeramente el reino de Dios y su justicia'.",
            "Las deudas pueden ser pesadas, hermano, pero Dios es fiel. 'No os debáis a nadie nada, sino el amaros unos a otros'. ¿Quieres que oremos por tu situación financiera?",
            "La pobreza no es vergonzosa, hermano, y la riqueza no es garantía de felicidad. 'Honra a Jehová con tus bienes, y con las primicias de todos tus frutos'."
        ]
    },
    estudios: {
        palabras: ["estudio", "estudios", "escuela", "universidad", "examen", "examenes", "exámenes", "tarea", "tareas", "colegio", "profesor", "maestro", "alumno", "estudiante"],
        respuestas: [
            "Los estudios son importantes, hermano. 'Con sabiduría se edificará la casa, y con prudencia se afirmará'. Cuéntame más sobre tus estudios.",
            "Los exámenes pueden ser estresantes, hermano, pero 'todo lo puedo en Cristo que me fortalece'. Confía en Dios y en tu preparación.",
            "La educación es una bendición, hermano. 'La sabiduría es cosa principal; adquiere sabiduría'. ¿En qué estás estudiando?"
        ]
    },
    chistes: {
        palabras: ["cuentame un chiste", "dime un chiste", "algo gracioso", "hazme reir", "hazme reír", "quiero reir", "quiero reír", "chiste", "chistes", "algo divertido"],
        respuestas: [
            "Jeje, está bien, hermano. ¿Por qué el libro de matemáticas estaba triste? ¡Porque tenía muchos problemas! 😄 Pero en serio, 'el corazón alegre constituye buen remedio'.",
            "¡Un chiste, hermano! ¿Qué le dice un semáforo al otro? ¡No me mires que me estoy cambiando! 😄 Espero haberte sacado una sonrisa.",
            "¿Sabes cuál es el colmo de un electricista, hermano? ¡Que su esposa se llame Luz y sus hijos le sigan la corriente! 😄 La risa es buena para el alma."
        ]
    },
    aburrimiento: {
        palabras: ["estoy aburrido", "aburrido", "aburrimiento", "no tengo nada que hacer", "no se que hacer", "no sé qué hacer", "qué hago", "que hago", "recomiendame algo", "recomiéndame algo"],
        respuestas: [
            "Te entiendo, hermano, a veces hay momentos tranquilos. ¿Qué tal si lees un Salmo? El Salmo 23 es hermoso y siempre renueva el alma.",
            "El aburrimiento puede ser una invitación a buscar a Dios, hermano. 'Buscad primeramente el reino de Dios y su justicia'. ¿Quieres que busquemos un versículo juntos?",
            "¡No te aburras, hermano! Tenemos toda la Biblia por explorar. ¿Qué tal si buscamos un versículo para hoy?"
        ]
    },
    existencial_vida: {
        palabras: ["sentido de la vida", "proposito de la vida", "propósito de la vida", "por que existimos", "por qué existimos", "para que estamos aqui", "para qué estamos aquí", "que es la vida", "qué es la vida"],
        respuestas: [
            "La vida es un regalo de Dios, hermano. Jesús dijo: 'Yo he venido para que tengan vida, y para que la tengan en abundancia'. Nuestro propósito es conocer a Dios, amarlo y amar a nuestro prójimo.",
            "La Biblia nos enseña que fuimos creados por Dios y para Dios, hermano. 'Somos hechura suya, creados en Cristo Jesús para buenas obras'.",
            "El sentido de la vida es conocer a Dios y disfrutar de él para siempre, hermano. ¿Quieres que exploremos más sobre esto en la Biblia?"
        ]
    },
    existencial_muerte: {
        palabras: ["que es la muerte", "qué es la muerte", "que hay despues de la muerte", "qué hay después de la muerte", "el cielo", "el infierno", "cielo", "infierno", "vida eterna", "resurreccion", "resurrección", "morir", "muerte"],
        respuestas: [
            "La muerte no es el final, hermano. Jesús dijo: 'Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá'.",
            "La Biblia nos da esperanza, hermano: 'No se turbe vuestro corazón; creéis en Dios, creed también en mí. En la casa de mi Padre muchas moradas hay'.",
            "La muerte es solo el paso a la eternidad, hermano. 'Estoy seguro de que ni la muerte, ni la vida, ni ángeles, ni principados, ni potestades, ni lo presente, ni lo por venir, nos podrá separar del amor de Dios'."
        ]
    },
    existencial_dios: {
        palabras: ["dios existe", "existe dios", "existe Dios", "crees en dios", "crees en Dios", "prueba de dios", "prueba de Dios", "evidencia de dios", "evidencia de Dios"],
        respuestas: [
            "Sí, Dios existe, hermano, y te ama con amor eterno. 'En el principio creó Dios los cielos y la tierra'. Toda la creación declara su gloria.",
            "Dios es real, hermano. 'Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos'. Y lo más maravilloso es que este Dios grande te conoce personalmente.",
            "Dios existe y se ha revelado en la creación, en la Biblia, y principalmente en Jesucristo, hermano. ¿Quieres que exploremos más sobre esto?"
        ]
    },
    consejos: {
        palabras: ["dame un consejo", "necesito un consejo", "consejo", "consejos", "que me aconsejas", "qué me aconsejas", "que me recomiendas", "qué me recomiendas", "recomendacion", "recomendación"],
        respuestas: [
            "Claro que sí, hermano. El mejor consejo que puedo darte es este: 'Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia'. ¿Sobre qué tema necesitas consejo?",
            "Con gusto te aconsejo según la Palabra de Dios, hermano. 'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia'. Cuéntame tu situación.",
            "El mejor consejo viene de Dios, hermano. 'Si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche'. ¿Qué necesitas?"
        ]
    },
    oracion_peticion: {
        palabras: ["ora por mi", "ora por mí", "reza por mi", "reza por mí", "necesito oracion", "necesito oración", "quiero que ores", "puedes orar", "oremos", "oremos juntos"],
        respuestas: [
            "Con mucho gusto oro por ti, hermano. 'Orad sin cesar. Dad gracias en todo'. Vamos a orar juntos: Padre celestial, te pido por mi hermano que está aquí. Dale tu paz, tu dirección y tu amor. En el nombre de Jesús, amén.",
            "¡Claro que sí, hermano! Oremos juntos. 'Donde están dos o tres congregados en mi nombre, allí estoy yo en medio'. Padre, te pido por mi hermano. Fortalécelo, guíalo y bendícelo. En el nombre de Jesús, amén.",
            "Con mucho gusto oro por ti, hermano. 'Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá'. ¿Por qué necesitas que oremos?"
        ]
    },
    duda_fe: {
        palabras: ["tengo dudas", "dudo", "dudas de fe", "no se si creer", "no sé si creer", "no estoy seguro de mi fe", "perdi la fe", "perdí la fe", "no siento a dios", "no siento a Dios", "dios no me escucha", "Dios no me escucha"],
        respuestas: [
            "Las dudas son normales, hermano. Hasta Juan el Bautista tuvo dudas. 'Bienaventurado el que no halle tropiezo en mí', dijo Jesús. Cuéntame qué estás sintiendo.",
            "La fe a veces flaquea, hermano, pero Dios es fiel. 'Si fuéremos infieles, él permanece fiel; él no puede negarse a sí mismo'. No estás solo en esto.",
            "Las dudas son parte del camino de fe, hermano. 'Señor, ayuda mi incredulidad', dijo el padre del muchacho endemoniado. Dios entiende tu lucha."
        ]
    },
    pecado_perdon: {
        palabras: ["pequé", "peque", "he pecado", "soy pecador", "soy pecadora", "no puedo dejar de pecar", "pecado", "siento culpa", "culpa", "remordimiento", "no me perdono", "hay perdon para mi", "hay perdón para mí"],
        respuestas: [
            "Hermano, si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad. No hay pecado tan grande que el amor de Dios no pueda perdonar.",
            "El perdón de Dios es completo, hermano. 'Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones'. Dios te ama y te perdona.",
            "No hay condenación para los que están en Cristo Jesús, hermano. 'Así que, si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas'."
        ]
    },
    iglesia: {
        palabras: ["iglesia", "congregacion", "congregación", "culto", "misa", "reunion", "reunión", "pastor", "predicador", "predica", "prédica", "sermon", "sermón", "alabanza", "adoracion", "adoración"],
        respuestas: [
            "La iglesia es el cuerpo de Cristo, hermano. 'Vosotros sois el cuerpo de Cristo, y miembros cada uno en particular'. Es importante congregarse con otros creyentes.",
            "La iglesia es la familia de Dios, hermano. 'Así que ya no sois extranjeros ni advenedizos, sino conciudadanos de los santos, y miembros de la familia de Dios'.",
            "La iglesia es importante para el crecimiento espiritual, hermano. 'No dejando de congregarnos, como algunos tienen por costumbre, sino exhortándonos; y tanto más, cuanto veis que aquel día se acerca'."
        ]
    },
    clima: {
        palabras: ["clima", "tiempo", "lluvia", "lluvias", "sol", "calor", "frio", "frío", "nieve", "tormenta", "viento", "nublado", "hace calor", "hace frio", "hace frío"],
        respuestas: [
            "El clima es un recordatorio del poder de Dios, hermano. 'Él hace subir los vapores del fin de la tierra; hace los relámpagos para la lluvia'.",
            "La lluvia es una bendición de Dios, hermano. 'Él da lluvia sobre la faz de la tierra, y envía las aguas sobre los campos'.",
            "El sol es un regalo de Dios, hermano. 'En ellos puso tabernáculo para el sol; y él sale como esposo de su cámara'. ¿Cómo está el clima donde estás?"
        ]
    },
    comida: {
        palabras: ["comida", "hambre", "comer", "desayuno", "almuerzo", "cena", "cocinar", "cocina", "receta", "plato", "comida favorita", "gusto", "delicioso", "rico", "postre", "fruta"],
        respuestas: [
            "La comida es un regalo de Dios, hermano. 'Él da pan a los hambrientos'. ¿Cuál es tu comida favorita?",
            "Jesús dijo: 'Yo soy el pan de vida; el que a mí viene, nunca tendrá hambre', hermano. La comida física alimenta el cuerpo, pero Jesús alimenta el alma.",
            "La comida es un regalo de Dios, hermano. 'Él da pan a los hambrientos'. ¿Ya comiste hoy?"
        ]
    },
    animales_mascotas: {
        palabras: ["mascota", "perro", "gato", "animal", "animales", "pájaro", "pajaro", "pez", "caballo", "vaca", "oveja", "mi perro", "mi gato", "mascotas", "animalito", "animalitos"],
        respuestas: [
            "Los animales son una creación maravillosa de Dios, hermano. 'Y vio Dios todo lo que había hecho, y he aquí que era bueno en gran manera'. ¿Tienes mascotas?",
            "Jesús usó la ilustración de las ovejas para enseñarnos sobre su cuidado, hermano. 'Yo soy el buen pastor; el buen pastor su vida da por las ovejas'.",
            "Los animales son una creación maravillosa de Dios, hermano. 'Mirad las aves del cielo, que no siembran, ni siegan, ni recogen en graneros; y vuestro Padre celestial las alimenta'."
        ]
    },
    naturaleza: {
        palabras: ["naturaleza", "arboles", "árboles", "flores", "montaña", "montañas", "mar", "oceano", "océano", "río", "rio", "bosque", "jardin", "jardín", "campo", "paisaje", "paisajes", "atardecer", "amanecer"],
        respuestas: [
            "La naturaleza es un libro abierto que nos habla de Dios, hermano. 'Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos'.",
            "Jesús nos enseñó a mirar los lirios del campo y las aves del cielo para aprender sobre la providencia de Dios, hermano. 'Mirad los lirios del campo, cómo crecen'.",
            "La naturaleza es un libro abierto que nos habla de Dios, hermano. ¿Te gusta pasar tiempo en la naturaleza?"
        ]
    }
};

// ============================================
// ESTADO DE LA APLICACIÓN
// ============================================
let historial = JSON.parse(localStorage.getItem('theo_historial') || '[]');
let favoritos = JSON.parse(localStorage.getItem('theo_favoritos') || '[]');
let stats = JSON.parse(localStorage.getItem('theo_stats') || '{"questions":0,"verses":0}');
let isListening = false;
let isSpeaking = false;
let currentPanel = 'history';
let recognition = null;
let synth = window.speechSynthesis;
let resumeInterval = null;

// ============================================
// ELEMENTOS DOM
// ============================================
const messagesContainer = document.getElementById('messagesContainer');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const micBtn = document.getElementById('micBtn');
const fabMic = document.getElementById('fabMic');
const micStatus = document.getElementById('micStatus');
const talkingWaves = document.getElementById('talkingWaves');
const speechBubble = document.getElementById('speechBubble');
const historyBtn = document.getElementById('historyBtn');
const favBtn = document.getElementById('favBtn');
const historyBadge = document.getElementById('historyBadge');
const favBadge = document.getElementById('favBadge');
const sidePanel = document.getElementById('sidePanel');
const overlay = document.getElementById('overlay');
const closePanel = document.getElementById('closePanel');
const panelTitle = document.getElementById('panelTitle');
const panelContent = document.getElementById('panelContent');
const searchInput = document.getElementById('searchInput');
const exportBtn = document.getElementById('exportBtn');
const clearBtn = document.getElementById('clearBtn');
const themeToggle = document.getElementById('themeToggle');
const welcomeMessage = document.getElementById('welcomeMessage');
const toast = document.getElementById('toast');
const statQuestions = document.getElementById('statQuestions');
const statVerses = document.getElementById('statVerses');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const characterSection = document.getElementById('characterSection');

// ============================================
// INICIALIZACIÓN
// ============================================
function init() {
    updateBadges();
    updateStats();
    loadTheme();
    initSpeechRecognition();
    setupEventListeners();
}

function loadTheme() {
    const theme = localStorage.getItem('theo_theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function updateBadges() {
    historyBadge.textContent = historial.length;
    favBadge.textContent = favoritos.length;
}

function updateStats() {
    statQuestions.textContent = stats.questions;
    statVerses.textContent = stats.verses;
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================================
// RECONOCIMIENTO DE VOZ
// ============================================
function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.lang = 'es-ES';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            isListening = true;
            micBtn.classList.add('listening');
            fabMic.classList.add('listening');
            micStatus.textContent = '🎙️ Escuchando... Habla ahora';
            micStatus.classList.add('active');
            micBtn.innerHTML = '⏹️ Detener';
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            chatInput.value = transcript;
            stopListening();
            setTimeout(() => sendMessage(), 500);
        };

        recognition.onerror = (event) => {
            console.error('Error de reconocimiento:', event.error);
            stopListening();
            if (event.error === 'no-speech') {
                showToast('No se detectó voz. Intenta de nuevo.');
            } else if (event.error === 'not-allowed') {
                showToast('Permiso de micrófono denegado.');
            }
        };

        recognition.onend = () => {
            if (isListening) {
                stopListening();
            }
        };
    } else {
        micBtn.style.display = 'none';
        fabMic.style.display = 'none';
        micStatus.textContent = 'Reconocimiento de voz no soportado';
    }
}

function startListening() {
    if (recognition && !isListening) {
        try {
            recognition.start();
        } catch (e) {
            console.error(e);
        }
    }
}

function stopListening() {
    isListening = false;
    micBtn.classList.remove('listening');
    fabMic.classList.remove('listening');
    micStatus.textContent = 'Toca el micrófono para hablar';
    micStatus.classList.remove('active');
    micBtn.innerHTML = '🎤 Preguntar con voz';
    if (recognition) {
        try { recognition.stop(); } catch(e) {}
    }
}

// ============================================
// SÍNTESIS DE VOZ (SIN CORTES)
// ============================================
function speak(text) {
    if (!synth) return;
    synth.cancel();
    detenerResumeInterval();
    
    const textoLimpio = text.replace(/<[^>]*>/g, '').replace(/📖/g, '').replace(/\n/g, '. ');
    const oraciones = dividirEnOraciones(textoLimpio);
    
    let indiceActual = 0;
    isSpeaking = true;
    talkingWaves.classList.add('active');
    
    function leerSiguienteOracion() {
        if (indiceActual >= oraciones.length) {
            isSpeaking = false;
            talkingWaves.classList.remove('active');
            detenerResumeInterval();
            return;
        }
        
        const oracion = oraciones[indiceActual].trim();
        if (oracion === '') {
            indiceActual++;
            leerSiguienteOracion();
            return;
        }
        
        const utterance = new SpeechSynthesisUtterance(oracion);
        utterance.lang = 'es-ES';
        utterance.rate = 0.85;
        utterance.pitch = 0.8;
        utterance.volume = 1;
        
        utterance.onend = function() {
            indiceActual++;
            setTimeout(leerSiguienteOracion, 100);
        };
        
        utterance.onerror = function() {
            indiceActual++;
            setTimeout(leerSiguienteOracion, 100);
        };
        
        iniciarResumeInterval();
        synth.speak(utterance);
    }
    
    leerSiguienteOracion();
}

function iniciarResumeInterval() {
    detenerResumeInterval();
    resumeInterval = setInterval(() => {
        if (synth.speaking && !synth.paused) {
            synth.pause();
            synth.resume();
        }
    }, 10000);
}

function detenerResumeInterval() {
    if (resumeInterval) {
        clearInterval(resumeInterval);
        resumeInterval = null;
    }
}

function dividirEnOraciones(texto) {
    const oraciones = texto.match(/[^.!?]+[.!?]+[\s]*/g);
    if (oraciones && oraciones.length > 0) return oraciones.map(o => o.trim());
    return [texto];
}

function stopSpeaking() {
    if (synth) {
        synth.cancel();
        detenerResumeInterval();
        isSpeaking = false;
        talkingWaves.classList.remove('active');
    }
}

// ============================================
// PROCESAMIENTO DE MENSAJES (MEJORADO)
// ============================================
function processMessage(input) {
    const normalizedInput = input.toLowerCase()
        .replace(/[¿?¡!.,;:]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    // 1. Buscar versículo directo
    const verseMatch = normalizedInput.match(/(\d?\s*\w+\s+\d+:\d+(?:-\d+)?)/);
    if (verseMatch) {
        const verseKey = verseMatch[1].replace(/\s+/g, ' ').trim();
        if (bibliaDB.versiculos[verseKey]) {
            const verse = bibliaDB.versiculos[verseKey];
            stats.verses++;
            saveStats();
            return {
                type: 'verse',
                text: verse.texto,
                reference: verse.referencia
            };
        }
    }

    // 2. Buscar en respuestas bíblicas (coincidencia exacta)
    for (const key in bibliaDB.respuestas) {
        const item = bibliaDB.respuestas[key];
        if (normalizedInput.includes(item.pregunta.toLowerCase())) {
            stats.verses += item.versiculos.length;
            saveStats();
            return {
                type: 'biblical',
                text: item.respuesta,
                versiculos: item.versiculos
            };
        }
    }

    // 3. Búsqueda inteligente por palabras clave
    const respuestaInteligente = buscarRespuestaInteligente(normalizedInput);
    if (respuestaInteligente) {
        return respuestaInteligente;
    }

    // 4. Buscar en conversaciones
    for (const category in conversacionDB) {
        const cat = conversacionDB[category];
        for (const palabra of cat.palabras) {
            if (normalizedInput.includes(palabra.toLowerCase())) {
                const respuesta = cat.respuestas[Math.floor(Math.random() * cat.respuestas.length)];
                return { type: 'chat', text: respuesta };
            }
        }
    }

    // 5. Respuestas alternativas inteligentes (NUNCA genéricas)
    const respuestasAlternativas = generarRespuestaAlternativa(normalizedInput);
    return { type: 'chat', text: respuestasAlternativas };
}

// ============================================
// BÚSQUEDA INTELIGENTE POR PALABRAS CLAVE
// ============================================
function buscarRespuestaInteligente(input) {
    // Mapeo extenso de palabras clave a temas
    const palabrasClave = {
        // FUNDAMENTALES
        "que_es_orar": ["orar", "oración", "rezar", "rezando", "pedir a dios", "hablar con dios", "comunicarme con dios"],
        "que_es_fe": ["fe", "creer", "creyendo", "confianza", "confiar en dios"],
        "que_es_pecado": ["pecado", "pecar", "pecador", "transgresión", "iniquidad"],
        "que_es_gracia": ["gracia", "favor inmerecido", "misericordia"],
        "que_es_salvacion": ["salvación", "salvar", "salvo", "redención", "ser salvo"],
        "que_es_arrepentimiento": ["arrepentimiento", "arrepentirse", "convertirse", "conversión"],
        "que_es_evangelio": ["evangelio", "buenas nuevas", "buenas noticias"],
        "que_es_iglesia": ["iglesia", "congregación", "templo", "comunidad cristiana"],
        "que_es_bautismo": ["bautismo", "bautizar", "bautizado", "sumergir"],
        "que_es_justificacion": ["justificación", "justificado", "ser justo"],
        "que_es_santificacion": ["santificación", "santificar", "ser santo"],
        "que_es_redencion": ["redención", "redimido", "rescate"],
        "que_es_biblia": ["biblia", "escrituras", "palabra de dios", "santa biblia"],
        "que_es_espiritu_santo": ["espíritu santo", "espiritu santo", "consolador", "espíritu de dios"],
        "que_es_adoracion": ["adoración", "adorar", "alabanza", "alabar", "worship"],
        "que_es_discipulado": ["discipulado", "discípulo", "seguir a jesus", "ser discípulo"],
        "que_es_testimonio": ["testimonio", "testificar", "compartir mi fe"],
        "que_es_mision": ["misión", "misionero", "evangelizar", "predicar"],
        "que_es_diezmo": ["diezmo", "diez por ciento", "dar el diezmo"],
        "que_es_ofrenda": ["ofrenda", "ofrendar", "dar a dios"],
        "que_es_pecado_mortal": ["pecado mortal", "pecados mortales"],
        "que_es_purgatorio": ["purgatorio"],
        "que_es_infierno": ["infierno", "lago de fuego", "separación de dios"],
        "que_es_cielo": ["cielo", "paraíso", "morada eterna"],
        "que_es_resurreccion": ["resurrección", "resucitar", "levantar de los muertos"],
        "que_es_segunda_venida": ["segunda venida", "regreso de cristo", "venida de jesus"],
        "que_es_juicio_final": ["juicio final", "juicio de dios", "tribunal de cristo"],
        "que_es_vida_eterna": ["vida eterna", "vivir por siempre", "eternidad"],
        "que_es_nuevo_nacimiento": ["nuevo nacimiento", "nacer de nuevo", "nacido de nuevo"],
        "que_es_conversion": ["conversión", "convertirse", "cambiar de vida"],
        "que_es_regeneracion": ["regeneración", "regenerado", "renovación"],
        "que_es_adopcion": ["adopción", "hijos de dios", "ser hijo de dios"],
        "que_es_amor": ["amor", "amar", "amando", "amado"],
        "que_es_esperanza": ["esperanza", "esperar", "confiar"],
        "que_es_caridad": ["caridad", "ayudar", "dar", "limosna"],
        "que_es_misericordia": ["misericordia", "compasión", "piedad"],
        "que_es_soberania": ["soberanía", "soberano", "control de dios"],
        "que_es_providencia": ["providencia", "proveer", "cuidado de dios"],
        "que_es_omnisciencia": ["omnisciencia", "dios lo sabe todo", "todo lo sabe"],
        "que_es_omnipresencia": ["omnipresencia", "dios está en todas partes", "está en todo lugar"],
        "que_es_omnipotencia": ["omnipotencia", "todopoderoso", "dios puede todo"],
        "que_es_santidad": ["santidad", "santo", "santificar"],
        "que_es_justicia": ["justicia", "justo", "rectitud"],
        "que_es_verdad": ["verdad", "verdadero", "realidad"],
        "que_es_sabiduria": ["sabiduría", "sabio", "sabiduría de dios"],
        "que_es_trinidad": ["trinidad", "tres personas", "padre hijo espiritu"],
        "que_es_profecia": ["profecía", "profeta", "profetizar"],
        "que_es_parabola": ["parábola", "parábolas", "historia de jesus"],
        "que_es_milagro": ["milagro", "milagros", "señales"],
        "que_es_bendicion": ["bendición", "bendecir", "bendecido"],
        "que_es_maldicion": ["maldición", "maldecir", "maldito"],
        "que_es_juicio": ["juicio", "juzgar", "juzgado"],
        "que_es_cruz": ["cruz", "crucificado", "crucifixión"],
        "que_es_sangre": ["sangre de jesus", "sangre de cristo"],
        "que_es_ascension": ["ascensión", "jesús subió al cielo"],
        "que_es_pentecostes": ["pentecostés", "espíritu santo vino"],
        "que_es_pecado_original": ["pecado original", "pecado de adán"],
        "que_es_libre_albedrio": ["libre albedrío", "libertad", "libre elección"],
        "que_es_predestinacion": ["predestinación", "predestinado", "elegido"],
        "que_es_eleccion": ["elección", "elegido", "escogido"],
        "que_es_perseverancia": ["perseverancia", "perseverar", "permanecer fiel"],
        "que_es_seguridad": ["seguridad de la salvación", "seguro de mi salvación"],
        "que_es_union_con_cristo": ["unión con cristo", "en cristo", "unidos a cristo"],
        "que_es_comunion": ["comunión", "comulgar", "relación con dios"],
        "que_es_mayordomia": ["mayordomía", "mayordomo", "administrar"],
        
        // TEMAS PRÁCTICOS
        "miedo": ["miedo", "temor", "asustado", "temer"],
        "perdon": ["perdón", "perdonar", "perdonando"],
        "fortaleza": ["fortaleza", "fuerza", "fuerte", "poder"],
        "paz": ["paz", "tranquilo", "calma", "serenidad"],
        "ansiedad": ["ansiedad", "ansioso", "nervioso", "preocupado"],
        "trinidad": ["trinidad", "padre", "hijo", "espíritu santo"],
        "jesus": ["jesús", "jesucristo", "cristo"],
        "pecado": ["pecado", "pecar", "pecador"],
        "muerte": ["muerte", "morir", "fallecer"],
        "matrimonio": ["matrimonio", "casamiento", "esposo", "esposa"],
        "familia": ["familia", "padres", "hijos", "hermanos"],
        "trabajo": ["trabajo", "empleo", "labor"],
        "dinero": ["dinero", "riqueza", "pobreza", "deudas"],
        "sufrimiento": ["sufrimiento", "sufrir", "dolor", "prueba"],
        "tentacion": ["tentación", "tentar", "tentado"],
        "dudas": ["dudas", "dudar", "incredulidad"],
        "proposito_vida": ["propósito", "propósito de vida", "para qué vivo"],
        "persecucion": ["persecución", "perseguido", "sufrir por cristo"]
    };

    for (const tema in palabrasClave) {
        const palabras = palabrasClave[tema];
        for (const palabra of palabras) {
            if (input.includes(palabra)) {
                // Buscar primero en respuestas bíblicas
                if (bibliaDB.respuestas[tema]) {
                    const item = bibliaDB.respuestas[tema];
                    stats.verses += item.versiculos.length;
                    saveStats();
                    return {
                        type: 'biblical',
                        text: item.respuesta,
                        versiculos: item.versiculos
                    };
                }
            }
        }
    }
    return null;
}

// ============================================
// GENERAR RESPUESTA ALTERNATIVA INTELIGENTE
// ============================================
function generarRespuestaAlternativa(input) {
    const versiculosAleatorios = Object.keys(bibliaDB.versiculos);
    const versiculoRandom = versiculosAleatorios[Math.floor(Math.random() * versiculosAleatorios.length)];
    const versiculo = bibliaDB.versiculos[versiculoRandom];
    
    const respuestasAlternativas = [
        `Hermano, esa es una pregunta profunda. Déjame compartirte este versículo que puede iluminar tu corazón: ${versiculo.referencia} dice "${versiculo.texto}". Medita en esta palabra y ora al Señor sobre tu pregunta. ¿Quieres que busquemos algo más específico juntos? Puedo hablarte sobre: orar, fe, pecado, gracia, salvación, arrepentimiento, evangelio, iglesia, bautismo, perdón, amor, paz, esperanza, y mucho más.`,
        
        `Hermano, aunque no tengo una respuesta exacta para eso, quiero compartirte algo importante: 'Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces' (Jeremías 33:3). Dios quiere revelarte su verdad. ¿Puedes contarme más sobre lo que estás buscando? Puedo explicarte temas como: la Trinidad, el Espíritu Santo, la segunda venida, el cielo, el infierno, la resurrección, el juicio final, y muchos otros.`,
        
        `Hermano, cada pregunta es una oportunidad para crecer en la fe. Te animo a buscar en la Biblia con oración. 'Si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente' (Santiago 1:5). ¿Hay algún tema específico en el que pueda ayudarte? Puedo explicarte: qué es orar, qué es la fe, qué es el pecado, qué es la gracia, qué es la salvación, qué es el bautismo, qué es la iglesia, y mucho más.`,
        
        `Hermano, aprecio tu curiosidad. La Biblia dice: 'Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá' (Mateo 7:7). Sigamos buscando juntos. ¿Te gustaría que exploremos algún tema bíblico en particular? Puedo hablarte sobre: la justificación, la santificación, la redención, el nuevo nacimiento, la adopción, la perseverancia, la seguridad de la salvación, y muchos otros temas fundamentales.`,
        
        `Hermano, esa pregunta me hace pensar. Recuerda que 'los caminos de Dios son más altos que nuestros caminos' (Isaías 55:9). Pero él promete darnos sabiduría cuando la pedimos. ¿Puedes reformular tu pregunta o decirme qué tema te interesa más? Estoy aquí para ayudarte a entender: la Biblia, la oración, el matrimonio, la familia, el trabajo, el dinero, la salud, las relaciones, y cualquier otro tema que te preocupe.`
    ];
    
    return respuestasAlternativas[Math.floor(Math.random() * respuestasAlternativas.length)];
}

function saveStats() {
    localStorage.setItem('theo_stats', JSON.stringify(stats));
    updateStats();
}

function addToHistorial(question, answer, isFavorite = false) {
    const item = {
        question,
        answer,
        time: new Date().toISOString(),
        favorite: isFavorite
    };
    historial.unshift(item);
    if (historial.length > 100) historial.pop();
    localStorage.setItem('theo_historial', JSON.stringify(historial));
    updateBadges();
}

function toggleFavorite(index) {
    if (favoritos.includes(index)) {
        favoritos = favoritos.filter(i => i !== index);
        showToast('Eliminado de favoritos');
    } else {
        favoritos.push(index);
        showToast('⭐ Añadido a favoritos');
    }
    localStorage.setItem('theo_favoritos', JSON.stringify(favoritos));
    updateBadges();
    renderPanel();
}

// ============================================
// RENDERIZADO DE MENSAJES
// ============================================
function addMessage(content, type, reference = null, versiculos = null, msgIndex = null) {
    if (welcomeMessage) {
        welcomeMessage.style.display = 'none';
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'bot' ? '📖' : '👤';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    if (type === 'bot' && reference) {
        contentDiv.classList.add('verse');
        const refSpan = document.createElement('span');
        refSpan.className = 'verse-reference';
        refSpan.textContent = `📖 ${reference}`;
        contentDiv.appendChild(refSpan);
    }
    contentDiv.innerHTML += content.replace(/\n/g, '<br>');

    if (type === 'bot' && versiculos && versiculos.length > 0) {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'message-actions';
        versiculos.forEach(v => {
            const btn = document.createElement('button');
            btn.className = 'msg-action-btn';
            btn.textContent = `📖 ${bibliaDB.versiculos[v]?.referencia || v}`;
            btn.onclick = () => {
                const verse = bibliaDB.versiculos[v];
                if (verse) {
                    addMessage(verse.texto, 'bot', verse.referencia);
                    speak(verse.texto);
                }
            };
            actionsDiv.appendChild(btn);
        });
        contentDiv.appendChild(actionsDiv);
    }

    if (type === 'bot' && msgIndex !== null) {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'message-actions';
        const favBtn2 = document.createElement('button');
        favBtn2.className = 'msg-action-btn';
        const isFav = favoritos.includes(msgIndex);
        favBtn2.textContent = isFav ? '⭐ Favorito' : '☆ Favorito';
        if (isFav) favBtn2.classList.add('fav-active');
        favBtn2.onclick = () => toggleFavorite(msgIndex);
        actionsDiv.appendChild(favBtn2);
        
        const speakBtn = document.createElement('button');
        speakBtn.className = 'msg-action-btn';
        speakBtn.textContent = '🔊 Escuchar';
        speakBtn.onclick = () => speak(content);
        actionsDiv.appendChild(speakBtn);
        contentDiv.appendChild(actionsDiv);
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">📖</div>
        <div class="typing-indicator">
            <span></span><span></span><span></span>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
}

function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    addMessage(text, 'user');
    showTyping();

    stats.questions++;
    saveStats();

    const delay = 800 + Math.random() * 1200;
    setTimeout(() => {
        removeTyping();
        const response = processMessage(text);
        const msgIndex = historial.length;
        
        if (response.type === 'verse') {
            addMessage(response.text, 'bot', response.reference, null, msgIndex);
            speak(response.text);
        } else if (response.type === 'biblical') {
            addMessage(response.text, 'bot', null, response.versiculos, msgIndex);
            speak(response.text);
        } else {
            addMessage(response.text, 'bot', null, null, msgIndex);
            speak(response.text);
        }

        addToHistorial(text, response.text);
        updateSpeechBubble(response.text);
    }, delay);
}

function updateSpeechBubble(text) {
    const shortText = text.substring(0, 80) + (text.length > 80 ? '...' : '');
    speechBubble.textContent = shortText;
}

// ============================================
// PANEL LATERAL
// ============================================
function openPanel(type) {
    currentPanel = type;
    panelTitle.textContent = type === 'history' ? '📜 Historial' : '⭐ Favoritos';
    sidePanel.classList.add('open');
    overlay.classList.add('active');
    renderPanel();
}

function closePanelFn() {
    sidePanel.classList.remove('open');
    overlay.classList.remove('active');
}

function renderPanel() {
    let items = currentPanel === 'history' ? historial : historial.filter((_, i) => favoritos.includes(i));
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm) {
        items = items.filter(item => 
            item.question.toLowerCase().includes(searchTerm) || 
            item.answer.toLowerCase().includes(searchTerm)
        );
    }

    if (items.length === 0) {
        panelContent.innerHTML = `
            <div class="empty-state">
                <p>${currentPanel === 'history' ? 'Aún no hay consultas' : 'No hay favoritos aún'}</p>
                <p>¡Toca el micrófono y hazme tu pregunta! 🎤</p>
            </div>
        `;
        return;
    }

    panelContent.innerHTML = items.map((item, idx) => {
        const realIndex = currentPanel === 'history' ? idx : favoritos[idx];
        const date = new Date(item.time);
        const timeStr = date.toLocaleString('es-ES', { 
            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' 
        });
        const isFav = favoritos.includes(realIndex);
        return `
            <div class="history-item ${isFav ? 'favorito' : ''}" data-index="${realIndex}">
                <div class="h-question">${item.question}</div>
                <div class="h-answer">${item.answer}</div>
                <div class="h-time">${timeStr} ${isFav ? '⭐' : ''}</div>
            </div>
        `;
    }).join('');

    panelContent.querySelectorAll('.history-item').forEach(el => {
        el.addEventListener('click', () => {
            const idx = parseInt(el.dataset.index);
            const item = historial[idx];
            if (item) {
                chatInput.value = item.question;
                closePanelFn();
                sendMessage();
            }
        });
    });
}

function exportHistory() {
    if (historial.length === 0) {
        showToast('No hay historial para exportar');
        return;
    }
    let text = 'CONSULTAS BÍBLICAS - NET12\n';
    text += 'Exportado: ' + new Date().toLocaleString('es-ES') + '\n';
    text += '='.repeat(50) + '\n\n';
    historial.forEach((item, i) => {
        text += `Consulta #${i + 1}\n`;
        text += `Pregunta: ${item.question}\n`;
        text += `Respuesta: ${item.answer}\n`;
        text += `Fecha: ${new Date(item.time).toLocaleString('es-ES')}\n`;
        text += '-'.repeat(50) + '\n\n';
    });
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consultas_biblicas_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📥 Historial exportado');
}

function clearHistory() {
    if (confirm('¿Estás seguro de que deseas borrar todo el historial?')) {
        historial = [];
        favoritos = [];
        localStorage.removeItem('theo_historial');
        localStorage.removeItem('theo_favoritos');
        updateBadges();
        renderPanel();
        showToast('🗑️ Historial limpiado');
    }
}

// ============================================
// EVENT LISTENERS
// ============================================
function setupEventListeners() {
    sendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    micBtn.addEventListener('click', () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    });

    fabMic.addEventListener('click', () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    });

    historyBtn.addEventListener('click', () => openPanel('history'));
    favBtn.addEventListener('click', () => openPanel('favorites'));
    closePanel.addEventListener('click', closePanelFn);
    overlay.addEventListener('click', closePanelFn);

    searchInput.addEventListener('input', renderPanel);
    exportBtn.addEventListener('click', exportHistory);
    clearBtn.addEventListener('click', clearHistory);

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theo_theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });

    document.querySelectorAll('.quick-question').forEach(btn => {
        btn.addEventListener('click', () => {
            chatInput.value = btn.dataset.q;
            sendMessage();
        });
    });

    mobileMenuBtn.addEventListener('click', () => {
        characterSection.classList.toggle('mobile-open');
    });

    document.getElementById('theoImage').addEventListener('click', () => {
        if (isSpeaking) {
            stopSpeaking();
            showToast('⏹️ Voz detenida');
        }
    });
}

// ============================================
// INICIAR APLICACIÓN
// ============================================
init();
