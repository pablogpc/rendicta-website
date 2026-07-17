# CONSTRUIR — sitio Rendicta (guía de la sesión visual)

Este es el andamiaje del sitio, ya montado por la sesión de prep (Opus). El copy es final, el sistema de diseño está fijado y las 14 rutas existen con su texto puesto. **El trabajo de la sesión visual (Fable) es la factura, no el contenido:** ritmo, composición, espaciado, movimiento y acabado, página por página, con rondas de feedback de Pablo. No se reescribe copy ni se re-litigan decisiones.

Fuente de verdad del contenido y las reglas: `../sitio-web-especificaciones.md`. Esta guía es el mapa operativo; la spec es la ley.

---

## 1. Qué hay y cómo verlo

- **Ubicación:** `engine-house/sitio/`. Sitio estático multipágina (HTML + un CSS + un JS). Un archivo por ruta, portable a Astro después (cada `.html` -> `.astro`, el CSS/JS viajan igual).
- **Preview en vivo:** hay un `launch.json` en la raíz del proyecto. Arranca el server (`preview_start` con nombre `sitio-rendicta`, o a mano: `python -m http.server 4321 --directory engine-house/sitio`) y abre `http://localhost:4321`. El loop de iteración es: editar archivo -> refrescar.
- **Aviso de preview:** el screenshot del preview se atora porque `fonts.css` son ~560 KB de base64 (las fuentes van embebidas para que el mockup se vea fiel). No es un bug de la página. Para verificar estilos usa `preview_inspect` / `preview_eval` (más confiables que el screenshot). En producción las fuentes pasan a woff2 con subset (<200 KB) y el problema desaparece (§1.2 / §7.2).

## 2. Mapa de rutas -> archivos

```
/                              index.html                         (home, 7 secciones teaser)
/servicios                     servicios.html
/servicios/diagnostico-radar   servicios/diagnostico-radar.html   (SKU 01)
/servicios/red-flag-scan       servicios/red-flag-scan.html       (SKU 02)
/servicios/calidad-de-ingresos servicios/calidad-de-ingresos.html (SKU 03)
/servicios/conciliacion-continua servicios/conciliacion-continua.html (SKU 04)
/para-cfos                     para-cfos.html
/para-compradores              para-compradores.html
/metodologia                   metodologia.html
/seguridad                     seguridad.html  (incluye ancla #ciec)
/por-que-rendicta              por-que-rendicta.html (incluye ancla #muestra + formulario)
/analisis                      analisis.html   (CONDICIONAL, ver §6)
/precios                       precios.html
/contacto                      contacto.html
/404                           404.html
/en/*                          en/  (solo placeholder; el árbol EN se escribe después, §6.3 de la spec)
```

Legales `aviso-de-privacidad.html` y `terminos.html`: el footer ya los enlaza; los archivos NO existen aún (carril de Pablo, §8.3, requieren nombre y dominio).

## 3. Estructura de cada archivo (el patrón fijado)

`index.html` es la referencia canónica. Todas las páginas comparten:

1. **Head:** `<title>{Página} · Rendicta</title>`, meta description única, `fonts.css` y luego `rendicta.css`.
2. **Shell:** topbar (con selector ES/EN funcional) + `nav.top` (6 entradas) + `.mobile-nav` (overlay carbón). Idéntico en todas; al portar a Astro se vuelve un layout. Rutas relativas: las páginas en `servicios/` usan `../`.
3. **`<main>`** con el contenido de la página.
4. **CTA final** (sección carbón) + **footer** (carbón, wordmark marca de agua).
5. `<script src="assets/app.js" defer>`.

**Sistema de diseño:** todo vive en `assets/rendicta.css`, extraído del mockup v3.1 que Pablo ya validó. Clases listas para reusar: `.wrap .eyebrow .btn/.btn-p/.btn-s .sec-head .reveal` · shell `.topbar .lang nav.top .logo .sello .word .nav-toggle .mobile-nav` · hero `.hero-grid .doc (documento de muestra) .ring` · `.stats-band/.stat` · `.svc-grid/.svc` · secciones oscuras `.dark .steps/.step .color-note` · `.frame/.frame-head/.frame-list/.tablebox` (doc-frame) · `.aud-grid/.aud` · `.flow/.f` (pasos) · `.cards/.card` (escenarios) · `.creds/.cred` (k/v) · `.args/.arg` · `.two/.promise` · `.arts/.art` (journal) · `.faq` (details/summary) · `.price-tabs/.price-panel/.price-row` · `.form` · `.next/.next-grid/.next-card` (cross-links) · `.err-page`.

