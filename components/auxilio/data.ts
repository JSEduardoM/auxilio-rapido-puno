export type IconKey =
  | 'shield'
  | 'phone'
  | 'heart'
  | 'airway'
  | 'drop'
  | 'flame'
  | 'head'
  | 'wind'
  | 'eye'
  | 'zap'
  | 'bug'
  | 'sun'
  | 'spray'
  | 'machine'
  | 'silo'
  | 'brain'
  | 'heat'
  | 'scissors'
  | 'alert'
  | 'clock'
  | 'water'
  | 'mountain'
  | 'snow'
  | 'paw'
  | 'gas'

export type ProtocolCategory =
  | 'Altura y clima'
  | 'Agroquímicos'
  | 'Animales'
  | 'Agua'
  | 'Maquinaria'
  | 'Respiratorio'
  | 'Trauma'
  | 'Quemaduras'
  | 'Ocular'
  | 'Neurológico'

export const CATEGORIES: ReadonlyArray<'Todos' | ProtocolCategory> = [
  'Todos',
  'Altura y clima',
  'Agroquímicos',
  'Animales',
  'Agua',
  'Maquinaria',
  'Respiratorio',
  'Trauma',
  'Quemaduras',
  'Ocular',
  'Neurológico',
]

export interface ProtocolStep {
  text: string
  icon: IconKey
}

export interface Protocol {
  id: string
  title: string
  category: ProtocolCategory
  urgent: boolean
  icon: IconKey
  summary: string
  keywords: string
  steps: ProtocolStep[]
  alarm: string
  dont: string
  localTip: string
}

