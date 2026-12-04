/* CIDS Dental 360 · interacción del sitio (sin dependencias) */
(() => {
  "use strict";

  /* La clase «js» la pone este archivo: si no carga, la página queda completa y visible. */
  document.documentElement.classList.add("js");

  const WA_NUMBER = "5219934302184";
  const wa = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Encabezado, barra de acción y botón flotante ---------- */
  const header = $("#header");
  const actionbar = $("#actionbar");
  const waFloat = $("#wa-float");
  const drawer = $("#drawer");
  const hidingZones = new Set();

  function updateChrome() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    const show = y > 520 && hidingZones.size === 0 && !(drawer && drawer.classList.contains("is-open"));
    if (actionbar) actionbar.classList.toggle("is-visible", show);
    if (waFloat) waFloat.classList.toggle("is-visible", show);
  }
  window.addEventListener("scroll", updateChrome, { passive: true });

  if ("IntersectionObserver" in window) {
    const zoneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? hidingZones.add(e.target) : hidingZones.delete(e.target)));
        updateChrome();
      },
      { threshold: 0.15 }
    );
    [$("#booking-form"), $(".footer")].forEach((el) => el && zoneObserver.observe(el));
  }
  updateChrome();

  /* ---------- Menú móvil ---------- */
  const menuBtn = $("#menu-btn");
  const drawerClose = $("#drawer-close");

  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) drawerClose && drawerClose.focus();
    else menuBtn.focus({ preventScroll: true });
    updateChrome();
  }

  if (drawer && menuBtn) {
    menuBtn.addEventListener("click", () => setDrawer(true));
    drawerClose && drawerClose.addEventListener("click", () => setDrawer(false));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => setDrawer(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
    });
  }

  /* ---------- Aparición al desplazar ---------- */
  /* Sólo se oculta lo que todavía no está a la vista; la portada se anima con CSS. */
  if (!reduceMotion && "IntersectionObserver" in window) {
    const pending = $$(".reveal").filter((el) => !el.closest(".hero") && el.getBoundingClientRect().top > window.innerHeight * 0.92);
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            e.target.classList.remove("pre");
            revealObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    pending.forEach((el) => {
      el.classList.add("pre");
      revealObserver.observe(el);
    });
  }

  /* ---------- Cifras animadas ---------- */
  const counters = $$("[data-count]");
  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const end = Number(el.dataset.count);
          const t0 = performance.now();
          const dur = 1100;
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => countObserver.observe(el));
  }

  /* ---------- Grupos de opción (radiogroup con teclado) ---------- */
  function radioGroup(container, onSelect) {
    if (!container) return;
    const items = $$('[role="radio"]', container);
    const select = (item, focus) => {
      items.forEach((it) => {
        const on = it === item;
        it.setAttribute("aria-checked", String(on));
        it.tabIndex = on ? 0 : -1;
      });
      if (focus) item.focus();
      onSelect(item);
    };
    items.forEach((item, i) => {
      item.addEventListener("click", () => select(item, false));
      item.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % items.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = items.length - 1;
        if (next !== null) {
          e.preventDefault();
          select(items[next], true);
        }
      });
    });
  }

  /* ---------- ¿Qué necesitas hoy? (contenido tomado de los materiales del consultorio) ---------- */
  const TRIAGE = {
    revision: {
      icon: "i-prev",
      title: "Dental preventiva",
      items: ["Valoración dental completa", "Limpieza profesional", "Aplicación de flúor", "Selladores de fosas y fisuras"],
      msg: "Hola Dra. Nancy, quiero agendar una valoración y limpieza dental."
    },
    dolor: {
      icon: "i-endo",
      title: "Endodoncia y urgencias dentales",
      items: ["Tratamiento de conductos", "Eliminación del dolor", "Conservación de tu diente", "Urgencias dentales 24 h"],
      msg: "Hola Dra. Nancy, tengo dolor dental y necesito una cita lo antes posible."
    },
    alinear: {
      icon: "i-braces",
      title: "Ortodoncia e Invisalign",
      items: ["Brackets metálicos y estéticos", "Alineadores transparentes Invisalign", "Ortodoncia preventiva"],
      msg: "Hola Dra. Nancy, me interesa una valoración de Ortodoncia o Invisalign."
    },
    ninos: {
      icon: "i-kid",
      title: "Odontopediatría",
      items: ["Atención especializada para niños", "Odontología preventiva infantil", "Selladores y fluorizaciones", "Valoración ortodóntica temprana"],
      msg: "Hola Dra. Nancy, quiero agendar una cita de Odontopediatría para mi hijo(a)."
    },
    estetica: {
      icon: "i-estetica",
      title: "Estética dental",
      items: ["Blanqueamiento dental", "Carillas estéticas", "Diseño de sonrisa"],
      msg: "Hola Dra. Nancy, me interesa Estética dental (blanqueamiento, carillas o diseño de sonrisa)."
    },
    falta: {
      icon: "i-implant",
      title: "Implantes y prótesis dentales",
      items: ["Reemplazo de piezas dentales", "Funcionalidad y estética natural", "Prótesis fijas y removibles"],
      msg: "Hola Dra. Nancy, quiero información sobre implantes o prótesis dentales."
    },
    encias: {
      icon: "i-gum",
      title: "Periodoncia",
      items: ["Tratamiento de encías", "Limpieza profunda", "Control de enfermedad periodontal"],
      msg: "Hola Dra. Nancy, quiero una valoración de encías (Periodoncia)."
    },
    mandibula: {
      icon: "i-atm",
      title: "ATM y bruxismo",
      items: ["Diagnóstico y tratamiento", "Férulas oclusales", "Alivio del dolor y tensión"],
      msg: "Hola Dra. Nancy, tengo molestias de mandíbula o rechino los dientes y quiero una cita."
    },
    condicion: {
      icon: "i-shield",
      title: "Atención especial para tu condición",
      items: ["Diabetes · Hipertensión", "Cardiopatías · Lupus", "Enfermedades sistémicas y condiciones especiales", "Protocolos seguros y tratamientos personalizados"],
      msg: "Hola Dra. Nancy, vivo con una condición de salud y quiero agendar una valoración dental."
    }
  };

  const triageIco = $("#triage-ico");
  const triageTitle = $("#triage-title");
  const triageList = $("#triage-list");
  const triageCta = $("#triage-cta");

  radioGroup($("#triage-options"), (item) => {
    const data = TRIAGE[item.dataset.key];
    if (!data || !triageTitle) return;
    triageIco && triageIco.setAttribute("href", `#${data.icon}`);
    triageTitle.textContent = data.title;
    triageList.innerHTML = "";
    data.items.forEach((text) => {
      const li = document.createElement("li");
      li.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg> ';
      li.appendChild(document.createTextNode(text));
      triageList.appendChild(li);
    });
    triageCta.href = wa(data.msg);
  });

  /* ---------- Pacientes con condiciones especiales ---------- */
  const condCta = $("#cond-cta");
  radioGroup($("#cond-grid"), (item) => {
    if (condCta) condCta.href = wa(`Hola Dra. Nancy, vivo con ${item.dataset.cond} y quiero agendar una valoración dental.`);
  });

  /* ---------- Procedimientos: filtros y acordeón en celular ---------- */
  const filters = $("#filters");
  const procs = $$("#proc-grid .proc");
  const procStatus = $("#proc-status");
  const wide = window.matchMedia("(min-width: 700px)");

  function syncProcMode() {
    procs.forEach((proc, i) => {
      const btn = $(".proc-toggle", proc);
      if (!btn) return;
      if (wide.matches) {
        btn.disabled = true;
        btn.removeAttribute("aria-expanded");
      } else {
        btn.disabled = false;
        if (!proc.dataset.ready) {
          proc.dataset.ready = "1";
          proc.classList.toggle("is-open", i === 0);
        }
        btn.setAttribute("aria-expanded", String(proc.classList.contains("is-open")));
      }
    });
  }
  procs.forEach((proc) => {
    const btn = $(".proc-toggle", proc);
    btn &&
      btn.addEventListener("click", () => {
        if (wide.matches) return;
        const open = !proc.classList.contains("is-open");
        proc.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
  });
  syncProcMode();
  wide.addEventListener ? wide.addEventListener("change", syncProcMode) : wide.addListener(syncProcMode);

  if (filters) {
    const tabs = $$('[role="tab"]', filters);
    const apply = (tab, focus) => {
      const f = tab.dataset.filter || "all";
      let n = 0;
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      procs.forEach((p) => {
        const match = f === "all" || p.dataset.category === f;
        p.hidden = !match;
        if (match) {
          n += 1;
          p.classList.remove("pre");
        }
      });
      if (procStatus) {
        procStatus.textContent = f === "all" ? `Mostrando los ${n} procedimientos dentales.` : `Mostrando ${n} en «${tab.textContent.trim()}».`;
      }
      tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => apply(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          apply(tabs[next], true);
        }
      });
    });
  }

  /* ---------- Formulario de cita con vista previa de WhatsApp ---------- */
  const form = $("#booking-form");
  const preview = $("#wa-preview");
  const statusBox = $("#form-status");
  const statusText = $("#form-status-text");
  const waLink = $("#form-wa-link");
  const copyBtn = $("#form-copy");
  let lastMessage = "";

  if (form) {
    const fName = $("#f-name");
    const fPhone = $("#f-phone");
    const fService = $("#f-service");
    const fNotes = $("#f-notes");
    const fields = [fName, fPhone, fService];

    const compose = (final) => {
      const shift = (form.querySelector('input[name="shift"]:checked') || {}).value || "Mañana (9:00 a 13:00)";
      const lines = [
        "Hola Dra. Nancy, solicito agendar una cita en CIDS:",
        `• Paciente: ${fName.value.trim() || (final ? "" : "tu nombre")}`,
        `• Teléfono: ${fPhone.value.trim() || (final ? "" : "tu número")}`,
        `• Motivo: ${fService.value || (final ? "" : "el que elijas")}`,
        `• Horario preferido: ${shift}`
      ];
      const notes = fNotes.value.trim();
      if (notes) lines.push(`• Comentario: ${notes}`);
      return lines.join("\n");
    };

    const refreshPreview = () => {
      if (preview) preview.textContent = compose(false);
    };

    const setError = (input, message) => {
      const err = document.getElementById(`${input.id}-err`);
      if (!err) return;
      if (message) {
        input.setAttribute("aria-invalid", "true");
        err.textContent = message;
        err.hidden = false;
      } else {
        input.removeAttribute("aria-invalid");
        err.textContent = "";
        err.hidden = true;
      }
    };

    const validate = (input) => {
      const v = input.value.trim();
      let msg = "";
      if (input === fName && v.length < 2) msg = "Escribe tu nombre.";
      if (input === fPhone && v.replace(/\D/g, "").length < 10) msg = "Escribe un teléfono de 10 dígitos.";
      if (input === fService && !v) msg = "Elige un tratamiento o motivo.";
      setError(input, msg);
      return !msg;
    };

    form.addEventListener("input", refreshPreview);
    form.addEventListener("change", refreshPreview);
    fields.forEach((f) => {
      f.addEventListener("blur", () => f.dataset.touched && validate(f));
      f.addEventListener("input", () => {
        f.dataset.touched = "1";
        if (f.getAttribute("aria-invalid") === "true") validate(f);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const firstBad = fields.filter((f) => !validate(f))[0];
      if (firstBad) {
        firstBad.focus();
        return;
      }
      lastMessage = compose(true);
      const url = wa(lastMessage);
      if (waLink) waLink.href = url;
      if (statusText) statusText.textContent = `Listo, ${fName.value.trim()}. Si WhatsApp no se abrió, usa el botón de abajo.`;
      if (statusBox) statusBox.hidden = false;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    refreshPreview();
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastMessage) return;
      try {
        await navigator.clipboard.writeText(lastMessage);
        copyBtn.textContent = "Mensaje copiado";
        setTimeout(() => (copyBtn.textContent = "Copiar mensaje"), 2400);
      } catch (err) {
        copyBtn.textContent = "Usa «Abrir WhatsApp»";
      }
    });
  }

  /* ---------- Aviso de privacidad ---------- */
  const privacy = $("#privacy");
  if (privacy && typeof privacy.showModal === "function") {
    $$(".js-privacy").forEach((b) => b.addEventListener("click", () => privacy.showModal()));
    [$("#privacy-close"), $("#privacy-ok")].forEach((b) => b && b.addEventListener("click", () => privacy.close()));
    privacy.addEventListener("click", (e) => {
      if (e.target === privacy) privacy.close();
    });
  }

  /* ---------- Año ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
