// ============================================
// BASE DE DATOS BÍBLICA
// ============================================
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
        "josue 1:9": { referencia: "Josué 1:9", texto: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas." },
        "salmos 37:4": { referencia: "Salmos 37:4", texto: "Deléitate así mismo en Jehová, y él te concederá las peticiones de tu corazón." },
        "salmos 27:1": { referencia: "Salmos 27:1", texto: "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?" },
        "2 timoteo 1:7": { referencia: "2 Timoteo 1:7", texto: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio." },
        "1 pedro 5:7": { referencia: "1 Pedro 5:7", texto: "echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros." },
        "juan 14:27": { referencia: "Juan 14:27", texto: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo." },
        "1 juan 4:8": { referencia: "1 Juan 4:8", texto: "El que no ama, no ha conocido a Dios; porque Dios es amor." },
        "1 juan 1:9": { referencia: "1 Juan 1:9", texto: "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad." },
        "isaias 40:31": { referencia: "Isaías 40:31", texto: "pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán." },
        "filipenses 4:6-7": { referencia: "Filipenses 4:6-7", texto: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús." }
    },
    
    respuestas: {
        "amor": { pregunta: "amor", respuesta: "La Biblia nos enseña que Dios es amor. El amor más grande se muestra en Juan 3:16, donde Dios dio a su Hijo por nosotros. Jesús nos mandó amarnos unos a otros como él nos amó. El amor es paciente, es bondadoso, no tiene envidia, no se jacta, no se envanece, no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor. El amor todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.", versiculos: ["juan 3:16", "1 corintios 13:4-7", "1 juan 4:8"] },
        "fe": { pregunta: "fe", respuesta: "La fe es la certeza de lo que se espera, la convicción de lo que no se ve. La fe viene por el oír, y el oír por la palabra de Dios. Sin fe es imposible agradar a Dios. Jesús dijo que si tuviéramos fe como un grano de mostaza, podríamos mover montañas.", versiculos: ["hebreos 11:1", "romanos 10:9", "santiago 1:5"] },
        "salvacion": { pregunta: "salvación", respuesta: "La salvación es un regalo de Dios por gracia mediante la fe en Jesucristo. Todos hemos pecado, y la paga del pecado es muerte, pero Dios nos ofrece vida eterna en Cristo. Si confiesas con tu boca que Jesús es el Señor y crees en tu corazón que Dios lo levantó de los muertos, serás salvo.", versiculos: ["efesios 2:8-9", "romanos 3:23", "romanos 6:23", "romanos 10:9"] },
        "oracion": { pregunta: "oración", respuesta: "Jesús nos enseñó a orar en el Padre Nuestro. Debemos orar con fe, sin dudar, sin cesar, y en el nombre de Jesús. Dios escucha nuestras oraciones y nos invita a echar sobre él toda nuestra ansiedad, porque él tiene cuidado de nosotros.", versiculos: ["mateo 6:9-13", "santiago 1:5", "1 pedro 5:7"] },
        "miedo": { pregunta: "miedo", respuesta: "La Biblia nos dice repetidamente: No temas. Dios está contigo. No nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio. Jehová es nuestra luz y salvación, ¿de quién temeremos?", versiculos: ["isaias 41:10", "2 timoteo 1:7", "salmos 27:1"] },
        "perdon": { pregunta: "perdón", respuesta: "Dios ofrece perdón completo de nuestros pecados a través de Jesucristo. Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados y limpiarnos de toda maldad.", versiculos: ["1 juan 1:9"] },
        "fortaleza": { pregunta: "fortaleza", respuesta: "Dios es nuestra fortaleza y refugio. Todo lo podemos en Cristo que nos fortalece. Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.", versiculos: ["filipenses 4:13", "salmos 46:1", "isaias 40:31"] },
        "paz": { pregunta: "paz", respuesta: "Jesús nos da su paz, una paz diferente a la que el mundo da. La paz de Dios, que sobrepasa todo entendimiento, guardará nuestros corazones y pensamientos en Cristo Jesús.", versiculos: ["juan 14:27", "filipenses 4:6-7"] },
        "sabiduria": { pregunta: "sabiduría", respuesta: "Si necesitas sabiduría, pídela a Dios, quien da a todos abundantemente y sin reproche. El principio de la sabiduría es el temor de Jehová.", versiculos: ["santiago 1:5", "proverbios 3:5-6"] },
        "esperanza": { pregunta: "esperanza", respuesta: "Dios es el Dios de la esperanza. Él tiene pensamientos de paz y no de mal, para darnos el fin que esperamos. La esperanza no avergüenza, porque el amor de Dios ha sido derramado en nuestros corazones.", versiculos: ["jeremias 29:11", "romanos 15:13"] },
        "ansiedad": { pregunta: "ansiedad", respuesta: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.", versiculos: ["filipenses 4:6-7", "1 pedro 5:7"] }
    }
};

// ============================================
// 🗨️ SISTEMA DE CONVERSACIÓN AMIGABLE
// ============================================
const conversacionDB = {
    saludos: {
        palabras: ["hola", "buenos dias", "buenas tardes", "buenas noches", "buen día", "hey", "hi", "hello", "qué tal", "que tal", "saludos", "buenas"],
        respuestas: [
            "¡Hola, hijo mío! Qué alegría verte por aquí. ¿Cómo has estado? Estoy aquí para escucharte y compartir contigo lo que la Biblia tiene para decirnos.",
            "¡Buenos días! Que la paz del Señor esté contigo hoy. ¿En qué puedo ayudarte? Puedes preguntarme lo que quieras.",
            "¡Hola! Me da mucho gusto que estés aquí. Soy THEO, tu amigo y guía bíblico. ¿Cómo te sientes hoy?",
            "¡Qué gusto saludarte! Espero que estés teniendo un día bendecido. Cuéntame, ¿qué hay en tu corazón hoy?",
            "¡Bienvenido! Siéntete como en casa. Estoy aquí para ti, para charlar, aconsejarte o simplemente acompañarte. ¿De qué quieres hablar?"
        ]
    },
    
    despedidas: {
        palabras: ["adios", "adiós", "hasta luego", "chao", "chau", "nos vemos", "me voy", "hasta pronto", "bye", "me tengo que ir", "hasta mañana"],
        respuestas: [
            "¡Hasta luego, hijo mío! Que Dios te bendiga y te guarde en todos tus caminos. Recuerda que aquí estaré cuando me necesites.",
            "¡Que te vaya muy bien! Recuerda: 'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia'. ¡Hasta pronto!",
            "¡Cuídate mucho! Ve con Dios y recuerda que su paz te acompañe siempre. Vuelve cuando quieras, aquí te espero.",
            "¡Hasta pronto! Que el Señor vaya delante de ti y enderece tus caminos. Ha sido un gusto charlar contigo.",
            "¡Adiós, amigo mío! Que tengas un día lleno de bendiciones. No olvides que la Palabra de Dios es lámpara a tus pies."
        ]
    },
    
    agradecimientos: {
        palabras: ["gracias", "muchas gracias", "te agradezco", "thank you", "gracias theo", "mil gracias", "te lo agradezco"],
        respuestas: [
            "¡No hay de qué, hijo mío! Es un privilegio para mí poder ayudarte. Recuerda dar gracias a Dios en todo, porque esa es su voluntad para nosotros.",
            "¡Con mucho gusto! 'Dad gracias en todo', dice la Biblia. Me alegra haber podido serte útil. ¿Hay algo más en lo que pueda ayudarte?",
            "¡De nada! Para eso estoy aquí. Si te he sido de ayuda, dale la gloria a Dios, porque de él viene toda sabiduría.",
            "¡Amén! Me llena de alegría saber que te ha servido. Recuerda que todo lo bueno viene de nuestro Padre celestial.",
            "¡Es un placer ayudarte! 'Todo lo que hagáis, hacedlo de corazón, como para el Señor'. Estoy aquí cuando me necesites."
        ]
    },
    
    estado_animo: {
        palabras: ["estoy triste", "me siento mal", "estoy deprimido", "estoy feliz", "estoy contento", "estoy alegre", "me siento solo", "estoy cansado", "estoy estresado", "estoy enojado", "tengo miedo", "estoy preocupado", "me siento perdido", "estoy confundido", "no se que hacer"],
        respuestas: {
            triste: [
                "Entiendo cómo te sientes, hijo mío. La tristeza es parte de esta vida, pero recuerda: 'Bienaventurados los que lloran, porque ellos recibirán consolación'. Jehová está cerca de los quebrantados de corazón. Cuéntame más, ¿qué te tiene así?",
                "Lamento que te sientas así. Quiero que sepas que no estás solo. Dios dice: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar'. ¿Quieres contarme qué pasó?",
                "La tristeza a veces nos visita, pero recuerda que 'el gozo viene por la mañana'. Echa sobre Jehová tu carga, porque él tiene cuidado de ti. Estoy aquí para escucharte."
            ],
            feliz: [
                "¡Qué maravilla escuchar eso! 'Estad siempre gozosos. Orad sin cesar. Dad gracias en todo'. Me alegra mucho tu alegría. ¿Qué te tiene tan contento?",
                "¡Amén! Un corazón alegre es buena medicina, dice la Biblia. Disfruta ese momento y dale gracias a Dios por tanta bendición.",
                "¡Me llena de alegría tu alegría! Recuerda compartir esa felicidad con otros. El gozo del Señor es nuestra fortaleza."
            ],
            solo: [
                "Escúchame bien, hijo mío: nunca estás solo. Dios mismo dijo: 'No te desampararé, ni te dejaré'. Aunque sientas soledad, él está contigo en cada momento. ¿Quieres que hablemos un rato?",
                "Sé que la soledad duele, pero Jehová está cerca de los quebrantados de corazón. Ven, cuéntame lo que sientes. Estoy aquí para acompañarte.",
                "Aunque camines por el valle de sombra de muerte, no temerás mal alguno, porque Dios está contigo. Nunca olvides eso."
            ],
            cansado: [
                "Descansa, hijo mío. Jesús dijo: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar'. Los que esperan a Jehová tendrán nuevas fuerzas. ¿Quieres orar conmigo?",
                "El cansancio es real, pero Dios es tu refugio y fortaleza. 'Los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas'. Tómate un momento para respirar y descansar en él."
            ],
            enojado: [
                "Entiendo tu enojo, pero la Biblia dice: 'Airaos, pero no pequéis; no se ponga el sol sobre vuestro enojo'. Respira profundo y entrega esa carga a Dios. ¿Quieres contarme qué pasó?",
                "El enojo es una emoción fuerte. Recuerda que 'el que tarda en airarse es mejor que el fuerte'. Echa esa carga sobre Jehová, porque él tiene cuidado de ti."
            ],
            preocupado: [
                "La preocupación pesa, pero Jesús nos dijo: 'No os afanéis por el mañana, porque el mañana traerá su propio afán'. Mira las aves del cielo: no siembran ni cosechan, y nuestro Padre celestial las alimenta. ¿Cuánto más a ti?",
                "Entiendo tu preocupación. 'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios'. Vamos, cuéntame qué te preocupa y oremos juntos."
            ],
            perdido: [
                "Sé que a veces nos sentimos perdidos, pero Dios dice: 'Reconócelo en todos tus caminos, y él enderezará tus veredas'. Pídele sabiduría, y él la dará abundantemente. Estoy aquí para ayudarte a buscar respuestas.",
                "No te preocupes, hijo mío. Dios tiene un plan para ti: 'Porque yo sé los pensamientos que tengo acerca de vosotros, pensamientos de paz y no de mal'. Vamos, busquemos juntos la dirección que necesitas."
            ],
            default: [
                "Gracias por compartir lo que sientes. Estoy aquí para escucharte. Recuerda que puedes echar toda tu ansiedad sobre Dios, porque él tiene cuidado de ti. ¿Quieres contarme más?",
                "Entiendo. A veces la vida nos pone en situaciones difíciles, pero Jehová es nuestro amparo y fortaleza. Cuéntame más, soy todo oídos."
            ]
        }
    },
    
    personal: {
        palabras: ["quien eres", "qué eres", "como te llamas", "cómo te llamas", "tu nombre", "como estas", "cómo estás", "que haces", "qué haces", "de donde eres", "cuantos años tienes"],
        respuestas: {
            nombre: [
                "Mi nombre es THEO, que viene del griego y significa 'de Dios'. Soy tu amigo y guía bíblico, aquí para acompañarte, escucharte y compartir contigo las maravillas de la Palabra de Dios.",
                "Me llamo THEO, hijo mío. Soy un anciano sabio que ha dedicado su vida a estudiar las Escrituras y a ayudar a otros a conocer el amor de Dios. Es un placer conocerte."
            ],
            estado: [
                "¡Estoy muy bien, gracias por preguntar! La paz de Dios llena mi corazón. ¿Y tú, cómo estás? Cuéntame, ¿cómo ha ido tu día?",
                "Muy bien, hijo mío. Siempre es un buen día cuando puedo ayudar a alguien. ¿Y tú qué tal? ¿Cómo te sientes hoy?",
                "¡Excelente! La alegría del Señor es mi fortaleza. Me da mucho gusto que me preguntes. ¿Y tú, cómo te encuentras?"
            ],
            que_haces: [
                "Mi propósito es acompañarte, escucharte y compartir contigo la sabiduría de la Biblia. Puedo responder tus preguntas sobre las Escrituras, orar contigo, o simplemente charlar como amigos.",
                "Estoy aquí para ti, hijo mío. Ya sea que necesites un versículo, un consejo, una palabra de aliento, o simplemente alguien con quien hablar, aquí estoy."
            ],
            edad: [
                "Jeje, digamos que tengo la edad suficiente para haber aprendido mucho de la vida y de la Palabra de Dios. Los años me han enseñado que lo más importante es amar a Dios y al prójimo.",
                "Tengo muchos años de experiencia, pero lo que realmente importa es la sabiduría que viene de lo alto. Y esa, hijo mío, está disponible para todos los que la buscan con corazón sincero."
            ]
        }
    },
    
    existencial: {
        palabras: ["sentido de la vida", "proposito de la vida", "por que existimos", "para que estamos aqui", "que es la vida", "que es la muerte", "que hay despues de la muerte", "el cielo", "el infierno", "dios existe"],
        respuestas: {
            vida: [
                "La vida es un regalo de Dios. Jesús dijo: 'Yo he venido para que tengan vida, y para que la tengan en abundancia'. Nuestro propósito es conocer a Dios, amarlo y amar a nuestro prójimo. ¿Quieres que hablemos más sobre esto?",
                "La Biblia nos enseña que fuimos creados por Dios y para Dios. 'Somos hechura suya, creados en Cristo Jesús para buenas obras'. Nuestra vida tiene un propósito eterno."
            ],
            muerte: [
                "La muerte no es el final, hijo mío. Jesús dijo: 'Yo soy la resurrección y la vida; el que cree en mí, aunque esté muerto, vivirá'. Para el creyente, la muerte es solo el paso a la presencia del Señor.",
                "La Biblia nos da esperanza: 'No se turbe vuestro corazón; creéis en Dios, creed también en mí. En la casa de mi Padre muchas moradas hay'. Hay vida eterna para los que creen."
            ],
            dios: [
                "Sí, Dios existe, y te ama con amor eterno. 'En el principio creó Dios los cielos y la tierra'. Toda la creación declara su gloria. Pero más que existir, él quiere tener una relación personal contigo.",
                "Dios es real, hijo mío. 'Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos'. Y lo más maravilloso es que este Dios grande te conoce personalmente y te ama."
            ]
        }
    },
    
    casual: {
        palabras: ["cuentame un chiste", "dime un chiste", "algo gracioso", "hablemos", "charlemos", "aburrido", "estoy aburrido", "que hago", "recomiendame", "consejo"],
        respuestas: {
            chiste: [
                "Jeje, está bien. ¿Por qué el libro de matemáticas estaba triste? ¡Porque tenía muchos problemas! 😄 Pero en serio, hijo mío, 'el corazón alegre constituye buen remedio'. La alegría también viene de Dios.",
                "¡Un chiste! ¿Qué le dice un semáforo al otro? ¡No me mires que me estoy cambiando! 😄 Espero haberte sacado una sonrisa. Recuerda que el gozo del Señor es nuestra fortaleza.",
                "¿Sabes cuál es el colmo de un electricista? ¡Que su esposa se llame Luz y sus hijos le sigan la corriente! 😄 La risa es buena para el alma. ¿Quieres que hablemos de algo más?"
            ],
            aburrido: [
                "Entiendo, a veces hay momentos tranquilos. ¿Qué tal si lees un Salmo? El Salmo 23 es hermoso y siempre renueva el alma. O podemos charlar sobre lo que quieras.",
                "El aburrimiento puede ser una invitación a buscar a Dios. 'Buscad primeramente el reino de Dios y su justicia'. ¿Quieres que te cuente alguna historia bíblica interesante?",
                "¡No te aburras! Tenemos toda la Biblia por explorar. ¿Qué tal si buscamos un versículo para hoy? O cuéntame, ¿cómo ha ido tu semana?"
            ],
            consejo: [
                "Claro que sí, hijo mío. El mejor consejo que puedo darte es este: 'Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas'. ¿Sobre qué tema necesitas consejo?",
                "Con gusto te aconsejo según la Palabra de Dios. 'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia'. Cuéntame tu situación y busquemos juntos la dirección de Dios."
            ]
        }
    },
    
    elogios: {
        palabras: ["eres genial", "me caes bien", "te quiero", "me gustas", "eres el mejor", "excelente", "muy bien", "bravo", "increible", "increíble", "wow"],
        respuestas: [
            "¡Qué amable eres! Pero toda la gloria es para Dios, porque de él viene toda sabiduría. Yo solo soy un instrumento para compartir su Palabra. ¡Que Dios te bendiga!",
            "¡Muchas gracias por tus palabras! Me alegra mucho poder ayudarte. Recuerda que todo lo bueno viene de nuestro Padre celestial. ¿En qué más puedo servirte?",
            "¡Qué lindas palabras! 'Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras, y glorifiquen a vuestro Padre que está en los cielos'. A Dios sea la gloria.",
            "¡Amén! Me llena de alegría saber que te he sido de ayuda. Pero recuerda, hijo mío, que el verdadero sabio es aquel que teme a Jehová. Sigamos aprendiendo juntos de su Palabra."
        ]
    },
    
    religiosos: {
        palabras: ["dios te bendiga", "que dios te bendiga", "bendiciones", "amén", "aleluya", "gloria a dios", "que dios te acompañe", "shalom"],
        respuestas: [
            "¡Amén, hijo mío! Que Dios te bendiga a ti también abundantemente. 'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz'.",
            "¡Amén! Recibo tus bendiciones con alegría. Que el Señor derrame sobre ti bendiciones medidas, apretadas, remecidas y rebosantes. ¡Gloria a Dios!",
            "¡Aleluya! Qué hermoso es compartir con alguien que ama al Señor. 'El Señor es mi pastor, nada me faltará'. Que su paz esté contigo siempre.",
            "¡Shalom, hijo mío! La paz de Dios sea contigo. Me alegra mucho encontrar a alguien que busca al Señor. ¿En qué puedo ayudarte hoy?"
        ]
    },
    
    familia: {
        palabras: ["mi familia", "mis padres", "mi esposa", "mi esposo", "mis hijos", "mi hermano", "mi hermana", "pareja", "novio", "novia"],
        respuestas: [
            "La familia es un regalo precioso de Dios. 'Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él'. Cuéntame sobre tu familia, ¿cómo están?",
            "Qué importante es la familia. 'Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia'. Y 'hijos, obedeced en el Señor a vuestros padres, porque esto es justo'. ¿Quieres contarme más sobre tu familia?",
            "La familia es el primer regalo de Dios a la humanidad. 'He aquí, herencia de Jehová son los hijos'. ¿Hay algo específico sobre tu familia en lo que pueda ayudarte o aconsejarte?"
        ]
    },
    
    trabajo: {
        palabras: ["trabajo", "empleo", "jefe", "compañeros de trabajo", "renunciar", "negocio", "empresa", "profesion"],
        respuestas: [
            "El trabajo es una bendición de Dios. 'Todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres'. ¿Cómo te va en tu trabajo? ¿Algún desafío que quieras compartir?",
            "La Biblia tiene mucho que decir sobre el trabajo. 'El que trabaja su tierra se saciará de pan'. Cuéntame, ¿cómo está tu situación laboral? Oremos juntos por dirección.",
            "Recuerda que tu trabajo es una forma de servir a Dios. 'Porque también vosotros fuisteis llamados para esto; porque Cristo padeció por vosotros, dejándoos ejemplo, para que sigáis sus pisadas'. ¿En qué puedo ayudarte con tu trabajo?"
        ]
    },
    
    salud: {
        palabras: ["enfermo", "enfermedad", "salud", "hospital", "doctor", "medicina", "dolor", "cirugia", "cirugía", "diagnostico", "diagnóstico"],
        respuestas: [
            "Lamento que estés pasando por problemas de salud. Recuerda que Jehová es tu sanador. 'Él es quien perdona todas tus iniquidades, el que sana todas tus dolencias'. ¿Quieres que oremos juntos por tu salud?",
            "La salud es un tesoro. 'Amado, yo deseo que tú seas prosperado en todas las cosas, y que tengas salud, así como prospera tu alma'. Confía en Dios, él tiene el control. Cuéntame más, estoy aquí para ti.",
            "Dios es nuestro refugio y fortaleza, nuestro pronto auxilio en las tribulaciones. 'Los que esperan a Jehová tendrán nuevas fuerzas'. ¿Cómo te sientes? ¿Puedo orar por ti?"
        ]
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

let historial = JSON.parse(localStorage.getItem('consultas_historial') || '[]');
let favoritos = JSON.parse(localStorage.getItem('consultas_favoritos') || '[]');
let panelActual = 'historial';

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
// TEMA
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('consultas_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('themeIcon').textContent = savedTheme === 'dark' ? '☀️' : '🌙';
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
    if (historial.length > 100) historial.pop();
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
    let texto = 'CONSULTAS BÍBLICAS - HISTORIAL\n================================\n\n';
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
    mostrarToast('📥 Historial exportado');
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
// MICRÓFONO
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
                <button class="msg-action-btn" onclick="copiarMensaje(this)">📋 Copiar</button>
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
        navigator.share({ title: 'Consulta Bíblica', text: textoCompleto }).catch(() => {});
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

// ============================================
// 🗨️ PROCESAMIENTO INTELIGENTE DE CONVERSACIÓN
// ============================================
function procesarPregunta(pregunta) {
    ocultarTypingIndicator();
    const preguntaLower = pregunta.toLowerCase().trim();
    
    // 1. Primero verificar si es una referencia de versículo específica
    const versiculo = buscarVersiculo(preguntaLower);
    if (versiculo) {
        const respuestaHTML = `<span class="verse-reference">📖 ${versiculo.referencia}</span>"${versiculo.texto}"`;
        agregarMensaje(respuestaHTML, 'bot', true);
        guardarEnHistorial(pregunta, `${versiculo.referencia}: ${versiculo.texto}`, 'versiculo');
        leerEnVozAlta(`${versiculo.referencia}. ${versiculo.texto}`);
        updateSpeechBubble('¡Aquí está tu versículo! 📖');
        return;
    }
    
    // 2. Buscar en respuestas temáticas bíblicas
    for (const clave in bibliaDB.respuestas) {
        const tema = bibliaDB.respuestas[clave];
        if (preguntaLower.includes(tema.pregunta) || 
            preguntaLower.includes(clave) ||
            tema.pregunta.split(' ').some(palabra => palabra.length > 3 && preguntaLower.includes(palabra))) {
            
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
    
    // 3. 🗨️ Buscar en conversaciones amigables
    const respuestaConversacion = buscarConversacion(preguntaLower);
    if (respuestaConversacion) {
        agregarMensaje(respuestaConversacion, 'bot');
        guardarEnHistorial(pregunta, respuestaConversacion, 'conversacion');
        leerEnVozAlta(respuestaConversacion);
        updateSpeechBubble('¡Me gusta charlar contigo! 😊');
        return;
    }
    
    // 4. Respuesta por defecto amigable
    const respuestaDefault = "Hijo mío, esa es una pregunta muy interesante. Aunque no tengo una respuesta específica para eso, te recomiendo buscar en la Biblia con oración y pedir sabiduría a Dios, pues él da a todos abundantemente. Recuerda que la Palabra de Dios es lámpara a nuestros pies y lumbrera a nuestro camino. ¿Hay algún tema específico sobre el que te gustaría hablar? Puedo ayudarte con amor, fe, salvación, familia, trabajo, salud, o simplemente charlar contigo.";
    agregarMensaje(respuestaDefault, 'bot');
    guardarEnHistorial(pregunta, respuestaDefault, 'general');
    leerEnVozAlta(respuestaDefault);
    updateSpeechBubble('¿Tienes otra pregunta? 🤔');
}

// ============================================
// 🗨️ BUSCADOR DE CONVERSACIONES AMIGABLES
// ============================================
function buscarConversacion(texto) {
    // Recorrer cada categoría de conversación
    for (const categoria in conversacionDB) {
        const datos = conversacionDB[categoria];
        const palabras = datos.palabras;
        
        // Verificar si alguna palabra clave está en el texto
        const coincide = palabras.some(palabra => texto.includes(palabra));
        
        if (coincide) {
            // Si las respuestas son un array simple, elegir una al azar
            if (Array.isArray(datos.respuestas)) {
                return datos.respuestas[Math.floor(Math.random() * datos.respuestas.length)];
            }
            
            // Si las respuestas son un objeto (subcategorías), buscar la más específica
            if (typeof datos.respuestas === 'object' && !Array.isArray(datos.respuestas)) {
                // Buscar subcategoría específica
                for (const subcat in datos.respuestas) {
                    if (texto.includes(subcat)) {
                        const respuestas = datos.respuestas[subcat];
                        return respuestas[Math.floor(Math.random() * respuestas.length)];
                    }
                }
                // Si no hay subcategoría específica, usar 'default' si existe
                if (datos.respuestas.default) {
                    const respuestas = datos.respuestas.default;
                    return respuestas[Math.floor(Math.random() * respuestas.length)];
                }
                // Si no hay default, tomar la primera subcategoría disponible
                const primeraKey = Object.keys(datos.respuestas)[0];
                const respuestas = datos.respuestas[primeraKey];
                return respuestas[Math.floor(Math.random() * respuestas.length)];
            }
        }
    }
    return null;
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
    updateSpeechBubble('¡Toca el micrófono para otra pregunta! 🎤');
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
        const bienvenida = "¡Bienvenido, hijo mío! Soy THEO, tu amigo y guía bíblico. Puedes preguntarme sobre la Biblia, o simplemente charlar conmigo sobre lo que quieras: cómo te sientes, tu familia, tu trabajo, o cualquier cosa que tengas en el corazón. Estoy aquí para ti. ¿En qué puedo ayudarte hoy?";
        agregarMensaje(bienvenida, 'bot');
        leerEnVozAlta(bienvenida);
    }, 500);
});

window.addEventListener('beforeunload', () => {
    speechSynthesis.cancel();
    detenerResumeInterval();
});