export const PROTOCOLS: Protocol[] = [
  {
    id: 'soroche',
    title: 'Soroche (mal de altura)',
    category: 'Altura y clima',
    urgent: true,
    icon: 'mountain',
    summary: 'Dolor de cabeza, náuseas y falta de aire sobre los 3 800 msnm',
    keywords:
      'soroche mal de altura apunamiento puno altiplano 3830 msnm hipoxia dolor de cabeza nausea mareo falta de aire edema pulmonar cerebral soroche grave',
    steps: [
      {
        icon: 'mountain',
        text: 'Lleva a la persona a un lugar abrigado y ventilado y, si es posible, baja aunque sea unos cientos de metros.',
      },
      {
        icon: 'shield',
        text: 'Haz que descanse semisentada, sin hacer esfuerzo. Si le falta el aire, no la acuestes completamente plana.',
      },
      {
        icon: 'water',
        text: 'Si está alerta, dale mates calientes de coca o muña y agua a sorbos. Evita el alcohol y las comidas pesadas.',
      },
      {
        icon: 'wind',
        text: 'Si hay oxígeno disponible, adminístralo con mascarilla. No des sedantes ni diuréticos sin indicación médica.',
      },
      {
        icon: 'phone',
        text: 'Si se confunde, no puede caminar o le falta el aire en reposo, baja de inmediato y traslada al hospital de Puno o Juliaca.',
      },
    ],
    alarm:
      'Confusión o conducta rara, dificultad para respirar en reposo, labios azulados, tos con flema rosada, no puede caminar o vómitos persistentes.',
    dont: 'No subas más, no hagas esfuerzo físico y no des alcohol ni sedantes. El soroche grave no se cura solo con coca: necesita oxígeno y traslado.',
    localTip:
      'Puno está a 3 830 msnm y La Rinconada supera los 5 000 msnm. Si vienes de la costa, descansa 24 a 48 horas antes de hacer esfuerzos.',
  },
  {
    id: 'hipotermia',
    title: 'Hipotermia por frío o helada',
    category: 'Altura y clima',
    urgent: true,
    icon: 'snow',
    summary: 'Temblores, confusión y piel muy fría tras horas de frío',
    keywords:
      'hipotermia frio helada heladas temblor confusion piel fria invierno madrugada pastoreo puno altiplano',
    steps: [
      {
        icon: 'wind',
        text: 'Lleva a la persona a un lugar abrigado, retira la ropa húmeda y sécala con cuidado.',
      },
      {
        icon: 'shield',
        text: 'Cúbrela con frazadas, manta térmica o ropa seca en capas, incluyendo la cabeza y el cuello.',
      },
      {
        icon: 'water',
        text: 'Si está alerta y puede tragar, dale líquidos tibios y azucarados. Nada de alcohol ni café.',
      },
      {
        icon: 'heat',
        text: 'Calienta el centro del cuerpo (pecho, cuello y espalda) con compresas tibias o bolsas de agua caliente envueltas en tela, nunca directo sobre la piel.',
      },
      {
        icon: 'phone',
        text: 'Si está inconsciente pero respira, colócala de lado. Si no respira con normalidad, inicia RCP y llama a emergencias.',
      },
    ],
    alarm:
      'Deja de temblar, confusión, somnolencia, habla arrastrada, piel muy fría y pálida, o pérdida de consciencia.',
    dont: 'No frotes con nieve, hielo ni alcohol. No la acerques directo a la fogata o estufa ni la metas de golpe a agua caliente. No des bebidas alcohólicas.',
    localTip:
      'En las heladas de junio a agosto Puno amanece bajo 0 °C, sobre todo en zonas altas como Mazocruz o Capaso. Lleva una manta térmica en el vehículo y en el botiquín.',
  },
  {
    id: 'intoxicacion-agroquimica',
    title: 'Intoxicación por agroquímicos',
    category: 'Agroquímicos',
    urgent: true,
    icon: 'spray',
    summary: 'Plaguicidas, herbicidas y fertilizantes en papa, quinua y forrajes',
    keywords:
      'pesticida plaguicida veneno fumigacion insecticida herbicida fertilizante organofosforado carbamato intoxicacion papa quinua forraje',
    steps: [
      {
        icon: 'wind',
        text: 'Saca a la persona del área contaminada y llévala a un lugar ventilado. Protégete con guantes y mascarilla si tienes.',
      },
      {
        icon: 'water',
        text: 'Retira la ropa y el calzado contaminados, y lava la piel con agua y jabón durante 15 a 20 minutos.',
      },
      {
        icon: 'eye',
        text: 'Si el producto salpicó los ojos, enjuaga con agua limpia al menos 15 minutos, desde la nariz hacia afuera.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias y ten a mano la etiqueta o el nombre del producto para el personal de salud.',
      },
      {
        icon: 'heart',
        text: 'Si está inconsciente pero respira, colócala de lado. Si no respira con normalidad, inicia RCP.',
      },
    ],
    alarm:
      'Vómitos, pupilas muy pequeñas, sudoración abundante, salivación excesiva, dificultad para respirar, convulsiones o pérdida de consciencia.',
    dont: 'No provoques el vómito ni des leche, aceite o alcohol. No reutilices envases de plaguicida ni ingreses al área sin equipo de protección.',
    localTip:
      'En Puno se usan plaguicidas en papa, quinua y forrajes. Lleva el envase o la etiqueta al hospital y anota el producto, la hora y la cantidad aproximada.',
  },
  {
    id: 'picadura-vibora',
    title: 'Picadura de víbora o jergón',
    category: 'Animales',
    urgent: true,
    icon: 'bug',
    summary: 'Jergón y cascabel en la ceja de selva (Sandia y Carabaya)',
    keywords:
      'vibora serpiente jergon cascabel mordedura veneno antidoto suero antiofidico animal sandia carabaya san gaban macusani',
    steps: [
      {
        icon: 'shield',
        text: 'Aléjate del animal y pide ayuda. Si puedes, tómale una foto a distancia; nunca lo persigas ni intentes atraparlo.',
      },
      {
        icon: 'clock',
        text: 'Mantén a la persona en reposo y la zona afectada quieta: el movimiento acelera la absorción del veneno.',
      },
      {
        icon: 'drop',
        text: 'Retira anillos, pulseras y calzado de la zona antes de que aparezca la hinchazón.',
      },
      {
        icon: 'shield',
        text: 'Inmoviliza el miembro en la posición en que lo encontraste y mantenlo por debajo del nivel del corazón.',
      },
      {
        icon: 'phone',
        text: 'Traslada de inmediato a un hospital con suero antiofídico y llama antes para avisar que llevas una mordedura de víbora.',
      },
    ],
    alarm:
      'Sangrado por la herida, hinchazón que avanza rápido, dolor intenso, moretones extensos, dificultad para respirar o sangrado de encías.',
    dont: 'No hagas cortes, no chupes la herida, no uses torniquete, hielo ni remedios caseros. No des alcohol ni aspirinas.',
    localTip:
      'El jergón vive en la ceja de selva: Sandia, Carabaya, San Gabán y Macusani. El suero antiofídico se aplica en los hospitales de Puno y Juliaca: avisa mientras trasladas.',
  },
  {
    id: 'rcp',
    title: 'Paro cardiorrespiratorio (RCP)',
    category: 'Respiratorio',
    urgent: true,
    icon: 'heart',
    summary: 'Compresiones torácicas y DEA',
    keywords: 'rcp reanimacion paro cardiaco dea desfibrilador compresiones',
    steps: [
      {
        icon: 'head',
        text: 'Verifica si responde y si respira con normalidad durante no más de 10 segundos.',
      },
      {
        icon: 'phone',
        text: 'Pide ayuda, llama al 106 o al 116 y solicita un DEA si hay uno cerca. Si no hay señal, envía a alguien a la posta de salud.',
      },
      {
        icon: 'heart',
        text: 'Coloca el talón de tus manos en el centro del pecho y comprime fuerte y rápido: 5 a 6 cm, 100 a 120 veces por minuto.',
      },
      {
        icon: 'shield',
        text: 'Si estás capacitado, alterna 30 compresiones con 2 ventilaciones; si no, continúa solo con compresiones.',
      },
      {
        icon: 'zap',
        text: 'Enciende el DEA en cuanto llegue y sigue sus indicaciones de voz.',
      },
    ],
    alarm: 'La persona no responde y no respira con normalidad, o solo tiene boqueadas.',
    dont: 'No detengas las compresiones por periodos largos ni dudes en usar el DEA: está diseñado para usarse sin riesgo.',
    localTip:
      'En zonas rurales la ambulancia puede demorar: envía a alguien a la carretera a guiar al personal de salud y no detengas las compresiones.',
  },
  {
    id: 'ahogamiento',
    title: 'Ahogamiento en lago o río',
    category: 'Agua',
    urgent: true,
    icon: 'water',
    summary: 'Lago Titicaca, ríos de la ceja de selva, canales y pozas',
    keywords:
      'ahogamiento ahogado lago titicaca rio laguna poza pesca trucha bote sumergido rescate',
    steps: [
      {
        icon: 'alert',
        text: 'No te lances al agua si no estás entrenado: pide ayuda y lanza una cuerda, un remo, una balsa o algo que flote.',
      },
      {
        icon: 'head',
        text: 'Sácala del agua con cuidado, sobre una superficie firme, y revisa si responde y si respira.',
      },
      {
        icon: 'heart',
        text: 'Si no respira con normalidad, avisa a emergencias e inicia RCP: 5 ventilaciones de rescate y luego 30 compresiones y 2 ventilaciones.',
      },
      {
        icon: 'shield',
        text: 'Si respira, colócala de lado, cúbrela con una frazada y no la dejes sola.',
      },
      {
        icon: 'phone',
        text: 'Traslada siempre al hospital aunque se sienta bien: los pulmones pueden complicarse horas después.',
      },
    ],
    alarm:
      'No respira, tos persistente, dificultad para respirar, labios azulados, somnolencia o pérdida de consciencia.',
    dont: 'No ingreses solo al agua ni saltes tras la persona sin equipo. No le des líquidos si está somnolienta.',
    localTip:
      'El Titicaca y los ríos de Sandia y Carabaya están muy fríos (a menudo bajo 15 °C): el frío agota las fuerzas en minutos y puede causar hipotermia.',
  },
  {
    id: 'monoxido-carbono',
    title: 'Intoxicación por monóxido de carbono',
    category: 'Respiratorio',
    urgent: true,
    icon: 'gas',
    summary: 'Braseros, anafres, cocinas a gas y calentadores en cuartos cerrados',
    keywords:
      'monoxido carbono brasero anafre carbon gas calentador humo asfixia intoxicacion ambiente cerrado',
    steps: [
      {
        icon: 'wind',
        text: 'Abre puertas y ventanas y saca a la persona al aire libre. No enciendas fósforos ni aparatos eléctricos dentro del ambiente.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias y avisa que puede haber monóxido de carbono.',
      },
      {
        icon: 'shield',
        text: 'Abrígala sin taparle la cara y revisa si responde y si respira.',
      },
      {
        icon: 'heart',
        text: 'Si está inconsciente pero respira, colócala de lado. Si no respira con normalidad, inicia RCP.',
      },
      {
        icon: 'clock',
        text: 'Todas las personas expuestas deben ser evaluadas en un hospital, aunque se sientan bien.',
      },
    ],
    alarm:
      'Dolor de cabeza en varias personas a la vez, mareo, náuseas, confusión, mucho sueño o pérdida de consciencia.',
    dont: 'No dejes a nadie dentro del ambiente mientras se ventila. No uses brasero, anafre ni cocina a gas como calefacción en cuartos cerrados.',
    localTip:
      'En noches de helada es común dormir con braseros en cuartos cerrados. El monóxido no tiene olor ni color: deja siempre una rendija ventilada.',
  },
  {
    id: 'corte-maquinaria',
    title: 'Corte por herramienta o maquinaria',
    category: 'Maquinaria',
    urgent: true,
    icon: 'scissors',
    summary: 'Machetes, motosierras, picadoras de forraje y cosechadoras',
    keywords: 'corte machete motosierra maquina picadora molino herida amputacion sangrado',
    steps: [
      {
        icon: 'machine',
        text: 'Detén la máquina y corta la energía antes de acercarte. Asegura la escena para evitar más lesionados.',
      },
      {
        icon: 'drop',
        text: 'Usa guantes o una barrera limpia y aplica presión directa y firme sobre la herida con gasas o tela limpia.',
      },
      {
        icon: 'shield',
        text: 'No retires las gasas empapadas: agrega más encima y continúa presionando sin interrupciones.',
      },
      {
        icon: 'clock',
        text: 'Si el sangrado es muy abundante en un brazo o pierna, coloca un torniquete homologado de 5 a 7 cm arriba de la herida y anota la hora.',
      },
      {
        icon: 'shield',
        text: 'Si hay una parte amputada, envuélvela en gasa húmeda, colócala en una bolsa cerrada y esta dentro de agua con hielo, sin contacto directo.',
      },
      {
        icon: 'phone',
        text: 'Traslada de inmediato a un hospital y avisa por teléfono mientras te diriges.',
      },
    ],
    alarm:
      'Sangrado que empapa el vendaje, piel fría y pálida, mareo, pulso rápido o pérdida de consciencia.',
    dont: 'No retires objetos clavados: estabilízalos alrededor. No sueltes la presión para revisar la herida.',
    localTip:
      'Corta la energía o retira la llave antes de tocar a la persona. En predios y talleres de Puno son comunes la picadora de forraje y el molino.',
  },
  {
    id: 'golpe-calor',
    title: 'Golpe de calor',
    category: 'Altura y clima',
    urgent: true,
    icon: 'sun',
    summary: 'Sol intenso de altura en cosecha, pastoreo o caminata',
    keywords: 'insolacion golpe de calor deshidratacion cosecha pastoreo campo sol altura puno',
    steps: [
      {
        icon: 'wind',
        text: 'Lleva a la persona a la sombra o a un lugar ventilado y afloja o retira el exceso de ropa.',
      },
      {
        icon: 'water',
        text: 'Moja el cuerpo con agua fresca (no helada) y abanica para favorecer la evaporación.',
      },
      {
        icon: 'drop',
        text: 'Coloca compresas frías en cuello, axilas e ingles.',
      },
      {
        icon: 'drop',
        text: 'Si está alerta y puede tragar, dale sorbos de agua o suero oral.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias si hay confusión, convulsiones, desmayo o la piel está muy caliente.',
      },
    ],
    alarm:
      'Confusión, conducta extraña, convulsiones, pérdida de consciencia, vómitos o temperatura corporal muy alta.',
    dont: 'No des líquidos si está inconsciente o convulsionando. No uses alcohol ni fricciones, y no lo dejes solo.',
    localTip:
      'En Puno el sol de altura quema rápido aunque haga frío, sobre todo entre las 10 a. m. y las 3 p. m. Si hay viento helado, abriga a la persona después de mojarla.',
  },
  {
    id: 'quemadura-quimica',
    title: 'Quemadura por químicos o cal',
    category: 'Quemaduras',
    urgent: true,
    icon: 'flame',
    summary: 'Cal viva, fertilizantes y ácidos',
    keywords: 'quemadura quimica cal viva acido fertilizante amoniaco',
    steps: [
      {
        icon: 'shield',
        text: 'Protégete con guantes y retira la ropa o el calzado contaminado.',
      },
      {
        icon: 'wind',
        text: 'Si el producto es un polvo seco (cal, fertilizante), cepilla el exceso antes de aplicar agua.',
      },
      {
        icon: 'water',
        text: 'Lava la zona con abundante agua corriente durante 20 minutos.',
      },
      {
        icon: 'shield',
        text: 'Cubre con gasa limpia y húmeda sin apretar.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias y lleva la etiqueta del producto.',
      },
    ],
    alarm:
      'Quemadura extensa, en rostro, manos, ojos o genitales; piel blanquecina o negra, o dolor intenso.',
    dont: 'No intentes neutralizar el químico con otro producto. No apliques pomadas, aceites, hielo ni barro.',
    localTip:
      'La cal viva se usa para preparar terrenos: cepilla el polvo seco antes de echar agua y nunca guardes productos en envases de bebida.',
  },
  {
    id: 'hemorragia',
    title: 'Hemorragia severa',
    category: 'Trauma',
    urgent: true,
    icon: 'drop',
    summary: 'Presión directa y vendaje',
    keywords: 'sangrado hemorragia herida presion torniquete venda',
    steps: [
      {
        icon: 'shield',
        text: 'Usa guantes o una barrera limpia para protegerte.',
      },
      {
        icon: 'drop',
        text: 'Aplica presión directa y firme sobre la herida con gasas o tela limpia.',
      },
      {
        icon: 'shield',
        text: 'No retires las primeras gasas empapadas: añade más encima y sigue presionando.',
      },
      {
        icon: 'shield',
        text: 'Si el sangrado continúa, venda con firmeza y, si es posible, eleva la extremidad.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias mientras mantienes la presión.',
      },
    ],
    alarm: 'Sangrado a chorro, mareo intenso, piel fría o pálida, o un vendaje que se empapa.',
    dont: 'No retires objetos clavados grandes: estabilízalos alrededor. No sueltes la presión para mirar.',
    localTip:
      'Si el hospital está lejos, mantén la presión directa durante todo el viaje y avisa al centro de salud que estás en camino.',
  },
  {
    id: 'atragantamiento',
    title: 'Atragantamiento',
    category: 'Respiratorio',
    urgent: true,
    icon: 'airway',
    summary: 'Tos, palmadas y Heimlich',
    keywords: 'atragantamiento atoro ahogo heimlich comida obstruccion papa choclo',
    steps: [
      {
        icon: 'airway',
        text: 'Si tose con fuerza y puede hablar, anímalo a seguir tosiendo; no interfieras.',
      },
      {
        icon: 'shield',
        text: 'Si no puede hablar, toser ni respirar, inclínalo hacia delante y da hasta 5 palmadas firmes entre los omóplatos.',
      },
      {
        icon: 'airway',
        text: 'Si sigue obstruido, aplica hasta 5 compresiones abdominales (Heimlich) hacia adentro y hacia arriba.',
      },
      {
        icon: 'heart',
        text: 'Alterna 5 palmadas y 5 compresiones. Si pierde la consciencia, inicia RCP.',
      },
    ],
    alarm:
      'Labios morados, no puede emitir sonido, se lleva las manos al cuello o pierde la consciencia.',
    dont: 'No metas los dedos a ciegas en la boca si no ves el objeto. No des agua para intentar empujarlo.',
    localTip:
      'En Puno es común atorarse con papa, choclo o habas. Si la persona tose con fuerza, no le des agua ni le des palmadas: anímalo a seguir tosiendo.',
  },
  {
    id: 'ocular',
    title: 'Cuerpo extraño o salpicadura en el ojo',
    category: 'Ocular',
    urgent: false,
    icon: 'eye',
    summary: 'Polvo de la altura, granos, pajilla o químicos',
    keywords: 'ojo ocular polvo granos pajilla salpicadura cuerpo extrano lavado sol altura',
    steps: [
      {
        icon: 'water',
        text: 'Lávate las manos y sienta a la persona mirando hacia la luz, sin que se toque el ojo.',
      },
      {
        icon: 'eye',
        text: 'Enjuaga el ojo con agua limpia o solución salina desde el lagrimal hacia afuera durante 15 a 20 minutos.',
      },
      {
        icon: 'eye',
        text: 'Retira los lentes de contacto si se pueden sacar con facilidad.',
      },
      {
        icon: 'shield',
        text: 'Cubre el ojo con una gasa limpia sin presionar y evita que se lo frote.',
      },
      {
        icon: 'phone',
        text: 'Acude a atención médica si el dolor o la molestia continúan.',
      },
    ],
    alarm: 'Dolor que no calma, visión borrosa, objeto clavado, químicos o sangre visible.',
    dont: 'No intentes sacar objetos clavados. No uses pinzas, hisopos, colirios caseros ni agua a presión.',
    localTip:
      'En la altura el viento levanta polvo y el sol es más intenso: usa lentes al sembrar o cosechar y enjuaga solo con agua limpia o solución salina.',
  },
  {
    id: 'quemadura',
    title: 'Quemadura térmica',
    category: 'Quemaduras',
    urgent: false,
    icon: 'flame',
    summary: 'Enfriamiento y cobertura',
    keywords: 'quemadura fuego vapor aceite agua caliente ampolla fogata lena',
    steps: [
      {
        icon: 'flame',
        text: 'Aleja la fuente de calor y retira la ropa ajustada o los anillos antes de que aparezca hinchazón.',
      },
      {
        icon: 'water',
        text: 'Enfría con agua corriente fresca (no helada) durante 10 a 20 minutos.',
      },
      {
        icon: 'shield',
        text: 'Cubre con gasa estéril suelta o film limpio no adherente.',
      },
      {
        icon: 'phone',
        text: 'Busca atención médica si la quemadura es grande o profunda.',
      },
    ],
    alarm: 'Quemaduras en rostro, manos, genitales, extensas, profundas o por electricidad.',
    dont: 'No apliques hielo, mantequilla, aceites ni pastas caseras. No revientes las ampollas.',
    localTip:
      'Cuidado con fogatas, cocinas a leña y agua hirviendo. Enfría con agua corriente de la pileta o bidón durante 15 a 20 minutos.',
  },
  {
    id: 'silo',
    title: 'Atrapamiento en reservorio, pozo o tanque',
    category: 'Maquinaria',
    urgent: true,
    icon: 'silo',
    summary: 'Reservorios, pozos, tanques, silos y fosas',
    keywords: 'silo tanque pozo reservorio fosa espacio confinado gas atrapamiento granos agua',
    steps: [
      {
        icon: 'alert',
        text: 'No entres al pozo, reservorio, tanque o fosa para rescatar: puede haber gases tóxicos o falta de oxígeno.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias, avisa al encargado de la comunidad o planta y activa el rescate.',
      },
      {
        icon: 'machine',
        text: 'Detén la maquinaria y corta la energía. Ventila el área solo si puedes hacerlo desde afuera.',
      },
      {
        icon: 'shield',
        text: 'Habla con la persona atrapada, pídele que conserve la calma y que no se mueva si hay granos sueltos.',
      },
      {
        icon: 'clock',
        text: 'Espera a rescatistas capacitados con arnés, cuerda y equipo de respiración.',
      },
    ],
    alarm:
      'Persona sepultada o desmayada en el interior, maquinaria todavía activa o dificultad para respirar.',
    dont: 'No envíes a otra persona sin equipo de protección. No uses fuego ni herramientas que generen chispas.',
    localTip:
      'En comunidades altoandinas hay pozos y reservorios abiertos. Nunca entres a rescatar sin arnés, cuerda y equipo: los gases pueden desmayar en segundos.',
  },
  {
    id: 'electrico',
    title: 'Contacto eléctrico',
    category: 'Maquinaria',
    urgent: true,
    icon: 'zap',
    summary: 'Cercas, tableros, máquinas y tormentas eléctricas',
    keywords: 'electricidad electrico corrientazo cable tablero cerca electrificada rayo tormenta',
    steps: [
      {
        icon: 'zap',
        text: 'Corta la corriente desde el tablero o desconecta la máquina. No toques a la persona mientras siga conectada.',
      },
      {
        icon: 'shield',
        text: 'Si no puedes cortar la corriente, sepárala con un objeto seco y aislante, como madera o plástico.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias, revisa si respira e inicia RCP si no lo hace.',
      },
      {
        icon: 'flame',
        text: 'Cubre las quemaduras con gasa limpia y seca.',
      },
      {
        icon: 'clock',
        text: 'Aunque se sienta bien, debe ser evaluada por un profesional de la salud.',
      },
    ],
    alarm: 'Pérdida de consciencia, dificultad para respirar, quemaduras visibles o latidos irregulares.',
    dont: 'No uses objetos metálicos ni mojados. No te acerques con las manos desnudas.',
    localTip:
      'En temporada de lluvias hay tormentas eléctricas en el altiplano: aléjate de cercas, postes y zonas descubiertas y no te refugies bajo un árbol aislado.',
  },
  {
    id: 'enjambre',
    title: 'Picaduras de abejas o avispas',
    category: 'Animales',
    urgent: false,
    icon: 'bug',
    summary: 'Enjambre y reacciones alérgicas',
    keywords: 'abeja avispa enjambre picadura aguijon alergia anafilaxia apicultura',
    steps: [
      {
        icon: 'shield',
        text: 'Aléjate del enjambre cubriéndote la cara y entra a un lugar cerrado.',
      },
      {
        icon: 'shield',
        text: 'Retira los aguijones raspando con el borde de una tarjeta; no los aprietes con pinzas.',
      },
      {
        icon: 'water',
        text: 'Lava con agua y jabón y aplica compresas frías.',
      },
      {
        icon: 'wind',
        text: 'Vigila signos de alergia grave: hinchazón de labios o lengua, ronquera o dificultad para respirar.',
      },
      {
        icon: 'phone',
        text: 'Ante cualquier signo de anafilaxia, llama a emergencias de inmediato.',
      },
    ],
    alarm:
      'Hinchazón de cara, labios o garganta, dificultad para respirar, mareo o pérdida de consciencia.',
    dont: 'No uses pinzas para sacar aguijones ni apliques barro, aceite o pasta dental.',
    localTip:
      'En Puno hay apicultura en zonas templadas. Si te persigue un enjambre, cúbrete la cara y entra a un lugar cerrado; no saltes al agua.',
  },
  {
    id: 'mordedura-perro',
    title: 'Mordedura de perro u otro animal',
    category: 'Animales',
    urgent: true,
    icon: 'paw',
    summary: 'Perros sueltos, rabia y heridas por mordedura',
    keywords: 'mordedura perro can rabia gato zorro vacuna antirrabica herida feria comunidad',
    steps: [
      {
        icon: 'shield',
        text: 'Aléjate del animal y controla la escena. Si la herida sangra mucho, presiona con una tela limpia.',
      },
      {
        icon: 'water',
        text: 'Lava la herida de inmediato con agua y jabón durante 15 minutos, a chorro, aunque duela.',
      },
      {
        icon: 'shield',
        text: 'No la cierres ni le pongas alcohol, café, barro u otros remedios caseros: cúbrela con gasa limpia.',
      },
      {
        icon: 'phone',
        text: 'Acude lo antes posible al centro de salud para la vacuna antirrábica y la evaluación de la herida.',
      },
      {
        icon: 'clock',
        text: 'Si puedes, anota datos del animal y de su dueño, y avisa a la autoridad de salud o al serenazgo.',
      },
    ],
    alarm:
      'Sangrado abundante, mordedura en cara, cuello, manos o genitales, signos de infección o animal con conducta extraña.',
    dont: 'No dejes la herida sin atención aunque parezca pequeña: la rabia se previene con el lavado inmediato y la vacuna.',
    localTip:
      'En ferias y comunidades hay perros sueltos. La vacuna antirrábica es gratuita en los centros de salud del MINSA: acude el mismo día.',
  },
  {
    id: 'caida',
    title: 'Golpes, caídas y accidentes de camino',
    category: 'Trauma',
    urgent: false,
    icon: 'head',
    summary: 'Caminos con hielo, mototaxis, combis y choques',
    keywords: 'caida golpe trauma cabeza fractura torcedura esguince escarcha hielo mototaxi combi choque accidente',
    steps: [
      {
        icon: 'shield',
        text: 'Evita mover innecesariamente a la persona si sospechas lesión de cuello o espalda.',
      },
      {
        icon: 'drop',
        text: 'Aplica frío local envuelto en una tela para reducir la inflamación.',
      },
      {
        icon: 'eye',
        text: 'Observa cambios neurológicos durante las siguientes horas.',
      },
      {
        icon: 'phone',
        text: 'Busca atención médica si los síntomas empeoran.',
      },
    ],
    alarm: 'Vómitos repetidos, confusión, somnolencia, pérdida de consciencia o convulsiones.',
    dont: 'No administres analgésicos fuertes ni alcohol. No muevas a la persona si no es imprescindible.',
    localTip:
      'Con la escarcha de las mañanas los caminos vecinales se vuelven resbaladizos. Si hubo moto o combi, no muevas a la persona si sospechas lesión de cuello o espalda.',
  },
  {
    id: 'desmayo',
    title: 'Desmayo (síncope)',
    category: 'Neurológico',
    urgent: false,
    icon: 'brain',
    summary: 'Recuperación postural',
    keywords: 'desmayo sincope mareo lipotimia baja presion soroche azucar',
    steps: [
      {
        icon: 'shield',
        text: 'Asegúrate de que no haya golpes al caer y afloja la ropa ajustada.',
      },
      {
        icon: 'heart',
        text: 'Si respira, recuéstala boca arriba y eleva ligeramente las piernas.',
      },
      {
        icon: 'clock',
        text: 'Cuando recupere la consciencia, mantenla en reposo unos minutos.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias si no se recupera en un minuto.',
      },
    ],
    alarm: 'Dolor en el pecho, falta de aire, embarazo, golpe en la cabeza o convulsiones.',
    dont: 'No des líquidos ni alimentos hasta que esté completamente alerta. No la incorpores de golpe.',
    localTip:
      'El desmayo puede deberse al soroche, al calor o a una baja de azúcar. Si no despierta en un minuto, llama a emergencias.',
  },
]

