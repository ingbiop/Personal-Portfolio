// Adreça on arribaran els missatges del formulari (mailto). Cal omplir-la abans de publicar.
const CONTACT_EMAIL = '';

const translations = {
    ca: {
        skip: "Salta al contingut",
        nav_about: "Sobre mi",
        nav_services: "Què faig",
        nav_skills: "Skills",
        nav_projects: "Projectes",
        nav_timeline: "Trajectòria",
        nav_contact: "Contacte",

        hero_eyebrow: "Barcelona",
        hero_title: "Íngrid Palomino",
        hero_subtitle: "Desenvolupadora web amb perfil de màrqueting digital i dades",
        hero_desc: "Estic fent el pas al desenvolupament web després de treballar en màrqueting digital i dades. He gestionat Meta Ads i Google Ads per a més de 10 marques i he treballat en consultoria BI i SAP. Ara construeixo amb HTML, CSS, JavaScript i PHP.",
        hero_btn1: "Veure projectes",
        hero_btn2: "Parlem",
        stat1: "marques gestionades en paid media",
        stat2: "idiomes fluids (CA · ES · EN C2)",
        stat3: "anys entre ciència, tecnologia, educació i màrqueting",

        about_title: "Qui soc",
        about_text1: "Soc bioòloga de formació i analista per naturalesa. He treballat en consultoria SAP i BI per a grans empreses, he ensenyat anglès i biologia a secundària i he liderat campanyes de paid media per a marques de moda, cosmètica, cultura i turisme.",
        about_text2: "Aquest recorregut em dona una combinació poc habitual: penso amb mètode científic, comunico amb claredat i ara també construeixo el que dissenyo. Estudio desenvolupament web (front-end i back-end) per unir estratègia, dades i producte digital.",
        about_langs: "Idiomes: català (C2) · castellà (nativa) · anglès (C2, Cambridge Proficiency) · alemany (bàsic)",

        services_title: "Què faig",
        service1_title: "Màrqueting Digital",
        service1_desc: "Estratègia, planificació i optimització de campanyes a Meta Ads i Google Ads (Search, YouTube i Performance Max), amb seguiment de KPIs i informes accionables.",
        service2_title: "Desenvolupament Web",
        service2_desc: "Pàgines i aplicacions responsive amb HTML, CSS i JavaScript, i back-end amb PHP. Interfícies accessibles, ràpides i pensades per convertir.",
        service3_title: "Dades i Analítica",
        service3_desc: "Dashboards a Looker Studio, consultes SQL i anàlisi amb Python i R per convertir dades en decisions de negoci.",

        skills_title: "Eines i tecnologies",
        skills_marketing: "Màrqueting",
        skills_web: "Desenvolupament web",
        skills_data: "Dades i BI",

        projects_title: "Projectes Destacats",
        project1_kind: "Desenvolupament web",
        project1_desc: "Museu virtual interactiu i responsive, en català: obres amb interaccions pròpies, audioguia i llibre de visites. Fet sense frameworks.",
        project2_kind: "Màrqueting digital",
        project2_title: "Paid Media per a més de 10 marques",
        project2_desc: "Estratègia i optimització de campanyes (CPM, CPV, CPC, CPThruPlay) per a Asics, Revlon, Macba, Dream Yacht i altres.",
        project3_kind: "Dades",
        project3_title: "Dashboards de KPIs a Looker Studio",
        project3_desc: "Quadres de comandament a mida i informes per a clients que converteixen les dades de campanya en decisions.",

        timeline_title: "Trajectòria",
        exp1_role: "Executiva de comptes · Paid Media",
        exp1_desc: "Planificació, llançament i optimització de campanyes a Meta Ads i Google Ads per a marques de moda, cosmètica, cultura, restauració i turisme nàutic. Dashboards a Looker Studio i informes per a clients.",
        exp2_role: "Professora d'anglès i biologia",
        exp2_org: "Departament d'Educació i Formació Professional",
        exp2_desc: "Disseny d'unitats didàctiques i avaluacions per competències amb gamificació i aprenentatge basat en projectes. Explicar idees complexes amb claredat.",
        exp3_role: "Analista BI",
        exp3_desc: "Product Owner i backup de Scrum Master en una plataforma de dades (Agile). Qualitat de dades del risc de crèdit d'un gran banc amb SQL, R, EDQ i Qlik Sense.",
        exp4_role: "Consultora SAP BASIS",
        exp4_desc: "Gestió d'usuaris, rols, jobs i transports en sistemes SAP, i suport d'IT en català, castellà i anglès.",

        edu_title: "Formació",
        edu0: "Programa de desenvolupament web – CIFO La Violeta",
        edu1: "Màster en Intel·ligència Artificial i Innovació – Founderz",
        edu2: "Front End Web Developer – Universitat Oberta de Catalunya",
        edu3: "Màster en Direcció de Màrqueting Digital – UPF Barcelona School of Management",
        edu4: "Màster en Formació del Professorat – Universitat Pompeu Fabra",
        edu5: "Màster en Bioinformàtica – Universitat Autònoma de Barcelona",
        edu6: "Grau en Biologia – Universitat Pompeu Fabra",

        testimonials_title: "Què diuen de mi",
        quote1_ctx: "Supervisor directe · setembre 2025",
        quote2_ctx: "Company d'equip a Minsait · novembre 2024",
        quotes_note: "Recomanacions rebudes a LinkedIn, en el seu idioma original.",

        contact_title: "Contacte",
        contact_intro: "Tens una campanya, una web o totes dues coses al cap? Escriu-me i en parlem.",
        form_name: "Nom",
        form_email: "Correu electrònic",
        form_message: "Missatge",
        form_send: "Enviar",
        form_error: "Omple tots els camps amb dades vàlides.",
        form_ok: "S'ha obert el teu client de correu per enviar el missatge.",
        form_noemail: "El formulari encara no té una adreça de destinació configurada."
    },

    es: {
        skip: "Saltar al contenido",
        nav_about: "Sobre mí",
        nav_services: "Qué hago",
        nav_skills: "Skills",
        nav_projects: "Proyectos",
        nav_timeline: "Trayectoria",
        nav_contact: "Contacto",

        hero_eyebrow: "Barcelona",
        hero_title: "Íngrid Palomino",
        hero_subtitle: "Desarrolladora web con perfil de marketing digital y datos",
        hero_desc: "Estoy dando el salto al desarrollo web tras trabajar en marketing digital y datos. He gestionado Meta Ads y Google Ads para más de 10 marcas y he trabajado en consultoría BI y SAP. Ahora construyo con HTML, CSS, JavaScript y PHP.",
        hero_btn1: "Ver proyectos",
        hero_btn2: "Hablemos",
        stat1: "marcas gestionadas en paid media",
        stat2: "idiomas fluidos (CA · ES · EN C2)",
        stat3: "años entre ciencia, tecnología, educación y marketing",

        about_title: "Quién soy",
        about_text1: "Soy bióloga de formación y analista por naturaleza. He trabajado en consultoría SAP y BI para grandes empresas, he enseñado inglés y biología en secundaria y he llevado campañas de paid media para marcas de moda, cosmética, cultura y turismo.",
        about_text2: "Este recorrido me da una combinación poco habitual: pienso con método científico, comunico con claridad y ahora también construyo lo que diseño. Estudio desarrollo web (front-end y back-end) para unir estrategia, datos y producto digital.",
        about_langs: "Idiomas: catalán (C2) · español (nativa) · inglés (C2, Cambridge Proficiency) · alemán (básico)",

        services_title: "Qué hago",
        service1_title: "Marketing Digital",
        service1_desc: "Estrategia, planificación y optimización de campañas en Meta Ads y Google Ads (Search, YouTube y Performance Max), con seguimiento de KPIs e informes accionables.",
        service2_title: "Desarrollo Web",
        service2_desc: "Páginas y aplicaciones responsive con HTML, CSS y JavaScript, y back-end con PHP. Interfaces accesibles, rápidas y pensadas para convertir.",
        service3_title: "Datos y Analítica",
        service3_desc: "Dashboards en Looker Studio, consultas SQL y análisis con Python y R para convertir datos en decisiones de negocio.",

        skills_title: "Herramientas y tecnologías",
        skills_marketing: "Marketing",
        skills_web: "Desarrollo web",
        skills_data: "Datos y BI",

        projects_title: "Proyectos Destacados",
        project1_kind: "Desarrollo web",
        project1_desc: "Museo virtual interactivo y responsive, en catalán: obras con interacciones propias, audioguía y libro de visitas. Hecho sin frameworks.",
        project2_kind: "Marketing digital",
        project2_title: "Paid Media para más de 10 marcas",
        project2_desc: "Estrategia y optimización de campañas (CPM, CPV, CPC, CPThruPlay) para Asics, Revlon, Macba, Dream Yacht y otras.",
        project3_kind: "Datos",
        project3_title: "Dashboards de KPIs en Looker Studio",
        project3_desc: "Cuadros de mando a medida e informes para clientes que convierten los datos de campaña en decisiones.",

        timeline_title: "Trayectoria",
        exp1_role: "Ejecutiva de cuentas · Paid Media",
        exp1_desc: "Planificación, lanzamiento y optimización de campañas en Meta Ads y Google Ads para marcas de moda, cosmética, cultura, restauración y turismo náutico. Dashboards en Looker Studio e informes para clientes.",
        exp2_role: "Profesora de inglés y biología",
        exp2_org: "Departament d'Educació i Formació Professional",
        exp2_desc: "Diseño de unidades didácticas y evaluaciones por competencias con gamificación y aprendizaje basado en proyectos. Explicar ideas complejas con claridad.",
        exp3_role: "Analista BI",
        exp3_desc: "Product Owner y backup de Scrum Master en una plataforma de datos (Agile). Calidad de datos del riesgo de crédito de un gran banco con SQL, R, EDQ y Qlik Sense.",
        exp4_role: "Consultora SAP BASIS",
        exp4_desc: "Gestión de usuarios, roles, jobs y transportes en sistemas SAP, y soporte de IT en catalán, español e inglés.",

        edu_title: "Formación",
        edu0: "Programa de desarrollo web – CIFO La Violeta",
        edu1: "Máster en Inteligencia Artificial e Innovación – Founderz",
        edu2: "Front End Web Developer – Universitat Oberta de Catalunya",
        edu3: "Máster en Dirección de Márketing Digital – UPF Barcelona School of Management",
        edu4: "Máster en Formación del Profesorado – Universitat Pompeu Fabra",
        edu5: "Máster en Bioinformática – Universitat Autònoma de Barcelona",
        edu6: "Grado en Biología – Universitat Pompeu Fabra",

        testimonials_title: "Lo que dicen de mí",
        quote1_ctx: "Supervisor directo · septiembre 2025",
        quote2_ctx: "Compañero de equipo en Minsait · noviembre 2024",
        quotes_note: "Recomendaciones recibidas en LinkedIn, en su idioma original.",

        contact_title: "Contacto",
        contact_intro: "¿Tienes una campaña, una web o las dos cosas en mente? Escríbeme y hablamos.",
        form_name: "Nombre",
        form_email: "Correo electrónico",
        form_message: "Mensaje",
        form_send: "Enviar",
        form_error: "Rellena todos los campos con datos válidos.",
        form_ok: "Se ha abierto tu cliente de correo para enviar el mensaje.",
        form_noemail: "El formulario aún no tiene una dirección de destino configurada."
    },

    en: {
        skip: "Skip to content",
        nav_about: "About",
        nav_services: "What I do",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_timeline: "Experience",
        nav_contact: "Contact",

        hero_eyebrow: "Barcelona",
        hero_title: "Íngrid Palomino",
        hero_subtitle: "Web developer with a digital marketing and data background",
        hero_desc: "I'm moving into web development after working in digital marketing and data. I've run Meta Ads and Google Ads for 10+ brands and worked in BI and SAP consulting. Now I build with HTML, CSS, JavaScript and PHP.",
        hero_btn1: "View projects",
        hero_btn2: "Let's talk",
        stat1: "brands managed in paid media",
        stat2: "fluent languages (CA · ES · EN C2)",
        stat3: "years across science, tech, education & marketing",

        about_title: "About me",
        about_text1: "I'm a biologist by training and an analyst by nature. I've worked in SAP and BI consulting for large companies, taught English and biology in secondary school, and run paid media campaigns for fashion, cosmetics, culture and travel brands.",
        about_text2: "That path gives me a rare mix: I think with a scientific method, communicate clearly, and now build what I design. I'm studying web development (front-end and back-end) to bring strategy, data and digital product together.",
        about_langs: "Languages: Catalan (C2) · Spanish (native) · English (C2, Cambridge Proficiency) · German (basic)",

        services_title: "What I do",
        service1_title: "Digital Marketing",
        service1_desc: "Strategy, planning and optimisation of Meta Ads and Google Ads campaigns (Search, YouTube and Performance Max), with KPI tracking and actionable reporting.",
        service2_title: "Web Development",
        service2_desc: "Responsive sites and apps with HTML, CSS and JavaScript, plus PHP back-end. Accessible, fast interfaces designed to convert.",
        service3_title: "Data & Analytics",
        service3_desc: "Looker Studio dashboards, SQL queries and analysis in Python and R to turn data into business decisions.",

        skills_title: "Tools & technologies",
        skills_marketing: "Marketing",
        skills_web: "Web development",
        skills_data: "Data & BI",

        projects_title: "Featured Projects",
        project1_kind: "Web development",
        project1_desc: "Interactive, responsive virtual museum in Catalan: artworks with their own interactions, an audio guide and a visitor book. Built without frameworks.",
        project2_kind: "Digital marketing",
        project2_title: "Paid Media for 10+ brands",
        project2_desc: "Campaign strategy and optimisation (CPM, CPV, CPC, CPThruPlay) for Asics, Revlon, Macba, Dream Yacht and more.",
        project3_kind: "Data",
        project3_title: "KPI Dashboards in Looker Studio",
        project3_desc: "Custom dashboards and client reports that turn campaign data into decisions.",

        timeline_title: "Experience",
        exp1_role: "Account Executive · Paid Media",
        exp1_desc: "Planned, launched and optimised Meta Ads and Google Ads campaigns for fashion, cosmetics, culture, food and nautical tourism brands. Built Looker Studio dashboards and client reports.",
        exp2_role: "English & Biology Teacher",
        exp2_org: "Departament d'Educació i Formació Professional",
        exp2_desc: "Designed lessons and competency-based assessments using gamification and project-based learning. Explained complex ideas clearly.",
        exp3_role: "BI Analyst",
        exp3_desc: "Product Owner and backup Scrum Master on a data platform (Agile). Credit-risk data quality for a major bank using SQL, R, EDQ and Qlik Sense.",
        exp4_role: "SAP BASIS Consultant",
        exp4_desc: "Managed users, roles, jobs and transports on SAP systems, and provided IT support in Catalan, Spanish and English.",

        edu_title: "Education",
        edu0: "Web Development Program – CIFO La Violeta",
        edu1: "Master in Artificial Intelligence & Innovation – Founderz",
        edu2: "Front End Web Developer – Universitat Oberta de Catalunya",
        edu3: "Master in Digital Marketing Management – UPF Barcelona School of Management",
        edu4: "Master in Teacher Training – Universitat Pompeu Fabra",
        edu5: "MSc in Bioinformatics – Universitat Autònoma de Barcelona",
        edu6: "BSc in Biology – Universitat Pompeu Fabra",

        testimonials_title: "What colleagues say",
        quote1_ctx: "Direct supervisor · September 2025",
        quote2_ctx: "Teammate at Minsait · November 2024",
        quotes_note: "Recommendations received on LinkedIn, shown in their original language.",

        contact_title: "Contact",
        contact_intro: "Have a campaign, a website, or both in mind? Get in touch and let's talk.",
        form_name: "Name",
        form_email: "Email",
        form_message: "Message",
        form_send: "Send",
        form_error: "Please fill in all fields with valid data.",
        form_ok: "Your email client has been opened to send the message.",
        form_noemail: "The form has no destination address configured yet."
    }
};

