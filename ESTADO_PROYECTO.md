# Estado del proyecto — MIGUELODÓN CORP

Última actualización: 28 de diciembre de 2026.

## Resumen

Segunda fase de refinamiento visual completada sobre la primera versión corporativa. Se conserva la estructura y la identidad industrial, con introducción limpia, portada sin rotulación incrustada, placa corporativa 3D, títulos metálicos reforzados y control de animaciones fuera del viewport.

## Decisiones vigentes

- Publicación provisional en GitHub Pages desde `main`.
- La publicación provisional está activa y responde en `https://flamax75.github.io/miguelodon-web/`.
- GitHub Pages usa su flujo nativo `pages build and deployment` desde `main`; se retiró el workflow personalizado redundante que había fallado antes de activarse Pages.
- El dominio `miguelodon.com` **no está conectado**.
- La versión provisional usa `noindex, nofollow`; `robots.txt` bloquea rastreo.
- No existe `CNAME`.
- Rutas relativas compatibles con subruta y dominio raíz.
- Vídeos fuera del precache inicial; el navegador solo recibe el vídeo acorde al dispositivo.
- La intro se reproduce una vez por pestaña/sesión mediante `sessionStorage` y se omite con movimiento reducido.
- La intro no contiene logotipo superpuesto; mantiene botón de salto, transición y selección de un único vídeo según dispositivo.
- Fotografías de galería señaladas como “catálogo facilitado”; imágenes de servicio señaladas como ilustraciones.
- La portada usa `assets/servicios/corte-laser.webp` como ilustración conceptual limpia; el banner con información permanece exclusivamente en Nosotros.

## Implementado

- Identidad industrial futurista con paleta oficial, paneles metálicos, títulos con profundidad, líneas y barridos láser.
- Portada refinada con fondo industrial libre de textos/logotipos incrustados y título principal con relieve metálico multicapa.
- Placa corporativa de Nosotros sin recorte ni deformación: perspectiva, oscilación de `-5deg` a `+5deg`, inclinación horizontal, elevación, sombra dinámica, borde verde, barrido y reacción al cursor. En móvil la oscilación se reduce a `-2.2deg`/`+2.2deg`.
- Títulos de Inicio, Nosotros, Servicios, Galería y Contacto con flotación de 4,8–5,7 s, reflejo metálico y ritmos diferenciados.
- `IntersectionObserver` pausa hero, ticker, títulos y placa cuando quedan fuera de pantalla.
- Marquee continuo duplicado sin salto y con control pausar/reanudar.
- Revelado escalonado, parallax ligero, barra de progreso y navegación activa.
- Menú móvil, foco visible, enlace de salto, escape para cerrar menús/lightbox e inert visual de la intro.
- Galería responsive ampliable mediante `<dialog>`.
- Botones de consulta por servicio y WhatsApp flotante.
- Manifest, iconos 192/512/maskable, favicon, Apple Touch Icon, service worker versionado, estado offline y flujo de instalación.
- SEO semántico, Open Graph, JSON-LD, alt text, lazy loading y archivos de migración preparados.

## Validación realizada

- HTML parseado: 32 identificadores únicos, ninguna referencia local faltante.
- JavaScript de aplicación y service worker validados con `node --check`.
- Manifest validado como JSON e iconos comprobados.
- Respuesta HTTP 200 y tipos MIME correctos para HTML, CSS, JS, manifest, service worker y vídeo bajo `/miguelodon-web/`.
- Inspección visual real con Firefox headless a 360, 390, 768, 1024, 1440 y 1920 px.
- Medición WebDriver: sin desbordamiento horizontal a 500, 768, 1024 y 1920 px; 360/390 revisados visualmente.
- Menú móvil, pausa de franja, apertura/cierre de galería y diez enlaces de WhatsApp comprobados.
- Intro: solo se solicita `intro-mobile.mp4` en retrato/móvil y solo `intro-desktop.mp4` en escritorio.
- PWA: scope correcto en `/miguelodon-web/`, service worker controlador y cachés `miguelodon-v1.1.0-static` y `miguelodon-v1.1.0-runtime` activas; los vídeos siguen excluidos.
- Intro verificada en sesión nueva: un solo vídeo, `intro-desktop.mp4` en escritorio, `intro-mobile.mp4` en vertical, sin overlay de logotipo y cierre correcto mediante el botón de salto.
- Animaciones verificadas: hero activo/placa pausada al inicio; hero pausado/placa activa al desplazarse a Nosotros; reacción al cursor mediante variables CSS y ciclo de placa de 7,2 s.
- `prefers-reduced-motion` verificado en navegador: intro omitida y animaciones de placa, títulos y ticker desactivadas.
- Desbordamiento horizontal bloqueado y medido a 500, 768, 1024 y 1920 px; 360 y 390 px revisados mediante capturas reales.
- Revisión visual en Firefox headless de portada a 360, 390 y 1440 px, y placa completa a 1440 px.
- URL provisional comprobada con respuesta HTTP 200 antes de publicar este refinamiento.

## Validación pendiente o recurrente

- Probar instalación física en Android/Chrome e instrucciones en iPhone/Safari.
- Después de cada push: comprobar la URL pública y el estado del workflow de Pages.
- Repetir las pruebas relevantes tras cualquier cambio visual o del service worker.

## Pendiente para miguelodon.com

1. Aprobación visual y de contenido del propietario.
2. Confirmar URL oficial de Facebook y días de apertura, si se desean publicar.
3. Ejecutar el procedimiento de migración documentado en `README.md`.
4. Configurar GitHub Pages con dominio personalizado y luego DNS (acción humana/expresamente autorizada en una sesión futura).
5. Retirar el bloqueo de indexación, actualizar URLs SEO a dominio definitivo y enviar sitemap.
6. Validar HTTPS, Search Console, Lighthouse y PWA ya bajo el dominio final.

## Estado de publicación provisional

Sin bloqueo conocido. La URL pública responde correctamente. Tras cada `push`, verificar que el flujo nativo `pages build and deployment` finaliza con éxito y que la versión pública sirve `miguelodon-v1.1.0`.

## Riesgos conocidos

- Google Fonts requiere conexión; las fuentes de sistema evitan bloqueo y conservan legibilidad offline.
- Los recortes de galería tienen resolución original de 201×201, por lo que la ampliación es deliberadamente contenida.
- La disponibilidad exacta de instalación PWA depende del navegador y sistema operativo.

## Registro de publicación

- Commit inicial del repositorio: `e58ae0d`.
- Publicación automatizada: workflow oficial de GitHub Pages activado para cada `push` a `main`.
- Commit de esta primera versión: se identifica mediante `git log -1`.
- Primer commit funcional publicado: `405f164`.
- Los dos primeros intentos del workflow personalizado fallaron antes de habilitar Pages; se conservan solo como historial remoto.
- Primera publicación correcta: flujo nativo `pages build and deployment` para `c5e4625`, ejecución `52349973340`.
- El workflow personalizado redundante se retiró en la segunda fase para evitar dobles ejecuciones.
- URL provisional: activa y comprobada con HTTP 200.
