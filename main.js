/* ============================================================
   D7 Reformas & Manutenções — Landing Page
   ============================================================ */

/* ============================================================
   CONFIGURAÇÃO
   Altere aqui o número do WhatsApp (formato: DDI + DDD + número,
   somente dígitos). Ex.: 5511999999999
   ============================================================ */
var CONFIG = {
  whatsappNumber: "5561996292927",
  defaultMessage:
    "Olá! Vim pelo site da D7 Reformas & Manutenções e gostaria de falar com vocês."
};

/* ============================================================
   Catálogo de serviços por categoria
   ============================================================ */
var CATEGORIES = {
  eletrica: {
    name: "Elétrica",
    services: [
      "Instalação elétrica completa",
      "Troca e instalação de disjuntores",
      "Quadro de distribuição / padrão",
      "Instalação de tomadas e interruptores",
      "Pontos de energia e rede elétrica",
      "Reparos e manutenção elétrica"
    ]
  },
  iluminacao: {
    name: "Iluminação",
    services: [
      "Projeto de iluminação",
      "Iluminação em LED",
      "Instalação de luminárias e spots",
      "Painéis, trilhos e pendentes",
      "Iluminação externa e de jardim",
      "Troca e modernização de luminárias"
    ]
  },
  automacao: {
    name: "Automação",
    services: [
      "Automação residencial",
      "Automação de iluminação",
      "Fechaduras e controle de acesso inteligente",
      "Câmeras e segurança",
      "Vídeo porteiro e interfone",
      "Cortinas e persianas automáticas"
    ]
  },
  gesso: {
    name: "Gesso / Forro Acartonado",
    services: [
      "Forro de gesso",
      "Forro acartonado (drywall)",
      "Sancas e molduras",
      "Nichos e detalhes decorativos",
      "Paredes e divisórias em drywall",
      "Reparos em gesso"
    ]
  },
  pintura: {
    name: "Pintura",
    services: [
      "Pintura interna",
      "Pintura externa e fachada",
      "Textura e efeitos decorativos",
      "Preparação e tratamento de superfícies",
      "Reparos em paredes",
      "Pintura de metais e madeiras"
    ]
  },
  reforma: {
    name: "Reforma",
    services: [
      "Reforma de cozinha",
      "Reforma de banheiro",
      "Reforma de apartamento",
      "Reforma comercial",
      "Ampliação e construção leve",
      "Reforma completa"
    ]
  }
};

/* ============================================================
   Utilidades
   ============================================================ */
function waLink(message) {
  return (
    "https://wa.me/5561996292927" +
    CONFIG.whatsappNumber +
    "?text=" +
    encodeURIComponent(message || CONFIG.defaultMessage)
  );
}

function openWhatsApp(message) {
  window.open(waLink(message), "_blank", "noopener");
}

function isValidPhone(value) {
  var digits = value.replace(/\D/g, "");
  return digits.length >= 10;
}

/* ============================================================
   WhatsApp: aplica número em todos os links [data-whatsapp-link]
   ============================================================ */
function initWhatsAppLinks() {
  var links = document.querySelectorAll("[data-whatsapp-link]");
  for (var i = 0; i < links.length; i++) {
    links[i].setAttribute("href", waLink());
    links[i].setAttribute("target", "_blank");
    links[i].setAttribute("rel", "noopener");
  }
}

/* ============================================================
   Header: sombra ao rolar
   ============================================================ */
function initHeader() {
  var header = document.getElementById("header");
  function onScroll() {
    if (window.scrollY > 10) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ============================================================
   Menu mobile
   ============================================================ */
function initNav() {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });

  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ============================================================
   Animações ao rolar (IntersectionObserver)
   ============================================================ */
function initReveal() {
  var elements = document.querySelectorAll(
    ".reveal, .service-card, .step, .reason, .gallery__item, .testimonial"
  );

  if (!("IntersectionObserver" in window)) {
    for (var i = 0; i < elements.length; i++) {
      elements[i].classList.add("is-visible");
    }
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("is-visible");
          observer.unobserve(entries[i].target);
        }
      }
    },
    { threshold: 0.12 }
  );

  for (var j = 0; j < elements.length; j++) {
    observer.observe(elements[j]);
  }
}

/* ============================================================
   Formulário de orçamento em etapas
   ============================================================ */
var formState = {
  step: 1,
  category: "",
  service: "",
  description: "",
  hasPhotos: false,
  city: "",
  neighborhood: "",
  propertyType: "",
  deadline: "",
  name: "",
  whatsapp: ""
};

