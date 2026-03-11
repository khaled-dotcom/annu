// ---------------------------
// Configuration
// ---------------------------

// IMPORTANT: Insert your Groq API key here for the chatbot to work from the browser.
// For security, DO NOT commit a real key to any public repository.
const GROQ_API_KEY = "YOUR_GROQ_API_KEY_HERE"; // TODO: replace in your local copy only

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "openai/gpt-oss-120b";

// ---------------------------
// Translations
// ---------------------------

const translations = {
  ar: {
    siteName: "اتحاد طلاب جامعة الإسكندرية الأهلية",
    nav: {
      home: "الرئيسية",
      union: "اتحاد الطلاب",
      activities: "الأنشطة",
      sports: "الفرق الرياضية",
      events: "الفعاليات",
      gallery: "المعرض",
      services: "خدمات الطلاب",
      contact: "تواصل معنا",
      ai: "المساعد الذكي",
    },
    header: {
      portal: "بوابة الطالب",
      announcementLabel: "إعلان",
      announcementText: "عن الإفطار",
    },
    hero: {
      title: "اتحاد طلاب جامعة الإسكندرية الأهلية",
      subtitle:
        "مساحة طلابية لقيادة المستقبل، دعم المبادرات، وتنمية مهارات طلاب جامعة الإسكندرية الأهلية.",
      ctaActivities: "الأنشطة",
      ctaEvents: "الفعاليات",
      tag1: "قيادة طلابية",
      tag2: "ابتكار وتنمية",
      tag3: "خدمة مجتمعية",
      visualTitle: "مجتمع طلابي نابض بالحياة",
      visualItem1: "أندية طلابية متنوعة",
      visualItem2: "فعاليات على مدار العام",
      visualItem3: "فرق رياضية تنافسية",
      visualItem4: "خدمات رقمية للطلاب",
    },
    stats: {
      title: "أرقام عن اتحاد الطلاب",
      subtitle:
        "أرقام تعكس نشاط وفاعلية الحياة الطلابية في جامعة الإسكندرية الأهلية.",
      students: "عدد الطلاب",
      clubs: "عدد الأندية",
      events: "عدد الفعاليات",
      teams: "عدد الفرق الرياضية",
    },
    announcements: {
      title: "الإعلانات",
      subtitle:
        "آخر المستجدات والإعلانات الهامة لطلاب جامعة الإسكندرية الأهلية.",
      items: [
        {
          title: "تهنئة للطالبة شهد حسام جعفر على إنجازها في السباحة بالزعانف",
          description:
            "يتقدّم اتحاد طلاب جامعة الإسكندرية الأهلية بالتهنئة للطالبة شهد حسام جعفر لحصولها على ميداليتين فضيتين في سباقي ٤٠٠ متر و٢٠٠ متر مونو في منافسات محاكاة دورة الألعاب الإفريقية ودورة الشهيد الرفاعي ٥٣.",
          date: "٢٧ يناير ٢٠٢٦",
        },
        {
          title: "رحلة معرض الكتاب إلى القاهرة",
          description:
            "تنظم جامعة الإسكندرية الأهلية رحلة إلى معرض الكتاب في نسخته ٥٧، تشمل زيارة المعرض ثم مول مصر، بتكلفة ١٥٠ جنيه مع حجز مسبق عبر النموذج الإلكتروني.",
          date: "٢٨ يناير ٢٠٢٦",
        },
        {
          title: "رحلات الأقصر وأسوان لإجازة منتصف العام",
          description:
            "إعلان عن برنامج متكامل لرحلة الأقصر وأسوان يشمل زيارة معابد الكرنك والأقصر ووادي الملوك وهابو وحدشبسوت في الأقصر، والسد العالي ومعبد فيلة والمتحف النوبي والقرية النوبية في أسوان، مع إقامة في فنادق ٣ نجوم.",
          date: "يناير ٢٠٢٦",
        },
      ],
    },
    events: {
      title: "الفعاليات",
      subtitle:
        "فعاليات قادمة، ورش عمل، و أنشطة أكاديمية وثقافية ورياضية على مدار العام.",
      searchLabel: "بحث عن فعالية",
      searchPlaceholder: "ابحث باسم الفعالية أو النوع...",
      filterLabel: "تصفية حسب النوع",
      filterAll: "كل الفعاليات",
      filterAcademic: "أكاديمية",
      filterCultural: "ثقافية",
      filterSports: "رياضية",
      filterCommunity: "مجتمعية",
      register: "تسجيل",
      // Full events list used by the Events page + cards:
      items: [
        {
          id: "hackathon",
          type: "academic",
          title: "هاكاثون جامعة الإسكندرية الأهلية للابتكار التقني",
          description:
            "مسابقة مكثفة لمدة يومين لتطوير حلول تقنية مبتكرة لخدمة المجتمع الجامعي.",
          date: "٢٤ مارس ٢٠٢٦",
          location: "مبنى الابتكار - القاعة الرئيسية",
        },
        {
          id: "culture-day",
          type: "cultural",
          title: "اليوم الثقافي للطلاب الدوليين",
          description:
            "فعاليات تعكس التنوع الثقافي بين طلاب الجامعة من خلال عروض فنية وأركان تعريفية.",
          date: "٣ أبريل ٢٠٢٦",
          location: "ساحة الأنشطة الرئيسية",
        },
        {
          id: "football-cup",
          type: "sports",
          title: "كأس الجامعة لكرة القدم",
          description:
            "بطولة كرة القدم السنوية بمشاركة الكليات المختلفة وبدعم من اتحاد الطلاب.",
          date: "١٠ أبريل ٢٠٢٦",
          location: "ملعب الجامعة الرئيسي",
        },
        {
          id: "volunteering-day",
          type: "community",
          title: "يوم التطوع وخدمة المجتمع",
          description:
            "حملات تطوعية ميدانية داخل وخارج الجامعة لخدمة المجتمع المحلي.",
          date: "٢٠ أبريل ٢٠٢٦",
          location: "الإسكندرية - عدة مواقع",
        },
        {
          id: "ai-forum",
          type: "academic",
          title: "ملتقى الذكاء الاصطناعي للطلاب",
          description:
            "جلسات نقاشية وورش عمل حول تطبيقات الذكاء الاصطناعي في المجالات المختلفة.",
          date: "٢٧ أبريل ٢٠٢٦",
          location: "كلية علوم الحاسب - مسرح الكلية",
        },
      ],
    },
    about: {
      title: "عن اتحاد الطلاب",
      subtitle:
        "اتحاد طلاب جامعة الإسكندرية الأهلية هو الكيان الرسمي الممثل للطلاب، يعمل على دعم الأنشطة وتنمية مهارات الطلبة.",
      aboutTitle: "نبذة عن الاتحاد",
      aboutText:
        "يسعى الاتحاد إلى خلق بيئة جامعية داعمة ومحفزة من خلال الأندية الطلابية، الفعاليات، والخدمات التي تعزز من تجربة الطالب الجامعية.",
      visionTitle: "الرؤية",
      visionText:
        "أن يكون اتحاد طلاب جامعة الإسكندرية الأهلية نموذجاً رائداً في العمل الطلابي، والتنمية القيادية، وخدمة المجتمع.",
      missionTitle: "الرسالة",
      missionText:
        "تمكين الطلاب من قيادة مبادراتهم، وتوفير منصات للتعلم، والإبداع، والمشاركة الفعّالة داخل الجامعة وخارجها.",
      structureTitle: "الهيكل التنظيمي",
      structureText:
        "يتكون الاتحاد من رئيس، نائب، وأمناء للجان المختلفة مثل اللجنة الثقافية، العلمية، الرياضية، الاجتماعية، والتطوير الرقمي.",
      boardTitle: "مجلس اتحاد الطلاب",
      board: [
        { name: "د. تامر حلمي", role: "مستشار اتحاد الطلاب", initials: "ت" },
        { name: "د. رضوه", role: "مساعد مستشار اتحاد الطلاب", initials: "ر" },
        { name: "أحمد هشام", role: "رئيس الاتحاد", initials: "أ" },
        { name: "مايا جودة", role: "نائب رئيس الاتحاد", initials: "م" },
        { name: "أحمد محمد بركات", role: "أمين لجنة الأسر", initials: "أ" },
        { name: "أحمد متولي", role: "أمين مساعد لجنة الأسر", initials: "أ" },
        { name: "زياد محمد", role: "أمين اللجنة الاجتماعية والرحلات", initials: "ز" },
        { name: "أحمد إيهاب عبدالمنعم", role: "أمين مساعد اللجنة الاجتماعية والرحلات", initials: "أ" },
        { name: "أحمد محمد السيد جودة", role: "أمين اللجنة الرياضية", initials: "أ" },
        { name: "أسامة علاء", role: "أمين مساعد اللجنة الرياضية", initials: "أ" },
        { name: "زياد شلش", role: "أمين اللجنة الثقافية", initials: "ز" },
        { name: "لؤي عزت محمد", role: "أمين مساعد اللجنة الثقافية", initials: "ل" },
        { name: "مارينا منير إبراهيم", role: "أمينة اللجنة الفنية", initials: "م" },
        { name: "محمد تامر الصيرفي", role: "أمين مساعد اللجنة الفنية", initials: "م" },
        { name: "خالد وليد غلوش", role: "أمين اللجنة العلمية", initials: "خ" },
        { name: "عبدالرحمن حسن", role: "أمين لجنة الجوالة", initials: "ع" },
        { name: "رضوي رضا أحمد", role: "أمين مساعد لجنة الجوالة", initials: "ر" },
      ],
    },
    clubs: {
      title: "الأندية والأنشطة الطلابية",
      subtitle:
        "اختر نادياً واضغط «انضم الآن» للتسجيل. أندية البرمجة، الذكاء الاصطناعي، الإعلام، والأكثر.",
      join: "انضم الآن",
      items: [
        {
          name: "نادي البرمجة",
          description:
            "ورش عملية ومسابقات برمجية لتحسين مهارات تطوير البرمجيات وحل المشكلات.",
        },
        {
          name: "نادي الذكاء الاصطناعي",
          description:
            "فعاليات ولقاءات حول تعلم الآلة، تحليل البيانات، والتقنيات الذكية.",
        },
        {
          name: "نادي الإعلام والإنتاج الرقمي",
          description:
            "إنتاج محتوى مرئي وصحفي، تغطية الفعاليات، وتدريب على مهارات الإعلام.",
        },
        {
          name: "نادي الأعمال وريادة المشاريع",
          description:
            "بناء مهارات ريادة الأعمال، المسابقات، ولقاءات مع رواد الأعمال.",
        },
        {
          name: "النادي الطبي",
          description:
            "أنشطة تعليمية وتوعوية لطلاب الكليات الصحية والطبية داخل الجامعة.",
        },
        {
          name: "نادي التطوع والخدمة المجتمعية",
          description:
            "مبادرات لخدمة المجتمع، حملات توعوية، وأنشطة ميدانية بالتعاون مع مؤسسات مختلفة.",
        },
      ],
    },
    sports: {
      title: "الفرق الرياضية",
      subtitle:
        "فرق رياضية تمثل الجامعة في مختلف البطولات والمنافسات.",
      items: [
        {
          name: "فريق كرة القدم",
          description:
            "يمثل الجامعة في البطولات الجامعية والمحلية مع برنامج تدريبي احترافي.",
          achievements:
            "حصد المركز الثاني في بطولة الجامعات الإقليمية لعام ٢٠٢٥.",
        },
        {
          name: "فريق كرة السلة",
          description:
            "فريق ديناميكي يشارك في البطولات الرسمية وفعاليات اليوم الرياضي.",
          achievements:
            "الوصول إلى نصف نهائي بطولة الجامعات لكرة السلة في موسمين متتاليين.",
        },
        {
          name: "فريق كرة اليد",
          description:
            "يضم لاعبين متميزين من مختلف الكليات مع تدريبات دورية على مدار الأسبوع.",
          achievements:
            "الفوز بعدة مباريات ودية وتنظيم بطولة داخلية بين الكليات.",
        },
        {
          name: "فريق الكرة الطائرة",
          description:
            "يعكس روح الفريق والعمل الجماعي في مشاركته بالبطولات والفعاليات.",
          achievements:
            "تنظيم بطولة داخلية شاركت بها أكثر من ٨ فرق طلابية.",
        },
        {
          name: "فريق الرياضات الإلكترونية",
          description:
            "فريق متخصص في الألعاب الإلكترونية التنافسية في أشهر العناوين العالمية.",
          achievements:
            "تحقيق مراكز متقدمة في بطولات إلكترونية على مستوى الجامعات المصرية.",
        },
      ],
    },
    gallery: {
      title: "معرض الصور",
      subtitle: "لقطات من فعاليات وأنشطة اتحاد طلاب جامعة الإسكندرية الأهلية.",
      items: [
        { caption: "رحلة معرض الكتاب إلى القاهرة" },
        { caption: "رحلة الأقصر وأسوان والنيل" },
        { caption: "إنجاز الطالبة شهد حسام في السباحة بالزعانف" },
        { caption: "اختبارات الأداء الصوتي والعزف باللجنة الفنية" },
        { caption: "احتفال اتحاد الطلاب بالعام الجديد" },
        { caption: "فعاليات ورحلات الاتحاد خلال العام" },
      ],
    },
    services: {
      title: "خدمات الطلاب",
      subtitle:
        "نموذج واحد لتقديم طلباتك: تسجيل نشاط، شكوى، اقتراح، أو التسجيل في فعالية.",
      unified: { label: "ماذا تريد أن تسجّل؟" },
      common: {
        fullName: "الاسم الكامل",
        studentId: "الرقم الجامعي",
        faculty: "الكلية",
        submit: "إرسال الطلب",
        success: "تم إرسال الطلب بنجاح. سيتم التواصل معك عبر البريد الإلكتروني الجامعي.",
      },
      activity: {
        title: "تسجيل نشاط",
        desc: "قدّم طلبك لتنظيم نشاط طلابي جديد بالتعاون مع اتحاد الطلاب.",
        activityTitle: "عنوان النشاط",
        details: "وصف النشاط",
      },
      complaint: {
        title: "تقديم شكوى",
        desc: "شاركنا ملاحظاتك لنتمكن من تحسين تجربتك الجامعية.",
        details: "تفاصيل الشكوى",
      },
      suggestion: {
        title: "تقديم اقتراح",
        desc: "أفكارك واقتراحاتك تصنع الفرق في تطوير الحياة الجامعية.",
        details: "نص الاقتراح",
      },
      event: {
        title: "التسجيل في فعالية",
        desc: "سجّل مشاركتك في فعاليات اتحاد الطلاب بسهولة.",
        eventName: "اسم الفعالية",
      },
      payments: {
        title: "قسم الرسوم والمدفوعات",
        subtitle:
          "معلومات واضحة حول الرسوم الدراسية، طرق الدفع، وخدمات الدعم المالي بالتنسيق مع إدارة الجامعة.",
        tuitionTitle: "الرسوم الدراسية والجداول الزمنية",
        tuitionDesc:
          "تعرّف على ملخص الرسوم الدراسية، مواعيد السداد، والغرامات في حال التأخير، مع روابط للسياسة الرسمية للجامعة.",
        tuitionBadge: "رابط إلى موقع الجامعة الرسمي",
        onlineTitle: "بوابة الدفع الإلكتروني",
        onlineDesc:
          "استخدم بوابة الدفع الإلكتروني المعتمدة من الجامعة لسداد الرسوم بأمان. يمكن إدراج رابط المنصة الرسمية هنا.",
        onlineBadge: "دفع إلكتروني آمن",
        supportTitle: "الاستفسار والدعم المالي",
        supportDesc:
          "تواصل مع فريق اتحاد الطلاب لطرح أسئلة حول الجداول الزمنية للدفع، خطط التقسيط، أو توضيح إيصالات السداد.",
        supportBadge: "دعم وإرشاد للطلاب",
      },
    },
    ai: {
      title: "المساعد الذكي وأدوات الطلاب",
      subtitle:
        "مزايا رقمية مدعومة بالذكاء الاصطناعي لمساعدتك في الدراسة، الأنشطة، والتنظيم.",
      items: [
        {
          name: "مساعد الأسئلة العامة عن الاتحاد",
          description:
            "اسأل عن الفعاليات، الأندية، الفرق الرياضية والخدمات الطلابية مباشرة من الشات بوت 🤖.",
        },
        {
          name: "مقترح الأنشطة حسب اهتماماتك",
          description:
            "اكتب في الشات بوت اهتماماتك وسيقترح لك الأنشطة والأندية الأقرب لك.",
        },
        {
          name: "مساعد النماذج الرقمية",
          description:
            "استفسر عن خطوات تقديم شكوى، اقتراح أو تسجيل نشاط وسيعطيك المساعد الخطوات بدقة.",
        },
        {
          name: "تذكير بالفعاليات المهمة",
          description:
            "استخدم الشات بوت للسؤال عن الفعاليات القادمة وخطط أسبوعك الجامعي بسهولة.",
        },
      ],
    },
    faculties: {
      title: "الكليات والبرامج في جامعة الإسكندرية الأهلية",
      subtitle:
        "تعرّف على الكليات المختلفة بالجامعة والمسارات التي يمكنك الانضمام لها، مع دور اتحاد الطلاب في دعم كل كلية.",
      items: [
        {
          name: "كلية الهندسة",
          description:
            "برامج في الهندسة المختلفة، مع تركيز على المشاريع العملية والمعامل، واتحاد الطلاب يدعم الفرق الهندسية والمسابقات.",
        },
        {
          name: "كلية الحاسبات وعلوم البيانات",
          description:
            "تخصصات في علوم الحاسب، الذكاء الاصطناعي، وتحليل البيانات، مع أندية للبرمجة والذكاء الاصطناعي ومسابقات هاكاثون.",
        },
        {
          name: "كلية إدارة الأعمال",
          description:
            "برامج في إدارة الأعمال، المحاسبة، التسويق وريادة الأعمال، وأنشطة خاصة بالمشروعات الناشئة والمحاكاة.",
        },
        {
          name: "كلية الإعلام الرقمي",
          description:
            "تخصصات في صناعة المحتوى الرقمي، الميديا، والإنتاج المرئي، مع فرص للتغطية الإعلامية لفعاليات الجامعة.",
        },
        {
          name: "كلية طب الأسنان",
          description:
            "برنامج طب الأسنان مع معامل إكلينيكية متقدمة، واتحاد الطلاب يدعم أنشطة التوعية الصحية والمبادرات المجتمعية.",
        },
        {
          name: "كلية الطب البشري",
          description:
            "برنامج الطب البشري مع تدريب سريري، وأنشطة للبحوث الطبية والتطوع في حملات طبية ومجتمعية.",
        },
      ],
    },
    contact: {
      title: "تواصل معنا",
      subtitle:
        "يسعدنا تواصلك معنا للإجابة على استفساراتك ومشاركة ملاحظاتك.",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        subject: "الموضوع",
        message: "الرسالة",
        send: "إرسال",
        success: "تم استلام رسالتك بنجاح. سنقوم بالرد في أقرب وقت ممكن.",
      },
      info: {
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        location: "الموقع",
        locationValue: "جامعة الإسكندرية الأهلية - الإسكندرية، مصر",
      },
      mapHint: "يمكن تضمين خريطة تفاعلية هنا عند توفر تكامل خرائط.",
    },
    footer: {
      text: "اتحاد طلاب جامعة الإسكندرية الأهلية هو الصوت الرسمي للطلاب، يعمل على تمكينهم ودعم مشروعاتهم ومبادراتهم في بيئة جامعية مبتكرة.",
      linksTitle: "روابط سريعة",
      contactTitle: "بيانات الاتصال",
      copyright:
        "© جميع الحقوق محفوظة لاتحاد طلاب جامعة الإسكندرية الأهلية",
      madeWith: "صُمم بواجهة عصرية تدعم العربية والإنجليزية.",
    },
    chatbot: {
      title: "مساعد اتحاد طلاب ANU",
      subtitle: "اسأل عن الأنشطة، الفعاليات، الأندية والخدمات.",
      placeholder: "اكتب سؤالك هنا واضغط إدخال للإرسال...",
      disclaimer:
        "يتم الاتصال مباشرة بواجهة برمجة تطبيقات Groq. برجاء إضافة مفتاح API في ملف JavaScript.",
      initial:
        "مرحباً! أنا المساعد الذكي لاتحاد طلاب جامعة الإسكندرية الأهلية. يمكنني مساعدتك في معرفة معلومات عن الأنشطة، الفعاليات، الأندية، الفرق الرياضية، وخدمات الطلاب.",
      error:
        "حدث خطأ أثناء الاتصال بالمساعد الذكي. برجاء المحاولة لاحقاً أو مراجعة إعدادات الاتصال.",
      missingKey:
        "لم يتم إعداد مفتاح Groq API بعد. برجاء إضافة المفتاح في ملف script.js.",
      statusOnline: "متصل - يستجيب لاستفساراتك الآن",
      quickPromptsTitle: "اقترح سؤالاً سريعاً:",
      quickPrompts: [
        "ما هي الفعاليات القادمة هذا الأسبوع؟",
        "كيف يمكنني الانضمام إلى نادي البرمجة أو نادي الذكاء الاصطناعي؟",
        "ما هي خطوات تسجيل نشاط طلابي جديد؟",
        "كيف يمكنني الاستفسار عن الرسوم الدراسية وخطط التقسيط؟",
      ],
    },
    validation: {
      required: "هذا الحقل مطلوب.",
      email: "رجاء إدخال بريد إلكتروني صحيح.",
    },
  },
  en: {
    siteName: "Alexandria National University Student Union",
    nav: {
      home: "Home",
      union: "Student Union",
      activities: "Activities",
      sports: "Sports Teams",
      events: "Events",
      gallery: "Gallery",
      services: "Student Services",
      contact: "Contact",
      ai: "AI Assistant",
    },
    header: {
      portal: "Student Portal",
      announcementLabel: "Announcement",
      announcementText: "About Iftar",
    },
    hero: {
      title: "Alexandria National University Student Union",
      subtitle:
        "A student-led space to shape the future, support initiatives, and develop ANU students’ skills.",
      ctaActivities: "Activities",
      ctaEvents: "Events",
      tag1: "Student leadership",
      tag2: "Innovation & growth",
      tag3: "Community service",
      visualTitle: "A vibrant student community",
      visualItem1: "Diverse student clubs",
      visualItem2: "Year‑round events",
      visualItem3: "Competitive sports teams",
      visualItem4: "Digital services for students",
    },
    stats: {
      title: "Union at a glance",
      subtitle:
        "Key figures that reflect the dynamism of student life at ANU.",
      students: "Students",
      clubs: "Clubs",
      events: "Events",
      teams: "Sports teams",
    },
    announcements: {
      title: "Announcements",
      subtitle:
        "Latest updates and important announcements for ANU students.",
      items: [
        {
          title: "Congratulations to student Shahd Hossam Gafar",
          description:
            "The ANU Student Union congratulates student Shahd Hossam Gafar for winning two silver medals in the 400m and 200m mono‑fin swimming events during the African Games simulation and El‑Reffai 53 tournament.",
          date: "27 January 2026",
        },
        {
          title: "Book Fair trip to Cairo",
          description:
            "The university is organizing a trip to the 57th Cairo International Book Fair, including a visit to the fair and Mall of Egypt, with limited seats and online registration.",
          date: "28 January 2026",
        },
        {
          title: "Mid‑year Luxor & Aswan trip",
          description:
            "Announcement of a full program trip to Luxor and Aswan covering Karnak and Luxor temples, the Valley of the Kings, Hatshepsut Temple, the High Dam, Philae Temple, the Nubian Museum, and Nile cruises, with accommodation in 3‑star hotels.",
          date: "January 2026",
        },
      ],
    },
    events: {
      title: "Events",
      subtitle:
        "Upcoming events, workshops, and academic, cultural, and sports activities year-round.",
      searchLabel: "Search events",
      searchPlaceholder: "Search by event name or type...",
      filterLabel: "Filter by type",
      filterAll: "All events",
      filterAcademic: "Academic",
      filterCultural: "Cultural",
      filterSports: "Sports",
      filterCommunity: "Community",
      register: "Register",
      items: [
        {
          id: "hackathon",
          type: "academic",
          title: "ANU Tech Innovation Hackathon",
          description:
            "A two‑day intensive competition to build innovative tech solutions for the campus community.",
          date: "24 March 2026",
          location: "Innovation Hub – Main Hall",
        },
        {
          id: "culture-day",
          type: "cultural",
          title: "International Students’ Cultural Day",
          description:
            "A day celebrating cultural diversity with performances and exhibition booths.",
          date: "3 April 2026",
          location: "Main Activities Yard",
        },
        {
          id: "football-cup",
          type: "sports",
          title: "ANU Football Cup",
          description:
            "The annual football championship with teams representing different faculties.",
          date: "10 April 2026",
          location: "Main University Stadium",
        },
        {
          id: "volunteering-day",
          type: "community",
          title: "Volunteering & Community Day",
          description:
            "Field volunteering campaigns on and off campus serving the local community.",
          date: "20 April 2026",
          location: "Alexandria – multiple locations",
        },
        {
          id: "ai-forum",
          type: "academic",
          title: "Student AI Forum",
          description:
            "Talks and workshops on AI applications across different disciplines.",
          date: "27 April 2026",
          location: "Faculty of CS – Auditorium",
        },
      ],
    },
    about: {
      title: "About the Union",
      subtitle:
        "The ANU Student Union is the official representative body for students, supporting activities and skills development.",
      aboutTitle: "Overview",
      aboutText:
        "The Union aims to create a supportive and inspiring campus environment through clubs, events, and services that enrich the student experience.",
      visionTitle: "Vision",
      visionText:
        "To be a leading model in student engagement, leadership development, and community service.",
      missionTitle: "Mission",
      missionText:
        "To empower students to lead their own initiatives and provide platforms for learning, creativity, and active participation on and off campus.",
      structureTitle: "Organizational Structure",
      structureText:
        "The Union consists of a President, Vice President, and secretaries of different committees such as cultural, scientific, sports, social, and digital development.",
      boardTitle: "Student Union Board",
      board: [
        { name: "Dr. Tamer Helmy", role: "Student Union Advisor", initials: "T" },
        { name: "Dr. Radwa", role: "Assistant Student Union Advisor", initials: "R" },
        { name: "Ahmed Hisham", role: "Union President", initials: "A" },
        { name: "Maya Gouda", role: "Vice President", initials: "M" },
        { name: "Ahmed Mohamed Barakat", role: "Student Housing Committee Secretary", initials: "A" },
        { name: "Ahmed Metwally", role: "Assistant Secretary, Student Housing Committee", initials: "A" },
        { name: "Ziad Mohamed", role: "Social & Trips Committee Secretary", initials: "Z" },
        { name: "Ahmed Ehab Abdel Moneim", role: "Assistant Secretary, Social & Trips Committee", initials: "A" },
        { name: "Ahmed Mohamed El-Sayed Gouda", role: "Sports Committee Secretary", initials: "A" },
        { name: "Osama Alla", role: "Assistant Secretary, Sports Committee", initials: "O" },
        { name: "Ziad Shallash", role: "Cultural Committee Secretary", initials: "Z" },
        { name: "Loay Ezzat Mohamed", role: "Assistant Secretary, Cultural Committee", initials: "L" },
        { name: "Marina Mounir Ibrahim", role: "Arts Committee Secretary", initials: "M" },
        { name: "Mohamed Tamer El-Serafi", role: "Assistant Secretary, Arts Committee", initials: "M" },
        { name: "Khaled Waleed Galoush", role: "Scientific Committee Secretary", initials: "K" },
        { name: "Abdelrahman Hassan", role: "Scouts Committee Secretary", initials: "A" },
        { name: "Radwa Reda Ahmed", role: "Assistant Secretary, Scouts Committee", initials: "R" },
      ],
    },
    clubs: {
      title: "Student Clubs & Activities",
      subtitle:
        "Choose a club and click «Join now» to register. Programming, AI, Media, and more.",
      join: "Join now",
      items: [
        {
          name: "Programming Club",
          description:
            "Hands‑on workshops and competitions to improve software development and problem‑solving skills.",
        },
        {
          name: "AI Club",
          description:
            "Events and meetups on machine learning, data analysis, and intelligent systems.",
        },
        {
          name: "Media Club",
          description:
            "Digital content production, event coverage, and media skills training.",
        },
        {
          name: "Business Club",
          description:
            "Entrepreneurship skills, business competitions, and talks with founders.",
        },
        {
          name: "Medical Club",
          description:
            "Educational and awareness activities for students in health‑related faculties.",
        },
        {
          name: "Community Service Club",
          description:
            "Volunteer initiatives, awareness campaigns, and field activities with local organizations.",
        },
      ],
    },
    sports: {
      title: "Sports Teams",
      subtitle: "University teams competing in various championships.",
      items: [
        {
          name: "Football Team",
          description:
            "Represents ANU in university and local tournaments with a professional training program.",
          achievements:
            "2nd place in the 2025 regional universities championship.",
        },
        {
          name: "Basketball Team",
          description:
            "A dynamic team competing in official leagues and campus sports days.",
          achievements:
            "Reached the semi‑finals of the universities’ basketball cup two seasons in a row.",
        },
        {
          name: "Handball Team",
          description:
            "Talented players from different faculties with weekly training sessions.",
          achievements:
            "Won several friendly matches and organized an internal faculty league.",
        },
        {
          name: "Volleyball Team",
          description:
            "Showcases teamwork and sportsmanship in tournaments and internal events.",
          achievements:
            "Hosted an internal tournament featuring more than 8 student teams.",
        },
        {
          name: "Esports Team",
          description:
            "Competitive team focused on major global esports titles.",
          achievements:
            "Achieved strong placements in national university esports tournaments.",
        },
      ],
    },
    gallery: {
      title: "Gallery",
      subtitle:
        "Highlights from ANU Student Union events and activities.",
      items: [
        { caption: "Book Fair trip in Cairo" },
        { caption: "Luxor & Aswan mid‑year trip" },
        { caption: "Student achievement in finswimming" },
        { caption: "Vocal and music auditions – Arts Committee" },
        { caption: "New Year celebration by the Union" },
        { caption: "Seasonal Union trips and activities" },
      ],
    },
    services: {
      title: "Student Services",
      subtitle:
        "One form for all requests: activity registration, complaint, suggestion, or event sign-up.",
      unified: { label: "What do you want to submit?" },
      common: {
        fullName: "Full name",
        studentId: "Student ID",
        faculty: "Faculty",
        submit: "Submit request",
        success:
          "Your request has been submitted successfully. We will contact you via your university email.",
      },
      activity: {
        title: "Activity Registration",
        desc: "Submit a request to organize a new student activity in collaboration with the Union.",
        activityTitle: "Activity title",
        details: "Activity description",
      },
      complaint: {
        title: "Submit a Complaint",
        desc: "Share your concerns so we can improve your experience.",
        details: "Complaint details",
      },
      suggestion: {
        title: "Submit a Suggestion",
        desc: "Your ideas help us improve student life at ANU.",
        details: "Suggestion text",
      },
      event: {
        title: "Event Registration",
        desc: "Register to attend Student Union events easily.",
        eventName: "Event name",
      },
      payments: {
        title: "Payments & Fees Department",
        subtitle:
          "Clear information about tuition fees, payment methods, and financial support in coordination with the university.",
        tuitionTitle: "Tuition fees & timelines",
        tuitionDesc:
          "View a summary of tuition fees, payment deadlines, and late penalties, with links to the official university policy.",
        tuitionBadge: "Link to official university site",
        onlineTitle: "Online payment portal",
        onlineDesc:
          "Use the university’s approved online payment portal to pay fees securely. An official link can be added here.",
        onlineBadge: "Secure online payment",
        supportTitle: "Financial support & inquiries",
        supportDesc:
          "Contact the Union team with questions about payment schedules, installment plans, or clarifying payment receipts.",
        supportBadge: "Student guidance & support",
      },
    },
    ai: {
      title: "Smart Assistant & Student Tools",
      subtitle:
        "AI‑powered features to support your studies, activities, and planning.",
      items: [
        {
          name: "Union Q&A Assistant",
          description:
            "Ask about events, clubs, sports teams, and services directly in the chatbot 🤖.",
        },
        {
          name: "Activity recommendations",
          description:
            "Tell the assistant your interests and get suggested clubs and activities that match you.",
        },
        {
          name: "Digital forms helper",
          description:
            "Ask how to submit a complaint, suggestion, or activity request and get clear step‑by‑step guidance.",
        },
        {
          name: "Upcoming events reminders",
          description:
            "Use the assistant to check what’s happening this week and plan your calendar.",
        },
      ],
    },
    faculties: {
      title: "Faculties & Programs at ANU",
      subtitle:
        "Explore the different faculties at Alexandria National University and how the Student Union supports each one.",
      items: [
        {
          name: "Faculty of Engineering",
          description:
            "Engineering programs with strong lab and project‑based learning; the Union supports engineering teams and competitions.",
        },
        {
          name: "Faculty of Computing & Data Science",
          description:
            "Majors in computer science, AI, and data analytics, with programming and AI clubs and regular hackathons.",
        },
        {
          name: "Faculty of Business",
          description:
            "Business administration, accounting, marketing, and entrepreneurship programs, plus activities around startups and simulations.",
        },
        {
          name: "Faculty of Digital Media",
          description:
            "Digital media and content production programs, with opportunities to cover university events and produce media projects.",
        },
        {
          name: "Faculty of Dentistry",
          description:
            "Dentistry program with advanced clinical labs; the Union supports health awareness and community outreach initiatives.",
        },
        {
          name: "Faculty of Medicine",
          description:
            "Medicine program with clinical training, research activities, and volunteering in medical and community campaigns.",
        },
      ],
    },
    contact: {
      title: "Contact Us",
      subtitle: "We’re happy to answer your questions and hear your feedback.",
      form: {
        name: "Full name",
        email: "Email address",
        subject: "Subject",
        message: "Message",
        send: "Send",
        success:
          "Your message has been received. We’ll get back to you as soon as possible.",
      },
      info: {
        email: "Email",
        phone: "Phone",
        location: "Location",
        locationValue: "Alexandria National University – Alexandria, Egypt",
      },
      mapHint:
        "An interactive map can be embedded here when map integration is available.",
    },
    footer: {
      text: "The ANU Student Union is the official voice of students, empowering them and supporting their projects and initiatives in an innovative campus environment.",
      linksTitle: "Quick links",
      contactTitle: "Contact info",
      copyright:
        "© All rights reserved – Alexandria National University Student Union",
      madeWith: "Designed with a modern UI supporting Arabic and English.",
    },
    chatbot: {
      title: "ANU Student Assistant",
      subtitle: "Ask about activities, events, clubs, teams, and services.",
      placeholder: "Type your question and press Enter to send...",
      disclaimer:
        "Direct connection to the Groq API. Please add your API key in script.js.",
      initial:
        "Hello! I am the smart assistant of the ANU Student Union. I can answer questions about activities, events, clubs, sports teams, and student services.",
      error:
        "An error occurred while contacting the assistant. Please try again later or check your connection settings.",
      missingKey:
        "The Groq API key is not configured yet. Please add your key in script.js.",
      statusOnline: "Online – ready to help with your questions",
      quickPromptsTitle: "Try asking about:",
      quickPrompts: [
        "What activities and clubs can I join this term?",
        "Which events are happening on campus this week?",
        "How do I register a new student activity?",
        "How can I get information about tuition fees and payment options?",
      ],
    },
    validation: {
      required: "This field is required.",
      email: "Please enter a valid email address.",
    },
  },
};