export const FEATURED_PROTOCOL_IDS = ['soroche', 'intoxicacion-agroquimica', 'hipotermia', 'picadura-vibora']

export function findProtocol(id: string): Protocol | undefined {
  return PROTOCOLS.find((protocol) => protocol.id === id)
}

export const TRIAGE_QUESTIONS = [
  { id: 'unconscious', q: '¿La persona no responde, está inconsciente o convulsiona?' },
  { id: 'breathing', q: '¿No respira con normalidad, se ahogó o tiene dificultad grave para respirar?' },
  { id: 'bleeding', q: '¿Tiene un sangrado abundante que no se detiene con presión?' },
  { id: 'chemical', q: '¿Hubo contacto con agroquímicos o gases, o una quemadura extensa?' },
  { id: 'altitude', q: '¿Estuvo en el frío o subió a mayor altura y ahora tiembla, se confunde o le falta el aire?' },
  {
    id: 'moderate',
    q: '¿Tiene golpe de calor, picadura de víbora o mordedura de perro, dolor intenso o mareo persistente?',
  },
] as const

export type TriageId = (typeof TRIAGE_QUESTIONS)[number]['id']
export type TriageAnswers = Partial<Record<TriageId, boolean>>

export const EPP_ITEMS = [
  'Ropa abrigadora en capas (el tiempo cambia rápido en la altura)',
  'Botas de seguridad y ropa de manga larga',
  'Guantes adecuados para la tarea (nitrilo para químicos)',
  'Respirador o mascarilla con filtro si hay fumigación o polvo',
  'Lentes de protección, sombrero de ala ancha y protector solar',
  'Agua limpia y suero oral',
  'Celular cargado con el número de emergencia anotado (o radio si no hay señal)',
  'Botiquín revisado y accesible',
  'Ruta y horario avisados a otra persona',
]

