/**
 * 上海魅力网站脚本
 * 实现网站的交互功能，包括移动端菜单、实时时间显示和多语言切换
 */

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化移动端菜单
    initMobileMenu();
    
    // 初始化实时时间显示
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    updateCurrentTime(savedLanguage);
    setInterval(function() {
        const currentLang = localStorage.getItem('preferredLanguage') || 'en';
        updateCurrentTime(currentLang);
    }, 1000);
    
    // 初始化语言切换
    initLanguageSelector();
    
    // 初始化滚动效果
    initScrollEffects();
});

/**
 * 初始化移动端菜单
 * 控制移动端菜单的显示和隐藏
 */
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

/**
 * 更新当前时间显示
 * 显示上海当前时间，支持多语言切换
 * @param {string} language - 语言代码（'zh'、'en'、'de'、'fr'、'es'、'ja'、'ko'），默认为'zh'
 */
function updateCurrentTime(language = 'zh') {
    const currentTimeElement = document.getElementById('current-time');
    
    if (currentTimeElement) {
        // 创建一个日期对象，使用上海时区（UTC+8）
        const now = new Date();
        
        // 格式化时间显示
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
            timeZone: 'Asia/Shanghai'
        };
        
        // 根据语言设置显示不同的前缀和区域设置
        const timeConfig = {
            'zh': { prefix: '上海时间: ', locale: 'zh-CN', fallback: '当前时间: ' },
            'en': { prefix: 'Shanghai Time: ', locale: 'en-US', fallback: 'Current Time: ' },
            'de': { prefix: 'Shanghai Zeit: ', locale: 'de-DE', fallback: 'Aktuelle Zeit: ' },
            'fr': { prefix: 'Heure de Shanghai: ', locale: 'fr-FR', fallback: 'Heure actuelle: ' },
            'es': { prefix: 'Hora de Shanghai: ', locale: 'es-ES', fallback: 'Hora actual: ' },
            'ja': { prefix: '上海時間: ', locale: 'ja-JP', fallback: '現在の時刻: ' },
            'ko': { prefix: '상하이 시간: ', locale: 'ko-KR', fallback: '현재 시간: ' }
        };
        
        // 获取当前语言的配置，如果不存在则使用中文
        const config = timeConfig[language] || timeConfig['zh'];
        
        try {
            // 尝试使用Intl.DateTimeFormat格式化时间（支持时区）
            currentTimeElement.textContent = config.prefix + new Intl.DateTimeFormat(config.locale, options).format(now);
        } catch (e) {
            // 如果浏览器不支持Intl或指定的时区，使用本地时间
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const seconds = now.getSeconds().toString().padStart(2, '0');
            const timeStr = `${hours}:${minutes}:${seconds}`;
            currentTimeElement.textContent = config.fallback + timeStr;
        }
    }
}

/**
 * 初始化语言选择器
 * 实现网站的多语言切换功能
 */
function initLanguageSelector() {
    const languageSelect = document.getElementById('language-select');
    
    if (languageSelect) {
        // 从本地存储中获取之前选择的语言，如果没有则默认使用英文
        const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
        languageSelect.value = savedLanguage;
        changeLanguage(savedLanguage);
        
        // 监听语言选择变化
        languageSelect.addEventListener('change', function() {
            const selectedLanguage = this.value;
            localStorage.setItem('preferredLanguage', selectedLanguage);
            changeLanguage(selectedLanguage);
        });
    }
}

/**
 * 切换网站语言
 * @param {string} language - 语言代码（'zh'、'en'、'de'、'fr'、'es'、'ja'、'ko'）
 */