// ---------------------------
// Helpers
// ---------------------------

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return Array.from(document.querySelectorAll(selector));
}

const STORAGE_KEYS = {
  LANG: "anu_union_lang",
  THEME: "anu_union_theme",
};

function getCurrentLang() {
  return localStorage.getItem(STORAGE_KEYS.LANG) || "ar";
}

function setCurrentLang(lang) {
  localStorage.setItem(STORAGE_KEYS.LANG, lang);
}

function getCurrentTheme() {
  return localStorage.getItem(STORAGE_KEYS.THEME) || "light";
}

function setCurrentTheme(theme) {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

// ---------------------------
// Language system
// ---------------------------

function applyLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const select = $("#language-select");
  if (select) select.value = lang;

  // Map of flat keys to values
  const flatMap = {};
  function flatten(obj, prefix = "") {
    Object.entries(obj).forEach(([key, value]) => {
      const newKey = prefix ? `${prefix}.${key}` : key;
      if (typeof value === "string") {
        flatMap[newKey] = value;
      } else if (Array.isArray(value)) {
        value.forEach((item, index) => {
          if (typeof item === "string") {
            flatMap[`${newKey}.${index}`] = item;
          } else if (typeof item === "object" && item !== null) {
            Object.entries(item).forEach(([nestedKey, nestedValue]) => {
              if (typeof nestedValue === "string") {
                flatMap[`${newKey}.${index}.${nestedKey}`] = nestedValue;
              }
            });
          }
        });
      } else if (typeof value === "object" && value !== null) {
        flatten(value, newKey);
      }
    });
  }
  flatten(t);

  // Apply text
  $all("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (flatMap[key]) {
      el.textContent = flatMap[key];
    }
  });

  // Apply placeholders
  $all("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (flatMap[key]) {
      el.placeholder = flatMap[key];
    }
  });

  // Rebuild dynamic lists that depend on language
  buildAnnouncements(t);
  buildEvents(t);
  buildBoard(t);
  buildClubs(t);
  buildSports(t);
  buildFaculties(t);
  updateGalleryCaptions(t);
  buildChatQuickPrompts(t);
  buildAiFeatures(t);
  updateUnifiedFormDesc();

  // Initial chatbot message
  if (!chatState.hasInitialMessage && chatElements.messagesEl) {
    chatState.hasInitialMessage = true;
    addChatMessage("assistant", t.chatbot.initial, lang);
  }
}

