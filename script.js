/**
 * Komiform landing page
 * - Language switcher (SV default, FI/EN)
 * - Persists language choice in localStorage
 * - Updates text, html lang attribute, and basic meta
 */
(function () {
  "use strict";

  var STORAGE_KEY = "komiform-lang";
  var DEFAULT_LANG = "sv";
  var SUPPORTED = ["sv", "fi", "en"];

  var translations = {
    sv: {
      meta: {
        title: "Komiform – Massage",
        description:
          "Komiform erbjuder klassisk massage och personlig rådgivning för träningsprogram. Se pris och kontakta oss för att boka tid.",
        ogLocale: "sv_SE"
      },
      skip: "Hoppa till innehåll",
      lang: { label: "Språk" },
      nav: { services: "Tjänster", prices: "Priser", about: "Om mig", contact: "Kontakt" },
      hero: {
        eyebrow: "Massage & välmående",
        title: "En paus för kroppen.",
        titleSoft: "Tid för dig.",
        lead:
          "Komiform erbjuder professionell massage i en lugn och personlig miljö. Här får du hjälp att slappna av, återhämta dig och må bättre i vardagen.",
        ctaPrimary: "Boka tid",
        ctaSecondary: "Se priser",
        point1: "Personlig behandling",
        point2: "Lugn & trygg miljö",
        point3: "Lokalt & personligt",
        note: "* Innehållet är tillfälligt exempel. Uppdatera texten med dina egna uppgifter."
      },
      services: {
        eyebrow: "Tjänster",
        title: "Enkla tjänster för ditt välmående",
        lead:
          "Hos Komiform får du personlig hjälp med fokus på återhämtning och välmående. Behandlingen anpassas efter dina behov.",
        card1: {
          tag: "60 minuter",
          title: "Klassisk massage",
          text:
            "En avslappnande och återhämtande helkroppsmassage som lindrar spänningar, ökar cirkulationen och hjälper dig att må bättre."
        },
        card2: {
          tag: "Individuellt",
          title: "Rådgivning för träningsprogram",
          text:
            "Personlig rådgivning och ett träningsprogram som anpassas efter dina mål, din vardag och dina förutsättningar."
        }
      },
      prices: {
        eyebrow: "Priser",
        title: "Tydliga & enkla priser",
        lead: "Enkla och tydliga priser utan krångel.",
        item1: { name: "Klassisk massage", meta: "60 min", price: "60 €" },
        item2: {
          name: "Rådgivning för träningsprogram",
          meta: "Individuellt upplägg efter dina mål",
          price: "Enligt överenskommelse"
        },
        note: "Vill du veta mer om vilken tjänst som passar dig? Hör gärna av dig så hjälper vi dig."
      },
      about: {
        eyebrow: "Om mig",
        title: "Lokal, personlig och nära",
        lead: "Komiform är ett litet, lokalt företag med fokus på personlig service och välmående.",
        p1:
          "[Skriv en kort presentation här. Berätta vem du är, din bakgrund inom massage och vad du brinner för.]",
        p2:
          "[Du kan också berätta varför du startade Komiform och hur du vill hjälpa dina kunder att må bättre i vardagen.]",
      },
      contact: {
        eyebrow: "Kontakt",
        title: "Boka tid eller ställ en fråga",
        lead: "Kontakta mig för bokning eller mer information. Jag svarar så snart som möjligt.",
        booking: "Bokning sker via telefon, SMS eller e-post.",
        phoneLabel: "Telefon",
        phoneValue: "050 361 5015",
        emailLabel: "E-post",
        emailValue: "nina.back.kjallberg@gmail.com",
        areaLabel: "Plats",
        areaValue: "Vasavägen 2000, Övermark",
      },
      footer: {
        tagline: "Massage & välmående",
        rights: "Alla rättigheter förbehållna."
      }
    },

    fi: {
      meta: {
        title: "Komiform – Hieronta",
        description:
          "Komiform tarjoaa klassista hierontaa ja henkilökohtaista harjoitusohjelman neuvontaa. Katso hinta ja ota yhteyttä ajanvaraukseen.",
        ogLocale: "fi_FI"
      },
      skip: "Siirry sisältöön",
      lang: { label: "Kieli" },
      nav: { services: "Palvelut", prices: "Hinnat", about: "Minusta", contact: "Yhteystiedot" },
      hero: {
        eyebrow: "Hieronta & hyvinvointi",
        title: "Hetki kehollesi.",
        titleSoft: "Aikaa sinulle.",
        lead:
          "Komiform tarjoaa ammattitaitoista hierontaa rauhallisessa ja henkilökohtaisessa ympäristössä. Saat apua rentoutumiseen, palautumiseen ja paremman arjen jaksamiseen.",
        ctaPrimary: "Varaa aika",
        ctaSecondary: "Katso hinnat",
        point1: "Yksilöllinen hoito",
        point2: "Rauhallinen & turvallinen ympäristö",
        point3: "Paikallinen & henkilökohtainen",
        note: "* Sisältö on toistaiseksi esimerkki. Päivitä tekstit omilla tiedoillasi."
      },
      services: {
        eyebrow: "Palvelut",
        title: "Selkeät palvelut hyvinvointisi tueksi",
        lead:
          "Komiformilta saat henkilökohtaista apua, jossa painopiste on palautumisessa ja hyvinvoinnissa. Hoito räätälöidään tarpeidesi mukaan.",
        card1: {
          tag: "60 minuuttia",
          title: "Klassinen hieronta",
          text:
            "Rentouttava ja palauttava koko kehon hieronta, joka helpottaa jännityksiä, edistää verenkiertoa ja auttaa sinua voimaan paremmin."
        },
        card2: {
          tag: "Yksilöllisesti",
          title: "Harjoitusohjelman neuvonta",
          text:
            "Henkilökohtaista neuvontaa ja harjoitusohjelma, joka räätälöidään tavoitteidesi, arkeasi ja lähtötilanteesi mukaan."
        }
      },
      prices: {
        eyebrow: "Hinnat",
        title: "Selkeät ja helpot hinnat",
        lead: "Selkeät hinnat ilman turhaa mutkikkuutta.",
        item1: { name: "Klassinen hieronta", meta: "60 min", price: "60 €" },
        item2: {
          name: "Harjoitusohjelman neuvonta",
          meta: "Yksilöllinen suunnitelma tavoitteidesi mukaan",
          price: "Sopimuksen mukaan"
        },
        note: "Haluatko tietää, mikä palvelu sopii sinulle? Ota rohkeasti yhteyttä, niin autan mielelläni."
      },
      about: {
        eyebrow: "Minusta",
        title: "Paikallinen, henkilökohtainen ja lähellä",
        lead: "Komiform on pieni paikallinen yritys, jossa keskitytään henkilökohtaiseen palveluun ja hyvinvointiin.",
        p1:
          "[Kirjoita tähän lyhyt esittely. Kerro kuka olet, millainen taustasi on hieronnassa ja mistä olet innostunut.]",
        p2:
          "[Voit kertoa myös, miksi perustit Komiformin ja miten haluat auttaa asiakkaitasi voimaan paremmin arjessa.]",
      },
      contact: {
        eyebrow: "Yhteystiedot",
        title: "Varaa aika tai kysy lisää",
        lead: "Ota yhteyttä ajanvaraukseen tai lisätietoja varten. Vastaan mahdollisimman pian.",
        booking: "Ajanvaraus puhelimitse, tekstiviestillä tai sähköpostilla.",
        phoneLabel: "Puhelin",
        phoneValue: "050 361 5015",
        emailLabel: "Sähköposti",
        emailValue: "nina.back.kjallberg@gmail.com",
        areaLabel: "Paikka",
        areaValue: "Vaasantie 2000, Ylimarkku",
      },
      footer: {
        tagline: "Hieronta & hyvinvointi",
        rights: "Kaikki oikeudet pidätetään."
      }
    },

    en: {
      meta: {
        title: "Komiform – Massage",
        description:
          "Komiform offers classic massage and personal training programme advice. See pricing and get in touch to book an appointment.",
        ogLocale: "en_GB"
      },
      skip: "Skip to content",
      lang: { label: "Language" },
      nav: { services: "Services", prices: "Prices", about: "About", contact: "Contact" },
      hero: {
        eyebrow: "Massage & wellbeing",
        title: "A break for your body.",
        titleSoft: "Time for you.",
        lead:
          "Komiform offers professional massage in a calm, personal setting. Get help to relax, recover, and feel better in everyday life.",
        ctaPrimary: "Book an appointment",
        ctaSecondary: "View prices",
        point1: "Personal treatment",
        point2: "Calm & safe environment",
        point3: "Local & personal",
        note: "* This content is a temporary placeholder. Replace it with your own details."
      },
      services: {
        eyebrow: "Services",
        title: "Simple services for your wellbeing",
        lead:
          "At Komiform you get personal help with a focus on recovery and wellbeing. The treatment is adapted to your needs.",
        card1: {
          tag: "60 minutes",
          title: "Classic massage",
          text:
            "A relaxing, restorative full-body massage that eases tension, improves circulation, and helps you feel better."
        },
        card2: {
          tag: "Individual",
          title: "Training programme advice",
          text:
            "Personal guidance and a training programme tailored to your goals, everyday life, and starting point."
        }
      },
      prices: {
        eyebrow: "Prices",
        title: "Clear, simple pricing",
        lead: "Simple, clear pricing with no fuss.",
        item1: { name: "Classic massage", meta: "60 min", price: "60 €" },
        item2: {
          name: "Training programme advice",
          meta: "Individual plan based on your goals",
          price: "By agreement"
        },
        note: "Not sure which service is right for you? Get in touch and I’ll be happy to help."
      },
      about: {
        eyebrow: "About me",
        title: "Local, personal, and close by",
        lead: "Komiform is a small local business focused on personal service and wellbeing.",
        p1:
          "[Write a short introduction here. Tell people who you are, your background in massage, and what you care about.]",
        p2:
          "[You can also share why you started Komiform and how you want to help your clients feel better in everyday life.]",
      },
      contact: {
        eyebrow: "Contact",
        title: "Book a time or ask a question",
        lead: "Get in touch to book or to ask for more information. I’ll get back to you as soon as possible.",
        booking: "Bookings by phone, SMS, or email.",
        phoneLabel: "Phone",
        phoneValue: "050 361 5015",
        emailLabel: "Email",
        emailValue: "nina.back.kjallberg@gmail.com",
        areaLabel: "Location",
        areaValue: "Vaasantie 2000, Ylimarkku",
      },
      footer: {
        tagline: "Massage & wellbeing",
        rights: "All rights reserved."
      }
    }
  };

  function getNested(obj, path) {
    return path.split(".").reduce(function (acc, part) {
      return acc && Object.prototype.hasOwnProperty.call(acc, part) ? acc[part] : undefined;
    }, obj);
  }

  function normalizeLang(lang) {
    if (!lang) return DEFAULT_LANG;
    var lower = String(lang).toLowerCase();
    if (SUPPORTED.indexOf(lower) !== -1) return lower;
    var base = lower.split("-")[0];
    return SUPPORTED.indexOf(base) !== -1 ? base : DEFAULT_LANG;
  }

  function getInitialLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return normalizeLang(stored);
    } catch (e) {
      /* localStorage may be unavailable */
    }
    return DEFAULT_LANG;
  }

  function setMetaContent(selector, value) {
    var el = document.querySelector(selector);
    if (el && typeof value === "string") {
      el.setAttribute("content", value);
    }
  }

  function applyLanguage(lang) {
    var safeLang = normalizeLang(lang);
    var dict = translations[safeLang] || translations[DEFAULT_LANG];

    document.documentElement.lang = safeLang;

    // Update visible text nodes
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var value = getNested(dict, key);
      if (typeof value === "string") {
        nodes[i].textContent = value;
      }
    }

    // Update image alt text
    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var k = 0; k < altNodes.length; k++) {
      var altKey = altNodes[k].getAttribute("data-i18n-alt");
      var altValue = getNested(dict, altKey);
      if (typeof altValue === "string") {
        altNodes[k].setAttribute("alt", altValue);
      }
    }

    // Update document/meta
    if (dict.meta) {
      if (dict.meta.title) document.title = dict.meta.title;
      if (dict.meta.description) {
        setMetaContent('meta[name="description"]', dict.meta.description);
        setMetaContent('meta[property="og:description"]', dict.meta.description);
      }
      if (dict.meta.title) {
        setMetaContent('meta[property="og:title"]', dict.meta.title);
      }
      if (dict.meta.ogLocale) {
        setMetaContent('meta[property="og:locale"]', dict.meta.ogLocale);
      }
    }

    // Update toggle button states
    var buttons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var isActive = btn.getAttribute("data-lang") === safeLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function initLanguageSwitcher() {
    var buttons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang");
        applyLanguage(lang);
      });
    }
  }

  function initYear() {
    var yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initYear();
    initLanguageSwitcher();
    applyLanguage(getInitialLang());
  });
})();
