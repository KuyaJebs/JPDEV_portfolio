/* ========================================================================= */
/* === script.js: Complete Version with Language Toggle and Translation === */
/* ========================================================================= */

// --- 1. TRANSLATION DATA ---
const translations = {
    'en': {
        'doc-title': 'Jeric Ponce Portfolio',
        'nav-home': 'Home', 'nav-about': 'About', 'nav-experience': 'Experience', 'nav-projects': 'Projects', 'nav-contact': 'Contact',
        'lang-code-display': 'English (US)', 
        'hero-greeting': "Hello, I'm", 'hero-static-title': 'Creative',
        'hero-name-animated': '<span class="logo-span2">once</span>P <span class="logo-span2">eric</span>J',
        'hero-profession-animated': 'Web Developer',
        'btn-resume': 'My Resume ⭳', 'title-about': 'About Me ?', 'title-experience': 'Experience & Skills 🚀', 'title-projects': 'My Projects 💡', 'title-contact': 'Get In Touch 👋',
        'about-p1': 'I am <strong>Jeric Ponce</strong>, a passionate and detail-oriented Creative Web Developer. My journey in development is focused on building responsive, aesthetically pleasing, and highly functional web applications. I thrive in environments where design meets robust engineering.',
        'about-p2': 'My core expertise includes modern JavaScript frameworks, efficient backend development, and ensuring seamless user experiences across all devices. I believe that a great website starts with clean code and ends with a delighted user.',
        'about-p3': 'Outside of coding, I enjoy learning new technologies and contributing to open-source projects. Feel free to explore my work in the projects section below!',
        
        // SKILL CARD LABELS
        'skill-title': 'Core Skills', 
        'skill-label-frontend': 'Frontend: (React, Vue, JS)', 
        'skill-label-backend': 'Backend/DB: (Node.js, MongoDB)', 
        
        // NEW TOOL CARD LABELS
        'skill-tools-title': 'Tools & DevOps',
        'tool-label-git': 'Version Control: (Git, GitLab)',
        'tool-label-devops': 'Containers/Deployment: (Docker, Netlify)',

        // HISTORY CARD LABELS
        'history-title': 'Work History', 'history-role1': 'Creative Developer', 'history-date1': 'Tech Solutions Inc. | 2022 - Present', 'history-desc1': 'Developed and maintained high-traffic company websites.',
        'history-role2': 'Junior Web Designer', 'history-date2': 'Design Studio Co. | 2020 - 2022', 'history-desc2': 'Assisted in front-end implementation for client projects.',
        
        // --- UPDATED PROJECT DETAILS ---
        'project1-title': 'Investment Manager', 
        'project1-image': 'images/project1.png', 
        'project1-desc': 'A full-stack app using React & Node.js for tracking and managing personal financial investments efficiently.',
        'project1-url': 'https://myonlyfansite.netlify.app/', 
        
        'project2-title': 'Scalable E-commerce Platform', 
        'project2-image': 'images/project2.png', 
        'project2-desc': 'Designed and deployed a scalable e-commerce site utilizing Vue.js for the frontend and Express for the backend.',
        'project2-url': 'https://prsjebs.netlify.app/', 
        
        'project3-title': 'Modern UI Animation Library',
        'project3-image': 'images/project3.png', 
        'project3-desc': 'A reusable collection of custom HTML/CSS/JavaScript animations, focusing on modern, performance-optimized user interfaces.',
        'project3-url': 'https://crudwebjebs.netlify.app/', 
        // --- END UPDATED PROJECT DETAILS ---
        
        'btn-visit-site': 'Visit Site ↗', 
        'contact-desc': 'I am currently open to new opportunities and exciting collaborations. Feel free to send me a message!',
        'btn-email': 'Email Me', 'btn-linkedin': 'LinkedIn', 'btn-send': 'Send Message',
        'form-name': 'Your Name', 'form-email': 'Your Email', 'form-message': 'Your Message',
        'footer-text': '© 2025 Jeric Ponce. All rights reserved.',
    },
    'tl': {
        'doc-title': 'Jeric Ponce Portfolio (Tagalog)',
        'nav-home': 'Bahay', 'nav-about': 'Tungkol', 'nav-experience': 'Karanasan', 'nav-projects': 'Mga Proyekto', 'nav-contact': 'Kontak',
        'lang-code-display': 'Tagalog (PH)', 
        'hero-greeting': 'Kumusta, Ako si', 'hero-static-title': 'Malikhaing',
        'hero-name-animated': '<span class="logo-span2">once</span>P <span class="logo-span2">eric</span>J',
        'hero-profession-animated': 'Web Developer',
        'btn-resume': 'Aking Resume ⭳', 'title-about': 'Tungkol Sa Akin ?', 'title-experience': 'Karanasan at Kasanayan 🚀', 'title-projects': 'Aking Mga Proyekto 💡', 'title-contact': 'Makipag-ugnayan 👋',
        'about-p1': 'Ako si <strong>Jeric Ponce</strong>, isang masigasig at detalyadong Creative Web Developer. Nakatuon ang aking paglalakbay sa pagbuo ng mga tumutugon, kaakit-akit, at lubos na gumaganang web application. Ako ay umuunlad sa mga kapaligiran kung saan nagtatagpo ang disenyo at matatag na inhinyeriya.',
        'about-p2': 'Kasama sa aking pangunahing kadalubhasaan ang mga modernong JavaScript framework, mahusay na backend development, at pagtiyak ng tuluy-tuloy na karanasan ng user sa lahat ng device. Naniniwala ako na ang isang mahusay na website ay nagsisimula sa malinis na code at nagtatapos sa isang nasisiyahang user.',
        'about-p3': 'Bukod sa coding, nasisiyahan akong matuto ng mga bagong teknolohiya at mag-ambag sa mga open-source project. Huwag mag-atubiling tuklasin ang aking trabaho sa seksyon ng mga proyekto sa ibaba!',
        
        // SKILL CARD LABELS
        'skill-title': 'Pangunahing Kasanayan', 
        'skill-label-frontend': 'Frontend: (React, Vue, JS)', 
        'skill-label-backend': 'Backend/DB: (Node.js, MongoDB)', 
        
        // NEW TOOL CARD LABELS
        'skill-tools-title': 'Kagamitan at DevOps',
        'tool-label-git': 'Pagkontrol ng Bersyon: (Git, GitLab)',
        'tool-label-devops': 'Mga Container/Deployment: (Docker, Netlify)',

        // HISTORY CARD LABELS
        'history-title': 'Kasaysayan ng Trabaho', 'history-role1': 'Malikhaing Developer', 'history-date1': 'Tech Solutions Inc. | 2022 - Kasalukuyan', 'history-desc1': 'Binuo at pinananatili ang mga website ng kumpanya na may mataas na trapiko.',
        'history-role2': 'Junior Web Designer', 'history-date2': 'Design Studio Co. | 2020 - 2022', 'history-desc2': 'Tumulong sa front-end implementation para sa mga proyekto ng kliyente.',

        // --- UPDATED PROJECT DETAILS ---
        'project1-title': 'Tagapamahala ng Pamumuhunan', 
        'project1-image': 'images/project1.png', 
        'project1-desc': 'Isang full-stack app gamit ang React at Node.js para sa pagsubaybay at mahusay na pamamahala ng personal na pamumuhunan.',
        'project1-url': 'https://myonlyfansite.netlify.app/', 
        
        'project2-title': 'Scalable E-commerce Platform', 
        'project2-image': 'images/project2.png', 
        'project2-desc': 'Dinisenyo at idineploy ang isang scalable na e-commerce site gamit ang Vue.js para sa frontend at Express para sa backend.',
        'project2-url': 'https://prsjebs.netlify.app/', 
        
        'project3-title': 'Modern UI Animation Library',
        'project3-image': 'images/project3.png', 
        'project3-desc': 'Isang magagamit muli na koleksyon ng mga custom na HTML/CSS/JavaScript animation, na nakatuon sa modernong, performance-optimized na mga user interface.',
        'project3-url': 'https://crudwebjebs.netlify.app/', 
        // --- END UPDATED PROJECT DETAILS ---
        
        'btn-visit-site': 'Bisitahin ang Site ↗', 
        'contact-desc': 'Kasalukuyan akong bukas sa mga bagong oportunidad at kapana-panabik na pakikipagtulungan. Huwag mag-atubiling magpadala sa akin ng mensahe!',
        'btn-email': 'I-email Ako', 'btn-linkedin': 'LinkedIn', 'btn-send': 'Magpadala ng Mensahe',
        'form-name': 'Iyong Pangalan', 'form-email': 'Iyong Email', 'form-message': 'Iyong Mensahe',
        'footer-text': '© 2025 Jeric Ponce. Lahat ng karapatan ay nakalaan.',
    },
    'es': {
        'doc-title': 'Portafolio de Jeric Ponce',
        'nav-home': 'Inicio', 'nav-about': 'Acerca de', 'nav-experience': 'Experiencia', 'nav-projects': 'Proyectos', 'nav-contact': 'Contacto',
        'lang-code-display': 'Español (SP)', 
        'hero-greeting': 'Hola, soy', 'hero-static-title': 'Desarrollador',
        'hero-name-animated': '<span class="logo-span2">once</span>P <span class="logo-span2">eric</span>J',
        'hero-profession-animated': 'Web Creativo',
        'btn-resume': 'Mi Currículum ⭳', 'title-about': 'Sobre Mí ?', 'title-experience': 'Experiencia y Habilidades 🚀', 'title-projects': 'Mis Proyectos 💡', 'title-contact': 'Contáctame 👋',
        'about-p1': 'Soy <strong>Jeric Ponce</strong>, un Desarrollador Web Creativo apasionado y orientado al detalle. Mi enfoque se centra en construir aplicaciones web responsivas, estéticamente agradables y altamente funcionales. Prospero en entornos donde el diseño se une a la ingeniería robusta.',
        'about-p2': 'Mi experiencia principal incluye marcos modernos de JavaScript, desarrollo backend eficiente y garantizar experiencias de usuario fluidas en todos los dispositivos. Creo que un gran sitio web comienza con código limpio y termina con un usuario satisfecho.',
        'about-p3': 'Fuera de la codificación, disfruto aprendiendo nuevas tecnologías y contribuyendo a proyectos de código abierto. ¡Siéntete libre de explorar mi trabajo en la sección de proyectos a continuación!',
        
        // SKILL CARD LABELS
        'skill-title': 'Habilidades Principales', 
        'skill-label-frontend': 'Frontend: (React, Vue, JS)', 
        'skill-label-backend': 'Backend/BD: (Node.js, MongoDB)', 

        // NEW TOOL CARD LABELS
        'skill-tools-title': 'Herramientas y DevOps',
        'tool-label-git': 'Control de Versiones: (Git, GitLab)',
        'tool-label-devops': 'Contenedores/Implementación: (Docker, Netlify)',
        
        // HISTORY CARD LABELS
        'history-title': 'Historial Laboral', 'history-role1': 'Desarrollador Creativo', 'history-date1': 'Tech Solutions Inc. | 2022 - Presente', 'history-desc1': 'Desarrollé y mantuve sitios web de alta usabilidad.',
        'history-role2': 'Diseñador Web Junior', 'history-date2': 'Design Studio Co. | 2020 - 2022', 'history-desc2': 'Asistí en la implementación front-end para proyectos de clientes.',
        
        // --- UPDATED PROJECT DETAILS ---
        'project1-title': 'Gestor de Inversiones', 
        'project1-image': 'images/project1.png', 
        'project1-desc': 'Una aplicación full-stack con React y Node.js para rastrear y gestionar inversiones financieras personales de manera eficiente.',
        'project1-url': 'https://myonlyfansite.netlify.app/', 
        
        'project2-title': 'Plataforma de Comercio Escalable', 
        'project2-image': 'images/project2.png', 
        'project2-desc': 'Diseñé e implementé un sitio de comercio electrónico escalable utilizando Vue.js para el frontend y Express para el backend.',
        'project2-url': 'https://prsjebs.netlify.app/', 
        
        'project3-title': 'Biblioteca de Animación UI Moderna',
        'project3-image': 'images/project3.png', 
        'project3-desc': 'Una colección reutilizable de animaciones HTML/CSS/JavaScript personalizadas, centradas en interfaces de usuario modernas y optimizadas.',
        'project3-url': 'https://crudwebjebs.netlify.app/', 
        // --- END UPDATED PROJECT DETAILS ---
        
        'btn-visit-site': 'Visitar Sitio ↗', 
        'contact-desc': 'Actualmente estoy abierto a nuevas oportunidades y colaboraciones emocionantes. ¡No dudes en enviarme un mensaje!',
        'btn-email': 'Enviarme un Correo', 'btn-linkedin': 'LinkedIn', 'btn-send': 'Enviar Mensaje',
        'form-name': 'Tu Nombre', 'form-email': 'Tu Correo', 'form-message': 'Tu Mensaje',
        'footer-text': '© 2025 Jeric Ponce. Todos los derechos reservados.',
    },
    'zh': {
        'doc-title': 'Jeric Ponce 作品集 (中文)',
        'nav-home': '主页', 'nav-about': '关于', 'nav-experience': '经验', 'nav-projects': '项目', 'nav-contact': '联系',
        'lang-code-display': 'Chinese (CH)', 
        'hero-greeting': '你好，我是', 'hero-static-title': '创意',
        'hero-name-animated': '<span class="logo-span2">once</span>P <span class="logo-span2">eric</span>J',
        'hero-profession-animated': 'Web 开发员',
        'btn-resume': '我的简历 ⭳', 'title-about': '关于我？', 'title-experience': '经验与技能 🚀', 'title-projects': '我的项目 💡', 'title-contact': '联系我 👋',
        'about-p1': '我是 <strong>Jeric Ponce</strong>，一位充满激情、注重细节的创意 Web 开发人员。我的开发之旅专注于构建响应式、美观且功能强大的 Web 应用程序。我在设计与强大的工程技术相结合的环境中茁壮成长。',
        'about-p2': '我的核心专长包括现代 JavaScript 框架、高效的后端开发，并确保跨所有设备的无缝用户体验。我相信一个优秀的网站始于简洁的代码，终于愉悦的用户。',
        'about-p3': '在编码之外，我喜欢学习新技术并为开源项目做出贡献。欢迎随时在下面的项目部分探索我的作品！',
        
        // SKILL CARD LABELS
        'skill-title': '核心技能', 
        'skill-label-frontend': '前端: (React, Vue, JS)', 
        'skill-label-backend': '后端/数据库: (Node.js, MongoDB)', 
        
        // NEW TOOL CARD LABELS
        'skill-tools-title': '工具和运维',
        'tool-label-git': '版本控制: (Git, GitLab)',
        'tool-label-devops': '容器/部署: (Docker, Netlify)',
        
        // HISTORY CARD LABELS
        'history-title': '工作经历', 'history-role1': '创意开发员', 'history-date1': 'Tech Solutions Inc. | 2022 - 至今', 'history-desc1': '开发并维护高流量的公司网站。',
        'history-role2': '初级网页设计师', 'history-date2': 'Design Studio Co. | 2020 - 2022', 'history-desc2': '协助客户端项目的前端实施。',
        
        // --- UPDATED PROJECT DETAILS ---
        'project1-title': '投资管理器', 
        'project1-image': 'images/project1.png', 
        'project1-desc': '一个使用 React 和 Node.js 的全栈应用程序，用于高效地跟踪和管理个人财务投资。',
        'project1-url': 'https://myonlyfansite.netlify.app/', 
        
        'project2-title': '可扩展电子商务平台', 
        'project2-image': 'images/project2.png', 
        'project2-desc': '设计并部署了一个可扩展的电子商务网站，使用 Vue.js 进行前端开发，Express 进行后端开发。',
        'project2-url': 'https://prsjebs.netlify.app/', 
        
        'project3-title': '现代 UI 动画库',
        'project3-image': 'images/project3.png', 
        'project3-desc': '一套可重复使用的自定义 HTML/CSS/JavaScript 动画集合，专注于现代、性能优化的用户界面。',
        'project3-url': 'https://crudwebjebs.netlify.app/', 
        // --- END UPDATED PROJECT DETAILS ---
        
        'btn-visit-site': '访问站点 ↗', 
        'contact-desc': '我目前对新的机会和令人兴奋的合作持开放态度。请随时给我留言！',
        'btn-email': '给我发邮件', 'btn-linkedin': '领英', 'btn-send': '发送消息',
        'form-name': '你的名字', 'form-email': '你的邮箱', 'form-message': '你的消息',
        'footer-text': '© 2025 Jeric Ponce. 保留所有权利。',
    },
    'fr': {
        'doc-title': 'Portefeuille de Jeric Ponce',
        'nav-home': 'Accueil', 'nav-about': 'À Propos', 'nav-experience': 'Expérience', 'nav-projects': 'Projets', 'nav-contact': 'Le Contact',
        'lang-code-display': 'French (FR)', 
        'hero-greeting': 'Bonjour, je suis', 'hero-static-title': 'Développeur',
        'hero-name-animated': '<span class="logo-span2">once</span>P <span class="logo-span2">eric</span>J',
        'hero-profession-animated': 'Web Créatif',
        'btn-resume': 'Mon CV ⭳', 'title-about': 'À Propos de Moi ?', 'title-experience': 'Expérience & Compétences 🚀', 'title-projects': 'Mes Projets 💡', 'title-contact': 'Contactez-moi 👋',
        'about-p1': 'Je suis <strong>Jeric Ponce</strong>, un Développeur Web Créatif passionné et méticuleux. Mon parcours est axé sur la construction d\'applications web réactives, esthétiques et hautement fonctionnelles. Je m\'épanouis dans des environnements où le design rencontre une ingénierie robuste.',
        'about-p2': 'Mon expertise principale comprend les frameworks JavaScript modernes, un développement backend efficace et l\'assurance d\'expériences utilisateur fluides sur tous les appareils. Je crois qu\'un excellent site web commence par un code propre et se termine par un utilisateur ravi.',
        'about-p3': 'En dehors du codage, j\'aime apprendre de nouvelles technologies et contribuer à des projets open source. N\'hésitez pas à explorer mon travail dans la section projets ci-dessous !',
        
        // SKILL CARD LABELS
        'skill-title': 'Compétences de Base', 
        'skill-label-frontend': 'Frontend: (React, Vue, JS)', 
        'skill-label-backend': 'Backend/DB: (Node.js, MongoDB)', 
        
        // NEW TOOL CARD LABELS
        'skill-tools-title': 'Outils & DevOps',
        'tool-label-git': 'Contrôle de Version: (Git, GitLab)',
        'tool-label-devops': 'Conteneurs/Déploiement: (Docker, Netlify)',
        
        // HISTORY CARD LABELS
        'history-title': 'Historique de Travail', 'history-role1': 'Développeur Créatif', 'history-date1': 'Tech Solutions Inc. | 2022 - Présent', 'history-desc1': 'Développé et maintenu des sites Web d\'entreprise à fort trafic.',
        'history-role2': 'Designer Web Junior', 'history-date2': 'Design Studio Co. | 2020 - 2022', 'history-desc2': 'Assisté à l\'implémentation front-end pour les projets clients.',
        
        // --- UPDATED PROJECT DETAILS ---
        'project1-title': 'Gestionnaire d\'Investissements', 
        'project1-image': 'images/project1.png', 
        'project1-desc': 'Une application full-stack utilisant React et Node.js pour le suivi et la gestion efficace des investissements financiers personnels.',
        'project1-url': 'https://myonlyfansite.netlify.app/', 
        
        'project2-title': 'Plateforme E-commerce Évolutive', 
        'project2-image': 'images/project2.png', 
        'project2-desc': 'Conçu et déployé un site e-commerce évolutif utilisant Vue.js pour le frontend et Express pour le backend.',
        'project2-url': 'https://prsjebs.netlify.app/', 
        
        'project3-title': 'Bibliothèque d\'Animation UI Moderne',
        'project3-image': 'images/project3.png', 
        'project3-desc': 'Une collection réutilisable d\'animations HTML/CSS/JavaScript personnalisées, axée sur des interfaces utilisateur modernes et optimisées en performance.',
        'project3-url': 'https://crudwebjebs.netlify.app/', 
        // --- END UPDATED PROJECT DETAILS ---
        
        'btn-visit-site': 'Visiter le Site ↗', 
        'contact-desc': 'Je suis actuellement ouvert à de nouvelles opportunités et à des collaborations passionnantes. N\'hésitez pas à m\'envoyer un message !',
        'btn-email': 'Envoyez-moi un Email', 'btn-linkedin': 'LinkedIn', 'btn-send': 'Envoyer Message',
        'form-name': 'Votre Nom', 'form-email': 'Votre Email', 'form-message': 'Votre Message',
        'footer-text': '© 2025 Jeric Ponce. Tous droits réservés.',
    }
};

