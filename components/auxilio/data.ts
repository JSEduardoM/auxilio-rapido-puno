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

export type ProtocolCategory =
  | 'Agroquímicos'
  | 'Animales'
  | 'Calor'
  | 'Maquinaria'
  | 'Respiratorio'
  | 'Trauma'
  | 'Térmico'
  | 'Ocular'
  | 'Neurológico'

export const CATEGORIES: ReadonlyArray<'Todos' | ProtocolCategory> = [
  'Todos',
  'Agroquímicos',
  'Animales',
  'Calor',
  'Maquinaria',
  'Respiratorio',
  'Trauma',
  'Térmico',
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
}

export const PROTOCOLS: Protocol[] = [
  {
    id: 'intoxicacion-agroquimica',
    title: 'Intoxicación por agroquímicos',
    category: 'Agroquímicos',
    urgent: true,
    icon: 'spray',
    summary: 'Plaguicidas, herbicidas y fertilizantes',
    keywords: 'pesticida plaguicida veneno fumigacion insecticida herbicida fertilizante organofosforado intoxicacion',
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
  },
  {
    id: 'corte-maquinaria',
    title: 'Corte por herramienta o maquinaria',
    category: 'Maquinaria',
    urgent: true,
    icon: 'scissors',
    summary: 'Machetes, motosierras y cosechadoras',
    keywords: 'corte machete motosierra maquina herida amputacion sangrado',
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
  },
  {
    id: 'golpe-calor',
    title: 'Golpe de calor',
    category: 'Calor',
    urgent: true,
    icon: 'sun',
    summary: 'Exceso de calor en cosecha o invernadero',
    keywords: 'insolacion calor deshidratacion cosecha invernadero campo sol',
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
  },
  {
    id: 'picadura-vibora',
    title: 'Picadura de serpiente (víbora)',
    category: 'Animales',
    urgent: true,
    icon: 'bug',
    summary: 'Mordedura en labores de campo',
    keywords: 'vibora serpiente mordedura veneno antidoto animal jora',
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
        text: 'Traslada de inmediato a un centro de salud con capacidad de aplicar suero antiofídico.',
      },
    ],
    alarm:
      'Sangrado por la herida, hinchazón que avanza rápido, dolor intenso, moretones extensos, dificultad para respirar o sangrado de encías.',
    dont: 'No hagas cortes, no chupes la herida, no uses torniquete, hielo ni remedios caseros. No des alcohol ni aspirinas.',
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
        text: 'Pide ayuda, activa el número de emergencias y solicita un DEA si hay uno cerca.',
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
  },
  {
    id: 'atragantamiento',
    title: 'Atragantamiento',
    category: 'Respiratorio',
    urgent: true,
    icon: 'airway',
    summary: 'Tos, palmadas y Heimlich',
    keywords: 'atragantamiento atoro ahogo heimlich comida obstruccion',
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
    alarm: 'Labios morados, no puede emitir sonido, se lleva las manos al cuello o pierde la consciencia.',
    dont: 'No metas los dedos a ciegas en la boca si no ves el objeto. No des agua para intentar empujarlo.',
  },
  {
    id: 'quemadura-quimica',
    title: 'Quemadura por químicos o cal',
    category: 'Agroquímicos',
    urgent: true,
    icon: 'flame',
    summary: 'Fertilizantes, cal viva y ácidos',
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
    alarm: 'Quemadura extensa, en rostro, manos, ojos o genitales; piel blanquecina o negra, o dolor intenso.',
    dont: 'No intentes neutralizar el químico con otro producto. No apliques pomadas, aceites, hielo ni barro.',
  },
  {
    id: 'ocular',
    title: 'Cuerpo extraño o salpicadura en el ojo',
    category: 'Ocular',
    urgent: false,
    icon: 'eye',
    summary: 'Polvo, granos, pajilla o químicos',
    keywords: 'ojo ocular polvo granos pajilla salpicadura cuerpo extrano lavado',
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
  },
  {
    id: 'quemadura',
    title: 'Quemadura térmica',
    category: 'Térmico',
    urgent: false,
    icon: 'flame',
    summary: 'Enfriamiento y cobertura',
    keywords: 'quemadura fuego vapor aceite agua caliente ampolla',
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
  },
  {
    id: 'silo',
    title: 'Atrapamiento en silo o espacio confinado',
    category: 'Maquinaria',
    urgent: true,
    icon: 'silo',
    summary: 'Silos, tanques y fosas',
    keywords: 'silo tanque fosa espacio confinado gas atrapamiento granos',
    steps: [
      {
        icon: 'alert',
        text: 'No entres al silo, tanque o fosa para rescatar: puede haber gases tóxicos o falta de oxígeno.',
      },
      {
        icon: 'phone',
        text: 'Llama a emergencias, avisa al encargado de la planta y activa el protocolo de rescate.',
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
    alarm: 'Persona sepultada o desmayada en el interior, maquinaria todavía activa o dificultad para respirar.',
    dont: 'No envíes a otra persona sin equipo de protección. No uses fuego ni herramientas que generen chispas.',
  },
  {
    id: 'electrico',
    title: 'Contacto eléctrico',
    category: 'Maquinaria',
    urgent: true,
    icon: 'zap',
    summary: 'Cercas, tableros y máquinas',
    keywords: 'electricidad electrico corrientazo cable tablero cerca electrificada',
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
  },
  {
    id: 'enjambre',
    title: 'Picaduras de abejas o avispas',
    category: 'Animales',
    urgent: false,
    icon: 'bug',
    summary: 'Enjambre y reacciones alérgicas',
    keywords: 'abeja avispa enjambre picadura aguijon alergia anafilaxia',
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
    alarm: 'Hinchazón de cara, labios o garganta, dificultad para respirar, mareo o pérdida de consciencia.',
    dont: 'No uses pinzas para sacar aguijones ni apliques barro, aceite o pasta dental.',
  },
  {
    id: 'caida',
    title: 'Golpes y caídas',
    category: 'Trauma',
    urgent: false,
    icon: 'head',
    summary: 'Inmovilización y observación',
    keywords: 'caida golpe trauma cabeza fractura torcedura esguince',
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
  },
  {
    id: 'desmayo',
    title: 'Desmayo (síncope)',
    category: 'Neurológico',
    urgent: false,
    icon: 'brain',
    summary: 'Recuperación postural',
    keywords: 'desmayo sincope mareo lipotimia baja presion',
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
  },
]

export const FEATURED_PROTOCOL_IDS = [
  'intoxicacion-agroquimica',
  'corte-maquinaria',
  'golpe-calor',
  'picadura-vibora',
]

export function findProtocol(id: string): Protocol | undefined {
  return PROTOCOLS.find((protocol) => protocol.id === id)
}

export const TRIAGE_QUESTIONS = [
  { id: 'unconscious', q: '¿La persona no responde, está inconsciente o convulsiona?' },
  { id: 'breathing', q: '¿No respira con normalidad o tiene dificultad grave para respirar?' },
  { id: 'bleeding', q: '¿Tiene un sangrado abundante que no se detiene con presión?' },
  { id: 'chemical', q: '¿Hubo contacto con agroquímicos o gases, o una quemadura extensa?' },
  { id: 'moderate', q: '¿Presenta golpe de calor, picadura de víbora, dolor intenso o mareo persistente?' },
] as const

export type TriageId = (typeof TRIAGE_QUESTIONS)[number]['id']
export type TriageAnswers = Partial<Record<TriageId, boolean>>

export const EPP_ITEMS = [
  'Botas de seguridad y ropa de manga larga',
  'Guantes adecuados para la tarea (nitrilo para químicos)',
  'Respirador o mascarilla con filtro si hay fumigación o polvo',
  'Lentes de protección',
  'Agua limpia y suero oral',
  'Celular cargado y número de emergencia anotado',
  'Botiquín revisado y accesible',
  'Ruta y horario avisados a otra persona',
]

export const QUIZ_QUESTIONS = [
  {
    q: '¿Qué significa la «S» del protocolo P.A.S.?',
    options: ['Socorrer', 'Señalizar', 'Sujetar'],
    answer: 0,
    explain:
      'Proteger, Avisar y Socorrer: primero asegura la escena, luego llama a emergencias y después aplica los primeros auxilios.',
  },
  {
    q: 'Encuentras a una persona inconsciente junto a un tablero eléctrico. ¿Qué haces primero?',
    options: ['Tocarla para ver si reacciona', 'Cortar la corriente desde el tablero', 'Echarle agua para despertarla'],
    answer: 1,
    explain:
      'Nunca toques a alguien que sigue en contacto con la corriente. Corta la energía desde el tablero o usa un objeto seco y aislante.',
  },
  {
    q: 'Un agroquímico salpicó el ojo de tu compañero. ¿Cuánto tiempo debe irrigarse?',
    options: ['1 minuto', '5 minutos', 'De 15 a 20 minutos'],
    answer: 2,
    explain:
      'El lavado abundante con agua limpia o solución salina debe durar entre 15 y 20 minutos, desde el lagrimal hacia afuera.',
  },
  {
    q: 'Ante una picadura de víbora, ¿qué acción es correcta?',
    options: [
      'Hacer cortes y succionar el veneno',
      'Poner hielo y un torniquete',
      'Mantener la calma, inmovilizar el miembro y trasladar de inmediato',
    ],
    answer: 2,
    explain:
      'El veneno se absorbe más rápido con el movimiento. No se corta, no se succiona y no se usa torniquete: se inmoviliza y se traslada.',
  },
  {
    q: '¿Cuántas compresiones por minuto se recomiendan en RCP de adultos?',
    options: ['40 a 60', '100 a 120', '180 a 200'],
    answer: 1,
    explain: 'Comprime fuerte y rápido: entre 100 y 120 compresiones por minuto, con una profundidad de 5 a 6 cm.',
  },
  {
    q: 'Alguien trabaja al sol y de pronto se confunde y tiene la piel muy caliente. ¿Qué haces?',
    options: [
      'Darle café bien caliente',
      'Llevarla a la sombra, refrescar su cuerpo y llamar a emergencias',
      'Acostarla y dejarla dormir',
    ],
    answer: 1,
    explain:
      'Es un posible golpe de calor. Llévala a la sombra, quita el exceso de ropa, moja el cuerpo con agua fresca y llama a emergencias.',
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
  { id: 10, name: 'Compresas frías instantáneas', status: 'empty' },
]

export const DEFAULT_NUMBER = '116'

export const SECONDARY_NUMBERS = [
  { number: '105', label: 'Policía' },
  { number: '106', label: 'Ambulancia' },
  { number: '911', label: 'Emergencias' },
]

export const EMERGENCY_PRESETS = ['116', '105', '106', '911', '112']

export const STORAGE_KEYS = {
  emergency: 'auxilio_emerg_v1',
  kit: 'auxilio_kit_v1',
  ice: 'auxilio_ice_v1',
} as const

export interface IceData {
  nombre: string
  sangre: string
  contacto: string
  alergias: string
  condiciones: string
}

export const EMPTY_ICE: IceData = {
  nombre: '',
  sangre: '',
  contacto: '',
  alergias: '',
  condiciones: '',
}
