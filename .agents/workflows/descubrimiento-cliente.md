---
description: Entrevista de descubrimiento de negocio en dos niveles (esencial y ampliado), delega análisis en analista-negocio y construye base-de-verdad/empresa.md con aprobación obligatoria.
---

# /descubrimiento-cliente

Ejecuta este workflow para conocer el negocio antes de redactar estrategia, copy o diseño. Pregunta en bloques de 4 a 5 puntos en español de Colombia, directo y cálido.

## Reglas de la entrevista
- **No repitas preguntas** si el usuario ya dio el dato en su primer mensaje o en documentos adjuntos.
- **Acepta respuestas en bloque y archivos:** el usuario puede pegar notas sueltas, responder por viñetas o indicar archivos dentro del proyecto (`referencias/cliente/`, documentos de marca, textos de su web actual).
- **Cómo manejar un "no sé":**
  - Si es un dato factual (NIT, dirección, código postal, coordenadas, reseñas, cifras), márcalo como `[pendiente]` con fuente `pendiente de entrega`. **Nunca inventes datos.**
  - Si es un dato derivable a partir de lo contado (propuesta de valor, público objetivo, necesidades, objeciones, lenguaje, tono de voz), indícale que lo vas a proponer como `[inferido]` para que lo confirme al final.
- **Alcance según el modo del proyecto:**
  - Si el proyecto viene en modo **Express**: completa todo el **Nivel esencial** (bloques A, B, C y D) y pregunta únicamente lo mínimo del Nivel ampliado que aplique (páginas, destino del formulario, manual de marca/logo y competidores si los tiene).
  - Si el proyecto viene en modo **Completo** o ejecutas `/descubrimiento-cliente` de forma independiente: completa **Nivel esencial** y **Nivel ampliado** completos.

---

## Nivel esencial

### Bloque A. Negocio
1. **Nombre comercial** (y razón social + NIT si los tienes a la mano).
2. **Tipo de sitio:** tienda online, corporativo o de servicios, landing de campaña, portafolio u otro.
3. **¿A qué se dedica el negocio?** Explícalo en tus propias palabras.
4. **¿Qué problemas concretos les resuelve a sus clientes?**
5. **¿Qué servicios o productos ofrece?** (Una línea por cada servicio o línea principal; si luego hay página por servicio, de aquí sale cada ficha).

### Bloque B. Objetivos
1. **¿Qué buscas lograr con la web?** (leads, ventas, citas, posicionamiento u otro).
2. **¿Qué KPIs van a medir?** Elige los que apliquen de esta lista:
   - Formularios enviados
   - Clics a WhatsApp
   - Citas agendadas
   - Ventas
   - Ingresos
   - Posiciones SEO
3. **¿Tienes una meta numérica** para esos KPIs (por mes o trimestre)? *(Si no la tienes, dímelo y queda `[pendiente]`).*

### Bloque C. Público y necesidades
1. **¿Quién te compra hoy?** (tipo de persona o empresa, edad o cargo aproximado, ubicación).
2. **¿Qué necesitan realmente cuando llegan a buscarte?**
3. **¿Qué objeciones o dudas te hacen antes de comprar o agendar?** (precio, tiempos, confianza, cobertura, garantía).
4. **¿Cómo llegan hoy a tu negocio?** (WhatsApp, Instagram, Google, referidos, pauta, local físico).
*(Si respondes "no sé" en alguno de estos puntos, los derivo de lo que contaste en el Bloque A y los marco `[inferido]` para validarlos contigo).*

### Bloque D. Contacto y ubicación
Pide estos datos en bloque (compatibles con Colombia y otros países; lo que no aplique o no se sepa queda marcado):
1. **País, departamento/estado/región, ciudad y barrio o localidad.**
2. **Dirección física, código postal, coordenadas (si las conoces) y sedes adicionales.**
3. **Teléfonos, WhatsApp oficial y horarios de atención.**
4. **¿A qué correo(s) deben llegar los mensajes de los formularios de contacto?** *(Dato crítico antes de pasar a desarrollo).*
5. **Redes sociales** (URLs o usuarios oficiales).

---

## Nivel ampliado

### Bloque E. Estructura y contenido
1. **¿Qué páginas necesitas en el sitio?** Revisa esta lista y suma las que falten:
   - Home
   - Quiénes somos
   - Servicios (listado) y **una página individual por cada servicio**
   - Blog y categorías
   - Proyectos o casos
   - Contacto
   - Agendamiento
2. **Idiomas del sitio:** ¿solo español (`es-CO`) o más idiomas? Si hay más, **¿quién traduce y revisa los textos?**
3. **Contenido y respaldo existente:** ¿tienes web actual, textos listos, reseñas verificables, casos reales, certificaciones o cifras comprobables?
4. **Reglas del negocio y legales:** rangos de precios públicos, medios de pago, garantías reales y política de tratamiento de datos personales (Habeas Data / privacidad).