export const QUIZ_QUESTIONS = [
  {
    q: '¿Cuál es el número del SAMU (ambulancia) en el Perú?',
    options: ['105', '106', '116'],
    answer: 1,
    explain:
      'El 106 es el SAMU; el 116 es Bomberos y el 105 la Policía. En Puno, si el 106 no responde, llama al 116 o directo al hospital de tu zona.',
  },
  {
    q: 'Llegas a Puno (3 830 msnm) desde la costa y sientes dolor de cabeza, náuseas y falta de aire. ¿Qué haces?',
    options: [
      'Seguir caminando para acostumbrarte',
      'Descansar, hidratarte y bajar de altura si empeora',
      'Tomar alcohol para entrar en calor',
    ],
    answer: 1,
    explain:
      'Es soroche. Descansa semisentado, hidrátate y no hagas esfuerzo; si hay confusión o falta de aire en reposo, baja y busca un hospital.',
  },
  {
    q: 'Una persona pasó horas en una helada: tiembla, se confunde y tiene la piel muy fría. ¿Qué haces?',
    options: [
      'Darle alcohol para calentarla',
      'Frotar sus manos con nieve',
      'Llevarla a un lugar abrigado, cambiar la ropa húmeda y calentar el centro del cuerpo',
    ],
    answer: 2,
    explain:
      'Es hipotermia. Cámbiale la ropa húmeda, cúbrela con frazadas o manta térmica y calienta pecho, cuello y espalda. Nada de alcohol ni nieve.',
  },
  {
    q: 'Alguien cae al lago Titicaca y no respira con normalidad. ¿Qué haces primero?',
    options: [
      'Lanzarte al agua de inmediato',
      'Sacarla con seguridad, avisar a emergencias e iniciar RCP',
      'Darle agua caliente para que reaccione',
    ],
    answer: 1,
    explain:
      'El agua del Titicaca está muy fría. Muévete con seguridad, usa algo que flote, avisa a emergencias e inicia RCP con 5 ventilaciones de rescate.',
  },
  {
    q: 'En la ceja de selva de Sandia, un jergón muerde a un chacarero. ¿Qué acción es correcta?',
    options: [
      'Hacer cortes y succionar el veneno',
      'Poner hielo y un torniquete',
      'Mantener la calma, inmovilizar el miembro y trasladar de inmediato al hospital',
    ],
    answer: 2,
    explain:
      'El veneno se absorbe más rápido con el movimiento. No se corta, no se succiona y no se usa torniquete: se inmoviliza y se traslada para el suero antiofídico.',
  },
  {
    q: 'Un agroquímico salpicó el ojo de tu compañero. ¿Cuánto tiempo debe irrigarse?',
    options: ['1 minuto', '5 minutos', 'De 15 a 20 minutos'],
    answer: 2,
    explain:
      'El lavado abundante con agua limpia o solución salina debe durar entre 15 y 20 minutos, desde el lagrimal hacia afuera.',
  },
]

