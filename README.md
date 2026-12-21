# Auxilio Rápido Puno

Aplicación web (PWA) de primeros auxilios pensada para la realidad de Puno y del Perú: altura, frío, chacra, ceja de selva, escuela y casa. Está escrita en español, funciona sin conexión una vez cargada y se puede instalar en el celular como app.

> **Aviso importante:** esta guía es orientativa y de apoyo. No reemplaza la atención de un profesional de la salud ni el llamado a los servicios de emergencia. Ante una duda, llama primero.

---

## Capturas de pantalla

Capturas tomadas de la aplicación en funcionamiento (vista móvil, 390 × 844 px; las imágenes están en [`docs/capturas`](./docs/capturas)).

| Inicio | Guías | Protocolo |
| --- | --- | --- |
| ![Inicio: ¿Qué está pasando? con el protocolo P.A.S.](./docs/capturas/inicio.png) | ![Lista de protocolos con búsqueda y filtros por categoría](./docs/capturas/guias.png) | ![Detalle del protocolo de soroche con pasos numerados](./docs/capturas/protocolo-soroche.png) |
| **Triaje** | **Resultado del triaje** | **Directorio** |
| ![Triaje interactivo: primera pregunta de seis](./docs/capturas/triaje.png) | ![Resultado del triaje: verde, cuidado básico en casa](./docs/capturas/triaje-resultado.png) | ![Directorio de teléfonos de emergencia en Puno](./docs/capturas/directorio.png) |
| **Botiquín** | **Ficha ICE** | **Vista de escritorio** |
| ![Botiquín con conteo de ítems disponibles, por vencer y agotados](./docs/capturas/botiquin.png) | ![Ficha ICE con los datos médicos y contacto de emergencia](./docs/capturas/ficha-ice.png) | ![Inicio en pantalla de escritorio (768 px de ancho)](./docs/capturas/escritorio.png) |

---

## ¿Qué incluye?

### 1. Llamada rápida de emergencia
- Botón **Llamar ahora** siempre visible en la cabecera y en varias secciones.
- En celular abre el marcador nativo del teléfono con el número principal (`tel:`).
- En escritorio (o si el dispositivo no maneja llamadas) abre un cuadro con el número, la opción **Copiar número** y los números secundarios (116 Bomberos, 105 Policía, 113 Salud).
- El número principal se puede cambiar y queda guardado en el dispositivo. Por defecto es el **106 (SAMU)**.

### 2. Directorio de emergencia
- **Líneas nacionales** del Perú: SAMU (106), Bomberos (116), Policía Nacional (105), Línea Salud (113), Defensa Civil / INDECI (115) y PNP Carreteras (110), cada una con llamada directa.
- **Hospitales y emergencia de la región**: Puno, Juliaca y Ayaviri (MINSA y EsSalud), con dirección, teléfono y nota de emergencia 24 h.
- **Consejos locales**: qué hacer si el 106 no responde, qué hacer si no hay señal de celular, y recordatorio de que ningún establecimiento puede exigir pago previo en una emergencia.

### 3. Protocolos de primeros auxilios
20 protocolos con pasos numerados, señal de alarma, qué **no** hacer, tip local y botón de llamada desde cada protocolo. Se pueden buscar por palabra clave y filtrar por categoría.

| Categoría | Protocolos |
| --- | --- |
| Altura y clima | Soroche (mal de altura), Hipotermia por frío o helada, Golpe de calor |
| Agroquímicos | Intoxicación por agroquímicos |
| Animales | Picadura de víbora o jergón, Picaduras de abejas o avispas, Mordedura de perro u otro animal |
| Agua | Ahogamiento en lago o río |
| Maquinaria | Corte por herramienta o maquinaria, Atrapamiento en reservorio, pozo o tanque, Contacto eléctrico |
| Respiratorio | Paro cardiorrespiratorio (RCP), Intoxicación por monóxido de carbono, Atragantamiento |
| Trauma | Hemorragia severa, Golpes, caídas y accidentes de camino |
| Quemaduras | Quemadura térmica, Quemadura por químicos o cal |
| Ocular | Cuerpo extraño o salpicadura en el ojo |
| Neurológico | Desmayo (síncope) |

