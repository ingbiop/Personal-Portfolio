const translations = {
    ca: {
        nav_about:"Sobre mi",
        nav_services:"Serveis",
        nav_projects:"Projectes",
        nav_timeline:"Trajectòria",
        nav_contact:"Contacte",

        hero_title:"Analítica + Creativa",
        hero_subtitle:"Màrqueting Digital & Desenvolupadora Front-End",
        hero_desc:"Transformo dades en estratègia i estratègia en resultats mesurables.",
        hero_btn1:"Veure projectes",
        hero_btn2:"Contacta amb mi",

        about_title:"Qui soc",
        about_text:"Bióloga de formació, analista per naturalesa i creativa estratègica. Combino experiència en consultoria tecnològica, finances i educació amb màrqueting digital i desenvolupament web.",

        services_title:"Serveis",
        projects_title:"Projectes Destacats",
        timeline_title:"Trajectòria",
        contact_title:"Contacte"
    },

    es: {
        nav_about:"Sobre mí",
        nav_services:"Servicios",
        nav_projects:"Proyectos",
        nav_timeline:"Trayectoria",
        nav_contact:"Contacto",

        hero_title:"Analítica + Creativa",
        hero_subtitle:"Marketing Digital & Front-End Developer",
        hero_desc:"Transformo datos en estrategia y estrategia en resultados medibles.",
        hero_btn1:"Ver proyectos",
        hero_btn2:"Contactar",

        about_title:"Quién soy",
        about_text:"Bióloga de formación, analista por naturaleza y creativa estratégica. Combino experiencia en consultoría tecnológica, finanzas y educación con marketing digital y desarrollo web.",

        services_title:"Servicios",
        projects_title:"Proyectos Destacados",
        timeline_title:"Trayectoria",
        contact_title:"Contacto"
    },

    en: {
        nav_about:"About",
        nav_services:"Services",
        nav_projects:"Projects",
        nav_timeline:"Experience",
        nav_contact:"Contact",

        hero_title:"Analytical + Creative",
        hero_subtitle:"Digital Marketing & Front-End Developer",
        hero_desc:"I transform data into strategy and strategy into measurable results.",
        hero_btn1:"View projects",
        hero_btn2:"Contact me",

        about_title:"About me",
        about_text:"Biologist by training, analyst by nature, and strategic creative. I combine tech consulting, finance and teaching experience with digital marketing and front-end development.",

        services_title:"Services",
        projects_title:"Featured Projects",
        timeline_title:"Experience",
        contact_title:"Contact"
    }
};

function changeLang(lang){
    document.querySelectorAll("[data-i18n]").forEach(el=>{
        el.textContent = translations[lang][el.dataset.i18n];
    });
}

changeLang("ca");