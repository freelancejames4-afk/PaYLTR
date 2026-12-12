/* ==========================================================================
   PayLTR Partneraanbod — Configuratie & formulierafhandeling (vanilla JS)
   ========================================================================== */

/*
 * Vul onderstaande tijdelijke waarden in vóór livegang:
 * - N8N_WEBHOOK_URL: De volledige URL van je n8n-webhook (bijv. https://n8n.jouwdomein.nl/webhook/...)
 * - BOOKING_URL: De Google Meet boekingslink waar partners direct een moment kiezen
 * - PRIVACY_URL: De URL van het PayLTR-privacybeleid
 * - LINKEDIN_PARTNER_ID: LinkedIn Insight Tag Partner ID (laat leeg tot live)
 * - GA4_ID: Google Analytics 4 Measurement ID (bijv. G-XXXXXXXXXX, laat leeg tot live)
 */
const N8N_WEBHOOK_URL = 'https://paltr.app.n8n.cloud/webhook/payltr-offer-lead';
const BOOKING_URL = 'https://BOOKING_URL';
const PRIVACY_URL = 'https://PRIVACY_URL';
const LINKEDIN_PARTNER_ID = '';
const GA4_ID = '';

(function () {
  'use strict';

  function isConfiguredValue(value, placeholderToken) {
    if (!value || typeof value !== 'string') return false;
    var trimmed = value.trim();
    if (!trimmed) return false;
    if (placeholderToken && trimmed.indexOf(placeholderToken) !== -1) return false;
    return true;
  }

  function isRealWebUrl(value, placeholderToken) {
    if (!isConfiguredValue(value, placeholderToken)) return false;
    return /^https?:\/\/.+/i.test(value.trim());
  }

  // Tracking-snippets activeren zodra de ID's zijn ingevuld
  function initAnalytics() {
    if (isConfiguredValue(GA4_ID, 'GA4_ID')) {
      var gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID.trim());
      document.head.appendChild(gaScript);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID.trim());
    }

    if (isConfiguredValue(LINKEDIN_PARTNER_ID, 'LINKEDIN_PARTNER_ID')) {
      window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
      window._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID.trim());

      var liScript = document.createElement('script');
      liScript.async = true;
      liScript.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
      document.head.appendChild(liScript);
    }
  }

  function trackConversion() {
    if (typeof window.gtag === 'function' && isConfiguredValue(GA4_ID, 'GA4_ID')) {
      window.gtag('event', 'generate_lead', {
        event_category: 'partnergesprek',
        event_label: 'payltr_offer'
      });
    }
    if (typeof window.lintrk === 'function' && isConfiguredValue(LINKEDIN_PARTNER_ID, 'LINKEDIN_PARTNER_ID')) {
      window.lintrk('track', { conversion_id: LINKEDIN_PARTNER_ID.trim() });
    }
  }

  function populateHiddenTrackingFields() {
    var params = new URLSearchParams(window.location.search);
    var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

    utmKeys.forEach(function (key) {
      var input = document.getElementById(key);
      if (input) {
        input.value = params.get(key) || '';
      }
    });

    var pageUrlInput = document.getElementById('page_url');
    if (pageUrlInput) {
      pageUrlInput.value = window.location.href;
    }
  }

  function updateBookingSection() {
    var bookingContainer = document.getElementById('booking-container');
    var bookingLink = document.getElementById('booking-link');
    var hasBookingUrl = isRealWebUrl(BOOKING_URL, 'BOOKING_URL');

    if (bookingContainer) {
      bookingContainer.hidden = !hasBookingUrl;
    }
    if (bookingLink && hasBookingUrl) {
      bookingLink.href = BOOKING_URL.trim();
    }
  }

  function bindPlaceholderLinks() {
    var privacyLink = document.getElementById('privacy-link');
    if (privacyLink && isRealWebUrl(PRIVACY_URL, 'PRIVACY_URL')) {
      privacyLink.href = PRIVACY_URL.trim();
    }

    updateBookingSection();
  }

  function setFieldError(fieldId, message) {
    var input = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + '-error');
    if (!input || !errorEl) return;

    var group = input.closest('.field-group');
    if (message) {
      if (group) group.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      if (group) group.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function validateForm() {
    var valid = true;
    var firstInvalidField = null;

    function fail(fieldId, message) {
      setFieldError(fieldId, message);
      if (!firstInvalidField) {
        firstInvalidField = document.getElementById(fieldId);
      }
      valid = false;
    }

    var requiredTextFields = [
      { id: 'voornaam', message: 'Vul je voornaam in.' },
      { id: 'achternaam', message: 'Vul je achternaam in.' },
      { id: 'bedrijf', message: 'Vul de naam van je bedrijf in.' },
      { id: 'functie', message: 'Vul je functie in.' }
    ];

    requiredTextFields.forEach(function (field) {
      var el = document.getElementById(field.id);
      if (!el || !el.value.trim()) {
        fail(field.id, field.message);
      } else {
        setFieldError(field.id, '');
      }
    });

    var emailEl = document.getElementById('email');
    var emailVal = emailEl ? emailEl.value.trim() : '';
    if (!emailVal) {
      fail('email', 'Vul je zakelijke e-mailadres in.');
    } else if (!isValidEmail(emailVal)) {
      fail('email', 'Vul een geldig zakelijk e-mailadres in.');
    } else {
      setFieldError('email', '');
    }

    var typePlatformEl = document.getElementById('type_platform');
    if (!typePlatformEl || !typePlatformEl.value) {
      fail('type_platform', 'Kies welk type platform bij jullie past.');
    } else {
      setFieldError('type_platform', '');
    }

    var aantalKlantenEl = document.getElementById('aantal_klanten');
    if (!aantalKlantenEl || !aantalKlantenEl.value) {
      fail('aantal_klanten', 'Kies het aantal zakelijke klanten.');
    } else {
      setFieldError('aantal_klanten', '');
    }

    var akkoordEl = document.getElementById('akkoord');
    if (!akkoordEl || !akkoordEl.checked) {
      fail('akkoord', 'Geef aan dat je akkoord gaat met het contact en de verwerking.');
    } else {
      setFieldError('akkoord', '');
    }

    if (firstInvalidField) {
      firstInvalidField.focus();
    }

    return valid;
  }

  function buildPayload(form) {
    var formData = new FormData(form);
    return {
      voornaam: (formData.get('voornaam') || '').toString().trim(),
      achternaam: (formData.get('achternaam') || '').toString().trim(),
      email: (formData.get('email') || '').toString().trim(),
      bedrijf: (formData.get('bedrijf') || '').toString().trim(),
      functie: (formData.get('functie') || '').toString().trim(),
      type_platform: (formData.get('type_platform') || '').toString(),
      aantal_klanten: (formData.get('aantal_klanten') || '').toString(),
      interesse_in: (formData.get('interesse_in') || '').toString(),
      akkoord: Boolean(formData.get('akkoord')),
      utm_source: (formData.get('utm_source') || '').toString(),
      utm_medium: (formData.get('utm_medium') || '').toString(),
      utm_campaign: (formData.get('utm_campaign') || '').toString(),
      utm_content: (formData.get('utm_content') || '').toString(),
      page_url: (formData.get('page_url') || '').toString(),
      timestamp: new Date().toISOString(),
      source: 'payltr.eu/offer'
    };
  }

  function showSuccessState(form, successPanel) {
    form.hidden = true;
    successPanel.hidden = false;
    trackConversion();
    updateBookingSection();
  }

  function initForm() {
    var form = document.getElementById('partner-form');
    var submitBtn = document.getElementById('submit-btn');
    var errorBanner = document.getElementById('form-error-banner');
    var successPanel = document.getElementById('form-success');

    if (!form || !submitBtn || !errorBanner || !successPanel) return;

    var isSubmitting = false;

    var liveFieldIds = [
      'voornaam',
      'achternaam',
      'email',
      'bedrijf',
      'functie',
      'type_platform',
      'aantal_klanten',
      'akkoord'
    ];

    liveFieldIds.forEach(function (fieldId) {
      var el = document.getElementById(fieldId);
      if (!el) return;
      var eventName = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(eventName, function () {
        var group = el.closest('.field-group');
        if (group && group.classList.contains('has-error')) {
          setFieldError(fieldId, '');
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (isSubmitting) return;

      errorBanner.hidden = true;
      errorBanner.textContent = '';

      // Honeypot-controle: als een bot het verborgen veld invult, negeren zonder melding
      var honeypot = document.getElementById('website');
      if (honeypot && honeypot.value.trim() !== '') {
        showSuccessState(form, successPanel);
        return;
      }

      if (!validateForm()) {
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Bezig met versturen...';

      var payload = buildPayload(form);

      // Als de webhook-URL nog op de tijdelijke placeholder staat, testen we zonder console-netwerkfout
      if (!isConfiguredValue(N8N_WEBHOOK_URL, 'N8N_WEBHOOK_URL')) {
        window.setTimeout(function () {
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = 'Plan een partnergesprek';
          showSuccessState(form, successPanel);
        }, 250);
        return;
      }

      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('HTTP ' + response.status);
          }
          showSuccessState(form, successPanel);
        })
        .catch(function () {
          errorBanner.textContent =
            'Het versturen is helaas niet gelukt. Controleer je internetverbinding en probeer het nog eens.';
          errorBanner.hidden = false;
        })
        .finally(function () {
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = 'Plan een partnergesprek';
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAnalytics();
    populateHiddenTrackingFields();
    bindPlaceholderLinks();
    initForm();
  });
})();
