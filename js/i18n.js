(() => {
  'use strict';

  /* English text (as written in index.html) -> Spanish.
     Keys are matched after collapsing whitespace, so keep them identical to the HTML. */
  const ES = {
    // Header and navigation
    "Menu": "Menú",
    "About": "Sobre mí",
    "Transition": "Trayectoria",
    "Projects": "Proyectos",
    "Skills": "Habilidades",
    "AI": "IA",
    "Goals": "Objetivos",
    "Contact": "Contacto",
    "Skip to main content": "Saltar al contenido principal",
    "Aitor Sáez Tornay — back to top": "Aitor Sáez Tornay — volver arriba",
    "Main navigation": "Navegación principal",

    // Hero
    "Dublin, Ireland · Open to software internships": "Dublín, Irlanda · Abierto a prácticas en software",
    "Web Application Development Student • Software, Cloud & Technical Problem-Solving": "Estudiante de Desarrollo de Aplicaciones Web • Software, Cloud y resolución técnica de problemas",
    "More than 10 years in industrial automation and robotics, now building web applications and cloud foundations. I bring field-tested troubleshooting, systems thinking and international experience to software teams.": "Más de 10 años en automatización industrial y robótica; ahora construyo aplicaciones web y bases de cloud. Aporto diagnóstico probado en campo, pensamiento sistémico y experiencia internacional a equipos de software.",
    "See the transition": "Ver la trayectoria",
    "Get in touch": "Contactar",
    "Download CV (EN, PDF)": "Descargar CV (inglés, PDF)",
    "Download CV (ES, PDF)": "Descargar CV (español, PDF)",
    "Experience": "Experiencia",
    "10+ years": "10+ años",
    "Studying": "Formación",
    "DAW · 2025–Present": "DAW · 2025–actualidad",
    "AWS · In progress": "AWS · En curso",
    "Automation": "Automatización",
    "Transition in progress": "Transición en curso",
    "Industrial systems → software engineering": "Sistemas industriales → ingeniería de software",
    "Scroll to explore": "Desliza para explorar",

    // About
    "About me": "Sobre mí",
    "From commissioning machines to building for the web.": "De poner en marcha máquinas a construir para la web.",
    "The same instincts apply in both worlds: understand the system, find the fault, and build something that works reliably.": "Los mismos instintos sirven en ambos mundos: entender el sistema, encontrar la avería y construir algo que funcione de forma fiable.",
    "I am a": "Soy",
    "Web Application Development student": "estudiante de Desarrollo de Aplicaciones Web",
    "with more than 10 years of experience in industrial automation, robotics and complex technical environments.": "con más de 10 años de experiencia en automatización industrial, robótica y entornos técnicos complejos.",
    "I am currently developing skills in frontend and backend development, databases, APIs, Docker and AWS cloud fundamentals. My background is built on troubleshooting under pressure, analysing complex systems, working with international teams and delivering reliable technical solutions.": "Actualmente desarrollo habilidades en frontend y backend, bases de datos, APIs, Docker y fundamentos de AWS cloud. Mi base es el diagnóstico bajo presión, el análisis de sistemas complejos, el trabajo con equipos internacionales y la entrega de soluciones técnicas fiables.",
    "I am highly motivated to transition into software development through an internship where I can continue learning, contribute to real-world projects and grow as a developer.": "Estoy muy motivado para dar el salto al desarrollo de software a través de unas prácticas donde pueda seguir aprendiendo, contribuir a proyectos reales y crecer como desarrollador.",
    "Systems thinking": "Pensamiento sistémico",
    "PLC routines, motion control and software all depend on clear logic and reliable interfaces.": "Las rutinas de PLC, el control de movimiento y el software dependen de una lógica clara y de interfaces fiables.",
    "Field-tested troubleshooting": "Diagnóstico probado en campo",
    "Diagnosing electrical, mechanical and software issues during live start-ups and deployments.": "Diagnóstico de problemas eléctricos, mecánicos y de software durante puestas en marcha y despliegues en vivo.",
    "International collaboration": "Colaboración internacional",
    "Direct work with customers and technical teams across Europe and the Americas.": "Trabajo directo con clientes y equipos técnicos en Europa y América.",
    "Cloud foundations": "Bases de cloud",
    "AWS Academy Cloud Foundations in progress, with hands-on work in the AWS Learner Lab.": "AWS Academy Cloud Foundations en curso, con práctica en AWS Learner Lab.",
    "First portfolio project": "Primer proyecto del portfolio",
    "This website": "Esta web",
    "A responsive one-page portfolio built from scratch with semantic HTML, custom CSS and vanilla JavaScript. No frameworks, no build step, no trackers.": "Un portfolio de una sola página, adaptable a móvil, creado desde cero con HTML semántico, CSS propio y JavaScript puro. Sin frameworks, sin proceso de compilación y sin rastreadores.",
    "This website — the first portfolio project": "Esta web — el primer proyecto del portfolio",
    "Screenshot of the Aitor Sáez Tornay portfolio homepage": "Captura de la página de inicio del portfolio de Aitor Sáez Tornay",
    "View screenshot": "Ver captura",
    "Accessibility": "Accesibilidad",
    "Technologies used": "Tecnologías utilizadas",

    // Career transition
    "Career transition": "Trayectoria profesional",
    "A path built on systems, not shortcuts.": "Un camino construido sobre sistemas, no sobre atajos.",
    "Industrial Automation and Robotics → Technical Problem-Solving → Web Application Development → Cloud and Software Engineering.": "Automatización industrial y robótica → Resolución técnica de problemas → Desarrollo de Aplicaciones Web → Cloud e ingeniería de software.",
    "Stage 01": "Etapa 01",
    "Stage 02": "Etapa 02",
    "Stage 03": "Etapa 03",
    "Stage 04": "Etapa 04",
    "Foundation": "Base",
    "Field experience": "Experiencia de campo",
    "2025–Present": "2025–actualidad",
    "Next": "Siguiente",
    "Industrial Automation & Robotics": "Automatización industrial y robótica",
    "Higher Technician in Industrial Automation and Robotics (CFGS ARI), 2012–2014, followed by hands-on roles at IML Solutions (2015–2024) and Industrias Climber SA (Feb 2025–Jun 2026).": "Técnico Superior en Automatización y Robótica Industrial (CFGS ARI), 2012–2014, seguido de puestos prácticos en IML Solutions (2015–2024) e Industrias Climber SA (feb 2025–jun 2026).",
    "PLC programming": "Programación de PLC",
    "Robotic cells": "Celdas robotizadas",
    "Industrial networks": "Redes industriales",
    "Commissioning": "Puesta en marcha",
    "Technical Problem-Solving": "Resolución técnica de problemas",
    "Diagnosed electrical, mechanical and software-related issues during machine start-ups and customer deployments. Analysed complex system failures and implemented reliable solutions under operational deadlines.": "Diagnostiqué problemas eléctricos, mecánicos y de software durante puestas en marcha y despliegues en clientes. Analicé fallos complejos de sistemas e implanté soluciones fiables bajo plazos operativos.",
    "Troubleshooting": "Diagnóstico de averías",
    "Root-cause analysis": "Análisis de causa raíz",
    "International teams": "Equipos internacionales",
    "Technical handovers": "Entregas técnicas",
    "Web Application Development": "Desarrollo de Aplicaciones Web",
    "Studying the Higher Diploma in Web Application Development (CFGS DAW) at IES San Vicente, with training in frontend and backend development, programming, databases, APIs, software development and deployment.": "Cursando el Grado Superior en Desarrollo de Aplicaciones Web (CFGS DAW) en el IES San Vicente, con formación en frontend y backend, programación, bases de datos, APIs, desarrollo de software y despliegue.",
    "Java & C#": "Java y C#",
    "SQL & PL/SQL": "SQL y PL/SQL",
    "Cloud and Software Engineering": "Cloud e ingeniería de software",
    "Building cloud foundations through AWS Academy Cloud Foundations and the AWS Learner Lab, while developing skills in Docker, VPS deployment and AI-assisted development.": "Construyendo bases de cloud con AWS Academy Cloud Foundations y AWS Learner Lab, mientras desarrollo habilidades en Docker, despliegue en VPS y desarrollo asistido por IA.",
    "AI-assisted development": "Desarrollo asistido por IA",

    // Projects
    "Field projects": "Proyectos de campo",
    "International deployments, mapped by region.": "Despliegues internacionales, por región.",
    "A selection of field deployments, grouped by region. Photos open in a viewer, and locations without a photo are marked as field locations.": "Una selección de despliegues de campo, agrupados por región. Las fotos se abren en un visor, y las ubicaciones sin foto se marcan como ubicaciones de campo.",
    "Filter projects by region": "Filtrar proyectos por región",
    "All": "Todos",
    "North America": "Norteamérica",
    "Latin America": "Latinoamérica",
    "Caribbean": "Caribe",
    "Europe": "Europa",
    "Event": "Evento",
    "5 locations": "5 ubicaciones",
    "3 locations": "3 ubicaciones",
    "1 location": "1 ubicación",
    "1 event": "1 evento",
    "Installing a lateral robot together with an anthropomorphic end-of-line robot.": "Instalación de un robot lateral junto a un robot antropomórfico de final de línea.",
    "Field photos": "Fotos de campo",
    "Field photo": "Foto de campo",
    "Field location": "Ubicación de campo",
    "On-site installation, service and technical training.": "Instalación, servicio y formación técnica in situ.",
    "On-site installation, service and technical training at Berry Global in Cumberland, Maryland.": "Instalación, servicio y formación técnica in situ en Berry Global, Cumberland (Maryland).",
    "View location": "Ver ubicación",
    "View Berry Global, Cumberland on Google Maps (opens in a new tab)": "Ver Berry Global, Cumberland en Google Maps (se abre en una pestaña nueva)",
    "Quebec": "Quebec",
    "Mexico": "México",
    "Trinidad and Tobago": "Trinidad y Tobago",
    "Netherlands": "Países Bajos",
    "Germany": "Alemania",
    "London, England": "Londres, Inglaterra",
    "Robot detail on the line.": "Detalle de robot en la línea.",
    "Handle and bucket leave the injection mould and are assembled before the finished set is handed to the operator.": "La asa y el cubo salen del molde de inyección y se ensamblan antes de entregar el conjunto terminado al operario.",
    "Participation in K2022.": "Participación en K2022.",
    "Watch the K2022 video": "Ver el vídeo de K2022",
    "Event photo + video": "Foto y vídeo del evento",
    "View photo": "Ver foto",
    "Chicago — the robot cell during installation.": "Chicago — la celda robotizada durante la instalación.",
    "Chicago — robot teach pendant showing data registers during commissioning.": "Chicago — teach pendant del robot mostrando registros de datos durante la puesta en marcha.",
    "Quito — robot detail on the line.": "Quito — detalle del robot en la línea.",
    "London — handle and bucket leave the injection mould and are assembled before being handed to the operator.": "Londres — la asa y el cubo salen del molde de inyección y se ensamblan antes de entregarlos al operario.",
    "K2022 — participation at the trade fair.": "K2022 — participación en la feria.",
    "Yellow industrial robot arm beside pallets and stacked containers in a Chicago production facility.": "Brazo robótico industrial amarillo junto a palés y contenedores apilados en una planta de producción de Chicago.",
    "Robot teach pendant showing data registers, with a yellow robot arm in the background during the Chicago installation.": "Teach pendant del robot mostrando registros de datos, con un brazo robótico amarillo al fondo durante la instalación de Chicago.",
    "Close-up of a robot gripper and pneumatic control manifold on a production line.": "Primer plano de una pinza robótica y un colector de control neumático en una línea de producción.",
    "Mechanism that assembles a plastic handle onto a bucket before handing the finished set to the operator.": "Mecanismo que ensambla una asa de plástico en un cubo antes de entregar el conjunto terminado al operario.",
    "Automation exhibit with IML machinery in a crowded trade fair hall at K2022.": "Stand de automatización con maquinaria IML en un abarrotado pabellón de la feria K2022.",

    // Lightbox and video dialog
    "Project photo": "Foto del proyecto",
    "Close photo viewer": "Cerrar visor de fotos",
    "Close video": "Cerrar vídeo",
    "K2022 — The future of food packaging": "K2022 — El futuro del envasado de alimentos",
    "IML Solutions & Netstal · 2:25": "IML Solutions y Netstal · 2:25",
    "Open this video on Vimeo": "Abrir este vídeo en Vimeo",

    // Skills
    "Technical skills": "Habilidades técnicas",
    "A stack built from both sides of the system.": "Un stack construido desde los dos lados del sistema.",
    "Software and industrial experience, grouped by the categories listed in the CV.": "Experiencia en software e industria, agrupada por las categorías del CV.",
    "Databases": "Bases de datos",
    "Programming": "Programación",
    "Cloud & Deployment": "Cloud y despliegue",
    "Tools": "Herramientas",
    "AI-Assisted Dev": "Desarrollo asistido por IA",
    "AWS fundamentals": "Fundamentos de AWS",
    "AI coding assistants": "Asistentes de código IA",
    "Manual review": "Revisión manual",
    "Testing": "Pruebas",
    "Hands-on practice": "Práctica",
    "Programming and networking from the field, alongside the software stack.": "Programación y redes de campo, junto al stack de software.",
    "Networking": "Redes",
    "PLC programming and diagnostics in CODESYS during a machine build.": "Programación y diagnóstico de PLC en CODESYS durante la construcción de una máquina.",
    "Laptop running CODESYS PLC programming software in a workshop.": "Portátil ejecutando el software de programación de PLC CODESYS en un taller.",
    "Two laptops connected to a control cabinet during commissioning and network checks.": "Dos portátiles conectados a un armario de control durante la puesta en marcha y las comprobaciones de red.",
    "Two laptops connected to an industrial control cabinet during commissioning.": "Dos portátiles conectados a un armario de control industrial durante la puesta en marcha.",

    // AWS
    "Formal cloud training, in progress alongside the Web Application Development diploma.": "Formación oficial en cloud, en curso junto al grado de Desarrollo de Aplicaciones Web.",
    "In progress": "En curso",
    "Building a practical cloud vocabulary.": "Construyendo un vocabulario práctico de cloud.",
    "Foundational training in AWS cloud concepts, core services, security, storage, networking and basic cloud deployment via AWS Learner Lab.": "Formación básica en conceptos de cloud de AWS, servicios principales, seguridad, almacenamiento, redes y despliegue básico mediante AWS Learner Lab.",
    "Cloud concepts": "Conceptos de cloud",
    "Core ideas behind cloud computing and AWS services.": "Ideas clave de la computación en cloud y de los servicios de AWS.",
    "Core services": "Servicios principales",
    "Foundational AWS service categories and their purpose.": "Categorías básicas de servicios de AWS y su finalidad.",
    "Security, storage & networking": "Seguridad, almacenamiento y redes",
    "Foundational concepts across the three areas.": "Conceptos básicos de las tres áreas.",
    "Basic cloud deployment in a hands-on learning environment.": "Despliegue básico de cloud en un entorno de aprendizaje práctico.",

    // AI
    "Using AI as a tool, not a substitute for understanding.": "Usar la IA como herramienta, no como sustituto de entender.",
    "The CV lists Claude Code, OpenAI Codex and AI coding assistants for learning, prototyping, debugging, technical research and documentation, with manual review and testing.": "El CV incluye Claude Code, OpenAI Codex y asistentes de código IA para aprender, prototipar, depurar, investigar técnicamente y documentar, con revisión manual y pruebas.",
    "Where I use it": "Dónde la uso",
    "Learning new concepts and APIs": "Aprender conceptos y APIs nuevas",
    "Prototyping small ideas": "Prototipar pequeñas ideas",
    "Debugging and technical research": "Depuración e investigación técnica",
    "Documentation": "Documentación",
    "How I keep it reliable": "Cómo lo mantengo fiable",
    "AI output is paired with manual review and testing before it becomes part of the work.": "El resultado de la IA se acompaña de revisión manual y pruebas antes de formar parte del trabajo.",

    // Goals
    "Current learning goals": "Objetivos de aprendizaje actuales",
    "What I am working towards now.": "En qué estoy trabajando ahora.",
    "Based in Dublin and available for software development internships and work placement opportunities.": "Con base en Dublín y disponible para prácticas en desarrollo de software.",
    "Complete the DAW diploma": "Terminar el grado DAW",
    "Finish the Higher Diploma in Web Application Development (CFGS DAW), 2025–Present.": "Terminar el Grado Superior en Desarrollo de Aplicaciones Web (CFGS DAW), 2025–actualidad.",
    "Progress through AWS": "Avanzar en AWS",
    "Continue AWS Academy Cloud Foundations and practise basic cloud deployment via AWS Learner Lab.": "Continuar con AWS Academy Cloud Foundations y practicar despliegues básicos de cloud en AWS Learner Lab.",
    "Deepen full-stack skills": "Profundizar en habilidades full-stack",
    "Continue developing skills in frontend and backend development, databases, APIs, Docker and AWS cloud fundamentals.": "Seguir desarrollando habilidades en frontend y backend, bases de datos, APIs, Docker y fundamentos de AWS cloud.",
    "Start in software": "Empezar en software",
    "Secure a software development internship or work placement where I can learn, contribute to real-world projects and grow as a developer.": "Conseguir unas prácticas en desarrollo de software donde pueda aprender, contribuir a proyectos reales y crecer como desarrollador.",

    // Contact and footer
    "Let’s build something reliable.": "Construyamos algo fiable.",
    "Based in Dublin, Ireland. Available for software development internships and work placement opportunities.": "Con base en Dublín, Irlanda. Disponible para prácticas en desarrollo de software.",
    "Dublin, Ireland": "Dublín, Irlanda",
    "Email": "Correo",
    "GitHub profile (opens in a new tab)": "Perfil de GitHub (se abre en una pestaña nueva)",
    "LinkedIn profile (opens in a new tab)": "Perfil de LinkedIn (se abre en una pestaña nueva)",
    "Aitor Sáez Tornay. Built with HTML, CSS and JavaScript.": "Aitor Sáez Tornay. Creado con HTML, CSS y JavaScript.",
    "Back to top": "Volver arriba",

    // Document metadata
    "Aitor Sáez Tornay | Web Application Development Portfolio": "Aitor Sáez Tornay | Portfolio de Desarrollo de Aplicaciones Web",
    "Portfolio of Aitor Sáez Tornay, a Web Application Development student with more than 10 years of experience in industrial automation and robotics, transitioning into software engineering and cloud.": "Portfolio de Aitor Sáez Tornay, estudiante de Desarrollo de Aplicaciones Web con más de 10 años de experiencia en automatización industrial y robótica, en transición hacia la ingeniería de software y cloud.",
    "From industrial automation and robotics to web application development, cloud and software engineering.": "De la automatización industrial y la robótica al desarrollo de aplicaciones web, cloud e ingeniería de software.",
    "Aitor Sáez Tornay portfolio homepage": "Página de inicio del portfolio de Aitor Sáez Tornay"
  };

  const ATTRIBUTES = ['alt', 'aria-label', 'title', 'data-caption', 'data-alt', 'data-video-title', 'content'];
  const STORAGE_KEY = 'portfolio-lang';
  const toggle = document.querySelector('#lang-toggle');
  const textOriginal = new Map();   // text node -> English text
  const attrOriginal = new Map();   // element -> { attribute: English value }

  const translate = (english) => {
    const key = english.replace(/\s+/g, ' ').trim();
    return Object.prototype.hasOwnProperty.call(ES, key) ? ES[key] : null;
  };

  const applyLanguage = (lang) => {
    const spanish = lang === 'es';

    // 1) Text nodes (includes the <title> element)
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      if (node.parentNode && /^(SCRIPT|STYLE)$/.test(node.parentNode.nodeName)) return;
      if (!textOriginal.has(node)) textOriginal.set(node, node.nodeValue);
      const english = textOriginal.get(node);
      const value = spanish ? translate(english) : null;
      if (!spanish || value === null) {
        node.nodeValue = english;
        return;
      }
      const lead = english.match(/^\s*/)[0];
      const trail = english.match(/\s*$/)[0];
      node.nodeValue = lead + value + trail;
    });

    // 2) Attributes used for alt text, labels, captions and meta tags
    document.querySelectorAll('*').forEach((element) => {
      ATTRIBUTES.forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        if (!attrOriginal.has(element)) attrOriginal.set(element, {});
        const store = attrOriginal.get(element);
        if (!(attribute in store)) store[attribute] = element.getAttribute(attribute);
        const value = spanish ? translate(store[attribute]) : null;
        element.setAttribute(attribute, value === null ? store[attribute] : value);
      });
    });

    // 3) Language attribute and toggle label
    document.documentElement.lang = spanish ? 'es' : 'en';
    if (toggle) {
      const code = toggle.querySelector('.lang-code');
      if (code) code.textContent = spanish ? 'EN' : 'ES';
      const label = spanish ? 'Cambiar idioma a inglés' : 'Switch language to Spanish';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    }

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  };

  const savedLanguage = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  })();
  const browserLanguage = (navigator.language || 'en').toLowerCase();
  const initial = savedLanguage || (browserLanguage.startsWith('es') ? 'es' : 'en');

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = document.documentElement.lang === 'es' ? 'en' : 'es';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        /* storage unavailable: the choice simply lasts for this page view */
      }
      applyLanguage(next);
    });
  }

  if (initial === 'es') applyLanguage('es');
})();
