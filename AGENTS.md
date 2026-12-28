# AGENTS.md — instrucciones permanentes

## Lectura obligatoria

Antes de realizar cualquier modificación, **leer completos y en este orden**:

1. `README.md`
2. `AGENTS.md`
3. `ESTADO_PROYECTO.md`

Después, ejecutar `git status --short --branch`, revisar los cambios existentes y no sobrescribir trabajo ajeno.

## Alcance técnico

- Sitio estático para GitHub Pages: HTML5, CSS3 y JavaScript vanilla.
- No añadir frameworks, backend, base de datos ni proceso de build sin autorización expresa.
- Mantener rutas relativas para funcionar tanto en `/miguelodon-web/` como en `/`.
- Preservar accesibilidad, navegación por teclado, responsive design y `prefers-reduced-motion`.
- Comprobar al menos 360, 390, 768, 1024 y 1920 px cuando haya cambios visuales.
- Mantener actualizados `README.md`, este archivo y `ESTADO_PROYECTO.md` al finalizar cada sesión relevante.

## Restricciones de contenido

- No inventar años, certificaciones, maquinaria, cifras, clientes, testimonios, días de apertura ni capacidades técnicas.
- Las imágenes de servicios y el banner son **ilustraciones**; las imágenes de galería son recortes de fotografías reales del catálogo facilitado. Mantener esta distinción.
- No afirmar que una imagen ilustrativa representa instalaciones o trabajos reales.
- Contacto confirmado: Avenida 2 de Agosto #5135, Santa Cruz de la Sierra, Bolivia; WhatsApp `+591 71616317`; horario `08:30–12:30 y 14:00–18:00`; Facebook indicado únicamente como “Miguelodon Corp - Cortes laser”.

## Publicación y dominio

- Rama principal y de Pages: `main`.
- Provisional: `https://flamax75.github.io/miguelodon-web/`.
- La publicación vigente usa el flujo nativo de GitHub Pages `pages build and deployment` desde `main`; no recrear `.github/workflows/pages.yml` ni añadir un segundo mecanismo salvo cambio deliberado de configuración.
- Dominio futuro: `https://miguelodon.com`, sin `www`.
- Hasta aprobación explícita: no crear `CNAME`, no tocar DNS y conservar `noindex` en la versión provisional.
- Antes de cada publicación, incrementar la constante `CACHE_VERSION` de `sw.js` si cambian recursos cacheados.
- No precachear los vídeos de introducción.

## Convenciones

- CSS principal: `css/styles.css`; JavaScript principal: `js/app.js`.
- Assets web únicos en `assets/`; las fuentes originales excluidas por `.gitignore` se conservan solo localmente.
- Usar nombres de archivos en minúsculas y kebab-case.
- Evitar animaciones de propiedades que disparen layout; preferir `transform` y `opacity`.
- Mantener la clase `is-in-view` y `IntersectionObserver` para pausar títulos, ticker, hero y placa corporativa fuera de pantalla.
- La placa de Nosotros debe conservar la imagen completa (`height: auto`/`object-fit: contain`), rotación vertical limitada y amplitud reducida en móvil.
- El fondo de portada vigente es la ilustración conceptual limpia `assets/servicios/corte-laser.webp`; no volver a usar el banner corporativo como fondo porque contiene textos y logotipos incrustados.
- Toda interacción nueva debe disponer de foco visible, etiqueta accesible y alternativa sin movimiento.
- Validar que no existan errores JavaScript, enlaces rotos, desbordamiento horizontal ni regresiones del service worker.
