const WHATSAPP_NUMBER = "5219934302184";

const header = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const whatsappFloat = document.querySelector(".whatsapp-float");
const bookingSection = document.getElementById("agendar");
const siteFooter = document.querySelector(".site-footer");

let suppressFloatBySection = false;

function updateFloatingButton() {
  if (!whatsappFloat) return;
  const pastHero = window.scrollY > 420;
  const drawerOpen = mobileDrawer && !mobileDrawer.hidden;
  whatsappFloat.classList.toggle("is-visible", pastHero && !suppressFloatBySection && !drawerOpen);
}

function setHeaderScrolledState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
  updateFloatingButton();
}

window.addEventListener("scroll", setHeaderScrolledState, { passive: true });
setHeaderScrolledState();

if (whatsappFloat && (bookingSection || siteFooter)) {
  const visibleTargets = new Set();
  const floatObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      });
      suppressFloatBySection = visibleTargets.size > 0;
      updateFloatingButton();
    },
    { threshold: 0.1 }
  );
  if (bookingSection) floatObserver.observe(bookingSection);
  if (siteFooter) floatObserver.observe(siteFooter);
}

/* Mobile drawer */
function closeDrawer() {
  if (!mobileDrawer || !menuToggle || mobileDrawer.hidden) return;
  mobileDrawer.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
  document.body.style.overflow = "";
  updateFloatingButton();
}

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.hidden;
    if (isOpen) {
      closeDrawer();
    } else {
      mobileDrawer.hidden = false;
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Cerrar menú de navegación");
      document.body.style.overflow = "hidden";
      updateFloatingButton();
    }
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
  });
}

/* Accessible Tabs for Systemic Protocols */
function initPanelTabs() {
  const tablist = document.querySelector('[data-tab-group="systemic"]');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs
    .map((tab) => document.querySelector(`[aria-labelledby="${CSS.escape(tab.id)}"]`))
    .filter(Boolean);

  function activateTab(nextTab, shouldFocus = false) {
    tabs.forEach((tab, idx) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = panels[idx];
      if (panel) {
        if (selected) {
          panel.hidden = false;
          panel.tabIndex = 0;
        } else {
          panel.hidden = "until-found";
          panel.removeAttribute("tabindex");
        }
      }
    });
    nextTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (shouldFocus) nextTab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const ownerId = panel.getAttribute("aria-labelledby");
      const ownerTab = tabs.find((t) => t.id === ownerId);
      if (ownerTab) activateTab(ownerTab);
    });
  });
}

initPanelTabs();

/* Filter Tabs for 12 Dental Procedures */
function initProcedureFilters() {
  const tablist = document.querySelector('[data-filter-group="procedures"]');
  const list = document.getElementById("procedures-list");
  const status = document.getElementById("catalog-status");
  if (!tablist || !list) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const items = Array.from(list.querySelectorAll(".ledger-item"));

  function applyFilter(nextTab, shouldFocus = false) {
    const filter = nextTab.dataset.filter || "all";
    let visibleCount = 0;

    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });

    items.forEach((item) => {
      const matches = filter === "all" || item.dataset.category === filter;
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (status) {
      status.textContent =
        filter === "all"
          ? `Mostrando los ${visibleCount} procedimientos dentales de CIDS Dental 360.`
          : `Mostrando ${visibleCount} procedimientos en "${nextTab.textContent.trim()}".`;
    }

    nextTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (shouldFocus) nextTab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => applyFilter(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        applyFilter(tabs[nextIndex], true);
      }
    });
  });
}

initProcedureFilters();

/* WhatsApp URL builder */
function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* Hero Quick-Booking Form */
const quickBookForm = document.getElementById("quick-book-form");
if (quickBookForm) {
  quickBookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const service = document.getElementById("qb-service")?.value || "Valoración dental";
    const shift = document.getElementById("qb-shift")?.value || "Mañana";
    const msg = [
      "Hola Dra. Nancy, vengo desde la página web de CIDS Dental 360.",
      `• Tratamiento de interés: ${service}`,
      `• Turno preferido: ${shift}`,
      "¿Me podría indicar los horarios disponibles?"
    ].join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  });
}

/* Full Appointment Form with Accessible Validation */
const bookingForm = document.getElementById("booking-form");
const bookingStatus = document.getElementById("booking-status");
const bookingStatusText = document.getElementById("booking-status-text");
const bookingWaLink = document.getElementById("booking-wa-link");
const bookingCopyBtn = document.getElementById("booking-copy-btn");

let lastGeneratedMessage = "";

