const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const languageSelect = document.querySelector('#language-select');

const translations = {
  gu: {
    metaDescription: 'સત નો દરબાર કેનેડા એ ચેહર જોગણી મા પ્રત્યેની ભક્તિ, પ્રાર્થના અને સેવા સાથે જોડાયેલો કેનેડિયન હિન્દુ સમુદાય છે.',
    skip: 'મુખ્ય સામગ્રી પર જાઓ', announcement: 'થોડીક દયાથી મોટો ફેરફાર આવી શકે છે.', announcementLink: 'આમાં જોડાઓ ↗',
    menu: 'મેનુ <span aria-hidden="true">☰</span>', mainNavigation: 'મુખ્ય નેવિગેશન', languageLabel: 'ભાષા પસંદ કરો',
    navStory: 'અમારી વાત', navWork: 'અમે શું કરીએ છીએ', navGather: 'અમારા અભિયાન', navGive: 'દાન કરવાની રીતો ↗',
    heroEyebrow: '<span></span> ભક્તિ · સેવા · સમુદાય', heroTitle: 'શ્રદ્ધાથી<br><em>સેવા તરફ.</em>',
    heroDescription: 'ચેહર જોગણી મા પ્રત્યેની ભક્તિમાં એકસાથે આવતો કેનેડિયન હિન્દુ સમુદાય—એકબીજાને પ્રેરણા આપતો અને કરુણાને અર્થપૂર્ણ કાર્યમાં ફેરવતો.',
    heroCta: 'સમુદાય વિશે જાણો ↗', heroJoin: 'અમારા અભિયાન જુઓ →',
    heroFootnote: 'કેનેડામાં સ્થિત &nbsp; ✳ &nbsp; ભક્તિથી જોડાયેલા', scrollExplore: 'વધુ જાણવા નીચે સ્ક્રોલ કરો ↓',
    introEyebrow: '<span></span> હૃદયથી જોડાયેલો સમુદાય', trishulAlt: 'ડમરુ સાથેનું ત્રિશૂળ',
    sectionStory: '૦૧ / અમારી વાત', introTitle: 'સાથે મળીએ ત્યારે<br><em>સેવા વિકસે.</em>',
    introDescription: 'સત નો દરબાર કેનેડા એ ચેહર જોગણી મા, આનંદેશ્વર મહાદેવ અને ચેહરેશ્વર મહાદેવની ઉપાસના કરતા વિશાળ હિન્દુ સમુદાયનો ભાગ છે. અમારા આધ્યાત્મિક પૂજ્ય ગુરુદેવના માર્ગદર્શન હેઠળ, પ્રાર્થના, ઉદારતા અને સમુદાયના મેળાવડા દ્વારા અમે બીજાના જીવનમાં પ્રકાશ લાવવાનો પ્રયત્ન કરીએ છીએ.',
    introCta: 'અમારી સેવાકીય પ્રવૃત્તિઓ જાણો ↗',
    posterSection: 'સત નો દરબાર ભાદરવા પોસ્ટર', posterLink: 'સત નો દરબાર ભાદરવા પોસ્ટર પૂર્ણ કદમાં જુઓ (નવી ટૅબમાં ખુલશે)',
    posterAlt: 'ચેહર જોગણી મા અને આધ્યાત્મિક ગુરુઓ દર્શાવતું સત નો દરબાર ભાદરવા બેનર',
    posterSwipe: 'આખું પોસ્ટર જોવા બાજુએ સ્ક્રોલ કરો. ', posterOpen: 'પૂર્ણ કદમાં જોવા પોસ્ટર પસંદ કરો ↗',
    workEyebrow: '<span></span> અમારો હેતુ', workTitle: 'શ્રદ્ધા એટલે<br><em>જીવવું અને વહેંચવું.</em>',
    workDescription: 'આત્મમંથનથી લઈને દાન સુધી, દરેક પ્રયાસ આપણને વધુ નજીક લાવે છે.',
    workCard1Title: 'કરુણા સાથે દાન', workCard1Text: 'માસિક દાનથી જરૂરિયાતમંદ લોકો માટે મદદ અને દયાના કાર્યો શક્ય બનાવો.',
    workCard1Link: 'દાન વિશે જાણો <span aria-hidden="true">↗</span>', workCard2Title: 'સાથે મળીને સેવા',
    workCard2Text: 'અર્થપૂર્ણ પળો વહેંચો અને સામાજિક મેળાવડાઓમાં સમુદાય સાથે જોડાઓ.',
    workCard2Link: 'સમુદાય સાથે જોડાઓ <span aria-hidden="true">↗</span>',
    workCard3Title: 'પ્રાર્થનામાં જોડાઓ', workCard3Text: 'દેવીની ભક્તિમાં એકત્ર થઈ પ્રાર્થના અને સત્સંગમાં જોડાઓ.',
    workCard3Link: 'અમારા અભિયાન જુઓ <span aria-hidden="true">↗</span>',
    gatherQuote: 'સાથે<br>રહેવામાં<br><em>સૌંદર્ય છે.</em>', gatherArtFooter: 'ભક્તિ &nbsp; / &nbsp; સમુદાય &nbsp; / &nbsp; સેવા',
    gatherEyebrow: '<span></span> અમારા અભિયાન', gatherTitle: 'જરૂરિયાતમંદો સુધી<br><em>મદદ પહોંચે.</em>',
    gatherDescription: 'જરૂરિયાતમંદ લોકો અને પ્રાણીઓને દાન દ્વારા મદદ કરવી અમારો મુખ્ય હેતુ છે. અમારી સેવાકીય પ્રવૃત્તિઓ અને હાલના અભિયાન ફેસબુક પર શેર કરીએ છીએ.',
    gatherNoteTitle: 'અભિયાન અને મેળાવડા', gatherNoteText: 'અમારા અભિયાન જોવા અથવા સાથે મળવાના કાર્યક્રમોની વિગતો જાણવા ફેસબુક પેજની મુલાકાત લો.',
    gatherCta: 'અમારું ફેસબુક પેજ જુઓ ↗<span class="sr-only"> (નવી ટૅબમાં ખુલશે)</span>',
    galleryLabel: 'ચાલતું કાર્યક્રમ ફોટો ગેલેરી', galleryEyebrow: '<span></span> સાથે વિતાવેલી પળો',
    pauseGallery: 'ગેલેરી થોભાવો', playGallery: 'ગેલેરી ચાલુ કરો', eventPhoto1: 'કાર્યક્રમનો ફોટો ૦૧',
    eventPhoto2: 'કાર્યક્રમનો ફોટો ૦૨', eventPhoto3: 'કાર્યક્રમનો ફોટો ૦૩',
    eventPhotoHint: 'અહીં સમુદાયના કાર્યક્રમનો ફોટો ઉમેરો.', galleryNote: 'ફોટા ઉમેરવામાં આવશે તેમ અહીં દેખાશે.',
    givingEyebrow: '<span></span> નાનું દાન, મોટી મદદ <span></span>', givingTitle: 'હૃદયથી દાન કરો.<br><em>દયાને શક્ય બનાવો.</em>',
    givingDescription: 'તમારું દાન સમુદાયના સેવાકીય પ્રયાસોને ટેકો આપી શકે છે. માસિક દાન સહિત, કેવી રીતે યોગદાન આપવું તે જાણવા અમારો સંપર્ક કરો.',
    givingCta: 'દાન વિશે પૂછો ↗<span class="sr-only"> (નવી ટૅબમાં ખુલશે)</span>',
    givingNote: 'હાલની દાન વિગતો માટે કૃપા કરીને ફેસબુક દ્વારા સંપર્ક કરો.',
    socialEyebrow: '<span></span> જોડાયેલા રહો', socialTitle: 'સારા કાર્યને<br><em>આગળ વધારીએ.</em>',
    socialDescription: 'સમુદાયની પળો, પ્રાર્થનાઓ અને સત નો દરબારના સમાચાર માટે અમને અનુસરો.',
    newTab: '(નવી ટૅબમાં ખુલશે)', footerTagline: 'શ્રદ્ધા સાથે સેવા.<br>સમુદાય સાથે હૃદય.', backTop: 'ઉપર જાઓ ↑',
    footerCare: 'સમુદાય માટે પ્રેમથી બનાવ્યું ✳'
  },
  hi: {
    metaDescription: 'सत नो दरबार कनाडा, छेहर जोगनी माँ की भक्ति, प्रार्थना और सेवा से जुड़ा कनाडाई हिंदू समुदाय है।',
    skip: 'मुख्य सामग्री पर जाएँ', announcement: 'थोड़ी-सी दयालुता बड़ा बदलाव ला सकती है।', announcementLink: 'हमसे जुड़ें ↗',
    menu: 'मेन्यू <span aria-hidden="true">☰</span>', mainNavigation: 'मुख्य नेविगेशन', languageLabel: 'भाषा चुनें',
    navStory: 'हमारी कहानी', navWork: 'हम क्या करते हैं', navGather: 'हमारे अभियान', navGive: 'दान के तरीके ↗',
    heroEyebrow: '<span></span> भक्ति · सेवा · समुदाय', heroTitle: 'आस्था से<br><em>सेवा की ओर।</em>',
    heroDescription: 'छेहर जोगनी माँ की भक्ति में एकजुट कनाडाई हिंदू समुदाय—एक-दूसरे को सहारा देते हुए और करुणा को सार्थक सेवा में बदलते हुए।',
    heroCta: 'समुदाय के बारे में जानें ↗', heroJoin: 'हमारे अभियान देखें →',
    heroFootnote: 'कनाडा में स्थित &nbsp; ✳ &nbsp; आस्था से जुड़े', scrollExplore: 'और जानने के लिए नीचे स्क्रॉल करें ↓',
    introEyebrow: '<span></span> दिल से जुड़ा समुदाय', trishulAlt: 'डमरू सहित त्रिशूल',
    sectionStory: '०१ / हमारी कहानी', introTitle: 'जब हम साथ आते हैं,<br><em>सेवा आगे बढ़ती है।</em>',
    introDescription: 'सत नो दरबार कनाडा, छेहर जोगनी माँ, आनंदेश्वर महादेव और छेहरेश्वर महादेव की उपासना करने वाले व्यापक हिंदू समुदाय का हिस्सा है। हमारे आध्यात्मिक पूज्य गुरुदेव के मार्गदर्शन में, प्रार्थना, उदारता और सामुदायिक मेल-मिलाप के ज़रिए हम दूसरों के जीवन में उजाला लाने का प्रयास करते हैं।',
    introCta: 'हमारे सेवा कार्य के बारे में जानें ↗',
    posterSection: 'सत नो दरबार भादरवा पोस्टर', posterLink: 'सत नो दरबार भादरवा पोस्टर पूरे आकार में देखें (नई टैब में खुलेगा)',
    posterAlt: 'छेहर जोगनी माँ और आध्यात्मिक गुरुओं वाला सत नो दरबार भादरवा बैनर',
    posterSwipe: 'पूरा पोस्टर देखने के लिए बगल में स्क्रॉल करें। ', posterOpen: 'पूरे आकार में देखने के लिए पोस्टर चुनें ↗',
    workEyebrow: '<span></span> हमारा उद्देश्य', workTitle: 'आस्था का अर्थ है<br><em>जीना और बाँटना।</em>',
    workDescription: 'चिंतन से लेकर दान तक, हर प्रयास हमें एक-दूसरे के करीब लाता है।',
    workCard1Title: 'करुणा से दान करें', workCard1Text: 'मासिक दान के ज़रिए ज़रूरतमंद लोगों की मदद और नेक कामों को संभव बनाएँ।',
    workCard1Link: 'दान के बारे में जानें <span aria-hidden="true">↗</span>', workCard2Title: 'मिल-जुलकर सेवा',
    workCard2Text: 'सार्थक पल बाँटें और सामाजिक आयोजनों में समुदाय से जुड़ें।',
    workCard2Link: 'समुदाय से जुड़ें <span aria-hidden="true">↗</span>',
    workCard3Title: 'प्रार्थना में साथ आएँ', workCard3Text: 'देवी की भक्ति में एकत्र होकर प्रार्थना और सत्संग में शामिल हों।',
    workCard3Link: 'हमारे अभियान देखें <span aria-hidden="true">↗</span>',
    gatherQuote: 'साथ होने<br>में है<br><em>खूबसूरती।</em>', gatherArtFooter: 'भक्ति &nbsp; / &nbsp; समुदाय &nbsp; / &nbsp; सेवा',
    gatherEyebrow: '<span></span> हमारे अभियान', gatherTitle: 'ज़रूरतमंदों तक<br><em>मदद पहुँचाएँ।</em>',
    gatherDescription: 'ज़रूरतमंद लोगों और जानवरों की मदद के लिए दान करना हमारा मुख्य उद्देश्य है। हम अपने सेवा कार्य और मौजूदा अभियान फ़ेसबुक पर साझा करते हैं।',
    gatherNoteTitle: 'अभियान और मिलन', gatherNoteText: 'हमारे अभियान देखने या साथ मिलने की जानकारी के लिए हमारा फ़ेसबुक पेज देखें।',
    gatherCta: 'हमारा फ़ेसबुक पेज देखें ↗<span class="sr-only"> (नई टैब में खुलेगा)</span>',
    galleryLabel: 'चलती हुई कार्यक्रम फ़ोटो गैलरी', galleryEyebrow: '<span></span> साथ बिताए पल',
    pauseGallery: 'गैलरी रोकें', playGallery: 'गैलरी चलाएँ', eventPhoto1: 'कार्यक्रम फ़ोटो ०१',
    eventPhoto2: 'कार्यक्रम फ़ोटो ०२', eventPhoto3: 'कार्यक्रम फ़ोटो ०३',
    eventPhotoHint: 'यहाँ समुदाय के कार्यक्रम की फ़ोटो जोड़ें।', galleryNote: 'फ़ोटो जोड़े जाने पर यहाँ दिखाई देंगी।',
    givingEyebrow: '<span></span> छोटा दान, बड़ी मदद <span></span>', givingTitle: 'दिल से दान करें।<br><em>दयालुता को संभव बनाएँ।</em>',
    givingDescription: 'आपका योगदान हमारे समुदाय के सेवा कार्यों में मदद कर सकता है। मासिक दान सहित योगदान देने के तरीकों के लिए हमसे संपर्क करें।',
    givingCta: 'दान के बारे में पूछें ↗<span class="sr-only"> (नई टैब में खुलेगा)</span>',
    givingNote: 'दान की मौजूदा जानकारी के लिए कृपया फ़ेसबुक पर संपर्क करें।',
    socialEyebrow: '<span></span> जुड़े रहें', socialTitle: 'अच्छे काम को<br><em>आगे बढ़ाएँ।</em>',
    socialDescription: 'समुदाय के पल, प्रार्थनाएँ और सत नो दरबार की खबरों के लिए हमें फ़ॉलो करें।',
    newTab: '(नई टैब में खुलेगा)', footerTagline: 'आस्था से सेवा।<br>समुदाय से अपनापन।', backTop: 'ऊपर जाएँ ↑',
    footerCare: 'हमारे समुदाय के लिए स्नेह से बनाया ✳'
  },
  'fr-CA': {
    metaDescription: 'Sat No Darbar Canada est une communauté hindoue canadienne réunie dans la dévotion à Chehar Jogni Maa, la prière et le service.',
    skip: 'Passer au contenu', announcement: 'Un peu de bienveillance peut faire une grande différence.', announcementLink: 'Participez ↗',
    menu: 'Menu <span aria-hidden="true">☰</span>', mainNavigation: 'Navigation principale', languageLabel: 'Choisir la langue',
    navStory: 'Notre histoire', navWork: 'Nos activités', navGather: 'Nos campagnes', navGive: 'Comment donner ↗',
    heroEyebrow: '<span></span> DÉVOTION · SERVICE · COMMUNAUTÉ', heroTitle: 'La foi devient<br><em>bienveillance.</em>',
    heroDescription: 'Une communauté hindoue canadienne réunie dans la dévotion à Chehar Jogni Maa, qui s’entraide et transforme la compassion en gestes concrets.',
    heroCta: 'Découvrir notre communauté ↗', heroJoin: 'Voir nos campagnes →',
    heroFootnote: 'ÉTABLIE AU CANADA &nbsp; ✳ &nbsp; UNIE PAR LA FOI', scrollExplore: 'DÉFILER POUR EXPLORER ↓',
    introEyebrow: '<span></span> UNE COMMUNAUTÉ DE CŒUR', trishulAlt: 'Trishul avec damaru',
    sectionStory: '01 / NOTRE HISTOIRE', introTitle: 'Ensemble, nous faisons<br><em>grandir le bien.</em>',
    introDescription: 'Sat No Darbar Canada fait partie d’une communauté hindoue plus vaste qui vénère Chehar Jogni Maa, Anandeshwar Mahadev et Chehareshwar Mahadev, sous la guidance de notre guide spirituel, Pujya Gurudev. Par la prière, la générosité et les rassemblements, nous souhaitons apporter un peu de lumière dans la vie des autres.',
    introCta: 'DÉCOUVRIR NOS ACTIONS ↗',
    posterSection: 'Affiche Sat No Darbar Bhadarva', posterLink: 'Voir l’affiche Sat No Darbar Bhadarva en taille réelle (ouvre un nouvel onglet)',
    posterAlt: 'Bannière Sat No Darbar Bhadarva avec Chehar Jogni Maa et des guides spirituels',
    posterSwipe: 'Faites défiler horizontalement pour voir toute l’affiche. ', posterOpen: 'Sélectionnez l’affiche pour la voir en taille réelle ↗',
    workEyebrow: '<span></span> NOTRE MISSION', workTitle: 'La foi se vit<br><em>et se partage.</em>',
    workDescription: 'De la réflexion aux dons, chaque geste nous rapproche.',
    workCard1Title: 'Donner avec compassion', workCard1Text: 'Soutenez les dons mensuels et les gestes de bonté envers les personnes dans le besoin.',
    workCard1Link: 'EN SAVOIR PLUS SUR LES DONS <span aria-hidden="true">↗</span>', workCard2Title: 'Se rassembler',
    workCard2Text: 'Partagez des moments précieux et tissez des liens lors de nos rencontres.',
    workCard2Link: 'TROUVER NOTRE COMMUNAUTÉ <span aria-hidden="true">↗</span>',
    workCard3Title: 'Prier ensemble', workCard3Text: 'Réunissons-nous dans la dévotion à la Déesse, la prière et la fraternité.',
    workCard3Link: 'VOIR NOS CAMPAGNES <span aria-hidden="true">↗</span>',
    gatherQuote: 'La beauté<br>est dans le<br><em>partage.</em>', gatherArtFooter: 'DÉVOTION &nbsp; / &nbsp; COMMUNAUTÉ &nbsp; / &nbsp; SERVICE',
    gatherEyebrow: '<span></span> NOS CAMPAGNES', gatherTitle: 'Aider les personnes<br><em>dans le besoin.</em>',
    gatherDescription: 'Notre priorité est de faire des dons et d’aider les personnes et les animaux dans le besoin. Nous partageons nos actions et nos campagnes sur Facebook.',
    gatherNoteTitle: 'Campagnes et rencontres', gatherNoteText: 'Consultez notre page Facebook pour voir nos campagnes ou connaître les détails de nos rencontres.',
    gatherCta: 'Voir notre page Facebook ↗<span class="sr-only"> (ouvre un nouvel onglet)</span>',
    galleryLabel: 'Galerie photos défilante des événements', galleryEyebrow: '<span></span> DES MOMENTS ENSEMBLE',
    pauseGallery: 'Mettre la galerie en pause', playGallery: 'Lancer la galerie', eventPhoto1: 'Photo d’événement 01',
    eventPhoto2: 'Photo d’événement 02', eventPhoto3: 'Photo d’événement 03',
    eventPhotoHint: 'Ajoutez ici une photo d’une activité communautaire.', galleryNote: 'Les photos des événements s’afficheront ici.',
    givingEyebrow: '<span></span> CHAQUE GESTE COMPTE <span></span>', givingTitle: 'Donnez avec le cœur.<br><em>Faites grandir la bonté.</em>',
    givingDescription: 'Votre générosité peut soutenir les actions de bienfaisance de notre communauté. Contactez-nous pour savoir comment contribuer, notamment par des dons mensuels.',
    givingCta: 'Nous joindre au sujet des dons ↗<span class="sr-only"> (ouvre un nouvel onglet)</span>',
    givingNote: 'Pour connaître les modalités de don, veuillez nous contacter sur Facebook.',
    socialEyebrow: '<span></span> RESTONS EN CONTACT', socialTitle: 'Continuons à<br><em>faire le bien.</em>',
    socialDescription: 'Suivez les nouvelles, les prières et les moments de vie de la communauté Sat No Darbar.',
    newTab: '(ouvre un nouvel onglet)', footerTagline: 'La foi en action.<br>La communauté au cœur.', backTop: 'HAUT DE PAGE ↑',
    footerCare: 'FAIT AVEC CŒUR POUR NOTRE COMMUNAUTÉ ✳'
  }
};