### 4. Triaje guiado
Seis preguntas rápidas para estimar el nivel de urgencia (rojo, amarillo o verde), con recomendación de protocolos relacionados y acceso directo a la llamada.

### 5. Botiquín y prevención
- Inventario del botiquín con estados **Disponible**, **Por vencer** y **Agotado**; se pueden agregar, cambiar de estado y borrar ítems.
- Exportación del inventario a **JSON** y **CSV** (con BOM para abrir bien en Excel).
- **Checklist de EPP** (equipo de protección personal) para trabajos en chacra, fumigación o altura.
- **P.A.S.** (Proteger, Avisar, Socorrer) como recordatorio base de actuación.

### 6. Ficha ICE
Ficha personal de emergencia con nombre, distrito, grupo sanguíneo, seguro (SIS / EsSalud), contacto de emergencia, alergias y condiciones médicas. Se edita y se consulta en dos modos (editar / ver) y el contacto de emergencia se puede llamar con un toque. **Los datos se guardan solo en el dispositivo.**

### 7. Herramientas de apoyo
- **Metrónomo RCP**: ritmo de compresiones ajustable entre 100 y 120 por minuto (por defecto 110), con pulso visual y sonido guiado.
- **Lavado ocular**: temporizador guiado de 15 a 20 minutos para irrigación ocular.
- **Cuestionario**: 6 preguntas con explicación de la respuesta correcta sobre emergencias frecuentes en Puno.

### 8. Funcionamiento sin conexión (PWA)
- `app/manifest.ts` define nombre, íconos, color de tema y modo `standalone`.
- `public/sw.js` registra un service worker que guarda el documento principal y los recursos estáticos de `/_next/static/` y `/icon.svg`, con estrategia *network-first* para navegación y *cache-first* para estáticos.
- Al instalarla en el celular se abre como aplicación y muestra la última versión disponible aunque no haya señal.

---

## Cómo se usa

La app se organiza en seis secciones: **Inicio**, **Guías**, **Triaje**, **Directorio**, **Botiquín** y **Ficha ICE** (además de la barra de llamada siempre disponible).

1. Entra a la aplicación y, si vas a usarla en el celular, instálala desde el menú del navegador (**Agregar a la pantalla de inicio**).
2. En una emergencia toca **Llamar ahora** o entra al **Directorio** para ubicar el hospital más cercano.
3. Si no sabes qué hacer, usa el **Triaje**: responde las preguntas y sigue la recomendación.
4. Para prepararte, revisa el **Botiquín**, completa tu **Ficha ICE** y repasa las **Guías**, el cuestionario y las herramientas del **Inicio**.

---

## Números y contactos

### Líneas nacionales (Perú)

| Número | Servicio | Detalle |
| --- | --- | --- |
| 106 | SAMU | Urgencias médicas (nacional) |
| 116 | Bomberos | Rescate, accidentes y ambulancias |
| 105 | Policía Nacional | Emergencias y seguridad |
| 113 | Línea Salud | Orientación del MINSA · SUSALUD opción 7 |
| 115 | Defensa Civil | INDECI: desastres y emergencias |
| 110 | PNP Carreteras | Accidentes en la carretera |

### Hospitales y emergencia en la región

| Ciudad | Establecimiento | Red | Teléfono |
| --- | --- | --- | --- |
| Puno | Hospital Regional Manuel Núñez Butrón | MINSA | (051) 368682 |
| Puno | Hospital III EsSalud Puno | EsSalud | (051) 352661 |
| Juliaca | Hospital Carlos Monge Medrano | MINSA | (051) 321135 |
| Juliaca | Hospital Base III Juliaca | EsSalud | (051) 322990 |
| Ayaviri | Hospital San Juan de Dios | MINSA | (051) 563265 |

