/* ==========================================================================
   PayLTR Partner Offer — Configuration, i18n, form handling & UI animations
   ========================================================================== */

/*
 * Fill in these values before going live:
 * - N8N_WEBHOOK_URL: Full n8n webhook URL
 * - BOOKING_URL: Google Meet / calendar booking link
 * - GUIDE_URL: Partner guide URL
 * - GUIDE_URL_ECOM: E-commerce partner guide URL
 * - PRIVACY_URL: PayLTR privacy policy URL
 * - COOKIE_URL: PayLTR cookie policy URL
 * - LINKEDIN_PARTNER_ID: LinkedIn Insight Tag Partner ID (leave empty until live)
 * - GA4_ID: Google Analytics 4 Measurement ID (leave empty until live)
 */
const N8N_WEBHOOK_URL = 'https://n8n-production-36bf0e29.up.railway.app/webhook/payltr-offer-lead';
const BOOKING_URL = 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BDyl6BbZUue_w6zb0T-70NchiQLkUYSJTHeGV9MMaiSe5fhrflj9ogFi2HsU3upRTceijLjwi';
const GUIDE_URL = './guide.pdf';
const GUIDE_URL_ECOM = './guide-ecommerce.pdf';
const PRIVACY_URL = 'https://payltr.eu/privacybeleid/';
const COOKIE_URL = 'https://payltr.eu/cookiebeleid/';
const LINKEDIN_PARTNER_ID = '';
const GA4_ID = 'G-RN2531S9RY';

