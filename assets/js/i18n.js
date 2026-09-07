/* =========================================================
   Traducciones — Cristopher Valle
   ---------------------------------------------------------
   Para editar un texto, cambialo en AMBOS idiomas y listo.
   Para agregar uno nuevo:
     1. Inventa una clave, por ejemplo "cta.nota"
     2. Agregala aqui en `es` y en `en`
     3. En el HTML, marca el elemento asi:
          <p data-i18n="cta.nota">texto en español</p>

   Atributos disponibles en el HTML:
     data-i18n       -> reemplaza el contenido (admite <strong>, <br>...)
     data-i18n-alt   -> reemplaza el alt de una imagen
     data-i18n-aria  -> reemplaza el aria-label
     data-i18n-href  -> reemplaza el href (para los mensajes de WhatsApp)

   El texto en español tambien vive en el HTML: asi la pagina se lee
   completa aunque el JS no cargue, y es lo que ven los buscadores.
   ========================================================= */

window.I18N = {

  es: {
    'meta.lang': 'es',
    'meta.title': 'Nuestro Trabajo | Cristopher Valle — Desarrollador Web',
    'meta.description': 'Portafolio de Cristopher Valle. Conoce los proyectos de diseño y desarrollo web en los que he trabajado: Santoyo’s Concrete Work, FitCore HN, Maderas de Honduras y más.',

    'lang.toggle': 'EN',
    'lang.toggleAria': 'Switch to English',

    'nav.cta': 'Contáctame',
    'brand.aria': 'Cristopher Valle — inicio',

    'hero.title': '<span>Nuestro</span><br><strong>Trabajo</strong>',
    'hero.sub': 'Conoce mis proyectos pasados, estos son algunos de mis favoritos.',

    'project.view': 'Ver proyecto',

    'santoyos.aria': 'Ver el proyecto Santoyo’s Concrete Work',
    'santoyos.alt': 'Vista previa del sitio Santoyo’s Concrete Work, contratista de concreto en Texas',
    'santoyos.cat': 'Contratista de concreto',

    'fitcore.aria': 'Ver el proyecto FitCore HN',
    'fitcore.alt': 'Vista previa del sitio FitCore HN, tienda de suplementos deportivos',
    'fitcore.cat': 'Tienda de suplementos deportivos',


    'maderas.aria': 'Ver el proyecto Maderas de Honduras',
    'maderas.alt': 'Vista previa del sitio Maderas de Honduras, aserradero',
    'maderas.cat': 'Aserradero',

    'sotos.aria': 'Ver el proyecto Soto’s Dog Grooming',
    'sotos.alt': 'Vista previa del sitio Soto’s Dog Grooming, peluquería canina en Texas',
    'sotos.cat': 'Peluquería canina',

    'gladis.aria': 'Ver el proyecto Portafolio Digital de Gladis Morazán',
    'gladis.alt': 'Vista previa del portafolio digital de Gladis Alondra Morazán',
    'gladis.name': 'Portafolio Digital',
    'gladis.cat': 'Gladis Morazán — UPNFM',

    'tag.design': 'Diseño web',
    'tag.dev': 'Desarrollo web',
    'tag.ecommerce': 'E-commerce',
    'tag.catalog': 'Catálogo',
    'tag.booking': 'Reservas',
    'tag.quotes': 'Cotizaciones',

    /* --- Pagina de contacto --- */
    'meta.title.contact': 'Contacto | Cristopher Valle — Desarrollador Web',
    'meta.description.contact': 'Cuéntame qué necesitas y te respondo por WhatsApp o SMS el mismo día.',

    'contact.back': 'Portafolio',
    'contact.title': '<span>Hablemos</span><br><strong>de tu proyecto</strong>',
    'contact.sub': 'Llena el formulario y elige por dónde te contesto.',
    'contact.name': 'Nombre',
    'contact.namePh': 'Tu nombre',
    'contact.phone': 'Número de teléfono',
    'contact.phonePh': '+504 0000-0000',
    'contact.msg': '¿Qué necesitas?',
    'contact.msgPh': 'Cuéntame qué tipo de sitio quieres, para qué negocio y en qué plazo.',
    'contact.wa': 'Enviar por WhatsApp',
    'contact.sms': 'Enviar por SMS',
    'contact.note': 'Al elegir una opción se abre la app con el mensaje ya escrito. Solo tienes que darle enviar.',
    'contact.errName': 'Escribe tu nombre.',
    'contact.errPhone': 'Escribe tu número de teléfono.',
    'contact.errMsg': 'Cuéntame brevemente qué necesitas.',
    'contact.tplIntro': 'Hola Cristopher, soy',
    'contact.tplPhone': 'Teléfono:',

    'cta.title': 'Tenemos <strong>tu solución</strong>',
    'cta.sub': 'Escríbenos sin compromiso.',
    'cta.button': 'Escríbenos por WhatsApp',
    'cta.href': 'https://wa.me/50433644559?text=Hola%20Cristopher%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20tus%20servicios.',

    'footer.quick': 'Búsqueda rápida',
    'footer.portfolio': 'Portafolio',
    'footer.contact': 'Contacto',
    'footer.contactTitle': 'Contacto',
    'footer.location': 'Ubicación',
    'footer.locationValue': 'Tegucigalpa y Talanga, HN',
    'footer.coverage': 'Cobertura',
    'footer.coverageValue': 'Trabajamos de forma remota con toda América.',
    'footer.follow': 'Sígueme',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.privacy': 'Política de privacidad',

    'wa.label': 'Quiero más información',
    'wa.aria': 'Escribir por WhatsApp: quiero más información',
    'wa.href': 'https://wa.me/50433644559?text=Quiero%20m%C3%A1s%20informaci%C3%B3n'
  },

  en: {
    'meta.lang': 'en',
    'meta.title': 'Our Work | Cristopher Valle — Web Developer',
    'meta.description': 'Cristopher Valle’s portfolio. A look at the web design and development projects I have built: Santoyo’s Concrete Work, FitCore HN, Maderas de Honduras and more.',

    'lang.toggle': 'ES',
    'lang.toggleAria': 'Cambiar a español',

    'nav.cta': 'Contact me',
    'brand.aria': 'Cristopher Valle — home',

    'hero.title': '<span>Our</span><br><strong>Work</strong>',
    'hero.sub': 'A look at my past projects — these are some of my favorites.',

    'project.view': 'View project',

    'santoyos.aria': 'View the Santoyo’s Concrete Work project',
    'santoyos.alt': 'Preview of the Santoyo’s Concrete Work website, a concrete contractor in Texas',
    'santoyos.cat': 'Concrete contractor',

    'fitcore.aria': 'View the FitCore HN project',
    'fitcore.alt': 'Preview of the FitCore HN website, a sports supplement store',
    'fitcore.cat': 'Sports supplement store',

    'maderas.aria': 'View the Maderas de Honduras project',
    'maderas.alt': 'Preview of the Maderas de Honduras website, a sawmill',
    'maderas.cat': 'Sawmill',

    'sotos.aria': 'View the Soto’s Dog Grooming project',
    'sotos.alt': 'Preview of the Soto’s Dog Grooming website, a dog groomer in Texas',
    'sotos.cat': 'Dog grooming',

    'gladis.aria': 'View the Digital Portfolio project for Gladis Morazán',
    'gladis.alt': 'Preview of the digital portfolio of Gladis Alondra Morazán',
    'gladis.name': 'Digital Portfolio',
    'gladis.cat': 'Gladis Morazán — UPNFM',

    'tag.design': 'Web design',
    'tag.dev': 'Web development',
    'tag.ecommerce': 'E-commerce',
    'tag.catalog': 'Catalog',
    'tag.booking': 'Booking',
    'tag.quotes': 'Quotes',

    /* --- Contact page --- */
    'meta.title.contact': 'Contact | Cristopher Valle — Web Developer',
    'meta.description.contact': 'Tell me what you need and I’ll reply on WhatsApp or SMS the same day.',

    'contact.back': 'Portfolio',
    'contact.title': '<span>Let’s talk</span><br><strong>about your project</strong>',
    'contact.sub': 'Fill in the form and pick how you want me to reply.',
    'contact.name': 'Name',
    'contact.namePh': 'Your name',
    'contact.phone': 'Phone number',
    'contact.phonePh': '+1 000 000-0000',
    'contact.msg': 'What do you need?',
    'contact.msgPh': 'Tell me what kind of site you want, what business it is for and your timeline.',
    'contact.wa': 'Send on WhatsApp',
    'contact.sms': 'Send by SMS',
    'contact.note': 'Choosing an option opens the app with the message already written. You just hit send.',
    'contact.errName': 'Please enter your name.',
    'contact.errPhone': 'Please enter your phone number.',
    'contact.errMsg': 'Tell me briefly what you need.',
    'contact.tplIntro': 'Hi Cristopher, this is',
    'contact.tplPhone': 'Phone:',

    'cta.title': 'We have <strong>your solution</strong>',
    'cta.sub': 'Message us, no strings attached.',
    'cta.button': 'Message us on WhatsApp',
    'cta.href': 'https://wa.me/50433644559?text=Hi%20Cristopher%2C%20I%27d%20like%20more%20information%20about%20your%20services.',

    'footer.quick': 'Quick links',
    'footer.portfolio': 'Portfolio',
    'footer.contact': 'Contact',
    'footer.contactTitle': 'Contact',
    'footer.location': 'Location',
    'footer.locationValue': 'Tegucigalpa and Talanga, HN',
    'footer.coverage': 'Coverage',
    'footer.coverageValue': 'We work remotely across the Americas.',
    'footer.follow': 'Follow me',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy policy',

    'wa.label': 'I’d like more information',
    'wa.aria': 'Message on WhatsApp: I would like more information',
    'wa.href': 'https://wa.me/50433644559?text=I%27d%20like%20more%20information'
  }
};