// ---------------------------
// DOMContentLoaded
// ---------------------------

let chatElements = {};
let chatState = {
  loading: false,
  hasInitialMessage: false,
};

document.addEventListener("DOMContentLoaded", () => {
  const lang = getCurrentLang();
  const theme = getCurrentTheme();

  if (theme === "dark") {
    document.body.classList.add("dark");
  }

  // Cache important elements
  chatElements = {
    toggleBtn: $("#chatbot-toggle"),
    panel: $("#chatbot"),
    closeBtn: $("#chatbot-close"),
    messagesEl: $("#chatbot-messages"),
    inputEl: $("#chatbot-input"),
    sendBtn: $("#chatbot-send"),
  };

  // Use emoji icon for chatbot toggle (Emoji Bot)
  if (chatElements.toggleBtn) {
    chatElements.toggleBtn.textContent = "🤖";
    chatElements.toggleBtn.setAttribute("aria-label", "Emoji Bot");
  }

  setupNavbar();
  setupScrollProgress();
  setupBackToTop();
  setupThemeToggle();
  setupLanguageSwitcher();
  setupRevealAnimations();
  setupCounters();
  setupEventsFilters();
  setupGallery();
  setupUnifiedForm();
  setupContactForm();
  setupChatbot();

  // Load gallery images & descriptions from generated JSON
  loadGalleryData();
  // Load local image list for section thumbnails
  loadSiteImages();

  // Apply initial language (also builds dynamic content)
  applyLanguage(lang);
});