const originalText = new Map(
  [...document.querySelectorAll('[data-i18n]')].map((element) => [element, element.innerHTML])
);
const originalAria = new Map(
  [...document.querySelectorAll('[data-i18n-aria]')].map((element) => [element, element.getAttribute('aria-label')])
);
const originalAlt = new Map(
  [...document.querySelectorAll('[data-i18n-alt]')].map((element) => [element, element.alt])
);
const descriptionMeta = document.querySelector('[data-i18n-content]');
const originalDescription = descriptionMeta.content;

function applyLanguage(language) {
  const dictionary = translations[language] || {};
  document.documentElement.lang = language;

  for (const [element, original] of originalText) {
    element.innerHTML = dictionary[element.dataset.i18n] ?? original;
  }
  for (const [element, original] of originalAria) {
    element.setAttribute('aria-label', dictionary[element.dataset.i18nAria] ?? original);
  }
  for (const [element, original] of originalAlt) {
    element.alt = dictionary[element.dataset.i18nAlt] ?? original;
  }
  descriptionMeta.content = dictionary.metaDescription ?? originalDescription;

  const isPaused = galleryToggle.getAttribute('aria-pressed') === 'true';
  galleryToggle.textContent = isPaused
    ? (dictionary.playGallery || 'Play gallery')
    : (dictionary.pauseGallery || 'Pause gallery');
}

languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const eventGallery = document.querySelector('.event-gallery');
const galleryToggle = document.querySelector('.event-gallery__toggle');
applyLanguage(languageSelect.value);

galleryToggle.addEventListener('click', () => {
  const isPaused = galleryToggle.getAttribute('aria-pressed') === 'true';
  galleryToggle.setAttribute('aria-pressed', String(!isPaused));
  const dictionary = translations[languageSelect.value] || {};
  galleryToggle.textContent = isPaused
    ? (dictionary.pauseGallery || 'Pause gallery')
    : (dictionary.playGallery || 'Play gallery');
  eventGallery.classList.toggle('is-paused', !isPaused);
});
