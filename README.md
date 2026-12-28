# MIGUELODÓN CORP — web corporativa

Sitio corporativo estático de **MIGUELODÓN CORP**, desarrollado por **Flamax Media**. Presenta servicios de corte láser, plegado de chapa, diseño a medida, soldadura láser, marcado y grabado láser y artículos publicitarios en Santa Cruz de la Sierra, Bolivia.

## Estado y publicación

- Rama de publicación: `main`.
- Despliegue automático: GitHub Pages publica la raíz de `main` mediante su flujo nativo `pages build and deployment`; no se mantiene un workflow personalizado redundante.
- Publicación provisional activa: <https://flamax75.github.io/miguelodon-web/>.
- Dominio definitivo reservado: `https://miguelodon.com` (todavía no conectado).
- La versión provisional incluye `noindex, nofollow`; no existe archivo `CNAME` y no se debe crear hasta aprobar la migración.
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

Cada `push` a `main` activa la publicación configurada de GitHub Pages. No añadir otro workflow de despliegue salvo que se cambie deliberadamente el mecanismo en `Settings → Pages`.

## Contenido y recursos

- Las fotografías cuadradas de `assets/galeria/` proceden del catálogo real facilitado.
- Las imágenes de `assets/servicios/` y el banner industrial son ilustraciones y se identifican como tales en la interfaz. La portada usa `assets/servicios/corte-laser.webp` como fondo conceptual limpio, sin textos o logotipos incrustados.
- No se afirman años, certificaciones, maquinaria, métricas ni capacidades no proporcionadas.
- Orbitron y Montserrat se solicitan desde Google Fonts; existen fuentes de sistema de respaldo.

## Sistema visual vigente

- La introducción reproduce un único vídeo adaptado al dispositivo, sin logotipos superpuestos, y conserva el salto y la transición cinematográfica.
- Los títulos principales usan relieve metálico multicapa, reflejos y oscilaciones con ritmos diferenciados.
- El banner corporativo de Nosotros se presenta completo como placa suspendida 3D, con oscilación limitada, barrido luminoso y respuesta sutil al cursor.
- Las animaciones ambientales se pausan fuera del viewport y se desactivan con `prefers-reduced-motion`; en móvil se reduce la amplitud 3D.
- La versión de caché vigente es `miguelodon-v1.1.0`; los vídeos continúan fuera del precache inicial.

## Migración posterior a miguelodon.com

Solo después de la aprobación final:

1. Retirar `noindex, nofollow` del `<meta name="robots">`.
2. Cambiar `canonical`, Open Graph, JSON-LD y `sitemap.xml` a `https://miguelodon.com/`.
3. Cambiar `robots.txt` para permitir rastreo y declarar el sitemap definitivo.
4. Crear `CNAME` con `miguelodon.com`, configurar el dominio en GitHub Pages y posteriormente los DNS indicados por GitHub.
5. Activar HTTPS, verificar redirección desde `www` si se configura y solicitar indexación en Search Console.
6. Incrementar `CACHE_VERSION` en `sw.js` y validar instalación/actualización de la PWA bajo la raíz del dominio.

## Contacto publicado

MIGUELODÓN CORP · Avenida 2 de Agosto #5135 · Santa Cruz de la Sierra, Bolivia · WhatsApp +591 71616317 · horario informado: 08:30–12:30 y 14:00–18:00. No se publican días de apertura ni URL de Facebook no confirmados.
