# AGENTS.md — instrucciones permanentes

## Lectura obligatoria

Antes de realizar cualquier modificación, **leer completos y en este orden**:

1. `README.md`
2. `AGENTS.md`
3. `ESTADO_PROYECTO.md`

Después, ejecutar `git status --short --branch`, revisar `git log`, contrastar `origin/main` con el remoto real y revisar el diff. Respetar los cambios manuales del usuario; sus instrucciones más recientes prevalecen sobre el contexto histórico.

## Alcance técnico

- Sitio estático para GitHub Pages: HTML5, CSS3 y JavaScript vanilla.
- No añadir frameworks, backend, base de datos ni proceso de build sin autorización expresa.
- Mantener rutas relativas para funcionar tanto en `/miguelodon-web/` como en `/`.
- Preservar accesibilidad, navegación por teclado, responsive design y `prefers-reduced-motion`.
- Cuando haya cambios visuales, probar en navegador a 320, 360, 375, 390, 393, 412, 430, 768, 1024, 1440 y 1920 px, más móvil horizontal. Medir scrollWidth/clientWidth durante animaciones, navegación y apertura/cierre del menú; no basta inspeccionar CSS.
- Mantener actualizados `README.md`, este archivo y `ESTADO_PROYECTO.md` al finalizar cada sesión relevante.

## Restricciones de contenido

- No inventar años, certificaciones, maquinaria, cifras, clientes, testimonios, días de apertura ni capacidades técnicas.
- Las imágenes de servicios y el banner son **ilustraciones**; las imágenes de galería son recortes de fotografías reales del catálogo facilitado. Mantener esta distinción.
- No afirmar que una imagen ilustrativa representa instalaciones o trabajos reales.
- Contacto confirmado: Avenida 2 de Agosto #5135, Santa Cruz de la Sierra, Bolivia; llamadas y WhatsApp `+591 71616317` y `+591 74133104`; horario `08:30–12:30 y 14:00–18:00`; Facebook indicado únicamente como “Miguelodon Corp - Cortes laser”.

## Publicación y dominio

- Rama principal y de Pages: `main`.
- Provisional: `https://flamax75.github.io/miguelodon-web/`.
- Mecanismo oficial: **Deploy from a branch → main → / (root)**. No crear workflows personalizados ni mecanismos alternativos sin autorización expresa.
- No equiparar push aceptado o HTTP 200 con despliegue actualizado: contrastar el SHA de la ejecución y los archivos públicos, especialmente `sw.js`, con el commit esperado.
- Dominio canónico vigente `https://www.miguelodon.com/` según CNAME.
- Conservar CNAME y DNS hasta aprobación explícita. Mantener indexación en el dominio público.
- Antes de cada publicación, incrementar la constante `CACHE_VERSION` de `sw.js` si cambian recursos cacheados.
- No precachear los vídeos de introducción.

## Convenciones

- El diseño general está aprobado. Limitar cada intervención a su alcance solicitado; comunicar hallazgos ajenos sin modificarlos.

- CSS principal: `css/styles.css`; JavaScript principal: `js/app.js`.
- Assets web únicos en `assets/`; las fuentes originales excluidas por `.gitignore` se conservan solo localmente.
- Usar nombres de archivos en minúsculas y kebab-case.
- Evitar animaciones de propiedades que disparen layout; preferir `transform` y `opacity`.
- Mantener la clase `is-in-view` y `IntersectionObserver` para pausar títulos, ticker, hero y placa corporativa fuera de pantalla.
- En Nosotros, mantener la placa de vídeo antes del encabezado 02 y sus textos. La placa debe conservar el vídeo completo (`height: auto`/`object-fit: contain`), rotación vertical limitada y amplitud reducida en móvil.
- El fondo de portada vigente es la ilustración conceptual limpia `assets/servicios/corte-laser.webp`; no volver a usar el banner corporativo como fondo porque contiene textos y logotipos incrustados.
- Toda interacción nueva debe disponer de foco visible, etiqueta accesible y alternativa sin movimiento.
- Validar que no existan errores JavaScript, enlaces rotos, desbordamiento horizontal ni regresiones del service worker.

## Validación y continuidad

- Conservar introducción adaptativa sin logo superpuesto, títulos metálicos, ticker, servicios, WhatsApp, placa suspendida y principios escalonados; adaptar efectos sin eliminarlos y respetar movimiento reducido.
- Logo de cabecera: `logo-header-transparent.webp`; conservar PNG original y los dos WebP anteriores. No generar variantes de identidad ni recortar proporciones.
- Comprobar fuentes antes/después de cargar, errores JavaScript, recursos, enlaces internos, teclado y actualización/offline de la PWA bajo `/miguelodon-web/` y `/`.
- Distinguir pruebas automatizadas, simulaciones y teléfono físico. No dar por aprobada la versión móvil hasta la comprobación del usuario en su teléfono.
- Antes de publicar: revisar diff, `git diff --check`, recursos y resultados; actualizar documentación, commit y push a `origin/main`. Después contrastar SHA y conclusión de Pages y archivos públicos con el commit esperado mediante descarga; HTTP 200 solo no acredita despliegue.
- Registrar resultados de despliegue en un único commit documental adicional si es necesario, y verificar también su ejecución. No perseguir el hash del propio commit documental.
- README describe arquitectura y mantenimiento; AGENTS contiene normas permanentes; ESTADO_PROYECTO registra hechos operativos, pruebas, bloqueos y próximos pasos. Actualizarlos al comenzar si hay contexto obsoleto y al finalizar cada sesión relevante.
- Nunca declarar implementado, verificado, sincronizado o publicado lo que no se ha comprobado. Registrar cualquier bloqueo y distinguir lo pendiente.
