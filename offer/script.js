/* ==========================================================================
   PayLTR Partner Offer — Configuration, form handling & UI animations
   ========================================================================== */

/*
 * Fill in these values before going live:
 * - N8N_WEBHOOK_URL: Full n8n webhook URL
 * - BOOKING_URL: Google Meet / calendar booking link
 * - GUIDE_URL: Partner guide URL
 * - PRIVACY_URL: PayLTR privacy policy URL
 * - LINKEDIN_PARTNER_ID: LinkedIn Insight Tag Partner ID (leave empty until live)
 * - GA4_ID: Google Analytics 4 Measurement ID (leave empty until live)
 */
const N8N_WEBHOOK_URL = 'https://paltr.app.n8n.cloud/webhook/payltr-offer-lead';
const BOOKING_URL = 'https://BOOKING_URL';
const GUIDE_URL = 'https://GUIDE_URL';
const PRIVACY_URL = 'https://PRIVACY_URL';
const LINKEDIN_PARTNER_ID = '';
const GA4_ID = '';

(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // Tracking snippets (remain inactive until IDs are filled in)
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
        event_category: 'pilot_call',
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

  function updateConditionalLinks() {
    var privacyLink = document.getElementById('privacy-link');
    if (privacyLink && isRealWebUrl(PRIVACY_URL, 'PRIVACY_URL')) {
      privacyLink.href = PRIVACY_URL.trim();
    }

    var hasGuideUrl = isRealWebUrl(GUIDE_URL, 'GUIDE_URL');
    var heroGuideLink = document.getElementById('hero-guide-link');
    if (heroGuideLink) {
      heroGuideLink.hidden = !hasGuideUrl;
      if (hasGuideUrl) {
        heroGuideLink.href = GUIDE_URL.trim();
      }
    }

    var hasBookingUrl = isRealWebUrl(BOOKING_URL, 'BOOKING_URL');
    var bookingLink = document.getElementById('booking-link');
    var successGuideLink = document.getElementById('success-guide-link');
    var successLinks = document.getElementById('success-links');

    if (bookingLink) {
      bookingLink.hidden = !hasBookingUrl;
      if (hasBookingUrl) {
        bookingLink.href = BOOKING_URL.trim();
      }
    }

    if (successGuideLink) {
      successGuideLink.hidden = !hasGuideUrl;
      if (hasGuideUrl) {
        successGuideLink.href = GUIDE_URL.trim();
      }
    }

    if (successLinks) {
      successLinks.hidden = !(hasBookingUrl || hasGuideUrl);
    }
  }

  // Sticky header CTA visibility after scrolling past hero CTA
  function initStickyHeaderCta() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      var scrolled = window.scrollY > 180;
      header.classList.toggle('is-scrolled', scrolled);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Fade-up reveals & 3-step progress bar animation
  function initScrollAnimations() {
    var reveals = document.querySelectorAll('.reveal');
    var stepsWrapper = document.getElementById('steps-progress');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
      if (stepsWrapper) {
        stepsWrapper.classList.add('is-active');
      }
      return;
    }

    document.documentElement.classList.add('js-reveal');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });

    if (stepsWrapper) {
      var stepsObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              stepsWrapper.classList.add('is-active');
              stepsObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      stepsObserver.observe(stepsWrapper);
    }
  }

  // Count-up proof bar numbers when visible
  function initCountUp() {
    var stats = document.querySelectorAll('.proof-stat[data-count-to]');
    if (!stats.length) return;

    function formatValue(el, val) {
      var prefix = el.getAttribute('data-count-prefix') || '';
      var suffix = el.getAttribute('data-count-suffix') || '';
      var decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
      return prefix + val.toFixed(decimals) + suffix;
    }

    function animateStat(el) {
      var target = parseFloat(el.getAttribute('data-count-to') || '0');
      if (prefersReducedMotion) {
        el.textContent = formatValue(el, target);
        return;
      }

      var duration = 900;
      var start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatValue(el, target * eased);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatValue(el, target);
        }
      }

      window.requestAnimationFrame(step);
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      stats.forEach(function (el) {
        animateStat(el);
      });
      return;
    }

    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateStat(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    stats.forEach(function (el) {
      countObserver.observe(el);
    });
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

  function isValidWebsite(site) {
    return /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(site);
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

    var naamEl = document.getElementById('naam');
    if (!naamEl || !naamEl.value.trim()) {
      fail('naam', 'Please enter your name.');
    } else {
      setFieldError('naam', '');
    }

    var emailEl = document.getElementById('email');
    var emailVal = emailEl ? emailEl.value.trim() : '';
    if (!emailVal) {
      fail('email', 'Please enter your work email.');
    } else if (!isValidEmail(emailVal)) {
      fail('email', 'Please enter a valid work email.');
    } else {
      setFieldError('email', '');
    }

    var bedrijfEl = document.getElementById('bedrijf');
    if (!bedrijfEl || !bedrijfEl.value.trim()) {
      fail('bedrijf', 'Please enter your company name.');
    } else {
      setFieldError('bedrijf', '');
    }

    var websiteEl = document.getElementById('website');
    var websiteVal = websiteEl ? websiteEl.value.trim() : '';
    if (!websiteVal) {
      fail('website', 'Please enter your website.');
    } else if (!isValidWebsite(websiteVal)) {
      fail('website', 'Please enter a valid website.');
    } else {
      setFieldError('website', '');
    }

    var typePlatformEl = document.getElementById('type_platform');
    if (!typePlatformEl || !typePlatformEl.value) {
      fail('type_platform', 'Please select your platform type.');
    } else {
      setFieldError('type_platform', '');
    }

    var aantalKlantenEl = document.getElementById('aantal_klanten');
    if (!aantalKlantenEl || !aantalKlantenEl.value) {
      fail('aantal_klanten', 'Please select an estimate.');
    } else {
      setFieldError('aantal_klanten', '');
    }

    var akkoordEl = document.getElementById('akkoord');
    if (!akkoordEl || !akkoordEl.checked) {
      fail('akkoord', 'Please accept the privacy policy.');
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
      naam: (formData.get('naam') || '').toString().trim(),
      email: (formData.get('email') || '').toString().trim(),
      bedrijf: (formData.get('bedrijf') || '').toString().trim(),
      website: (formData.get('website') || '').toString().trim(),
      type_platform: (formData.get('type_platform') || '').toString(),
      aantal_klanten: (formData.get('aantal_klanten') || '').toString(),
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
    updateConditionalLinks();
  }

  function initForm() {
    var form = document.getElementById('partner-form');
    var submitBtn = document.getElementById('submit-btn');
    var errorBanner = document.getElementById('form-error-banner');
    var successPanel = document.getElementById('form-success');

    if (!form || !submitBtn || !errorBanner || !successPanel) return;

    var isSubmitting = false;

    var liveFieldIds = [
      'naam',
      'email',
      'bedrijf',
      'website',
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

      // Separate honeypot spam check
      var honeypot = document.getElementById('hp_company_url');
      if (honeypot && honeypot.value.trim() !== '') {
        showSuccessState(form, successPanel);
        return;
      }

      if (!validateForm()) {
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      var payload = buildPayload(form);

      if (!isConfiguredValue(N8N_WEBHOOK_URL, 'N8N_WEBHOOK_URL')) {
        window.setTimeout(function () {
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = 'Plan a pilot call';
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
            'Something went wrong while sending your details. Please check your connection and try again.';
          errorBanner.hidden = false;
        })
        .finally(function () {
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.textContent = 'Plan a pilot call';
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAnalytics();
    populateHiddenTrackingFields();
    updateConditionalLinks();
    initStickyHeaderCta();
    initScrollAnimations();
    initCountUp();
    initForm();
  });
})();
