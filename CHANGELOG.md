# Cambios

## 3.1 — 2026-12-16

Mismas tablas que el demo 3D, ahora también en el Atlas: detalle de Enterprise y resumen corporativo.

### Contenido

- **Alcance Enterprise (detalle)**: matriz de 12 servicios (ATP / UTP / Enterprise) en la sección del BOM,
  con los exclusivos de Enterprise resaltados —DLP, malware con IA, IoT, Security Rating y Shadow AI— y la
  nota de que FortiConverter figura en la descripción del SKU, no como fila.
- **Resumen corporativo**: tabla de 7 conceptos (plataforma, conectividad, segmentación, licenciamiento,
  implementación, riesgos declarados y alcance de esta demo), sin precios ni datos del cliente.
- Sin cambios en el mapa ni en los escenarios: 3 zonas, 10 nodos, 9 enlaces, 3 vigencias de 7 líneas,
  2 riesgos y 2 planes.

### Técnico

- `datos/proyecto.json` incorpora `alcanceEnterprise` y `resumenCorporativo`; si se retiran, las secciones
  dejan de publicarse.
- Verificación: **32/32** comprobaciones (incluye ambas tablas visibles con sus filas).

## 3.0 — 2026-12-11

Versión con los **escenarios del BOM**: cada vigencia del documento v3, con todas sus alternativas de compra.

### Contenido

- **Selector de vigencia** en la sección del BOM: **1 año · 3 años · 5 años**, con botones, `aria-pressed` y
  una nota que se actualiza al cambiar (líneas, unidades y alternativas del escenario elegido).
- **Todas las alternativas por vigencia** (7 líneas cada una): equipo FG-90G; bundle con UTP; bundle con
  Enterprise; licencia ATP; licencia UTP; licencia Enterprise; servicios de implementación. Los SKU cambian por
  vigencia (`-12`, `-36`, `-60`) y cada alternativa está marcada como tal.
- **Unidades sin sumar alternativas**: la portada y las pastillas cuentan solo lo que no es alternativa
  (equipo y servicios = 2 unidades), y hay una pastilla con el número de alternativas.
- La nota de cada escenario cita el criterio del documento: la vigencia de tres años es la recomendada con
  Enterprise Protection.
- Sin cambios en el mapa: 3 zonas, 10 nodos, 9 enlaces, 2 riesgos y 2 planes.

### Técnico

- El BOM deja de ser una lista plana: `datos/proyecto.json` incorpora `escenarios` y cada línea admite
  `alternativa: true`.
- Verificación: **30/30** comprobaciones (incluye selector visible, cambio de escenario en navegador y
  coherencia de cada escenario).

## 2.0 — 2026-12-11

Versión construida con los entregables vigentes del expediente: **BOM v3**, **análisis de servicios v2**,
**documento técnico v3** y **topología v2**.

### Contenido

- **Licenciamiento.** El equipo ya no se presenta con una sola suscripción fija: la ficha del FortiGate 90G
  declara las tres opciones (ATP, UTP y Enterprise Protection) en vigencias de uno, tres y cinco años, y señala
  Enterprise Protection a tres años como recomendación del documento técnico.
- **FortiGuard Labs.** La ficha del servicio detalla qué agrega cada bundle: UTP suma filtrado URL/DNS/video,
  antispam y anti-botnet y C2; Enterprise suma DLP, malware con IA, detección de IoT, Security Rating y
  gobierno de Shadow AI.
- **BOM.** Pasa de 2 a 3 líneas: equipo, licencia recomendada de tres años y **servicios de implementación**
  con su alcance y su dimensión en horas (63 h con la bolsa de soporte opcional, 53 h sin ella). Sin precios.
- **Alcance.** Se explicita que el FortiGate 80F queda fuera de la oferta por fin de ciclo, que el
  licenciamiento se puede tomar solo, con licencia aparte o como bundle y que las alternativas del BOM no se
  suman; se listan las exclusiones del documento (segundo equipo y HA, servidores, cableado, administración
  permanente y SLAs).
- **Riesgo R1.** El texto y el plan citan la exclusión de alta disponibilidad tal como consta en el documento
  vigente; el elemento del segundo equipo deja el licenciamiento «por confirmar».
- **Fuentes.** Cuatro entradas trazables: BOM v3, análisis de servicios v2, documento técnico v3 y
  topología v2.

### Técnico

- `meta.version` pasa a **2.0**; descripción actualizada.
- Sin cambios en la estructura: 3 zonas, 10 nodos, 9 enlaces, 2 riesgos y 2 planes.
- Verificación: **28/28** comprobaciones (estáticas y en navegador real), sin peticiones externas y sin
  desbordamiento a 1440 px y 500 px.
- El tema visual de alto impacto se reaplica al final de `assets/styles.css` después de regenerar.

## 1.0 — 2026-12-11

- Publicación inicial: mapa 2D de 3 zonas, 10 nodos y 9 enlaces; BOM de 2 líneas; 2 riesgos con su plan de
  remediación; tema de alto impacto en portada, cabecera y pie.