---

## Stack tecnológico

- **Next.js 16** (App Router, Turbopack) y **React 19**
- **TypeScript 5**
- **Tailwind CSS 4** con tokens semánticos definidos en `app/globals.css`
- **lucide-react** para iconografía
- **sonner** para notificaciones
- **shadcn/ui** como base de componentes
- **@vercel/analytics** para métricas en producción
- PWA propia con Web App Manifest y Service Worker (sin dependencias externas)

---

## Estructura del proyecto

```
app/
  layout.tsx          Metadatos, fuentes, viewport y tema (claro/oscuro)
  page.tsx            Punto de entrada: AuxilioApp + registro del service worker
  manifest.ts         Manifiesto PWA
  globals.css         Tokens de diseño y estilos base
  icon.svg            Ícono de la aplicación

components/auxilio/
  auxilio-app.tsx     Shell de la app: navegación, cambio de vistas y estado global
  app-context.tsx     Contexto (toasts, estado compartido)
  data.ts             Todo el contenido: protocolos, triaje, botiquín, EPP,
                      cuestionario, líneas de emergencia, hospitales y tips
  home-view.tsx       Inicio
  triage-view.tsx     Triaje de 6 preguntas
  guides-view.tsx     Lista y búsqueda de protocolos
  protocol-card.tsx   Tarjeta de protocolo
  protocol-modal.tsx  Detalle de protocolo (pasos, alarma, qué no hacer, tip)
  directory-view.tsx  Líneas nacionales, hospitales y consejos
  kit-view.tsx        Botiquín (inventario y exportación)
  epp-checklist.tsx   Checklist de EPP
  pas-card.tsx        Recordatorio P.A.S.
  ice-view.tsx        Ficha ICE
  call-link.tsx       Enlace tel: nativo y modal de llamada en escritorio
  emergency-modals.tsx Modales de llamada / números secundarios
  metronome.tsx       Metrónomo para RCP
  eyewash-timer.tsx   Temporizador de lavado ocular
  quiz-card.tsx       Cuestionario
  modal.tsx           Modal accesible reutilizable
  icons.tsx           Mapa de íconos
  service-worker-registrar.tsx Registro de /sw.js

public/
  sw.js               Service worker de caché offline
  apple-icon.png      Ícono para iOS

docs/capturas/        Capturas de pantalla usadas en este README
```

Para agregar o modificar contenido basta con editar `components/auxilio/data.ts`: los tipos (`Protocol`, `KitItem`, `IceData`) obligan a mantener la estructura correcta y el resto de la interfaz se adapta automáticamente.

---

## Desarrollo local

Requisitos: Node.js 20+ y pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # compilación de producción
pnpm start    # servir la compilación
```

No requiere variables de entorno ni backend: toda la información médica y de contacto está incluida en la app y los datos del usuario se guardan en el propio dispositivo.

---

## Privacidad y datos

- No hay base de datos ni cuentas de usuario.
- La configuración, el botiquín y la ficha ICE se almacenan únicamente en `localStorage` del navegador:

| Clave | Contenido |
| --- | --- |
| `auxilio_emerg_v1` | Número de emergencia principal elegido |
| `auxilio_kit_v1` | Inventario del botiquín |
| `auxilio_ice_v1` | Ficha ICE (datos personales y médicos) |

- Borrar los datos del sitio en el navegador elimina esa información. La app funciona igual con los valores por defecto.
- En producción se usa Vercel Web Analytics para métricas agregadas de uso.

---

## Accesibilidad

- Navegación con botones reales, etiquetas `aria-label` y regiones `aria-labelledby`.
- Modales con cierre por teclado y foco gestionado.
- Contraste cuidado en tema claro y oscuro, y tamaños de texto legibles en pantallas pequeñas.
- Los enlaces de llamada son enlaces `tel:` reales, por lo que también funcionan con lectores de pantalla y teclado.