let currentLanguage = 'en';

function toggleMenu() {
    const hamburger = document.getElementById('hamburger-icon');
    const mobileMenu = document.getElementById('mobile-menu');
    
    hamburger.classList.toggle('is-active');
    mobileMenu.classList.toggle('translate-x-0'); 
}

/**
 * Smoothly scrolls the viewport to the top of the page.
 */
function smoothScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' 
    });
}

/**
 * Smoothly scrolls to a target section, accounting for fixed navbar height.
 * @param {Event} event - The click event.
 */
function smoothScrollToSection(event) {
    event.preventDefault(); 
    
    const targetId = event.currentTarget.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
        // Assuming navbar height of 80px (5rem)
        const navbarHeight = 80;
        const topPosition = targetElement.offsetTop - navbarHeight;

        window.scrollTo({
            top: topPosition,
            behavior: 'smooth'
        });
    }

    // Close mobile menu if open (since navigation links are clicked)
    if (document.getElementById('mobile-menu').classList.contains('translate-x-0')) {
        toggleMenu();
    }
    
    // NEW: Also ensure the mobile language dropdown is closed if it was open
    const mobileLangMenu = document.getElementById('mobile-lang-menu'); 
    if (mobileLangMenu && mobileLangMenu.classList.contains('is-open')) {
        mobileLangMenu.classList.remove('is-open'); 
        document.getElementById('mobile-language-button').setAttribute('aria-expanded', 'false');
    }
}