// ---------------------------
// Navbar & scrolling
// ---------------------------

function setupNavbar() {
  const navbar = $("#navbar");
  const hamburger = $("#hamburger");
  const navLinks = $("#nav-links");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("open");
    });

    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName.toLowerCase() === "a") {
        hamburger.classList.remove("active");
        navLinks.classList.remove("open");
      }
    });
  }
}

function setupScrollProgress() {
  const bar = document.querySelector(".scroll-progress-bar");
  if (!bar) return;

  function update() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", update);
  update();
}

function setupBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ---------------------------
// Theme
// ---------------------------

function setupThemeToggle() {
  const toggle = $("#theme-toggle");
  if (!toggle) return;

  const applyIcon = () => {
    const isDark = document.body.classList.contains("dark");
    // Emoji-only dark mode toggle
    toggle.textContent = isDark ? "☀️" : "🌙";
  };

  applyIcon();

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    setCurrentTheme(document.body.classList.contains("dark") ? "dark" : "light");
    applyIcon();
  });
}

// ---------------------------
// Language switcher
// ---------------------------

function setupLanguageSwitcher() {
  const select = $("#language-select");
  if (!select) return;

  select.value = getCurrentLang();

  select.addEventListener("change", () => {
    const newLang = select.value === "en" ? "en" : "ar";
    setCurrentLang(newLang);
    applyLanguage(newLang);
  });
}

