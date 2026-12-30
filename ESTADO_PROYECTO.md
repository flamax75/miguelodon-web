# Estado del proyecto — MIGUELODÓN CORP

Última actualización: 30 de diciembre de 2026.

## Botón de introducción y caché v1.2.13

- «Saltar introducción» usa tonos grises en texto, borde y foco, con fondo transparente y sombra de texto. Se mantienen posición, tamaño y comportamiento.
- Chrome comprobó el botón en 12 tamaños simulados, incluidos móvil horizontal y escritorio. Activación por clic y Enter, cierre de la intro y cachés verificadas. Revisión en teléfono físico pendiente.
- Caché renovada a `miguelodon-v1.2.13`. Verificación de Pages pendiente.

## Nuestros trabajos y caché v1.2.12

- El vídeo ocupa todo el ancho de la sección, igual que la placa de Nosotros. Se conservan las cuatro franjas, el formato 16:9, los 14 segundos y los 24 fotogramas por segundo. Las fotografías de la moto y el emblema se ampliaron proporcionalmente con fondos desenfocados para reducir los espacios negros.
- Chrome confirmó el mismo ancho exterior en ambas secciones, formato 16:9 y ausencia de desbordamiento en 12 tamaños simulados, incluido móvil horizontal. Bucle y movimiento reducido comprobados. Pendiente revisión en teléfono físico.
- Caché local v1.2.12. Sincronización pendiente desde VS Code.

## Nuestros trabajos y caché v1.2.11

- El MP4 sin sufijo de Descargas coincide con el vídeo vertical anterior de 450 × 800. Se integró la copia horizontal `miguelodon-trabajos (1).mp4`, idéntica a la copia (2), en la ruta habitual de publicación. Formato 1280 × 720, sin pista de audio. El vídeo de Nosotros conserva su hash.
- Chrome automatizado confirmó reproducción automática, silencio, bucle, pausa inicial con movimiento reducido y proporción 16:9 sin desbordamiento en 12 tamaños, incluido móvil horizontal. Pendiente revisión en teléfono físico.
- Caché local renovada desde v1.2.10. Sincronización pendiente desde VS Code.

## Imágenes de servicios y caché v1.2.9

- El commit `435dcf2` de `origin/main` reemplazó los seis WebP de 1672 × 941 por versiones de 1600 × 1200 en `assets/servicios/`. Los archivos locales y públicos coinciden byte por byte con `Descargas/miguelodon-servicios.zip`. El SW público coincide con la versión `v1.2.8` de ese commit.
- Caché local renovada a `v1.2.9`. Sincronización desde VS Code a cargo del usuario.

## Ajuste v1.2.7

- Inicio con main y origin/main en e556067. El dominio sin www redirige a https://www.miguelodon.com/ conforme a CNAME.
- SEO local e indexación habilitada. Santa Cruz de la Sierra, Bolivia. Enlaces de llamada y WhatsApp para ambos números. Caché `miguelodon-v1.2.7`.
- Chrome comprobó las seis imágenes, los cuatro enlaces, las cachés y el ancho en 12 tamaños simulados. JSON-LD y sitemap validados. Revisión en teléfono físico pendiente.
- Verificación de Pages pendiente.

## Historial

## Ajuste v1.2.6

- Inicio en main y origin/main con el vídeo de presentación de dc4c3a1. En Nosotros, la placa precede al encabezado 02 y al texto. Caché `miguelodon-v1.2.6`.
- Chrome automatizado confirmó el orden, las dimensiones y la ausencia de desbordamiento horizontal en los 11 anchos de AGENTS y a 667 × 375. Recarga offline comprobada en la raíz. Pendiente revisión en teléfono físico.
- Publicación pendiente de verificar en Pages.

## Estado operativo v1.2.1

## Ajuste v1.2.2

## Ajuste v1.2.3

- Eliminado únicamente el texto de la placa corporativa; imagen, marco y animación permanecen intactos.
- Caché preparada como `miguelodon-v1.2.3`; publicación pendiente de esta modificación.

- Footer actualizado con el texto legal solicitado y enlace externo a Flamax Media con apertura en nueva pestaña y `rel="noopener noreferrer"`.
- Caché preparada como `miguelodon-v1.2.2`; publicación pendiente de esta modificación.