/**
 * Adds the smooth scroll listener to all internal navigation links.
 */
function addSmoothScrollToNavLinks() {
    // Select all links that start with '#'
    const navLinks = document.querySelectorAll('#desktop-links a[href^="#"], #mobile-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScrollToSection);
    });
}

function applyTranslations(lang) {
    const texts = translations[lang];
    if (!texts) return;

    // 1. Update document title
    document.title = texts['doc-title'];

    // 2. Update content marked with data-i18n attributes
    for (const key in texts) {
        // Find all elements with the matching translation key
        const elements = document.querySelectorAll(`[data-i18n="${key}"]`);
        
        elements.forEach(element => {
            const translation = texts[key];
            
            // Handle placeholder attributes for form inputs
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (key.startsWith('form-')) {
                    element.setAttribute('placeholder', translation);
                    return;
                }
            }
            
            // --- NEW: Handle URLs for Project Buttons (Assuming the button is an <a> tag) ---
            if (key.endsWith('-url') && element.tagName === 'A') {
                element.setAttribute('href', translation);
                return;
            }
            // --- NEW: Handle Image Sources ---
            if (key.endsWith('-image') && element.tagName === 'IMG') {
                element.setAttribute('src', translation);
                return;
            }

            // Check if the translation contains HTML (like the hero text)
            if (translation.includes('<') && translation.includes('>')) {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        });
    }

    // Special case: Update the Language Button's text (e.g., US, PH, SP)
    const langButton = document.getElementById('language-button');
    const mobileLangButton = document.getElementById('mobile-language-button');
    if (langButton) {
        langButton.innerHTML = texts['lang-code-display'];
    }
      if (mobileLangButton) {
        mobileLangButton.innerHTML = texts['lang-code-display'];
    }
}
/**
 * Handles the language selection, updates UI, and applies translations.
 * @param {string} langCode - The two-letter code of the language to set.
 */