`assets/app.js` ya resuelve: reveal on scroll, contadores, medidor de arco, menú móvil, selector de idioma (localStorage, sin auto-redirect), tabs de precios. Todo respeta `prefers-reduced-motion`.

## 4. Lo que NO se toca (decisión de Pablo, spec §1/§4/§8)

- Paleta (§1.1) y la tesis del ámbar: **el color aparece una sola vez, en hallazgos.** Nunca en CTAs, links ni decoración; nunca >5% de la superficie.
- Tipografías (§1.2): Source Serif 4 titulares, IBM Plex Sans cuerpo, IBM Plex Mono en toda cifra/folio/etiqueta.
- Copy (§3), arquitectura (§2), trato de usted, voz institucional (§4.7), reglas de lanzamiento (§8).

## 5. Lo que SÍ itera la sesión visual (el encargo)

Layout, espaciado, tamaño y composición, motion, guilloché, tratamiento del doc-frame y del medidor, ritmo de secciones, el hero de cada página. El andamiaje pone el contenido correcto en los componentes correctos; falta la mano: que cada página respire y que el conjunto se sienta firma establecida, no plantilla.

**Orden de construcción sugerido (spec §5.1):** Home -> plantilla de servicio (con Radar como pieza) -> /metodologia -> /precios -> /para-compradores -> resto -> /404. El espejo EN de cada página se genera DESPUÉS de que Pablo valide su ES.

**Calibración de gusto de Pablo:** le gustó Blackstone (monocromo, secciones negras, serif de gesto), el wordmark dos tonos, el sello R, Source Serif 4, las cifras-héroe, multipágina tipo theinvestmentcase.com. Rechazó: Fraunces, one-pagers largos, austeridad sin acabado, estética SaaS de colores.

## 6. Notas del andamiaje (decisiones ya aplicadas)

- **Voz institucional aplicada:** el mockup v3.1 nombraba a "Pablo G., socio fundador"; la spec §4.7 lo prohíbe. En `por-que-rendicta.html` se usa la versión institucional ("el socio responsable"), sin nombre, sin foto, sin la palabra fundador. Mantener así en TODA página pública.
- **Stats de lanzamiento (§8.1):** la home usa la versión sin resultados inventados (100% de la base, 12 criterios, 5 días, 48 horas), no las cifras ilustrativas del mockup. No reintroducir métricas de resultado.
- **`/analisis` es condicional (§8.2):** solo se publica con 3+ artículos reales. Hasta entonces sale del nav y entra "Por qué Rendicta". Las filas actuales son wireframe; nunca publicar con títulos ficticios.
- **Nombre = token `Rendicta`:** si Pablo cierra otro nombre, es buscar-y-reemplazar del wordmark (`Rendi`+`cta`), 4 taglines, títulos y correo. Nada más depende del nombre.
- **Formularios sin backend:** el de muestra (por-que-rendicta) y el de contacto son de front únicamente. El circuito (autoresponder mismo día con el PDF de muestra, destino del lead) es §7.5 / §8.3, carril compartido.

## 7. QA por página antes de darla por terminada (spec §7.6)

- 375 / 768 / 1280 sin roturas (el móvil no es secundario: los CFOs llegan por WhatsApp/LinkedIn).
- Contraste AA + navegación por teclado con focus visible + jerarquía de headings (un solo h1).
- Lighthouse >=90 en performance, accesibilidad y SEO.
- `<title>` y meta description únicos + hreflang recíproco cuando exista el EN.
- `prefers-reduced-motion` detiene reveals, contadores y medidor.
- Links y cross-links vivos; formularios con sus 3 estados (éxito, error, validación en línea).
- Tablas dentro de doc-frame: scroll horizontal DENTRO del marco (`overflow-x:auto`), el body nunca scrollea horizontal.

## 8. Fuera del alcance del andamiaje (carril de Pablo / producción)

Nombre y dominio finales · páginas legales reales (aviso de privacidad + términos, LFPDPPP, antes del primer formulario) · autoresponder del reporte de muestra + destino de leads · embed de agenda (Calendly o equivalente) · analytics sin cookies (Plausible/Fathom) · montos MXN de referencia para la columna "Soy CFO" de /precios · copy EN de las 14 páginas (se escribe idea por idea tras validar el ES, glosario §4.8) · migración a producción: Astro, woff2 con subset <200 KB, guilloché como SVG inline, presupuesto de peso <600 KB/página.
