const translations = {
  EN: {
    home: "Home",
    service: "Services",
    about: "About Us",
    connect: "Contact Us",
    news: "News",
    getStarted: "Get Started",
    viewServices: "View Services",
    clientsSay: "What Our Clients Say",
    ourServicesTitle: "Our Services",

    // ✅ Services Section (Home Page)
    services: [
      {
        title: "Website Design",
        text: "We design modern, responsive, and visually appealing websites tailored to your business needs.",
      },
      {
        title: "Web Development",
        text: "We build high-performance web applications using the latest technologies and frameworks.",
      },
      {
        title: "Mobile App Development",
        text: "We develop cross-platform mobile apps that provide seamless user experiences on all devices.",
      },
    ],

    // ✅ Prices Section
    pricesTitle: "Our Prices",
    pricesSubtitle: "Choose the plan that best fits your needs",
    prices: [
      {
        title: "Basic",
        price: "$19/month",
        features: ["Up to 3 Pages", "Basic SEO", "Standard Support"],
      },
      {
        title: "Standard",
        price: "$49/month",
        features: [
          "Up to 10 Pages",
          "Advanced SEO",
          "Priority Support",
          "Hosting Setup",
        ],
      },
      {
        title: "Premium",
        price: "$99/month",
        features: [
          "Unlimited Pages",
          "Full SEO Optimization",
          "24/7 Support",
          "Custom Features",
        ],
      },
    ],

    // ✅ FAQ Section
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        question: "What services does Distance provide?",
        answer:
          "Distance offers complete web and software solutions including website design, development, hosting, and maintenance.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "The time depends on the complexity of your project, but most websites are completed within 2–4 weeks.",
      },
      {
        question: "Do you offer technical support after delivery?",
        answer:
          "Yes, we provide ongoing technical support and maintenance to ensure your website runs smoothly.",
      },
      {
        question: "Can you customize a website according to my needs?",
        answer:
          "Absolutely! Every website we build is tailored to meet each client’s specific goals and brand identity.",
      },
      {
        question: "Do you build mobile applications?",
        answer:
          "Yes, we develop both Android and iOS mobile apps using modern frameworks for top performance.",
      },
    ],

    // ✅ Services Page (full)
    servicesPageTitle: "Our Services",
    servicesPageDescription:
      "At Distance, we provide end-to-end digital solutions — from web design and development to cloud services — helping you elevate your online presence and grow your business.",

    servicesPageCards: [
      {
        title: "Website Design",
        text: "We design modern, responsive, and visually engaging websites that represent your brand beautifully.",
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Web Development",
        text: "We build fast, secure, and scalable web applications using the latest technologies like React and Node.js.",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "SEO Optimization",
        text: "Enhance your online visibility with our powerful SEO strategies and analytics insights.",
        image:
          "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "App Development",
        text: "We develop high-performance mobile apps for Android and iOS tailored to your goals.",
        image:
          "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Cloud & Hosting",
        text: "We offer optimized hosting solutions, cloud deployment, and maintenance 24/7.",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "Technical Support & Maintenance",
        text: "Our support team ensures your website or app stays secure and up-to-date.",
        image:
          "https://images.unsplash.com/photo-1581091215367-59ab6cda69a2?auto=format&fit=crop&w=800&q=80",
      },
    ],

    // ✅ Extra section below cards
    servicesExtraSection: {
      title: "Why Choose Distance?",
      text: "We are more than just a software agency — we are your digital partner. Our goal is to transform your ideas into innovative solutions that deliver measurable results. From custom-built websites to advanced web applications, we focus on performance, creativity, and user experience.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    },
  },

  // 🌙 Arabic
  AR: {
    home: "الرئيسية",
    service: "الخدمات",
    about: "من نحن",
    connect: "اتصل بنا",
    news: "الأخبار",
    getStarted: "ابدأ الآن",
    viewServices: "عرض الخدمات",
    clientsSay: "ماذا يقول عملاؤنا",
    ourServicesTitle: "خدماتنا",

    services: [
      {
        title: "تصميم المواقع",
        text: "نصمم مواقع ويب حديثة وسريعة الاستجابة وجذابة بصريًا تناسب احتياجات عملك.",
      },
      {
        title: "تطوير الويب",
        text: "نقوم ببناء تطبيقات ويب عالية الأداء باستخدام أحدث التقنيات والأطر البرمجية.",
      },
      {
        title: "تطوير تطبيقات الموبايل",
        text: "نطور تطبيقات موبايل تعمل على جميع الأجهزة لتجربة استخدام سلسة ومميزة.",
      },
    ],

    pricesTitle: "أسعارنا",
    pricesSubtitle: "اختر الخطة التي تناسب احتياجاتك",
    prices: [
      {
        title: "الأساسية",
        price: "$19/شهر",
        features: ["حتى 3 صفحات", "تحسين أساسي لمحركات البحث", "دعم قياسي"],
      },
      {
        title: "المتوسطة",
        price: "$49/شهر",
        features: [
          "حتى 10 صفحات",
          "تحسين متقدم لمحركات البحث",
          "دعم أولوية",
          "إعداد الاستضافة",
        ],
      },
      {
        title: "المميزة",
        price: "$99/شهر",
        features: [
          "صفحات غير محدودة",
          "تحسين كامل لمحركات البحث",
          "دعم على مدار الساعة",
          "ميزات مخصصة",
        ],
      },
    ],

    faqTitle: "الأسئلة الشائعة",
    faqs: [
      {
        question: "ما هي الخدمات التي تقدمها Distance؟",
        answer:
          "تقدم Distance حلولًا برمجية متكاملة تشمل تصميم وتطوير المواقع الإلكترونية، الاستضافة، والصيانة.",
      },
      {
        question: "كم يستغرق بناء موقع إلكتروني؟",
        answer:
          "يعتمد الوقت على حجم وتعقيد المشروع، لكن عادة ما يتم تسليم المواقع خلال 2 إلى 4 أسابيع.",
      },
      {
        question: "هل تقدمون دعمًا فنيًا بعد التسليم؟",
        answer:
          "نعم، نقدم دعمًا فنيًا مستمرًا وصيانة لضمان عمل موقعك بكفاءة عالية.",
      },
      {
        question: "هل يمكن تخصيص الموقع حسب احتياجاتي؟",
        answer:
          "بالتأكيد! نقوم بتخصيص كل موقع وفقًا لأهداف ومتطلبات كل عميل على حدة.",
      },
      {
        question: "هل تقومون بتطوير تطبيقات موبايل؟",
        answer:
          "نعم، نقوم بتطوير تطبيقات للأندرويد وiOS باستخدام أحدث التقنيات لتحقيق أداء متميز.",
      },
    ],

    servicesPageTitle: "خدماتنا",
    servicesPageDescription:
      "في Distance، نقدم حلولًا رقمية متكاملة — من تصميم وتطوير المواقع إلى خدمات السحابة — لمساعدتك على تعزيز وجودك الرقمي وتنمية أعمالك.",

    servicesPageCards: [
      {
        title: "تصميم المواقع",
        text: "نصمم مواقع ويب حديثة وسريعة الاستجابة وجذابة بصريًا تعكس هوية علامتك التجارية.",
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "تطوير الويب",
        text: "نطور تطبيقات ويب قوية وآمنة باستخدام أحدث التقنيات مثل React و Node.js.",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "تحسين محركات البحث",
        text: "نُعزز ظهورك في نتائج البحث عبر استراتيجيات SEO متقدمة وتحليلات دقيقة.",
        image:
          "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "تطوير التطبيقات",
        text: "نقوم بتطوير تطبيقات موبايل عالية الأداء لأنظمة Android و iOS بما يناسب احتياجاتك.",
        image:
          "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "الاستضافة والسحابة",
        text: "نقدم حلول استضافة سحابية آمنة وسريعة لضمان عمل موقعك على مدار الساعة.",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      },
      {
        title: "الدعم الفني والصيانة",
        text: "فريقنا يقدم دعمًا فنيًا مستمرًا وصيانة لضمان الأداء المثالي لموقعك.",
        image:
          "https://images.unsplash.com/photo-1581091215367-59ab6cda69a2?auto=format&fit=crop&w=800&q=80",
      },
    ],

    servicesExtraSection: {
      title: "لماذا تختار Distance؟",
      text: "نحن أكثر من مجرد شركة برمجيات — نحن شريكك الرقمي. هدفنا هو تحويل أفكارك إلى حلول مبتكرة تحقق نتائج ملموسة. من تصميم المواقع إلى تطوير التطبيقات المتقدمة، نركز على الأداء والإبداع وتجربة المستخدم.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    },
  },
};

export default translations;