function setLanguage(langCode) {
    if (!translations[langCode]) {
        console.error(`Translation for language code "${langCode}" not found.`);
        return;
    }
    
    currentLanguage = langCode;
    
    // 1. Stop the current animation loop
    stopTypingAnimation();
    
    // 2. Clear out the animated fields immediately to prevent text overlap
    document.getElementById(nameElementId).innerHTML = '';
    document.getElementById(professionElementId).innerHTML = '';

    // 3. Apply the new translations to the DOM
    applyTranslations(langCode);
    
    // 4. Restart the animation with the new translated text
    startTypingAnimation(); 

    // 5. Update 'active-lang' class on the menu links
    const langLinks = document.querySelectorAll('.lang-menu a');
    langLinks.forEach(link => {
        link.classList.remove('active-lang');
        if (link.getAttribute('data-lang') === langCode) {
            link.classList.add('active-lang');
        }
    });
    
    // 6. Close the language dropdown menu after selection (both desktop and mobile)
    const desktopLangMenu = document.getElementById('lang-menu');
    const desktopLangButton = document.getElementById('language-button');
    const mobileLangMenu = document.getElementById('mobile-lang-menu'); 
    
    if (desktopLangMenu && desktopLangButton) {
        desktopLangMenu.classList.remove('is-open'); 
        desktopLangButton.setAttribute('aria-expanded', 'false');
    }
    if (mobileLangMenu) {
        mobileLangMenu.classList.remove('is-open'); // Close the mobile language dropdown
        document.getElementById('mobile-language-button').setAttribute('aria-expanded', 'false');
    }
    
    // 7. NEW: Close the main mobile menu if it is currently open
    const mobileMenu = document.getElementById('mobile-menu');
    
    // 'translate-x-0' is the class that indicates the mobile menu is open
    if (mobileMenu && mobileMenu.classList.contains('translate-x-0')) {
        toggleMenu(); 
    }

    // 8. (Optional: Save the preference to local storage)
    localStorage.setItem('userLanguage', langCode); 
}

