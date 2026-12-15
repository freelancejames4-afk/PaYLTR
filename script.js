/* ==========================================================================
   PayLTR Partner Offer — Configuration, i18n, form handling & UI animations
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
const BOOKING_URL = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BDyl6BbZUue_w6zb0T-70NchiQLkUYSJTHeGV9MMaiSe5fhrflj9ogFi2HsU3upRTceijLjwi';
const GUIDE_URL = 'https://GUIDE_URL';
const PRIVACY_URL = 'https://PRIVACY_URL';
const LINKEDIN_PARTNER_ID = '';
const GA4_ID = '';

(function () {
  'use strict';

  var LANG_STORAGE_KEY = 'payltr_lang';
  var currentLang = 'en';

  var TRANSLATIONS = {
    en: {
      metaTitle: 'PayLTR — Embedded B2B Working Capital for Payment Providers & Platforms',
      metaDescription:
        'You process the payment. Now own what follows. Offer your B2B merchants working capital inside your product without building a lending business.',
      ogTitle: 'PayLTR — Embedded B2B Working Capital for Payment Providers & Platforms',
      ogDescription:
        'Offer your B2B merchants working capital inside your product. A new revenue line, without building a lending business.',
      brandAriaLabel: 'PayLTR home',
      navAriaLabel: 'Page navigation',
      langSwitchAriaLabel: 'Language switch',
      heroVisualAriaLabel:
        'Animated preview showing a payment arriving, a working capital offer appearing, and partner revenue share',
      proofAriaLabel: 'Market evidence',
      decimalSeparator: '.',
      strings: {
        'nav.problem': 'Problem',
        'nav.solution': 'Solution',
        'nav.howItWorks': 'How it works',
        'nav.value': 'Value',
        'header.cta': 'Plan a pilot call',
        'hero.pill': 'For payment providers (PSPs)',
        'hero.headlineLead': 'You process the payment.',
        'hero.headlineAccent': 'Now own what follows.',
        'hero.subhead':
          'Offer your B2B merchants working capital inside your product. A new revenue line, without building a lending business.',
        'hero.ctaPrimary': 'Plan a pilot call',
        'hero.ctaGuide': 'Get the partner guide',
        'hero.trust1': 'Built for Dutch SMEs',
        'hero.trust2': 'Up to EUR 500k',
        'hero.trust3': 'Typical decision in 24 hours',
        'heroBand.problemTitle': 'The problem',
        'heroBand.problem1': 'Margins on payments are thinning',
        'heroBand.problem2': 'Merchants can switch provider with little effort',
        'heroBand.problem3': '25.3% of Dutch invoices were paid late in 2025 (Altares)',
        'heroBand.offerTitle': 'The offer',
        'heroBand.offer1': 'Working capital up to EUR 500k',
        'heroBand.offer2': "Up to 120 days' deferral, no personal guarantee",
        'heroBand.offer3': 'Earn up to 20% revenue share, without building a lending business',
        'card.dashboard': 'Merchant dashboard',
        'card.context': 'Embedded workflow',
        'card.paymentTitle': 'Payment processed',
        'card.paymentMeta': 'B2B merchant settlement',
        'card.paymentBadge': 'Settled',
        'card.offerEyebrow': 'Contextual offer',
        'card.offerDecision': 'Typical decision in 24 hours',
        'card.offerTitle': 'Working capital up to EUR 500k',
        'card.offerSpec1': "Up to 120 days' deferral",
        'card.offerSpec2': 'No personal guarantee',
        'card.revenueTitle': '+ revenue share',
        'card.revenueMeta': "10% to 20% of PayLTR's net revenue",
        'card.revenueBadge': 'Funded',
        'proof.stat1Text':
          '~4% payments revenue growth a year to 2030, against 7% over the past ten years (McKinsey, 2026)',
        'proof.stat2Text': '44% of merchants switched or added a PSP in five years (BCG, 2026)',
        'proof.stat3Text': '25.3% of Dutch invoices paid late in 2025 (Altares)',
        'problem.heading': "Your merchants' problems start after the payment.",
        'problem.card1': 'Margins on payments are thinning',
        'problem.card2': 'Merchants can switch provider with little effort',
        'problem.card3': 'Little help for what follows the payment',
        'problem.card4': 'Payment data sits unused',
        'problem.card5': 'One cash advance does not fit every merchant',
        'solution.heading': 'Turn payment data into financing.',
        'solution.card1Title': 'A new revenue line.',
        'solution.card1Body': "Earn 10% to 20% of PayLTR's net revenue on the loans you source.",
        'solution.card2Title': 'Merchants who stay.',
        'solution.card2Body': 'Help at the moment cash gets tight, inside your product.',
        'solution.card3Title': 'No lending operation.',
        'solution.card3Body': 'PayLTR runs the workflow. A licensed capital partner funds and decides.',
        'solution.product1': "Up to 120 days' deferral",
        'solution.product2': 'Up to EUR 500k',
        'solution.product3': 'No personal guarantee',
        'how.heading': 'Live in three steps.',
        'how.step1Title': 'Integrate once.',
        'how.step1Body': 'Embedded widget or API.',
        'how.step2Title': 'Offer in context.',
        'how.step2Body': 'Merchants see offers based on their own payment data.',
        'how.step3Title': 'Earn on every funded loan.',
        'how.step3Body': 'Paid within 15 days after PayLTR receives the funds.',
        'value.eyebrow': 'What it could be worth',
        'value.heading': 'A platform with 8,000 active SME merchants could earn about EUR 15,700 a year.*',
        'value.cta': 'Plan a pilot call',
        'form.heading': 'Start with a pilot.',
        'form.lead': 'One merchant segment. Agreed metrics. No exclusivity.',
        'form.labelNaam': 'Name',
        'form.labelEmail': 'Work email',
        'form.labelBedrijf': 'Company',
        'form.labelWebsite': 'Website',
        'form.labelPlatformType': 'Platform type',
        'form.labelMerchants': 'Estimated merchants on your platform',
        'form.selectPlaceholder': 'Select an option',
        'form.platformPsp': 'Payment provider (PSP)',
        'form.platformEcom': 'E-commerce platform',
        'form.platformErp': 'Accounting, ERP or WMS',
        'form.platformFintech': 'Fintech or bank',
        'form.platformOther': 'Other',
        'form.merchantsUnder100': 'Under 100',
        'form.merchants100to1k': '100 to 1,000',
        'form.merchants1kto10k': '1,000 to 10,000',
        'form.merchantsOver10k': 'More than 10,000',
        'form.consentPrefix': 'I agree that PayLTR may contact me and process my details in accordance with the ',
        'form.consentLink': 'privacy policy',
        'form.consentSuffix': '.',
        'form.submit': 'Plan a pilot call',
        'form.footnote': '',
        'success.heading': 'Thank you!',
        'success.body':
          'We have received your details. We will contact you within one business day to plan your pilot call.',
        'success.bookingCta': 'Choose a time in the calendar',
        'success.guideCta': 'Get the partner guide',
        'footer.footnote':
          '*Illustrative, not a forecast or guarantee. Assumes an average loan of EUR 7,000, EUR 874 net revenue per funded deal as an example, and 1.5% of merchants funding a loan a year. Sources: McKinsey 2026, BCG 2026, Altares 2026.',
        'footer.disclaimer': 'PayLTR is not a lender. Financing is subject to eligibility and approval.'
      },
      formStatus: {
        submitting: 'Submitting...',
        submitError:
          'Something went wrong while sending your details. Please check your connection and try again.',
        errors: {
          naamRequired: 'Please enter your name.',
          emailRequired: 'Please enter your work email.',
          emailInvalid: 'Please enter a valid work email.',
          bedrijfRequired: 'Please enter your company name.',
          websiteRequired: 'Please enter your website.',
          websiteInvalid: 'Please enter a valid website.',
          platformRequired: 'Please select your platform type.',
          merchantsRequired: 'Please select an estimate.',
          consentRequired: 'Please accept the privacy policy.'
        }
      }
    },
    nl: {
      metaTitle: 'PayLTR — Embedded B2B-werkkapitaal voor betaalproviders & platformen',
      metaDescription:
        'Jij verwerkt de betaling. Nu is wat daarna komt van jou. Bied je zakelijke merchants werkkapitaal aan binnen je eigen product, zonder zelf een kredietbedrijf op te bouwen.',
      ogTitle: 'PayLTR — Embedded B2B-werkkapitaal voor betaalproviders & platformen',
      ogDescription:
        'Bied je zakelijke merchants werkkapitaal aan binnen je eigen product. Een nieuwe inkomstenstroom, zonder zelf een kredietbedrijf op te bouwen.',
      brandAriaLabel: 'PayLTR startpagina',
      navAriaLabel: 'Paginanavigatie',
      langSwitchAriaLabel: 'Taalkeuze',
      heroVisualAriaLabel:
        'Geanimeerd voorbeeld van een verwerkte betaling, een werkkapitaalaanbod en partner revenue share',
      proofAriaLabel: 'Marktcijfers',
      decimalSeparator: ',',
      strings: {
        'nav.problem': 'Probleem',
        'nav.solution': 'Oplossing',
        'nav.howItWorks': 'Zo werkt het',
        'nav.value': 'Waarde',
        'header.cta': 'Plan een pilotgesprek',
        'hero.pill': "Voor betaalproviders (PSP's)",
        'hero.headlineLead': 'Jij verwerkt de betaling.',
        'hero.headlineAccent': 'Nu is wat daarna komt van jou.',
        'hero.subhead':
          'Bied je zakelijke merchants werkkapitaal aan binnen je eigen product. Een nieuwe inkomstenstroom, zonder zelf een kredietbedrijf op te bouwen.',
        'hero.ctaPrimary': 'Plan een pilotgesprek',
        'hero.ctaGuide': 'Download de partnergids',
        'hero.trust1': 'Gebouwd voor het Nederlandse mkb',
        'hero.trust2': 'Tot EUR 500k',
        'hero.trust3': 'Meestal binnen 24 uur een besluit',
        'heroBand.problemTitle': 'Het probleem',
        'heroBand.problem1': 'De marges op betalingen worden dunner',
        'heroBand.problem2': 'Merchants stappen met weinig moeite over naar een andere aanbieder',
        'heroBand.problem3': '25,3% van de Nederlandse facturen werd in 2025 te laat betaald (Altares)',
        'heroBand.offerTitle': 'Het aanbod',
        'heroBand.offer1': 'Werkkapitaal tot EUR 500k',
        'heroBand.offer2': 'Tot 120 dagen uitstel, geen persoonlijke garantie',
        'heroBand.offer3': 'Verdien tot 20% revenue share, zonder zelf een kredietbedrijf op te bouwen',
        'card.dashboard': 'Merchant dashboard',
        'card.context': 'Ingebouwde workflow',
        'card.paymentTitle': 'Betaling verwerkt',
        'card.paymentMeta': 'Zakelijke merchanttransactie',
        'card.paymentBadge': 'Verwerkt',
        'card.offerEyebrow': 'Contextueel aanbod',
        'card.offerDecision': 'Meestal binnen 24 uur',
        'card.offerTitle': 'Werkkapitaal tot EUR 500k',
        'card.offerSpec1': 'Tot 120 dagen uitstel',
        'card.offerSpec2': 'Geen persoonlijke garantie',
        'card.revenueTitle': '+ revenue share',
        'card.revenueMeta': 'tot 20% revenue share op de leningen die jij aanbrengt',
        'card.revenueBadge': 'Gefinancierd',
        'proof.stat1Text':
          '~4% groei van betaalomzet per jaar tot 2030, tegenover 7% in de afgelopen tien jaar (McKinsey, 2026)',
        'proof.stat2Text':
          '44% van de merchants wisselde van PSP of voegde er een toe in vijf jaar tijd (BCG, 2026)',
        'proof.stat3Text': '25,3% van de Nederlandse facturen werd te laat betaald in 2025 (Altares)',
        'problem.heading': 'De problemen van je merchants beginnen ná de betaling.',
        'problem.card1': 'De marges op betalingen worden kleiner',
        'problem.card2': 'Merchants stappen met weinig moeite over naar een andere aanbieder',
        'problem.card3': 'Weinig hulp voor wat er ná de betaling komt',
        'problem.card4': 'Betaaldata blijven onbenut',
        'problem.card5': 'Eén type voorschot past niet bij elke merchant',
        'solution.heading': 'Maak van betaaldata financiering.',
        'solution.card1Title': 'Een nieuwe inkomstenstroom.',
        'solution.card1Body': "Verdien 10% tot 20% van PayLTR's netto-omzet op de leningen die jij aanbrengt.",
        'solution.card2Title': 'Merchants die blijven.',
        'solution.card2Body': 'Help op het moment dat de kas krap wordt, binnen je eigen product.',
        'solution.card3Title': 'Geen kredietbedrijf nodig.',
        'solution.card3Body':
          'PayLTR regelt het proces. Een gelicentieerde financieringspartner financiert en beslist.',
        'solution.product1': 'Tot 120 dagen uitstel',
        'solution.product2': 'Tot EUR 500k',
        'solution.product3': 'Geen persoonlijke garantie',
        'how.heading': 'In drie stappen live.',
        'how.step1Title': 'Eén keer integreren.',
        'how.step1Body': 'Ingebouwde widget of API.',
        'how.step2Title': 'Aanbieden in context.',
        'how.step2Body': 'Merchants zien aanbiedingen op basis van hun eigen betaaldata.',
        'how.step3Title': 'Verdienen op elke gefinancierde lening.',
        'how.step3Body': 'Uitbetaald binnen 15 dagen nadat PayLTR de gelden ontvangt.',
        'value.eyebrow': 'Wat het kan opleveren',
        'value.heading': 'Een platform met 8.000 actieve mkb-merchants kan ongeveer EUR 15.700 per jaar verdienen.*',
        'value.cta': 'Plan een pilotgesprek',
        'form.heading': 'Begin met een pilot.',
        'form.lead': 'Eén merchantsegment. Afgesproken meetpunten. Geen exclusiviteit.',
        'form.labelNaam': 'Naam',
        'form.labelEmail': 'Zakelijk e-mailadres',
        'form.labelBedrijf': 'Bedrijf',
        'form.labelWebsite': 'Website',
        'form.labelPlatformType': 'Type platform',
        'form.labelMerchants': 'Geschat aantal merchants op je platform',
        'form.selectPlaceholder': 'Kies een optie',
        'form.platformPsp': 'Payment provider (PSP)',
        'form.platformEcom': 'E-commerceplatform',
        'form.platformErp': 'Boekhoud-, ERP- of WMS-software',
        'form.platformFintech': 'Fintech of bank',
        'form.platformOther': 'Anders',
        'form.merchantsUnder100': 'Minder dan 100',
        'form.merchants100to1k': '100 tot 1.000',
        'form.merchants1kto10k': '1.000 tot 10.000',
        'form.merchantsOver10k': 'Meer dan 10.000',
        'form.consentPrefix': 'Ik ga ermee akkoord dat PayLTR contact met mij opneemt en mijn gegevens verwerkt volgens het ',
        'form.consentLink': 'privacybeleid',
        'form.consentSuffix': '.',
        'form.submit': 'Plan een pilotgesprek',
        'form.footnote': 'Afmelden kan altijd.',
        'success.heading': 'Bedankt!',
        'success.body':
          'We hebben je gegevens ontvangen. We nemen binnen één werkdag contact met je op om het pilotgesprek in te plannen.',
        'success.bookingCta': 'Kies een moment in de agenda',
        'success.guideCta': 'Download de partnergids',
        'footer.footnote':
          '*Ter illustratie, geen prognose of garantie. Gaat uit van een gemiddelde lening van EUR 7.000, EUR 874 netto-omzet per gefinancierde deal als voorbeeld en 1,5% van de merchants die per jaar een lening afsluit. Bronnen: McKinsey 2026, BCG 2026, Altares 2026.',
        'footer.disclaimer':
          'PayLTR is geen kredietverstrekker. Financiering is onder voorbehoud van beoordeling en goedkeuring.'
      },
      formStatus: {
        submitting: 'Bezig met versturen...',
        submitError:
          'Er ging iets mis bij het versturen van je gegevens. Controleer je verbinding en probeer het opnieuw.',
        errors: {
          naamRequired: 'Vul je naam in.',
          emailRequired: 'Vul je zakelijke e-mailadres in.',
          emailInvalid: 'Vul een geldig zakelijk e-mailadres in.',
          bedrijfRequired: 'Vul je bedrijfsnaam in.',
          websiteRequired: 'Vul je website in.',
          websiteInvalid: 'Vul een geldige website in.',
          platformRequired: 'Kies je type platform.',
          merchantsRequired: 'Maak een schatting.',
          consentRequired: 'Ga akkoord met het privacybeleid.'
        }
      }
    }
  };

  var activeErrorKeys = {};
  var hasSubmitBannerError = false;
  var isSubmittingState = false;

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isConfiguredValue(value, placeholderToken) {
    if (!value || typeof value !== 'string') return false;
    var trimmed = value.trim();
    if (!trimmed) return false;
    if (placeholderToken && trimmed.indexOf(placeholderToken) !== -1) return false;
    if (trimmed.indexOf('PASTE_') !== -1) return false;
    return true;
  }

  function isRealWebUrl(value, placeholderToken) {
    if (!isConfiguredValue(value, placeholderToken)) return false;
    return /^https?:\/\/.+/i.test(value.trim());
  }

  function runSafe(fn) {
    try {
      fn();
    } catch (err) {
      if (window.console && typeof window.console.error === 'function') {
        window.console.error(err);
      }
    }
  }

  function readStoredLang() {
    try {
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'nl' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    return null;
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var paramLang = (params.get('lang') || '').trim().toLowerCase();
    if (paramLang === 'nl' || paramLang === 'en') {
      writeStoredLang(paramLang);
      return paramLang;
    }

    var savedLang = readStoredLang();
    if (savedLang) {
      return savedLang;
    }

    var browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    return browserLang.indexOf('nl') === 0 ? 'nl' : 'en';
  }

  function formatStatValue(el, val) {
    var prefix = el.getAttribute('data-count-prefix') || '';
    var suffix = el.getAttribute('data-count-suffix') || '';
    var decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
    var formatted = val.toFixed(decimals);
    var sep = TRANSLATIONS[currentLang].decimalSeparator || '.';
    if (sep !== '.') {
      formatted = formatted.replace('.', sep);
    }
    return prefix + formatted + suffix;
  }

  function refreshStaticStats() {
    var stats = document.querySelectorAll('.proof-stat[data-count-to]');
    stats.forEach(function (el) {
      if (el.getAttribute('data-animated') === 'true' || prefersReducedMotion) {
        var target = parseFloat(el.getAttribute('data-count-to') || '0');
        el.textContent = formatStatValue(el, target);
      } else {
        // Also update pre-animation initial text so locale punctuation matches immediately
        var initialTarget = parseFloat(el.getAttribute('data-count-to') || '0');
        el.textContent = formatStatValue(el, initialTarget);
      }
    });
  }

  function applyLanguage(lang, persistChoice) {
    if (lang !== 'nl' && lang !== 'en') return;
    currentLang = lang;

    if (persistChoice) {
      writeStoredLang(lang);
    }

    var dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict.metaTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.metaDescription);

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.ogTitle);

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.ogDescription);

    var brandLink = document.querySelector('.brand-link');
    if (brandLink) brandLink.setAttribute('aria-label', dict.brandAriaLabel);

    var siteNav = document.querySelector('.site-nav');
    if (siteNav) siteNav.setAttribute('aria-label', dict.navAriaLabel);

    var langSwitch = document.querySelector('.lang-switch');
    if (langSwitch) langSwitch.setAttribute('aria-label', dict.langSwitchAriaLabel);

    var heroVisual = document.getElementById('hero-visual');
    if (heroVisual) heroVisual.setAttribute('aria-label', dict.heroVisualAriaLabel);

    var proofSection = document.getElementById('proof');
    if (proofSection) proofSection.setAttribute('aria-label', dict.proofAriaLabel);

    // Update all data-i18n elements safely via textContent (never innerHTML)
    var i18nElements = document.querySelectorAll('[data-i18n]');
    i18nElements.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key || !Object.prototype.hasOwnProperty.call(dict.strings, key)) return;
      el.textContent = dict.strings[key];
    });

    // Toggle footnote below form submit button (shown in NL, hidden in EN)
    var formFootnote = document.getElementById('form-footnote');
    if (formFootnote) {
      var footnoteText = dict.strings['form.footnote'] || '';
      formFootnote.textContent = footnoteText;
      formFootnote.hidden = !footnoteText;
    }

    // Update active state on NL | EN buttons
    var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    langButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    // Keep submit button text synchronized if currently submitting
    var submitBtn = document.getElementById('submit-btn');
    if (submitBtn && isSubmittingState) {
      submitBtn.textContent = dict.formStatus.submitting;
    }

    // Re-translate any active field validation messages & error banner
    Object.keys(activeErrorKeys).forEach(function (fieldId) {
      var errKey = activeErrorKeys[fieldId];
      if (errKey && dict.formStatus.errors[errKey]) {
        var errorEl = document.getElementById(fieldId + '-error');
        if (errorEl) errorEl.textContent = dict.formStatus.errors[errKey];
      }
    });

    var errorBanner = document.getElementById('form-error-banner');
    if (errorBanner && hasSubmitBannerError) {
      errorBanner.textContent = dict.formStatus.submitError;
    }

    refreshStaticStats();
  }

  function initLanguageSwitcher() {
    var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-lang');
        if (nextLang && nextLang !== currentLang) {
          applyLanguage(nextLang, true);
        }
      });
    });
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
        event_label: 'payltr_offer',
        language: currentLang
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

  // Sticky header backdrop on scroll
  function initStickyHeaderCta() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      var scrolled = window.scrollY > 24;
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

    function animateStat(el) {
      var target = parseFloat(el.getAttribute('data-count-to') || '0');
      if (prefersReducedMotion) {
        el.setAttribute('data-animated', 'true');
        el.textContent = formatStatValue(el, target);
        return;
      }

      var duration = 900;
      var start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatStatValue(el, target * eased);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.setAttribute('data-animated', 'true');
          el.textContent = formatStatValue(el, target);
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

  function setFieldError(fieldId, errorKey) {
    var input = document.getElementById(fieldId);
    var errorEl = document.getElementById(fieldId + '-error');
    if (!input || !errorEl) return;

    var group = input.closest('.field-group');
    if (errorKey) {
      var message = TRANSLATIONS[currentLang].formStatus.errors[errorKey] || '';
      activeErrorKeys[fieldId] = errorKey;
      if (group) group.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      delete activeErrorKeys[fieldId];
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

    function fail(fieldId, errorKey) {
      setFieldError(fieldId, errorKey);
      if (!firstInvalidField) {
        firstInvalidField = document.getElementById(fieldId);
      }
      valid = false;
    }

    var naamEl = document.getElementById('naam');
    if (!naamEl || !naamEl.value.trim()) {
      fail('naam', 'naamRequired');
    } else {
      setFieldError('naam', '');
    }

    var emailEl = document.getElementById('email');
    var emailVal = emailEl ? emailEl.value.trim() : '';
    if (!emailVal) {
      fail('email', 'emailRequired');
    } else if (!isValidEmail(emailVal)) {
      fail('email', 'emailInvalid');
    } else {
      setFieldError('email', '');
    }

    var bedrijfEl = document.getElementById('bedrijf');
    if (!bedrijfEl || !bedrijfEl.value.trim()) {
      fail('bedrijf', 'bedrijfRequired');
    } else {
      setFieldError('bedrijf', '');
    }

    var websiteEl = document.getElementById('website');
    var websiteVal = websiteEl ? websiteEl.value.trim() : '';
    if (!websiteVal) {
      fail('website', 'websiteRequired');
    } else if (!isValidWebsite(websiteVal)) {
      fail('website', 'websiteInvalid');
    } else {
      setFieldError('website', '');
    }

    var typePlatformEl = document.getElementById('type_platform');
    if (!typePlatformEl || !typePlatformEl.value) {
      fail('type_platform', 'platformRequired');
    } else {
      setFieldError('type_platform', '');
    }

    var aantalKlantenEl = document.getElementById('aantal_klanten');
    if (!aantalKlantenEl || !aantalKlantenEl.value) {
      fail('aantal_klanten', 'merchantsRequired');
    } else {
      setFieldError('aantal_klanten', '');
    }

    var akkoordEl = document.getElementById('akkoord');
    if (!akkoordEl || !akkoordEl.checked) {
      fail('akkoord', 'consentRequired');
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
      taal: currentLang,
      timestamp: new Date().toISOString(),
      source: 'payltr.eu/offer'
    };
  }

  function showSuccessState(form, successPanel) {
    form.hidden = true;
    successPanel.hidden = false;
    runSafe(updateConditionalLinks);
    runSafe(trackConversion);
  }

  function initForm() {
    var form = document.getElementById('partner-form');
    var submitBtn = document.getElementById('submit-btn');
    var errorBanner = document.getElementById('form-error-banner');
    var successPanel = document.getElementById('form-success');

    if (!form || !submitBtn || !errorBanner || !successPanel) return;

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

      if (isSubmittingState) return;

      hasSubmitBannerError = false;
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

      isSubmittingState = true;
      submitBtn.disabled = true;
      submitBtn.textContent = TRANSLATIONS[currentLang].formStatus.submitting;

      var payload = buildPayload(form);

      if (!isConfiguredValue(N8N_WEBHOOK_URL, 'N8N_WEBHOOK_URL')) {
        window.setTimeout(function () {
          isSubmittingState = false;
          submitBtn.disabled = false;
          submitBtn.textContent = TRANSLATIONS[currentLang].strings['form.submit'];
          showSuccessState(form, successPanel);
        }, 250);
        return;
      }

      function postJsonWebhook(url, bodyPayload) {
        return fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bodyPayload)
        }).then(function (response) {
          if (!response.ok) {
            var httpErr = new Error('HTTP ' + response.status);
            httpErr.isHttpError = true;
            throw httpErr;
          }
          return response;
        });
      }

      function postFormFallbackWebhook(url, bodyPayload) {
        var params = new URLSearchParams();
        Object.keys(bodyPayload).forEach(function (key) {
          var val = bodyPayload[key];
          params.append(key, val === undefined || val === null ? '' : String(val));
        });
        return fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
          },
          body: params.toString()
        });
      }

      postJsonWebhook(N8N_WEBHOOK_URL, payload)
        .catch(function (err) {
          if (err && err.isHttpError) {
            throw err;
          }
          return postFormFallbackWebhook(N8N_WEBHOOK_URL, payload);
        })
        .then(function () {
          showSuccessState(form, successPanel);
        })
        .catch(function () {
          hasSubmitBannerError = true;
          errorBanner.textContent = TRANSLATIONS[currentLang].formStatus.submitError;
          errorBanner.hidden = false;
        })
        .finally(function () {
          isSubmittingState = false;
          submitBtn.disabled = false;
          submitBtn.textContent = TRANSLATIONS[currentLang].strings['form.submit'];
        });
    });
  }

  function bootstrap() {
    runSafe(initForm);
    runSafe(initLanguageSwitcher);
    runSafe(function () {
      var initialLang = detectInitialLang();
      applyLanguage(initialLang, false);
    });
    runSafe(updateConditionalLinks);
    runSafe(populateHiddenTrackingFields);
    runSafe(initAnalytics);
    runSafe(initStickyHeaderCta);
    runSafe(initScrollAnimations);
    runSafe(initCountUp);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