const IDIOMES = Object.keys(translations);
let idiomaActual = 'ca';

function textDe(clau) {
    return translations[idiomaActual][clau] ?? clau;
}

function canviarIdioma(lang) {
    if (!translations[lang]) return;
    idiomaActual = lang;

    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = textDe(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = textDe(el.dataset.i18nPlaceholder);
    });

    document.querySelectorAll('.lang-selector button').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    // Recordem l'idioma; si el storage no està disponible, simplement no es desa
    try {
        localStorage.setItem('portfolio_lang', lang);
    } catch (err) {
        console.warn('No es pot desar l\'idioma:', err);
    }
}

function idiomaInicial() {
    try {
        const desat = localStorage.getItem('portfolio_lang');
        if (IDIOMES.includes(desat)) return desat;
    } catch (err) {
        console.warn('No es pot llegir l\'idioma desat:', err);
    }
    const navegador = navigator.language.slice(0, 2);
    return IDIOMES.includes(navegador) ? navegador : 'ca';
}

function mostrarEstat(form, clau, tipus) {
    const estat = form.querySelector('.form-status');
    estat.textContent = textDe(clau);
    estat.classList.toggle('is-error', tipus === 'error');
    estat.classList.toggle('is-ok', tipus === 'ok');
}

function gestionarEnviament(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const camps = [...form.querySelectorAll('input, textarea')];

    // Marquem cada camp invàlid perquè els lectors de pantalla i l'estil el detectin
    let valid = true;
    camps.forEach(camp => {
        const ok = camp.value.trim() !== '' && camp.checkValidity();
        camp.setAttribute('aria-invalid', String(!ok));
        if (!ok) valid = false;
    });

    if (!valid) {
        mostrarEstat(form, 'form_error', 'error');
        return;
    }

    if (!CONTACT_EMAIL) {
        mostrarEstat(form, 'form_noemail', 'error');
        return;
    }

    const nom = form.elements.name.value.trim();
    const correu = form.elements.email.value.trim();
    const missatge = form.elements.message.value.trim();
    const assumpte = encodeURIComponent(`Portfolio · ${nom}`);
    const cos = encodeURIComponent(`${missatge}\n\n${nom} <${correu}>`);

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${assumpte}&body=${cos}`;
    mostrarEstat(form, 'form_ok', 'ok');
    form.reset();
}

function init() {
    // Delegació: un sol listener per a tots els botons d'idioma
    document.querySelector('.lang-selector').addEventListener('click', event => {
        const boto = event.target.closest('button[data-lang]');
        if (boto) canviarIdioma(boto.dataset.lang);
    });

    document.querySelector('.contact-form').addEventListener('submit', gestionarEnviament);

    canviarIdioma(idiomaInicial());
}

document.addEventListener('DOMContentLoaded', init);