### Bloque F. Integraciones y funciones
1. **Flujo de integraciones:** ¿a qué CRM o sistema va cada flujo y cuál es el destino de los datos?
   - Formulario de contacto
   - Newsletter / email marketing
   - Calendario / agendamiento
   - Ventas
2. **Pasarela de pago** (si aplica) y herramientas que ya usa la empresa.
3. **¿Necesitan PWA (aplicación web instalable)?**
   > *Nota para el cliente:* una PWA conviene solo cuando el usuario vuelve con mucha frecuencia y necesita acceso sin conexión o acceso directo tipo app (por ejemplo catálogos de campo o utilidades recurrentes). Para la mayoría de sitios de servicios, landings y tiendas estándar **recomendamos no hacerla** porque suma complejidad técnica sin mejorar las ventas.
4. **Funciones clave o adicionales** que deba tener el sitio (por ejemplo: WhatsApp con mensaje prellenado, buscador, filtros, portal o área privada).
5. **Solo si es tienda online:** cantidad aproximada de productos, ¿hay variaciones (talla, color, sabor)?, métodos de envío y cobertura, impuestos, cupones y políticas de devolución o cambios.

### Bloque G. Marca y materiales
1. **Manual de marca y archivos:** ruta de la carpeta del manual de marca (o si lo vas a entregar), logo disponible, paleta de colores y tipografías si ya existen.
2. **Imágenes por sección:** carpeta o ruta donde están las fotos reales del negocio por sección (hero, servicios, equipo, productos), usando `/` como separador.
3. **Tono de voz y vocabulario:** cómo suena la marca (cercana, técnica, sobria, cálida), **palabras que sí usa** y **palabras que prefiere evitar**.
4. **Competidores:** nombres o URLs de 2 a 4 competidores, **qué hacen bien** y **qué hacen mal**.
5. **Referencias:** sitios que te gustan y sitios que **no** te gustan (y por qué).

---

## Análisis con `analista-negocio` y generación de `empresa.md`

Al terminar la entrevista (cuando el usuario indique que no tiene más datos que agregar por ahora):

1. **Delega en `analista-negocio`** (en un encargo autocontenido, sin que el subagente hable con el usuario) entregándole:
   - Todas las respuestas de la entrevista (incluyendo los "no sé").
   - El tipo de sitio y modo (`Express` o `Completo`).
   - Las rutas de cualquier documento, texto actual o manual de marca entregado.
   - Las URLs de competidores mencionadas.
2. **Consolida `base-de-verdad/empresa.md`** usando exactamente la plantilla `_templates/empresa.md.tpl`:
   - Mantén `estado: borrador` mientras no haya aprobación explícita.
   - Usa exclusivamente las etiquetas `[confirmado]`, `[inferido]` y `[pendiente]` con su `Fuente` en cada fila.
   - En la sección 2, crea una ficha corta por cada servicio o producto confirmado.
   - En la sección 3 y 8, marca toda cifra, superlativo, garantía o premio no respaldado como `[por confirmar con el cliente]`.
   - En la sección 4, incluye entre 2 y 4 segmentos de público objetivo (marcados `[inferido]` si fueron derivados por `analista-negocio`).
   - Usa `/` en todas las rutas.
3. **Si existe `brief-proyecto.md`**, actualiza las secciones de objetivos/KPIs, estructura de páginas, integraciones/PWA, idiomas y deja la fase `Descubrimiento` en estado `en borrador` (sin duplicar los datos de la empresa en el brief).

## Cierre y pausa obligatoria

Muestra al usuario un resumen de **máximo 15 líneas** con:
- Dónde quedó guardado `base-de-verdad/empresa.md`.
- Qué quedó `[confirmado]` en lo esencial.
- Lista clara de lo que el equipo propuso como `[inferido]` (para que lo valide o corrija).
- Lista clara de lo que quedó `[pendiente]` y las afirmaciones `[por confirmar con el cliente]`.

**DETENTE** y pregunta: *"¿Apruebas esta base de verdad tal como está o qué datos ajustamos antes de pasar a estrategia y contenido?"*

### Al recibir aprobación o correcciones del usuario
1. Aplica los ajustes pedidos y cambia a `[confirmado]` (con fuente `confirmado por cliente/autor en revisión`) todo punto `[inferido]` que el usuario apruebe.
2. Cambia `estado: borrador` a `estado: aprobada` y actualiza `ultima_actualizacion`.
3. Registra la aprobación en la sección `12. Historial de cambios` de `base-de-verdad/empresa.md`.
4. Si existe `brief-proyecto.md`, actualiza el estado de la base de verdad y marca la fila `Descubrimiento` en **Fases y aprobaciones** como `aprobada` con fecha y quién aprobó.
