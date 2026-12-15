/**
 * Talent + Opportunity - Main Application Script
 * 
 * Conexión directa a n8n en Producción:
 * Todas las postulaciones se transmiten de forma segura y directa
 * al nodo Webhook de n8n especificado en N8N_WEBHOOK_URL.
 */

// =========================================================================
// ⚡ URL DEL WEBHOOK DE N8N (PRODUCCIÓN)
// Ingresa aquí la URL de tu nodo Webhook en n8n:
// =========================================================================
const N8N_WEBHOOK_URL = 'https://ivonnes-macbook-pro-2.tail57ebae.ts.net/webhook/talent-opportunity'; // Ej: 'https://tu-instancia-n8n.com/webhook/talent-opportunity'
const N8N_CHATBOT_WEBHOOK_URL = 'https://talent-opportunity-chatbot.onrender.com/chat'; // Ej: 'http://localhost:5678/webhook/talent-opportunity-chat'

let chatbotSessionId = localStorage.getItem('chatbotSessionId') || null;
let chatbotAccessToken = localStorage.getItem('chatbotAccessToken') || null;

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Diccionario de Traducciones (i18n)
  // ==========================================
  const translations = {
    es: {
      // Navegación
      navHome: "Inicio",
      navAbout: "Beneficios",
      navApply: "Postularme",
      
      // Hero
      heroBadge: "Convocatoria Abierta • Talento Global",
      heroTitleStart: "Tu talento merece la",
      heroTitleGradient: "oportunidad ideal.",
      heroSubtitle: "Conectamos a profesionales con el ecosistema de empresas más innovador. Sube tu CV en segundos y deja que nuestra plataforma analice tu perfil para las mejores vacantes.",
      heroCta: "Comenzar Postulación",
      heroSecondaryCta: "Conocer Proceso",
      statDigital: "Digital",

      // Proceso
      processTag: "Paso a Paso",
      processTitle: "¿Cómo funciona Talent + Opportunity?",
      processSubtitle: "Un proceso transparente, rápido y sin fricciones diseñado para ti.",
      step1Title: "Completa tu perfil",
      step1Desc: "Ingresa tus datos de contacto básicos y adjunta tu Curriculum Vitae exclusivamente en formato PDF.",
      step2Title: "Evaluación inteligente",
      step2Desc: "Analizamos de forma segura tu experiencia y competencias mediante herramientas avanzadas para vincularte con las mejores opciones.",
      step3Title: "Conexión directa",
      step3Desc: "Podrás recibir notificaciones sobre oportunidades compatibles con tu perfil.",

      // Formulario
      formPill: "Registro de Candidatos",
      formTitle: "Formulario de Postulación",
      formSubtitle: "Por favor completa los 4 campos para que nuestro equipo evalúe tu perfil.",

      // Campos
      labelFullName: "Nombre completo",
      phFullName: "Ej. Sofia Martínez López",
      labelEmail: "Correo electrónico",
      phEmail: "ejemplo@correo.com",
      labelPhone: "Teléfono de contacto",
      phPhone: "+52 55 1234 5678",
      hintPhone: "Incluye código de país o 10 dígitos locales",
      labelCv: "Curriculum Vitae (Exclusivo PDF)",
      
      // Drag & Drop
      dropzoneClick: "Haz clic para seleccionar",
      dropzoneDrag: "o arrastra tu CV aquí",
      dropzoneFormatNote: "Únicamente archivos PDF (Tamaño máximo: 10 MB)",
      btnSubmit: "Enviar Postulación",
      btnSending: "Enviando postulación...",
      privacyNote: "Tu información será tratada de manera confidencial únicamente para fines de reclutamiento y vinculación laboral.",

      // Errores de validación
      errNameRequired: "Por favor, ingresa tu nombre completo.",
      errNameMin: "El nombre debe contener al menos 3 caracteres válidos.",
      errEmailRequired: "Por favor, ingresa tu correo electrónico.",
      errEmailInvalid: "Ingresa un correo electrónico válido (ej. usuario@dominio.com).",
      errPhoneRequired: "Por favor, ingresa tu número telefónico.",
      errPhoneInvalid: "Ingresa un número telefónico válido (entre 7 y 15 dígitos numéricos).",
      errCvRequired: "Es obligatorio adjuntar tu Curriculum Vitae.",
      errCvNotPdf: "Archivo no válido. Solo se admiten documentos en formato PDF (.pdf).",
      errCvSizeLimit: "El archivo excede el tamaño máximo permitido de 10 MB.",

      // Errores de servicio
      errServiceUnavailable: "El servicio de recepción de postulaciones no se encuentra disponible temporalmente. Por favor, intenta de nuevo más tarde.",
      errSubmissionFailed: "Ocurrió un error al procesar tu postulación. Por favor, verifica tu conexión e intenta nuevamente.",

      // Confirmación
      confirmSuccessBadge: "¡Envío Exitoso!",
      confirmTitle: "Postulación recibida",
      confirmDesc: "Gracias por postularte a Talent + Opportunity. Tu información y tu CV en formato PDF han sido registrados correctamente y nuestro equipo comenzará su evaluación.",
      summaryCandidate: "Candidato:",
      summaryEmail: "Correo:",
      summaryPhone: "Teléfono:",
      summaryCv: "Archivo PDF:",
      btnCloseModal: "Cerrar",

      // Chatbot
      chatTitle: "Asistente Talent + Opportunity",
      chatStatus: "En línea",
      chatClearTitle: "Reiniciar conversación",
      chatCloseTitle: "Cerrar chat",
      chatToggleTitle: "Abrir asistente virtual",
      chatSendTitle: "Enviar mensaje",
      chatInputLabel: "Escribe tu mensaje",
      chatPlaceholder: "Pregunta sobre nuestras vacantes...",
      chatWelcome: "¡Hola! Soy el asistente de Talent + Opportunity. Puedo ayudarte únicamente con información sobre nuestras vacantes. ¿En qué vacante te puedo ayudar hoy?",
      chatChip1: "Vacantes disponibles",
      chatChip2: "Requisitos de vacantes",
      chatChip3: "Modalidad y ubicación",
      chatWebhookMissing: "El chatbot aún no está conectado. Configura N8N_CHATBOT_WEBHOOK_URL en script.js para recibir respuestas en tiempo real desde n8n.",
      chatConnectionError: "No pude conectarme con el asistente en este momento. Por favor, intenta de nuevo en unos segundos.",

      // Footer
      footerRights: "Todos los derechos reservados. Identidad verde, morado y blanco."
    },
    en: {
      // Navigation
      navHome: "Home",
      navAbout: "Benefits",
      navApply: "Apply Now",

      // Hero
      heroBadge: "Open Applications • Global Talent",
      heroTitleStart: "Your talent deserves the",
      heroTitleGradient: "ideal opportunity.",
      heroSubtitle: "We connect exceptional professionals with leading companies. Upload your CV in seconds and let our platform match your profile with top opportunities.",
      heroCta: "Start Application",
      heroSecondaryCta: "Learn Process",
      statDigital: "Digital",

      // Process
      processTag: "Step by Step",
      processTitle: "How does Talent + Opportunity work?",
      processSubtitle: "A transparent, fast, and frictionless process designed for you.",
      step1Title: "Complete your profile",
      step1Desc: "Provide your basic contact information and attach your resume exclusively in PDF format.",
      step2Title: "Smart evaluation",
      step2Desc: "We securely analyze your experience and competencies using advanced tools to link you with top opportunities.",
      step3Title: "Direct connection",
      step3Desc: "You may receive notifications about opportunities compatible with your profile.",

      // Form
      formPill: "Candidate Registration",
      formTitle: "Application Form",
      formSubtitle: "Please complete all 4 fields so our team can evaluate your profile.",

      // Fields
      labelFullName: "Full Name",
      phFullName: "e.g. John Doe Smith",
      labelEmail: "Email Address",
      phEmail: "example@mail.com",
      labelPhone: "Phone Number",
      phPhone: "+1 (555) 012-3456",
      hintPhone: "Include country code or 10 local digits",
      labelCv: "Curriculum Vitae (PDF Only)",

      // Drag & Drop
      dropzoneClick: "Click to select",
      dropzoneDrag: "or drag your CV here",
      dropzoneFormatNote: "PDF files only (Maximum size: 10 MB)",
      btnSubmit: "Submit Application",
      btnSending: "Submitting application...",
      privacyNote: "Your information will be treated confidentially solely for recruitment and employment matching purposes.",

      // Validation errors
      errNameRequired: "Please enter your full name.",
      errNameMin: "Name must contain at least 3 valid characters.",
      errEmailRequired: "Please enter your email address.",
      errEmailInvalid: "Enter a valid email address (e.g. user@domain.com).",
      errPhoneRequired: "Please enter your phone number.",
      errPhoneInvalid: "Enter a valid phone number (between 7 and 15 digits).",
      errCvRequired: "Attaching your Curriculum Vitae is required.",
      errCvNotPdf: "Invalid file. Only PDF (.pdf) documents are accepted.",
      errCvSizeLimit: "File exceeds the maximum permitted size of 10 MB.",

      // Service errors
      errServiceUnavailable: "The application submission service is temporarily unavailable. Please try again later.",
      errSubmissionFailed: "An error occurred while processing your application. Please check your connection and try again.",

      // Confirmation
      confirmSuccessBadge: "Submission Successful!",
      confirmTitle: "Application received",
      confirmDesc: "Thank you for applying to Talent + Opportunity. Your details and PDF CV have been registered successfully and our team will begin reviewing your profile.",
      summaryCandidate: "Candidate:",
      summaryEmail: "Email:",
      summaryPhone: "Phone:",
      summaryCv: "PDF File:",
      btnCloseModal: "Close",

      // Chatbot
      chatTitle: "Talent + Opportunity Assistant",
      chatStatus: "Online",
      chatClearTitle: "Reset conversation",
      chatCloseTitle: "Close chat",
      chatToggleTitle: "Open virtual assistant",
      chatSendTitle: "Send message",
      chatInputLabel: "Write your message",
      chatPlaceholder: "Ask about our open vacancies...",
      chatWelcome: "Hi! I'm the Talent + Opportunity assistant. I can only help you with information about our open vacancies. Which role would you like to know about?",
      chatChip1: "Available vacancies",
      chatChip2: "Vacancy requirements",
      chatChip3: "Work mode & location",
      chatWebhookMissing: "The chatbot is not connected yet. Set N8N_CHATBOT_WEBHOOK_URL in script.js to receive real-time replies from n8n.",
      chatConnectionError: "I couldn't reach the assistant right now. Please try again in a few seconds.",

      // Footer
      footerRights: "All rights reserved. Green, purple, and white visual identity."
    }
  };

  // State Management
  let currentLang = localStorage.getItem('talent_lang') || 'es';
  let selectedPdfFile = null;

  // DOM Elements
  const htmlDoc = document.documentElement;
  const langEsBtn = document.getElementById('lang-es');
  const langEnBtn = document.getElementById('lang-en');
  const currentYearSpan = document.getElementById('currentYear');
  
  // Form & Input elements
  const form = document.getElementById('talentApplicationForm');
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const cvFileInput = document.getElementById('cvFileInput');
  const fileDropzone = document.getElementById('fileDropzone');
  const dropzonePrompt = document.getElementById('dropzonePrompt');
  const filePreview = document.getElementById('filePreview');
  const previewFileName = document.getElementById('previewFileName');
  const previewFileSize = document.getElementById('previewFileSize');
  const removeFileBtn = document.getElementById('removeFileBtn');
  const submitBtn = document.getElementById('submitBtn');
  const submitSpinner = document.getElementById('submitSpinner');
  const btnText = submitBtn.querySelector('.btn-text');

  // Error Containers
  const fullNameError = document.getElementById('fullname-error');
  const emailError = document.getElementById('email-error');
  const phoneError = document.getElementById('phone-error');
  const cvError = document.getElementById('cv-error');

  // Modals
  const confirmationModal = document.getElementById('confirmationModal');
  const closeConfirmModalBtn = document.getElementById('closeConfirmModal');
  const summaryName = document.getElementById('summaryName');
  const summaryEmail = document.getElementById('summaryEmail');
  const summaryPhone = document.getElementById('summaryPhone');
  const summaryFile = document.getElementById('summaryFile');

  // Set current year in footer
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ==========================================
  // 2. Language Switcher (i18n)
  // ==========================================
  function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('talent_lang', lang);
    htmlDoc.setAttribute('lang', lang);

    // Update active button state
    if (lang === 'es') {
      langEsBtn.classList.add('active');
      langEsBtn.setAttribute('aria-pressed', 'true');
      langEnBtn.classList.remove('active');
      langEnBtn.setAttribute('aria-pressed', 'false');
    } else {
      langEnBtn.classList.add('active');
      langEnBtn.setAttribute('aria-pressed', 'true');
      langEsBtn.classList.remove('active');
      langEsBtn.setAttribute('aria-pressed', 'false');
    }

    // Translate all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (translations[lang] && translations[lang][key]) {
        el.setAttribute('placeholder', translations[lang][key]);
      }
    });

    // Translate titles and aria-labels
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (translations[lang] && translations[lang][key]) {
        el.setAttribute('title', translations[lang][key]);
        el.setAttribute('aria-label', translations[lang][key]);
      }
    });

    // Refresh initial welcome bubble if conversation has not started yet
    if (typeof refreshChatWelcomeLanguage === 'function') {
      refreshChatWelcomeLanguage();
    }

    // Re-validate fields if they already show an error to translate error message
    revalidateVisibleErrors();
  }

  langEsBtn.addEventListener('click', () => updateLanguage('es'));
  langEnBtn.addEventListener('click', () => updateLanguage('en'));

  // ==========================================
  // 3. File Handling & Drag and Drop (PDF Only)
  // ==========================================
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB in bytes

  function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  function validateAndSetPdf(file) {
    clearError('cv');

    if (!file) {
      removeSelectedPdf();
      return false;
    }

    // Check if it is strictly a PDF
    const isMimePdf = file.type === 'application/pdf';
    const isExtensionPdf = file.name.toLowerCase().endsWith('.pdf');

    if (!isMimePdf && !isExtensionPdf) {
      showError('cv', translations[currentLang].errCvNotPdf);
      removeSelectedPdf();
      return false;
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      showError('cv', translations[currentLang].errCvSizeLimit);
      removeSelectedPdf();
      return false;
    }

    // File is valid
    selectedPdfFile = file;
    previewFileName.textContent = file.name;
    previewFileSize.textContent = formatBytes(file.size);

    dropzonePrompt.classList.add('hidden');
    filePreview.classList.remove('hidden');
    fileDropzone.classList.remove('dragover');
    setFieldSuccess('cv');
    return true;
  }

  function removeSelectedPdf() {
    selectedPdfFile = null;
    cvFileInput.value = '';
    previewFileName.textContent = '';
    previewFileSize.textContent = '';
    dropzonePrompt.classList.remove('hidden');
    filePreview.classList.add('hidden');
    clearFieldStatus('cv');
  }

  removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    removeSelectedPdf();
  });

  cvFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      validateAndSetPdf(file);
    }
  });

  // Drag and Drop Events
  ['dragenter', 'dragover'].forEach(eventName => {
    fileDropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      fileDropzone.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    fileDropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      fileDropzone.classList.remove('dragover');
    });
  });

  fileDropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const file = dt.files[0];
    if (file) {
      validateAndSetPdf(file);
    }
  });

  // Keyboard accessibility for dropzone
  fileDropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cvFileInput.click();
    }
  });

  // ==========================================
  // 4. Validation Logic (Regex & Rules)
  // ==========================================
  function validateFullName(value) {
    const trimmed = value.trim();
    if (!trimmed) {
      return { valid: false, errorKey: 'errNameRequired' };
    }
    const nameRegex = /^[A-Za-zÀ-ÿ\u00f1\u00d1\s'.\-]{3,100}$/;
    if (!nameRegex.test(trimmed)) {
      return { valid: false, errorKey: 'errNameMin' };
    }
    return { valid: true };
  }

  function validateEmail(value) {
    const trimmed = value.trim();
    if (!trimmed) {
      return { valid: false, errorKey: 'errEmailRequired' };
    }
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
    if (!emailRegex.test(trimmed)) {
      return { valid: false, errorKey: 'errEmailInvalid' };
    }
    return { valid: true };
  }

  function validatePhone(value) {
    const trimmed = value.trim();
    if (!trimmed) {
      return { valid: false, errorKey: 'errPhoneRequired' };
    }
    const digitsOnly = trimmed.replace(/\D/g, '');
    const phoneFormatRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\./0-9]{6,16}$/;

    if (digitsOnly.length < 7 || digitsOnly.length > 15 || !phoneFormatRegex.test(trimmed)) {
      return { valid: false, errorKey: 'errPhoneInvalid' };
    }
    return { valid: true };
  }

  function validateCv() {
    if (!selectedPdfFile) {
      return { valid: false, errorKey: 'errCvRequired' };
    }
    const isMimePdf = selectedPdfFile.type === 'application/pdf';
    const isExtensionPdf = selectedPdfFile.name.toLowerCase().endsWith('.pdf');
    if (!isMimePdf && !isExtensionPdf) {
      return { valid: false, errorKey: 'errCvNotPdf' };
    }
    if (selectedPdfFile.size > MAX_FILE_SIZE) {
      return { valid: false, errorKey: 'errCvSizeLimit' };
    }
    return { valid: true };
  }

  function showError(fieldName, message) {
    const group = document.getElementById(`group-${fieldName}`);
    const errorEl = document.getElementById(`${fieldName === 'fullname' ? 'fullname' : fieldName}-error`);
    if (group) {
      group.classList.remove('has-success');
      group.classList.add('has-error');
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
    const input = document.getElementById(fieldName === 'fullname' ? 'fullName' : fieldName);
    if (input) {
      input.setAttribute('aria-invalid', 'true');
    }
  }

  function clearError(fieldName) {
    const group = document.getElementById(`group-${fieldName}`);
    const errorEl = document.getElementById(`${fieldName === 'fullname' ? 'fullname' : fieldName}-error`);
    if (group) {
      group.classList.remove('has-error');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
    const input = document.getElementById(fieldName === 'fullname' ? 'fullName' : fieldName);
    if (input) {
      input.removeAttribute('aria-invalid');
    }
  }

  function setFieldSuccess(fieldName) {
    clearError(fieldName);
    const group = document.getElementById(`group-${fieldName}`);
    if (group) {
      group.classList.add('has-success');
    }
  }

  function clearFieldStatus(fieldName) {
    clearError(fieldName);
    const group = document.getElementById(`group-${fieldName}`);
    if (group) {
      group.classList.remove('has-success');
    }
  }

  function revalidateVisibleErrors() {
    const groupName = document.getElementById('group-fullname');
    if (groupName && groupName.classList.contains('has-error')) {
      const res = validateFullName(fullNameInput.value);
      if (!res.valid) showError('fullname', translations[currentLang][res.errorKey]);
    }
    const groupEmail = document.getElementById('group-email');
    if (groupEmail && groupEmail.classList.contains('has-error')) {
      const res = validateEmail(emailInput.value);
      if (!res.valid) showError('email', translations[currentLang][res.errorKey]);
    }
    const groupPhone = document.getElementById('group-phone');
    if (groupPhone && groupPhone.classList.contains('has-error')) {
      const res = validatePhone(phoneInput.value);
      if (!res.valid) showError('phone', translations[currentLang][res.errorKey]);
    }
    const groupCv = document.getElementById('group-cv');
    if (groupCv && groupCv.classList.contains('has-error')) {
      const res = validateCv();
      if (!res.valid) showError('cv', translations[currentLang][res.errorKey]);
    }
  }

  // Real-time input listeners
  fullNameInput.addEventListener('blur', () => {
    const res = validateFullName(fullNameInput.value);
    if (!res.valid) {
      showError('fullname', translations[currentLang][res.errorKey]);
    } else {
      setFieldSuccess('fullname');
    }
  });

  fullNameInput.addEventListener('input', () => {
    const group = document.getElementById('group-fullname');
    if (group && group.classList.contains('has-error')) {
      const res = validateFullName(fullNameInput.value);
      if (res.valid) setFieldSuccess('fullname');
    }
  });

  emailInput.addEventListener('blur', () => {
    const res = validateEmail(emailInput.value);
    if (!res.valid) {
      showError('email', translations[currentLang][res.errorKey]);
    } else {
      setFieldSuccess('email');
    }
  });

  emailInput.addEventListener('input', () => {
    const group = document.getElementById('group-email');
    if (group && group.classList.contains('has-error')) {
      const res = validateEmail(emailInput.value);
      if (res.valid) setFieldSuccess('email');
    }
  });

  phoneInput.addEventListener('blur', () => {
    const res = validatePhone(phoneInput.value);
    if (!res.valid) {
      showError('phone', translations[currentLang][res.errorKey]);
    } else {
      setFieldSuccess('phone');
    }
  });

  phoneInput.addEventListener('input', () => {
    const group = document.getElementById('group-phone');
    if (group && group.classList.contains('has-error')) {
      const res = validatePhone(phoneInput.value);
      if (res.valid) setFieldSuccess('phone');
    }
  });

  // ==========================================
  // 5. Form Submission (Conexión Directa con n8n)
  // ==========================================
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Validar los 4 campos obligatorios
    const validName = validateFullName(fullNameInput.value);
    const validEmail = validateEmail(emailInput.value);
    const validPhone = validatePhone(phoneInput.value);
    const validCv = validateCv();

    let hasErrors = false;
    let firstInvalidField = null;

    if (!validName.valid) {
      showError('fullname', translations[currentLang][validName.errorKey]);
      hasErrors = true;
      firstInvalidField = firstInvalidField || fullNameInput;
    } else {
      setFieldSuccess('fullname');
    }

    if (!validEmail.valid) {
      showError('email', translations[currentLang][validEmail.errorKey]);
      hasErrors = true;
      firstInvalidField = firstInvalidField || emailInput;
    } else {
      setFieldSuccess('email');
    }

    if (!validPhone.valid) {
      showError('phone', translations[currentLang][validPhone.errorKey]);
      hasErrors = true;
      firstInvalidField = firstInvalidField || phoneInput;
    } else {
      setFieldSuccess('phone');
    }

    if (!validCv.valid) {
      showError('cv', translations[currentLang][validCv.errorKey]);
      hasErrors = true;
      firstInvalidField = firstInvalidField || fileDropzone;
    } else {
      setFieldSuccess('cv');
    }

    if (hasErrors) {
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    // 2. Verificar URL de producción de n8n
    const targetWebhookUrl = N8N_WEBHOOK_URL.trim();

    if (!targetWebhookUrl) {
      console.error('[Talent + Opportunity] Error: Falta definir la constante N8N_WEBHOOK_URL en script.js antes de publicar.');
      alert(translations[currentLang].errServiceUnavailable);
      return;
    }

    // 3. Preparar carga útil para n8n
    const submissionData = {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      fileName: selectedPdfFile.name,
      fileSize: selectedPdfFile.size,
      language: currentLang,
      submittedAt: new Date().toISOString()
    };

    // Construcción de FormData multipart/form-data con archivo binario PDF
    const formData = new FormData();
    formData.append('fullName', submissionData.fullName);
    formData.append('email', submissionData.email);
    formData.append('phone', submissionData.phone);
    formData.append('cvFile', selectedPdfFile, selectedPdfFile.name);
    formData.append('language', submissionData.language);
    formData.append('submittedAt', submissionData.submittedAt);

    // 4. Estado visual de envío
    submitBtn.disabled = true;
    submitSpinner.classList.remove('hidden');
    btnText.textContent = translations[currentLang].btnSending;

    try {
      console.info('[Talent + Opportunity] Transmitiendo postulación a n8n:', targetWebhookUrl);
      
      const response = await fetch(targetWebhookUrl, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error(`n8n respondió con estado HTTP ${response.status}`);
      }

      console.info('[Talent + Opportunity] Postulación recibida exitosamente por n8n:', response.status);

      // 5. Mostrar ventana modal de confirmación con datos del candidato
      displayConfirmation(submissionData);

      // Reiniciar formulario
      form.reset();
      removeSelectedPdf();
      ['fullname', 'email', 'phone', 'cv'].forEach(clearFieldStatus);

    } catch (err) {
      console.error('[Talent + Opportunity] Error al enviar a n8n:', err);
      alert(translations[currentLang].errSubmissionFailed);
    } finally {
      submitBtn.disabled = false;
      submitSpinner.classList.add('hidden');
      btnText.textContent = translations[currentLang].btnSubmit;
    }
  });

  // ==========================================
  // 6. Confirmation Modal Display
  // ==========================================
  function displayConfirmation(data) {
    summaryName.textContent = data.fullName;
    summaryEmail.textContent = data.email;
    summaryPhone.textContent = data.phone;
    summaryFile.textContent = data.fileName;

    confirmationModal.showModal();
  }

  closeConfirmModalBtn.addEventListener('click', () => {
    confirmationModal.close();
    document.getElementById('postulacion').scrollIntoView({ behavior: 'smooth' });
  });

  confirmationModal.addEventListener('click', (e) => {
    const dialogDimensions = confirmationModal.getBoundingClientRect();
    if (
      e.clientX < dialogDimensions.left ||
      e.clientX > dialogDimensions.right ||
      e.clientY < dialogDimensions.top ||
      e.clientY > dialogDimensions.bottom
    ) {
      confirmationModal.close();
    }
  });

  // ==========================================
  // 7. Chatbot Conversation Window (n8n Ready)
  // ==========================================
  const chatbotWindow = document.getElementById('chatbotWindow');
  const chatbotToggleBtn = document.getElementById('chatbotToggleBtn');
  const chatbotCloseBtn = document.getElementById('chatbotCloseBtn');
  const chatbotClearBtn = document.getElementById('chatbotClearBtn');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotSuggestions = document.getElementById('chatbotSuggestions');
  const chatbotForm = document.getElementById('chatbotForm');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSendBtn = document.getElementById('chatbotSendBtn');

  let chatHasUserMessages = false;
  let chatIsWaitingReply = false;
  

  

  function formatChatTime(date = new Date()) {
    return date.toLocaleTimeString(currentLang === 'es' ? 'es-MX' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function scrollChatToBottom() {
    if (chatbotMessages) {
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
  }

  function appendChatMessage(sender, text, options = {}) {
    if (!chatbotMessages) return null;

    const row = document.createElement('div');
    row.className = `chat-message-row ${sender}`;
    if (options.isError) row.classList.add('is-error');
    if (options.isWelcome) row.dataset.welcome = 'true';

    if (sender === 'bot') {
      const avatar = document.createElement('div');
      avatar.className = 'chat-msg-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = 'T+O';
      row.appendChild(avatar);
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'chat-bubble-wrapper';

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;

    const timestamp = document.createElement('span');
    timestamp.className = 'chat-timestamp';
    timestamp.textContent = formatChatTime();

    wrapper.appendChild(bubble);
    wrapper.appendChild(timestamp);
    row.appendChild(wrapper);

    chatbotMessages.appendChild(row);
    scrollChatToBottom();
    return row;
  }

  function showTypingIndicator() {
    if (!chatbotMessages) return null;

    const row = document.createElement('div');
    row.className = 'chat-message-row bot';
    row.id = 'chatTypingRow';

    const avatar = document.createElement('div');
    avatar.className = 'chat-msg-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = 'T+O';

    const typingBubble = document.createElement('div');
    typingBubble.className = 'chat-typing-bubble';
    typingBubble.setAttribute('aria-label', currentLang === 'es' ? 'Escribiendo...' : 'Typing...');

    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'typing-dot';
      typingBubble.appendChild(dot);
    }

    row.appendChild(avatar);
    row.appendChild(typingBubble);
    chatbotMessages.appendChild(row);
    scrollChatToBottom();
    return row;
  }

  function removeTypingIndicator() {
    const typingRow = document.getElementById('chatTypingRow');
    if (typingRow) typingRow.remove();
  }

  function refreshChatWelcomeLanguage() {
    if (!chatbotMessages || chatHasUserMessages) return;
    const welcomeRow = chatbotMessages.querySelector('[data-welcome="true"]');
    if (welcomeRow) {
      const bubble = welcomeRow.querySelector('.chat-bubble');
      if (bubble) bubble.textContent = translations[currentLang].chatWelcome;
    }
  }

  
function resetChatConversation() {
    if (!chatbotMessages) return;

    chatbotMessages.innerHTML = '';

    chatbotSessionId = null;
    chatbotAccessToken = null;
    localStorage.removeItem('chatbotSessionId');
    localStorage.removeItem('chatbotAccessToken');

    chatHasUserMessages = false;

    if (chatbotSuggestions) chatbotSuggestions.classList.remove('hidden');

    appendChatMessage('bot', translations[currentLang].chatWelcome, { isWelcome: true });
}


  function setChatbotOpen(isOpen) {
    if (!chatbotWindow || !chatbotToggleBtn) return;

    const openIcon = chatbotToggleBtn.querySelector('.icon-open');
    const closeIcon = chatbotToggleBtn.querySelector('.icon-close');

    if (isOpen) {
      chatbotWindow.classList.remove('hidden');
      chatbotWindow.setAttribute('aria-hidden', 'false');
      chatbotToggleBtn.setAttribute('aria-expanded', 'true');
      if (openIcon) openIcon.classList.add('hidden');
      if (closeIcon) closeIcon.classList.remove('hidden');
      scrollChatToBottom();
      if (chatbotInput) chatbotInput.focus();
    } else {
      chatbotWindow.classList.add('hidden');
      chatbotWindow.setAttribute('aria-hidden', 'true');
      chatbotToggleBtn.setAttribute('aria-expanded', 'false');
      if (openIcon) openIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
    }
  }

  function extractBotReplyText(payload) {
    if (typeof payload === 'string') return payload.trim();

    if (payload && typeof payload === 'object') {
      if (typeof payload.respuesta === 'string') {
        return payload.respuesta.trim();
      }
    }

    return '';
  }

  function autoResizeChatInput() {
    if (!chatbotInput) return;
    chatbotInput.style.height = 'auto';
    chatbotInput.style.height = `${Math.min(chatbotInput.scrollHeight, 96)}px`;
  }

 
async function sendChatMessage(rawMessage) {
    const message = rawMessage.trim();
    if (!message || chatIsWaitingReply) return;

    chatHasUserMessages = true;
    if (chatbotSuggestions) chatbotSuggestions.classList.add('hidden');

    appendChatMessage('user', message);
    if (chatbotInput) {
      chatbotInput.value = '';
      autoResizeChatInput();
    }

    const targetChatWebhook = N8N_CHATBOT_WEBHOOK_URL.trim();
    if (!targetChatWebhook) {
      appendChatMessage('bot', translations[currentLang].chatWebhookMissing, { isError: true });
      return;
    }

    chatIsWaitingReply = true;
    if (chatbotSendBtn) chatbotSendBtn.disabled = true;
    showTypingIndicator();

    try {
      const requestData = {
        pregunta: message
      };

      if (chatbotSessionId && chatbotAccessToken) {
        requestData.session_id = chatbotSessionId;
        requestData.access_token = chatbotAccessToken;
      }

      const response = await fetch(targetChatWebhook, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const rawData = await response.json();

      if (rawData.session_id && rawData.access_token) {
        chatbotSessionId = rawData.session_id;
        chatbotAccessToken = rawData.access_token;

        localStorage.setItem('chatbotSessionId', chatbotSessionId);
        localStorage.setItem('chatbotAccessToken', chatbotAccessToken);
      }

      const replyText = extractBotReplyText(rawData);
      removeTypingIndicator();

      if (!replyText) {
        appendChatMessage('bot', translations[currentLang].chatConnectionError, { isError: true });
      } else {
        appendChatMessage('bot', replyText);
      }
    } catch (err) {
      console.error('[Talent + Opportunity Chatbot] Error al conectar con LangGraph:', err);
      removeTypingIndicator();
      appendChatMessage('bot', translations[currentLang].chatConnectionError, { isError: true });
    } finally {
      chatIsWaitingReply = false;
      if (chatbotSendBtn) chatbotSendBtn.disabled = false;
      if (chatbotInput) chatbotInput.focus();
    }
  }

  if (chatbotToggleBtn && chatbotWindow) {
    chatbotToggleBtn.addEventListener('click', () => {
      const isCurrentlyOpen = !chatbotWindow.classList.contains('hidden');
      setChatbotOpen(!isCurrentlyOpen);
    });
  }

  if (chatbotCloseBtn) {
    chatbotCloseBtn.addEventListener('click', () => {
      setChatbotOpen(false);
      if (chatbotToggleBtn) chatbotToggleBtn.focus();
    });
  }

  if (chatbotClearBtn) {
    chatbotClearBtn.addEventListener('click', () => {
      resetChatConversation();
      if (chatbotInput) chatbotInput.focus();
    });
  }

  if (chatbotForm && chatbotInput) {
    chatbotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendChatMessage(chatbotInput.value);
    });

    chatbotInput.addEventListener('input', autoResizeChatInput);

    chatbotInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage(chatbotInput.value);
      }
    });
  }

  if (chatbotSuggestions) {
    chatbotSuggestions.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-chip');
      if (!chip) return;
      sendChatMessage(chip.textContent);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatbotWindow && !chatbotWindow.classList.contains('hidden')) {
      setChatbotOpen(false);
      if (chatbotToggleBtn) chatbotToggleBtn.focus();
    }
  });

  // ==========================================
  // 8. Initial Setup
  // ==========================================
  resetChatConversation();
  updateLanguage(currentLang);
});