// ---------------------------
// Reveal animations
// ---------------------------

function setupRevealAnimations() {
  const sections = $all(".section");
  sections.forEach((s) => s.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

// ---------------------------
// Counters
// ---------------------------

function setupCounters() {
  const counters = $all("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateCounter(el, parseInt(el.dataset.counter, 10) || 0);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

function animateCounter(el, target) {
  let start = 0;
  const duration = 1200;
  const startTime = performance.now();

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * target);
    el.textContent = value.toLocaleString(getCurrentLang() === "ar" ? "ar-EG" : "en-US");
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

// ---------------------------
// Build dynamic content
// ---------------------------

let galleryData = [];
let siteImages = [];

async function loadGalleryData() {
  try {
    const res = await fetch("assets/facebook_gallery.json", { cache: "no-cache" });
    if (!res.ok) {
      return;
    }
    const data = await res.json();
    if (Array.isArray(data)) {
      galleryData = data;
      buildGalleryGrid();
    }
  } catch (err) {
    console.error("Failed to load gallery data", err);
  }
}

async function loadSiteImages() {
  try {
    const res = await fetch("assets/site_images.json", { cache: "no-cache" });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data)) {
      siteImages = data.filter((x) => typeof x === "string" && x.trim().length);
      applyHeroMediaImages();
    }
  } catch (err) {
    console.error("Failed to load site images", err);
  }
}

function pickSiteImage(index, fallback = "") {
  if (!siteImages.length) return fallback;
  const safeIndex = Math.abs(index) % siteImages.length;
  return siteImages[safeIndex] || fallback;
}

function applyHeroMediaImages() {
  const tiles = $all(".hero-media-tile");
  if (!tiles.length) return;
  tiles.forEach((tile, idx) => {
    const url = pickSiteImage(idx);
    if (!url) return;
    tile.style.backgroundImage = `url('${url}')`;
    tile.style.backgroundSize = "cover";
    tile.style.backgroundPosition = "center";
    tile.style.color = "#f9fafb";
  });
}

function buildGalleryGrid() {
  const grid = $("#gallery-grid");
  if (!grid || !galleryData.length) return;

  grid.innerHTML = "";

  galleryData.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "gallery-item";
    card.setAttribute("data-gallery-index", String(index));
    card.setAttribute("data-type", item.type || "image");

    const img = document.createElement("div");
    img.className = "gallery-img";
    if (!item.type || item.type === "image") {
      img.style.backgroundImage = `url('${item.src}')`;
    } else if (item.type === "video") {
      img.classList.add("gallery-video");
      img.innerHTML = '<span class="gallery-video-icon"><i class="fa-solid fa-play"></i></span>';
    }

    const caption = document.createElement("div");
    caption.className = "gallery-caption";
    caption.textContent =
      item.alt ||
      (translations[getCurrentLang()]?.gallery?.items?.[index]?.caption ?? "");

    card.appendChild(img);
    card.appendChild(caption);
    grid.appendChild(card);
  });
}