(function () {
  'use strict';

  var LANG_STORAGE_KEY = 'payltr_lang';
  var currentLang = 'en';
  var currentSegment = detectSegment();

  function detectSegment() {
    try {
      var params = new URLSearchParams(window.location.search);
      var seg = (params.get('segment') || '').toLowerCase().trim();
      return seg === 'ecom' || seg === 'ecommerce' ? 'ecommerce' : 'psp';
    } catch (_err) {
      return 'psp';
    }
  }

  var ECOM_OVERRIDES = {
    en: {
      metaTitle: 'PayLTR | Embedded Financing for E-commerce Platforms',
      metaDescription:
        'European e-commerce generated €911 billion in B2C turnover in 2025, an increase of 7% year-on-year. Forecast to reach €961 billion in 2026. Offer embedded working capital inside your platform.',
      ogTitle: 'PayLTR | Embedded Financing for E-commerce Platforms',
      ogDescription:
        'Give merchants more ways to finance growth through embedded working capital, flexible repayment structures, AI-powered credit assessment and financial intelligence.',
      strings: {
        'nav.opportunity': 'Financing gap',
        'nav.solution': 'Solution',
        'nav.value': 'Revenue',
        'nav.howItWorks': 'How it works',
        'header.cta': 'Plan a pilot call',
        'hero.kicker': 'For e-commerce platforms',
        'hero.headlineLead': 'Your Merchants Are Growing.',
        'hero.headlineAccent': 'Is Their Financing Keeping Up?',
        'hero.subhead1':
          'European e-commerce generated €911 billion in B2C turnover in 2025, an increase of 7% year-on-year. The market is forecast to reach €961 billion in 2026.',
        'hero.subhead2':
          'But as commerce expands, so does the need for working capital. Inventory, supplier payments, advertising and expansion often require capital before revenue becomes available.',
        'hero.ctaPrimary': 'Plan a pilot call',
        'hero.ctaSecondary': 'Explore the partnership',
        'hero.ctaGuide': 'Get the partner guide',
        'ecom.stat1Value': '€911 billion',
        'ecom.stat1Label': '2025 · +7% year-on-year',
        'ecom.stat2Value': '€961 billion',
        'ecom.stat2Label': '2026 forecast',
        'ecom.statSource': 'Source: [to be added]',
        'opportunity.eyebrow': '02 · Growth creates a financing gap',
        'opportunity.heading': 'Growth creates a financing gap',
        'opportunity.p1': 'More sales do not always mean more available cash.',
        'opportunity.p2':
          'As merchants grow, they need capital to purchase inventory before peak sales periods, pay suppliers and manage operational costs, invest in advertising and customer acquisition, and expand into new markets and sales channels.',
        'opportunity.p3':
          'For platforms supporting thousands of merchants, these financial needs represent an opportunity to deliver more value.',
        'solution.eyebrow': '03 · The solution',
        'solution.heading': 'Give merchants more ways to finance growth',
        'solution.intro':
          'Embedded financing can help bridge the gap between commercial growth and available working capital. Through PayLTR, platforms can offer:',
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
        'solution.closing':
          'Merchants need financing options that consider their broader financial position, not just sales volume.',
        'value.eyebrow': '04 · The commercial value',
        'value.heading': 'Turn merchant relationships into new revenue opportunities',
        'value.card1Title': 'Additional income',
        'value.card1Body': 'Earn an agreed share of qualifying financing revenue.',
        'value.card2Title': 'Higher merchant value',
        'value.card2Body': 'Support merchants beyond their core commerce activities.',
        'value.card3Title': 'Stronger retention',
        'value.card3Body': 'Build a broader and more relevant platform proposition.',
        'value.card4Title': 'New differentiation',
        'value.card4Body': 'Extend commerce capabilities into financial services.',
        'value.closing':
          'The commercial model can scale with merchant adoption and successful financing activity.',
        'value.cta': 'Plan a pilot call',
        'financing.eyebrow': '05 · Financing at a glance',
        'financing.heading': 'Existing financing models have limitations.',
        'financing.colFeature': 'Aspect',
        'financing.colProposition': 'Overview',
        'financing.row1Label': 'Traditional financing',
        'financing.row1Value': 'Can involve lengthy processes and extensive documentation.',
        'financing.row2Label': 'Merchant Cash Advances',
        'financing.row2Value':
          'Offer faster access to capital, but revenue-linked repayments can reduce the cash available for operations and reinvestment.',
        'financing.row3Label': 'Payment deferral',
        'financing.row3Value': 'Up to 120 days before the first repayment for eligible businesses',
        'financing.row4Label': 'Repayment terms',
        'financing.row4Value': '12 or 24 months, depending on the product',
        'financing.row5Label': 'Credit assessment',
        'financing.row5Value': 'AI-powered, data-driven assessment based on relevant financial information',
        'financing.note':
          'Financing is provided by financing partners and is subject to eligibility, assessment, approval and applicable terms.',
        'how.eyebrow': '06 · How embedded finance helps',
        'how.heading': 'Embedded financial services create an additional commercial layer.',
        'how.step1Title': 'Working capital needs',
        'how.step1Body':
          'Inventory, supplier payments, advertising and expansion often require capital before revenue becomes available.',
        'how.step2Title': 'Beyond sales figures',
        'how.step2Body':
          'Bridge the gap with data-driven assessment and financial insights beyond sales figures alone.',
        'how.step3Title': 'Revenue sharing',
        'how.step3Body':
          'Participate in the value generated through financial services with an agreed revenue share.',
        'how.closing':
          'Instead of relying exclusively on subscriptions, transaction fees or software revenue, platforms can participate in the value generated through financial services.',
        'pilot.eyebrow': '07 · Extend your platform',
        'pilot.heading': 'Extend your platform beyond commerce',
        'pilot.p1':
          'Your platform already supports how merchants operate and grow. The next opportunity is to support how they finance that growth.',
        'pilot.p2':
          'PayLTR provides the embedded financial infrastructure behind that opportunity without requiring your platform to become a lender or build its own lending operation.',
        'pilot.cta': 'Plan a pilot call',
        'form.eyebrow': '08 · Get started',
        'form.heading': 'Extend your platform beyond commerce.',
        'form.lead1':
          'Your platform already supports how merchants operate and grow. Give them more ways to finance that growth.',
        'form.lead2': 'Plan a pilot call with PayLTR.',
        'form.submit': 'Plan a pilot call',
        'success.body':
          'We have received your details. We will contact you within one business day to plan your pilot call.',
        'success.guideCta': 'Get the partner guide',
        'footer.disclaimer':
          'PayLTR is not a lender. Financing is provided by financing partners and is subject to eligibility, assessment, approval and applicable terms. Partner revenue is subject to a separate agreement.'
      }
    },
    nl: {
      metaTitle: 'PayLTR | Embedded Financiering voor E-commerceplatforms',
      metaDescription:
        'Europese e-commerce genereerde €911 miljard B2C-omzet in 2025, een stijging van 7% jaar-op-jaar. Prognose voor 2026: €961 miljard. Bied embedded werkkapitaal binnen je platform.',
      ogTitle: 'PayLTR | Embedded Financiering voor E-commerceplatforms',
      ogDescription:
        'Geef merchants meer manieren om groei te financieren met embedded werkkapitaal, flexibele terugbetalingsstructuren, AI-gedreven kredietbeoordeling en financiële intelligentie.',
      strings: {
        'nav.opportunity': 'Financieringskloof',
        'nav.solution': 'Oplossing',
        'nav.value': 'Omzet',
        'nav.howItWorks': 'Zo werkt het',
        'header.cta': 'Plan een pilotgesprek',
        'hero.kicker': 'Voor e-commerceplatforms',
        'hero.headlineLead': 'Jouw merchants groeien.',
        'hero.headlineAccent': 'Groeit hun financiering mee?',
        'hero.subhead1':
          'Europese e-commerce genereerde in 2025 €911 miljard aan B2C-omzet, een stijging van 7% jaar-op-jaar. Naar verwachting bereikt de markt €961 miljard in 2026.',
        'hero.subhead2':
          'Maar naarmate de handel groeit, groeit ook de behoefte aan werkkapitaal. Voorraad, leveranciersbetalingen, advertenties en uitbreiding vragen vaak om kapitaal voordat de omzet binnenkomt.',
        'hero.ctaPrimary': 'Plan een pilotgesprek',
        'hero.ctaSecondary': 'Ontdek het partnership',
        'hero.ctaGuide': 'Download de partnergids',
        'ecom.stat1Value': '€911 miljard',
        'ecom.stat1Label': '2025 · +7% jaar-op-jaar',
        'ecom.stat2Value': '€961 miljard',
        'ecom.stat2Label': 'Prognose 2026',
        'ecom.statSource': 'Bron: [nog toe te voegen]',
        'opportunity.eyebrow': '02 · Groei creëert een financieringskloof',
        'opportunity.heading': 'Groei creëert een financieringskloof',
        'opportunity.p1': 'Meer omzet betekent niet altijd meer beschikbaar cash.',
        'opportunity.p2':
          'Terwijl merchants groeien, hebben ze kapitaal nodig om voorraad in te kopen voor piekperiodes, leveranciers te betalen en operationele kosten te beheren, te investeren in advertenties en klantacquisitie, en uit te breiden naar nieuwe markten en verkoopkanalen.',
        'opportunity.p3':
          'Voor platforms die duizenden merchants ondersteunen, vormen deze financiële behoeften een kans om meer waarde te leveren.',
        'solution.eyebrow': '03 · De oplossing',
        'solution.heading': 'Geef merchants meer manieren om groei te financieren',
        'solution.intro':
          'Embedded financiering helpt de kloof te overbruggen tussen commerciële groei en beschikbaar werkkapitaal. Via PayLTR kunnen platforms het volgende aanbieden:',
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
        'solution.closing':
          'Merchants hebben financieringsopties nodig die kijken naar hun bredere financiële positie, niet alleen naar omzetvolume.',
        'value.eyebrow': '04 · De commerciële waarde',
        'value.heading': 'Zet merchantrelaties om in nieuwe omzetkansen',
        'value.card1Title': 'Extra inkomsten',
        'value.card1Body': 'Verdien een afgesproken deel van kwalificerende financieringsomzet.',
        'value.card2Title': 'Hogere merchantwaarde',
        'value.card2Body': 'Ondersteun merchants verder dan hun kernactiviteiten in commerce.',
        'value.card3Title': 'Sterkere retentie',
        'value.card3Body': 'Bouw aan een bredere en relevantere platformpropositie.',
        'value.card4Title': 'Nieuwe differentiatie',
        'value.card4Body': 'Breid commerce-mogelijkheden uit naar financiële diensten.',
        'value.closing':
          'Het commerciële model kan meegroeien met merchantadoptie en succesvolle financieringsactiviteit.',
        'value.cta': 'Plan een pilotgesprek',
        'financing.eyebrow': '05 · Financiering in één oogopslag',
        'financing.heading': 'Bestaande financieringsmodellen hebben beperkingen.',
        'financing.colFeature': 'Aspect',
        'financing.colProposition': 'Overzicht',
        'financing.row1Label': 'Traditionele financiering',
        'financing.row1Value': 'Kan lange trajecten en uitgebreide documentatie vragen.',
        'financing.row2Label': 'Merchant Cash Advances',
        'financing.row2Value':
          'Bieden sneller toegang tot kapitaal, maar omzetgekoppelde aflossingen kunnen het beschikbare cash voor operaties en herinvesteringen verlagen.',
        'financing.row3Label': 'Uitstel van betaling',
        'financing.row3Value': 'Tot 120 dagen voor de eerste aflossing voor geschikte bedrijven',
        'financing.row4Label': 'Looptijden',
        'financing.row4Value': '12 of 24 maanden, afhankelijk van het product',
        'financing.row5Label': 'Kredietbeoordeling',
        'financing.row5Value': 'AI-gedreven, datagedreven beoordeling op basis van relevante financiële informatie',
        'financing.note':
          'Financiering wordt verstrekt door financieringspartners en is onder voorbehoud van geschiktheid, beoordeling, goedkeuring en geldende voorwaarden.',
        'how.eyebrow': '06 · Hoe embedded finance helpt',
        'how.heading': 'Embedded financiële diensten creëren een extra commerciële laag.',
        'how.step1Title': 'Werkkapitaalbehoefte',
        'how.step1Body':
          'Voorraad, leveranciersbetalingen, advertenties en uitbreiding vragen vaak om kapitaal voordat de omzet binnenkomt.',
        'how.step2Title': 'Verder dan verkoopcijfers',
        'how.step2Body':
          'Overbrug de kloof met datagedreven beoordeling en financiële inzichten, verder dan alleen verkoopcijfers.',
        'how.step3Title': 'Revenue share',
        'how.step3Body':
          'Deel mee in de waarde die via financiële diensten ontstaat met een afgesproken omzetdeling.',
        'how.closing':
          'In plaats van uitsluitend te leunen op abonnementen, transactiekosten of softwareomzet, kunnen platforms meedelen in de waarde die via financiële diensten ontstaat.',
        'pilot.eyebrow': '07 · Breid je platform uit',
        'pilot.heading': 'Breid je platform uit voorbij commerce',
        'pilot.p1':
          'Jouw platform ondersteunt al hoe merchants werken en groeien. De volgende kans is om te ondersteunen hoe zij die groei financieren.',
        'pilot.p2':
          'PayLTR levert de embedded financiële infrastructuur achter die kans, zonder dat jouw platform zelf kredietverstrekker hoeft te worden of een eigen kredietoperatie hoeft te bouwen.',
        'pilot.cta': 'Plan een pilotgesprek',
        'form.eyebrow': '08 · Aan de slag',
        'form.heading': 'Breid je platform uit voorbij commerce.',
        'form.lead1':
          'Jouw platform ondersteunt al hoe merchants werken en groeien. Geef ze meer manieren om die groei te financieren.',
        'form.lead2': 'Plan een pilotgesprek met PayLTR.',
        'form.submit': 'Plan een pilotgesprek',
        'success.body':
          'We hebben je gegevens ontvangen. We nemen binnen één werkdag contact met je op om je pilotgesprek in te plannen.',
        'success.guideCta': 'Download de partnergids',
        'footer.disclaimer':
          'PayLTR is geen kredietverstrekker. Financiering wordt verstrekt door financieringspartners en is onder voorbehoud van geschiktheid, beoordeling, goedkeuring en geldende voorwaarden. Partneromzet is onderworpen aan een afzonderlijke overeenkomst.'
      }
    }
  };

  function getActiveDict(lang) {
    var base = TRANSLATIONS[lang];
    if (currentSegment !== 'ecommerce') {
      return base;
    }
    var override = ECOM_OVERRIDES[lang];
    return {
      metaTitle: override.metaTitle,
      metaDescription: override.metaDescription,
      ogTitle: override.ogTitle,
      ogDescription: override.ogDescription,
      brandAriaLabel: base.brandAriaLabel,
      navAriaLabel: base.navAriaLabel,
      langSwitchAriaLabel: base.langSwitchAriaLabel,
      dashboardAlt: base.dashboardAlt,
      cookieDialogAriaLabel: base.cookieDialogAriaLabel,
      decimalSeparator: base.decimalSeparator,
      strings: Object.assign({}, base.strings, override.strings),
      formStatus: base.formStatus
    };
  }

  function applySegmentLayout() {
    var isEcom = currentSegment === 'ecommerce';
    var pspStage = document.getElementById('psp-stage-media');
    var ecomStage = document.getElementById('ecom-stage-summary');
    if (pspStage) pspStage.hidden = isEcom;
    if (ecomStage) ecomStage.hidden = !isEcom;

    var solutionCard4 = document.getElementById('solution-card-4');
    if (solutionCard4) {
      solutionCard4.hidden = !isEcom;
      var solutionGrid = solutionCard4.parentElement;
      if (solutionGrid) {
        solutionGrid.classList.toggle('is-ecom-4col', isEcom);
      }
    }

    var segmentInput = document.getElementById('segment');
    if (segmentInput) {
      segmentInput.value = currentSegment;
    }
  }

  var TRANSLATIONS = {
    en: {
      metaTitle: 'PayLTR | Embedded Working Capital & Financial Intelligence for PSPs',
      metaDescription:
        'You own the payment. Don’t let others monetise your merchants’ next financial need. Offer embedded working capital and financial intelligence inside your platform.',
      ogTitle: 'PayLTR | Embedded Working Capital & Financial Intelligence for PSPs',
      ogDescription:
        'Extend your merchant relationships with embedded working capital and financial intelligence, without building your own lending infrastructure.',
      brandAriaLabel: 'PayLTR home',
      navAriaLabel: 'Page navigation',
      langSwitchAriaLabel: 'Language switch',
      dashboardAlt: 'PayLTR dashboard: a cash-flow signal and a 120-day payment pause',
      cookieDialogAriaLabel: 'Cookie preferences',
      decimalSeparator: '.',
      strings: {
        'nav.opportunity': 'Opportunity',
        'nav.solution': 'Solution',
        'nav.value': 'Value',
        'nav.howItWorks': 'How it works',
        'header.cta': 'Plan a demo',
        'hero.kicker': 'For payment service providers & payment platforms',
        'hero.headlineLead': 'You own the payment.',
        'hero.headlineAccent': 'Don’t let others monetise your merchants’ next financial need.',
        'hero.subhead1':
          'Your merchants already trust your platform for payments. PayLTR helps you extend that relationship with embedded working capital and financial intelligence.',
        'hero.subhead2':
          'Create additional revenue opportunities, strengthen merchant relationships and offer more value, without building your own lending infrastructure.',
        'hero.ctaPrimary': 'Plan a demo',
        'hero.ctaSecondary': 'Explore the partnership',
        'hero.ctaGuide': 'Get the partner guide',
        'card.illustrative': 'Illustrative',
        'opportunity.eyebrow': '02 · The opportunity',
        'opportunity.heading': 'Payments are just the beginning.',
        'opportunity.p1':
          'Your merchants need more than payment processing. They need access to working capital, financial flexibility and better financial insights.',
        'opportunity.p2':
          'If your platform doesn’t offer these services, another provider may capture that opportunity.',
        'opportunity.p3':
          'PayLTR helps you turn your existing merchant relationships into new financial opportunities.',
        'solution.eyebrow': '03 · The solution',
        'solution.heading': 'One infrastructure. More financial opportunities.',
        'solution.intro': 'PayLTR combines three capabilities within one partner-oriented infrastructure:',
        'solution.card1Title': 'Embedded Financing',
        'solution.card1Body':
          'Offer eligible merchants access to working capital directly within your platform.',
        'solution.card2Title': 'AI-powered Credit Assessment',
        'solution.card2Body':
          'Support data-driven financing assessments using relevant financial and transaction data.',
        'solution.card3Title': 'Financial Intelligence',
        'solution.card3Body':
          'Extend your merchant proposition with financial insights and indicators that support better financial visibility.',
        'solution.closing':
          'No separate financing destination. No need to build your own lending operation.',
        'value.eyebrow': '04 · The commercial value',
        'value.heading': 'More value from the merchants you already have.',
        'value.card1Title': 'Additional revenue',
        'value.card1Body': 'Earn 10–20% of PayLTR’s net revenue on qualifying funded loans.',
        'value.card2Title': 'Merchant retention',
        'value.card2Body': 'Give merchants more reasons to stay within your ecosystem.',
        'value.card3Title': 'Differentiation',
        'value.card3Body': 'Expand your offering beyond traditional payment processing.',
        'value.card4Title': 'Lower development burden',
        'value.card4Body':
          'Access embedded financing infrastructure without building your own lending operation.',
        'value.closing': 'Your platform. Your merchant relationships. A new revenue opportunity.',
        'value.cta': 'Plan a demo',
        'financing.eyebrow': '05 · Financing at a glance',
        'financing.heading': 'Working capital beyond traditional cash advances.',
        'financing.colFeature': 'Feature',
        'financing.colProposition': 'PayLTR proposition',
        'financing.row1Label': 'Financing',
        'financing.row1Value': 'Up to €500,000',
        'financing.row2Label': 'Payment deferral',
        'financing.row2Value': 'Up to 120 days for eligible businesses',
        'financing.row3Label': 'Repayment',
        'financing.row3Value': '12 or 24 months, depending on product',
        'financing.row4Label': 'Credit assessment',
        'financing.row4Value': 'AI-powered',
        'financing.row5Label': 'Typical decision',
        'financing.row5Value': 'Within 24 hours',
        'financing.note':
          'All financing is subject to eligibility, assessment, approval and applicable product terms.',
        'how.eyebrow': '06 · How it works',
        'how.heading': 'Simple integration. New commercial opportunities.',
        'how.step1Title': 'Integrate',
        'how.step1Body': 'Connect PayLTR through an API or embedded widget.',
        'how.step2Title': 'Offer',
        'how.step2Body': 'Make financing opportunities available within your existing merchant experience.',
        'how.step3Title': 'Earn',
        'how.step3Body': 'Receive the agreed revenue share when sourced merchants receive financing.',
        'how.closing': 'PayLTR coordinates the financing workflow with its financing partners.',
        'pilot.eyebrow': '07 · Start with a pilot',
        'pilot.heading': 'Discover what your merchant base could unlock.',
        'pilot.p1':
          'Start with a focused pilot. Explore integration, define commercial objectives and test merchant demand before scaling.',
        'pilot.p2': 'No need to commit to a large-scale rollout from day one.',
        'pilot.cta': 'Plan a demo',
        'form.eyebrow': '08 · Get started',
        'form.heading': 'Don’t stop at processing payments.',
        'form.lead1':
          'Your merchants already trust your platform. Give them more reasons to stay, and create new opportunities from relationships you already own.',
        'form.lead2': 'Plan a demo with PayLTR.',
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
        'success.guideCta': 'Get the partner guide',
        'footer.brand': 'PayLTR | Embedded Financing & Financial Intelligence Infrastructure · KvK 98830309',
        'footer.privacy': 'Privacy policy',
        'footer.cookiePolicy': 'Cookie policy',
        'footer.contact': 'Contact',
        'footer.linkedin': 'LinkedIn',
        'footer.cookieSettings': 'Cookie settings',
        'footer.disclaimer':
          'PayLTR is not a lender. Financing is provided by financing partners and is subject to eligibility, assessment, approval and applicable terms. Revenue share is subject to a separate partner agreement.',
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
      metaTitle: 'PayLTR | Geïntegreerd werkkapitaal & financiële intelligentie voor PSP’s',
      metaDescription:
        'Jij beheert de betaling. Laat anderen niet profiteren van de volgende financiële behoefte van je merchants. Bied geïntegreerd werkkapitaal en financiële intelligentie binnen je eigen platform.',
      ogTitle: 'PayLTR | Geïntegreerd werkkapitaal & financiële intelligentie voor PSP’s',
      ogDescription:
        'Breid je merchantrelaties uit met geïntegreerd werkkapitaal en financiële intelligentie, zonder zelf een kredietinfrastructuur te bouwen.',
      brandAriaLabel: 'PayLTR startpagina',
      navAriaLabel: 'Paginanavigatie',
      langSwitchAriaLabel: 'Taalkeuze',
      dashboardAlt: 'PayLTR dashboard: een cashflowsignaal en 120 dagen betaaluitstel',
      cookieDialogAriaLabel: 'Cookievoorkeuren',
      decimalSeparator: ',',
      strings: {
        'nav.opportunity': 'De kans',
        'nav.solution': 'Oplossing',
        'nav.value': 'Waarde',
        'nav.howItWorks': 'Zo werkt het',
        'header.cta': 'Plan een demo',
        'hero.kicker': 'Voor payment service providers & betaalplatformen',
        'hero.headlineLead': 'Jij beheert de betaling.',
        'hero.headlineAccent': 'Laat anderen niet profiteren van de volgende financiële behoefte van je merchants.',
        'hero.subhead1':
          'Je merchants vertrouwen je platform al voor hun betalingen. PayLTR helpt je die relatie uit te breiden met geïntegreerd werkkapitaal en financiële intelligentie.',
        'hero.subhead2':
          'Creëer extra omzetkansen, versterk merchantrelaties en bied meer waarde, zonder zelf een kredietinfrastructuur te bouwen.',
        'hero.ctaPrimary': 'Plan een demo',
        'hero.ctaSecondary': 'Ontdek het partnership',
        'hero.ctaGuide': 'Download de partnergids',
        'card.illustrative': 'Ter illustratie',
        'opportunity.eyebrow': '02 · De kans',
        'opportunity.heading': 'Betalingen zijn nog maar het begin.',
        'opportunity.p1':
          'Je merchants hebben meer nodig dan alleen betalingsverwerking. Ze hebben behoefte aan toegang tot werkkapitaal, financiële flexibiliteit en betere financiële inzichten.',
        'opportunity.p2':
          'Als jouw platform deze diensten niet aanbiedt, pakt een andere aanbieder die kans mogelijk wel.',
        'opportunity.p3':
          'PayLTR helpt je om bestaande merchantrelaties om te zetten in nieuwe financiële kansen.',
        'solution.eyebrow': '03 · De oplossing',
        'solution.heading': 'Eén infrastructuur. Meer financiële kansen.',
        'solution.intro': 'PayLTR combineert drie mogelijkheden binnen één partnergerichte infrastructuur:',
        'solution.card1Title': 'Geïntegreerde financiering',
        'solution.card1Body':
          'Bied in aanmerking komende merchants direct binnen jouw platform toegang tot werkkapitaal.',
        'solution.card2Title': 'AI-gedreven kredietbeoordeling',
        'solution.card2Body':
          'Ondersteun datagedreven financieringsbeoordelingen op basis van relevante financiële en transactiegegevens.',
        'solution.card3Title': 'Financiële intelligentie',
        'solution.card3Body':
          'Breid je merchantpropositie uit met financiële inzichten en indicatoren die zorgen voor beter financieel overzicht.',
        'solution.closing':
          'Geen aparte financieringsomgeving. Geen eigen kredietoperatie nodig.',
        'value.eyebrow': '04 · De commerciële waarde',
        'value.heading': 'Meer waarde uit de merchants die je al hebt.',
        'value.card1Title': 'Extra omzet',
        'value.card1Body': 'Verdien 10–20% van PayLTR’s netto-omzet op kwalificerende gefinancierde leningen.',
        'value.card2Title': 'Merchantbehoud',
        'value.card2Body': 'Geef merchants meer redenen om binnen jouw ecosysteem te blijven.',
        'value.card3Title': 'Onderscheidend vermogen',
        'value.card3Body': 'Breid je aanbod uit voorbij traditionele betalingsverwerking.',
        'value.card4Title': 'Lagere ontwikkelingslast',
        'value.card4Body':
          'Krijg toegang tot geïntegreerde financieringsinfrastructuur zonder zelf een kredietoperatie te bouwen.',
        'value.closing': 'Jouw platform. Jouw merchantrelaties. Een nieuwe omzetkans.',
        'value.cta': 'Plan een demo',
        'financing.eyebrow': '05 · Financiering in één oogopslag',
        'financing.heading': 'Werkkapitaal dat verder gaat dan traditionele cash advances.',
        'financing.colFeature': 'Kenmerk',
        'financing.colProposition': 'PayLTR-propositie',
        'financing.row1Label': 'Financiering',
        'financing.row1Value': 'Tot € 500.000',
        'financing.row2Label': 'Uitstel van betaling',
        'financing.row2Value': 'Tot 120 dagen voor in aanmerking komende bedrijven',
        'financing.row3Label': 'Terugbetaling',
        'financing.row3Value': '12 of 24 maanden, afhankelijk van het product',
        'financing.row4Label': 'Kredietbeoordeling',
        'financing.row4Value': 'AI-gedreven',
        'financing.row5Label': 'Gebruikelijk besluit',
        'financing.row5Value': 'Binnen 24 uur',
        'financing.note':
          'Alle financiering is onder voorbehoud van geschiktheid, beoordeling, goedkeuring en geldende productvoorwaarden.',
        'how.eyebrow': '06 · Zo werkt het',
        'how.heading': 'Eenvoudige integratie. Nieuwe commerciële kansen.',
        'how.step1Title': 'Integreren',
        'how.step1Body': 'Koppel PayLTR via een API of embedded widget.',
        'how.step2Title': 'Aanbieden',
        'how.step2Body': 'Maak financieringsmogelijkheden beschikbaar binnen je bestaande merchantervaring.',
        'how.step3Title': 'Verdienen',
        'how.step3Body': 'Ontvang de afgesproken revenue share wanneer aangebrachte merchants financiering ontvangen.',
        'how.closing': 'PayLTR coördineert het financieringsproces met zijn financieringspartners.',
        'pilot.eyebrow': '07 · Begin met een pilot',
        'pilot.heading': 'Ontdek wat jouw merchantbestand kan opleveren.',
        'pilot.p1':
          'Begin met een gerichte pilot. Verken de integratie, bepaal commerciële doelstellingen en toets de vraag onder merchants voordat je opschaalt.',
        'pilot.p2': 'Je hoeft je niet vanaf dag één vast te leggen aan een grootschalige uitrol.',
        'pilot.cta': 'Plan een demo',
        'form.eyebrow': '08 · Aan de slag',
        'form.heading': 'Stop niet bij alleen het verwerken van betalingen.',
        'form.lead1':
          'Je merchants vertrouwen je platform al. Geef ze meer redenen om te blijven, en creëer nieuwe kansen uit relaties die je al in huis hebt.',
        'form.lead2': 'Plan een demo met PayLTR.',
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
        'form.agreementPrefix': 'Ik accepteer de ',
        'form.agreementLink': 'PayLTR Partnerovereenkomst',
        'form.agreementSuffix': '.',
        'form.submit': 'Plan een demo',
        'form.footnote': 'Afmelden kan altijd.',
        'success.heading': 'Bedankt!',
        'success.body':
          'We hebben je gegevens ontvangen. We nemen binnen één werkdag contact met je op om de demo in te plannen.',
        'success.bookingCta': 'Kies een moment in de agenda',
        'success.guideCta': 'Download de partnergids',
        'footer.brand': 'PayLTR | Embedded Financing & Financial Intelligence Infrastructure · KvK 98830309',
        'footer.privacy': 'Privacybeleid',
        'footer.cookiePolicy': 'Cookiebeleid',
        'footer.contact': 'Contact',
        'footer.linkedin': 'LinkedIn',
        'footer.cookieSettings': 'Cookie-instellingen',
        'footer.disclaimer':
          'PayLTR is geen kredietverstrekker. Financiering wordt verstrekt door financieringspartners en is onder voorbehoud van geschiktheid, beoordeling, goedkeuring en geldende voorwaarden. Revenue share is onderworpen aan een afzonderlijke partnerovereenkomst.',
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
          merchantsRequired: 'Maak een schatting.',
          consentRequired: 'Ga akkoord met het privacybeleid.',
          agreementRequired: 'Accepteer de PayLTR Partnerovereenkomst.'
        }
      }
    }
  };

  var CONSENT_STORAGE_KEY = 'payltr_cookie_consent';
  var consentState = null;
  var gaScriptLoaded = false;
  var liScriptLoaded = false;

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
    return /^(https?:\/\/|\/|\.\/).+/i.test(value.trim());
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
      var target = parseFloat(el.getAttribute('data-count-to') || '0');
      el.textContent = formatStatValue(el, target);
    });
  }

  function applyLanguage(lang, persistChoice) {
    if (lang !== 'nl' && lang !== 'en') return;
    currentLang = lang;

    if (persistChoice) {
      writeStoredLang(lang);
    }

    var dict = getActiveDict(lang);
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

    var dashboardScreenshot = document.getElementById('dashboard-screenshot');
    if (dashboardScreenshot) dashboardScreenshot.alt = dict.dashboardAlt;

    var cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) cookieBanner.setAttribute('aria-label', dict.cookieDialogAriaLabel);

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
      var raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || (parsed.status !== 'accepted' && parsed.status !== 'declined')) {
        return null;
      }
      if (typeof parsed.expiresAt !== 'number' || parsed.expiresAt <= Date.now()) {
        window.localStorage.removeItem(CONSENT_STORAGE_KEY);
        return null;
      }
      return parsed.status;
    } catch (_) {
      return null;
    }
  }

  function writeStoredConsent(status) {
    try {
      var expires = new Date();
      expires.setMonth(expires.getMonth() + 6);
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          status: status,
          expiresAt: expires.getTime()
        })
      );
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function setCookieBannerVisibility(visible, moveFocus) {
    var banner = document.getElementById('cookie-banner');
    if (!banner) return;
    banner.hidden = !visible;
    if (document.body && document.body.classList) {
      document.body.classList.toggle('has-cookie-banner', visible);
    }
    if (visible && moveFocus) {
      var acceptBtn = document.getElementById('cookie-accept-btn');
      if (acceptBtn) acceptBtn.focus();
    }
  }

  function initCookieConsent() {
    ensureConsentModeDefault();
    consentState = readStoredConsent();

    if (consentState === 'accepted') {
      setCookieBannerVisibility(false, false);
      loadConsentedAnalytics();
    } else if (consentState === 'declined') {
      setCookieBannerVisibility(false, false);
      applyDeniedConsent();
    } else {
      setCookieBannerVisibility(true, false);
    }

    var acceptBtn = document.getElementById('cookie-accept-btn');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        try {
          consentState = 'accepted';
          writeStoredConsent('accepted');
          setCookieBannerVisibility(false, false);
          loadConsentedAnalytics();
        } catch (_) {
          setCookieBannerVisibility(false, false);
        }
      });
    }

    var declineBtn = document.getElementById('cookie-decline-btn');
    if (declineBtn) {
      declineBtn.addEventListener('click', function () {
        try {
          consentState = 'declined';
          writeStoredConsent('declined');
          setCookieBannerVisibility(false, false);
          applyDeniedConsent();
        } catch (_) {
          setCookieBannerVisibility(false, false);
        }
      });
    }

    var settingsBtn = document.getElementById('cookie-settings-btn');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', function () {
        try {
          setCookieBannerVisibility(true, true);
        } catch (_) {
          // Ignore errors when reopening banner
        }
      });
    }
  }

  function trackConversion() {
    if (consentState !== 'accepted') return;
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

    var segmentInput = document.getElementById('segment');
    if (segmentInput) {
      segmentInput.value = currentSegment;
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

    var activeGuideUrl = currentSegment === 'ecommerce' ? GUIDE_URL_ECOM : GUIDE_URL;
    var activeGuideToken = currentSegment === 'ecommerce' ? 'GUIDE_URL_ECOM' : 'GUIDE_URL';
    var hasGuideUrl = isRealWebUrl(activeGuideUrl, activeGuideToken);
    var heroGuideLink = document.getElementById('hero-guide-link');
    if (heroGuideLink) {
      heroGuideLink.hidden = !hasGuideUrl;
      if (hasGuideUrl) {
        heroGuideLink.href = activeGuideUrl.trim();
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
        successGuideLink.href = activeGuideUrl.trim();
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

  // Count-up stat numbers when visible (active only if stat elements are present)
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
      utm_source: (formData.get('utm_source') || '').toString(),
      utm_medium: (formData.get('utm_medium') || '').toString(),
      utm_campaign: (formData.get('utm_campaign') || '').toString(),
      utm_content: (formData.get('utm_content') || '').toString(),
      page_url: (formData.get('page_url') || '').toString(),
      segment: (formData.get('segment') || currentSegment).toString(),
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
          submitBtn.textContent = getActiveDict(currentLang).strings['form.submit'];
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
          submitBtn.textContent = getActiveDict(currentLang).strings['form.submit'];
        });
    });
  }

  function bootstrap() {
    runSafe(initForm);
    runSafe(applySegmentLayout);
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
    runSafe(initCountUp);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
