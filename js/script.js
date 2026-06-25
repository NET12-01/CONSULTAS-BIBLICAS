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
        "filipenses 4:6-7": { referencia: "Filipenses 4:6-7", texto: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús." },
        "salmos 91:1-2": { referencia: "Salmos 91:1-2", texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré." },
        "salmos 34:18": { referencia: "Salmos 34:18", texto: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu." },
        "mateo 6:33": { referencia: "Mateo 6:33", texto: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas." },
        "proverbios 22:6": { referencia: "Proverbios 22:6", texto: "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él." },
        "romanos 12:2": { referencia: "Romanos 12:2", texto: "No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios, agradable y perfecta." }
    },
    respuestas: {
        "amor": { pregunta: "amor", respuesta: "Hermano, la Biblia nos enseña que Dios es amor. El amor más grande se muestra en Juan 3:16, donde Dios dio a su Hijo por nosotros. El amor es paciente, es bondadoso, no tiene envidia, no se jacta, no se envanece, no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor. El amor todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.", versiculos: ["juan 3:16", "1 corintios 13:4-7", "1 juan 4:8"] },
        "fe": { pregunta: "fe", respuesta: "Mira, hermano, la fe es la certeza de lo que se espera, la convicción de lo que no se ve. La fe viene por el oír, y el oír por la palabra de Dios. Sin fe es imposible agradar a Dios. Jesús dijo que si tuviéramos fe como un grano de mostaza, podríamos mover montañas.", versiculos: ["hebreos 11:1", "romanos 10:9", "santiago 1:5"] },
        "salvacion": { pregunta: "salvación", respuesta: "Hermano, la salvación es un regalo de Dios por gracia mediante la fe en Jesucristo. Todos hemos pecado, y la paga del pecado es muerte, pero Dios nos ofrece vida eterna en Cristo. Si confiesas con tu boca que Jesús es el Señor y crees en tu corazón que Dios lo levantó de los muertos, serás salvo.", versiculos: ["efesios 2:8-9", "romanos 3:23", "romanos 6:23", "romanos 10:9"] },
        "oracion": { pregunta: "oración", respuesta: "Hermano, Jesús nos enseñó a orar en el Padre Nuestro. Debemos orar con fe, sin dudar, sin cesar, y en el nombre de Jesús. Dios escucha nuestras oraciones y nos invita a echar sobre él toda nuestra ansiedad.", versiculos: ["mateo 6:9-13", "santiago 1:5", "1 pedro 5:7"] },
        "miedo": { pregunta: "miedo", respuesta: "Te entiendo, hermano. La Biblia nos dice repetidamente: No temas. Dios está contigo. No nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio. Jehová es nuestra luz y salvación, ¿de quién temeremos?", versiculos: ["isaias 41:10", "2 timoteo 1:7", "salmos 27:1"] },
        "perdon": { pregunta: "perdón", respuesta: "Hermano, Dios ofrece perdón completo de nuestros pecados a través de Jesucristo. Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados y limpiarnos de toda maldad.", versiculos: ["1 juan 1:9"] },
        "fortaleza": { pregunta: "fortaleza", respuesta: "Hermano, Dios es nuestra fortaleza y refugio. Todo lo podemos en Cristo que nos fortalece. Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.", versiculos: ["filipenses 4:13", "salmos 46:1", "isaias 40:31"] },
        "paz": { pregunta: "paz", respuesta: "Hermano, Jesús nos da su paz, una paz diferente a la que el mundo da. La paz de Dios, que sobrepasa todo entendimiento, guardará nuestros corazones y pensamientos en Cristo Jesús.", versiculos: ["juan 14:27", "filipenses 4:6-7"] },
        "sabiduria": { pregunta: "sabiduría", respuesta: "Hermano, si necesitas sabiduría, pídela a Dios, quien da a todos abundantemente y sin reproche. El principio de la sabiduría es el temor de Jehová.", versiculos: ["santiago 1:5", "proverbios 3:5-6"] },
        "esperanza": { pregunta: "esperanza", respuesta: "Hermano, Dios es el Dios de la esperanza. Él tiene pensamientos de paz y no de mal, para darnos el fin que esperamos. La esperanza no avergüenza, porque el amor de Dios ha sido derramado en nuestros corazones.", versiculos: ["jeremias 29:11"] },
        "ansiedad": { pregunta: "ansiedad", respuesta: "Te entiendo, hermano. La ansiedad puede ser pesada, pero la Biblia dice: 'Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias'. Y la paz de Dios guardará tu corazón.", versiculos: ["filipenses 4:6-7", "1 pedro 5:7"] }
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
// PROCESAMIENTO DE MENSAJES
// ============================================
function processMessage(input) {
    const normalizedInput = input.toLowerCase()
        .replace(/[¿?¡!.,;:]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    // Buscar versículo directo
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

    // Buscar en respuestas bíblicas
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

    // Buscar en conversaciones
    for (const category in conversacionDB) {
        const cat = conversacionDB[category];
        for (const palabra of cat.palabras) {
            if (normalizedInput.includes(palabra.toLowerCase())) {
                const respuesta = cat.respuestas[Math.floor(Math.random() * cat.respuestas.length)];
                return { type: 'chat', text: respuesta };
            }
        }
    }

    // Respuesta por defecto
    const defaultResponses = [
        "Interesante pregunta, hermano. Aunque no tengo una respuesta específica en mi base de datos, te animo a buscar en la Biblia. 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino' (Salmos 119:105). ¿Puedes reformular tu pregunta?",
        "Hermano, esa es una pregunta profunda. Te sugiero que la lleves en oración al Señor. 'Si alguno de vosotros tiene falta de sabiduría, pídala a Dios' (Santiago 1:5). ¿Hay algo más en lo que pueda ayudarte?",
        "No estoy seguro de entender completamente tu pregunta, hermano. ¿Podrías reformularla? Estoy aquí para ayudarte con temas bíblicos, consejos, o simplemente para charlar."
    ];
    return { type: 'chat', text: defaultResponses[Math.floor(Math.random() * defaultResponses.length)] };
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