export type KitStatus = 'ok' | 'warn' | 'empty'

export interface KitItem {
  id: number
  name: string
  status: KitStatus
}

export const KIT_STATUS_LABEL: Record<KitStatus, string> = {
  ok: 'Disponible',
  warn: 'Por vencer',
  empty: 'Agotado',
}

export const DEFAULT_KIT: KitItem[] = [
  { id: 1, name: 'Agua limpia (botella de 1 L)', status: 'ok' },
  { id: 2, name: 'Suero oral (sobres)', status: 'ok' },
  { id: 3, name: 'Gasas estériles', status: 'ok' },
  { id: 4, name: 'Vendas elásticas', status: 'ok' },
  { id: 5, name: 'Cinta adhesiva médica', status: 'ok' },
  { id: 6, name: 'Guantes de nitrilo', status: 'warn' },
  { id: 7, name: 'Torniquete homologado', status: 'warn' },
  { id: 8, name: 'Respirador con filtro', status: 'empty' },
  { id: 9, name: 'Solución salina para lavado ocular', status: 'ok' },
  { id: 10, name: 'Manta térmica de emergencia', status: 'warn' },
  { id: 11, name: 'Jabón antiséptico', status: 'ok' },
  { id: 12, name: 'Protector solar FPS 50+', status: 'ok' },
  { id: 13, name: 'Pastillas potabilizadoras de agua', status: 'empty' },
]

