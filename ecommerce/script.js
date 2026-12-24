/* ==========================================================================
   PayLTR E-commerce Partner — Configuration, i18n, form handling & UI animations
   ========================================================================== */

/*
 * Fill in these values before going live:
 * - N8N_WEBHOOK_URL: Full n8n webhook URL
 * - BOOKING_URL: Google Meet / calendar booking link
 * - GUIDE_URL: Partner guide URL
 * - PRIVACY_URL: PayLTR privacy policy URL
 * - COOKIE_URL: PayLTR cookie policy URL
 * - LINKEDIN_PARTNER_ID: LinkedIn Insight Tag Partner ID (leave empty until live)
 * - GA4_ID: Google Analytics 4 Measurement ID (leave empty until live)
 */
const N8N_WEBHOOK_URL = 'https://n8n-production-36bf0e29.up.railway.app/webhook/payltr-offer-lead';
const BOOKING_URL = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BDyl6BbZUue_w6zb0T-70NchiQLkUYSJTHeGV9MMaiSe5fhrflj9ogFi2HsU3upRTceijLjwi';
const GUIDE_URL = './guide.pdf';
const PRIVACY_URL = 'https://payltr.eu/privacybeleid/';
const COOKIE_URL = 'https://payltr.eu/cookiebeleid/';
const LINKEDIN_PARTNER_ID = '';
const GA4_ID = 'G-RN2531S9RY';