function buildAnnouncements(t) {
  const container = $("#announcements-list");
  if (!container) return;
  container.innerHTML = "";

  t.announcements.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <h3 class="card-title">${item.title}</h3>
      </div>
      <p class="card-description">${item.description}</p>
      <div class="card-footer">
        <span class="card-meta"><i class="fa-regular fa-calendar"></i> ${item.date}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

let allEventsCache = [];

function buildEvents(t) {
  const container = $("#events-list");
  if (!container) return;

  allEventsCache = t.events.items.map((e) => ({ ...e }));
  renderFilteredEvents();
}

function renderFilteredEvents() {
  const container = $("#events-list");
  if (!container) return;

  const lang = getCurrentLang();
  const t = translations[lang];
  const searchInput = $("#event-search");
  const filterSelect = $("#event-filter");
  const searchTerm = (searchInput?.value || "").toLowerCase();
  const filter = filterSelect?.value || "all";

  const filtered = allEventsCache.filter((event) => {
    const matchesFilter = filter === "all" || event.type === filter;
    const text =
      (event.title || "") +
      " " +
      (event.description || "") +
      " " +
      (event.location || "");
    const matchesSearch = text.toLowerCase().includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  container.innerHTML = "";

  filtered.forEach((event, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    const imgUrl = pickSiteImage(idx);
    card.innerHTML = `
      <div class="event-image" style="${imgUrl ? `background-image:url('${imgUrl}')` : ""}"></div>
      <div class="card-header">
        <h3 class="card-title">${event.title}</h3>
        <span class="badge">${mapEventType(event.type, t)}</span>
      </div>
      <p class="card-description">${event.description}</p>
      <div class="card-footer">
        <div class="card-meta">
          <i class="fa-regular fa-calendar"></i> ${event.date}
        </div>
        <div class="event-location">
          <i class="fa-solid fa-location-dot"></i> ${event.location}
        </div>
        <div style="margin-top:8px; display:flex; justify-content:flex-end;">
          <button class="btn primary btn-register-event" data-event-id="${event.id}">
            ${t.events.register}
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function mapEventType(type, t) {
  switch (type) {
    case "academic":
      return t.events.filterAcademic;
    case "cultural":
      return t.events.filterCultural;
    case "sports":
      return t.events.filterSports;
    case "community":
      return t.events.filterCommunity;
    default:
      return t.events.filterAll;
  }
}

function setupEventsFilters() {
  const searchInput = $("#event-search");
  const filterSelect = $("#event-filter");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderFilteredEvents();
    });
  }

  if (filterSelect) {
    filterSelect.addEventListener("change", () => {
      renderFilteredEvents();
    });
  }

  // Delegate register buttons (no backend, just a UX flow)
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.classList.contains("btn-register-event")) {
      const eventId = target.getAttribute("data-event-id");
      const lang = getCurrentLang();
      const t = translations[lang];
      const event = allEventsCache.find((ev) => ev.id === eventId);
      const input = $("#svc-event-name");
      if (event && input) {
        input.value = event.title;
        document
          .querySelector("#services")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      alert(
        lang === "ar"
          ? "تم تعبئة نموذج التسجيل بالفعالية المختارة. برجاء استكمال البيانات وإرسال الطلب."
          : "The registration form has been filled with the selected event. Please complete your details and submit."
      );
    }
  });
}

function buildBoard(t) {
  const container = $("#board-list");
  if (!container) return;
  container.innerHTML = "";

  t.about.board.forEach((member) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <div style="display:flex; gap:10px; align-items:center;">
          <div class="card-avatar">${member.initials}</div>
          <div>
            <div class="card-title">${member.name}</div>
            <div class="board-role">${member.role}</div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function buildClubs(t) {
  const container = $("#clubs-list");
  if (!container) return;
  container.innerHTML = "";

  t.clubs.items.forEach((club, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    const imgUrl = pickSiteImage(100 + idx);
    card.innerHTML = `
      <div class="club-logo" style="${imgUrl ? `background-image:url('${imgUrl}')` : ""}"></div>
      <div class="card-header">
        <h3 class="card-title">${club.name}</h3>
      </div>
      <p class="card-description">${club.description}</p>
      <div class="card-footer" style="display:flex; justify-content:flex-end;">
        <button class="btn secondary btn-join-club">${t.clubs.join}</button>
      </div>
    `;
    container.appendChild(card);
  });

  container.addEventListener("click", (e) => {
    const lang = getCurrentLang();
    if (e.target && e.target.classList.contains("btn-join-club")) {
      alert(
        lang === "ar"
          ? "شكراً لاهتمامك! سيتم قريباً إضافة نموذج تسجيل إلكتروني خاص بالأندية."
          : "Thanks for your interest! An online registration form for clubs will be available soon."
      );
    }
  });
}

function buildSports(t) {
  const container = $("#sports-list");
  if (!container) return;
  container.innerHTML = "";

  t.sports.items.forEach((team, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    const imgUrl = pickSiteImage(200 + idx);
    card.innerHTML = `
      <div class="team-photo" style="${imgUrl ? `background-image:url('${imgUrl}')` : ""}"></div>
      <div class="card-header">
        <h3 class="card-title">${team.name}</h3>
      </div>
      <p class="card-description">${team.description}</p>
      <p class="achievements">${team.achievements}</p>
    `;
    container.appendChild(card);
  });
}

function buildAiFeatures(t) {
  const container = $("#ai-features-list");
  if (!container) return;
  container.innerHTML = "";

  const items = t.ai?.items || [];
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-header">
        <h3 class="card-title">${item.name}</h3>
      </div>
      <p class="card-description">${item.description}</p>
    `;
    container.appendChild(card);
  });
}

function buildFaculties(t) {
  const container = $("#faculties-list");
  if (!container) return;
  container.innerHTML = "";

  const items = t.faculties?.items || [];
  items.forEach((faculty) => {
    const card = document.createElement("article");
    card.className = "card faculty-card";
    card.innerHTML = `
      <div class="card-header">
        <div style="display:flex; gap:10px; align-items:center;">
          <div class="faculty-icon"></div>
          <div>
            <h3 class="card-title">${faculty.name}</h3>
          </div>
        </div>
      </div>
      <p class="card-description">${faculty.description}</p>
    `;
    container.appendChild(card);
  });
}

function updateGalleryCaptions(t) {
  // If we already have real gallery data from Facebook, keep those captions.
  if (galleryData.length) return;

  const items = t.gallery.items;
  $all("#gallery-grid .gallery-item").forEach((el, index) => {
    const captionEl = el.querySelector(".gallery-caption");
    if (captionEl && items[index]) {
      captionEl.textContent = items[index].caption;
    }
  });
}

// ---------------------------
// Chatbot quick prompts
// ---------------------------

function buildChatQuickPrompts(t) {
  const container = $("#chatbot-quick-prompts");
  if (!container) return;

  container.innerHTML = "";

  const prompts = t.chatbot.quickPrompts || [];
  if (!prompts.length) return;

  prompts.forEach((prompt) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chatbot-chip";
    chip.textContent = prompt;
    chip.addEventListener("click", () => {
      const { inputEl } = chatElements;
      if (!inputEl) return;
      inputEl.value = prompt;
      inputEl.focus();
    });
    container.appendChild(chip);
  });
}

// ---------------------------
// Gallery / Lightbox
// ---------------------------

function setupGallery() {
  const grid = $("#gallery-grid");
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxClose = $("#lightbox-close");

  if (!grid || !lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) {
    return;
  }

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (!item) return;

    const index = parseInt(item.getAttribute("data-gallery-index") || "0", 10);
    const galleryItem = galleryData[index];

    if (!galleryItem) return;

    lightboxImg.classList.remove("placeholder-img");
    // Reset previous content / styles
    lightboxImg.style.backgroundImage = "";
    lightboxImg.innerHTML = "";

    if (galleryItem.type === "video") {
      const videoEl = document.createElement("video");
      videoEl.src = galleryItem.src;
      videoEl.controls = true;
      videoEl.autoplay = true;
      videoEl.style.maxWidth = "100%";
      videoEl.style.maxHeight = "70vh";
      lightboxImg.appendChild(videoEl);
    } else {
      lightboxImg.style.backgroundImage = `url('${galleryItem.src}')`;
    }

    lightboxCaption.textContent = galleryItem.alt || "";
    lightbox.classList.add("open");
  });

  function close() {
    lightbox.classList.remove("open");
  }

  lightboxClose.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      close();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      close();
    }
  });
}