function toggleLanguageMenu() {
    const langButton = document.getElementById('language-button');
    const langMenu = document.getElementById('lang-menu');

    if (!langButton || !langMenu) return;

    const isExpanded = langButton.getAttribute('aria-expanded') === 'true';
    
    // Toggle the expanded state
    langButton.setAttribute('aria-expanded', !isExpanded);
    
    // Toggle visibility using the 'is-open' CSS class
    langMenu.classList.toggle('is-open'); 
}

function initializeLanguageHandlers() {
    const langButton = document.getElementById('language-button');
    const langMenu = document.getElementById('lang-menu');
    
    // Mobile language elements (IDs expected from previous HTML fix)
    const mobileLangButton = document.getElementById('mobile-language-button');
    const mobileLangMenu = document.getElementById('mobile-lang-menu');

    // 1. Language Button Toggle (Desktop)
    if (langButton && langMenu) {
        langButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleLanguageMenu();
        });
    }
    
    // 2. Language Button Toggle (Mobile)
    if (mobileLangButton && mobileLangMenu) {
        mobileLangButton.addEventListener('click', (e) => {
            e.stopPropagation(); 
            // Toggle visibility using the 'is-open' CSS class
            mobileLangMenu.classList.toggle('is-open'); 
            // Update aria-expanded state
            const isExpanded = mobileLangButton.getAttribute('aria-expanded') === 'true';
            mobileLangButton.setAttribute('aria-expanded', !isExpanded);
        });
    }

    // 3. Language Link Selection (Desktop and Mobile)
    const langLinks = document.querySelectorAll('.lang-menu a');
    langLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const langCode = link.getAttribute('data-lang');
            setLanguage(langCode);
        });
    });

    // 4. Close menu when clicking outside the dropdown container (Desktop only)
    document.addEventListener('click', (event) => {
        // Select the desktop language dropdown only
        const desktopLangDropdown = document.querySelector('.language-dropdown');
        
        if (desktopLangDropdown && !desktopLangDropdown.contains(event.target)) {
            const menu = document.getElementById('lang-menu');
            const button = document.getElementById('language-button');
            
            if (menu && button && menu.classList.contains('is-open')) {
                menu.classList.remove('is-open');
                button.setAttribute('aria-expanded', 'false');
            }
        }
    });
    
    // Set the initial language (defaults to 'en' or saved lang) and apply translations
    setLanguage(currentLanguage);
}


