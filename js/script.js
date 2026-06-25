// Base de datos bíblica completa
const bibliaDB = {
    versiculos: {
        "juan 3:16": { referencia: "Juan 3:16", texto: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna." },
        "salmos 23:1": { referencia: "Salmos 23:1", texto: "Jehová es mi pastor; nada me faltará." },
        "filipenses 4:13": { referencia: "Filipenses 4:13", texto: "Todo lo puedo en Cristo que me fortalece." },
        "jeremias 29:11": { referencia: "Jeremías 29:11", texto: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis." },
        "proverbios 3:5-6": { referencia: "Proverbios 3:5-6", texto: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas." },
        "romanos 8:28": { referencia: "Romanos 8:28", texto: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados." },
        "isaias 41:10": { referencia: "Isaías 41:10", texto: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia." },
        "mateo 11:28": { referencia: "Mateo 11:28", texto: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar." },
        "genesis 1:1": { referencia: "Génesis 1:1", texto: "En el principio creó Dios los cielos y la tierra." },
        "salmos 119:105": { referencia: "Salmos 119:105", texto: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino." },
        "juan 14:6": { referencia: "Juan 14:6", texto: "Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí." },
        "salmos 46:1": { referencia: "Salmos 46:1", texto: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones." },
        "1 corintios 13:4-7": { referencia: "1 Corintios 13:4-7", texto: "El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece; no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor; no se goza de la injusticia, mas se goza de la verdad. Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta." },
        "romanos 3:23": { referencia: "Romanos 3:23", texto: "por cuanto todos pecaron, y están destituidos de la gloria de Dios." },
        "romanos 6:23": { referencia: "Romanos 6:23", texto: "Porque la paga del pecado es muerte, mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro." },
        "efesios 2:8-9": { referencia: "Efesios 2:8-9", texto: "Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe." },
        "romanos 10:9": { referencia: "Romanos 10:9", texto: "que si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo." },
        "mateo 6:9-13": { referencia: "Mateo 6:9-13", texto: "Vosotros, pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre. Venga tu reino. Hágase tu voluntad, como en el cielo, así también en la tierra. El pan nuestro de cada día, dánoslo hoy. Y perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores. Y no nos metas en tentación, mas líbranos del mal; porque tuyo es el reino, y el poder, y la gloria, por todos los siglos. Amén." },
        "santiago 1:5": { referencia: "Santiago 1:5", texto: "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada." },
        "hebreos 11:1": { referencia: "Hebreos 11:1", texto: "Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve." },
        "mateo 28:19-20": { referencia: "Mateo 28:19-20", texto: "Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo; enseñándoles que guarden todas las cosas que os he mandado; y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo. Amén." },
        "josue 1:9": { referencia: "Josué 1:9", texto: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas." },
        "salmos 37:4": { referencia: "Salmos 37:4", texto: "Deléitate así mismo en Jehová, y él te concederá las peticiones de tu corazón." },
        "salmos 27:1": { referencia: "Salmos 27:1", texto: "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?" },
        "2 timoteo 1:7": { referencia: "2 Timoteo 1:7", texto: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio." },
        "1 pedro 5:7": { referencia: "1 Pedro 5:7", texto: "echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros." },
        "romanos 12:2": { referencia: "Romanos 12:2", texto: "No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios, agradable y perfecta." },
        "juan 14:27": { referencia: "Juan 14:27", texto: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo." },
        "1 juan 4:8": { referencia: "1 Juan 4:8", texto: "El que no ama, no ha conocido a Dios; porque Dios es amor." },
        "mateo 6:33": { referencia: "Mateo 6:33", texto: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas." },
        "1 juan 1:9": { referencia: "1 Juan 1:9", texto: "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad." },
        "efesios 2:10": { referencia: "Efesios 2:10", texto: "Porque somos hechura suya, creados en Cristo Jesús para buenas obras, las cuales Dios preparó de antemano para que anduviésemos en ellas." },
        "proverbios 3:9": { referencia: "Proverbios 3:9", texto: "Honra a Jehová con tus bienes, y con las primicias de todos tus frutos." },
        "1 timoteo 6:10": { referencia: "1 Timoteo 6:10", texto: "porque raíz de todos los males es el amor al dinero, el cual codiciando algunos, se extraviaron de la fe, y fueron traspasados de muchos dolores." },
        "hebreos 13:5": { referencia: "Hebreos 13:5", texto: "Sean vuestras costumbres sin avaricia, contentos con lo que tenéis ahora; porque él dijo: No te desampararé, ni te dejaré." },
        "proverbios 22:6": { referencia: "Proverbios 22:6", texto: "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él." },
        "1 corintios 10:13": { referencia: "1 Corintios 10:13", texto: "No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir, sino que dará también juntamente con la tentación la salida, para que podáis soportar." },
        "santiago 4:7": { referencia: "Santiago 4:7", texto: "Someteos, pues, a Dios; resistid al diablo, y huirá de vosotros." },
        "salmos 34:18": { referencia: "Salmos 34:18", texto: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu." },
        "salmos 55:22": { referencia: "Salmos 55:22", texto: "Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo." },
        "mateo 17:20": { referencia: "Mateo 17:20", texto: "Y Jesús les dijo: Por vuestra poca fe; porque de cierto os digo, que si tuviereis fe como un grano de mostaza, diréis a este monte: Pásate de aquí allá, y se pasará; y nada os será imposible." },
        "romanos 15:13": { referencia: "Romanos 15:13", texto: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo." },
        "isaias 40:31": { referencia: "Isaías 40:31", texto: "pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán." },
        "salmos 28:7": { referencia: "Salmos 28:7", texto: "Jehová es mi fortaleza y mi escudo; en él confió mi corazón, y fui ayudado, y se gozó mi corazón, y con mi cántico le alabaré." },
        "filipenses 4:6-7": { referencia: "Filipenses 4:6-7", texto: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús." },
        "isaias 26:3": { referencia: "Isaías 26:3", texto: "Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado." },
        "proverbios 9:10": { referencia: "Proverbios 9:10", texto: "El principio de la sabiduría es el temor de Jehová, y el conocimiento del Santísimo es la inteligencia." },
        "santiago 3:17": { referencia: "Santiago 3:17", texto: "Pero la sabiduría que es de lo alto es primeramente pura, después pacífica, amable, benigna, llena de misericordia y de buenos frutos, sin incertidumbre ni hipocresía." },
        "santiago 1:6": { referencia: "Santiago 1:6", texto: "pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y echada de una parte a otra." },
        "1 tesalonicenses 5:17": { referencia: "1 Tesalonicenses 5:17", texto: "Orad sin cesar." },
        "juan 14:13-14": { referencia: "Juan 14:13-14", texto: "Y todo lo que pidiereis al Padre en mi nombre, lo haré, para que el Padre sea glorificado en el Hijo. Si algo pidiereis en mi nombre, yo lo haré." },
        "efesios 5:25": { referencia: "Efesios 5:25", texto: "Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia, y se entregó a sí mismo por ella." },
        "efesios 6:1-4": { referencia: "Efesios 6:1-4", texto: "Hijos, obedeced en el Señor a vuestros padres, porque esto es justo. Honra a tu padre y a tu madre, que es el primer mandamiento con promesa; para que te vaya bien, y seas de larga vida sobre la tierra. Y vosotros, padres, no provoquéis a ira a vuestros hijos, sino criadlos en disciplina y amonestación del Señor." },
        "salmos 127:3": { referencia: "Salmos 127:3", texto: "He aquí, herencia de Jehová son los hijos; cosa de estima el fruto del vientre." },
        "mateo 6:19-21": { referencia: "Mateo 6:19-21", texto: "No os hagáis tesoros en la tierra, donde la polilla y el orín corrompen, y donde ladrones minan y hurtan; sino haceos tesoros en el cielo, donde ni la polilla ni el orín corrompen, y donde ladrones no minan ni hurtan. Porque donde esté vuestro tesoro, allí estará también vuestro corazón." },
        "mateo 18:22": { referencia: "Mateo 18:22", texto: "Jesús le dijo: No te digo hasta siete, sino aun hasta setenta veces siete." },
        "mateo 6:14-15": { referencia: "Mateo 6:14-15", texto: "Porque si perdonáis a los hombres sus ofensas, os perdonará también a vosotros vuestro Padre celestial; mas si no perdonáis a los hombres sus ofensas, tampoco vuestro Padre os perdonará vuestras ofensas." },
        "colosenses 3:13": { referencia: "Colosenses 3:13", texto: "soportándoos unos a otros, y perdonándoos unos a otros si alguno tuviere queja contra otro. De la manera que Cristo os perdonó, así también hacedlo vosotros." },
        "juan 16:33": { referencia: "Juan 16:33", texto: "Estas cosas os he hablado para que en mí tengáis paz. En el mundo tendréis aflicción; pero confiad, yo he vencido al mundo." },
        "mateo 5:4": { referencia: "Mateo 5:4", texto: "Bienaventurados los que lloran, porque ellos recibirán consolación." },
        "exodo 20:12": { referencia: "Éxodo 20:12", texto: "Honra a tu padre y a tu madre, para que tus días se alarguen en la tierra que Jehová tu Dios te da." },
        "hebreos 11:6": { referencia: "Hebreos 11:6", texto: "Pero sin fe es imposible agradar a Dios; porque es necesario que el que se acerca a Dios crea que le hay, y que es galardonador de los que le buscan." },
        "romanos 10:17": { referencia: "Romanos 10:17", texto: "Así que la fe es por el oír, y el oír, por la palabra de Dios." },
        "marcos 11:22-24": { referencia: "Marcos 11:22-24", texto: "Respondiendo Jesús, les dijo: Tened fe en Dios. Porque de cierto os digo que cualquiera que dijere a este monte: Quítate y échate en el mar, y no dudare en su corazón, sino creyere que será hecho lo que dice, lo que diga le será hecho. Por tanto, os digo que todo lo que pidiereis orando, creed que lo recibiréis, y os vendrá." },
        "romanos 5:5": { referencia: "Romanos 5:5", texto: "y la esperanza no avergüenza; porque el amor de Dios ha sido derramado en nuestros corazones por el Espíritu Santo que nos fue dado." },
        "efesios 4:32": { referencia: "Efesios 4:32", texto: "Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo." },
        "juan 15:12": { referencia: "Juan 15:12", texto: "Este es mi mandamiento: Que os améis unos a otros, como yo os he amado." },
        "1 corintios 15:57": { referencia: "1 Corintios 15:57", texto: "Mas gracias sean dadas a Dios, que nos da la victoria por medio de nuestro Señor Jesucristo." },
        "salmos 34:14": { referencia: "Salmos 34:14", texto: "Apártate del mal, y haz el bien; busca la paz, y síguela." },
        "proverbios 3:10": { referencia: "Proverbios 3:10", texto: "y serán llenos tus graneros con abundancia, y tus lagares rebosarán de mosto." },
        "mateo 26:41": { referencia: "Mateo 26:41", texto: "Velad y orad, para que no entréis en tentación; el espíritu a la verdad está dispuesto, pero la carne es débil." }
    },
    
    respuestas: {
        "amor": { pregunta: "amor", respuesta: "La Biblia nos enseña que Dios es amor. El amor más grande se muestra en Juan 3:16, donde Dios dio a su Hijo por nosotros. Jesús nos mandó amarnos unos a otros como él nos amó. El amor es paciente, es bondadoso, no tiene envidia, no se jacta, no se envanece, no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor. El amor todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.", versiculos: ["juan 3:16", "1 corintios 13:4-7", "1 juan 4:8", "juan 15:12"] },
        "fe": { pregunta: "fe", respuesta: "La fe es la certeza de lo que se espera, la convicción de lo que no se ve. La fe viene por el oír, y el oír por la palabra de Dios. Sin fe es imposible agradar a Dios. Jesús dijo que si tuviéramos fe como un grano de mostaza, podríamos mover montañas. Todo lo que pidiereis orando, creed que lo recibiréis, y os vendrá.", versiculos: ["hebreos 11:1", "romanos 10:17", "hebreos 11:6", "marcos 11:22-24"] },
        "salvacion": { pregunta: "salvación", respuesta: "La salvación es un regalo de Dios por gracia mediante la fe en Jesucristo. Todos hemos pecado, y la paga del pecado es muerte, pero Dios nos ofrece vida eterna en Cristo. Si confiesas con tu boca que Jesús es el Señor y crees en tu corazón que Dios lo levantó de los muertos, serás salvo. No es por obras, para que nadie se gloríe.", versiculos: ["efesios 2:8-9", "romanos 3:23", "romanos 6:23", "romanos 10:9"] },
        "oracion": { pregunta: "oración", respuesta: "Jesús nos enseñó a orar en el Padre Nuestro. Debemos orar con fe, sin dudar, sin cesar, y en el nombre de Jesús. Dios escucha nuestras oraciones y nos invita a echar sobre él toda nuestra ansiedad, porque él tiene cuidado de nosotros. Todo lo que pidiereis al Padre en mi nombre, lo haré.", versiculos: ["mateo 6:9-13", "santiago 1:6", "1 tesalonicenses 5:17", "juan 14:13-14", "1 pedro 5:7"] },
        "miedo": { pregunta: "miedo", respuesta: "La Biblia nos dice repetidamente: No temas. Dios está contigo. No nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio. Jehová es nuestra luz y salvación, ¿de quién temeremos? Josué dice: Esfuérzate y sé valiente, porque Jehová tu Dios estará contigo en dondequiera que vayas.", versiculos: ["isaias 41:10", "2 timoteo 1:7", "salmos 27:1", "josue 1:9"] },
        "perdon": { pregunta: "perdón", respuesta: "Dios ofrece perdón completo de nuestros pecados a través de Jesucristo. Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados y limpiarnos de toda maldad. Jesús nos enseñó a perdonar a otros setenta veces siete. Sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros.", versiculos: ["1 juan 1:9", "mateo 18:22", "mateo 6:14-15", "colosenses 3:13", "efesios 4:32"] },
        "fortaleza": { pregunta: "fortaleza", respuesta: "Dios es nuestra fortaleza y refugio. Todo lo podemos en Cristo que nos fortalece. Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones. Los que esperan en Jehová tendrán nuevas fuerzas, levantarán alas como las águilas, correrán y no se cansarán, caminarán y no se fatigarán.", versiculos: ["filipenses 4:13", "salmos 46:1", "isaias 40:31", "salmos 28:7"] },
        "paz": { pregunta: "paz", respuesta: "Jesús nos da su paz, una paz diferente a la que el mundo da. La paz de Dios, que sobrepasa todo entendimiento, guardará nuestros corazones y pensamientos en Cristo Jesús. En el mundo tendréis aflicción, pero confiad, yo he vencido al mundo. Bienaventurados los que lloran, porque ellos recibirán consolación.", versiculos: ["juan 14:27", "filipenses 4:6-7", "juan 16:33", "mateo 5:4", "isaias 26:3"] },
        "sabiduria": { pregunta: "sabiduría", respuesta: "Si necesitas sabiduría, pídela a Dios, quien da a todos abundantemente y sin reproche. El principio de la sabiduría es el temor de Jehová. Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. La sabiduría que viene de lo alto es primeramente pura, después pacífica, amable, benigna.", versiculos: ["santiago 1:5", "proverbios 3:5-6", "proverbios 9:10", "santiago 3:17"] },
        "esperanza": { pregunta: "esperanza", respuesta: "Dios es el Dios de la esperanza. Él tiene pensamientos de paz y no de mal, para darnos el fin que esperamos. La esperanza no avergüenza, porque el amor de Dios ha sido derramado en nuestros corazones. Deléitate en Jehová, y él te concederá las peticiones de tu corazón.", versiculos: ["jeremias 29:11", "romanos 15:13", "romanos 5:5", "salmos 37:4"] },
        "proposito": { pregunta: "propósito", respuesta: "Dios tiene un propósito y plan para tu vida. Él dice: Yo sé los pensamientos que tengo acerca de vosotros, pensamientos de paz y no de mal, para daros el fin que esperáis. Todas las cosas ayudan a bien a los que aman a Dios. Somos hechura suya, creados en Cristo Jesús para buenas obras. Busca primero el reino de Dios y su justicia.", versiculos: ["jeremias 29:11", "romanos 8:28", "efesios 2:10", "mateo 6:33"] },
        "tentacion": { pregunta: "tentación", respuesta: "Dios es fiel y no permitirá que seamos tentados más de lo que podemos soportar. Junto con la tentación, él dará también la salida para que podamos soportar. Sométanse a Dios, resistan al diablo y huirá de ustedes. Velad y orad para que no entréis en tentación.", versiculos: ["1 corintios 10:13", "santiago 4:7", "mateo 26:41"] },
        "tristeza": { pregunta: "tristeza", respuesta: "Bienaventurados los que lloran, porque ellos recibirán consolación. Jehová está cerca de los quebrantados de corazón. Echa sobre Jehová tu carga, y él te sustentará. Jesús dijo: Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.", versiculos: ["mateo 5:4", "salmos 34:18", "salmos 55:22", "mateo 11:28"] },
        "familia": { pregunta: "familia", respuesta: "La Biblia enseña honrar a padre y madre. Los hijos son herencia de Jehová. Maridos, amen a sus esposas como Cristo amó a la iglesia. Hijos, obedeced en el Señor a vuestros padres. Enseña al niño el camino que debe seguir, y cuando fuere viejo no se apartará de él.", versiculos: ["efesios 5:25", "efesios 6:1-4", "proverbios 22:6", "salmos 127:3", "exodo 20:12"] },
        "dinero": { pregunta: "dinero", respuesta: "La Biblia advierte que el amor al dinero es raíz de todos los males. Busquen primero el reino de Dios y su justicia, y todas estas cosas les serán añadidas. Sean contentos con lo que tienen, porque Dios dijo: No te desampararé, ni te dejaré. Honra a Jehová con tus bienes.", versiculos: ["mateo 6:19-21", "1 timoteo 6:10", "hebreos 13:5", "proverbios 3:9"] },
        "ansiedad": { pregunta: "ansiedad", respuesta: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús. Echa sobre Jehová tu carga, y él te sustentará.", versiculos: ["filipenses 4:6-7", "salmos 55:22", "1 pedro 5:7"] },
        "soledad": { pregunta: "soledad", respuesta: "Dios nunca te deja solo. Él dice: No te desampararé, ni te dejaré. Jehová está cerca de los quebrantados de corazón. Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar. Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.", versiculos: ["hebreos 13:5", "salmos 34:18", "mateo 11:28", "salmos 46:1"] },
        "enfermedad": { pregunta: "enfermedad", respuesta: "Dios es nuestro sanador. Isaías 53:5 dice: Por su llaga fuimos nosotros curados. Jehová es quien te sana. Confía en él con todo tu corazón. Todo lo podemos en Cristo que nos fortalece. Jehová es nuestra fortaleza y refugio.", versiculos: ["isaias 53:5", "filipenses 4:13", "salmos 46:1"] },
        "gratitud": { pregunta: "gratitud", respuesta: "Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús. Dad gracias a Jehová, porque él es bueno, porque para siempre es su misericordia. En todo momento da gracias. La gratitud transforma nuestro corazón.", versiculos: ["1 tesalonicenses 5:18", "salmos 107:1", "filipenses 4:6"] }
    }
};

// ============================================
// VARIABLES GLOBALES
// ============================================
let speechSynthesis = window.speechSynthesis;
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;
let currentUtterance = null;
let spanishVoice = null;
let resumeInterval = null;
let isSpeaking = false;

// Historial y favoritos
let historial = JSON.parse(localStorage.getItem('consultas_historial') || '[]');
let favoritos = JSON.parse(localStorage.getItem('consultas_favoritos') || '[]');
let panelActual = 'historial'; // 'historial' o 'favoritos'

// ============================================
// INICIALIZACIÓN
// ============================================

function initSpeechRecognition() {
    if (!SpeechRecognition) {
        console.warn('Navegador no soporta reconocimiento de voz');
        return null;
    }
    
    recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    recognition.onstart = function() {
        isListening = true;
        updateMicButton(true);
        updateSpeechBubble('Te escucho... habla ahora 🎤');
        updateMicStatus('Escuchando tu pregunta...');
        vibrar(50);
    };
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        console.log('Pregunta reconocida:', transcript);
        
        if (transcript.trim()) {
            document.getElementById('chatInput').value = transcript;
            setTimeout(() => enviarMensaje(), 500);
        }
    };
    
    recognition.onerror = function(event) {
        console.error('Error:', event.error);
        updateMicButton(false);
        
        let errorMessage = '';
        switch(event.error) {
            case 'no-speech': errorMessage = 'No se detectó voz. Intenta de nuevo.'; break;
            case 'audio-capture': errorMessage = 'No se detectó micrófono.'; break;
            case 'not-allowed': errorMessage = 'Permiso de micrófono denegado.'; break;
            default: errorMessage = 'Error al escuchar. Intenta de nuevo.';
        }
        
        updateSpeechBubble(errorMessage);
        updateMicStatus(errorMessage);
        
        setTimeout(() => {
            updateSpeechBubble('¡Toca el micrófono y hazme tu pregunta! 🎤');
            updateMicStatus('');
        }, 3000);
    };
    
    recognition.onend = function() {
        isListening = false;
        updateMicButton(false);
        updateMicStatus('');
    };
    
    return recognition;
}

function cargarVoces() {
    const voices = speechSynthesis.getVoices();
    spanishVoice = voices.find(voice => voice.lang.includes('es')) || voices[0];
}

if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = cargarVoces;
}

cargarVoces();

// ============================================
// TEMA (oscuro/claro)
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('consultas_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('themeIcon').textContent = savedTheme === 'dark' ? '️' : '🌙';
}

document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('consultas_theme', newTheme);
    document.getElementById('themeIcon').textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

initTheme();

// ============================================
// HISTORIAL Y FAVORITOS
// ============================================
function guardarEnHistorial(pregunta, respuesta, tipo) {
    const entrada = {
        id: Date.now(),
        pregunta: pregunta,
        respuesta: respuesta,
        tipo: tipo,
        timestamp: new Date().toISOString()
    };
    
    historial.unshift(entrada);
    if (historial.length > 100) historial.pop(); // Máximo 100 entradas
    localStorage.setItem('consultas_historial', JSON.stringify(historial));
    actualizarBadges();
}

function toggleFavorito(id) {
    const index = favoritos.findIndex(f => f.id === id);
    if (index > -1) {
        favoritos.splice(index, 1);
        mostrarToast('Eliminado de favoritos');
    } else {
        const item = historial.find(h => h.id === id);
        if (item) {
            favoritos.unshift({...item});
            mostrarToast('⭐ Agregado a favoritos');
            vibrar([50, 50, 50]);
        }
    }
    localStorage.setItem('consultas_favoritos', JSON.stringify(favoritos));
    actualizarBadges();
    renderPanel();
}

function actualizarBadges() {
    document.getElementById('historyBadge').textContent = historial.length;
    document.getElementById('favoritesBadge').textContent = favoritos.length;
    document.getElementById('statQuestions').textContent = historial.length;
    document.getElementById('statVerses').textContent = historial.filter(h => h.tipo === 'versiculo').length;
}

function renderPanel() {
    const content = document.getElementById('sidePanelContent');
    const title = document.getElementById('sidePanelTitle');
    const actions = document.getElementById('panelActions');
    
    if (panelActual === 'historial') {
        title.textContent = '📜 Historial';
        actions.style.display = 'flex';
        renderLista(historial, content, 'No hay consultas aún');
    } else {
        title.textContent = '⭐ Favoritos';
        actions.style.display = 'none';
        renderLista(favoritos, content, 'No hay favoritos aún');
    }
}

function renderLista(lista, container, emptyMsg) {
    if (lista.length === 0) {
        container.innerHTML = `<div class="empty-state"><p>${emptyMsg}</p></div>`;
        return;
    }
    
    container.innerHTML = lista.map(item => {
        const fecha = new Date(item.timestamp);
        const fechaStr = fecha.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
        const esFav = favoritos.some(f => f.id === item.id);
        const respuestaCorta = item.respuesta.replace(/<[^>]*>/g, '').substring(0, 100) + '...';
        
        return `
            <div class="history-item ${esFav ? 'favorito' : ''}" onclick="cargarDesdeHistorial(${item.id})">
                <div class="h-question">${item.pregunta}</div>
                <div class="h-answer">${respuestaCorta}</div>
                <div class="h-time">${fechaStr} ${esFav ? '⭐' : ''}</div>
            </div>
        `;
    }).join('');
}

function cargarDesdeHistorial(id) {
    const item = historial.find(h => h.id === id) || favoritos.find(f => f.id === id);
    if (item) {
        document.getElementById('chatInput').value = item.pregunta;
        cerrarPanel();
        enviarMensaje();
    }
}

function filtrarPanel() {
    const query = document.getElementById('searchPanel').value.toLowerCase();
    const lista = panelActual === 'historial' ? historial : favoritos;
    const filtrada = lista.filter(item => 
        item.pregunta.toLowerCase().includes(query) || 
        item.respuesta.toLowerCase().includes(query)
    );
    renderLista(filtrada, document.getElementById('sidePanelContent'), 'Sin resultados');
}

function exportarHistorial() {
    if (historial.length === 0) {
        mostrarToast('No hay historial para exportar');
        return;
    }
    
    let texto = 'CONSULTAS BÍBLICAS - HISTORIAL\n';
    texto += '================================\n\n';
    texto += `Total de consultas: ${historial.length}\n`;
    texto += `Exportado: ${new Date().toLocaleString('es-ES')}\n\n`;
    
    historial.forEach((item, i) => {
        const fecha = new Date(item.timestamp).toLocaleString('es-ES');
        texto += `--- Consulta #${i + 1} ---\n`;
        texto += `Fecha: ${fecha}\n`;
        texto += `Pregunta: ${item.pregunta}\n`;
        texto += `Respuesta: ${item.respuesta.replace(/<[^>]*>/g, '')}\n\n`;
    });
    
    const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consultas_biblicas_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    mostrarToast(' Historial exportado');
}

function limpiarHistorial() {
    if (historial.length === 0) {
        mostrarToast('El historial ya está vacío');
        return;
    }
    
    if (confirm('¿Estás seguro de borrar todo el historial? Esta acción no se puede deshacer.')) {
        historial = [];
        localStorage.setItem('consultas_historial', JSON.stringify(historial));
        actualizarBadges();
        renderPanel();
        mostrarToast('🗑️ Historial borrado');
        vibrar([100, 50, 100]);
    }
}

// ============================================
// PANEL LATERAL
// ============================================
document.getElementById('historyToggle').addEventListener('click', () => {
    panelActual = 'historial';
    renderPanel();
    abrirPanel();
});

document.getElementById('favoritesToggle').addEventListener('click', () => {
    panelActual = 'favoritos';
    renderPanel();
    abrirPanel();
});

function abrirPanel() {
    document.getElementById('sidePanel').classList.add('open');
    crearOverlay();
}

function cerrarPanel() {
    document.getElementById('sidePanel').classList.remove('open');
    const overlay = document.querySelector('.overlay');
    if (overlay) overlay.remove();
}

function crearOverlay() {
    if (!document.querySelector('.overlay')) {
        const overlay = document.createElement('div');
        overlay.className = 'overlay active';
        overlay.onclick = cerrarPanel;
        document.body.appendChild(overlay);
    }
}

// ============================================
// CONTROL DE MICRÓFONO
// ============================================
function toggleMicrophone() {
    if (!recognition) recognition = initSpeechRecognition();
    if (!recognition) {
        alert('Tu navegador no soporta reconocimiento de voz. Usa Chrome o Edge.');
        return;
    }
    
    if (isListening) {
        recognition.stop();
        updateMicButton(false);
        updateSpeechBubble('¡Toca el micrófono y hazme tu pregunta! 🎤');
        updateMicStatus('');
    } else {
        try {
            recognition.start();
        } catch (error) {
            console.error('Error:', error);
            updateSpeechBubble('Error con el micrófono.');
        }
    }
}

function updateMicButton(listening) {
    const micButton = document.getElementById('micButton');
    const micText = document.getElementById('micText');
    const fabMic = document.getElementById('fabMic');
    
    if (listening) {
        micButton.classList.add('listening');
        micText.textContent = 'Escuchando...';
        fabMic.classList.add('listening');
    } else {
        micButton.classList.remove('listening');
        micText.textContent = 'Preguntar con voz';
        fabMic.classList.remove('listening');
    }
}

function updateSpeechBubble(text) {
    document.getElementById('speechBubble').textContent = text;
}

function updateMicStatus(text) {
    const status = document.getElementById('micStatus');
    if (text) {
        status.textContent = text;
        status.classList.add('active');
    } else {
        status.textContent = '';
        status.classList.remove('active');
    }
}

// ============================================
// CHAT
// ============================================
document.getElementById('chatInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') enviarMensaje();
});

function enviarPreguntaRapida(pregunta) {
    document.getElementById('chatInput').value = pregunta;
    enviarMensaje();
}

function enviarMensaje() {
    const input = document.getElementById('chatInput');
    const mensaje = input.value.trim();
    
    if (!mensaje) return;
    
    speechSynthesis.cancel();
    detenerResumeInterval();
    isSpeaking = false;
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('talkingWaves').classList.remove('active');
    
    agregarMensaje(mensaje, 'user');
    input.value = '';
    
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.disabled = true;
    mostrarTypingIndicator();
    
    setTimeout(() => {
        procesarPregunta(mensaje);
        sendBtn.disabled = false;
    }, 800);
}

function agregarMensaje(texto, tipo, esVersiculo = false, esTema = false) {
    const container = document.getElementById('messagesContainer');
    const welcome = container.querySelector('.welcome-message');
    if (welcome) welcome.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${tipo}`;
    const avatar = tipo === 'bot' ? '👴' : '👤';
    
    let accionesHTML = '';
    if (tipo === 'bot') {
        accionesHTML = `
            <div class="message-actions">
                <button class="msg-action-btn" onclick="copiarMensaje(this)"> Copiar</button>
                <button class="msg-action-btn" onclick="compartirMensaje(this)">📤 Compartir</button>
            </div>
        `;
    }
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div>
            <div class="message-content ${esVersiculo ? 'verse' : ''}">${texto}</div>
            ${accionesHTML}
        </div>
    `;
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
    
    return messageDiv;
}

function copiarMensaje(btn) {
    const content = btn.closest('.message').querySelector('.message-content').innerText;
    navigator.clipboard.writeText(content).then(() => {
        const original = btn.innerHTML;
        btn.innerHTML = '✓ Copiado';
        setTimeout(() => btn.innerHTML = original, 1500);
        mostrarToast('📋 Copiado al portapapeles');
    });
}

function compartirMensaje(btn) {
    const content = btn.closest('.message').querySelector('.message-content').innerText;
    const textoCompleto = `${content}\n\n— Consultas Bíblicas net12`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Consulta Bíblica',
            text: textoCompleto
        }).catch(() => {});
    } else {
        const url = `https://wa.me/?text=${encodeURIComponent(textoCompleto)}`;
        window.open(url, '_blank');
    }
}

function mostrarTypingIndicator() {
    const container = document.getElementById('messagesContainer');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">👴</div>
        <div class="typing-indicator"><span></span><span></span><span></span></div>
    `;
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
}

function ocultarTypingIndicator() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
}

function procesarPregunta(pregunta) {
    ocultarTypingIndicator();
    const preguntaLower = pregunta.toLowerCase().trim();
    
    // Buscar versículo
    const versiculo = buscarVersiculo(preguntaLower);
    if (versiculo) {
        const respuestaHTML = `<span class="verse-reference">📖 ${versiculo.referencia}</span>"${versiculo.texto}"`;
        agregarMensaje(respuestaHTML, 'bot', true);
        guardarEnHistorial(pregunta, `${versiculo.referencia}: ${versiculo.texto}`, 'versiculo');
        leerEnVozAlta(`${versiculo.referencia}. ${versiculo.texto}`);
        updateSpeechBubble('¡Aquí está tu versículo! 📖');
        return;
    }
    
    // Buscar tema
    for (const clave in bibliaDB.respuestas) {
        const tema = bibliaDB.respuestas[clave];
        if (preguntaLower.includes(tema.pregunta) || 
            preguntaLower.includes(clave) ||
            tema.pregunta.split(' ').some(palabra => preguntaLower.includes(palabra))) {
            
            let respuestaCompleta = tema.respuesta;
            if (tema.versiculos && tema.versiculos.length > 0) {
                respuestaCompleta += '\n\n<b>Versículos relacionados:</b>\n';
                tema.versiculos.forEach(ref => {
                    const vers = bibliaDB.versiculos[ref];
                    if (vers) respuestaCompleta += `\n📖 ${vers.referencia}`;
                });
            }
            
            agregarMensaje(respuestaCompleta.replace(/\n/g, '<br>'), 'bot', false, true);
            guardarEnHistorial(pregunta, tema.respuesta, 'tema');
            leerEnVozAlta(tema.respuesta);
            updateSpeechBubble('¡Espero que te ayude! 🙏');
            return;
        }
    }
    
    const respuestaDefault = "Hijo mío, esa es una pregunta muy interesante. Te recomiendo buscar en la Biblia con oración y pedir sabiduría a Dios, pues él da a todos abundantemente. Recuerda que la Palabra de Dios es lámpara a nuestros pies y lumbrera a nuestro camino. ¿Hay algún tema específico sobre el que te gustaría saber más?";
    agregarMensaje(respuestaDefault, 'bot');
    guardarEnHistorial(pregunta, respuestaDefault, 'general');
    leerEnVozAlta(respuestaDefault);
    updateSpeechBubble('¿Tienes otra pregunta? 🤔');
}

function buscarVersiculo(texto) {
    texto = texto.toLowerCase().replace(/[¿?]/g, '').replace(/versículo|versiculo|capítulo|capitulo/g, '').trim();
    if (bibliaDB.versiculos[texto]) return bibliaDB.versiculos[texto];
    for (const clave in bibliaDB.versiculos) {
        if (texto.includes(clave) || clave.includes(texto)) return bibliaDB.versiculos[clave];
    }
    return null;
}

// ============================================
// VOZ SIN CORTES
// ============================================
function leerEnVozAlta(texto) {
    speechSynthesis.cancel();
    detenerResumeInterval();
    
    texto = texto.replace(/<[^>]*>/g, '').replace(/📖/g, '').replace(/\n/g, '. ');
    const oraciones = dividirEnOraciones(texto);
    
    let indiceActual = 0;
    isSpeaking = true;
    updateSpeechBubble('Déjame leerte esto... 📖');
    document.getElementById('stopBtn').style.display = 'flex';
    document.getElementById('talkingWaves').classList.add('active');
    
    function leerSiguienteOracion() {
        if (indiceActual >= oraciones.length) {
            isSpeaking = false;
            updateSpeechBubble('¡Toca el micrófono para otra pregunta! 🎤');
            detenerResumeInterval();
            document.getElementById('stopBtn').style.display = 'none';
            document.getElementById('talkingWaves').classList.remove('active');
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
        if (spanishVoice) utterance.voice = spanishVoice;
        
        utterance.onend = function() {
            indiceActual++;
            setTimeout(leerSiguienteOracion, 100);
        };
        
        utterance.onerror = function() {
            indiceActual++;
            setTimeout(leerSiguienteOracion, 100);
        };
        
        iniciarResumeInterval();
        speechSynthesis.speak(utterance);
        currentUtterance = utterance;
    }
    
    leerSiguienteOracion();
}

function detenerVoz() {
    speechSynthesis.cancel();
    detenerResumeInterval();
    isSpeaking = false;
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('talkingWaves').classList.remove('active');
    updateSpeechBubble('¡Toca el micrófono para otra pregunta! ');
    mostrarToast('⏹️ Voz detenida');
}

function iniciarResumeInterval() {
    detenerResumeInterval();
    resumeInterval = setInterval(() => {
        if (speechSynthesis.speaking && !speechSynthesis.paused) {
            speechSynthesis.pause();
            speechSynthesis.resume();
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

// ============================================
// UTILIDADES
// ============================================
function vibrar(pattern) {
    if (navigator.vibrate) navigator.vibrate(pattern);
}

function mostrarToast(mensaje) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = mensaje;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

function toggleCharacter() {
    document.getElementById('characterSection').classList.toggle('mobile-open');
}

// ============================================
// INICIALIZACIÓN FINAL
// ============================================
window.addEventListener('load', () => {
    initSpeechRecognition();
    actualizarBadges();
    
    setTimeout(() => {
        const bienvenida = "¡Bienvenido, hijo mío! Soy tu guía bíblico. Toca el botón del micrófono y hazme tu pregunta sobre la Biblia. Puedo ayudarte con versículos, temas sobre amor, fe, salvación, oración, y mucho más. ¿En qué puedo ayudarte hoy?";
        agregarMensaje(bienvenida, 'bot');
        leerEnVozAlta(bienvenida);
    }, 500);
});

window.addEventListener('beforeunload', () => {
    speechSynthesis.cancel();
    detenerResumeInterval();
});