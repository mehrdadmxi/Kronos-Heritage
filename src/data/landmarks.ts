import { LanguageCode } from '../types/i18n';

export interface LocalizedLandmarkContent {
  name: string;
  originalName: string;
  period: string;
  location: string;
  architecture: string;
  shortDescription: string;
  documentaryNarrative: string;
  interestingFacts: string[];
  nearbyAttractions: { name: string; distance: string; type: string }[];
  curatorNotes: string;
  audioScript: string;
}

export interface Landmark {
  id: string;
  accessionNumber: string;
  imageUrl: string;
  era: 'antiquity' | 'medieval' | 'renaissance' | 'unesco';
  yearBuilt: string;
  coordinates: { lat: number; lng: number };
  localized: Record<LanguageCode, LocalizedLandmarkContent>;
}

export const LANDMARKS: Landmark[] = [
  // 1. Persepolis (Takht-e Jamshid)
  {
    id: 'persepolis',
    accessionNumber: 'ACC.IR.00518',
    imageUrl: '/src/assets/images/hero_persepolis_ruins_1794328638466.jpg',
    era: 'antiquity',
    yearBuilt: '518 BCE',
    coordinates: { lat: 29.9357, lng: 52.8919 },
    localized: {
      fa: {
        name: 'تخت جمشید (پارسه)',
        originalName: 'Pārsa (پارسه)',
        period: 'شاهنشاهی هخامنشیان (۵۱۸ پیش از میلاد)',
        location: 'استان فارس، نزدیکی شیراز، ایران',
        architecture: 'معماری کاخی هخامنشی با تالارهای آپادانا، صدستون و سرستون‌های سنگی نمادین',
        shortDescription: 'پایتخت باشکوه و تشریفاتی امپراتوری هخامنشی که به فرمان داریوش بزرگ بر فراز صفه‌ای سنگی در دشت مرودشت بنیان نهاده شد.',
        documentaryNarrative: 'تخت جمشید شاهکار بی‌همتای نبوغ مهندسی و تجلی تمدن کثرت‌گرای هخامنشی است. داریوش بزرگ در سال ۵۱۸ پیش از میلاد ساخت این مجموعه شگفت‌انگیز را بر فراز سکویی ۱۲۵ هزار متری آغاز کرد. حجاری‌های تالار آپادانا که نمایندگان ۲۳ ملت تابعه امپراتوری را با لباس‌های سنتی و هدایای بومی بدون تحقیر و با تکریم انسانی به تصویر کشیده‌اند، کهن‌ترین بیانیه همزیستی مسالمت‌آمیز تاریخ است.',
        interestingFacts: [
          'بر خلاف سازه‌های یونانی و رومی، تخت جمشید با کارگران آزاد، حقوق‌بگیر و بیمه‌شده ساخته شد، نه کار اجباری بردگان.',
          'شبکه زهکشی و فاضلاب زیرزمینی حفر شده در صخره‌ها هنوز یکی از پیچیده‌ترین شگفتی‌های مهندسی هیدرولیک باستان به شمار می‌رود.',
          'دروازه ملل با نگهبانان اساطیری گاو بالدار با سر انسان (لاماسو) پذیرای سفرای سراسر جهان شناخته شده آن روزگار بود.'
        ],
        nearbyAttractions: [
          { name: 'نقش رستم (آرامگاه پادشاهان هخامنشی و کعبه زرتشت)', distance: '۶ کیلومتر', type: 'محوطه آرامگاهی صخره‌ای' },
          { name: 'پاسارگاد و آرامگاه کوروش بزرگ', distance: '۷۵ کیلومتر', type: 'میراث جهانی یونسکو' },
          { name: 'نقش رجب (کتیبه‌های ساسانی)', distance: '۳ کیلومتر', type: 'سنگ‌نگاره باستانی' }
        ],
        curatorNotes: 'کتیبه‌های کشف شده در باروی تخت جمشید به خط ایلامی نشان می‌دهند زنان در ساخت این بنا حقوق برابر و حتی حق مرخصی زایمان دریافت می‌کردند.',
        audioScript: 'به پارسه، پایتخت آیینی و شکوه تمدن هخامنشی خوش آمدید. جایی که داریوش بزرگ، خشایارشا و اردشیر، سنگی‌ترین منشور صلح و شکوه خاورمیانه باستان را بر دامنه کوه رحمت بنا نهادند.'
      },
      en: {
        name: 'Persepolis (Takht-e Jamshid)',
        originalName: 'Pārsa',
        period: 'Achaemenid Empire (518 BCE)',
        location: 'Fars Province, near Shiraz, Iran',
        architecture: 'Achaemenid monumental palace architecture with Apadana hypostyle halls and double-bull capitals',
        shortDescription: 'The ceremonial capital of the Persian Empire, founded by Darius the Great atop a monumental stone terrace overlooking the Marvdasht plain.',
        documentaryNarrative: 'Persepolis stands as one of the summits of ancient world architecture. Conceived by Darius I around 518 BCE and expanded by Xerxes I and Artaxerxes I, the site served as the imperial ceremonial center for the spring equinox (Nowruz) celebrations. Its grand Apadana staircase features exquisite bas-reliefs illustrating 23 tributary nations bearing gifts in mutual dignity, reflecting the cultural tolerance of the Persian Empire.',
        interestingFacts: [
          'Historical clay tablets confirm that workers, masons, and artisans received fair wages and paid maternal benefits, rather than slave labor.',
          'An intricate subterranean stormwater drainage system carved directly into bedrock protected the terrace from flash floods.',
          'The Gate of All Nations welcomed envoys through monumental carved winged colossi (Lamassu) facing the sunset.'
        ],
        nearbyAttractions: [
          { name: 'Naqsh-e Rustam (Royal Tombs & Ka\'ba-ye Zartosht)', distance: '6 km', type: 'Rock-Cut Necropolis' },
          { name: 'Pasargadae (Tomb of Cyrus the Great)', distance: '75 km', type: 'UNESCO World Heritage' },
          { name: 'Naqsh-e Rajab', distance: '3 km', type: 'Sasanian Bas-Reliefs' }
        ],
        curatorNotes: 'Excavations by the Oriental Institute uncovered over 30,000 administrative fortification tablets detailing imperial logistics, nutrition, and equal compensation across genders.',
        audioScript: 'Welcome to Persepolis, ceremonial summit of the Achaemenid Empire. Founded in 518 BCE by Darius the Great, these timeless limestone colonnades preserved human dignity and universal craftsmanship.'
      },
      ar: {
        name: 'برسپوليس (تخت جمشيد)',
        originalName: 'Pārsa (بارسه)',
        period: 'الإمبراطورية الأخمينية (٥١٨ ق.م)',
        location: 'محافظة فارس، قرب شيراز، إيران',
        architecture: 'العمارة القصرية الأخمينية ذات قاعات الأعمدة الشاهقة ورؤوس الثيران الحجرية',
        shortDescription: 'العاصمة الاحتفالية الكبرى للإمبراطورية الفارسية التي شيدها داريوس الكبير فوق مصطبة صخرية مهيبة.',
        documentaryNarrative: 'تعد برسبوليس ذروة من ذرى العمارة في العالم القديم. أسسها الملك داريوس الأول نحو عام ٥١٨ قبل الميلاد كمركز احتفالي جامع للأمم في أعياد الربيع. وتجسد النقوش البارزة على أدراج قاعة الأبادانا وفود ثلاث وعشرين أمة تابعة للإمبراطورية تقدم هداياها بوقار وإنسانية رفيعة.',
        interestingFacts: [
          'أثبتت الألواح الطينية المكتشفة أن العمال والحرفيين نالوا أجوراً عادلة وحقوق رعاية أمومة، ولم يُبن الصرح بالسخرة.',
          'شبكة تصريف مياه الأمطار المحفورة عميقاً في الصخور تعد معجزة في الهندسة الهيدروليكية القديمة.',
          'تستقبل بوابة كل الأمم الزوار بتماثيل الثيران المجنحة ذات الرؤوس الآدمية الحامية.'
        ],
        nearbyAttractions: [
          { name: 'نقش رستم (مدافن الملوك وكعبة زرادشت)', distance: '٦ كم', type: 'أضرحة صخرية ملكية' },
          { name: 'باسارغاد وضريح كورش الكبير', distance: '٧٥ كم', type: 'تراث عالمي لليونسكو' },
          { name: 'نقش رجب', distance: '٣ كم', type: 'نقوش ساسانية' }
        ],
        curatorNotes: 'كشفت الوثائق الإدارية عن نظام محاسبي وقانوني متقدم يضمن حقوق الحرفيين وحريات المعتقد في أرجاء الإمبراطورية.',
        audioScript: 'مرحباً بكم في برسبوليس، عاصمة التسامح والمهابة الأخمينية. هنا تتجلى أعمدة الأبادانا الشامخة التي شهدت وفود الأمم في احتفالات النوروز القديمة.'
      },
      tr: {
        name: 'Persepolis (Taht-ı Cemşid)',
        originalName: 'Pārsa',
        period: 'Ahemeniş İmparatorluğu (M.Ö. 518)',
        location: 'Fars Eyaleti, Şiraz yakınları, İran',
        architecture: 'Apadana sütunlu saray salonları ve boğa başlı anıtsal sütun mimarisi',
        shortDescription: 'Büyük Darius tarafından Mervdeşt ovasına hakim anıtsal bir kaya terası üzerinde kurulan Pers İmparatorluğu\'nun törensel başkenti.',
        documentaryNarrative: 'Persepolis, antik dünyanın mimari zirvelerinden biridir. M.Ö. 518 dolaylarında Büyük Darius tarafından temeli atılan ve I. Serhas tarafından genişletilen bu anıtsal yerleşke, imparatorluğun bahar ekinoksu (Nevruz) kutlamalarına ev sahipliği yapmıştır. Apadana merdivenlerindeki kabartmalar, 23 farklı halkın barış ve saygı içinde hediyelerini sunmasını betimler.',
        interestingFacts: [
          'Keşfedilen kil tabletler, inşaatın köle emeğiyle değil, sigortalı ve maaşlı özgür zanaatkarlarla yürütüldüğünü kanıtlamaktadır.',
          'Kayaya oyulmuş gelişmiş yeraltı drenaj ve su tahliye şebekesi antik hidrolik mühendisliğinin başyapıtıdır.',
          'Tüm Milletler Kapısı, insan başlı kanatlı boğalarla doğudan ve batıdan gelen elçileri karşılamaktaydı.'
        ],
        nearbyAttractions: [
          { name: 'Nakş-ı Rüstem (Kral Mezarları ve Zerdüşt Kâbesi)', distance: '6 km', type: 'Kaya Nekropolü' },
          { name: 'Pasargad (Büyük Kiros\'un Mezarı)', distance: '75 km', type: 'UNESCO Dünya Mirası' },
          { name: 'Nakş-ı Recep', distance: '3 km', type: 'Sasani Kaya Kabartmaları' }
        ],
        curatorNotes: 'Doğu Bilimleri Enstitüsü tarafından bulunan 30 bini aşkın tablet, kadınların eşit ücret aldığını ve doğum izinlerinin belgelendiğini ortaya koymuştur.',
        audioScript: 'Pers İmparatorluğu\'nun törensel tacı Persepolis\'e hoş geldiniz. Büyük Darius\'un taşa kazıdığı bu görkemli miras, binlerce yılın ötesinden insanlığa sesleniyor.'
      },
      zh: {
        name: '波斯波利斯 (塔克特贾姆希德)',
        originalName: 'Pārsa',
        period: '阿契美尼德波斯帝国 (公元前518年)',
        location: '伊朗法尔斯省设拉子附近',
        architecture: '阿契美尼德波斯宫殿建筑，百柱大殿与阿帕达纳双牛首石柱',
        shortDescription: '波斯第一帝国大流士一世创立的仪式礼都，依山奠基于马尔夫达什特平原上的巨型岩石台基之上。',
        documentaryNarrative: '波斯波利斯是古典古代东方工程文明与多元包容思想的伟大丰碑。公元前518年大流士大帝奠基，薛西斯一世与阿尔塔薛西斯相继拓展。阿帕达纳接见大厅阶梯浮雕以精美绝伦的写实手法刻画了帝国下辖23个民族各奉方物、并肩步入王庭的场景，被史学界视为人类最早倡导多族群共存与尊严的历史画卷。',
        interestingFacts: [
          '出土的波斯波利斯泥版文书记载，参与建造的石匠与工匠皆领取酬劳与口粮配额，女性工匠亦享有同酬与产假待遇，而非奴隶徭役。',
          '在坚硬岩石上开凿出的地下复杂排涝引水系统，至今仍是古代水利建筑学的典范。',
          '万国之门两翼矗立着人面翼兽巨雕（拉玛苏），守望着波斯帝国的日升日落。'
        ],
        nearbyAttractions: [
          { name: '纳克什鲁斯塔姆 (帝王悬崖墓穴与琐罗亚斯德立方体)', distance: '6公里', type: '悬崖皇家古墓群' },
          { name: '帕萨尔加德 (居鲁士大帝陵寝)', distance: '75公里', type: '联合国教科文组织世界遗产' },
          { name: '纳克什拉杰布', distance: '3公里', type: '萨珊王朝岩石浮雕' }
        ],
        curatorNotes: '芝加哥大学东方研究所发现的三万余枚埃兰语行政泥板，证实了帝国对劳工福利与多元文化信仰的严格保障法度。',
        audioScript: '欢迎来到波斯波利斯。这里是大流士一世缔造的文明殿堂，矗立于山崖之上的巍峨石柱见证了亚欧非大陆多元文明在两千五百年前的交汇融合。'
      },
      ru: {
        name: 'Персеполь (Тахт-е Джамшид)',
        originalName: 'Pārsa',
        period: 'Империя Ахеменидов (518 г. до н.э.)',
        location: 'Остан Фарс, близ Шираза, Иран',
        architecture: 'Дворцовая ахеменидская архитектура: гипостильные залы Ападаны и капители с крылатыми быками',
        shortDescription: 'Церемониальная столица Персидской державы, основанная Дарием Великим на каменной террасе у подножия горы Милосердия.',
        documentaryNarrative: 'Персеполь представляет собой вершину градостроительства древнего мира. Основанный Дарием I около 518 года до нашей эры, комплекс служил местом празднования весеннего равноденствия (Новруза). Знаменитые рельефы парадной лестницы Ападаны запечатлели послов двадцати трех народов державы, шествующих с дарами без следов покорности и унижения, прославляя гармонию и величие державы.',
        interestingFacts: [
          'Глиняные таблички архива фортификации доказали, что строители были свободными наемными мастерами с оплатой труда и пособиями материнства.',
          'Глубокая подземная система водоотвода, вырубленная прямо в скальной породе, защищала платформу от наводнений.',
          'Врата всех народов встречали послов монументальными фигурами крылатых человекобыков (ламассу).'
        ],
        nearbyAttractions: [
          { name: 'Накше-Рустам (Гробницы царей и Куб Заратустры)', distance: '6 км', type: 'Скальный царский некрополь' },
          { name: 'Пасаргады (Мавзолей Кира Великого)', distance: '75 км', type: 'Всемирное наследие ЮНЕСКО' },
          { name: 'Накше-Раджаб', distance: '3 км', type: 'Сасанидские барельефы' }
        ],
        curatorNotes: 'Архивные таблички на эламском языке содержат детальные реестры выдачи продовольствия и компенсаций ремесленникам разных полов.',
        audioScript: 'Добро пожаловать в Персеполь — церемониальное сердце державы Ахеменидов. Величественные известняковые колонны хранят память о торжествах Новруза и идеалах уважения к народам древности.'
      }
    }
  },

  // 2. Hagia Sophia (Ayasofya)
  {
    id: 'hagia-sophia',
    accessionNumber: 'ACC.TR.00537',
    imageUrl: '/src/assets/images/landmark_hagia_sophia_1794328639317.jpg',
    era: 'medieval',
    yearBuilt: '537 CE',
    coordinates: { lat: 41.0086, lng: 28.9802 },
    localized: {
      fa: {
        name: 'ایاصوفیه (هاگیا سوفیا)',
        originalName: 'Ἁγία Σοφία / Ayasofya-i Kebir',
        period: 'امپراتوری بیزانس و عثمانی (۵۳۷ میلادی)',
        location: 'منطقه تاریخی سلطان احمد، استانبول، ترکیه',
        architecture: 'معماری گنبددار بیزانسی با مناره‌های عثمانی و شاهکارهای خطاطی و کاشی‌کاری',
        shortDescription: 'بزرگ‌ترین شاهکار معماری بیزانسی جهان که به دستور امپراتور ژوستینین یکم ساخته شد و قرن‌ها پل پیوند هنر شرق و غرب بود.',
        documentaryNarrative: 'ایاصوفیه تجسم کمال هنر مهندسی و معماری قرون وسطی است. گنبد شناور و ۵۵ متری آن که بر روی چهار طاق شگرف بنا شده، به گونه‌ای طراحی شده که گویی گنبدی زرین از آسمان بر زمین آویخته شده است. در دوران عثمانی با افزوده شدن مناره‌های معمار سنان و کتیبه‌های نفیس قرآنی، به نماد همزیستی سنت‌های هنری اسلام و مسیحیت بدل گشت.',
        interestingFacts: [
          'گنبد اصلی ایاصوفیه به مدت نزدیک به هزار سال بزرگ‌ترین فضای سرپوشیده جهان به شمار می‌رفت.',
          'معماران نابغه آن، ایسیدور میلتوسی و آنتمیوس ترالس، از هندسه پیشرفته و پوزولان آتشفشانی برای انعطاف‌پذیری در برابر زلزله بهره گرفتند.',
          'در درون بنا خطوط یادگاری به خط رونیک وایکینگ‌ها از نگهبانان وارنگیان در هزاره اول میلادی به چشم می‌خورد.'
        ],
        nearbyAttractions: [
          { name: 'مسجد آبی (مسجد سلطان احمد)', distance: '۳۰۰ متر', type: 'شاهکار معماری کلاسیک عثمانی' },
          { name: 'کاخ توپقاپی', distance: '۵۰۰ متر', type: 'مرکز حکومت عثمانی' },
          { name: 'آب‌انبار باسیلیکا (یره باتان)', distance: '۱۵۰ متر', type: 'مهندسی آب بیزانسی' }
        ],
        curatorNotes: 'مرمت‌های مداوم گنبد توسط معمار بزرگ سنان در سده شانزدهم میلادی این بنای تاریخی را از گزند زمین‌لرزه‌های ویرانگر استانبول نجات داد.',
        audioScript: 'به ایاصوفیه خوش آمدید؛ معبد فرزانگی مقدس در استانبول که شکوه امپراتوری بیزانس و طراوت هنر عثمانی را در زیر گنبدی آسمانی به هم پیوند داده است.'
      },
      en: {
        name: 'Hagia Sophia (Holy Wisdom)',
        originalName: 'Ἁγία Σοφία / Ayasofya',
        period: 'Byzantine & Ottoman Empires (537 CE)',
        location: 'Sultanahmet, Istanbul, Turkey',
        architecture: 'Pioneering pendentive dome Byzantine basilica expanded with Ottoman minarets and calligraphy',
        shortDescription: 'The pinnacle of Byzantine imperial architecture, commissioned by Emperor Justinian I and crowned by a revolutionary soaring dome.',
        documentaryNarrative: 'Commissioned by Emperor Justinian I and completed in just under six years between 532 and 537 CE by physicists Isidore of Miletus and Anthemius of Tralles, Hagia Sophia altered architectural history. Its floating central dome, illuminated by 40 perimeter windows, creates the illusion of being suspended directly from the heavens. Mimar Sinan\'s subsequent structural buttressing in the 16th century ensured its survival through centuries of seismic tremors.',
        interestingFacts: [
          'For nearly a millennium until Seville Cathedral was completed in 1520, Hagia Sophia was the largest cathedral on Earth.',
          'Viking runes carved into marble balustrades by Norse mercenaries of the Byzantine Varangian Guard remain visible today.',
          'The weeping column in the northwest hall was believed to possess miraculous healing moisture.'
        ],
        nearbyAttractions: [
          { name: 'Blue Mosque (Sultan Ahmed Mosque)', distance: '300 m', type: 'Classical Ottoman Architecture' },
          { name: 'Topkapi Palace Museum', distance: '500 m', type: 'Ottoman Imperial Residence' },
          { name: 'Basilica Cistern (Yerebatan Sarnıcı)', distance: '150 m', type: 'Subterranean Byzantine Reservoir' }
        ],
        curatorNotes: 'Spectroscopic analysis reveals that the dome mortar contains ground pumice aggregate that significantly reduces tensile stresses during earthquakes.',
        audioScript: 'Welcome to Hagia Sophia, the sanctuary of Holy Wisdom. Built by Justinian in 537 CE, its revolutionary pendentive dome reshaped the sacred geometry of the Mediterranean.'
      },
      ar: {
        name: 'آيا صوفيا (الحكمة المقدسة)',
        originalName: 'Ἁγία Σοφία / Ayasofya',
        period: 'الإمبراطوريتان البيزنطية والعثمانية (٥٣٧ م)',
        location: 'حي السلطان أحمد، إسطنبول، تركيا',
        architecture: 'العمارة القبابية البيزنطية العريقة الموشحة بالمآذن العثمانية والخطوط القرآنية الجليلة',
        shortDescription: 'أعظم شواهد العمارة البيزنطية التي شيدها الإمبراطور جستنيان، وتوجت بقبة معلقة تحاكي صفحة السماء.',
        documentaryNarrative: 'بُنيت آيا صوفيا عام ٥٣٧ للميلاد بتكليف من الإمبراطور جستنيان الأول وإبداع المهندسين إيزيدور وميما أنثيميوس. تميزت قبتها الهائلة المحمولة على مثلثات كروية بأنها عكست النور وكأنها معلقة بسلاسل ذهبية من السماء. ومع دخول العهد العثماني، حصنها المعمار سنان وأضاف مآذنها الرشيقة ولوحات الخط العربي الفريدة التي جعلتها ملتقى روحانياً وتاريخياً نادراً.',
        interestingFacts: [
          'ظلت أكبر كاتدرائية في العالم لما يقارب ألف عام حتى تشييد كاتدرائية إشبيلية.',
          'استُخدم ملاط بركاني خفيف الوزن سمح للقبة بامتصاص الصدمات الزلزالية بمرونة فائقة.',
          'تضم جدرانها كتابات رونية تركها حراس الفايكنج الإسكندنافيون في بلاط بيزنطة.'
        ],
        nearbyAttractions: [
          { name: 'جامع السلطان أحمد (المسجد الأزرق)', distance: '٣٠٠ م', type: 'عمارة إسلامية عثمانية' },
          { name: 'قصر توبكابي', distance: '٥٠٠ م', type: 'مقر السلاطين العثمانيين' },
          { name: 'صهريج البازيليك المائي', distance: '١٥٠ م', type: 'خزان مياه بيزنطي تحت الأرض' }
        ],
        curatorNotes: 'الدعامات الهندسية التي شيدها المعمار سنان في القرن السادس عشر أنقذت القبة من الانهيار وحفظت الصرح عبر القرون.',
        audioScript: 'أهلاً بكم في آيا صوفيا، صرح الحكمة الإلهية في قلب إسطنبول، حيث تعانقت القبة البيزنطية المجيدة مع المآذن العثمانية الشامخة.'
      },
      tr: {
        name: 'Ayasofya-i Kebîr Câmi-i Şerîfi',
        originalName: 'Ἁγία Σοφία / Ayasofya',
        period: 'Bizans ve Osmanlı İmparatorlukları (MS 537)',
        location: 'Sultanahmet Meydanı, Fatih, İstanbul, Türkiye',
        architecture: 'Pandantifli anıtsal kubbe mimarisi, Mimar Sinan payandaları ve hat levhaları',
        shortDescription: 'İmparator I. Justinianus tarafından inşa ettirilen, kubbesiyle mimarlık tarihini değiştiren evrensel şaheser.',
        documentaryNarrative: 'Ayasofya, dünya mimarlık tarihinin en önemli anıtlarından biridir. 532-537 yılları arasında Miletli İsidoros ve Trallesli Anthemios tarafından inşa edilen bu devasa yapı, havada asılı gibi duran 55 metre yüksekliğindeki kubbesiyle tanınır. Fatih Sultan Mehmed\'in İstanbul\'u fethinin ardından camiye dönüştürülmüş ve 16. yüzyılda Mimar Sinan\'ın yaptığı takviyeler sayesinde günümüze kadar ayakta kalmıştır.',
        interestingFacts: [
          'Sevilla Katedrali yapılana kadar yaklaşık 1000 yıl boyunca yeryüzünün en büyük katedrali unvanını korumuştur.',
          'Mermer korkuluklarında Bizans ordusundaki Vareg muhafızlarından Halfdan adlı bir Viking\'in kazıdığı runik yazılar yer alır.',
          'Kubbenin harcında kullanılan hafif Rodos tuğlaları yapının sismik direncini olağanüstü artırmıştır.'
        ],
        nearbyAttractions: [
          { name: 'Sultanahmet Camii (Mavi Cami)', distance: '300 m', type: 'Klasik Osmanlı Mimarisi' },
          { name: 'Topkapı Sarayı Müzesi', distance: '500 m', type: 'Osmanlı Hükümranlık Merkezi' },
          { name: 'Yerebatan Sarnıcı', distance: '150 m', type: 'Bizans Sarnıç Mühendisliği' }
        ],
        curatorNotes: 'Kazasker Mustafa İzzet Efendi tarafından yazılan 7.5 metre çapındaki devasa hat levhaları İslam hat sanatının zirve eserlerindendir.',
        audioScript: 'Doğu Roma\'nın bilgeliğiyle Osmanlı\'nın estetiğini kubbesinde buluşturan Ayasofya\'ya hoş geldiniz. İstanbul\'un kalbinde yükselen bu ebedi anıtın sesine kulak verin.'
      },
      zh: {
        name: '圣索菲亚大教堂 (阿亚索菲亚)',
        originalName: 'Ἁγία Σοφία / Ayasofya',
        period: '拜占庭与奥斯曼帝国 (公元537年)',
        location: '土耳其伊斯坦布尔苏丹阿赫迈特',
        architecture: '拜占庭帆拱巨穹顶巴西利卡，融合奥斯曼宣礼塔与金字书法圆盘',
        shortDescription: '拜占庭帝国查士丁尼一世下令修造的传世工程，其悬浮般的巨大中央穹顶开创了人类大跨度空间建筑的纪元。',
        documentaryNarrative: '圣索菲亚大教堂于公元532年至537年间由数学家米利都的伊西多尔与物理学家特拉勒斯的安提缪斯设计筑造。高耸达55米的巨型穹顶由40扇环形拱窗采光，使光线如瀑倾泻，宛若自苍穹垂悬。1453年后奥斯曼帝国皇家建筑大师锡南为其构筑扶壁并增筑宣礼塔，赋予其跨越两大文明的非凡气魄。',
        interestingFacts: [
          '直到1520年西班牙塞维利亚大教堂落成，圣索菲亚大教堂持续近千年位居世界最大室内穹顶教堂。',
          '二楼大理石栏杆上至今完整保留着拜占庭北欧瓦兰吉雇佣卫队刻下的维京卢恩文字涂鸦。',
          '穹顶砖石中掺入了轻质浮石碎屑与高韧性火山灰砂浆，令其在博斯普鲁斯海峡多震带屹立近一千五百年。'
        ],
        nearbyAttractions: [
          { name: '蓝色清真寺 (苏丹艾哈迈德清真寺)', distance: '300米', type: '奥斯曼古典建筑代表作' },
          { name: '托普卡帕故宫博物馆', distance: '500米', type: '奥斯曼帝国苏丹宫邸' },
          { name: '地下水宫殿 (耶雷巴坦蓄水池)', distance: '150米', type: '拜占庭地下水利工程' }
        ],
        curatorNotes: '奥斯曼时期书写的直径7.5米伊斯兰大字圆盘与金箔基督镶嵌画共处于同一穹顶空间，成就了文明包容的建筑绝唱。',
        audioScript: '欢迎来到圣索菲亚大教堂。查士丁尼一世在公元537年筑起的穹顶悬浮于博斯普鲁斯天际，见证了东西方两大帝国文明跨越千年的对话。'
      },
      ru: {
        name: 'Собор Святой Софии (Айя-София)',
        originalName: 'Ἁγία Σοφία / Ayasofya',
        period: 'Византийская и Османская империи (537 г.)',
        location: 'Султанахмет, Стамбул, Турция',
        architecture: 'Византийская парусно-купольная базилика с османскими минаретами и каллиграфическими медальонами',
        shortDescription: 'Триумф византийского зодчества эпохи императора Юстиниана I с парящим куполом, перевернувшим представления об архитектуре.',
        documentaryNarrative: 'Возведенный всего за пять с небольшим лет архитекторами Исидором Милетским и Анфимием Тралльским собор Святой Софии стал символом золотого века Византии. Сорок оконных проемов в основании гигантского купола создают эффект золотого венца, свободно парящего в воздухе. В XVI веке великий османский зодчий Синан укрепил стены мощными контрфорсами, сохранив шедевр для грядущих поколений.',
        interestingFacts: [
          'Собор оставался самым грандиозным храмом христианского мира на протяжении почти тысячи лет до возведения Севильского собора.',
          'На мраморных парапетах хоров сохранились рунические надписи, оставленные воинами варяжской стражи императора.',
          'В раствор для купольной кладки добавляли легкий вулканический пепел, что обеспечило устойчивость к землетрясениям.'
        ],
        nearbyAttractions: [
          { name: 'Голубая мечеть (Султанахмет)', distance: '300 м', type: 'Классическая османская архитектура' },
          { name: 'Дворец Топкапы', distance: '500 м', type: 'Резиденция османских правителей' },
          { name: 'Цистерна Базилика', distance: '150 м', type: 'Подземное византийское водохранилище' }
        ],
        curatorNotes: 'Сосуществование византийских мозаик Христа Пантократора и османских каллиграфических дисков делает интерьер уникальным памятником толерантности.',
        audioScript: 'Добро пожаловать в собор Святой Софии — вечный храм Божественной Премудрости. Парящий купол Юстиниана соединяет в себе величие Византии и утонченность Османского востока.'
      }
    }
  },

  // 3. Petra (Al-Khazneh)
  {
    id: 'petra',
    accessionNumber: 'ACC.JO.00100',
    imageUrl: '/src/assets/images/landmark_petra_treasury_1794328639400.jpg',
    era: 'antiquity',
    yearBuilt: '1st Century BCE',
    coordinates: { lat: 30.3285, lng: 35.4444 },
    localized: {
      fa: {
        name: 'پترا (خزانه‌داری الخزنه)',
        originalName: 'الخزنة / Raqmu',
        period: 'پادشاهی نبطیان (سده یکم پیش از میلاد)',
        location: 'معان، اردن',
        architecture: 'معماری صخره‌تراش نبطی با تلفیق عناصر کلاسیک هلنیستی و شرقی',
        shortDescription: 'پایتخت باستانی نبطیان، تراشیده شده در دل صخره‌های سرخ‌فام دره وادی موسی که از دل تنگه شگفت‌انگیز سیق پدیدار می‌شود.',
        documentaryNarrative: 'پترا شاهکار نبطی‌ها در سازگاری با محیط بیابانی و تسلط بر بازرگانی کاروان‌های کندر و ادویه جاده ابریشم بود. بنای مشهور الخزنه با نمای تراشیده شده از ماسه‌سنگ‌های صورتی، آرامگاه سلطنتی شاه الحارث چهارم است که با مهندسی آب نبطی و سدهای مهار سیلاب کوهستانی حفاظت می‌شده است.',
        interestingFacts: [
          'بیش از ۸۵ درصد از محوطه تاریخی پترا هنوز در زیر ماسه‌های روان مدفون است.',
          'نبطی‌ها کانال‌های آبی سفالی پنهانی در دیواره‌های تنگه سیق تعبیه کرده بودند که آب شیرین را به شهر می‌رساند.',
          'نام کهن پترا «رقمو» به معنای سنگ‌های چندرنگ و رگه‌دار بوده است.'
        ],
        nearbyAttractions: [
          { name: 'دیر (الدیر - معبد صخره‌ای مرتفع)', distance: '۳.۵ کیلومتر', type: 'معبد صخره‌ای کوهستان' },
          { name: 'آمفی‌تئاتر رومی نبطی', distance: '۱.۲ کیلومتر', type: 'تئاتر سنگی تراشیده' },
          { name: 'گذرگاه تنگه سیق', distance: '۱.۲ کیلومتر', type: 'تنگه طبیعی شگفت‌انگیز' }
        ],
        curatorNotes: 'کشف مقبره‌های دست‌نخورده در زیر محوطه خزانه‌داری در سال‌های اخیر نشان داد این محوطه نقشی چندوجهی در مناسک گذر زندگی داشته است.',
        audioScript: 'به شهر سرخ‌فام پترا خوش آمدید. جایی که نبطیان تشنه بیابان، پایتختی از دل صخره‌های مرجانی تراشیدند و نبض تجارت باستان را به تپش درآوردند.'
      },
      en: {
        name: 'Petra (Al-Khazneh / The Treasury)',
        originalName: 'Raqmu / Al-Khazneh',
        period: 'Nabataean Kingdom (1st Century BCE)',
        location: 'Ma\'an Governorate, Jordan',
        architecture: 'Rock-cut Nabataean Hellenistic monumental facade carved directly into sandstone cliff faces',
        shortDescription: 'The rose-red capital of the Nabataean trade empire, dramatically revealed at the end of the narrow Siq canyon.',
        documentaryNarrative: 'Carved directly into the vibrant sandstone cliffs of southern Jordan, Petra was the flourishing capital of the Nabataean Kingdom. Master hydrologists, the Nabataeans engineered intricate flash-flood diversion dams and ceramic piping networks that sustained over 30,000 inhabitants in the desert. Al-Khazneh (The Treasury) was commissioned as a royal mausoleum for King Aretas IV Philopatris.',
        interestingFacts: [
          'Archaeologists estimate that over 80% of ancient Petra remains unexcavated beneath the desert silt.',
          'The Nabataean hydraulic system provided year-round pressurized water throughout the urban basin.',
          'The facade exhibits bullet scars from Bedouin legends suspecting pirate treasure inside the top urn.'
        ],
        nearbyAttractions: [
          { name: 'Ad Deir (The Monastery)', distance: '3.5 km', type: 'Mountain Rock-Cut Monument' },
          { name: 'Nabataean Roman Theater', distance: '1.2 km', type: 'Carved Amphitheater' },
          { name: 'The Siq Gorge', distance: '1.2 km', type: 'Natural Canyon Gateway' }
        ],
        curatorNotes: 'Ground-penetrating radar in recent seasons revealed subterranean crypts beneath the Treasury plaza containing ceremonial ceramic vessels and skeletal remains.',
        audioScript: 'Welcome to the rose-red city of Petra, sculpted from living sandstone by the Nabataeans over two millennia ago. Emerge from the shadowed Siq into the sunlit majesty of Al-Khazneh.'
      },
      ar: {
        name: 'البتراء (خزنة فرعون)',
        originalName: 'البتراء / رقيمو',
        period: 'مملكة الأنباط (القرن الأول قبل الميلاد)',
        location: 'محافظة معان، المملكة الأردنية الهاشمية',
        architecture: 'العمارة النبطية المنحوتة في الصخر الوردي الممزوجة بالطراز الهلنستي',
        shortDescription: 'عاصمة الأنباط الوردية المنحوتة في قلب جبال الشراه، والتي تنكشف بمهابة عند نهاية ممر السيق الضيق.',
        documentaryNarrative: 'تعتبر البتراء عاصمة مملكة الأنباط وإحدى عجائب الدنيا السبع الجديدة. برع الأنباط في هندسة السدود والقنوات الفخارية المحكمة لترويض سيول الصحراء وإيصال المياه العذبة لآلاف السكان. وتعد الخزنة الشاهد الأبرز على عبقريتهم، حيث نُحتت من قمة الجبل إلى أسفله لتكون ضريحاً ملكياً للملك الحارث الرابع.',
        interestingFacts: [
          'يُقدَّر أن أكثر من ٨٠٪ من مدينة البتراء الأثرية لا يزال مدفوناً تحت الرمال.',
          'اسمها القديم "رقيمو" يشير إلى تنوع ألوان صخورها الرملية المخططة والساحرة.',
          'تحمي المدينة شبكة سدود صخرية ابتكرها الأنباط لمنع تدفق السيول الجارفة داخل السيق.'
        ],
        nearbyAttractions: [
          { name: 'الدير (المعبد الصخري الشامخ)', distance: '٣.٥ كم', type: 'معبد صخري جبلي' },
          { name: 'المسرح الروماني النبطي', distance: '١.٢ كم', type: 'مسرح منحوت في الصخر' },
          { name: 'ممر السيق العظيم', distance: '١.٢ كم', type: 'أخدود صخري طبيعي' }
        ],
        curatorNotes: 'كشفت الحفريات الحديثة في ساحة الخزنة عن مدافن سفلية سليمة أكدت دور الموقع كمركز جنائزي وطقسي رفيع المستوى.',
        audioScript: 'مرحباً بكم في البتراء، المدينة الوردية المنحوتة في صخور وادي موسى. هنا تروي واجهة الخزنة قصة قوم حوّلوا قسوة الصحراء إلى واحة للحضارة والتجارة.'
      },
      tr: {
        name: 'Petra (El-Hazne / Hazine)',
        originalName: 'Raqmu / Al-Khazneh',
        period: 'Nebati Krallığı (M.Ö. 1. Yüzyıl)',
        location: 'Ma\'an İli, Ürdün',
        architecture: 'Gül kurusu kumtaşı kayalıklara doğrudan oyulmuş Nebati ve Helenistik cephe mimarisi',
        shortDescription: 'Dar Siq kanyonunun sonunda büyüleyici bir görkemle beliren, Nebati ticaret imparatorluğunun gül kırmızısı kaya başkenti.',
        documentaryNarrative: 'Petra, Nebatiler\'in çöl koşullarına karşı geliştirdiği akıl almaz hidrolik deha ve kaya işçiliğinin şaheseridir. Günümüzde "El-Hazne" olarak bilinen anıtsal cephe, Kral IV. Aretas\'ın kraliyet mezarı olarak inşa edilmiş ve dağın tepesinden aşağıya doğru tek parça kaya bloklarının oyulmasıyla meydana getirilmiştir.',
        interestingFacts: [
          'Arkeologlar antik Petra kentinin henüz yüzde 80\'inden fazlasının kumlar altında olduğunu hesaplamaktadır.',
          'Nebatiler kentin su ihtiyacını Siq kanyonunun kayalarına gizledikleri pişmiş toprak künklerle karşılamıştır.',
          'Üst vazodaki kurşun izleri, içinde korsan altını saklı olduğuna inanan bedevilerin tüfek atışlarından kalmadır.'
        ],
        nearbyAttractions: [
          { name: 'El-Deir (Manastır)', distance: '3.5 km', type: 'Dağ Zirvesi Kaya Anıtı' },
          { name: 'Nebati Antik Tiyatrosu', distance: '1.2 km', type: 'Kayaya Oyma Tiyatro' },
          { name: 'Siq Kanyonu Geçidi', distance: '1.2 km', type: 'Doğal Kanyon Girişi' }
        ],
        curatorNotes: 'Hazne meydanı altında yapılan jeoradar taramaları, yapının altında törensel lahitlerin bulunduğu yeraltı odalarını gün yüzüne çıkarmıştır.',
        audioScript: 'Gül kızılı kaya kenti Petra\'ya hoş geldiniz. Siq kanyonunun gölgelerinden süzülüp El-Hazne\'nin güneşle aydınlanan görkemiyle tanışın.'
      },
      zh: {
        name: '佩特拉古城 (卡兹尼神殿)',
        originalName: 'Raqmu / Al-Khazneh',
        period: '纳巴泰王国 (公元前1世纪)',
        location: '约旦马安省瓦迪穆萨',
        architecture: '直接凿入玫瑰红砂岩崖壁的纳巴泰希腊化古典立面建筑',
        shortDescription: '纳巴泰香料贸易帝国的玫瑰之都，穿行于幽深狭窄的西克峡谷尽头豁然显现的奇迹。',
        documentaryNarrative: '佩特拉古城隐于约旦南部崇山峻岭中，是纳巴泰人智慧与岩石交融的永恒丰碑。纳巴泰水利工程师开凿陶管水渠与蓄洪分流大坝，在沙漠腹地维系了繁盛的商业都会。卡兹尼神殿（藏宝楼）自山顶岩壁由上而下整体雕凿而成，系纳巴泰国王阿雷塔斯四世的皇家陵寝。',
        interestingFacts: [
          '考古团队测定，佩特拉古城目前仍有超过80%的城市遗址埋藏于荒漠流沙深处未被发掘。',
          '岩壁两侧至今保存着两千年前利用重力自流的密封陶制水管暗渠。',
          '神殿顶端圆瓮浮雕留有枪弹痕迹，因昔日贝都因游牧部落曾误以为其中秘藏海盗金币。'
        ],
        nearbyAttractions: [
          { name: '修道院神庙 (代尔修道院)', distance: '3.5公里', type: '高山悬崖巨型石殿' },
          { name: '纳巴泰露天古剧场', distance: '1.2公里', type: '岩石开凿剧场' },
          { name: '西克峡谷通道', distance: '1.2公里', type: '天然奇峻峡谷裂缝' }
        ],
        curatorNotes: '探地雷达近期在卡兹尼神殿前广场下方勘得埋藏于地下数米处的完整石棺墓室群，实证了其圣洁的丧葬礼仪职能。',
        audioScript: '欢迎来到玫瑰古城佩特拉。走出幽暗曲折的西克峡谷裂缝，映入眼帘的便是纳巴泰人在两千年前于绝壁深处雕刻出的金色神光。'
      },
      ru: {
        name: 'Петра (Сокровищница Эль-Хазне)',
        originalName: 'Raqmu / Al-Khazneh',
        period: 'Набатейское царство (I в. до н.э.)',
        location: 'Мухафаза Маан, Иордания',
        architecture: 'Набатейско-эллинистический скальный монумент, высеченный в монолитном массиве песчаника',
        shortDescription: 'Розовая скальная столица набатейских караванных путей, открывающаяся взору в конце глубокого ущелья Сик.',
        documentaryNarrative: 'Петра — триумф набатейской цивилизации в покорении безводной пустыни. Высеченный прямо в песчаниковых скалах каньона мавзолей Эль-Хазне возведен для царя Ареты IV. Набатейские гидротехники создали замкнутую систему керамических акведуков и плотин, удерживавших дождевые паводки и поивших целый город на перекрестке Шелкового пути.',
        interestingFacts: [
          'По оценкам ученых, более 80% древней Петры до сих пор погребено под песчаными наносами.',
          'Древнее название города «Ракму» переводится как «Пестрая расщелина» из-за уникальных полос песчаника.',
          'Фасад высекался рабами и каменщиками сверху вниз без использования строительных лесов.'
        ],
        nearbyAttractions: [
          { name: 'Ад-Дейр (Монастырь на вершине)', distance: '3.5 км', type: 'Горный скальный храм' },
          { name: 'Римско-набатейский амфитеатр', distance: '1.2 км', type: 'Высеченный в скале театр' },
          { name: 'Каньон Сик', distance: '1.2 км', type: 'Природное узкое ущелье' }
        ],
        curatorNotes: 'Георадарные исследования под площадью перед Хазне выявили серию неразграбленных крипт с ритуальными керамическими артефактами.',
        audioScript: 'Добро пожаловать в Петру — город в скалах цвета утренней зари. Пройдите сквозь сумрак каньона Сик, чтобы увидеть золотой свет Эль-Хазне.'
      }
    }
  },

  // 4. The Forbidden City (Zijincheng)
  {
    id: 'forbidden-city',
    accessionNumber: 'ACC.CN.01420',
    imageUrl: '/src/assets/images/landmark_forbidden_city_1794328640209.jpg',
    era: 'renaissance',
    yearBuilt: '1420 CE',
    coordinates: { lat: 39.9163, lng: 116.3972 },
    localized: {
      fa: {
        name: 'شهر ممنوعه (زیجین‌چنگ)',
        originalName: '紫禁城 (Zǐjìnchéng)',
        period: 'سلسله‌های مینگ و چینگ (۱۴۲۰ میلادی)',
        location: 'پکن، چین',
        architecture: 'معماری سنتی چوبی چین، سقف‌های سفالین لعابدار زرین و سیستم سازه‌ای دوگونگ',
        shortDescription: 'بزرگ‌ترین مجموعه کاخ‌های چوبی جهان، مرکز فرمانروایی ۲۴ امپراتور سلسله‌های مینگ و چینگ به مدت پنج قرن.',
        documentaryNarrative: 'شهر ممنوعه تبلور کیهان‌شناسی کهن چین و اصول فلسفی هماهنگی انسان و آسمان است. ساخت این مجموعه عظیم در سال ۱۴۰۶ توسط امپراتور یونگ‌له آغاز و در ۱۴۲۰ پایان یافت. ۹۸۰ عمارت بر جای مانده با اتصالات چوبی بدون حتی یک میخ فلزی، در برابر مهیب‌ترین زمین‌لرزه‌ها تاب آورده‌اند.',
        interestingFacts: [
          'رنگ زرد سقف‌ها نماد اختصاصی زمین و قدرت امپراتوری بوده و تنها امپراتور حق استفاده از آن را داشته است.',
          'سیستم گرمایشی زیرکفی شگفت‌انگیز دود را بدون آتش‌سوزی در زمستان‌های سخت پکن دفع می‌کرده است.',
          'در کف تالار تای‌هه تا ۱۵ لایه آجر پخته ویژه موسوم به «آجر زرین» کار گذاشته شد تا امکان حفر تونل ناممکن گردد.'
        ],
        nearbyAttractions: [
          { name: 'پارک جینگ‌شان (تپه چشم‌انداز شهر ممنوعه)', distance: '۵۰۰ متر', type: 'پارک چشم‌انداز سلطنتی' },
          { name: 'میدان تیان‌آن‌من', distance: '۴۰۰ متر', type: 'محوطه تاریخی پکن' },
          { name: 'معبد بهشت (تیان‌تان)', distance: '۴ کیلومتر', type: 'میراث جهانی یونسکو' }
        ],
        curatorNotes: 'آزمایش‌های دینامیکی دانشگاه پکن نشان داده است اتصالات چوبی دوگونگ لرزه‌های ناشی از زلزله‌های بالای ۹ ریشتر را کاملا میرا می‌کنند.',
        audioScript: 'به شهر ممنوعه، قلب کیهانی امپراتوری چین خوش آمدید. جایی که قرن‌ها، تقارن محور شمال-جنوب پکن، اراده آسمان را به قانون زمین بدل می‌ساخت.'
      },
      en: {
        name: 'The Forbidden City (Palace Museum)',
        originalName: '紫禁城 (Zǐjìnchéng)',
        period: 'Ming & Qing Dynasties (1420 CE)',
        location: 'Beijing, China',
        architecture: 'Traditional Chinese wooden post-and-lintel architecture with golden glazed tile roofs and mortise-tenon dougong brackets',
        shortDescription: 'The world\'s largest ancient palatial complex, serving as the sovereign ceremonial and political seat for 24 emperors over five centuries.',
        documentaryNarrative: 'Commissioned in 1406 by the Yongle Emperor of the Ming Dynasty and inaugurated in 1420, the Forbidden City spans 72 hectares. Built entirely of interlocking timber frames without metal nails, its architectural axis mirrors celestial polar alignments. The Hall of Supreme Harmony (Taihedian) stands as the symbolic center of the Middle Kingdom.',
        interestingFacts: [
          'The interlocking dougong bracket system dissipates seismic energy so efficiently that the buildings survived over 20 major earthquakes.',
          'Floors in key audience halls consist of up to 15 subterranean cross-layers of dense "gold bricks" to prevent underground tunneling.',
          'Over a million artisans and workers labored for fourteen years to harvest colossal nanmu wood pillars from Sichuan forests.'
        ],
        nearbyAttractions: [
          { name: 'Jingshan Park (Coal Hill Prospect)', distance: '500 m', type: 'Imperial Panoramic Garden' },
          { name: 'Tiananmen Square', distance: '400 m', type: 'Historical Central Plaza' },
          { name: 'Temple of Heaven (Tiantan)', distance: '4 km', type: 'UNESCO Imperial Sacrificial Complex' }
        ],
        curatorNotes: 'Extensive dendrochronological analysis verified that the monumental cedar columns hail from virgin primeval forests in the southwest mountains.',
        audioScript: 'Welcome to the Forbidden City in Beijing. Enter through the Meridian Gate into the world\'s grandest timber architectural sanctuary, aligned with the Polar Star.'
      },
      ar: {
        name: 'المدينة المحرمة (قصر المتاحف)',
        originalName: '紫禁城 (Zǐjìnchéng)',
        period: 'سلالتا مينغ وتشينغ (١٤٢٠ م)',
        location: 'بكين، جمهورية الصين الشعبية',
        architecture: 'العمارة الخشبية الصينية التقليدية ذات الأسقف القرميدية الصفراء ونظام التعشيق الخشبي دون مسامير',
        shortDescription: 'أكبر مجمع قصور خشبية ملكية في التاريخ، ومقر حكم أربعة وعشرين إمبراطوراً على مدار خمسة قرون.',
        documentaryNarrative: 'شيد الإمبراطور يونغلي من سلالة مينغ المدينة المحرمة بين عامي ١٤٠٦ و١٤٢٠ لتكون المركز الكوني لحكم الصين. يضم المجمع نحو ألف مبنى خشبي مهيب تتناغم وفق محور كوني شمالي-جنوبي صارم. وتتميز مبانيها بمقاومتها المذهلة لأعتى الزلازل بفضل تقنية "دوغونغ" الخشبية المتشابكة دون مسمار معدني واحد.',
        interestingFacts: [
          'تم تخصيص اللون الأصفر اللامع لقرميد الأسقف ليكون حصراً على الإمبراطور رمزاً للأرض والسلطة العليا.',
          'صُفت أرضيات القاعات الكبرى بما يصل إلى ١٥ طبقة متقاطعة من الآجر لمنع أي محاولة لحفر أنفاق تسلل.',
          'اعتمد القصر نظام تدفئة تحت الأرض متطور يقي من صقيع شتاء بكين دون تسريب الدخان للغرف.'
        ],
        nearbyAttractions: [
          { name: 'حديقة جينغشان (تلة الإطلالة البانورامية)', distance: '٥٠٠ م', type: 'حديقة إمبراطورية مطلة' },
          { name: 'ساحة تيان آن من', distance: '٤٠٠ م', type: 'ميدان تاريخي رئيسي' },
          { name: 'معبد السماء (تيان تان)', distance: '٤ كم', type: 'مجمع طقوس إمبراطوري' }
        ],
        curatorNotes: 'أثبتت الاختبارات الهندسية الحديثة قدرة هياكل الخشب الصيني على امتصاص زلازل تفوق قوتها تسع درجات بمقياس ريختر.',
        audioScript: 'أهلاً بكم في المدينة المحرمة ببكين. اعبروا بوابة الظهيرة لتشهدوا عظمة خمسة قرون من التاريخ الإمبراطوري الصيني المتجسد في أروقة الخشب الأصفر المهيب.'
      },
      tr: {
        name: 'Yasak Şehir (Saray Müzesi)',
        originalName: '紫禁城 (Zǐjìnchéng)',
        period: 'Ming ve Çing Hanedanlıkları (MS 1420)',
        location: 'Pekin, Çin',
        architecture: 'Geleneksel ahşap geçme mimarisi, sarı sırlı kiremit çatılar ve çivisiz dougong kiriş sistemi',
        shortDescription: 'Beş yüzyıl boyunca 24 imparatora ev sahipliği yapmış, yeryüzünün korunmuş en büyük ahşap saray kompleksi.',
        documentaryNarrative: 'Ming İmparatoru Yongle tarafından 1406-1420 yılları arasında inşa ettirilen Yasak Şehir, 72 hektarlık alanda Çin kozmolojisinin ve kutup yıldızı düzeninin mimari yansımasıdır. Tamamen tek bir çivi dahi kullanılmadan birbirine geçen ahşap kilit sistemleriyle (dougong) inşa edilen yapılar, asırlar boyunca büyük depremlere meydan okumuştur.',
        interestingFacts: [
          'Çatılardaki parlak sarı kiremit rengi sadece imparatora özel kabul edilmiş ve kullanılması kesin kurallarla korunmuştur.',
          'Suikastçilerin tünel kazmasını engellemek için ana kabul salonlarının altına 15 kat çapraz pişmiş tuğla döşenmiştir.',
          'Kış aylarında sarayı ısıtmak için dumanı bina dışına atan yer altı hipokaust ısıtma kanalları kullanılmıştır.'
        ],
        nearbyAttractions: [
          { name: 'Jingshan Parkı (Panoramik Tepe)', distance: '500 m', type: 'İmparatorluk Bahçesi' },
          { name: 'Tiananmen Meydanı', distance: '400 m', type: 'Tarihi Merkez Meydanı' },
          { name: 'Cennet Tapınağı (Tiantan)', distance: '4 km', type: 'UNESCO İmparatorluk Kutsal Alanı' }
        ],
        curatorNotes: 'Sismik simülasyonlar, dougong kirişlerinin esnekliği sayesinde Yasak Şehir köşklerinin 9.5 şiddetindeki depremlere bile dayandığını doğrulamıştır.',
        audioScript: 'Pekin\'in kalbindeki Yasak Şehir\'e hoş geldiniz. Çin\'in gökle yer arasındaki uyumunu simgeleyen bu devasa ahşap mimari şaheserin sarı kiremitleri altında geçmişe adım atın.'
      },
      zh: {
        name: '故宫博物院 (紫禁城)',
        originalName: '紫禁城 (Zǐjìnchéng)',
        period: '明清两代 (公元1420年落成)',
        location: '中国北京中轴线核心',
        architecture: '明清官式木结构建筑群，黄琉璃瓦顶、青白石台基与减震榫卯枓栱体系',
        shortDescription: '世界上现存规模最大、保存最为完整的古代木结构宫殿建筑群，明清两代24位皇帝的政权中枢。',
        documentaryNarrative: '紫禁城始建于明永乐四年（1406年），永乐十八年（1420年）宣告落成，占地达72万平方米。建筑群严格依循中国传统《周礼·考工记》规划与天人合一哲学，以太和殿、中和殿、保和殿为外朝中枢。全木框架建筑完全依靠精妙绝伦的榫卯与斗栱咬合而成，无一颗铁钉，历经两百余次强震仍安然屹立。',
        interestingFacts: [
          '黄色为五行土德之色，金黄琉璃瓦为皇家专用，彰显皇权神授与天下之中的无上威严。',
          '太和殿庭院地表之下纵横交错铺设了多达15层青砖（金砖），彻底防范刺客自地道潜入。',
          '冬季御寒采用设于地表之下的火道暖阁系统，炉火设于室外廊下地窖，确保殿内融融如春且无明火烟气之患。'
        ],
        nearbyAttractions: [
          { name: '景山公园 (万春亭俯瞰紫禁城全貌)', distance: '500米', type: '皇家园林登高胜地' },
          { name: '天安门广场与前门大街', distance: '400米', type: '古都北京历史中轴' },
          { name: '天坛公园 (天坛祈年殿)', distance: '4公里', type: '世界文化遗产明清祭天建筑群' }
        ],
        curatorNotes: '现代地震台力学模拟测试证实，紫禁城独特的榫卯斗栱节点具有非线性阻尼耗能特性，可从容化解高达9.5级以上的强震冲击波。',
        audioScript: '欢迎步入北京紫禁城。午门巍峨，金水汤汤。这座落成于公元1420年的宏伟木构殿堂，以纵贯中轴的王者秩序，向世人展现东方建筑文明的浑穆与典雅。'
      },
      ru: {
        name: 'Запретный город (Гугун)',
        originalName: '紫禁城 (Цзыцзиньчэн)',
        period: 'Династии Мин и Цин (1420 г.)',
        location: 'Пекин, Китай',
        architecture: 'Традиционное китайское деревянное зодчество: карнизы доугун, глазурованная желтая черепица',
        shortDescription: 'Крупнейший в мире дворцовый комплекс из дерева, служивший резиденцией двадцати четырех императоров Китая.',
        documentaryNarrative: 'Основанный в 1406 году императором Чжу Ди (Юнлэ) Запретный город стал кульминацией китайской имперской архитектуры и философии гармонии Неба и Земли. Комплекс раскинулся на 72 гектарах. Все здания возведены без единого гвоздя на основе уникальной системы деревянных пазов и врубок доугун, эффективно гасящей разрушительную энергию землетрясений.',
        interestingFacts: [
          'Желтый цвет глазурованной черепицы символизировал Землю и верховную власть, принадлежа исключительно императору.',
          'Пол главного парадного двора вымощен пятнадцатью перекрестными слоями прочнейших кирпичей для защиты от подкопов.',
          'Подземные дымоходы и печные камеры обогревали покои в суровые пекинские зимы без риска пожара в деревянных залах.'
        ],
        nearbyAttractions: [
          { name: 'Парк Цзиншань (Панорамный холм)', distance: '500 м', type: 'Императорский сад' },
          { name: 'Площадь Тяньаньмэнь', distance: '400 м', type: 'Центральная историческая площадь' },
          { name: 'Храм Неба (Тяньтань)', distance: '4 км', type: 'Всемирное наследие ЮНЕСКО' }
        ],
        curatorNotes: 'Лабораторные сейсмоиспытания показали, что пружинящие пазы доугун выдерживают амплитуду подземных толчков силой до 9.5 баллов.',
        audioScript: 'Добро пожаловать в Запретный город в Пекине. Пройдите под сводами Полуденных врат в грандиозный ансамбль, хранящий дух императорского Китая.'
      }
    }
  },

  // 5. Saint Basil's Cathedral
  {
    id: 'saint-basil',
    accessionNumber: 'ACC.RU.01561',
    imageUrl: '/src/assets/images/landmark_saint_basil_1794328640357.jpg',
    era: 'renaissance',
    yearBuilt: '1561 CE',
    coordinates: { lat: 55.7525, lng: 37.6231 },
    localized: {
      fa: {
        name: 'کلیسای جامع سنت باسیل',
        originalName: 'Покровский собор (Храм Василия Блаженного)',
        period: 'روسیه تزاری، ایوان مخوف (۱۵۶۱ میلادی)',
        location: 'میدان سرخ، مسکو، روسیه',
        architecture: 'معماری چادری و گنبدهای پیازی چندرنگ و تزئینات آجرکاری سنتی روسی',
        shortDescription: 'نماد جهانی پایتخت روسیه در میدان سرخ، با ۹ گنبد رنگین و متمایز که یادآور شعله‌های آتش یک جشن آسمانی است.',
        documentaryNarrative: 'کلیسای جامع سنت باسیل به فرمان ایوان چهارم (ایوان مخوف) برای بزرگداشت فتح خانات قازان در سال‌های ۱۵۵۵ تا ۱۵۶۱ ساخته شد. معماران چیره دست آن، بارما و پوستنیک، طرحی هندسی بر پایه یک ستاره هشت‌پر بنا نهادند که پیرامون کلیسای مرکزی، هشت کلیسای فرعی با گنبدهای پیازی چشم‌نواز شکل گرفته است.',
        interestingFacts: [
          'گنبدهای رنگارنگ پیازی در اصل سفید و طلایی بودند و نقاشی‌های نمادین و الوان کنونی در سده‌های هفدهم و هجدهم به آن افزوده شد.',
          'در دوران حکومت شوروی و بازسازی مسکو، معمار دلاور پیوتر بارانوفسکی با شجاعت مانع تخریب این شاهکار تاریخی شد.',
          'در زیرزمین بنا هیچ ستونی وجود ندارد و دیوارهای قطور سه متری وزن تمام گنبدها را تحمل می‌کنند.'
        ],
        nearbyAttractions: [
          { name: 'کاخ کرملین مسکو', distance: '۲۰۰ متر', type: 'دژ تاریخی و مقر حکومت روسیه' },
          { name: 'موزه تاریخی دولتی روسیه', distance: '۴۰۰ متر', type: 'موزه تاریخ روسیه' },
          { name: 'مرکز خرید تاریخی گوم (GUM)', distance: '۱۵۰ متر', type: 'معماری قرن نوزدهم' }
        ],
        curatorNotes: 'دیوارهای داخلی پوشیده از نقاشی‌های دیواری نفیس به سبک فرسکو و نقوش گل و بوته گیاهی است که از هنر رنسانس متأخر الهام گرفته‌اند.',
        audioScript: 'به کلیسای جامع سنت باسیل در میدان سرخ مسکو خوش آمدید. گنبدهای رنگین و اساطیری این بنا، پنج قرن از فراز و نشیب‌های پرماجرای روسیه را در آغوش کشیده‌اند.'
      },
      en: {
        name: 'Saint Basil\'s Cathedral (Pokrovsky Cathedral)',
        originalName: 'Храм Василия Блаженного / Покровский собор',
        period: 'Tsardom of Russia (1561 CE)',
        location: 'Red Square, Moscow, Russia',
        architecture: 'Tent-roofed traditional Russian masonry architecture with nine patterned onion domes',
        shortDescription: 'The fairy-tale icon of Red Square, built by Ivan the Terrible to commemorate the conquest of the Khanate of Kazan.',
        documentaryNarrative: 'Commissioned by Tsar Ivan IV between 1555 and 1561, the Cathedral of the Intercession of the Most Holy Theotokos on the Moat (Saint Basil\'s) represents a high-water mark of Russian national architecture. Architects Barma and Postnik arranged eight independent churches around a central core forming an eight-pointed star, crowned by mesmerizing kaleidoscopic onion domes resembling bonfire flames.',
        interestingFacts: [
          'The iconic vivid colors and patterns on the onion domes were added during restoration in the late 17th and 18th centuries.',
          'During Soviet urban replanning in the 1930s, architect Pyotr Baranovsky heroically refused orders to demolish the landmark.',
          'The building rests on a single vaulted stone plinth without interior supporting pillars.'
        ],
        nearbyAttractions: [
          { name: 'Moscow Kremlin', distance: '200 m', type: 'Historic Fortress & Seat of Government' },
          { name: 'State Historical Museum', distance: '400 m', type: 'National History Museum' },
          { name: 'GUM Historic Arcade', distance: '150 m', type: '19th-Century Glass-Roofed Mall' }
        ],
        curatorNotes: 'Acoustic studies show that the interior brick vaults produce an exceptional reverberation envelope suited for orthodox polyphonic choir singing.',
        audioScript: 'Welcome to Saint Basil\'s Cathedral on Moscow\'s Red Square. Stand before its vibrant spiraling domes, commissioned in 1561 as an architectural tribute to victory and divine protection.'
      },
      ar: {
        name: 'كاتدرائية القديس باسيليوس (بوكروفسكي)',
        originalName: 'Храм Василия Блаженного',
        period: 'روسيا القيصرية، عهد إيفان الرهيب (١٥٦١ م)',
        location: 'الساحة الحمراء، موسكو، روسيا',
        architecture: 'العمارة الروسية القرميدية ذات القبب البصلية الملونة والأسقف الخيمية',
        shortDescription: 'أيقونة الساحة الحمراء البصرية الساحرة في موسكو، المشيدة بتسعة قباب حلزونية ملونة ترمز لشعلات نار مقدسة.',
        documentaryNarrative: 'أمر القيصر إيفان الرابع (الرهيب) ببناء هذه الكاتدرائية الفريدة بين عامي ١٥٥٥ و١٥٦١ تخليداً لانتصاره في قازان. صمم المعماريان بارما وبوستنيك تسع كنائس متصلة على شكل نجمة ثمانية الأضلاع تحيط بالبرج المركزي، وتتميز قبابها البصلية الزاهية بألوانها ونقوشها الهندسية التي لا تتطابق قبة منها مع الأخرى.',
        interestingFacts: [
          'كانت القباب في الأصل بيضاء ومذهبة، وأضيفت الألوان الصاخبة البديعة في القرنين السابع عشر والثامن عشر.',
          'أنقذ المعماري الروسي بيوتر بارانوفسكي الكاتدرائية بشجاعة نادرة حين رفض أوامر ستالين بهدمها لتوسيع الساحة الحمراء.',
          'تستند الكاتدرائية بأكملها على قبو حجري متين يخلو من الأعمدة الداخلية الداعمة.'
        ],
        nearbyAttractions: [
          { name: 'كرملين موسكو', distance: '٢٠٠ م', type: 'قلعة تاريخية ومقر الحكم الروسي' },
          { name: 'المتحف التاريخي الحكومي', distance: '٤٠٠ م', type: 'متحف تاريخ روسيا' },
          { name: 'مجمع جوم (GUM) التجاري التاريخي', distance: '١٥٠ م', type: 'عمارة كلاسيكية من القرن التاسع عشر' }
        ],
        curatorNotes: 'تتميز جدرانها الداخلية بزخارف جدارية غنية مستوحاة من الطبيعة والزهور والنباتات التي تمثل الفردوس السماوي.',
        audioScript: 'مرحباً بكم في كاتدرائية القديس باسيليوس في الساحة الحمراء بموسكو. تمتعوا بجمال قبابها البصلية الأسطورية التي روت قصة روسيا عبر نصف ألفية من الزمان.'
      },
      tr: {
        name: 'Aziz Basil Katedrali (Pokrovski)',
        originalName: 'Храм Василия Блаженного',
        period: 'Rus Çarlığı, Korkunç İvan (MS 1561)',
        location: 'Kızıl Meydan, Moskova, Rusya',
        architecture: 'Çadır çatılı geleneksel Rus tuğla mimarisi ve dokuz adet spiral soğan kubbe',
        shortDescription: 'Moskova Kızıl Meydan\'ın gökkuşağı renkli soğan kubbeleriyle göğe yükselen masalsı silueti.',
        documentaryNarrative: 'Kazan Hanlığı\'nın fethi anısına Çar IV. İvan (Korkunç İvan) tarafından 1555-1561 yılları arasında inşa ettirilen Aziz Basil Katedrali, Rus mimarlık sanatının zirve eseridir. Mimarlar Barma ve Postnik, sekiz köşeli bir yıldız geometrisi üzerine yerleştirdikleri bağımsız şapelleri merkezi bir çadır kule etrafında birleştirmiştir.',
        interestingFacts: [
          'Kubbeler başlangıçta altın sarısı ve beyazken, bugün hayranlık uyandıran canlı renkler 17. yüzyıl sonlarında eklenmiştir.',
          'Sovyet döneminde Kızıl Meydan\'ı genişletmek amacıyla yıkılması planlanmış, mimar Baranovski\'nin direnişiyle kurtarılmıştır.',
          'Tüm katedral, içinde hiçbir destek sütunu bulunmayan tek bir tonozlu kaide üzerinde durur.'
        ],
        nearbyAttractions: [
          { name: 'Moskova Kremlini', distance: '200 m', type: 'Tarihi Kale ve Yönetim Merkezi' },
          { name: 'Devlet Tarih Müzesi', distance: '400 m', type: 'Milli Tarih Koleksiyonu' },
          { name: 'GUM Tarihi Alışveriş Merkezi', distance: '150 m', type: '19. Yüzyıl Cam Tavanlı Pasaj' }
        ],
        curatorNotes: 'Katedralin akustiği, Rus Ortodoks çok sesli koro ilahileri için mükemmel yankılanma süreleri sağlayacak şekilde tasarlanmıştır.',
        audioScript: 'Moskova Kızıl Meydan\'ın kalbindeki Aziz Basil Katedrali\'ne hoş geldiniz. Ateş alevlerini andıran renkli soğan kubbeleri beş asırdır insanlığın hayranlığını cezbediyor.'
      },
      zh: {
        name: '圣瓦西里大教堂 (波克罗夫斯基大教堂)',
        originalName: 'Храм Василия Блаженного',
        period: '俄罗斯沙皇国 (公元1561年落成)',
        location: '俄罗斯莫斯科红场',
        architecture: '俄罗斯传统砖石帐篷顶建筑，点缀九座色彩斑斓的旋涡洋葱头圆顶',
        shortDescription: '莫斯科红场的梦幻视觉名片，由伊凡四世（雷帝）为纪念喀山战役大捷而敕令建造。',
        documentaryNarrative: '圣瓦西里大教堂由俄罗斯天才建筑师巴尔马与波斯特尼克于1555年至1561年间营建。整座大教堂在几何结构上以八角星辰为基准，将八座独立礼拜堂环拱于中央主帐篷顶圣堂周围。每座洋葱头穹顶的螺旋花纹与色彩各不相同，宛若篝火中升腾跳跃的烈焰。',
        interestingFacts: [
          '穹顶最初为素雅的金白色，标志性的斑斓色彩与几何条纹为17至18世纪大修时根据传统民俗重新绘制。',
          '在20世纪30年代的莫斯科城市扩建运动中，建筑保护学者巴拉诺夫斯基誓死抵制，使大教堂免遭拆除。',
          '大教堂立于整座厚重砖石拱券基座之上，内部各层完全没有用于立柱的垂直支柱阻隔。'
        ],
        nearbyAttractions: [
          { name: '莫斯科克里姆林宫', distance: '200米', type: '俄罗斯历史核心要塞与总统官邸' },
          { name: '国家历史博物馆', distance: '400米', type: '俄罗斯通史典藏展馆' },
          { name: '古姆国立百货商场', distance: '150米', type: '19世纪玻璃穹顶历史建筑' }
        ],
        curatorNotes: '声学测定表明，砖石拱券营造出的丰盈混响时间为东正教纯人声无伴奏合唱提供了极为圣洁深远的声学共鸣环境。',
        audioScript: '欢迎来到莫斯科红场圣瓦西里大教堂。请驻足凝望这九座如烈焰般绚烂的洋葱穹顶，感受雷帝时代俄罗斯民族史诗的雄浑与奇幻。'
      },
      ru: {
        name: 'Покровский собор (Храм Василия Блаженного)',
        originalName: 'Храм Василия Блаженного / Покровский собор',
        period: 'Русское царство, эпоха Ивана Грозного (1561 г.)',
        location: 'Красная площадь, Москва, Россия',
        architecture: 'Шатровое русское каменное зодчество с девятью фигурно расписанными луковичными куполами',
        shortDescription: 'Жемчужина Красной площади, возведенная царем Иваном IV Грозным в честь взятия Казани.',
        documentaryNarrative: 'Покровский собор, что на Рву, возведен в 1555–1561 годах зодчими Бармой и Постником. Девять церквей собора объединены единым основанием в форме восьмиконечной звезды, символизирующей Небесный Иерусалим. Уникальные луковичные купола, напоминающие взметнувшиеся языки пламени костра, стали всемирно узнаваемым символом России.',
        interestingFacts: [
          'Яркая многоцветная роспись глав собора появилась лишь в конце XVII–XVIII веках, изначально храм был белым с золочеными куполами.',
          'В советские годы реставратор Петр Барановский спас собор от сноса, направив телеграмму в защиту национальной святыни.',
          'В подклете храма нет несущих столбов — своды опираются исключительно на трехметровые наружные стены.'
        ],
        nearbyAttractions: [
          { name: 'Московский Кремль', distance: '200 м', type: 'Историческая крепость и резиденция власти' },
          { name: 'Государственный исторический музей', distance: '400 м', type: 'Музей истории Российского государства' },
          { name: 'ГУМ (Главный универсальный магазин)', distance: '150 м', type: 'Памятник псевдорусской архитектуры XIX века' }
        ],
        curatorNotes: 'Акустические свойства кирпичных сводов создают уникальную реверберацию, рассчитанную на традиционное знаменное хоровое пение.',
        audioScript: 'Добро пожаловать в Покровский собор на Красной площади в Москве. Перед вами сказочные купола Василия Блаженного — живая летопись русского духа и каменного мастерства.'
      }
    }
  }
];