export const DEFAULT_NUMBER = '106'

export const SECONDARY_NUMBERS = [
  { number: '116', label: 'Bomberos' },
  { number: '105', label: 'Policía' },
  { number: '113', label: 'Salud' },
]

export const EMERGENCY_PRESETS: ReadonlyArray<{ number: string; label: string }> = [
  { number: '106', label: 'SAMU' },
  { number: '116', label: 'Bomberos' },
  { number: '105', label: 'Policía' },
  { number: '051368682', label: 'Hosp. Puno' },
  { number: '051321135', label: 'Hosp. Juliaca' },
]

export interface EmergencyLine {
  number: string
  label: string
  detail: string
}

export const NATIONAL_LINES: EmergencyLine[] = [
  { number: '106', label: 'SAMU', detail: 'Urgencias médicas (nacional)' },
  { number: '116', label: 'Bomberos', detail: 'Rescate, accidentes y ambulancias' },
  { number: '105', label: 'Policía Nacional', detail: 'Emergencias y seguridad' },
  { number: '113', label: 'Línea Salud', detail: 'Orientación del MINSA · SUSALUD opción 7' },
  { number: '115', label: 'Defensa Civil', detail: 'INDECI: desastres y emergencias' },
  { number: '110', label: 'PNP Carreteras', detail: 'Accidentes en la carretera' },
]