var form = {
  el: null,
  steps: null,
  stepLabels: null,
  categoryButtons: null,
  serviceSelect: null,
  descriptionInput: null,
  photosInput: null,
  photosNote: null,
  cityInput: null,
  neighborhoodInput: null,
  propertySelect: null,
  deadlineSelect: null,
  nameInput: null,
  whatsappInput: null,
  summary: null,
  step2Category: null
};

function initQuoteForm() {
  form.el = document.getElementById("orcamento");
  if (!form.el) return;

  form.steps = form.el.querySelectorAll(".form-step");
  form.stepLabels = form.el.querySelectorAll(".quote__step");
  form.categoryButtons = form.el.querySelectorAll(".category-card");
  form.serviceSelect = document.getElementById("service");
  form.descriptionInput = document.getElementById("description");
  form.photosInput = document.getElementById("photos");
  form.photosNote = document.getElementById("photosNote");
  form.cityInput = document.getElementById("city");
  form.neighborhoodInput = document.getElementById("neighborhood");
  form.propertySelect = document.getElementById("propertyType");
  form.deadlineSelect = document.getElementById("deadline");
  form.nameInput = document.getElementById("name");
  form.whatsappInput = document.getElementById("whatsapp");
  form.summary = document.getElementById("quoteSummary");
  form.step2Category = document.getElementById("step2Category");

  bindCategoryButtons();
  bindFileInput();
  bindBackButtons();
  bindNextButtons();
  bindPhoneMask();

  // Links "Solicitar orçamento" dos cards de serviço (pré-seleciona a categoria)
  var serviceLinks = document.querySelectorAll(".service-card__link");
  for (var i = 0; i < serviceLinks.length; i++) {
    serviceLinks[i].addEventListener("click", function (e) {
      var category = this.getAttribute("data-category");
      if (category && CATEGORIES[category]) {
        selectCategory(category);
      }
    });
  }
}

function bindCategoryButtons() {
  for (var i = 0; i < form.categoryButtons.length; i++) {
    form.categoryButtons[i].addEventListener("click", function () {
      var category = this.getAttribute("data-category");
      if (category) selectCategory(category);
    });
  }
}

function selectCategory(category) {
  formState.category = category;
  formState.service = "";

  for (var i = 0; i < form.categoryButtons.length; i++) {
    var active =
      form.categoryButtons[i].getAttribute("data-category") === category;
    form.categoryButtons[i].classList.toggle("is-selected", active);
  }

  populateServices(category);
  form.step2Category.textContent = "Categoria: " + CATEGORIES[category].name;
  form.serviceSelect.value = "";
  form.descriptionInput.value = "";
  form.photosInput.value = "";
  formState.hasPhotos = false;
  if (form.photosNote) form.photosNote.textContent = "";

  goToStep(2);
}

function populateServices(category) {
  form.serviceSelect.innerHTML = '<option value="">Selecione o serviço</option>';
  var items = CATEGORIES[category].services;
  for (var i = 0; i < items.length; i++) {
    var option = document.createElement("option");
    option.value = items[i];
    option.textContent = items[i];
    form.serviceSelect.appendChild(option);
  }
}

function bindFileInput() {
  form.photosInput.addEventListener("change", function () {
    var files = this.files;
    if (files && files.length > 0) {
      formState.hasPhotos = true;
      var label = files.length === 1 ? "foto selecionada" : "fotos selecionadas";
      form.photosNote.textContent = files.length + " " + label + ". Envie junto pelo WhatsApp.";
    } else {
      formState.hasPhotos = false;
      form.photosNote.textContent = "Você poderá enviar as fotos pelo WhatsApp.";
    }
  });
}

function bindBackButtons() {
  var backButtons = form.el.querySelectorAll(".btn--back");
  for (var i = 0; i < backButtons.length; i++) {
    backButtons[i].addEventListener("click", function () {
      goToStep(parseInt(this.getAttribute("data-back"), 10));
    });
  }
}

function bindNextButtons() {
  document.getElementById("btnStep1").addEventListener("click", function () {
    if (!formState.category) {
      showFieldError("category");
      return;
    }
    goToStep(2);
  });

  document.getElementById("btnStep2").addEventListener("click", function () {
    if (!validateStep2()) return;
    goToStep(3);
  });

  document.getElementById("btnStep3").addEventListener("click", function () {
    if (!validateStep3()) return;
    goToStep(4);
  });
}

function bindPhoneMask() {
  form.whatsappInput.addEventListener("input", function () {
    var digits = this.value.replace(/\D/g, "").slice(0, 11);
    var formatted = digits;
    if (digits.length > 2) {
      formatted = "(" + digits.slice(0, 2) + ") ";
      if (digits.length > 6) {
        formatted += digits.slice(2, 7) + "-" + digits.slice(7);
      } else {
        formatted += digits.slice(2);
      }
    }
    this.value = formatted;
  });
}