let lastScrollTop = 0;
const navbar = document.getElementById('navbar');

function handleScroll() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    // Check if scrolling DOWN and past the initial header height
    if (currentScroll > lastScrollTop && currentScroll > navbar.offsetHeight) {
        // Hide Navbar
        navbar.classList.add('nav-hidden');
    } else {
        // Show Navbar (Scrolling Up or at the top)
        navbar.classList.remove('nav-hidden');
    }

    // Update lastScrollTop
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}

window.addEventListener('scroll', handleScroll);


const nameElementId = 'name-text';
const professionElementId = 'profession-text';
// Global flag and ID to control the animation loop
let animationRunning = false;
let typeTextTimeoutId;
let deleteTextTimeoutId;

/**
 * Handles the character-by-character typing effect.
 */
function typeText(elementId, text, speed, isLooped, typeReverse = false) {
    const element = document.getElementById(elementId);
    if (!element) return Promise.resolve();

    let i = 0;
    
    // Only set up the cursor and clear text on the start of a loop cycle
    if (isLooped) {
        element.innerHTML = ''; 
        const cursor = document.createElement('span');
        cursor.className = 'blinking-cursor';
        cursor.innerHTML = '|';
        
        if (typeReverse) {
            element.prepend(cursor); 
        } else {
            element.appendChild(cursor);
        }
    }
    
    return new Promise((resolve) => {
        const cursorElement = element.querySelector('.blinking-cursor');
        
        function type() {
            if (!animationRunning) { // Check the flag on every step
                resolve();
                return;
            }

            if (i < text.length) {
                let char = text.charAt(i);
                let charToInsert = char;

                if (char === '<') {
                    // Handle HTML tags (like <span>)
                    let tagEndIndex = text.indexOf('>', text.indexOf('</', i)) + 1;
                    let tagFull = text.substring(i, tagEndIndex);
                    charToInsert = tagFull;
                    i = tagEndIndex;
                } else {
                    i++;
                }

                if (typeReverse) {
                    if (cursorElement) {
                        cursorElement.insertAdjacentHTML('afterend', charToInsert);
                    } else {
                        element.innerHTML = charToInsert + element.innerHTML;
                    }
                } else {
                    if (cursorElement) {
                        cursorElement.insertAdjacentHTML('beforebegin', charToInsert);
                    } else {
                        element.innerHTML += charToInsert;
                    }
                }
                
                typeTextTimeoutId = setTimeout(type, speed); // Use global ID
            } else {
                if (!isLooped && cursorElement) {
                    cursorElement.remove();
                }
                resolve(); 
            }
        }
        
        if (!isLooped && !cursorElement) {
              element.innerHTML = '';
        }
        
        type();
    });
}

