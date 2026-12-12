# Cambios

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