export interface HospitalContact {
  city: string
  name: string
  network: 'MINSA' | 'EsSalud'
  address: string
  number: string
  display: string
  note: string
}

export const PUNO_HOSPITALS: HospitalContact[] = [
  {
    city: 'Puno',
    name: 'Hospital Regional Manuel Núñez Butrón',
    network: 'MINSA',
    address: 'Jr. Ricardo Palma 120, Puno',
    number: '051368682',
    display: '(051) 368682',
    note: 'Emergencia 24 h',
  },
  {
    city: 'Puno',
    name: 'Hospital III EsSalud Puno',
    network: 'EsSalud',
    address: 'Jr. Francisco Cáceres Jara 600, Parque Industrial Salcedo, Puno',
    number: '051352661',
    display: '(051) 352661',
    note: 'Emergencia 24 h · asegurados EsSalud',
  },
  {
    city: 'Juliaca',
    name: 'Hospital Carlos Monge Medrano',
    network: 'MINSA',
    address: 'Salida a Huancané Km 2, Juliaca (San Román)',
    number: '051321135',
    display: '(051) 321135',
    note: 'Emergencia 24 h',
  },
  {
    city: 'Juliaca',
    name: 'Hospital Base III Juliaca',
    network: 'EsSalud',
    address: 'Av. José Santos Chocano s/n, La Capilla, Juliaca',
    number: '051322990',
    display: '(051) 322990',
    note: 'Emergencia 24 h · asegurados EsSalud',
  },
  {
    city: 'Ayaviri',
    name: 'Hospital San Juan de Dios',
    network: 'MINSA',
    address: 'Jr. Arica 310, Ayaviri (Melgar)',
    number: '051563265',
    display: '(051) 563265',
    note: 'Emergencia 24 h',
  },
]

export const PUNO_TIPS = [
  'La línea 106 (SAMU) ha tenido cortes en Puno: si no responde, marca 116 (Bomberos) o llama directo al hospital de tu zona.',
  'Si no hay señal de celular, usa la radio de la comunidad o envía a alguien a la carretera o a la posta de salud.',
  'En una emergencia, ningún establecimiento público o privado puede exigirte pago previo. Si tienes SIS, la atención es gratuita.',
  'Anota el teléfono de tu posta o centro de salud más cercano en tu ficha ICE y en el botiquín.',
]

export const STORAGE_KEYS = {
  emergency: 'auxilio_emerg_v1',
  kit: 'auxilio_kit_v1',
  ice: 'auxilio_ice_v1',
} as const

export interface IceData {
  nombre: string
  distrito: string
  sangre: string
  seguro: string
  contacto: string
  alergias: string
  condiciones: string
}

export const EMPTY_ICE: IceData = {
  nombre: '',
  distrito: '',
  sangre: '',
  seguro: '',
  contacto: '',
  alergias: '',
  condiciones: '',
}