function deleteText(elementId, speed, deleteReverse = false) {
    const element = document.getElementById(elementId);
    if (!element) return Promise.resolve();

    return new Promise((resolve) => {
        function erase() {
            if (!animationRunning) { // Check the flag on every step
                resolve();
                return;
            }
            
            let contentNodes = Array.from(element.childNodes).filter(node => 
                !node.classList || !node.classList.contains('blinking-cursor')
            );
            
            if (contentNodes.length > 0) {
                let nodeIndex = deleteReverse ? 0 : contentNodes.length - 1;
                let targetNode = contentNodes[nodeIndex];
                let targetNodeText = targetNode.textContent;

                if (targetNode.nodeType === 3) { // Text node
                    if (targetNodeText.length > 0) {
                        if (deleteReverse) {
                            targetNode.textContent = targetNodeText.slice(1);
                        } else {
                            targetNode.textContent = targetNodeText.slice(0, -1);
                        }
                        deleteTextTimeoutId = setTimeout(erase, speed / 2); // Use global ID
                    } else {
                        targetNode.remove();
                        deleteTextTimeoutId = setTimeout(erase, speed / 2);
                    }
                } else if (targetNode.nodeType === 1) { // Element node (like a span tag)
                    targetNode.remove();
                    deleteTextTimeoutId = setTimeout(erase, speed / 2);
                } else {
                    targetNode.remove();
                    deleteTextTimeoutId = setTimeout(erase, speed / 2);
                }
            } else {
                resolve();
            }
        }
        erase();
    });
}