// ---------------------------
// Unified service form
// ---------------------------

function updateUnifiedFormDesc() {
  const form = $("#unified-service-form");
  if (!form) return;
  const type = form.querySelector('input[name="service-type"]:checked')?.value || "activity";
  const descEl = $("#form-type-desc");
  const descKeys = {
    activity: "services.activity.desc",
    complaint: "services.complaint.desc",
    suggestion: "services.suggestion.desc",
    event: "services.event.desc",
  };
  const t = translations[getCurrentLang()];
  const val = (descKeys[type] || "").split(".").reduce((o, k) => (o != null ? o[k] : undefined), t);
  if (descEl) descEl.textContent = typeof val === "string" ? val : "";
}

function setupUnifiedForm() {
  const form = $("#unified-service-form");
  if (!form) return;

  const typeRadios = form.querySelectorAll('input[name="service-type"]');
  const descEl = $("#form-type-desc");
  const groups = {
    activity: [$("#group-activity"), $("#group-activity-details")],
    complaint: [$("#group-complaint")],
    suggestion: [$("#group-suggestion")],
    event: [$("#group-event")],
  };

  const descKeys = {
    activity: "services.activity.desc",
    complaint: "services.complaint.desc",
    suggestion: "services.suggestion.desc",
    event: "services.event.desc",
  };

  function showGroup(type) {
    Object.keys(groups).forEach((k) => {
      groups[k].forEach((el) => {
        if (el) el.style.display = k === type ? "flex" : "none";
      });
    });
  }

  function setDesc(type) {
    const t = translations[getCurrentLang()];
    const key = descKeys[type];
    const val = key.split(".").reduce((o, k) => o?.[k], t);
    if (descEl) descEl.textContent = val || "";
  }

  function updateForType(type) {
    showGroup(type);
    setDesc(type);
  }

  typeRadios.forEach((radio) => {
    radio.addEventListener("change", () => updateForType(radio.value));
  });

  const first = form.querySelector('input[name="service-type"][value="activity"]');
  if (first) {
    first.checked = true;
    updateForType("activity");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = form.querySelector('input[name="service-type"]:checked')?.value || "activity";
    const extraIds = type === "activity" ? ["#svc-activity-title", "#svc-activity-details"] : type === "complaint" ? ["#svc-complaint-details"] : type === "suggestion" ? ["#svc-suggestion-details"] : ["#svc-event-name"];
    extraIds.forEach((id) => {
      const el = $(id);
      if (el) el.setAttribute("required", "required");
    });
    const isValid = validateForm(form);
    extraIds.forEach((id) => {
      const el = $(id);
      if (el) el.removeAttribute("required");
    });
    const successEl = $("#unified-form-success");
    const t = translations[getCurrentLang()];
    if (successEl) successEl.textContent = isValid ? t.services.common.success : "";
    if (isValid) {
      form.reset();
      updateForType(type);
    }
  });
}