(function () {
  'use strict';

  var LANG_STORAGE_KEY = 'payltr_ecom_lang';
  var currentLang = 'en';

  var TRANSLATIONS = {
    en: {
      metaTitle: 'PayLTR | Embedded Financing for E-commerce Platforms',
      metaDescription:
        'European e-commerce generated €911 billion in B2C turnover in 2025, forecast to reach €961 billion in 2026. PayLTR provides embedded working capital and financial intelligence for e-commerce platforms.',
      ogTitle: 'PayLTR | Embedded Financing for E-commerce Platforms',
      ogDescription:
        'Give merchants more ways to finance growth through embedded working capital, flexible repayment structures, AI-powered credit assessment and financial intelligence.',
      brandAriaLabel: 'PayLTR home',
      navAriaLabel: 'Page navigation',
      langSwitchAriaLabel: 'Language switch',
      cookieDialogAriaLabel: 'Cookie preferences',
      decimalSeparator: '.',
      strings: {
        'nav.opportunity': 'Financing gap',
        'nav.limitations': 'Limitations',
        'nav.solution': 'Solution',
        'nav.value': 'Revenue',
        'header.cta': 'Plan a demo',
        'hero.headlineLead': 'Your Merchants Are Growing.',
        'hero.headlineAccent': 'Is Their Financing Keeping Up?',
        'hero.subhead1':
          'European e-commerce generated €911 billion in B2C turnover in 2025, an increase of 7% year-on-year. The market is forecast to reach €961 billion in 2026.',
        'hero.subhead2':
          'But as commerce expands, so does the need for working capital. Inventory, supplier payments, advertising and expansion often require capital before revenue becomes available.',
        'hero.ctaPrimary': 'Plan a demo',
        'hero.stat1Value': '€911 billion',
        'hero.stat1Label': '2025 · +7% year-on-year',
        'hero.stat2Value': '€961 billion',
        'hero.stat2Label': '2026 forecast',
        'hero.statSource': 'Source: [to be added]',
        'gap.heading': 'Growth creates a financing gap',
        'gap.lead': 'More sales do not always mean more available cash.',
        'gap.intro': 'As merchants grow, they need capital to:',
        'gap.item1': 'Purchase inventory before peak sales periods.',
        'gap.item2': 'Pay suppliers and manage operational costs.',
        'gap.item3': 'Invest in advertising and customer acquisition.',
        'gap.item4': 'Expand into new markets and sales channels.',
        'gap.closing':
          'For platforms supporting thousands of merchants, these financial needs represent an opportunity to deliver more value.',
        'limits.heading': 'Existing financing models have limitations',
        'limits.card1Title': 'Traditional financing',
        'limits.card1Body': 'Traditional financing can involve lengthy processes and extensive documentation.',
        'limits.card2Title': 'Merchant Cash Advances',
        'limits.card2Body':
          'Merchant Cash Advances offer faster access to capital, but revenue-linked repayments can reduce the cash available for operations and reinvestment.',
        'limits.closing':
          'Merchants need financing options that consider their broader financial position, not just sales volume.',
        'solution.heading': 'Give merchants more ways to finance growth',
        'solution.intro1':
          'Embedded financing can help bridge the gap between commercial growth and available working capital.',
        'solution.intro2': 'Through PayLTR, platforms can offer:',
        'solution.card1Title': 'Working capital',
        'solution.card1Body':
          'Financing options to support inventory, suppliers, marketing and expansion.',
        'solution.card2Title': 'Flexible repayment structures',
        'solution.card2Body':
          'Eligible businesses may receive up to 120 days before their first repayment, with repayment terms of 12 or 24 months depending on the product.',
        'solution.card3Title': 'AI-powered credit assessment',
        'solution.card3Body': 'Data-driven assessment based on relevant financial information.',
        'solution.card4Title': 'Financial intelligence',
        'solution.card4Body':
          'Financial insights that help merchants understand their financial position beyond sales figures alone.',
        'value.heading': 'Turn merchant relationships into new revenue opportunities',
        'value.intro1':
          'Embedded financial services create an additional commercial layer for platforms.',
        'value.intro2':
          'Instead of relying exclusively on subscriptions, transaction fees or software revenue, platforms can participate in the value generated through financial services.',
        'value.intro3': 'With a revenue-sharing partnership, this can create:',
        'value.card1Title': 'Additional income',
        'value.card1Body': 'earn an agreed share of qualifying financing revenue.',
        'value.card2Title': 'Higher merchant value',
        'value.card2Body': 'support merchants beyond their core commerce activities.',
        'value.card3Title': 'Stronger retention',
        'value.card3Body': 'build a broader and more relevant platform proposition.',
        'value.card4Title': 'New differentiation',
        'value.card4Body': 'extend commerce capabilities into financial services.',
        'value.closing':
          'The commercial model can scale with merchant adoption and successful financing activity.',
        'form.heading': 'Extend your platform beyond commerce',
        'form.lead1':
          'Your platform already supports how merchants operate and grow. The next opportunity is to support how they finance that growth.',
        'form.lead2':
          'PayLTR provides the embedded financial infrastructure behind that opportunity without requiring your platform to become a lender or build its own lending operation.',
        'form.cta': 'Plan a demo',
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
        'form.agreementPrefix': 'I accept the ',
        'form.agreementLink': 'PayLTR Partner Agreement',
        'form.agreementSuffix': '.',
        'form.submit': 'Plan a demo',
        'form.footnote': '',
        'success.heading': 'Thank you!',
        'success.body':
          'We have received your details. We will contact you within one business day to plan your demo.',
        'success.bookingCta': 'Choose a time in the calendar',
        'footer.brand': 'PayLTR | Embedded Financing & Financial Intelligence Infrastructure · KvK 98830309',
        'footer.privacy': 'Privacy policy',
        'footer.cookiePolicy': 'Cookie policy',
        'footer.contact': 'Contact',
        'footer.linkedin': 'LinkedIn',
        'footer.cookieSettings': 'Cookie settings',
        'footer.disclaimer':
          'PayLTR is not a lender. Financing is provided by financing partners and is subject to eligibility, assessment, approval and applicable terms. Partner revenue is subject to a separate agreement.',
        'cookie.text': 'We use cookies to measure how the page is used and to improve our ads. You choose.',
        'cookie.accept': 'Accept all',
        'cookie.decline': 'Decline all',
        'cookie.privacy': 'Privacy policy',
        'cookie.cookiePolicy': 'Cookie policy'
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
          consentRequired: 'Please accept the privacy policy.',
          agreementRequired: 'Please accept the PayLTR Partner Agreement.'
        }
      }
    },
    nl: {
      metaTitle: 'PayLTR | Embedded Financiering voor E-commerceplatforms',
      metaDescription:
        'Europese e-commerce genereerde €911 miljard B2C-omzet in 2025, met een prognose van €961 miljard in 2026. PayLTR biedt embedded werkkapitaal en financiële intelligentie voor e-commerceplatforms.',
      ogTitle: 'PayLTR | Embedded Financiering voor E-commerceplatforms',
      ogDescription:
        'Geef merchants meer manieren om groei te financieren met embedded werkkapitaal, flexibele terugbetaling, AI-gedreven kredietbeoordeling en financiële intelligentie.',
      brandAriaLabel: 'PayLTR home',
      navAriaLabel: 'Paginanavigatie',
      langSwitchAriaLabel: 'Taalkeuze',
      cookieDialogAriaLabel: 'Cookievoorkeuren',
      decimalSeparator: ',',
      strings: {
        'nav.opportunity': 'Financieringskloof',
        'nav.limitations': 'Beperkingen',
        'nav.solution': 'Oplossing',
        'nav.value': 'Omzet',
        'header.cta': 'Plan een demo',
        'hero.headlineLead': 'Jouw merchants groeien.',
        'hero.headlineAccent': 'Groeit hun financiering mee?',
        'hero.subhead1':
          'Europese e-commerce genereerde in 2025 €911 miljard aan B2C-omzet, een stijging van 7% jaar-op-jaar. Naar verwachting bereikt de markt €961 miljard in 2026.',
        'hero.subhead2':
          'Maar naarmate de handel groeit, groeit ook de behoefte aan werkkapitaal. Voorraad, leveranciersbetalingen, advertenties en uitbreiding vragen vaak om kapitaal voordat de omzet binnenkomt.',
        'hero.ctaPrimary': 'Plan een demo',
        'hero.stat1Value': '€911 miljard',
        'hero.stat1Label': '2025 · +7% jaar-op-jaar',
        'hero.stat2Value': '€961 miljard',
        'hero.stat2Label': 'Prognose 2026',
        'hero.statSource': 'Bron: [nog toe te voegen]',
        'gap.heading': 'Groei creëert een financieringskloof',
        'gap.lead': 'Meer omzet betekent niet altijd meer beschikbaar cash.',
        'gap.intro': 'Terwijl merchants groeien, hebben ze kapitaal nodig om:',
        'gap.item1': 'Voorraad in te kopen voor piekperiodes.',
        'gap.item2': 'Leveranciers te betalen en operationele kosten te beheren.',
        'gap.item3': 'Te investeren in advertenties en klantacquisitie.',
        'gap.item4': 'Uit te breiden naar nieuwe markten en verkoopkanalen.',
        'gap.closing':
          'Voor platforms die duizenden merchants ondersteunen, vormen deze financiële behoeften een kans om meer waarde te leveren.',
        'limits.heading': 'Bestaande financieringsmodellen hebben beperkingen',
        'limits.card1Title': 'Traditionele financiering',
        'limits.card1Body': 'Traditionele financiering kan lange trajecten en uitgebreide documentatie vragen.',
        'limits.card2Title': 'Merchant Cash Advances',
        'limits.card2Body':
          'Merchant Cash Advances bieden sneller toegang tot kapitaal, maar omzetgekoppelde aflossingen kunnen het beschikbare cash voor operaties en herinvesteringen verlagen.',
        'limits.closing':
          'Merchants hebben financieringsopties nodig die kijken naar hun bredere financiële positie, niet alleen naar omzetvolume.',
        'solution.heading': 'Geef merchants meer manieren om groei te financieren',
        'solution.intro1':
          'Embedded financiering helpt de kloof te overbruggen tussen commerciële groei en beschikbaar werkkapitaal.',
        'solution.intro2': 'Via PayLTR kunnen platforms het volgende aanbieden:',
        'solution.card1Title': 'Werkkapitaal',
        'solution.card1Body':
          'Financieringsopties ter ondersteuning van voorraad, leveranciers, marketing en uitbreiding.',
        'solution.card2Title': 'Flexibele terugbetalingsstructuren',
        'solution.card2Body':
          'Geschikte bedrijven kunnen tot 120 dagen krijgen voor hun eerste aflossing, met looptijden van 12 of 24 maanden afhankelijk van het product.',
        'solution.card3Title': 'AI-gedreven kredietbeoordeling',
        'solution.card3Body': 'Datagedreven beoordeling op basis van relevante financiële informatie.',
        'solution.card4Title': 'Financiële intelligentie',
        'solution.card4Body':
          'Financiële inzichten die merchants helpen hun financiële positie te begrijpen, verder dan alleen verkoopcijfers.',
        'value.heading': 'Zet merchantrelaties om in nieuwe omzetkansen',
        'value.intro1':
          'Embedded financiële diensten creëren een extra commerciële laag voor platforms.',
        'value.intro2':
          'In plaats van uitsluitend te leunen op abonnementen, transactiekosten of softwareomzet, kunnen platforms meedelen in de waarde die via financiële diensten ontstaat.',
        'value.intro3': 'Met een revenue-share partnerschap kan dit opleveren:',
        'value.card1Title': 'Extra inkomsten',
        'value.card1Body': 'verdien een afgesproken deel van kwalificerende financieringsomzet.',
        'value.card2Title': 'Hogere merchantwaarde',
        'value.card2Body': 'ondersteun merchants verder dan hun kernactiviteiten in commerce.',
        'value.card3Title': 'Sterkere retentie',
        'value.card3Body': 'bouw aan een bredere en relevantere platformpropositie.',
        'value.card4Title': 'Nieuwe differentiatie',
        'value.card4Body': 'breid commerce-mogelijkheden uit naar financiële diensten.',
        'value.closing':
          'Het commerciële model kan meegroeien met merchantadoptie en succesvolle financieringsactiviteit.',
        'form.heading': 'Breid je platform uit voorbij commerce',
        'form.lead1':
          'Jouw platform ondersteunt al hoe merchants werken en groeien. De volgende kans is om te ondersteunen hoe zij die groei financieren.',
        'form.lead2':
          'PayLTR levert de embedded financiële infrastructuur achter die kans, zonder dat jouw platform zelf kredietverstrekker hoeft te worden of een eigen kredietoperatie hoeft te bouwen.',
        'form.cta': 'Plan een demo',
        'form.labelNaam': 'Naam',
        'form.labelEmail': 'Zakelijk e-mailadres',
        'form.labelBedrijf': 'Bedrijfsnaam',
        'form.labelWebsite': 'Website',
        'form.labelPlatformType': 'Type platform',
        'form.labelMerchants': 'Geschat aantal merchants op je platform',
        'form.selectPlaceholder': 'Maak een keuze',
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
        'form.agreementPrefix': 'Ik accepteer de ',
        'form.agreementLink': 'PayLTR Partnerovereenkomst',
        'form.agreementSuffix': '.',
        'form.submit': 'Plan een demo',
        'form.footnote': 'Afmelden kan altijd.',
        'success.heading': 'Bedankt!',
        'success.body':
          'We hebben je gegevens ontvangen. We nemen binnen één werkdag contact met je op om de demo in te plannen.',
        'success.bookingCta': 'Kies een moment in de agenda',
        'footer.brand': 'PayLTR | Embedded Financing & Financial Intelligence Infrastructure · KvK 98830309',
        'footer.privacy': 'Privacybeleid',
        'footer.cookiePolicy': 'Cookiebeleid',
        'footer.contact': 'Contact',
        'footer.linkedin': 'LinkedIn',
        'footer.cookieSettings': 'Cookie-instellingen',
        'footer.disclaimer':
          'PayLTR is geen kredietverstrekker. Financiering wordt verstrekt door financieringspartners en is onder voorbehoud van geschiktheid, beoordeling, goedkeuring en geldende voorwaarden. Partneromzet is onderworpen aan een afzonderlijke overeenkomst.',
        'cookie.text':
          'We gebruiken cookies om te meten hoe de pagina wordt gebruikt en om onze advertenties te verbeteren. Jij kiest.',
        'cookie.accept': 'Alles accepteren',
        'cookie.decline': 'Alles weigeren',
        'cookie.privacy': 'Privacybeleid',
        'cookie.cookiePolicy': 'Cookiebeleid'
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
          merchantsRequired: 'Maak een inschatting.',
          consentRequired: 'Ga akkoord met het privacybeleid.',
          agreementRequired: 'Accepteer de PayLTR Partnerovereenkomst.'
        }
      }
    }
  };

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var activeErrorKeys = {};
  var hasSubmitBannerError = false;
  var isSubmittingState = false;

  var COOKIE_STORAGE_KEY = 'payltr_cookie_consent';
  var COOKIE_MAX_AGE_MS = 183 * 24 * 60 * 60 * 1000;
  var consentState = null;
  var gaScriptLoaded = false;
  var liScriptLoaded = false;
  var lastCookieTrigger = null;

  function runSafe(fn) {
    try {
      return fn();
    } catch (_err) {
      return undefined;
    }
  }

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
    return /^(https?:\/\/|\/|\.\/).+/i.test(value.trim());
  }

  function readStoredLang() {
    try {
      var val = window.localStorage.getItem(LANG_STORAGE_KEY);
      return val === 'nl' || val === 'en' ? val : null;
    } catch (_err) {
      return null;
    }
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage errors (private mode / blocked storage)
    }
  }

  // English first by default; respects explicit ?lang= or saved user switch
  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var paramLang = (params.get('lang') || '').toLowerCase();
    if (paramLang === 'nl' || paramLang === 'en') {
      writeStoredLang(paramLang);
      return paramLang;
    }

    var savedLang = readStoredLang();
    if (savedLang) {
      return savedLang;
    }

    return 'en';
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

    var cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) cookieBanner.setAttribute('aria-label', dict.cookieDialogAriaLabel);

    var i18nElements = document.querySelectorAll('[data-i18n]');
    i18nElements.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key || !Object.prototype.hasOwnProperty.call(dict.strings, key)) return;
      el.textContent = dict.strings[key];
    });

    var formFootnote = document.getElementById('form-footnote');
    if (formFootnote) {
      var footnoteText = dict.strings['form.footnote'] || '';
      formFootnote.textContent = footnoteText;
      formFootnote.hidden = !footnoteText;
    }

    var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    langButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    var submitBtn = document.getElementById('submit-btn');
    if (submitBtn && isSubmittingState) {
      submitBtn.textContent = dict.formStatus.submitting;
    }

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

  function ensureConsentModeDefault() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  function loadConsentedAnalytics() {
    if (consentState !== 'accepted') return;

    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
    }

    if (!gaScriptLoaded && isConfiguredValue(GA4_ID, 'GA4_ID')) {
      gaScriptLoaded = true;
      var gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID.trim());
      document.head.appendChild(gaScript);

      window.gtag('js', new Date());
      window.gtag('config', GA4_ID.trim());
    }

    if (!liScriptLoaded && isConfiguredValue(LINKEDIN_PARTNER_ID, 'LINKEDIN_PARTNER_ID')) {
      liScriptLoaded = true;
      window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
      window._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID.trim());

      var liScript = document.createElement('script');
      liScript.async = true;
      liScript.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
      document.head.appendChild(liScript);
    }
  }

  function applyDeniedConsent() {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  function readStoredConsent() {
    try {
      var raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || (parsed.choice !== 'accepted' && parsed.choice !== 'declined')) {
        return null;
      }
      if (typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
        window.localStorage.removeItem(COOKIE_STORAGE_KEY);
        return null;
      }
      return parsed.choice;
    } catch (_err) {
      return null;
    }
  }

  function writeStoredConsent(choice) {
    try {
      var record = {
        choice: choice,
        savedAt: Date.now(),
        expiresAt: Date.now() + COOKIE_MAX_AGE_MS
      };
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(record));
    } catch (_err) {
      // Ignore storage errors (private mode / blocked storage)
    }
  }

  function setCookieBannerVisible(visible, shouldFocus) {
    var banner = document.getElementById('cookie-banner');
    if (!banner) return;
    banner.hidden = !visible;
    if (document.body) {
      document.body.classList.toggle('has-cookie-banner', visible);
    }
    if (visible && shouldFocus) {
      var acceptBtn = document.getElementById('cookie-accept-btn');
      if (acceptBtn) acceptBtn.focus();
    }
    if (!visible && lastCookieTrigger && typeof lastCookieTrigger.focus === 'function') {
      var trigger = lastCookieTrigger;
      lastCookieTrigger = null;
      trigger.focus();
    }
  }

  function initCookieConsent() {
    ensureConsentModeDefault();

    consentState = readStoredConsent();
    if (consentState === 'accepted') {
      loadConsentedAnalytics();
    } else if (consentState === 'declined') {
      applyDeniedConsent();
    } else {
      setCookieBannerVisible(true, false);
    }

    var acceptBtn = document.getElementById('cookie-accept-btn');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        runSafe(function () {
          consentState = 'accepted';
          writeStoredConsent('accepted');
          setCookieBannerVisible(false, false);
          loadConsentedAnalytics();
        });
      });
    }

    var declineBtn = document.getElementById('cookie-decline-btn');
    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        runSafe(function () {
          consentState = 'declined';
          writeStoredConsent('declined');
          applyDeniedConsent();
          setCookieBannerVisible(false, false);
        });
      });
    }

    var settingsBtn = document.getElementById('cookie-settings-btn');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', function () {
        runSafe(function () {
          lastCookieTrigger = settingsBtn;
          setCookieBannerVisible(true, true);
        });
      });
    }
  }

  function trackConversion() {
    if (consentState !== 'accepted') return;

    if (typeof window.gtag === 'function' && isConfiguredValue(GA4_ID, 'GA4_ID')) {
      window.gtag('event', 'generate_lead', {
        event_category: 'partner_form',
        language: currentLang,
        segment: 'ecommerce'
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

    var segmentInput = document.getElementById('segment');
    if (segmentInput) {
      segmentInput.value = 'ecommerce';
    }
  }

  function updateConditionalLinks() {
    var hasPrivacyUrl = isRealWebUrl(PRIVACY_URL, 'PRIVACY_URL');
    var privacyLink = document.getElementById('privacy-link');
    if (privacyLink && hasPrivacyUrl) {
      privacyLink.href = PRIVACY_URL.trim();
    }
    var footerPrivacyLink = document.getElementById('footer-privacy-link');
    if (footerPrivacyLink && hasPrivacyUrl) {
      footerPrivacyLink.href = PRIVACY_URL.trim();
    }
    var cookiePrivacyLink = document.getElementById('cookie-privacy-link');
    if (cookiePrivacyLink && hasPrivacyUrl) {
      cookiePrivacyLink.href = PRIVACY_URL.trim();
    }

    var hasCookieUrl = isRealWebUrl(COOKIE_URL, 'COOKIE_URL');
    var cookiePolicyLink = document.getElementById('cookie-policy-link');
    if (cookiePolicyLink && hasCookieUrl) {
      cookiePolicyLink.href = COOKIE_URL.trim();
    }
    var footerCookieLink = document.getElementById('footer-cookie-link');
    if (footerCookieLink && hasCookieUrl) {
      footerCookieLink.href = COOKIE_URL.trim();
    }

    var hasBookingUrl = isRealWebUrl(BOOKING_URL, 'BOOKING_URL');
    var bookingLink = document.getElementById('booking-link');
    var successLinks = document.getElementById('success-links');

    if (bookingLink) {
      bookingLink.hidden = !hasBookingUrl;
      if (hasBookingUrl) {
        bookingLink.href = BOOKING_URL.trim();
      }
    }

    if (successLinks) {
      successLinks.hidden = !hasBookingUrl;
    }
  }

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

  function initScrollAnimations() {
    var reveals = document.querySelectorAll('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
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

    var agreementEl = document.getElementById('akkoord_overeenkomst');
    if (!agreementEl || !agreementEl.checked) {
      fail('akkoord_overeenkomst', 'agreementRequired');
    } else {
      setFieldError('akkoord_overeenkomst', '');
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
      akkoord_overeenkomst: Boolean(formData.get('akkoord_overeenkomst')),
      segment: (formData.get('segment') || 'ecommerce').toString(),
      utm_source: (formData.get('utm_source') || '').toString(),
      utm_medium: (formData.get('utm_medium') || '').toString(),
      utm_campaign: (formData.get('utm_campaign') || '').toString(),
      utm_content: (formData.get('utm_content') || '').toString(),
      page_url: (formData.get('page_url') || '').toString(),
      taal: currentLang,
      timestamp: new Date().toISOString(),
      source: 'payltr.eu/ecommerce'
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
      'akkoord',
      'akkoord_overeenkomst'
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
    runSafe(initCookieConsent);
    runSafe(initStickyHeaderCta);
    runSafe(initScrollAnimations);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