function changeLanguage(language) {
    // 如果未指定语言，默认使用英文
    language = language || 'en';
    
    // 定义翻译文本
    const translations = {
        'zh': {
            // 导航
            'site_title': '上海魅力',
            'nav_home': '首页',
            'nav_attractions': '旅游景点',
            'nav_food': '美食推荐',
            'nav_accommodation': '住宿选择',
            'nav_transportation': '交通指南',
            'nav_culture': '文化体验',
            // 景点页面
            'attractions_page_title': '上海旅游景点',
            'attractions_page_subtitle': '探索这座城市的标志性地标和隐藏宝藏',
            // 页脚
            'footer_contact': '联系我们',
            'footer_email': '邮箱',
            'footer_rights': '版权所有',
            'footer_description': '上海魅力是您探索上海这座国际化大都市的完美指南。',
            // 首页内容
            'hero_title': '探索上海',
            'hero_subtitle': '东方明珠，魅力之都',
            'start_explore': '开始探索',
            'explore_shanghai': '探索上海',
            'attractions_title': '旅游景点',
            'attractions_desc': '探索上海标志性的景点，从外滩到东方明珠，从豫园到迪士尼乐园。',
            'food_title': '美食推荐',
            'food_desc': '品尝上海特色美食，从小笼包到生煎，从本帮菜到创新融合料理。',
            'culture_title': '文化体验',
            'culture_desc': '体验上海独特的文化魅力，从传统戏曲到现代艺术，从历史建筑到时尚潮流。',
            'more': '了解更多',
            'overview_title': '上海概览',
            'overview_p1': '上海，中国最大的城市，是一个充满活力和对比的国际大都市。这座城市融合了传统与现代、东方与西方的元素，创造出独特的城市风貌。',
            'overview_p2': '从历史悠久的外滩到现代化的陆家嘴金融区，从传统的豫园到时尚的新天地，上海提供了丰富多样的体验。这里有世界一流的购物、餐饮和娱乐设施，同时也保留了丰富的历史和文化遗产。',
            'overview_p3': '无论您是来商务旅行、观光度假还是文化探索，上海都能满足您的需求，给您留下难忘的回忆。',
            'events_title': '最新活动',
            'event1_date': '6月10日 - 6月19日',
            'event1_title': '上海国际电影节',
            'event1_desc': '亚洲最具影响力的国际电影节之一，展示来自世界各地的优秀电影作品。',
            'event2_date': '10月12日 - 10月20日',
            'event2_title': '上海时装周',
            'event2_desc': '亚洲领先的时尚盛会，展示国内外设计师的最新作品和时尚趋势。',
            'event3_date': '11月1日 - 11月30日',
            'event3_title': '上海国际艺术节',
            'event3_desc': '汇集国内外优秀艺术表演，包括音乐、舞蹈、戏剧等多种艺术形式。',
            'event4_date': '12月3日',
            'event4_title': '上海国际马拉松',
            'event4_desc': '国际田联金标赛事，路线途经上海多个标志性景点，吸引全球跑者参与。',
            'about_us': '关于我们',
            'about_desc': '上海魅力网站致力于为游客和居民提供关于上海的全面信息，帮助您更好地探索和体验这座迷人的城市。',
            'quick_links': '快速链接',
            'contact_us': '联系我们',
            'follow_us': '关注我们',
            'subscribe': '订阅我们的通讯',
            'email_placeholder': '您的电子邮箱地址',
            'subscribe_button': '订阅',
            'copyright': '© 2023 上海魅力。保留所有权利。',
            'footer_address': '上海市黄浦区人民大道100号'
        },
        'en': {
            // 导航
            'site_title': 'Shanghai Charm',
            'nav_home': 'Home',
            'nav_attractions': 'Attractions',
            'nav_food': 'Food',
            'nav_accommodation': 'Accommodation',
            'nav_transportation': 'Transportation',
            'nav_culture': 'Culture',
            // 景点页面
            'attractions_page_title': 'Shanghai Attractions',
            'attractions_page_subtitle': 'Explore the iconic landmarks and hidden treasures of this city',
            // 页脚
            'footer_contact': 'Contact Us',
            'footer_email': 'Email',
            'footer_rights': 'All Rights Reserved',
            'footer_description': 'Shanghai Charm is your perfect guide to explore Shanghai, this international metropolis.',
            // 首页内容
            'hero_title': 'Explore Shanghai',
            'hero_subtitle': 'The Pearl of the Orient, City of Charm',
            'start_explore': 'Start Exploring',
            'explore_shanghai': 'Explore Shanghai',
            'attractions_title': 'Attractions',
            'attractions_desc': 'Explore Shanghai\'s iconic landmarks, from the Bund to the Oriental Pearl Tower, from Yu Garden to Disneyland.',
            'food_title': 'Food',
            'food_desc': 'Taste Shanghai\'s special cuisine, from xiaolongbao to shengjianbao, from local dishes to innovative fusion cuisine.',
            'culture_title': 'Cultural Experience',
            'culture_desc': 'Experience Shanghai\'s unique cultural charm, from traditional opera to modern art, from historic buildings to fashion trends.',
            'more': 'Learn More',
            'overview_title': 'Shanghai Overview',
            'overview_p1': 'Shanghai, China\'s largest city, is a vibrant and contrasting international metropolis. This city blends traditional and modern, Eastern and Western elements, creating a unique urban landscape.',
            'overview_p2': 'From the historic Bund to the modern Lujiazui financial district, from traditional Yu Garden to fashionable Xintiandi, Shanghai offers diverse experiences. It has world-class shopping, dining, and entertainment facilities, while also preserving rich historical and cultural heritage.',
            'overview_p3': 'Whether you come for business travel, sightseeing, or cultural exploration, Shanghai can meet your needs and leave you with unforgettable memories.',
            'events_title': 'Latest Events',
            'event1_date': 'June 10 - June 19',
            'event1_title': 'Shanghai International Film Festival',
            'event1_desc': 'One of the most influential international film festivals in Asia, showcasing excellent films from around the world.',
            'event2_date': 'October 12 - October 20',
            'event2_title': 'Shanghai Fashion Week',
            'event2_desc': 'Asia\'s leading fashion event, showcasing the latest works and fashion trends of domestic and international designers.',
            'event3_date': 'November 1 - November 30',
            'event3_title': 'Shanghai International Arts Festival',
            'event3_desc': 'Bringing together excellent art performances from home and abroad, including music, dance, drama, and other art forms.',
            'event4_date': 'December 3',
            'event4_title': 'Shanghai International Marathon',
            'event4_desc': 'An IAAF Gold Label road race, with a route passing through many of Shanghai\'s iconic landmarks, attracting runners from around the world.',
            'about_us': 'About Us',
            'about_desc': 'Shanghai Charm website is dedicated to providing comprehensive information about Shanghai for tourists and residents, helping you better explore and experience this charming city.',
            'quick_links': 'Quick Links',
            'contact_us': 'Contact Us',
            'follow_us': 'Follow Us',
            'subscribe': 'Subscribe to our newsletter',
            'email_placeholder': 'Your email address',
            'subscribe_button': 'Subscribe',
            'copyright': '© 2023 Shanghai Charm. All rights reserved.',
            'footer_address': 'No. 100 People\'s Avenue, Huangpu District, Shanghai'
        },
        'de': {
            // 导航
            'site_title': 'Shanghai Zauber',
            'nav_home': 'Startseite',
            'nav_attractions': 'Sehenswürdigkeiten',
            'nav_food': 'Essen',
            'nav_accommodation': 'Unterkunft',
            'nav_transportation': 'Verkehr',
            'nav_culture': 'Kultur',
            // 景点页面
            'attractions_page_title': 'Shanghai Sehenswürdigkeiten',
            'attractions_page_subtitle': 'Entdecken Sie die ikonischen Wahrzeichen und versteckten Schätze dieser Stadt',
            // 页脚
            'footer_contact': 'Kontaktiere uns',
            'footer_email': 'E-Mail',
            'footer_rights': 'Alle Rechte vorbehalten',
            'footer_description': 'Shanghai Zauber ist Ihr perfekter Reiseführer, um Shanghai, diese internationale Metropole, zu erkunden.',
            // 首页内容
            'culture_desc': 'Erleben Sie den einzigartigen kulturellen Charme Shanghais, von traditioneller Oper bis zu moderner Kunst, von historischen Gebäuden bis zu Modetrends.',
            'more': 'Mehr erfahren',
            'overview_title': 'Shanghai Überblick',
            'overview_p1': 'Shanghai, die größte Stadt Chinas, ist eine lebendige und kontrastreiche internationale Metropole. Diese Stadt verbindet traditionelle und moderne, östliche und westliche Elemente und schafft eine einzigartige urbane Landschaft.',
            'overview_p2': 'Vom historischen Bund bis zum modernen Finanzviertel Lujiazui, vom traditionellen Yu-Garten bis zum modischen Xintiandi bietet Shanghai vielfältige Erlebnisse. Es verfügt über erstklassige Einkaufs-, Gastronomie- und Unterhaltungseinrichtungen und bewahrt gleichzeitig ein reiches historisches und kulturelles Erbe.',
            'overview_p3': 'Ob Sie für Geschäftsreisen, Sightseeing oder kulturelle Erkundungen kommen, Shanghai kann Ihre Bedürfnisse erfüllen und Ihnen unvergessliche Erinnerungen hinterlassen.',
            'events_title': 'Aktuelle Veranstaltungen',
            'event1_date': '10. Juni - 19. Juni',
            'event1_title': 'Internationales Filmfestival Shanghai',
            'event1_desc': 'Eines der einflussreichsten internationalen Filmfestivals in Asien, das hervorragende Filme aus der ganzen Welt präsentiert.',
            'event2_date': '12. Oktober - 20. Oktober',
            'event2_title': 'Shanghai Fashion Week',
            'event2_desc': 'Asiens führende Modeveranstaltung, die die neuesten Werke und Modetrends inländischer und internationaler Designer präsentiert.',
            'event3_date': '1. November - 30. November',
            'event3_title': 'Internationales Kunstfestival Shanghai',
            'event3_desc': 'Bringt hervorragende Kunstdarbietungen aus dem In- und Ausland zusammen, darunter Musik, Tanz, Drama und andere Kunstformen.',
            'event4_date': '3. Dezember',
            'event4_title': 'Internationaler Marathon Shanghai',
            'event4_desc': 'Ein IAAF Gold Label Straßenrennen, dessen Route durch viele der ikonischen Wahrzeichen Shanghais führt und Läufer aus der ganzen Welt anzieht.',
            'about_us': 'Über uns',
            'about_desc': 'Die Shanghai Magic-Website bietet umfassende Informationen über Shanghai für Touristen und Einwohner und hilft Ihnen, diese charmante Stadt besser zu erkunden und zu erleben.',
            'quick_links': 'Schnelle Links',
            'contact_us': 'Kontaktiere uns',
            'follow_us': 'Folge uns',
            'subscribe': 'Abonnieren Sie unseren Newsletter',
            'email_placeholder': 'Ihre E-Mail-Adresse',
            'subscribe_button': 'Abonnieren',
            'copyright': '© 2023 Shanghai Magic. Alle Rechte vorbehalten.',
            'footer_address': 'Renmin Avenue 100, Huangpu Bezirk, Shanghai'
        },
        'fr': {
            // 导航
            'site_title': 'Charme de Shanghai',
            'nav_home': 'Accueil',
            'nav_attractions': 'Attractions',
            'nav_food': 'Nourriture',
            'nav_accommodation': 'Hébergement',
            'nav_transportation': 'Transport',
            'nav_culture': 'Culture',
            // 景点页面
            'attractions_page_title': 'Attractions de Shanghai',
            'attractions_page_subtitle': 'Explorez les monuments emblématiques et les trésors cachés de cette ville',
            // 页脚
            'footer_contact': 'Contactez-nous',
            'footer_email': 'Email',
            'footer_rights': 'Tous droits réservés',
            'footer_description': 'Charme de Shanghai est votre guide parfait pour explorer Shanghai, cette métropole internationale.',
            // 首页内容
            'culture_desc': 'Découvrez le charme culturel unique de Shanghai, de l\'opéra traditionnel à l\'art moderne, des bâtiments historiques aux tendances de la mode.',
            'more': 'En savoir plus',
            'overview_title': 'Aperçu de Shanghai',
            'overview_p1': 'Shanghai, la plus grande ville de Chine, est une métropole internationale vibrante et contrastée. Cette ville mélange des éléments traditionnels et modernes, orientaux et occidentaux, créant un paysage urbain unique.',
            'overview_p2': 'Du Bund historique au quartier financier moderne de Lujiazui, du jardin traditionnel Yu au Xintiandi à la mode, Shanghai offre des expériences diverses. Elle dispose d\'installations de shopping, de restauration et de divertissement de classe mondiale, tout en préservant un riche patrimoine historique et culturel.',
            'overview_p3': 'Que vous veniez pour un voyage d\'affaires, du tourisme ou une exploration culturelle, Shanghai peut répondre à vos besoins et vous laisser des souvenirs inoubliables.',
            'events_title': 'Derniers événements',
            'event1_date': '10 juin - 19 juin',
            'event1_title': 'Festival International du Film de Shanghai',
            'event1_desc': 'L\'un des festivals de cinéma internationaux les plus influents d\'Asie, présentant d\'excellents films du monde entier.',
            'event2_date': '12 octobre - 20 octobre',
            'event2_title': 'Semaine de la Mode de Shanghai',
            'event2_desc': 'Le principal événement de mode en Asie, présentant les dernières œuvres et tendances de la mode des designers nationaux et internationaux.',
            'event3_date': '1er novembre - 30 novembre',
            'event3_title': 'Festival International des Arts de Shanghai',
            'event3_desc': 'Rassemblant d\'excellentes performances artistiques nationales et internationales, y compris la musique, la danse, le théâtre et d\'autres formes d\'art.',
            'event4_date': '3 décembre',
            'event4_title': 'Marathon International de Shanghai',
            'event4_desc': 'Une course sur route labellisée Or par l\'IAAF, dont le parcours passe par de nombreux monuments emblématiques de Shanghai, attirant des coureurs du monde entier.',
            'about_us': 'À propos de nous',
            'about_desc': 'Le site Web Shanghai Magic est dédié à fournir des informations complètes sur Shanghai pour les touristes et les résidents, vous aidant à mieux explorer et expérimenter cette ville charmante.',
            'quick_links': 'Liens rapides',
            'contact_us': 'Contactez-nous',
            'follow_us': 'Suivez-nous',
            'subscribe': 'Abonnez-vous à notre newsletter',
            'email_placeholder': 'Votre adresse e-mail',
            'subscribe_button': 'S\'abonner',
            'copyright': '© 2023 Shanghai Magic. Tous droits réservés.',
            'footer_address': '100 Avenue du Peuple, District de Huangpu, Shanghai'
        },
        'es': {
            // 导航
            'site_title': 'Encanto de Shanghai',
            'nav_home': 'Inicio',
            'nav_attractions': 'Atracciones',
            'nav_food': 'Comida',
            'nav_accommodation': 'Alojamiento',
            'nav_transportation': 'Transporte',
            'nav_culture': 'Cultura',
            // 景点页面
            'attractions_page_title': 'Atracciones de Shanghai',
            'attractions_page_subtitle': 'Explore los monumentos emblemáticos y tesoros ocultos de esta ciudad',
            // 页脚
            'footer_contact': 'Contáctenos',
            'footer_email': 'Correo electrónico',
            'footer_rights': 'Todos los derechos reservados',
            'footer_description': 'Encanto de Shanghai es su guía perfecta para explorar Shanghai, esta metrópolis internacional.',
            // 首页内容
            'culture_desc': 'Experimente el encanto cultural único de Shanghai, desde la ópera tradicional hasta el arte moderno, desde edificios históricos hasta tendencias de moda.',
            'more': 'Aprende más',
            'overview_title': 'Visión general de Shanghai',
            'overview_p1': 'Shanghai, la ciudad más grande de China, es una metrópolis internacional vibrante y contrastante. Esta ciudad combina elementos tradicionales y modernos, orientales y occidentales, creando un paisaje urbano único.',
            'overview_p2': 'Desde el histórico Bund hasta el moderno distrito financiero de Lujiazui, desde el tradicional Jardín Yu hasta el moderno Xintiandi, Shanghai ofrece experiencias diversas. Cuenta con instalaciones de compras, restaurantes y entretenimiento de clase mundial, al tiempo que preserva un rico patrimonio histórico y cultural.',
            'overview_p3': 'Ya sea que venga por negocios, turismo o exploración cultural, Shanghai puede satisfacer sus necesidades y dejarle recuerdos inolvidables.',
            'events_title': 'Últimos eventos',
            'event1_date': '10 de junio - 19 de junio',
            'event1_title': 'Festival Internacional de Cine de Shanghai',
            'event1_desc': 'Uno de los festivales de cine internacionales más influyentes de Asia, que muestra excelentes películas de todo el mundo.',
            'event2_date': '12 de octubre - 20 de octubre',
            'event2_title': 'Semana de la Moda de Shanghai',
            'event2_desc': 'El principal evento de moda de Asia, que muestra las últimas obras y tendencias de moda de diseñadores nacionales e internacionales.',
            'event3_date': '1 de noviembre - 30 de noviembre',
            'event3_title': 'Festival Internacional de Artes de Shanghai',
            'event3_desc': 'Reúne excelentes actuaciones artísticas nacionales e internacionales, incluyendo música, danza, teatro y otras formas de arte.',
            'event4_date': '3 de diciembre',
            'event4_title': 'Maratón Internacional de Shanghai',
            'event4_desc': 'Una carrera en ruta con etiqueta de oro de la IAAF, cuya ruta pasa por muchos de los lugares emblemáticos de Shanghai, atrayendo a corredores de todo el mundo.',
            'about_us': 'Sobre nosotros',
            'about_desc': 'El sitio web de Shanghai Magic está dedicado a proporcionar información completa sobre Shanghai para turistas y residentes, ayudándole a explorar y experimentar mejor esta encantadora ciudad.',
            'quick_links': 'Enlaces rápidos',
            'contact_us': 'Contáctenos',
            'follow_us': 'Síganos',
            'subscribe': 'Suscríbase a nuestro boletín',
            'email_placeholder': 'Su dirección de correo electrónico',
            'subscribe_button': 'Suscribirse',
            'copyright': '© 2023 Shanghai Magic. Todos los derechos reservados.',
            'footer_address': 'Avenida del Pueblo 100, Distrito de Huangpu, Shanghai'
        },
        'ja': {
            // 导航
            'site_title': '上海の魅力',
            'nav_home': 'ホーム',
            'nav_attractions': '観光スポット',
            'nav_food': 'グルメ',
            'nav_accommodation': '宿泊施設',
            'nav_transportation': '交通案内',
            'nav_culture': '文化体験',
            // 景点页面
            'attractions_page_title': '上海の観光スポット',
            'attractions_page_subtitle': 'この都市の象徴的なランドマークと隠れた宝物を探索する',
            // 页脚
            'footer_contact': 'お問い合わせ',
            'footer_email': 'メール',
            'footer_rights': '全著作権所有',
            'footer_description': '上海の魅力は、この国際的な大都市、上海を探索するための完璧なガイドです。',
            // 首页内容
            'culture_desc': '伝統的な京劇からモダンアート、歴史的建造物からファッショントレンドまで、上海独特の文化的魅力を体験してください。',
            'more': '詳細を見る',
            'overview_title': '上海の概要',
            'overview_p1': '上海は中国最大の都市であり、活気に満ちた対照的な国際都市です。この都市は伝統と現代、東洋と西洋の要素を融合させ、独特の都市景観を作り出しています。',
            'overview_p2': '歴史的な外灘から現代的な陸家嘴金融地区まで、伝統的な豫園からファッショナブルな新天地まで、上海は多様な体験を提供しています。世界クラスのショッピング、ダイニング、エンターテイメント施設を備えながら、豊かな歴史的・文化的遺産も保存しています。',
            'overview_p3': 'ビジネス旅行、観光、文化探索のいずれの目的で訪れても、上海はあなたのニーズを満たし、忘れられない思い出を残すことができます。',
            'events_title': '最新イベント',
            'event1_date': '6月10日 - 6月19日',
            'event1_title': '上海国際映画祭',
            'event1_desc': 'アジアで最も影響力のある国際映画祭の一つで、世界中の優れた映画作品を紹介しています。',
            'event2_date': '10月12日 - 10月20日',
            'event2_title': '上海ファッションウィーク',
            'event2_desc': 'アジアをリードするファッションイベントで、国内外のデザイナーの最新作品とファッショントレンドを紹介しています。',
            'event3_date': '11月1日 - 11月30日',
            'event3_title': '上海国際芸術祭',
            'event3_desc': '音楽、ダンス、演劇など、さまざまな芸術形式を含む国内外の優れた芸術パフォーマンスを集めています。',
            'event4_date': '12月3日',
            'event4_title': '上海国際マラソン',
            'event4_desc': 'IAAFゴールドラベルのロードレースで、コースは上海の多くの象徴的なランドマークを通過し、世界中のランナーを魅了しています。',
            'about_us': '私たちについて',
            'about_desc': '上海マジックウェブサイトは、観光客と住民のために上海に関する包括的な情報を提供し、この魅力的な都市をより良く探索し体験するのを手助けすることに専念しています。',
            'quick_links': 'クイックリンク',
            'contact_us': 'お問い合わせ',
            'follow_us': 'フォローする',
            'subscribe': 'ニュースレターを購読する',
            'email_placeholder': 'あなたのメールアドレス',
            'subscribe_button': '購読',
            'copyright': '© 2023 上海マジック。全著作権所有。',
            'footer_address': '上海市黄浦区人民大道100号'
        },
        'ko': {
            // 导航
            'site_title': '상하이의 매력',
            'nav_home': '홈',
            'nav_attractions': '관광 명소',
            'nav_food': '음식',
            'nav_accommodation': '숙박',
            'nav_transportation': '교통',
            'nav_culture': '문화',
            // 景点页面
            'attractions_page_title': '상하이 관광 명소',
            'attractions_page_subtitle': '이 도시의 상징적인 랜드마크와 숨겨진 보물을 탐험하세요',
            // 美食页面
            'food_page_title': '상하이 음식 추천',
            'food_page_subtitle': '이 도시의 독특한 맛과 전통 요리를 맛보세요',
            // 住宿页面
            'accommodation_page_title': '상하이 숙박 옵션',
            'accommodation_page_subtitle': '럭셔리 호텔부터 특색있는 홈스테이까지, 당신의 체류에 완벽한 장소를 찾으세요',
            // 交通页面
            'transportation_page_title': '상하이 교통 가이드',
            'transportation_page_subtitle': '마법의 도시를 쉽게 여행하고, 편리한 이동 방법을 마스터하세요',
            // 文化页面
            'culture_page_title': '상하이 문화 체험',
            'culture_page_subtitle': '이 도시의 독특한 매력과 문화 유산을 느껴보세요',
            // 页脚
            'footer_contact': '연락처',
            'footer_email': '이메일',
            'footer_rights': '모든 권리 보유',
            'footer_description': '상하이의 매력은 이 국제 대도시인 상하이를 탐험하기 위한 완벽한 가이드입니다.',
            // 首页内容
            'culture_desc': '전통 오페라에서 현대 미술까지, 역사적인 건물에서 패션 트렌드까지, 상하이의 독특한 문화적 매력을 경험하세요.',
            'more': '더 알아보기',
            'overview_title': '상하이 개요',
            'overview_p1': '상하이는 중국 최대 도시로, 활기차고 대조적인 국제 대도시입니다. 이 도시는 전통과 현대, 동양과 서양의 요소를 혼합하여 독특한 도시 경관을 만들어냅니다.',
            'overview_p2': '역사적인 외탄에서 현대적인 루자쭈이 금융 지구까지, 전통적인 위안 정원에서 유행하는 신톈디까지, 상하이는 다양한 경험을 제공합니다. 세계적 수준의 쇼핑, 식사, 엔터테인먼트 시설을 갖추고 있으며, 동시에 풍부한 역사적, 문화적 유산을 보존하고 있습니다.',
            'overview_p3': '비즈니스 여행, 관광 또는 문화 탐험을 위해 방문하든, 상하이는 당신의 요구를 충족시키고 잊지 못할 추억을 남길 수 있습니다.',
            'events_title': '최신 이벤트',
            'event1_date': '6월 10일 - 6월 19일',
            'event1_title': '상하이 국제 영화제',
            'event1_desc': '아시아에서 가장 영향력 있는 국제 영화제 중 하나로, 전 세계의 우수한 영화 작품을 선보입니다.',
            'event2_date': '10월 12일 - 10월 20일',
            'event2_title': '상하이 패션 위크',
            'event2_desc': '아시아를 대표하는 패션 이벤트로, 국내외 디자이너의 최신 작품과 패션 트렌드를 선보입니다.',
            'event3_date': '11월 1일 - 11월 30일',
            'event3_title': '상하이 국제 예술제',
            'event3_desc': '음악, 춤, 연극 등 다양한 예술 형식을 포함한 국내외 우수한 예술 공연을 모읍니다.',
            'event4_date': '12월 3일',
            'event4_title': '상하이 국제 마라톤',
            'event4_desc': 'IAAF 골드 라벨 도로 경주로, 코스는 상하이의 많은 상징적인 랜드마크를 지나며 전 세계의 달리기 선수들을 끌어들입니다.',
            'about_us': '회사 소개',
            'about_desc': '상하이 매직 웹사이트는 관광객과 거주자를 위해 상하이에 대한 포괄적인 정보를 제공하여 이 매력적인 도시를 더 잘 탐험하고 경험할 수 있도록 돕는 데 전념하고 있습니다.',
            'quick_links': '빠른 링크',
            'contact_us': '연락처',
            'follow_us': '팔로우하기',
            'subscribe': '뉴스레터 구독',
            'email_placeholder': '이메일 주소',
            'subscribe_button': '구독',
            'copyright': '© 2023 상하이 매직. 모든 권리 보유.',
            'footer_address': '상하이시 황푸구 인민대로 100번지'
        }
    };
    
    // 获取当前语言的翻译
    const currentTranslations = translations[language] || translations['zh'];
    
    // 更新页面上的文本
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (currentTranslations[key]) {
            if (element.tagName === 'INPUT' && element.getAttribute('type') === 'text') {
                element.placeholder = currentTranslations[key];
            } else {
                element.textContent = currentTranslations[key];
            }
        }
    });
    
    // 更新HTML语言属性
    document.documentElement.lang = language;
    
    // 更新时间显示的语言
    updateCurrentTime(language);
    
    // 更新页面标题
    if (language === 'en') {
        document.title = 'Shanghai - City of Charm';
    } else {
        document.title = '上海 - 魅力之都';
    }
    
    // 更新时间显示格式
    updateCurrentTime();
}

/**
 * 初始化滚动效果
 * 实现导航栏滚动时的样式变化和滚动动画
 */
function initScrollEffects() {
    const nav = document.querySelector('nav');
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}