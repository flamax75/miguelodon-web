# Estado del proyecto — MIGUELODÓN CORP

Última actualización: 28 de diciembre de 2026.

## Estado operativo

- **Implementado y verificado localmente:** v1.2.0, caché `miguelodon-v1.2.0`.
- **Publicado y verificado:** v1.2.0, commit funcional `1ff2633`, ejecución nativa [52384522080](https://github.com/flamax75/miguelodon-web/actions/runs/52384522080), completed/success. Descarga mediante curl: HTML, CSS, JS, SW y logo coinciden byte a byte con el commit. SW público: `miguelodon-v1.2.0`.
- Rama activa: `main`. Remoto: `https://github.com/flamax75/miguelodon-web.git`.
- HEAD y remoto coincidían en `2d81cde` al comenzar; último commit funcional anterior: `344c63f`.
- Git tras el commit funcional y push: limpio y sincronizado con origin/main en `1ff2633`. Este registro se guarda en un commit documental adicional; comprobar su resultado mediante el historial de Pages. No se incluyen scripts, capturas ni dependencias de pruebas temporales.
- GitHub Pages: **Deploy from a branch → main → / (root)**, configurado manualmente por el usuario; sin workflow personalizado.
- URL: <https://flamax75.github.io/miguelodon-web/>.
- `miguelodon.com` sin conectar. Se conservan `noindex, nofollow`, bloqueo de robots y ausencia de CNAME. No se modificaron DNS.

## Cambios manuales recuperados

El usuario cambió Pages de Actions a publicación desde rama y creó el commit vacío `2d81cde`, resolviendo el bloqueo antiguo. Comprobó mediante curl v1.1.0 y realizó pruebas Android, incluida una indicada como incógnito, que detectaron título cortado, desbordamiento y menú superpuesto. Al comenzar esta sesión había cambios en los tres documentos y un PNG nuevo sin seguimiento. Se revisó el diff y se incorporó el contexto reciente sin recuperar configuraciones antiguas.

## Implementado en v1.2.0

- Cabecera fija negra `#0B0D0E`, línea verde y nuevo logo transparente exclusivo de cabecera. Altura móvil de 75,2 a 56,8 px (reducción del 24,5 %). Pie sin cambio de logo.
- PNG original conservado: 2172 × 724, RGBA con alfa real, **1.213.523 bytes**. WebP de 900 × 300, alfa conservado, **76.532 bytes** (reducción del 93,7 %). Se conservan `logo-horizontal.webp` y `logo-redondo.webp`.
- MIGUELODÓN en una sola línea, CORP debajo. Tamaño móvil conservador y ajuste por ancho medido al redimensionar y al terminar de cargar las fuentes; tipografía de escritorio preservada.
- Eliminado el recorte horizontal global en html/body. El barrido de títulos se anima dentro de un pseudoelemento contenido; se conservan los recortes locales existentes de efectos decorativos.
- Menú opaco bajo la cabecera, cinco opciones numeradas, scroll interno en poca altura, bloqueo del fondo e inert, Escape, ciclo de foco y cierre al cambiar al breakpoint de escritorio.
- Tres principios metálicos independientes: elevaciones de 6/12/18 px, profundidad de 4/8/12 px y retrasos de 0/120/240 ms. Hover de conjunto en escritorio, entrada en pantalla con puntero táctil, regreso suave y alternativa estática con movimiento reducido. Textos conservados.
- Solo se sustituyó el texto solicitado de la galería. Su atribución y fotografías reales permanecen.
- Conservados portada conceptual limpia, vídeos, títulos metálicos, ticker, placa completa suspendida, reflejos, WhatsApp y servicios.
- PWA v1.2.0: nuevo logo en precache, eliminación de cachés anteriores y vídeos excluidos.

## Causas medidas

1. `.plate-title::before`: el barrido antiguo terminaba con `translateX(230%)`, ancho 55 % y `animation-fill-mode: both`. Aunque transparente, su caja continuaba contribuyendo al overflow. Reproducción aislada con CSS/JS de HEAD anterior y sin el recorte global: en viewport de 390 px, scrollWidth de 615–616 px tras recorrer secciones; ocultar únicamente esos pseudoelementos lo devolvió a 390 px. La corrección mantiene el movimiento del brillo dentro de la caja.
2. `.hero__title`: `15vw` con Orbitron producía 407,58 px de ancho a 390 px (borde derecho 430,98); el hero recortaba la palabra. Se corrigieron tamaño y medición real sin eliminar relieve ni movimiento.
3. `.site-header.is-scrolled`: `backdrop-filter` establecía el bloque de referencia del menú fixed. Medición anterior: menú de 253,19 px de alto. Eliminado el filtro innecesario sobre fondo opaco, ahora ocupa desde y=56,8 hasta el pie del viewport.

## Verificado en esta intervención

Pruebas automatizadas con Playwright y Google Chrome headless instalado, servidor local HTTP y subruta `/miguelodon-web/`; no constituyen aprobación en teléfono físico.

- Anchos **320, 360, 375, 390, 393, 412, 430, 768, 1024, 1440 y 1920 px**, altura 844 px. Horizontal **844×390 y 667×375**.
- Cinco secciones por tamaño y tres fases de animación: **195 mediciones**, todas con scrollWidth = clientWidth. Menú abierto comprobado adicionalmente en todos los anchos móviles/tablet.
- Título completo con Orbitron cargada; prueba a 320 px con Google Fonts bloqueado y carga posterior correcta en la misma página. Sin errores JavaScript en las pruebas registradas.
- Capturas inspeccionadas de portada a 320, 390, 768, 1440 y 1920; menú táctil vertical/horizontal y placas de escritorio. Los otros tamaños se midieron en navegador.
- Menú: cinco enlaces probados en cada tamaño aplicable, fondo bloqueado/restaurado, scroll interno en horizontal, foco visible, Tab y Escape. Simulación táctil a 393 px: scrollY se mantuvo exactamente en 1856 durante rueda con menú abierto.
- Principios: matrices 3D y retrasos comprobados con hover y simulación de puntero táctil; regreso a transform none al salir. Placa suspendida running en pantalla y paused fuera; pausa/reanudación del ticker comprobada. Movimiento reducido: transformaciones desactivadas e intro omitida.
- Imágenes cargadas sin fallos; HTML con 33 IDs únicos, cero referencias locales o anclas faltantes; diez enlaces WhatsApp presentes. Galería ampliable abierta/cerrada correctamente.
- Vídeos: sesión nueva a 390 y 1440 px, solo vídeo móvil o escritorio respectivamente, readyState=4, cierre con Saltar. Sin logo superpuesto.
- PWA: scope de subruta, cachés v1.2.0 static/runtime, ningún vídeo cacheado. Prueba separada bajo `/`: instalación real del worker v1.1.0, actualización a v1.2.0 y eliminación comprobada de v1.1.0 tras activación. Recarga offline correcta con logo disponible.
- `node --check` de app y SW; manifest parseado y rutas comprobadas; `git diff --check` correcto antes de publicar.
- Herramientas, scripts y capturas QA están en `/tmp`, fuera del repositorio. No se añadieron dependencias al sitio ni build.

## Investigación de AGENTS.md en /status

Se verificó la raíz real `/home/flamax75/Escritorio/miguelodon-web`, el nombre exacto y contenido no vacío de AGENTS.md, sin AGENTS.override.md local ni global. No se detectaron ajustes project_doc en la configuración consultada y no se cambió configuración global.

La [documentación oficial de Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) indica que la cadena de instrucciones se descubre al iniciar la sesión y recomienda reiniciar desde el directorio correcto si aparece obsoleta. El indicador `Agents.md: none` no se pudo reproducir desde esta interfaz; una sesión iniciada antes de crear el archivo es una explicación compatible, no una causa demostrada. Aquí las instrucciones se recibieron y los tres archivos se leyeron íntegramente. Pendiente comprobar `/status` en una nueva sesión local si persiste el indicador.

## Pendiente y límites

- Verificación del despliegue funcional v1.2.0 completada. Al cerrar la sesión se verificará la ejecución del commit documental posterior y se informará en la entrega; no se creará otro commit para registrar su propio SHA.
- **Aprobación móvil pendiente del usuario en su Android físico**, incluyendo navegación, giro, menú, desplazamiento y nueva caché. No dar por aprobada por estas simulaciones.
- Instalación física Android e iPhone/Safari pendientes. No se ha realizado una auditoría completa en otros motores ni Lighthouse en esta intervención.
- Google Fonts depende de conexión; el respaldo local sigue siendo legible. Galería con originales de 201×201: ampliación deliberadamente contenida.
- Tras aprobación visual/contenido: confirmar enlace de Facebook y días si se desean publicar; conectar dominio solo con autorización expresa siguiendo README y validar HTTPS/SEO/PWA en destino.

## Responsabilidad de los documentos

README describe funcionamiento y mantenimiento; AGENTS fija normas permanentes; este archivo registra estado, evidencias y próximos pasos. Los resultados históricos se sustituyen por resultados actuales, sin presentar intenciones como hechos.

## Registro de publicación de esta intervención

- `1ff2633` — `feat: refinar cabecera y responsive con placas 3D v1.2.0`; commit y push a origin/main realizados.
- Pages `52384522080`: success para el SHA funcional. Comprobados archivos públicos y caché v1.2.0; mecanismo de publicación conservado. Prueba adicional en Chrome sobre la URL pública a 390 px: scrollWidth/clientWidth 390/390, título completo, menú hacia Contacto correcto, cero errores JS y ambas cachés v1.2.0.
- README, AGENTS y este estado actualizados al inicio y al cierre con sus responsabilidades separadas. Un único commit documental posterior registra el despliegue funcional; su hash se consulta en Git sin autorreferencias.