- **Implementado, verificado y publicado:** v1.2.1, caché `miguelodon-v1.2.1`. Último commit funcional `baaa19e`, sincronizado con origin/main. Pages [52388473972](https://github.com/flamax75/miguelodon-web/actions/runs/52388473972): completed/success para ese SHA.
- **Publicado y verificado anteriormente:** v1.2.0, funcional `1ff2633` y documental `7153e95`; ejecuciones `52384522080` y `52384812066`, success.
- Inicio de esta intervención: Git limpio, HEAD y remoto comprobados en `7153e95`. Rama `main`, remoto `https://github.com/flamax75/miguelodon-web.git`.
- GitHub Pages: **Deploy from a branch → main → / (root)**. URL: <https://flamax75.github.io/miguelodon-web/>. Sin workflows personalizados.
- Diseño general aprobado por el usuario tras revisión visual. Solo se modifican instalación, lógica de intro, tamaño visual del botón de salto y caché. No se modifican vídeos, logotipos, secciones ni el diseño aprobado.
- `miguelodon.com` sin conectar; noindex, robots y ausencia de CNAME conservados.

## Implementado en v1.2.1

- Banner no modal negro/verde, con título y texto solicitados, opciones Android/escritorio e iPhone/iPad, cierre y «Ahora no». Altura limitada al 50 % del viewport y scroll interno en poco espacio; no bloquea la navegación ni cubre WhatsApp.
- Instalación nativa únicamente si existe `beforeinstallprompt`; instrucciones alternativas Android (incluidos Firefox/Samsung) y Safari para iPhone/iPad. Sin botones inoperantes si no existe el evento. Escritorio recibe oferta cuando el navegador emite la señal nativa.
- Oculto durante la intro, en standalone y tras `appinstalled`. Cierre voluntario recordado por sesión con `miguelodon-install-dismissed`; reapertura voluntaria desde el enlace del pie. No se pretende detectar una instalación externa que el navegador no comunique.
- Intro una vez por carga completa: entrada, recarga y arranque nuevo de PWA. No se repite al navegar entre secciones, usar menú ni recuperar la página abierta. Retiradas lectura/escritura de `miguelodon-intro-seen`; cualquier clave antigua resulta inocua. Sin localStorage para esta lógica.
- Vídeo móvil/escritorio, autoplay silenciado, inline, duración y transición conservados. Saltar detiene la reproducción inmediatamente; al finalizar la transición aparece el banner si corresponde. Movimiento reducido omite la intro.
- Seguridad: error de recurso o rechazo de play cierra la intro; watchdog de 8 segundos sin progreso visible evita bloqueos, se renueva con timeupdate y se suspende mientras la página está oculta. Ya no existe corte fijo de 15 segundos.
- Botón existente con tipografía y padding reducidos aproximadamente 20 %; pseudoelemento amplía el área táctil a 48 px sin agrandar su apariencia ni cambiar ubicación.
- SW v1.2.1; vídeos fuera del precache y eliminación de cachés antiguas limitada al prefijo de este proyecto.

## Verificado en v1.2.1

Pruebas específicas con Playwright/Chrome headless, sin repetir la matriz completa de v1.2.0 ni añadir dependencias de producción:

- Intro en primera carga aun con la antigua clave de sesión presente; nueva reproducción al recargar; ausencia de repetición por hashes, menú y eventos de retorno a la página.
- Reproducción real hasta ended y cierre mediante Saltar; banner solo después de cerrar la intro. Evento ended nativo de escritorio registrado tras los 8,1 segundos completos del archivo. Recursos móvil/escritorio seleccionados según viewport.
- `beforeinstallprompt`, prompt y `appinstalled` simulados: botón funcional, ocultación tras instalación; cierre y «Ahora no» persistentes durante la sesión, incluido evento de instalación recibido después del cierre.
- Simulaciones Android/iPhone y standalone (señal navigator.standalone), instrucciones alternativas sin botón nativo, movimiento reducido. Esto no equivale a instalación física.
- Vídeo abortado, autoplay rechazado y play sin progreso: portada liberada, main sin inert y aviso disponible.
- Responsive representativo: 320×700, 390×844, 768×1024, 1440×900 y 667×375. Tras aplicar el resize: scrollWidth = clientWidth y banner limitado a media pantalla. Inspección de capturas móvil/escritorio; la primera lectura instantánea durante resize se repitió tras renderizar, sin cambios ajenos al alcance.
- Actualización real en servidor temporal bajo `/`: worker v1.2.0 → v1.2.1, caché anterior eliminada. Recarga offline con logo disponible y salida segura de la intro sin vídeo. Ningún vídeo en las cachés. Sin errores JS en esta prueba.
- Botón de salto: ancho/alto visual equivalentes al 81,1 % del anterior en móvil y escritorio; área táctil computada de 48 px y clic fuera de la caja visual comprobado. Fallo de prompt nativo vuelve a instrucciones; cierre operativo con sessionStorage bloqueado. Sin errores JS en estas comprobaciones.
- Pruebas restantes bajo `/miguelodon-web/`, verificaciones sintácticas de app/SW y diff. Scripts y capturas exclusivamente en `/tmp`.

## Publicación v1.2.1

- `baaa19e` — `feat: ajustar instalacion PWA e intro por carga v1.2.1`; commit/push realizados después de las pruebas.
- Ejecución nativa `52388473972`: success. HTML, CSS, JS, SW y logo público comparados byte a byte mediante curl con el commit; SW público confirmado en `miguelodon-v1.2.1`.
- Git limpio y sincronizado tras el commit funcional. Este registro se incorpora en un único commit documental posterior; verificar también su ejecución de Pages al cerrar.
- README actualizado con funcionamiento técnico; AGENTS revisado y reforzada la regla permanente de respetar el diseño aprobado; ESTADO_PROYECTO distingue resultados actuales e historial. Sin archivos temporales ni modificaciones de recursos ajenos al alcance.

## Pendiente v1.2.1

- Despliegue funcional completado. El commit documental de cierre se verificará tras sincronizarlo; su resultado se comunicará en la entrega sin crear una cadena de commits autorreferentes.
- Instalación nativa y experiencia de arranque/retorno en Android físico e iPhone/iPad Safari. Eventos nativos de instalación probados mediante simulación; no se afirma instalación real.
- Revisión humana del nuevo banner y botón. Diseño general anterior ya aprobado.

## Historial: cambios manuales recuperados en v1.2.0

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

## Verificación histórica v1.2.0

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

- Despliegues funcional y documental de v1.2.0 verificados; los nuevos resultados se registran en el apartado v1.2.1.
- El usuario ha aprobado el diseño general tras revisión visual. Las nuevas funciones v1.2.1 requieren comprobación física adicional; no atribuir esta aprobación a pruebas de instalación todavía no realizadas.
- Instalación física Android e iPhone/Safari pendientes. No se ha realizado una auditoría completa en otros motores ni Lighthouse en esta intervención.
- Google Fonts depende de conexión; el respaldo local sigue siendo legible. Galería con originales de 201×201: ampliación deliberadamente contenida.
- Tras aprobación visual/contenido: confirmar enlace de Facebook y días si se desean publicar; conectar dominio solo con autorización expresa siguiendo README y validar HTTPS/SEO/PWA en destino.

## Responsabilidad de los documentos

README describe funcionamiento y mantenimiento; AGENTS fija normas permanentes; este archivo registra estado, evidencias y próximos pasos. Los resultados históricos se sustituyen por resultados actuales, sin presentar intenciones como hechos.

## Registro histórico de publicación v1.2.0

- `1ff2633` — `feat: refinar cabecera y responsive con placas 3D v1.2.0`; commit y push a origin/main realizados.
- Pages `52384522080`: success para el SHA funcional. Comprobados archivos públicos y caché v1.2.0; mecanismo de publicación conservado. Prueba adicional en Chrome sobre la URL pública a 390 px: scrollWidth/clientWidth 390/390, título completo, menú hacia Contacto correcto, cero errores JS y ambas cachés v1.2.0.
- README, AGENTS y este estado actualizados al inicio y al cierre con sus responsabilidades separadas. Un único commit documental posterior registra el despliegue funcional; su hash se consulta en Git sin autorreferencias.