function setFieldError(input, errEl, message) {
  if (!input || !errEl) return;
  if (message) {
    input.setAttribute("aria-invalid", "true");
    errEl.textContent = message;
    errEl.hidden = false;
  } else {
    input.removeAttribute("aria-invalid");
    errEl.textContent = "";
    errEl.hidden = true;
  }
}

function validateBookingField(input) {
  const errEl = document.getElementById(`${input.id}-err`);
  const val = input.value.trim();

  if (input.id === "patient-name") {
    const msg = val.length < 2 ? "Ingresa tu nombre para dirigir tu cita correctamente." : "";
    setFieldError(input, errEl, msg);
    return !msg;
  }

  if (input.id === "patient-phone") {
    const digits = val.replace(/\D/g, "");
    const msg = digits.length < 10 ? "Ingresa un número de WhatsApp o teléfono válido de 10 dígitos." : "";
    setFieldError(input, errEl, msg);
    return !msg;
  }

  if (input.id === "patient-service") {
    const msg = val === "" ? "Elige un tratamiento o motivo de consulta." : "";
    setFieldError(input, errEl, msg);
    return !msg;
  }

  return true;
}

if (bookingForm) {
  const nameInput = document.getElementById("patient-name");
  const phoneInput = document.getElementById("patient-phone");
  const serviceInput = document.getElementById("patient-service");
  const notesInput = document.getElementById("patient-notes");
  const validatedFields = [nameInput, phoneInput, serviceInput].filter(Boolean);

  validatedFields.forEach((field) => {
    field.addEventListener("blur", () => {
      if (field.dataset.touched === "true") {
        validateBookingField(field);
      }
    });
    field.addEventListener("input", () => {
      field.dataset.touched = "true";
      if (field.getAttribute("aria-invalid") === "true") {
        validateBookingField(field);
      }
    });
    field.addEventListener("change", () => {
      field.dataset.touched = "true";
      validateBookingField(field);
    });
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    validatedFields.forEach((field) => {
      field.dataset.touched = "true";
      const ok = validateBookingField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const shift = bookingForm.querySelector('input[name="patientShift"]:checked')?.value || "Mañana";
    const notes = notesInput ? notesInput.value.trim() : "";

    const lines = [
      "Hola Dra. Nancy, solicito agendar una cita en CIDS Dental 360:",
      `• Paciente: ${nameInput.value.trim()}`,
      `• Teléfono: ${phoneInput.value.trim()}`,
      `• Tratamiento: ${serviceInput.value}`,
      `• Horario preferido: ${shift}`
    ];
    if (notes) {
      lines.push(`• Comentario / condición médica: ${notes}`);
    }

    lastGeneratedMessage = lines.join("\n");
    const waUrl = buildWhatsAppUrl(lastGeneratedMessage);

    if (bookingWaLink) bookingWaLink.href = waUrl;
    if (bookingStatusText) {
      bookingStatusText.textContent = `Solicitud lista para ${nameInput.value.trim()}. Si WhatsApp no se abrió automáticamente, usa el botón de abajo.`;
    }
    if (bookingStatus) bookingStatus.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}

if (bookingCopyBtn) {
  bookingCopyBtn.addEventListener("click", async () => {
    if (!lastGeneratedMessage) return;
    try {
      await navigator.clipboard.writeText(lastGeneratedMessage);
      bookingCopyBtn.textContent = "Mensaje copiado";
      setTimeout(() => {
        bookingCopyBtn.textContent = "Copiar mensaje";
      }, 2400);
    } catch {
      bookingCopyBtn.textContent = "Usa Abrir WhatsApp";
    }
  });
}

/* Native Privacy Dialog */
const privacyDialog = document.getElementById("privacy-dialog");
const openPrivacyBtn = document.getElementById("open-privacy");
const closePrivacyBtn = document.getElementById("close-privacy");
const confirmPrivacyBtn = document.getElementById("confirm-privacy");

if (privacyDialog && openPrivacyBtn) {
  openPrivacyBtn.addEventListener("click", () => privacyDialog.showModal());
  closePrivacyBtn?.addEventListener("click", () => privacyDialog.close());
  confirmPrivacyBtn?.addEventListener("click", () => privacyDialog.close());
  privacyDialog.addEventListener("click", (event) => {
    if (event.target === privacyDialog) privacyDialog.close();
  });
}

/* Progressive scroll-reveal fallback ONLY when CSS view() timeline is unsupported */
if (
  !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches
) {
  document.documentElement.classList.add("reveal-fallback-ready");
  const revealNodes = document.querySelectorAll(".reveal-on-scroll");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealNodes.forEach((el) => observer.observe(el));
}
