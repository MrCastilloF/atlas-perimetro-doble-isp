# Mantenimiento de este repositorio

## Fuente de la verdad

Todo lo que se ve en la página sale de **`datos/proyecto.json`**:

- `meta` — marca, escenario, autor, versión y fecha.
- `zonas`, `nodos`, `enlaces` — el mapa (zonas, tarjetas, iconos, fichas y qué transporta cada enlace).
- `riesgos`, `remediacion` — los riesgos declarados y su plan.
- `bom` — las líneas con SKU, descripción y cantidad. **Sin precios.**
- `fuentes`, `alcance` — trazabilidad y límites.
- `textos` — los textos de la página que no se calculan solos.

`assets/data.js` es la traducción de ese JSON a JavaScript y **no se edita a mano**: si se toca, los contadores y la tabla dejan de cuadrar.

## Cambiar el contenido

1. Editar `datos/proyecto.json`.
2. Regenerar el sitio con el skill `atlas-mapa-vivo-2d`:

```powershell
node "$env:USERPROFILE\.dsh\skills\atlas-mapa-vivo-2d\scripts\iniciar.mjs" `
  --espec "<ruta>\perimetro-doble-isp.json" `
  --destino "<ruta>\atlas-perimetro-doble-isp" `
  --repo https://github.com/MrCastilloF/atlas-perimetro-doble-isp --forzar
```

3. Verificar antes de publicar (28 comprobaciones estáticas y en navegador):

```powershell
node "$env:USERPROFILE\.dsh\skills\atlas-mapa-vivo-2d\scripts\verificar.mjs" . --navegador
```

4. `git add -A && git commit -m "..." && git push`. Pages republica en 1–2 minutos.

Si no hay acceso al skill, se puede editar `datos/proyecto.json` para documentar el cambio y acompañarlo de la edición equivalente en `assets/data.js`; el riesgo es que dejen de coincidir. Lo correcto es regenerar.

## Reglas de contenido

- **Sin datos inventados.** Lo que no venga del BOM, el diagrama o el análisis se publica como «por confirmar».
- **Sin precios, SLAs ni condiciones comerciales.** El BOM describe arquitectura y cantidades.
- **Sin datos del cliente.** No se publican nombres, contactos, correos, teléfonos, IP ni los archivos de origen del proyecto.
- **Sin dependencias externas.** Nada de CDN, fuentes remotas ni imágenes enlazadas: iconos SVG en línea y cero peticiones fuera del propio sitio. `verificar.mjs` falla si aparece una.

## Escenarios del BOM

El BOM se publica por **vigencias**, no como una lista única. En `datos/proyecto.json`, el bloque
`escenarios` define cada vigencia:

```json
"escenarios": [
  { "id": "vigencia-36", "nombre": "3 años", "nota": "Vigencia recomendada", "bom": [ … líneas … ] }
]
```

- Con **dos o más** escenarios se publica el selector en la sección del BOM; con uno solo se muestra el BOM
  tal cual.
- Cada línea puede llevar `"alternativa": true`: son opciones de compra entre las que se elige una y **no se
  suman**. Las unidades del BOM y las pastillas de resumen cuentan solo las líneas que no son alternativas.
- Los contadores de portada (líneas y unidades) siguen el escenario elegido.

Para añadir una vigencia nueva: añade el objeto a `escenarios`, regenera con `iniciar.mjs --forzar` y vuelve a
pegar el tema visual.

## Alcance Enterprise y resumen corporativo

Debajo de la tabla del BOM, la página publica dos bloques que vienen de `datos/proyecto.json`:

- `alcanceEnterprise` — matriz servicio × ATP/UTP/Enterprise (Sí/No), con los servicios exclusivos de
  Enterprise resaltados.
- `resumenCorporativo` — tabla concepto/detalle con la síntesis de la sede.

Si un bloque no tiene filas, su sección no se publica. Para cambiarlos se edita la especificación y se
regenera; no se toca el HTML a mano.

## Tema visual del proyecto

`assets/styles.css` termina con un bloque marcado **«AJUSTE DE PROYECTO · alto impacto visual»**: cabecera y
portada en azul profundo, acentos luminosos, tarjetas de cifras en vidrio y pie oscuro. Es solo color y
profundidad: no cambia estructura, contenido ni accesibilidad.

Ese bloque **no lo genera el skill**. Si se regenera el sitio con `iniciar.mjs`, se pierde: hay que volver a
pegarlo al final de `assets/styles.css`. La copia de referencia se mantiene fuera del repositorio, en
`atlas/tema-alto-impacto.css`.

## Comprobado en la publicación

- 3 zonas · 10 nodos · 9 enlaces · 3 escenarios de BOM (7 líneas cada uno) · 2 riesgos y 2 planes.
- Selector de vigencia: al cambiar de escenario se recalculan tabla, pastillas y cifras de portada.
- Sin peticiones externas, sin errores de consola, sin desbordamiento a 1440 px y a 500 px.
- Selección de equipo con ficha, filtros por capa, tabla del BOM y diálogo de remediación en marcha.

## Trazabilidad de las versiones

La 2.0 y la 3.0 toman los entregables vigentes del expediente (BOM v3, análisis de servicios v2, documento
técnico v3 y topología v2). Lo que cambió en cada versión está en `CHANGELOG.md`; los archivos de origen no se
publican y aquí solo se citan por su tipo y vigencia.