async function typeTextLoop() {
    const nameText = translations[currentLanguage]['hero-name-animated'];
    const professionText = translations[currentLanguage]['hero-profession-animated'];
    
    const typingSpeed = 150; 
    const pauseTime = 1800;

    const nameAnimation = { typeReverse: true, deleteReverse: true }; 
    const professionAnimation = { typeReverse: false, deleteReverse: false }; 

    // Loop continues only while flag is true
    while (animationRunning) {
        await typeText(nameElementId, nameText, typingSpeed, true, nameAnimation.typeReverse);
        await typeText(professionElementId, professionText, typingSpeed, true, professionAnimation.typeReverse);
        await new Promise(r => setTimeout(r, pauseTime)); 
        
        // Check flag again before proceeding
        if (!animationRunning) break;
        
        await deleteText(professionElementId, typingSpeed, professionAnimation.deleteReverse);
        await deleteText(nameElementId, typingSpeed, nameAnimation.deleteReverse);
        await new Promise(r => setTimeout(r, 500)); 
    }
}

async function startTypingAnimation() {
    animationRunning = true; // Set flag to true
    
    const introLeftText = translations[currentLanguage]['hero-greeting'];
    const introRightText = translations[currentLanguage]['hero-static-title'];
    
    const typingSpeed = 150; 
    
    // --- Initial Type-in (Non-looping) ---
    await Promise.all([
        typeText('intro-left', introLeftText, typingSpeed, false),
        typeText('intro-right', introRightText, typingSpeed, false)
    ]);
    
    // --- Start Looping Block ---
    typeTextLoop();
}

function stopTypingAnimation() {
    animationRunning = false; // Set flag to false
    
    // Clear any pending timeouts from typeText and deleteText functions
    if (typeTextTimeoutId) {
        clearTimeout(typeTextTimeoutId);
        typeTextTimeoutId = null;
    }
    if (deleteTextTimeoutId) {
        clearTimeout(deleteTextTimeoutId);
        deleteTextTimeoutId = null;
    }
}

/**
 * Uses Intersection Observer to trigger the skill bar width animation 
 * only when the skills card enters the viewport.
 * * NOTE: The provided HTML fix included two skill bar containers: 'skills-container' and 'tools-container'.
 * This function should be updated to observe both.
 */
function initializeSkillBarAnimation() {
    // We observe both containers now
    const skillContainers = [
        document.getElementById('skills-container'),
        document.getElementById('tools-container')
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the element is currently visible AND hasn't been animated yet
            if (entry.isIntersecting && !entry.target.classList.contains('animated-once')) {
                // Add the class that triggers the CSS transition (width change)
                entry.target.classList.add('animate-skills');
                // Mark as animated to prevent re-animation on scroll up/down
                entry.target.classList.add('animated-once');
                // Stop observing this specific target once triggered
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the container is visible
    });

    // Start observing both target elements
    skillContainers.forEach(container => {
        if (container) {
            observer.observe(container);
        }
    });
}


window.onload = function() {
    // 1. Check for saved language preference (optional)
    const savedLang = localStorage.getItem('userLanguage');
    if (savedLang && translations[savedLang]) {
        currentLanguage = savedLang;
    }

    // 2. Initialize Language System and apply translations
    // Note: setLanguage is called inside initializeLanguageHandlers, which starts the animation.
    initializeLanguageHandlers();
    
    // 3. LOGIC RE-ADDED: Add smooth scroll listeners for all navigation links
    addSmoothScrollToNavLinks();
    
    // 4. Logo Scroll Listener
    const logoElement = document.querySelector('.logo');
    if (logoElement) {
        logoElement.addEventListener('click', smoothScrollToTop);
    }
    
    // 5. Initialize skill bar animation (updated to observe two containers)
    initializeSkillBarAnimation(); 

}
