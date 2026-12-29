(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const previewMode = new URLSearchParams(location.search).has("skip-intro");
  const select = (selector, context = doc) => context.querySelector(selector);
  const selectAll = (selector, context = doc) => [...context.querySelectorAll(selector)];

  const worksVideo = select(".works video");
  const bannerVideo = select(".about__plate video");
  if (reduceMotion.matches) {
    bannerVideo.autoplay = false;
    bannerVideo.pause();
  }

  if (reduceMotion.matches) {
    worksVideo.autoplay = false;
    worksVideo.pause();
  }

  // Introducción: una vez por carga completa, un solo vídeo según el dispositivo.
  const intro = select("#intro");
  const introVideo = select("#intro-video");
  const introSkip = select("#intro-skip");
  let introTimer;

  const setPageInert = (value) => {
    [select("#site-header"), select("main"), select("footer"), select(".whatsapp-float")]
      .filter(Boolean).forEach((element) => { element.inert = value; });
  };

  const closeIntro = () => {
    if (!intro || intro.hidden || intro.classList.contains("is-closing")) return;
    clearTimeout(introTimer);
    introVideo.pause();
    intro.classList.add("is-closing");
    document.body.classList.remove("intro-active");
    setPageInert(false);
    setTimeout(() => {
      introVideo.pause();
      introVideo.removeAttribute("src");
      introVideo.load();
      intro.hidden = true;
      intro.classList.remove("is-closing");
      select("#inicio")?.focus({ preventScroll: true });
      updateInstallBanner();
    }, reduceMotion.matches ? 0 : 850);
  };

  const startIntro = () => {
    if (!intro || reduceMotion.matches || previewMode) return;
    intro.hidden = false;
    document.body.classList.add("intro-active");
    setPageInert(true);
    introSkip.focus({ preventScroll: true });

    const mobile = matchMedia("(max-width: 767px), (orientation: portrait)").matches;
    introVideo.src = mobile ? "assets/videos/intro-mobile.mp4" : "assets/videos/intro-desktop.mp4";
    introVideo.addEventListener("canplay", () => introVideo.classList.add("is-ready"), { once: true });
    introVideo.addEventListener("ended", closeIntro, { once: true });
    // El watchdog se renueva con el progreso real, sin recortar la duración del vídeo.
    const armIntroSafety = () => {
      clearTimeout(introTimer);
      if (!doc.hidden && !intro.hidden && !intro.classList.contains("is-closing")) {
        introTimer = setTimeout(closeIntro, 8000);
      }
    };
    introVideo.addEventListener("timeupdate", armIntroSafety);
    introVideo.addEventListener("error", closeIntro, { once: true });
    doc.addEventListener("visibilitychange", armIntroSafety);
    armIntroSafety();
    const playAttempt = introVideo.play();
    if (playAttempt) playAttempt.catch(closeIntro);
  };

  introSkip?.addEventListener("click", closeIntro);
  doc.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && intro && !intro.hidden) closeIntro();
  });

  // Navegación móvil y sección activa.
  const header = select("#site-header");
  const menuToggle = select("#menu-toggle");
  const nav = select("#main-nav");
  const navLinks = selectAll(".nav-link");

  const closeMenu = (restoreFocus = false) => {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    [select("main"), select("footer"), select(".whatsapp-float")].forEach((el) => { el.inert = false; });
    if (restoreFocus) menuToggle?.focus();
  };

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    [select("main"), select("footer"), select(".whatsapp-float")].forEach((el) => { el.inert = open; });
    if (open) navLinks[0]?.focus();
  });
  navLinks.forEach((link) => link.addEventListener("click", () => closeMenu()));
  doc.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav?.classList.contains("is-open")) closeMenu(true);
  });

  matchMedia("(max-width: 68rem)").addEventListener("change", () => closeMenu());
  doc.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || !nav.classList.contains("is-open")) return;
    if (event.shiftKey && doc.activeElement === menuToggle) {
      event.preventDefault(); navLinks.at(-1).focus();
    } else if (!event.shiftKey && doc.activeElement === navLinks.at(-1)) {
      event.preventDefault(); menuToggle.focus();
    }
  });

  // Medición tipográfica real: incluye Orbitron, su respaldo y el espaciado CSS.
  const heroTitle = select(".hero__title");
  const fitHeroTitle = () => {
    heroTitle.style.fontSize = "";
    const available = heroTitle.parentElement.clientWidth - 4;
    const width = heroTitle.scrollWidth;
    if (width > available) {
      heroTitle.style.fontSize = `${parseFloat(getComputedStyle(heroTitle).fontSize) * available / width}px`;
    }
  };
  fitHeroTitle();
  new ResizeObserver(fitHeroTitle).observe(heroTitle.parentElement);
  doc.fonts.ready.then(fitHeroTitle);
  doc.fonts.addEventListener("loadingdone", fitHeroTitle);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-38% 0px -52%", threshold: 0 });
  selectAll("main > section[id]").forEach((section) => sectionObserver.observe(section));

  // Revelado progresivo y barrido de títulos.
  if ("IntersectionObserver" in window && !reduceMotion.matches && !previewMode) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll?.(".plate-title").forEach((title) => title.classList.add("is-visible"));
        if (entry.target.classList.contains("plate-title")) entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: "0px 0px -7%" });
    selectAll(".reveal, .plate-title").forEach((element) => revealObserver.observe(element));
  } else {
    selectAll(".reveal, .plate-title").forEach((element) => element.classList.add("is-visible"));
  }

  // Mantiene los movimientos ambientales activos solo cuando aportan en pantalla.
  const motionTargets = selectAll(".hero, .ticker, .floating-title, .plate-title, .about__plate, .about__principles");
  if ("IntersectionObserver" in window && !reduceMotion.matches && !previewMode) {
    const motionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-in-view", entry.isIntersecting));
    }, { threshold: .04, rootMargin: "12% 0px" });
    motionTargets.forEach((element) => motionObserver.observe(element));
  } else {
    motionTargets.forEach((element) => element.classList.add("is-in-view"));
  }

  // La placa corporativa responde al cursor sin recalcular el layout ni alterar la imagen.
  const industrialPlate = select("[data-industrial-plate]");
  const precisePointer = matchMedia("(hover: hover) and (pointer: fine)");
  if (industrialPlate && precisePointer.matches && !reduceMotion.matches) {
    let plateFrame;
    const resetPlatePointer = () => {
      cancelAnimationFrame(plateFrame);
      industrialPlate.style.setProperty("--pointer-x", "0deg");
      industrialPlate.style.setProperty("--pointer-y", "0deg");
    };
    industrialPlate.addEventListener("pointermove", (event) => {
      const bounds = industrialPlate.getBoundingClientRect();
      const pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 4.4;
      const pointerY = (.5 - (event.clientY - bounds.top) / bounds.height) * 2.4;
      cancelAnimationFrame(plateFrame);
      plateFrame = requestAnimationFrame(() => {
        industrialPlate.style.setProperty("--pointer-x", `${pointerX.toFixed(2)}deg`);
        industrialPlate.style.setProperty("--pointer-y", `${pointerY.toFixed(2)}deg`);
      });
    }, { passive: true });
    industrialPlate.addEventListener("pointerleave", resetPlatePointer, { passive: true });
  }

  // Progreso, cabecera y parallax en un único frame.
  const progressBar = select("#scroll-progress-bar");
  const parallaxItems = selectAll("[data-parallax]");
  let ticking = false;
  const paintScroll = () => {
    const max = Math.max(doc.documentElement.scrollHeight - innerHeight, 1);
    const progress = Math.min(scrollY / max, 1);
    progressBar.style.transform = `scaleX(${progress})`;
    header?.classList.toggle("is-scrolled", scrollY > 24);
    if (!reduceMotion.matches && innerWidth > 768) {
      parallaxItems.forEach((item) => {
        const speed = Number(item.dataset.parallax || 0);
        item.style.transform = `translate3d(0, ${Math.min(scrollY * speed, 90)}px, 0) scale(1.05)`;
      });
    }
    ticking = false;
  };
  addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(paintScroll); ticking = true; }
  }, { passive: true });
  paintScroll();

  // Franja pausable.
  const tickerButton = select("#ticker-control");
  const tickerTrack = select("#ticker-track");
  tickerButton?.addEventListener("click", () => {
    const paused = tickerTrack.classList.toggle("is-paused");
    tickerButton.setAttribute("aria-pressed", String(paused));
    tickerButton.textContent = paused ? "Reanudar franja" : "Pausar franja";
  });

  // Galería accesible.
  const lightbox = select("#lightbox");
  const lightboxImage = select("#lightbox-image");
  const lightboxTitle = select("#lightbox-title");
  let galleryTrigger = null;
  selectAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
      galleryTrigger = button;
      lightboxImage.src = button.dataset.gallery;
      lightboxImage.alt = button.querySelector("img").alt;
      lightboxTitle.textContent = button.dataset.title;
      lightbox.showModal();
    });
  });
  const closeLightbox = () => lightbox?.close();
  select("#lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  lightbox?.addEventListener("close", () => galleryTrigger?.focus());

  // Instalación: señal nativa cuando existe; instrucciones sin inferir instalaciones externas.
  const installButton = select("#install-button");
  const installBanner = select("#install-banner");
  const installConfirm = select("#install-confirm");
  const installHelp = select("#install-help");
  const ua = navigator.userAgent;
  const isIOS = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const isAndroid = /android/i.test(ua);
  const standaloneMode = matchMedia("(display-mode: standalone)");
  const isStandalone = () => standaloneMode.matches || navigator.standalone === true;
  let installPrompt = null;
  let installationConfirmed = false;
  let bannerDismissed = false;
  try { bannerDismissed = sessionStorage.getItem("miguelodon-install-dismissed") === "1"; }
  catch { /* El cierre sigue vigente en esta carga si el almacenamiento está bloqueado. */ }

  const dismissInstallBanner = () => {
    const hadFocus = installBanner.contains(doc.activeElement);
    bannerDismissed = true;
    installBanner.hidden = true;
    try { sessionStorage.setItem("miguelodon-install-dismissed", "1"); }
    catch { /* No se requiere almacenamiento para navegar. */ }
    if (hadFocus) select("#inicio")?.focus({ preventScroll: true });
  };
  const updateInstallBanner = (requested = false) => {
    const eligible = !isStandalone() && !installationConfirmed && (isIOS || isAndroid || !!installPrompt);
    installButton.hidden = !eligible;
    installConfirm.hidden = !installPrompt;
    installHelp.hidden = !!installPrompt;
    if (installPrompt) {
      installHelp.textContent = "Instálala directamente desde tu navegador compatible";
    } else if (isIOS) {
      installHelp.textContent = "En Android, abre el menú del navegador y busca «Instalar aplicación» o «Añadir a pantalla de inicio», si está disponible.";
    } else if (/Firefox/i.test(ua)) {
      installHelp.textContent = "En Firefox para Android, abre el menú ⋮ y busca «Instalar», si está disponible.";
    } else if (/SamsungBrowser/i.test(ua)) {
      installHelp.textContent = "En Samsung Internet, abre el menú y busca «Añadir página a» → «Pantalla de inicio», si está disponible.";
    } else {
      installHelp.textContent = "Abre el menú ⋮ del navegador y busca «Instalar aplicación» o «Añadir a pantalla de inicio», si está disponible. Si estás dentro de otra app, abre esta web en tu navegador.";
    }
    installBanner.hidden = !eligible || !intro.hidden || (bannerDismissed && !requested);
  };
  addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    updateInstallBanner();
  });
  installButton?.addEventListener("click", () => {
    updateInstallBanner(true);
    if (!installBanner.hidden) select("#install-close").focus();
  });
  select("#install-close").addEventListener("click", dismissInstallBanner);
  select("#install-later").addEventListener("click", dismissInstallBanner);
  installBanner.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dismissInstallBanner();
  });
  installConfirm.addEventListener("click", async () => {
    if (!installPrompt) return;
    const prompt = installPrompt;
    installPrompt = null;
    installConfirm.disabled = true;
    try {
      await prompt.prompt();
      await prompt.userChoice;
      dismissInstallBanner();
    } catch {
      // Si falla la solicitud, se muestran instrucciones en lugar de un botón inerte.
    } finally {
      installConfirm.disabled = false;
      updateInstallBanner();
    }
  });
  addEventListener("appinstalled", () => {
    installationConfirmed = true;
    installPrompt = null;
    updateInstallBanner();
  });
  standaloneMode.addEventListener("change", () => updateInstallBanner());

  // Estado offline y service worker compatible con subruta.
  const offlineStatus = select("#offline-status");
  const updateNetworkState = () => {
    offlineStatus.hidden = navigator.onLine;
  };
  addEventListener("online", updateNetworkState);
  addEventListener("offline", updateNetworkState);
  updateNetworkState();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {
      // La web sigue funcionando si el navegador bloquea el service worker.
    }));
  }

  select("#current-year").textContent = String(new Date().getFullYear());
  if (previewMode) {
    const previewSection = new URLSearchParams(location.search).get("section");
    if (previewSection) select(`#${CSS.escape(previewSection)}`)?.scrollIntoView();
  }
  startIntro();
  updateInstallBanner();
  root.classList.remove("no-js");
})();
