# Perímetro · Red y seguridad Fortinet · Sede principal · doble ISP con SD-WAN

Demo estática de una topología de red y ciberseguridad Fortinet: **3 zonas, 10 nodos y 9 enlaces**, con 2 riesgos declarados, más el BOM del proyecto (7 líneas). El mapa es interactivo: cada equipo se abre en un panel con su función, su ficha y sus conexiones; cada enlace indica qué transporta.

Sin backend, sin dependencias externas y sin paso de compilación: HTML, CSS y JavaScript servidos tal cual desde GitHub Pages.

**Demo en vivo:** https://mrcastillof.github.io/atlas-perimetro-doble-isp/

---

## Qué incluye

| Sección | Contenido |
|---|---|
| Portada | Cifras del proyecto calculadas desde los datos: zonas, nodos, enlaces, líneas de BOM, unidades y riesgos |
| Mapa interactivo | Zonas con su color, nodos con icono, enlaces animados y filtros por capa |
| Leyenda | Colores de zona y tipos de enlace, más la marca de riesgo |
| BOM | 3 vigencias con sus alternativas de compra: equipo, bundle o licencia. Sin precios |
| Riesgos | 2 riesgos declarados; al pulsarlos se abre el equipo relacionado en el mapa |
| Acerca de | Propósito, alcance, fuentes y límites de la demo |
| Versión móvil | El mapa se sustituye por una lista por zonas; el panel aparece al seleccionar un equipo |

## Fuentes

1. **BOM vigente (v3) — tres hojas por vigencia: equipo FG-90G, bundles con UTP y Enterprise, y licencias ATP, UTP y Enterprise por línea. Sin precios en este mapa.**
2. **Análisis de servicios (v2) — alcance y dimensión en horas de la implementación: 63 h con soporte opcional y 53 h sin él.**
3. **Documento técnico (v3) — especificaciones del FortiGate 90G, comparación ATP/UTP/Enterprise, alcance de implementación y exclusiones.**
4. **Topología de la sede (v2) — 3 zonas, 10 nodos y 9 enlaces con su VLAN o puerto.**

> **Trazabilidad:** el mapa se dibuja desde `datos/proyecto.json`; `assets/data.js` es su traducción a JavaScript y no se edita a mano. Los documentos de origen (BOM, diagrama, análisis) no se publican en este repositorio si contienen información del cliente.

Todo dato que no está en esas fuentes se omitió. No hay métricas de desempeño, precios, SLAs, certificaciones ni casos de uso inventados.

## Estructura

```
.
├─ index.html            estructura y símbolos SVG de los iconos
├─ datos/
│  └─ proyecto.json      especificación de la que se genera todo
├─ assets/
│  ├─ styles.css         diseño completo (tema claro, responsive, accesibilidad)
│  ├─ data.js            modelo: zonas, nodos, enlaces, riesgos y BOM
│  ├─ remediacion.js     modo «Resolver issues»
│  └─ app.js             render del mapa, panel, filtros, tooltips y tabla
├─ .nojekyll
├─ .gitignore
├─ LICENSE
└─ README.md
```

## Ejecutar en local

No requiere instalación. Dos opciones:

```bash
# 1) abrir directamente
#    doble clic en index.html

# 2) servir por HTTP (recomendado)
python -m http.server 8000
# http://127.0.0.1:8000/
```

Los scripts son clásicos (no módulos ES), así que la página funciona también con `file://`.

## Publicar en GitHub Pages

El repositorio se publica desde la rama `main`, en la raíz. Pasos:

1. Sube el proyecto (comandos más abajo).
2. En GitHub entra a **Settings → Pages**.
3. En *Build and deployment* elige **Source: Deploy from a branch**.
4. Selecciona **Branch: `main`** y carpeta **`/ (root)`**. Guarda.
5. Espera el primer build (1–2 minutos). La URL queda: **https://mrcastillof.github.io/atlas-perimetro-doble-isp/**

El archivo `.nojekyll` ya está incluido para que GitHub Pages no procese el sitio con Jekyll.

## Comandos git

```bash
git init -b main
git add .
git commit -m "Atlas: mapa interactivo de red y seguridad"

# crear el repositorio remoto (una vez) y publicar
gh repo create atlas-perimetro-doble-isp --public --source=. --remote=origin --push

# alternativa sin gh: crear el repo vacío en github.com y luego
git remote add origin https://github.com/<usuario>/atlas-perimetro-doble-isp.git
git push -u origin main
```

## Verificación

La página se comprobó antes de publicarse: sin peticiones externas, sin errores de consola, contadores y tablas calculados desde `assets/data.js`, selección de equipos con su ficha, filtros por capa, tabla del BOM completa y filtrable, tarjetas de los 2 riesgos, plan de remediación ejecutando de corrido (`?remediar=1&ejecutar=todo`) y sin desbordamiento horizontal a 1440 px y a 500 px.

---

Generado con el skill **atlas-mapa-vivo-2d** · escenario Sede principal · doble ISP con SD-WAN · v3.0 · 2026-12-11
