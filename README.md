# MIGUELODÓN CORP — web corporativa

Sitio corporativo estático de **MIGUELODÓN CORP**, desarrollado por **Flamax Media**. Presenta servicios de corte láser, plegado de chapa, diseño a medida, soldadura láser, marcado y grabado láser y artículos publicitarios en Santa Cruz de la Sierra, Bolivia.

## Estado y publicación

- Repositorio: <https://github.com/flamax75/miguelodon-web>.
- Rama de publicación: `main`.
- Publicación automática: **Deploy from a branch → main → / (root)**, configurada manualmente por el usuario. Sin workflow personalizado.
- Dominio público y canónico <https://www.miguelodon.com/> según CNAME. El dominio sin www redirige al principal.
- Indexación habilitada con robots.txt y sitemap.xml.
- Consulta [ESTADO_PROYECTO.md](ESTADO_PROYECTO.md) para el estado operativo y los pasos pendientes.

## Tecnología

HTML5 semántico, CSS3 y JavaScript vanilla, sin compilación, framework, backend ni base de datos. Incluye PWA instalable, service worker, responsive design, SEO preparado, galería ampliable, introducción de vídeo adaptativa y animaciones respetuosas con `prefers-reduced-motion`.

## Estructura

```text
.
├── index.html
├── css/styles.css
├── js/app.js
├── assets/
│   ├── branding/
│   ├── galeria/
│   ├── icons/
│   ├── logos/
│   ├── servicios/
│   └── videos/
├── manifest.webmanifest
├── sw.js
├── robots.txt
├── sitemap.xml
├── 404.html
├── AGENTS.md
└── ESTADO_PROYECTO.md
```

Los originales (`miguelodon_assets_web/`, ZIP y vídeos con nombre original) se conservan en el entorno local y están excluidos por `.gitignore` para evitar duplicados publicados.

## Desarrollo local

No requiere instalación. Servir la raíz mediante HTTP, por ejemplo:

```bash
python3 -m http.server 8080
```

Abrir `http://localhost:8080/`. El service worker no se registra en `file://`.

Cada push a `main` activa el mecanismo nativo de Pages. No crear mecanismos alternativos sin autorización. Consultar las normas de [AGENTS.md](AGENTS.md) antes de modificar el proyecto.

## Contenido y recursos

- Las fotografías cuadradas de `assets/galeria/` proceden del catálogo real facilitado.
- Las imágenes de `assets/servicios/` y el banner industrial son ilustraciones y se identifican como tales en la interfaz. La portada usa `assets/servicios/corte-laser.webp` como fondo conceptual limpio, sin textos o logotipos incrustados.
- No se afirman años, certificaciones, maquinaria, métricas ni capacidades no proporcionadas.
- Orbitron y Montserrat se solicitan desde Google Fonts; existen fuentes de sistema de respaldo.

## Sistema visual vigente

- La introducción reproduce un único vídeo adaptado al dispositivo por cada carga completa (también al recargar o iniciar la PWA de nuevo), sin logotipos superpuestos. No se repite por navegación interna ni por recuperar la app en segundo plano. Respeta movimiento reducido; los fallos de reproducción y la ausencia de progreso liberan la portada.
- Los títulos principales usan relieve metálico multicapa, reflejos y oscilaciones con ritmos diferenciados.
- En Nosotros, el vídeo de presentación aparece primero en la placa suspendida 3D, seguido de «02 // NÚCLEO INDUSTRIAL», «Metal, tecnología y visión» y sus textos. La placa conserva la oscilación limitada, el barrido luminoso y la respuesta sutil al cursor. El vídeo se reproduce en bucle sin sonido y usa la ilustración corporativa como póster.
- Las animaciones ambientales se pausan fuera del viewport y se desactivan con `prefers-reduced-motion`; en móvil se reduce la amplitud 3D.
- «Nuestros trabajos» usa `assets/videos/miguelodon-trabajos.mp4` en horizontal 16:9 (1280 × 720) y ocupa el mismo ancho que la placa de Nosotros. Las cuatro franjas simultáneas incluyen dos fotos reencuadradas con fondos desenfocados dentro del MP4. Se reproduce automáticamente en silencio y en bucle, con controles y pausa inicial si se prefiere movimiento reducido.
- El botón «Saltar introducción» tiene fondo transparente, borde gris de 1 px y texto gris con sombra para facilitar la lectura sobre el vídeo. El foco de teclado conserva su contorno visible en gris.
- La versión de caché del repositorio es `miguelodon-v1.2.13`; los vídeos continúan fuera del precache inicial.

## Instalación PWA

El aviso no modal aparece tras terminar o saltar la intro, o directamente con movimiento reducido. Android/iOS reciben instrucciones; los navegadores que emiten `beforeinstallprompt` ofrecen un botón nativo, también en escritorio. Sin ese evento no se muestra un botón de instalación inoperante. En iPhone/iPad se indica el procedimiento de Safari.

El cierre y «Ahora no» se recuerdan durante la sesión con `miguelodon-install-dismissed`; el enlace del pie permite abrir el aviso voluntariamente. El modo standalone y el evento `appinstalled` ocultan la oferta. No se presume conocer instalaciones fuera de estas señales. La intro ya no consulta ni escribe `miguelodon-intro-seen`.

## Mantenimiento

- Leer README, AGENTS y ESTADO_PROYECTO; revisar Git antes de editar.
- Cabecera negra con WebP transparente de 900 × 300 px (76.532 bytes). PNG original de 2172 × 724 conservado; los logotipos anteriores siguen disponibles y el pie mantiene el horizontal.
- El título se ajusta al ancho medido al redimensionar y al cargar fuentes. Los barridos permanecen dentro del título sin recorte horizontal global.
- Principios de Nosotros: placas con perspectiva y retrasos de 120 ms; hover en escritorio, entrada en pantalla con puntero táctil y alternativa sin movimiento.
- Probar la matriz responsive de AGENTS, revisar consola, navegación y PWA. No se requieren dependencias de producción ni build.
- Si cambian recursos cacheados, incrementar `CACHE_VERSION` y actualizar PRECACHE en `sw.js`; los vídeos nunca se precachean. Confirmar eliminación de cachés anteriores.
- Las seis ilustraciones de servicios se publican como WebP de 1600 × 1200 px en `assets/servicios/`. Al reemplazarlas, comprobar las dimensiones declaradas en `index.html`.
- Publicar mediante commit y push a `main`; verificar el SHA de Pages y comparar archivos públicos. Registrar el resultado en ESTADO_PROYECTO sin confundir código local con publicación.

## SEO local

Mantener la URL pública en canonical, Open Graph, JSON-LD y sitemap.xml. Al cambiar los contactos, actualizar el panel y los datos estructurados de LocalBusiness.

## Contacto publicado

MIGUELODÓN CORP · Avenida 2 de Agosto #5135 · Santa Cruz de la Sierra, Bolivia · Llamadas y WhatsApp +591 71616317 y +591 74133104 · horario informado: 08:30–12:30 y 14:00–18:00. No se publican días de apertura ni URL de Facebook no confirmados.
