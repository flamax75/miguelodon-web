(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const previewMode = new URLSearchParams(location.search).has("skip-intro");
  const select = (selector, context = doc) => context.querySelector(selector);
  const selectAll = (selector, context = doc) => [...context.querySelectorAll(selector)];

  // Introducción: una vez por sesión, un solo vídeo según el dispositivo.
  const intro = select("#intro");
  const introVideo = select("#intro-video");
  const introSkip = select("#intro-skip");
  let introTimer;

  const hasSeenIntro = () => {
    try { return sessionStorage.getItem("miguelodon-intro-seen") === "1"; }
    catch { return false; }
  };

  const markIntroSeen = () => {
    try { sessionStorage.setItem("miguelodon-intro-seen", "1"); }
    catch { /* La navegación sigue disponible si el almacenamiento está bloqueado. */ }
  };

  const setPageInert = (value) => {
    [select("#site-header"), select("main"), select("footer"), select(".whatsapp-float")]
      .filter(Boolean).forEach((element) => { element.inert = value; });
  };

  const closeIntro = () => {
    if (!intro || intro.hidden || intro.classList.contains("is-closing")) return;
    clearTimeout(introTimer);
    markIntroSeen();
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
    }, reduceMotion.matches ? 0 : 850);
  };

  const startIntro = () => {
    if (!intro || reduceMotion.matches || hasSeenIntro() || previewMode) return;
    intro.hidden = false;
    document.body.classList.add("intro-active");
    setPageInert(true);
    introSkip.focus({ preventScroll: true });

    const mobile = matchMedia("(max-width: 767px), (orientation: portrait)").matches;
    introVideo.src = mobile ? "assets/videos/intro-mobile.mp4" : "assets/videos/intro-desktop.mp4";
    introVideo.addEventListener("canplay", () => introVideo.classList.add("is-ready"), { once: true });
    introVideo.addEventListener("ended", closeIntro, { once: true });
    introVideo.addEventListener("error", () => { introTimer = setTimeout(closeIntro, 3200); }, { once: true });
    const playAttempt = introVideo.play();
    if (playAttempt) playAttempt.catch(() => { introTimer = setTimeout(closeIntro, 3200); });
    introTimer = setTimeout(closeIntro, 15000);
  };

  introSkip?.addEventListener("click", closeIntro);
  doc.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && intro && !intro.hidden) closeIntro();
  });
  startIntro();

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

  // Instalación PWA e instrucciones de iPhone.
  const installButton = select("#install-button");
  const installDialog = select("#install-dialog");
  const installCopy = select("#install-copy");
  const installConfirm = select("#install-confirm");
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  let installPrompt = null;

  if (isIOS && !isStandalone) installButton.hidden = false;
  addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });
  installButton?.addEventListener("click", () => {
    if (isIOS && !installPrompt) {
      installCopy.textContent = "En Safari, pulsa Compartir y después «Añadir a pantalla de inicio».";
      installConfirm.hidden = true;
    } else {
      installCopy.textContent = "Instala MIGUELODÓN CORP para acceder rápidamente desde tu dispositivo.";
      installConfirm.hidden = false;
    }
    installDialog.showModal();
  });
  select("#install-close")?.addEventListener("click", () => installDialog.close());
  installConfirm?.addEventListener("click", async () => {
    if (!installPrompt) return;
    installDialog.close();
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });
  addEventListener("appinstalled", () => { installButton.hidden = true; });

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
  root.classList.remove("no-js");
})();