function validateForm(form) {
  const lang = getCurrentLang();
  const t = translations[lang];
  let valid = true;

  const fields = form.querySelectorAll("input[required], textarea[required]");
  fields.forEach((field) => {
    const errorEl = field.nextElementSibling?.classList.contains("error-message")
      ? field.nextElementSibling
      : null;
    let msg = "";
    if (!field.value.trim()) {
      msg = t.validation.required;
      valid = false;
    } else if (field.type === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        msg = t.validation.email;
        valid = false;
      }
    }
    if (errorEl) {
      errorEl.textContent = msg;
    }
  });

  return valid;
}

// ---------------------------
// Contact form
// ---------------------------

function setupContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = getCurrentLang();
    const t = translations[lang];
    const isValid = validateForm(form);
    const successEl = form.querySelector(".form-success");
    if (successEl) {
      successEl.textContent = isValid ? t.contact.form.success : "";
    }
    if (isValid) {
      form.reset();
    }
  });
}

// ---------------------------
// Chatbot
// ---------------------------

function setupChatbot() {
  const { toggleBtn, panel, closeBtn, messagesEl, inputEl, sendBtn } =
    chatElements;
  if (!toggleBtn || !panel || !closeBtn || !messagesEl || !inputEl || !sendBtn) {
    return;
  }

  const toggle = () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      inputEl.focus();
    }
  };

  toggleBtn.addEventListener("click", toggle);
  closeBtn.addEventListener("click", () => {
    panel.classList.remove("open");
  });

  sendBtn.addEventListener("click", () => handleChatSubmit());

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleChatSubmit();
    }
  });
}

function handleChatSubmit() {
  const { inputEl } = chatElements;
  if (!inputEl) return;

  const content = inputEl.value.trim();
  if (!content || chatState.loading) return;

  const lang = getCurrentLang();
  const t = translations[lang];

  addChatMessage("user", content, lang);
  inputEl.value = "";

  if (!GROQ_API_KEY || GROQ_API_KEY === "YOUR_GROQ_API_KEY_HERE") {
    addChatMessage("assistant", t.chatbot.missingKey, lang);
    return;
  }

  callGroqChat(content, lang).catch((err) => {
    console.error(err);
    addChatMessage("assistant", t.chatbot.error, lang);
  });
}

function addChatMessage(role, text, lang) {
  const { messagesEl } = chatElements;
  if (!messagesEl) return;

  const wrapper = document.createElement("div");
  wrapper.className = `chat-message ${role}`;

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.textContent = text;

  const meta = document.createElement("div");
  meta.className = "chat-meta";
  const now = new Date();
  meta.textContent = now.toLocaleTimeString(
    lang === "ar" ? "ar-EG" : "en-US",
    { hour: "2-digit", minute: "2-digit" }
  );

  wrapper.appendChild(bubble);
  wrapper.appendChild(meta);
  messagesEl.appendChild(wrapper);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addLoadingMessage() {
  const { messagesEl } = chatElements;
  if (!messagesEl) return null;

  const wrapper = document.createElement("div");
  wrapper.className = "chat-message assistant";

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.innerHTML =
    '<div class="chat-loading"><span></span><span></span><span></span></div>';

  wrapper.appendChild(bubble);
  messagesEl.appendChild(wrapper);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return wrapper;
}

async function callGroqChat(userMessage, lang) {
  chatState.loading = true;
  const loadingEl = addLoadingMessage();

  const systemPrompt =
    lang === "ar"
      ? "أنت مساعد ذكي لاتحاد طلاب جامعة الإسكندرية الأهلية. أجب باختصار وبأسلوب ودود عن أسئلة تخص الأنشطة، الفعاليات، الأندية، الفرق الرياضية، وخدمات الطلاب فقط. إذا كان السؤال خارج هذا النطاق، فقم بتوجيه الطالب للاتصال بإدارة الجامعة أو زيارة الموقع الرسمي للجامعة."
      : "You are a helpful assistant for the Alexandria National University Student Union. Answer briefly and in a friendly tone about activities, events, clubs, sports teams, and student services only. If the question is outside this scope, direct the student to contact university administration or visit the official university website.";

  const body = {
    model: GROQ_MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ],
    temperature: 0.3,
  };

  const res = await fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error("Groq API error");
  }

  const data = await res.json();
  const text =
    data.choices?.[0]?.message?.content ||
    (lang === "ar"
      ? "لم أتمكن من فهم السؤال تماماً، حاول صياغته بطريقة أخرى من فضلك."
      : "I could not fully understand your question. Please try rephrasing it.");

  if (loadingEl && loadingEl.parentNode) {
    loadingEl.parentNode.removeChild(loadingEl);
  }

  addChatMessage("assistant", text, lang);
  chatState.loading = false;
}

