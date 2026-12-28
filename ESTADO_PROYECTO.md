# Estado del proyecto — MIGUELODÓN CORP

Última actualización: 28 de diciembre de 2026.

## Resumen

Primera versión corporativa completa implementada en estático. Incluye introducción cinematográfica adaptativa, navegación accesible, portada, nosotros, seis servicios con WhatsApp, galería con lightbox, contacto, animaciones, responsive design, SEO provisional y PWA.

## Decisiones vigentes

- Publicación provisional en GitHub Pages desde `main`.
- El código está en `main`, pero Pages todavía no está habilitado en Settings; la URL provisional devuelve 404 hasta completar esa acción autenticada.
- El dominio `miguelodon.com` **no está conectado**.
- La versión provisional usa `noindex, nofollow`; `robots.txt` bloquea rastreo.
- No existe `CNAME`.
- Rutas relativas compatibles con subruta y dominio raíz.
- Vídeos fuera del precache inicial; el navegador solo recibe el vídeo acorde al dispositivo.
- La intro se reproduce una vez por pestaña/sesión mediante `sessionStorage` y se omite con movimiento reducido.
- Fotografías de galería señaladas como “catálogo facilitado”; imágenes de servicio señaladas como ilustraciones.

## Implementado

- Identidad industrial futurista con paleta oficial, paneles metálicos, títulos con profundidad, líneas y barridos láser.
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
- PWA: scope correcto en `/miguelodon-web/`, service worker controlador, caché `miguelodon-v1.0.1-static` activa y HTML/CSS disponibles offline.
- Repetición posterior a la corrección del service worker sin errores JavaScript propios.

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

## Bloqueo actual de publicación provisional

El workflow remoto `Publicar en GitHub Pages` se ejecutó para el commit `405f164`, pero GitHub detuvo el paso `Configurar GitHub Pages` con `Get Pages site failed`: el repositorio todavía no tiene Pages habilitado con fuente GitHub Actions.

Intervención requerida del propietario:

1. Abrir `https://github.com/flamax75/miguelodon-web/settings/pages` con una sesión autorizada.
2. En **Build and deployment → Source**, seleccionar **GitHub Actions**.
3. Reejecutar el workflow fallido o realizar un nuevo push a `main`.
4. Verificar `https://flamax75.github.io/miguelodon-web/`.

No se requiere cambiar código, crear `CNAME` ni modificar DNS para resolver este bloqueo.

## Riesgos conocidos

- Google Fonts requiere conexión; las fuentes de sistema evitan bloqueo y conservan legibilidad offline.
- Los recortes de galería tienen resolución original de 201×201, por lo que la ampliación es deliberadamente contenida.
- La disponibilidad exacta de instalación PWA depende del navegador y sistema operativo.

## Registro de publicación

- Commit inicial del repositorio: `e58ae0d`.
- Publicación automatizada: workflow oficial de GitHub Pages activado para cada `push` a `main`.
- Commit de esta primera versión: se identifica mediante `git log -1`.
- Primer commit funcional publicado: `405f164`.
- Primer workflow: fallido exclusivamente porque Pages no está habilitado en Settings.
- URL provisional: comprobada; actualmente responde 404 hasta habilitar Pages.