function validateStep2() {
  var valid = true;
  valid = checkField(form.serviceSelect) && valid;
  valid = checkField(form.descriptionInput) && valid;
  if (!valid) {
    scrollToFirstError();
    return false;
  }
  return true;
}

function validateStep3() {
  var valid = true;
  valid = checkField(form.cityInput) && valid;
  valid = checkField(form.neighborhoodInput) && valid;
  valid = checkField(form.propertySelect) && valid;
  valid = checkField(form.deadlineSelect) && valid;
  if (!valid) {
    scrollToFirstError();
    return false;
  }
  return true;
}

function validateStep4() {
  var valid = true;
  valid = checkField(form.nameInput) && valid;
  valid = checkField(form.whatsappInput) && valid;

  if (form.whatsappInput.value && !isValidPhone(form.whatsappInput.value)) {
    markError(form.whatsappInput);
    valid = false;
  }

  if (!valid) {
    scrollToFirstError();
    return false;
  }
  return true;
}

function checkField(input) {
  if (!input.value || input.value.trim() === "") {
    markError(input);
    return false;
  }
  clearError(input);
  return true;
}

function markError(input) {
  input.classList.add("is-error");
  var fieldWrap = input.closest(".field");
  if (fieldWrap) fieldWrap.classList.add("is-error");
}

function clearError(input) {
  input.classList.remove("is-error");
  var fieldWrap = input.closest(".field");
  if (fieldWrap) fieldWrap.classList.remove("is-error");
}

function scrollToFirstError() {
  var error = form.el.querySelector(".is-error");
  if (error) error.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showFieldError(field) {
  var errorEl = document.querySelector(".category-grid");
  errorEl.classList.add("field", "is-error");
  errorEl.style.animation = "shake 0.4s ease";
  setTimeout(function () {
    errorEl.style.animation = "";
    errorEl.classList.remove("is-error");
  }, 500);
}

function goToStep(step) {
  /* D7_STEP_SCROLL_FIX_V2: não reposicionar a página ao trocar de etapa. */

  formState.step = step;

  for (var i = 0; i < form.steps.length; i++) {
    form.steps[i].classList.toggle(
      "is-active",
      parseInt(form.steps[i].getAttribute("data-step"), 10) === step
    );
  }

  for (var j = 0; j < form.stepLabels.length; j++) {
    var labelStep = j + 1;
    form.stepLabels[j].classList.toggle("is-active", labelStep === step);
    form.stepLabels[j].classList.toggle("is-done", labelStep < step);
  }

  if (step === 4) renderSummary();

  var top = form.el.offsetTop - 90;
}

function renderSummary() {
  form.summary.innerHTML = "";
  var cat = CATEGORIES[formState.category];
  form.summary.innerHTML =
    "<strong>" +
    cat.name +
    " — " +
    escapeHtml(formState.service) +
    "</strong><br>" +
    escapeHtml(formState.description);

  form.summary.classList.add("is-visible");
}

function escapeHtml(str) {
  var div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

/* ============================================================
   Envio: monta a mensagem e abre o WhatsApp
   ============================================================ */
function submitQuote() {
  if (!validateStep4()) return;

  formState.name = form.nameInput.value.trim();
  formState.whatsapp = form.whatsappInput.value.trim();
  formState.city = form.cityInput.value.trim();
  formState.neighborhood = form.neighborhoodInput.value.trim();
  formState.propertyType = form.propertySelect.value;
  formState.deadline = form.deadlineSelect.value;
  formState.service = form.serviceSelect.value;
  formState.description = form.descriptionInput.value.trim();

  var category = CATEGORIES[formState.category];

  var message = [
    "Olá! Vim pelo site da D7 Reformas & Manutenções e gostaria de solicitar um orçamento.",
    "",
    "*Categoria:* " + category.name,
    "*Serviço:* " + formState.service,
    "*Descrição:* " + formState.description
  ];

  if (formState.hasPhotos) {
    message.push("*Fotos do local:* Enviarei as fotos por aqui.");
  }

  message.push(
    "*Cidade:* " + formState.city,
    "*Bairro:* " + formState.neighborhood,
    "*Tipo de imóvel:* " + formState.propertyType,
    "*Prazo:* " + formState.deadline,
    "",
    "*Nome:* " + formState.name,
    "*WhatsApp:* " + formState.whatsapp
  );

  openWhatsApp(message.join("\n"));
}

/* ============================================================
   Inicialização
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  initWhatsAppLinks();
  initHeader();
  initNav();
  initReveal();
  initQuoteForm();

  var submitBtn = document.getElementById("btnSubmit");
  if (submitBtn) {
    submitBtn.addEventListener("click", function (e) {
      e.preventDefault();
      submitQuote();
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
