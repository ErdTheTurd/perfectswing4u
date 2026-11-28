(function () {
  "use strict";

  var STORAGE_KEY = "ps4u-lang";

  var dict = {
    en: {
      skip: "Skip to content",
      menu: "Menu",
      navAbout: "About",
      navPricing: "Lessons",
      navCoaches: "Coaches",
      navReviews: "Reviews",
      navVisit: "Visit",
      ctaBook: "Book a lesson",
      ctaMap: "Directions",
      heroTitle: "Come hit indoors on N\u00A0Mesa.",
      heroLead:
        "Cool bay on Mesa. Every shot gets FlightScope numbers, video from two angles, and Capto on the putter when you need it. Lessons and fittings with Yaser Garcia and Memo Vega.",
      heroMetaAddr: "5864 N Mesa St, Suite A",
      heroMetaHours: "Mon‑Fri 10am‑7pm",
      heroMetaClosed: "Closed weekends",
      aboutTitle: "Out of the heat. Onto the mat.",
      aboutCopy:
        "On Mesa, next to Another Broken Egg Cafe. Full‑hour lessons, club fittings, and a pro shop. No tee times. No waiting on weather. Walk in when a coach is free. Need a set? Clubs are here.",
      processTitle: "How a lesson runs",
      processSub: "Book on Square. Sixty minutes. Something you can practice tomorrow.",
      step1t: "Grab a time on Square",
      step1d:
        "Book online, call (915) 449-3613, or walk in if a coach is free. Give 24 hours if you need to move it. Miss without notice and you forfeit 50%.",
      step2t: "See what the ball is doing",
      step2d:
        "FlightScope logs ball speed, launch, spin, and carry on every shot. Face-on and down-the-line video. Capto on the putter for path, face, and tempo.",
      step3t: "Walk out with a clear fix",
      step3d:
        "We pick one or two changes that actually move your swing. Not a laundry list. You leave with drills for the range and the course.",
      priceTitle: "What it costs. What you get.",
      priceSub: "You work with one coach. FlightScope and video are in the hour. Book on Square.",
      pPrivate: "Private Lesson",
      pPrivateDesc: "60 min · FlightScope & video",
      pJunior: "Junior Lesson",
      pJuniorDesc: "60 min · young golfers",
      pHS: "High School Lesson",
      pHSDesc: "60 min · competitive prep",
      pPut: "Putting Analysis",
      pPutDesc: "30 min · Capto sensor",
      pDriver: "Driver Fitting",
      pDriverDesc: "Head, shaft, loft to your numbers",
      pIron: "Iron Fitting",
      pIronDesc: "Flex, length, lie, grip",
      pBag: "Full Bag Fitting",
      pBagDesc: "Driver through wedges",
      pBundle: "Swing + Putting Bundle",
      pBundleDesc:
        "Three 60-minute swing lessons and two 30-minute Capto putting sessions. Five visits, one plan.",
      policy:
        "Need to reschedule? Give 24 hours. No-shows forfeit 50% of the lesson fee. All booking goes through Square.",
      techTitle: "Gear on the bay",
      techSub: "Here’s what FlightScope, video, Capto, and fittings do in a lesson.",
      tech1t: "FlightScope",
      tech1m: "Launch monitor · every full swing",
      tech1d:
        "You see ball speed, launch, spin, and carry after each shot. Your coach ties those numbers to a slice, a thin hit, or yards you left behind. Hit again. Check if it moved.",
      tech2t: "Multi-angle video",
      tech2m: "Face-on · down-the-line",
      tech2d:
        "Two cameras on the same swing. Freeze a frame, name the move, then compare the next one. You watch what your coach watches.",
      tech3t: "Capto putting",
      tech3m: "Sensor on the putter · 30-min analysis",
      tech3d:
        "Path, face angle, and tempo through the stroke. Yaser is Capto Putting certified. The $75 putting analysis runs on this sensor.",
      tech4t: "Club fitting",
      tech4m: "Driver · irons · full bag",
      tech4d:
        "Head, shaft, loft, flex, length, lie, and grip set to your FlightScope numbers. Driver $60, irons $80, full bag $160. Memo handles fittings.",
      coachTitle: "Who you’ll work with",
      coachSub:
        "PGA, TPI, Capto, and ADM on staff. First-timers through high school. Women, military, and veterans are welcome.",
      yaserRole: "Head coach & founder",
      yaserTour: "U.S. Kids Golf tour director, El Paso chapter.",
      memoRole: "Instructor & club fitting specialist",
      memoCred: "Club fitting specialist",
      brandsTitle: "Pro shop brands",
      reviewsTitle: "What golfers said after booking",
      reviewsSub: "Posted on perfectswing4u.org. We didn’t edit them.",
      visitTitle: "We’re on N Mesa",
      visitSub: "On Mesa, next to Another Broken Egg Cafe.",
      addrLabel: "Address",
      directions: "Open in Google Maps",
      hoursLabel: "Hours",
      monFri: "Mon‑Fri",
      hoursRange: "10am‑7pm",
      weekend: "Sat–Sun",
      closed: "Closed",
      contactLabel: "Contact",
      bookLabel: "Booking",
      bookBody:
        "Square only. Give 24 hours to reschedule. Miss without notice and you forfeit 50%.",
      ctaTitle: "Book on Square. Open Mon‑Fri 10am‑7pm.",
      ctaCopy:
        "Call (915) 449-3613, or walk in if a coach is free. Bring your clubs, or use ours.",
      footerTag: "Indoor golf academy · El Paso, TX",
      follow: "Follow",
      rights: "© Perfect Swing 4U Golf Academy",
      altBaySwing:
        "Adult golfer at the top of a backswing in the indoor simulator bay, facing a golf course on the projection screen with a green hitting mat and turf",
      altBayScreen:
        "Indoor simulator bay with a golf course on the screen, green hitting mat, golf balls, and orange alignment sticks in a bag",
      altProShopClubs:
        "Pro shop floor with a Mizuno club display rack, staff bags, and Titleist and PXG bags by the window",
    },
    es: {
      skip: "Saltar al contenido",
      menu: "Menú",
      navAbout: "Acerca",
      navPricing: "Clases",
      navCoaches: "Entrenadores",
      navReviews: "Reseñas",
      navVisit: "Visita",
      ctaBook: "Reservar clase",
      ctaMap: "Cómo llegar",
      heroTitle: "Ven a pegar bajo techo en N\u00A0Mesa.",
      heroLead:
        "Bahía fresca en Mesa. Cada golpe sale con números FlightScope, video desde dos ángulos y Capto en el putter cuando lo necesitas. Clases y ajuste de palos con Yaser Garcia y Memo Vega.",
      heroMetaAddr: "5864 N Mesa St, Suite A",
      heroMetaHours: "Lun‑Vie 10am‑7pm",
      heroMetaClosed: "Cerrado fines de semana",
      aboutTitle: "Fuera del calor. Al tapete.",
      aboutCopy:
        "En Mesa, junto a Another Broken Egg Cafe. Lecciones de una hora completa, ajuste de palos y tienda de golf. Sin horarios de salida. Sin esperar al clima. Entra si hay entrenador libre. ¿Necesitas un juego? Hay palos aquí.",
      processTitle: "Así corre una clase",
      processSub: "Reserva en Square. Sesenta minutos. Algo que puedes practicar mañana.",
      step1t: "Agarra un horario en Square",
      step1d:
        "Reserva en línea, llama al (915) 449-3613, o entra si hay entrenador libre. Avisa con 24 horas si necesitas moverla. Si faltas sin aviso, pierdes el 50%.",
      step2t: "Mira qué hace la pelota",
      step2d:
        "FlightScope registra velocidad de la pelota, lanzamiento, efecto y distancia de vuelo (carry) en cada golpe. Video de frente y desde atrás. Capto en el putter para trayectoria, cara y ritmo.",
      step3t: "Sal con un ajuste claro",
      step3d:
        "Elegimos uno o dos cambios que de verdad muevan tu swing. No una lista larga. Te vas con ejercicios para el campo de práctica y el campo.",
      priceTitle: "Cuánto cuesta. Qué incluye.",
      priceSub: "Trabajas con un entrenador. FlightScope y video van en la hora. Reserva en Square.",
      pPrivate: "Clase privada",
      pPrivateDesc: "60 min · FlightScope y video",
      pJunior: "Clase junior",
      pJuniorDesc: "60 min · golfistas jóvenes",
      pHS: "Clase de preparatoria",
      pHSDesc: "60 min · prep competitiva",
      pPut: "Análisis de putting",
      pPutDesc: "30 min · sensor Capto",
      pDriver: "Ajuste de driver",
      pDriverDesc: "Cabeza, varilla y loft a tus números",
      pIron: "Ajuste de hierros",
      pIronDesc: "Flexibilidad, largo, lie, grip",
      pBag: "Ajuste de bolsa completa",
      pBagDesc: "Driver a wedges",
      pBundle: "Paquete swing + putting",
      pBundleDesc:
        "Tres clases de swing de 60 minutos y dos sesiones Capto de 30 minutos. Cinco visitas, un plan.",
      policy:
        "¿Necesitas reprogramar? Avisa con 24 horas. Si faltas sin aviso, pierdes el 50% de la clase. Toda reserva va por Square.",
      techTitle: "Equipo en la bahía",
      techSub: "Esto es lo que hacen FlightScope, video, Capto y el ajuste de palos en una clase.",
      tech1t: "FlightScope",
      tech1m: "Monitor de lanzamiento · cada swing completo",
      tech1d:
        "Ves velocidad de la pelota, lanzamiento, efecto y distancia de vuelo (carry) después de cada golpe. Tu entrenador liga esos números a un slice, un golpe delgado o yardas que dejaste. Pegas otra vez. Revisas si se movió.",
      tech2t: "Video multiángulo",
      tech2m: "De frente · desde atrás",
      tech2d:
        "Dos cámaras del mismo swing. Congelas un cuadro, nombras el movimiento y comparas el siguiente. Ves lo que ve tu entrenador.",
      tech3t: "Putting Capto",
      tech3m: "Sensor en el putter · análisis de 30 min",
      tech3d:
        "Trayectoria, ángulo de cara y ritmo en el golpe. Yaser está certificado en Capto Putting. El análisis de $75 corre con este sensor.",
      tech4t: "Ajuste de palos",
      tech4m: "Driver · hierros · bolsa completa",
      tech4d:
        "Cabeza, varilla, loft, flexibilidad, largo, lie y grip alineados a tus números de FlightScope. Driver $60, hierros $80, bolsa completa $160. Memo se encarga del ajuste.",
      coachTitle: "Con quién vas a trabajar",
      coachSub:
        "PGA, TPI, Capto y ADM en el equipo. Desde el primer día hasta preparatoria. Mujeres, militares y veteranos son bienvenidos.",
      yaserRole: "Entrenador principal y fundador",
      yaserTour: "Director de tour U.S. Kids Golf, capítulo El Paso.",
      memoRole: "Instructor y especialista en ajuste de palos",
      memoCred: "Especialista en ajuste de palos",
      brandsTitle: "Marcas de la tienda de golf",
      reviewsTitle: "Lo que dijeron golfistas después de reservar",
      reviewsSub: "Publicado en perfectswing4u.org. No lo editamos.",
      visitTitle: "Estamos en N Mesa",
      visitSub: "En Mesa, junto a Another Broken Egg Cafe.",
      addrLabel: "Dirección",
      directions: "Abrir en Google Maps",
      hoursLabel: "Horario",
      monFri: "Lun‑Vie",
      hoursRange: "10am‑7pm",
      weekend: "Sáb–Dom",
      closed: "Cerrado",
      contactLabel: "Contacto",
      bookLabel: "Reservas",
      bookBody:
        "Solo Square. Avisa con 24 horas para reprogramar. Si faltas sin aviso, pierdes el 50%.",
      ctaTitle: "Reserva en Square. Abierto Lun‑Vie 10am‑7pm.",
      ctaCopy:
        "Llama al (915) 449-3613, o entra si hay entrenador libre. Trae tus palos, o usa los nuestros.",
      footerTag: "Academia de golf bajo techo · El Paso, TX",
      follow: "Síguenos",
      rights: "© Perfect Swing 4U Golf Academy",
      altBaySwing:
        "Golfista adulto en la cima del backswing en la bahía del simulador bajo techo, frente a un campo en la pantalla de proyección con tapete verde y césped",
      altBayScreen:
        "Bahía del simulador bajo techo con un campo en la pantalla, tapete verde, pelotas y varillas de alineación naranjas en una bolsa",
      altProShopClubs:
        "Piso de la tienda de golf con exhibidor de palos Mizuno, bolsas de staff y bolsas Titleist y PXG junto a la ventana",
    },
  };

  var yaserBio = {
    en: "Over thirteen years of competitive golf. Full swings with FlightScope and video. Capto putting and TPI-informed movement. Juniors from a first grip through high school.",
    es: "Más de trece años de golf competitivo. Swings completos con FlightScope y video. Putting Capto y movimiento con TPI. Jóvenes desde el primer grip hasta preparatoria.",
  };

  var memoBio = {
    en: "ADM certified. Private lessons and fittings with plain talk and visualization. Beginners through competitive high school. Driver, iron, and full-bag fittings built on FlightScope numbers.",
    es: "Certificado ADM. Clases privadas y ajuste de palos con plática clara y visualización. Desde principiantes hasta preparatoria competitiva. Ajustes de driver, hierros y bolsa completa con números FlightScope.",
  };

  function applyLang(lang) {
    var pack = dict[lang] || dict.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (pack[key] != null) el.setAttribute("alt", pack[key]);
    });
    var yaser = document.getElementById("yaser-bio");
    var memo = document.getElementById("memo-bio");
    if (yaser) yaser.textContent = yaserBio[lang] || yaserBio.en;
    if (memo) memo.textContent = memoBio[lang] || memoBio.en;

    var enBtn = document.getElementById("lang-en");
    var esBtn = document.getElementById("lang-es");
    if (enBtn) enBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    if (esBtn) esBtn.setAttribute("aria-pressed", lang === "es" ? "true" : "false");

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function initLang() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}
    var lang = saved === "es" || saved === "en" ? saved : "en";
    applyLang(lang);

    var enBtn = document.getElementById("lang-en");
    var esBtn = document.getElementById("lang-es");
    if (enBtn) enBtn.addEventListener("click", function () { applyLang("en"); });
    if (esBtn) esBtn.addEventListener("click", function () { applyLang("es"); });
  }

  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLang();
    initNav();
  });
})();
