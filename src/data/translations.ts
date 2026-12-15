export type Language = 'en' | 'ta';

export interface TranslationContent {
  meta: {
    siteName: string;
    tagline: string;
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    servicesTitle: string;
    portfolioTitle: string;
    pricingTitle: string;
    contactTitle: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    pricing: string;
    contact: string;
    getQuote: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    categoryLabel: string;
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    visualCaption: string;
    visualTitle: string;
    visualModules: {
      label: string;
      detail: string;
    }[];
  };
  trustHighlights: {
    items: {
      title: string;
      description: string;
    }[];
  };
  homeServices: {
    eyebrow: string;
    title: string;
    subtitle: string;
    learnMore: string;
    cards: {
      id: string;
      title: string;
      description: string;
      anchor: string;
    }[];
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  featuredProjects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  ctaBanner: {
    headline: string;
    subtitle: string;
    button: string;
    whatsappButton: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro1: string;
    intro2: string;
    servingLabel: string;
    servingItems: string[];
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    approachTitle: string;
    approachText: string;
    techTitle: string;
    techSubtitle: string;
    techItems: {
      name: string;
      role: string;
    }[];
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scopeNote: string;
    requestQuote: string;
    categories: {
      id: string;
      number: string;
      title: string;
      description: string;
      items: {
        name: string;
        detail: string;
      }[];
    }[];
  };
  portfolioPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    conceptNotice: string;
    filters: {
      all: string;
      websites: string;
      webapps: string;
      management: string;
    };
    keyFeaturesLabel: string;
    viewDetails: string;
    liveDemo: string;
    demoUnavailableNote: string;
    targetLabel: string;
    stackLabel: string;
    requestSimilar: string;
    closeModal: string;
  };
  pricingPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    startingAt: string;
    disclaimer: string;
    exclusionNote: string;
    requestCustomQuote: string;
    selectPackageCta: string;
    packages: {
      id: string;
      name: string;
      price: string;
      summary: string;
      highlighted: boolean;
      features: string[];
    }[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directChannelsTitle: string;
    directChannelsNote: string;
    regionsLabel: string;
    regionsValue: string;
    languagesLabel: string;
    languagesValue: string;
    emailLabel: string;
    emailNotConfigured: string;
    whatsappLabel: string;
    whatsappAction: string;
    whatsappConfigHint: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      whatsapp: string;
      whatsappPlaceholder: string;
      country: string;
      countryPlaceholder: string;
      businessType: string;
      businessTypePlaceholder: string;
      service: string;
      servicePlaceholder: string;
      budget: string;
      budgetPlaceholder: string;
      description: string;
      descriptionPlaceholder: string;
      honeypotLabel: string;
    };
    serviceOptions: {
      value: string;
      label: string;
    }[];
    budgetOptions: {
      value: string;
      label: string;
    }[];
    submitButton: string;
    submittingButton: string;
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      whatsappRequired: string;
      countryRequired: string;
      businessTypeRequired: string;
      serviceRequired: string;
      budgetRequired: string;
      descriptionRequired: string;
      descriptionTooShort: string;
    };
    feedback: {
      backendSuccessTitle: string;
      backendSuccessText: string;
      backendErrorTitle: string;
      backendErrorText: string;
      whatsappFallbackTitle: string;
      whatsappFallbackText: string;
      sendViaWhatsApp: string;
      copySummary: string;
      copiedConfirmation: string;
      editForm: string;
    };
  };
  whatsapp: {
    floatingLabel: string;
    defaultMessage: string;
    serviceMessagePrefix: string;
  };
  footer: {
    tagline: string;
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    regionsNote: string;
    languageLabel: string;
    socialTitle: string;
    socialConfigNote: string;
    copyrightPrefix: string;
    copyrightSuffix: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    meta: {
      siteName: 'DigiFlow Solutions',
      tagline: 'Smart Digital Solutions. Simplifying Your Business.',
      homeTitle: 'DigiFlow Solutions – Smart Digital Solutions. Simplifying Your Business.',
      homeDescription:
        'Custom websites, web applications, business management systems, and AI-powered digital automation built for Sri Lankan and international organizations.',
      aboutTitle: 'About Us – DigiFlow Solutions',
      servicesTitle: 'Services – DigiFlow Solutions',
      portfolioTitle: 'Portfolio – DigiFlow Solutions',
      pricingTitle: 'Pricing – DigiFlow Solutions',
      contactTitle: 'Contact & Project Enquiry – DigiFlow Solutions',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      pricing: 'Pricing',
      contact: 'Contact',
      getQuote: 'Get a Quote',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      categoryLabel: 'AI-Powered Web Development & Digital Solutions · Sri Lanka & International',
      headline: 'Transform Your Business with Smart Digital Solutions.',
      subheading:
        'We design and develop professional websites and powerful web applications that simplify business operations and help your business grow.',
      primaryCta: 'Start Your Project',
      secondaryCta: 'Explore Our Work',
      visualCaption: 'Solution Architecture',
      visualTitle: 'Built for Operational Clarity',
      visualModules: [
        {
          label: 'Web Platforms',
          detail: 'Responsive business, hospitality, and corporate sites',
        },
        {
          label: 'Management Systems',
          detail: 'Inventory, student records, billing, and finance dashboards',
        },
        {
          label: 'Digital Automation',
          detail: 'Structured workflows and AI-assisted business processes',
        },
      ],
    },
    trustHighlights: {
      items: [
        {
          title: 'Custom-Built Solutions',
          description: 'Designed around your specific workflows rather than rigid generic templates.',
        },
        {
          title: 'Mobile-Friendly Design',
          description: 'Clean, responsive layouts tested across mobile phones, tablets, and desktops.',
        },
        {
          title: 'Business-Focused Technology',
          description: 'Practical tools built to reduce manual work and improve daily operations.',
        },
        {
          title: 'Dedicated Support',
          description: 'Clear communication and dependable technical guidance from launch onward.',
        },
      ],
    },
    homeServices: {
      eyebrow: 'Core Capabilities',
      title: 'Digital Systems Built for Real Business Needs',
      subtitle:
        'From outward-facing company websites to internal operational dashboards, every solution is engineered for clarity, speed, and reliability.',
      learnMore: 'Learn More',
      cards: [
        {
          id: 'website-development',
          title: 'Website Development',
          description:
            'Professional corporate, hotel, restaurant, educational, and e-commerce websites designed to establish credibility and generate enquiries.',
          anchor: '/services#website-development',
        },
        {
          id: 'web-application-development',
          title: 'Web Application Development',
          description:
            'Tailored browser-based applications for sales, customers, employees, students, appointment booking, and custom operational dashboards.',
          anchor: '/services#web-application-development',
        },
        {
          id: 'business-management-systems',
          title: 'Business Management Systems',
          description:
            'Centralized software for stock tracking, billing, purchase management, structured databases, and role-based user access.',
          anchor: '/services#business-management-systems',
        },
        {
          id: 'ai-digital-automation',
          title: 'AI & Digital Automation',
          description:
            'AI-assisted business workflows, automated reporting, and organized data pipelines that save hours of repetitive administrative work.',
          anchor: '/services#ai-digital-automation',
        },
      ],
    },
    whyChoose: {
      eyebrow: 'Why Choose DigiFlow?',
      title: 'Practical Engineering Focused on Your Growth',
      subtitle:
        'We prioritize clean architecture, straightforward user interfaces, and honest technical recommendations.',
      items: [
        {
          title: 'Tailored Solutions',
          description: 'Every website and system is planned around your exact business model and audience.',
        },
        {
          title: 'Modern Technology',
          description: 'Built using React, TypeScript, and modern cloud platforms for long-term maintainability.',
        },
        {
          title: 'User-Friendly Design',
          description: 'Intuitive interfaces that staff and customers can use confidently without steep learning curves.',
        },
        {
          title: 'Affordable Development',
          description: 'Transparent starting packages suited for growing businesses in Sri Lanka and overseas.',
        },
        {
          title: 'Responsive Support',
          description: 'Direct communication channels via WhatsApp and structured updates throughout development.',
        },
        {
          title: 'Scalable Applications',
          description: 'Modular codebases ready to expand with new features as your organization grows.',
        },
      ],
    },
    featuredProjects: {
      eyebrow: 'Featured Demonstrations',
      title: 'Solution Concepts & Architecture Previews',
      subtitle:
        'Explore our demonstration concepts illustrating how we structure websites, web applications, and business management systems.',
      viewAll: 'View All Projects',
    },
    process: {
      eyebrow: 'How We Work',
      title: 'A Clear Four-Step Delivery Process',
      subtitle: 'Structured collaboration from initial discovery to deployment and post-launch support.',
      steps: [
        {
          number: '01',
          title: 'Discover',
          description: 'Understand client requirements, operational bottlenecks, and target audience goals.',
        },
        {
          number: '02',
          title: 'Design',
          description: 'Create the solution structure, information architecture, and clean user interface.',
        },
        {
          number: '03',
          title: 'Develop',
          description: 'Build and test the application with responsive layouts, validation, and security checks.',
        },
        {
          number: '04',
          title: 'Deliver',
          description: 'Deploy to production, configure essentials, and provide dependable ongoing support.',
        },
      ],
    },
    ctaBanner: {
      headline: "Have an Idea? Let's Build It Together.",
      subtitle:
        'Share your requirements with DigiFlow Solutions and receive a practical plan tailored to your timeline and budget.',
      button: 'Discuss Your Project',
      whatsappButton: 'Chat on WhatsApp',
    },
    about: {
      eyebrow: 'About DigiFlow Solutions',
      title: 'Practical Digital Engineering for Modern Businesses',
      intro1:
        'DigiFlow Solutions is a digital development service focused on helping businesses and organizations simplify their operations through modern websites and customized web applications.',
      intro2:
        'We combine modern development technologies, AI-assisted workflows, and user-focused design to deliver practical digital solutions.',
      servingLabel: 'Who We Serve',
      servingItems: [
        'Small and medium businesses',
        'Entrepreneurs and startups',
        'Hotels, resorts, and restaurants',
        'Educational institutions and academies',
        'Professional organizations in Sri Lanka & internationally',
      ],
      missionTitle: 'Our Mission',
      missionText:
        'To make dependable, custom-built websites and business software accessible to growing organizations by replacing manual bottlenecks with clean, reliable digital systems.',
      visionTitle: 'Our Vision',
      visionText:
        'To be a trusted digital technology partner for businesses across Sri Lanka and international markets seeking practical engineering, transparent pricing, and measurable operational clarity.',
      approachTitle: 'Our Approach',
      approachText:
        'We listen carefully before writing code. Every engagement begins by mapping how your business works today, identifying what slows your team or customers down, and designing a focused digital solution without unnecessary complexity.',
      techTitle: 'Technology We Use',
      techSubtitle:
        'Selected capabilities and modern platforms we utilize across design, development, database integration, and deployment.',
      techItems: [
        { name: 'Google AI Studio', role: 'AI prototyping & workflow assistance' },
        { name: 'Google Antigravity', role: 'AI-assisted engineering workflows' },
        { name: 'React', role: 'Interactive user interface architecture' },
        { name: 'TypeScript', role: 'Type-safe, maintainable application logic' },
        { name: 'Tailwind CSS', role: 'Responsive, accessible design systems' },
        { name: 'Netlify', role: 'Fast static hosting & serverless deployment' },
        { name: 'Supabase', role: 'Available for PostgreSQL database & auth needs' },
        { name: 'Firebase', role: 'Available for cloud database & real-time sync' },
      ],
    },
    servicesPage: {
      eyebrow: 'Our Services',
      title: 'Comprehensive Digital Solutions Tailored to Your Operations',
      subtitle:
        'Each service is scoped according to your specific business goals, required modules, and integration requirements.',
      scopeNote:
        'Note: Features and integrations are scoped individually per project proposal and are not automatically included in every base package.',
      requestQuote: 'Request a Quote',
      categories: [
        {
          id: 'website-development',
          number: '01',
          title: 'Website Development',
          description:
            'Fast, mobile-responsive, search-friendly websites structured to build credibility and convert visitors into direct enquiries.',
          items: [
            { name: 'Business Websites', detail: 'Clear company profiles, service pages, and lead capture workflows.' },
            { name: 'Corporate Websites', detail: 'Multi-page institutional websites with structured information architecture.' },
            { name: 'Hotel & Guest House Websites', detail: 'Room galleries, property details, and direct booking enquiry forms.' },
            { name: 'Restaurant Websites', detail: 'Organized food menus, dining information, and WhatsApp order enquiries.' },
            { name: 'Educational Websites', detail: 'Course catalogs, institution updates, and student admission enquiries.' },
            { name: 'Personal Websites', detail: 'Clean portfolios and consulting profiles for professionals and founders.' },
            { name: 'E-commerce Websites', detail: 'Product catalogs, category browsing, and tailored order workflows.' },
          ],
        },
        {
          id: 'web-application-development',
          number: '02',
          title: 'Web Application Development',
          description:
            'Custom browser-based software applications built to streamline daily workflows across desktop and mobile devices.',
          items: [
            { name: 'Inventory Management', detail: 'SKU tracking, stock adjustments, and low-stock monitoring.' },
            { name: 'Sales Management', detail: 'Order recording, sales logs, and daily revenue tracking.' },
            { name: 'Customer Management', detail: 'Organized client directories, enquiry histories, and follow-up records.' },
            { name: 'Employee Management', detail: 'Staff records, role assignments, and internal operational directories.' },
            { name: 'Student Management', detail: 'Enrollment records, class organization, attendance, and fee tracking.' },
            { name: 'Appointment Booking', detail: 'Structured scheduling requests and service slot coordination.' },
            { name: 'Financial Management', detail: 'Income and expense ledgers with monthly summary views.' },
            { name: 'Custom Dashboards', detail: 'Clean operational views tailored to the metrics your team checks daily.' },
          ],
        },
        {
          id: 'business-management-systems',
          number: '03',
          title: 'Business Management Systems',
          description:
            'Structured internal platforms that bring stock, billing, reporting, and access control into one unified system.',
          items: [
            { name: 'Stock Management', detail: 'Accurate stock-in, stock-out, and warehouse level tracking.' },
            { name: 'Sales & Purchase Tracking', detail: 'End-to-end visibility into supplier purchases and customer sales.' },
            { name: 'Billing Systems', detail: 'Clean invoice generation, itemized line items, and payment status logs.' },
            { name: 'Reports & Analytics', detail: 'Actionable monthly summaries and operational performance breakdowns.' },
            { name: 'Database Management', detail: 'Organized, reliable data models built for speed and data integrity.' },
            { name: 'User Access Management', detail: 'Role-based permissions separating admin and staff responsibilities.' },
          ],
        },
        {
          id: 'ai-digital-automation',
          number: '04',
          title: 'AI & Digital Automation',
          description:
            'Modern automation workflows and AI-assisted tools designed to reduce manual repetitive tasks and speed up information processing.',
          items: [
            { name: 'AI-Assisted Business Workflows', detail: 'Smart drafting, categorization, and enquiry triage workflows.' },
            { name: 'Automated Reporting', detail: 'Scheduled or one-click operational summaries from business data.' },
            { name: 'Data Management Solutions', detail: 'Structured data cleanup, import tools, and centralized records.' },
            { name: 'Custom AI Integrations', detail: 'Targeted AI features integrated securely via server-side APIs.' },
            { name: 'Workflow Automation', detail: 'Connecting enquiry forms, notifications, and business logs reliably.' },
          ],
        },
      ],
    },
    portfolioPage: {
      eyebrow: 'Portfolio & Concept Showcase',
      title: 'Demonstration Projects & System Previews',
      subtitle:
        'Explore our five interactive concept previews demonstrating the design clarity and functional structure we build for clients.',
      conceptNotice:
        'Transparency Notice: The showcases below are demonstration and concept projects designed by DigiFlow Solutions to illustrate layout quality and system capabilities.',
      filters: {
        all: 'All',
        websites: 'Business Websites',
        webapps: 'Web Applications',
        management: 'Management Systems',
      },
      keyFeaturesLabel: 'Key Features',
      viewDetails: 'View Details',
      liveDemo: 'Live Demo',
      demoUnavailableNote: 'Interactive concept preview — request a walkthrough to see a live architecture demo.',
      targetLabel: 'Built For',
      stackLabel: 'Architecture Stack',
      requestSimilar: 'Request a Similar Solution',
      closeModal: 'Close details',
    },
    pricingPage: {
      eyebrow: 'Indicative Pricing',
      title: 'Transparent Starting Packages',
      subtitle:
        'Flexible development packages tailored for businesses in Sri Lanka and international clients.',
      startingAt: 'Starting at',
      disclaimer:
        'Prices are indicative starting prices. Final quotations depend on project requirements, features, integrations, hosting and maintenance.',
      exclusionNote:
        'Domain registration, third-party hosting subscriptions, paid external APIs, and ongoing maintenance plans are quoted separately based on your needs.',
      requestCustomQuote: 'Request a Custom Quote',
      selectPackageCta: 'Inquire About This Package',
      packages: [
        {
          id: 'starter-website',
          name: 'Starter Website',
          price: 'LKR 35,000',
          summary: 'Ideal for small businesses establishing a clean, trustworthy online presence.',
          highlighted: false,
          features: [
            'Basic business website',
            'Responsive design',
            'Contact information',
            'WhatsApp integration',
            'Basic SEO setup',
          ],
        },
        {
          id: 'professional-website',
          name: 'Professional Website',
          price: 'LKR 60,000',
          summary: 'Designed for growing companies, hotels, and service providers needing multi-page depth.',
          highlighted: true,
          features: [
            'Multi-page website',
            'Premium UI design',
            'Service or product sections',
            'Enquiry form',
            'WhatsApp integration',
            'SEO-friendly structure',
          ],
        },
        {
          id: 'custom-web-application',
          name: 'Custom Web Application',
          price: 'LKR 100,000',
          summary: 'Built for organizations requiring tailored dashboards, databases, and operational tools.',
          highlighted: false,
          features: [
            'Customized dashboard',
            'Database integration',
            'User management',
            'Business-specific features',
            'Reports',
            'Deployment',
          ],
        },
      ],
    },
    contactPage: {
      eyebrow: 'Start a Conversation',
      title: 'Discuss Your Project with DigiFlow Solutions',
      subtitle:
        'Complete the project brief below. We will review your scope and respond with clear next steps.',
      directChannelsTitle: 'Project Enquiry Channels',
      directChannelsNote:
        'We work remotely with clients across Sri Lanka and international markets in both English and Tamil.',
      regionsLabel: 'Service Coverage',
      regionsValue: 'Sri Lanka & International Clients',
      languagesLabel: 'Communication Languages',
      languagesValue: 'English & Tamil',
      emailLabel: 'Business Email',
      emailNotConfigured: 'Configure VITE_CONTACT_EMAIL in your environment settings to display your business email.',
      whatsappLabel: 'WhatsApp Consultation',
      whatsappAction: 'Open WhatsApp Enquiry',
      whatsappConfigHint:
        'Business WhatsApp number is currently using a placeholder. Configure VITE_WHATSAPP_NUMBER or update siteConfig.ts before launch.',
      formTitle: 'Project Brief & Quote Request',
      formSubtitle: 'All required fields help us understand your scope accurately.',
      fields: {
        name: 'Full Name',
        namePlaceholder: 'Enter your full name',
        email: 'Email Address',
        emailPlaceholder: 'you@company.com',
        whatsapp: 'WhatsApp Number',
        whatsappPlaceholder: 'e.g., +94 77 000 0000',
        country: 'Country',
        countryPlaceholder: 'e.g., Sri Lanka, UK, UAE, Singapore',
        businessType: 'Business Type / Industry',
        businessTypePlaceholder: 'e.g., Hotel, Retail Store, Academy, Startup',
        service: 'Required Service',
        servicePlaceholder: 'Select a service',
        budget: 'Estimated Project Budget',
        budgetPlaceholder: 'Select a budget range',
        description: 'Project Description',
        descriptionPlaceholder: 'Describe your goals, required features, and preferred timeline...',
        honeypotLabel: 'Leave this field empty',
      },
      serviceOptions: [
        { value: 'Website Development', label: 'Website Development' },
        { value: 'Web Application Development', label: 'Web Application Development' },
        { value: 'Business Management System', label: 'Business Management System' },
        { value: 'E-commerce Website', label: 'E-commerce Website' },
        { value: 'Other', label: 'Other' },
      ],
      budgetOptions: [
        { value: 'Below $150', label: 'Below $150' },
        { value: '$150–$300', label: '$150–$300' },
        { value: '$300–$500', label: '$300–$500' },
        { value: '$500–$1,000', label: '$500–$1,000' },
        { value: 'Above $1,000', label: 'Above $1,000' },
        { value: 'Not decided', label: 'Not decided' },
      ],
      submitButton: 'Submit Project Enquiry',
      submittingButton: 'Processing Enquiry...',
      validation: {
        nameRequired: 'Please enter your full name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        whatsappRequired: 'Please enter your WhatsApp number.',
        countryRequired: 'Please enter your country.',
        businessTypeRequired: 'Please specify your business type.',
        serviceRequired: 'Please select a required service.',
        budgetRequired: 'Please select an estimated project budget.',
        descriptionRequired: 'Please describe your project requirements.',
        descriptionTooShort: 'Please provide at least 20 characters describing your project.',
      },
      feedback: {
        backendSuccessTitle: 'Enquiry Submitted Successfully',
        backendSuccessText:
          'Thank you for contacting DigiFlow Solutions. Your project brief has been received and we will respond shortly.',
        backendErrorTitle: 'Unable to Send via Email Endpoint',
        backendErrorText:
          'The configured form endpoint returned an error. You can send your validated brief directly via WhatsApp below.',
        whatsappFallbackTitle: 'Ready to Send via WhatsApp',
        whatsappFallbackText:
          'No automated email backend is currently configured for this site. Please send your validated project enquiry directly through WhatsApp or copy the summary below.',
        sendViaWhatsApp: 'Send Enquiry via WhatsApp',
        copySummary: 'Copy Project Summary',
        copiedConfirmation: 'Summary copied to clipboard',
        editForm: 'Edit Details',
      },
    },
    whatsapp: {
      floatingLabel: 'Chat with DigiFlow Solutions on WhatsApp',
      defaultMessage:
        'Hello DigiFlow Solutions, I visited your website (English) and would like to discuss a digital project.',
      serviceMessagePrefix:
        'Hello DigiFlow Solutions, I am interested in your service (English):',
    },
    footer: {
      tagline: 'Smart Digital Solutions. Simplifying Your Business.',
      description:
        'AI-powered web development and digital solutions helping businesses in Sri Lanka and worldwide simplify daily operations.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Our Services',
      contactTitle: 'Contact & Coverage',
      regionsNote: 'Serving Sri Lanka & International Clients',
      languageLabel: 'Language Support',
      socialTitle: 'Connect',
      socialConfigNote: 'Social links can be activated in environment settings.',
      copyrightPrefix: '©',
      copyrightSuffix: 'DigiFlow Solutions. All rights reserved.',
    },
  },
  ta: {
    meta: {
      siteName: 'DigiFlow Solutions',
      tagline: 'ஸ்மார்ட் டிஜிட்டல் தீர்வுகள். உங்கள் வியாபாரத்தை எளிதாக்குகிறோம்.',
      homeTitle: 'DigiFlow Solutions – நவீன டிஜிட்டல் தீர்வுகள்',
      homeDescription:
        'இலங்கை மற்றும் சர்வதேச வணிகங்களுக்கான தொழில்முறை இணையதளங்கள், வலை செயலிகள், வணிக மேலாண்மை அமைப்புகள் மற்றும் டிஜிட்டல் தானியங்கி தீர்வுகள்.',
      aboutTitle: 'எங்களைப் பற்றி – DigiFlow Solutions',
      servicesTitle: 'சேவைகள் – DigiFlow Solutions',
      portfolioTitle: 'எங்கள் படைப்புகள் – DigiFlow Solutions',
      pricingTitle: 'விலை விவரங்கள் – DigiFlow Solutions',
      contactTitle: 'தொடர்பு கொள்ள – DigiFlow Solutions',
    },
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      portfolio: 'படைப்புகள்',
      pricing: 'விலைகள்',
      contact: 'தொடர்பு',
      getQuote: 'விலைப்புள்ளி பெற',
      openMenu: 'வழிசெலுத்தல் மெனுவைத் திறக்கவும்',
      closeMenu: 'வழிசெலுத்தல் மெனுவை மூடவும்',
    },
    hero: {
      categoryLabel: 'AI ஆதரவு இணைய வளர்ச்சி மற்றும் டிஜிட்டல் தீர்வுகள் · இலங்கை & சர்வதேசம்',
      headline: 'நவீன டிஜிட்டல் தீர்வுகள் மூலம் உங்கள் வியாபாரத்தை மேம்படுத்துங்கள்.',
      subheading:
        'உங்கள் வியாபார வளர்ச்சிக்கும் அன்றாடச் செயற்பாடுகளை இலகுவாக்குவதற்கும் தொழில்முறை இணையதளங்கள் மற்றும் சக்திவாய்ந்த வலை செயலிகள் உருவாக்குகின்றோம்.',
      primaryCta: 'உங்கள் திட்டத்தை ஆரம்பிக்கவும்',
      secondaryCta: 'எங்கள் படைப்புகளைப் பார்க்க',
      visualCaption: 'தீர்வு கட்டமைப்பு',
      visualTitle: 'தெளிவான வணிகச் செயல்பாட்டிற்காக',
      visualModules: [
        {
          label: 'இணையதளங்கள்',
          detail: 'வணிகம், ஹோட்டல் மற்றும் நிறுவனங்களுக்கான நவீன தளங்கள்',
        },
        {
          label: 'மேலாண்மை அமைப்புகள்',
          detail: 'சரக்கு, மாணவர் பதிவு, பில்லிங் மற்றும் நிதிப் பலகைகள்',
        },
        {
          label: 'டிஜிட்டல் தானியங்கி',
          detail: 'திறமையான பணிப்பாய்வு மற்றும் AI உதவியுடன் கூடிய செயல்முறைகள்',
        },
      ],
    },
    trustHighlights: {
      items: [
        {
          title: 'பிரத்யேகத் தீர்வுகள்',
          description: 'உங்கள் வணிகச் செயல்முறைகளுக்கு ஏற்ப தனிப்பயனாக உருவாக்கப்படும் அமைப்புகள்.',
        },
        {
          title: 'கைபேசிக்கு ஏற்ற வடிவமைப்பு',
          description: 'கைபேசி, டேப்லெட் மற்றும் கணினித் திரைகளில் நேர்த்தியாக இயங்கும் வடிவமைப்பு.',
        },
        {
          title: 'வணிகம் சார்ந்த தொழில்நுட்பம்',
          description: 'கைமுறை வேலைகளைக் குறைத்து அன்றாடச் செயல்பாடுகளை எளிதாக்கும் நடைமுறைத் தீர்வுகள்.',
        },
        {
          title: 'அர்ப்பணிப்பான ஆதரவு',
          description: 'திட்டத் தொடக்கம் முதல் வெளியீடு மற்றும் பராமரிப்பு வரை நம்பகமான வழிகாட்டுதல்.',
        },
      ],
    },
    homeServices: {
      eyebrow: 'முதன்மைச் சேவைகள்',
      title: 'உண்மையான வணிகத் தேவைகளுக்கான டிஜிட்டல் அமைப்புகள்',
      subtitle:
        'வாடிக்கையாளர் இணையதளங்கள் முதல் நிறுவன உள் மேலாண்மைப் பலகைகள் வரை தெளிவு, வேகம் மற்றும் நம்பகத்தன்மையுடன் உருவாக்கப்படுகின்றன.',
      learnMore: 'மேலும் அறிய',
      cards: [
        {
          id: 'website-development',
          title: 'இணையதள உருவாக்கம்',
          description:
            'நிறுவனங்கள், ஹோட்டல்கள், உணவகங்கள், கல்வி நிலையங்கள் மற்றும் மின்-வணிகத் தேவைகளுக்கான நம்பகமான இணையதளங்கள்.',
          anchor: '/services#website-development',
        },
        {
          id: 'web-application-development',
          title: 'வலை செயலி உருவாக்கம்',
          description:
            'விற்பனை, வாடிக்கையாளர், பணியாளர், மாணவர் விவரங்கள் மற்றும் முன்பதிவுகளுக்கான பிரத்யேக வலை செயலிகள்.',
          anchor: '/services#web-application-development',
        },
        {
          id: 'business-management-systems',
          title: 'வணிக மேலாண்மை அமைப்புகள்',
          description:
            'சரக்குக் கண்காணிப்பு, பில்லிங், கொள்முதல் பதிவு, தரவுத்தள மேலாண்மை மற்றும் பயனர் அனுமதி கட்டுப்பாடுகள்.',
          anchor: '/services#business-management-systems',
        },
        {
          id: 'ai-digital-automation',
          title: 'AI மற்றும் டிஜிட்டல் தானியங்கி',
          description:
            'திரும்பத் திரும்பச் செய்யும் நிர்வாக வேலைகளைக் குறைக்கும் AI பணிப்பாய்வுகள் மற்றும் தானியங்கி அறிக்கைகள்.',
          anchor: '/services#ai-digital-automation',
        },
      ],
    },
    whyChoose: {
      eyebrow: 'ஏன் DigiFlow Solutions?',
      title: 'உங்கள் வளர்ச்சியை மையமாகக் கொண்ட தொழில்நுட்ப அணுகுமுறை',
      subtitle:
        'தெளிவான கட்டமைப்பு, எளிமையான பயன்பாடு மற்றும் நேர்மையான தொழில்நுட்ப ஆலோசனைகளை வழங்குகிறோம்.',
      items: [
        {
          title: 'பிரத்யேகத் தீர்வுகள்',
          description: 'ஒவ்வொரு இணையதளமும் செயலியும் உங்கள் வணிக மாதிரிக்கு ஏற்ப திட்டமிடப்படுகிறது.',
        },
        {
          title: 'நவீன தொழில்நுட்பம்',
          description: 'React, TypeScript மற்றும் நவீன கிளவுட் தளங்களைக் கொண்டு நீடித்த தரத்துடன் உருவாக்கப்படுகிறது.',
        },
        {
          title: 'எளிதான பயன்பாடு',
          description: 'பணியாளர்களும் வாடிக்கையாளர்களும் சிரமமின்றிப் பயன்படுத்தக்கூடிய தெளிவான வடிவமைப்பு.',
        },
        {
          title: 'நியாயமான கட்டணம்',
          description: 'இலங்கை மற்றும் சர்வதேச வளரும் நிறுவனங்களுக்குப் பொருத்தமான வெளிப்படையான ஆரம்பத் தொகுப்புகள்.',
        },
        {
          title: 'விரைவான ஆதரவு',
          description: 'திட்டக் காலம் முழுவதும் வாட்ஸ்அப் வழியான நேரடித் தொடர்பும் தெளிவான தகவல்களும்.',
        },
        {
          title: 'விரிவாக்கக்கூடிய அமைப்புகள்',
          description: 'உங்கள் நிறுவனம் வளரும்போது புதிய வசதிகளை எளிதாக இணைக்கக்கூடிய கட்டமைப்பு.',
        },
      ],
    },
    featuredProjects: {
      eyebrow: 'சிறப்பு மாதிரிகள்',
      title: 'தீர்வு மாதிரிகள் மற்றும் கட்டமைப்பு முன்னோட்டங்கள்',
      subtitle:
        'இணையதளங்கள், வலை செயலிகள் மற்றும் மேலாண்மை அமைப்புகளை நாங்கள் எவ்வாறு கட்டமைக்கிறோம் என்பதைக் காட்டும் மாதிரிகள்.',
      viewAll: 'அனைத்துப் படைப்புகளையும் பார்க்க',
    },
    process: {
      eyebrow: 'எங்கள் பணிமுறை',
      title: 'தெளிவான நான்கு-படி செயல்முறை',
      subtitle: 'முதல் ஆலோசனையிலிருந்து வெளியீடு மற்றும் தொடர் ஆதரவு வரை திட்டமிட்ட ஒத்துழைப்பு.',
      steps: [
        {
          number: '01',
          title: 'கண்டறிதல்',
          description: 'வாடிக்கையாளரின் தேவைகள், செயல்பாட்டுச் சிக்கல்கள் மற்றும் இலக்குகளைத் தெளிவாகப் புரிந்துகொள்ளுதல்.',
        },
        {
          number: '02',
          title: 'வடிவமைத்தல்',
          description: 'தீர்வின் அமைப்பு, தகவல் வரிசை மற்றும் நேர்த்தியான பயனர் இடைமுகத்தை உருவாக்குதல்.',
        },
        {
          number: '03',
          title: 'உருவாக்குதல்',
          description: 'பயன்பாட்டு வேகம், சரிபார்ப்பு மற்றும் பாதுகாப்பு அம்சங்களுடன் செயலியை உருவாக்கிச் சோதித்தல்.',
        },
        {
          number: '04',
          title: 'வழங்குதல்',
          description: 'தளத்தை வெளியிட்டு தேவையான அமைப்புகளைச் செய்து தொடர்ந்து நம்பகமான ஆதரவு வழங்குதல்.',
        },
      ],
    },
    ctaBanner: {
      headline: 'புதிய திட்டம் உள்ளதா? இணைந்து உருவாக்குவோம்.',
      subtitle:
        'உங்கள் தேவைகளை DigiFlow Solutions உடன் பகிர்ந்து கொள்ளுங்கள்; உங்கள் கால அளவு மற்றும் பட்ஜெட்டுக்கு ஏற்ற திட்டத்தைப் பெறுங்கள்.',
      button: 'உங்கள் திட்டத்தைப் பற்றி பேச',
      whatsappButton: 'வாட்ஸ்அப்பில் உரையாட',
    },
    about: {
      eyebrow: 'DigiFlow Solutions பற்றி',
      title: 'நவீன வணிகங்களுக்கான நடைமுறை டிஜிட்டல் உருவாக்கம்',
      intro1:
        'DigiFlow Solutions என்பது நவீன இணையதளங்கள் மற்றும் தனிப்பயன் வலை செயலிகள் மூலம் வணிகங்கள் மற்றும் நிறுவனங்களின் அன்றாடச் செயல்பாடுகளை எளிதாக்குவதில் கவனம் செலுத்தும் டிஜிட்டல் சேவையாகும்.',
      intro2:
        'நவீன மென்பொருள் தொழில்நுட்பங்கள், AI உதவியுடன் கூடிய பணிப்பாய்வுகள் மற்றும் பயனர் மைய வடிவமைப்பை இணைத்து நடைமுறைப் பயனுள்ள டிஜிட்டல் தீர்வுகளை வழங்குகிறோம்.',
      servingLabel: 'யாருக்காக உருவாக்குகிறோம்',
      servingItems: [
        'சிறு மற்றும் நடுத்தர வணிக நிறுவனங்கள்',
        'தொழில்முனைவோர் மற்றும் புதிய நிறுவனங்கள்',
        'ஹோட்டல்கள், விருந்தினர் இல்லங்கள் மற்றும் உணவகங்கள்',
        'கல்வி நிறுவனங்கள் மற்றும் பயிற்சி மையங்கள்',
        'இலங்கை மற்றும் சர்வதேச தொழில்முறை அமைப்புகள்',
      ],
      missionTitle: 'எங்கள் நோக்கம்',
      missionText:
        'கைமுறைப் பதிவுகளால் ஏற்படும் தாமதங்களை நீக்கி, வளரும் நிறுவனங்களுக்கு நம்பகமான மற்றும் தனிப்பயனாக்கப்பட்ட இணையதளங்களையும் வணிக மென்பொருட்களையும் எளிதில் கிடைக்கச் செய்வது.',
      visionTitle: 'எங்கள் தொலைநோக்கு',
      visionText:
        'இலங்கை மற்றும் சர்வதேசச் சந்தைகளில் உள்ள வணிகங்களுக்கு வெளிப்படையான கட்டணம் மற்றும் தெளிவான செயல்பாட்டுத் திறனை வழங்கும் நம்பகமான டிஜிட்டல் கூட்டாளியாகத் திகழ்வது.',
      approachTitle: 'எங்கள் அணுகுமுறை',
      approachText:
        'நிரலாக்கம் தொடங்கும் முன் உங்கள் வணிகத் தேவைகளைக் கவனமாகக் கேட்கிறோம். தற்போது உங்கள் குழு அல்லது வாடிக்கையாளர்கள் சந்திக்கும் சிரமங்களைக் கண்டறிந்து தேவையற்ற சிக்கலின்றித் தெளிவான தீர்வை உருவாக்குகிறோம்.',
      techTitle: 'நாங்கள் பயன்படுத்தும் தொழில்நுட்பங்கள்',
      techSubtitle:
        'வடிவமைப்பு, உருவாக்கம், தரவுத்தள இணைப்பு மற்றும் தள வெளியீட்டில் நாங்கள் பயன்படுத்தும் நவீன தொழில்நுட்பங்கள்.',
      techItems: [
        { name: 'Google AI Studio', role: 'AI முன்மாதிரி மற்றும் பணிப்பாய்வு உதவி' },
        { name: 'Google Antigravity', role: 'AI ஆதரவு மென்பொருள் உருவாக்கம்' },
        { name: 'React', role: 'வேகமான பயனர் இடைமுகக் கட்டமைப்பு' },
        { name: 'TypeScript', role: 'பாதுகாப்பான மற்றும் நம்பகமான நிரலாக்கம்' },
        { name: 'Tailwind CSS', role: 'அனைத்துத் திரைகளுக்கும் ஏற்ற வடிவமைப்பு' },
        { name: 'Netlify', role: 'விரைவான இணையதள வெளியீடு' },
        { name: 'Supabase', role: 'தேவைப்படும்போது PostgreSQL தரவுத்தள இணைப்பு' },
        { name: 'Firebase', role: 'தேவைப்படும்போது கிளவுட் தரவுத்தள ஒத்திசைவு' },
      ],
    },
    servicesPage: {
      eyebrow: 'எங்கள் சேவைகள்',
      title: 'உங்கள் வணிகச் செயல்பாடுகளுக்கு ஏற்ற முழுமையான டிஜிட்டல் தீர்வுகள்',
      subtitle:
        'ஒவ்வொரு சேவையும் உங்கள் நிறுவனத்தின் இலக்குகள், தேவையான பகுதிகள் மற்றும் தொழில்நுட்ப இணைப்புகளுக்கு ஏற்ப திட்டமிடப்படுகிறது.',
      scopeNote:
        'குறிப்பு: அனைத்து வசதிகளும் ஒவ்வொரு அடிப்படைத் தொகுப்பிலும் தானாக இணைக்கப்படுவதில்லை; உங்கள் திட்டத் தேவைக்கு ஏற்ப இறுதித் திட்டத்தில் வரையறுக்கப்படும்.',
      requestQuote: 'விலைப்புள்ளி கோரவும்',
      categories: [
        {
          id: 'website-development',
          number: '01',
          title: 'இணையதள உருவாக்கம்',
          description:
            'நம்பிக்கையை உருவாக்கி வாடிக்கையாளர் விசாரணைகளை அதிகரிக்கும் வேகமான மற்றும் கைபேசிக்கு ஏற்ற இணையதளங்கள்.',
          items: [
            { name: 'வணிக இணையதளங்கள்', detail: 'நிறுவன அறிமுகம், சேவைப் பட்டியல் மற்றும் தொடர்புப் படிவங்கள்.' },
            { name: 'கார்ப்பரேட் இணையதளங்கள்', detail: 'பல பக்கங்களுடன் கூடிய நேர்த்தியான நிறுவனத் தளங்கள்.' },
            { name: 'ஹோட்டல் & விருந்தினர் இல்ல இணையதளங்கள்', detail: 'அறைப் படங்கள், வசதிகள் மற்றும் முன்பதிவு விசாரணைப் படிவம்.' },
            { name: 'உணவக இணையதளங்கள்', detail: 'உணவுப் பட்டியல், நேர விவரம் மற்றும் வாட்ஸ்அப் ஆர்டர் இணைப்பு.' },
            { name: 'கல்வி நிலைய இணையதளங்கள்', detail: 'பாடநெறி விவரங்கள், அறிவிப்புகள் மற்றும் சேர்க்கை விசாரணைகள்.' },
            { name: 'தனிநபர் இணையதளங்கள்', detail: 'தொழில்முறை ஆலோசகர்கள் மற்றும் படைப்பாளர்களுக்கான தளங்கள்.' },
            { name: 'மின்-வணிக இணையதளங்கள்', detail: 'பொருட்கள் பட்டியல், வகைப் பிரிப்பு மற்றும் ஆர்டர் செயல்முறை.' },
          ],
        },
        {
          id: 'web-application-development',
          number: '02',
          title: 'வலை செயலி உருவாக்கம்',
          description:
            'அன்றாட வணிகப் பணிகளைக் கணினி மற்றும் கைபேசி உலாவிகள் வழியாக எளிதாக நிர்வகிக்க உதவும் தனிப்பயன் செயலிகள்.',
          items: [
            { name: 'சரக்கு மேலாண்மை', detail: 'பொருட்களின் இருப்பு, மாற்றங்கள் மற்றும் குறைந்த இருப்பு எச்சரிக்கைகள்.' },
            { name: 'விற்பனை மேலாண்மை', detail: 'ஆர்டர் பதிவு, தினசரி விற்பனை மற்றும் வருமானக் கண்காணிப்பு.' },
            { name: 'வாடிக்கையாளர் மேலாண்மை', detail: 'வாடிக்கையாளர் விவரங்கள் மற்றும் தொடர்பு வரலாற்றுப் பதிவுகள்.' },
            { name: 'பணியாளர் மேலாண்மை', detail: 'ஊழியர் விவரங்கள், பொறுப்புகள் மற்றும் பணிப் பிரிவுகள்.' },
            { name: 'மாணவர் மேலாண்மை', detail: 'மாணவர் சேர்க்கை, வகுப்புகள், வருகைப்பதிவு மற்றும் கட்டண விவரம்.' },
            { name: 'நேர முன்பதிவு அமைப்பு', detail: 'சேவை நேரங்கள் மற்றும் வாடிக்கையாளர் முன்பதிவு மேலாண்மை.' },
            { name: 'நிதி மேலாண்மை', detail: 'வரவு, செலவுப் பதிவுகள் மற்றும் மாதாந்திர நிதிச் சுருக்கங்கள்.' },
            { name: 'தனிப்பயன் தகவல் பலகைகள்', detail: 'உங்கள் குழு தினமும் பார்க்க வேண்டிய முக்கிய விவரங்களுக்கான பலகை.' },
          ],
        },
        {
          id: 'business-management-systems',
          number: '03',
          title: 'வணிக மேலாண்மை அமைப்புகள்',
          description:
            'சரக்கு, பில்லிங், அறிக்கைகள் மற்றும் பயனர் அனுமதிகளை ஒரே பாதுகாப்பான அமைப்பில் ஒருங்கிணைக்கும் தளங்கள்.',
          items: [
            { name: 'கையிருப்பு மேலாண்மை', detail: 'உள்வரும் மற்றும் வெளியேறும் பொருட்களின் துல்லியமான கணக்கு.' },
            { name: 'விற்பனை & கொள்முதல் கண்காணிப்பு', detail: 'விநியோகஸ்தர் கொள்முதல் மற்றும் வாடிக்கையாளர் விற்பனை விவரங்கள்.' },
            { name: 'பில்லிங் அமைப்புகள்', detail: 'தெளிவான ரசீது உருவாக்கம் மற்றும் கட்டண நிலைப் பதிவுகள்.' },
            { name: 'அறிக்கைகள் & பகுப்பாய்வு', detail: 'மாதாந்திர செயல்பாட்டு மற்றும் நிதி அறிக்கைகள்.' },
            { name: 'தரவுத்தள மேலாண்மை', detail: 'வேகமான மற்றும் பாதுகாப்பான தரவு சேமிப்பு அமைப்பு.' },
            { name: 'பயனர் அணுகல் கட்டுப்பாடு', detail: 'நிர்வாகி மற்றும் பணியாளர் அனுமதிகளைப் பிரிக்கும் பாதுகாப்பு அமைப்பு.' },
          ],
        },
        {
          id: 'ai-digital-automation',
          number: '04',
          title: 'AI மற்றும் டிஜிட்டல் தானியங்கி',
          description:
            'மனித உழைப்பையும் நேரத்தையும் மிச்சப்படுத்தும் நவீன தானியங்கி பணிப்பாய்வுகள் மற்றும் AI இணைப்புகள்.',
          items: [
            { name: 'AI உதவியுடன் வணிகப் பணிப்பாய்வு', detail: 'விசாரணை வகைப்படுத்தல் மற்றும் ஆவண உருவாக்க உதவி.' },
            { name: 'தானியங்கி அறிக்கைகள்', detail: 'வணிகத் தரவுகளிலிருந்து உடனடி சுருக்க அறிக்கைகள் உருவாக்கம்.' },
            { name: 'தரவு மேலாண்மைத் தீர்வுகள்', detail: 'தரவுகளை ஒழுங்குபடுத்தி மையப்படுத்தப்பட்ட பதிவேடுகளாக மாற்றுதல்.' },
            { name: 'தனிப்பயன் AI இணைப்புகள்', detail: 'சர்வர் பாதுகாப்போடு கூடிய தேவையான AI வசதிகளின் இணைப்பு.' },
            { name: 'பணிப்பாய்வு தானியங்கி', detail: 'படிவங்கள், அறிவிப்புகள் மற்றும் பதிவுகளைத் தானியங்கியாக இணைத்தல்.' },
          ],
        },
      ],
    },
    portfolioPage: {
      eyebrow: 'படைப்புகள் & மாதிரிகள்',
      title: 'மாதிரித் திட்டங்கள் மற்றும் அமைப்பு முன்னோட்டங்கள்',
      subtitle:
        'நாங்கள் உருவாக்கும் இணையதளங்கள், வலை செயலிகள் மற்றும் வணிக மேலாண்மை அமைப்புகளின் தரத்தையும் வடிவமைப்பையும் காட்டும் ஐந்து மாதிரித் திட்டங்கள்.',
      conceptNotice:
        'வெளிப்படைத்தன்மை குறிப்பு: கீழே காட்டப்பட்டுள்ளவை DigiFlow Solutions நிறுவனத்தின் வடிவமைப்பு மற்றும் தொழில்நுட்பத் திறனை விளக்கும் மாதிரித் திட்டங்களாகும்.',
      filters: {
        all: 'அனைத்தும்',
        websites: 'வணிக இணையதளங்கள்',
        webapps: 'வலை செயலிகள்',
        management: 'மேலாண்மை அமைப்புகள்',
      },
      keyFeaturesLabel: 'முக்கிய அம்சங்கள்',
      viewDetails: 'விவரங்களைப் பார்க்க',
      liveDemo: 'நேரடி மாதிரி',
      demoUnavailableNote: 'மாதிரி வடிவமைப்பு — நேரடி செயல்முறை விளக்கத்திற்கு எங்களைத் தொடர்பு கொள்ளவும்.',
      targetLabel: 'பயன்பாட்டுத் துறை',
      stackLabel: 'தொழில்நுட்பக் கட்டமைப்பு',
      requestSimilar: 'இதுபோன்ற தீர்வைக் கோரவும்',
      closeModal: 'விவரங்களை மூடவும்',
    },
    pricingPage: {
      eyebrow: 'ஆரம்ப விலை விவரங்கள்',
      title: 'வெளிப்படையான ஆரம்பத் தொகுப்புகள்',
      subtitle:
        'இலங்கை மற்றும் சர்வதேச வணிகங்களின் தேவைகளுக்கு ஏற்ப நெகிழ்வான உருவாக்கத் தொகுப்புகள்.',
      startingAt: 'ஆரம்பக் கட்டணம்',
      disclaimer:
        'குறிப்பிடப்பட்டுள்ள விலைகள் ஆரம்ப மதிப்பீட்டு விலைகள் மட்டுமே. இறுதி விலைப்புள்ளி திட்டத் தேவைகள், வசதிகள், இணைப்புகள், ஹோஸ்டிங் மற்றும் பராமரிப்பு ஆகியவற்றைப் பொறுத்து மாறுபடும்.',
      exclusionNote:
        'டொமைன் பதிவு, மூன்றாம் தரப்பு ஹோஸ்டிங் கட்டணங்கள், கட்டண API சேவைகள் மற்றும் தொடர் பராமரிப்புத் திட்டங்கள் தேவைக்கு ஏற்பத் தனியாக மதிப்பிடப்படும்.',
      requestCustomQuote: 'தனிப்பயன் விலைப்புள்ளி கோரவும்',
      selectPackageCta: 'இந்தத் தொகுப்பு குறித்து விசாரிக்க',
      packages: [
        {
          id: 'starter-website',
          name: 'Starter Website',
          price: 'LKR 35,000',
          summary: 'தெளிவான மற்றும் நம்பகமான இணைய இருப்பைத் தொடங்க விரும்பும் சிறு வணிகங்களுக்கு ஏற்றது.',
          highlighted: false,
          features: [
            'அடிப்படை வணிக இணையதளம்',
            'கைபேசிக்கு ஏற்ற வடிவமைப்பு',
            'தொடர்பு விவரங்கள்',
            'வாட்ஸ்அப் இணைப்பு',
            'அடிப்படை SEO அமைப்பு',
          ],
        },
        {
          id: 'professional-website',
          name: 'Professional Website',
          price: 'LKR 60,000',
          summary: 'பல பக்கங்களுடன் கூடிய விரிவான தளம் தேவைப்படும் நிறுவனங்கள் மற்றும் ஹோட்டல்களுக்கு ஏற்றது.',
          highlighted: true,
          features: [
            'பல பக்க இணையதளம்',
            'உயர்தர UI வடிவமைப்பு',
            'சேவை அல்லது பொருள் பிரிவுகள்',
            'விசாரணைப் படிவம்',
            'வாட்ஸ்அப் இணைப்பு',
            'SEO நட்புக் கட்டமைப்பு',
          ],
        },
        {
          id: 'custom-web-application',
          name: 'Custom Web Application',
          price: 'LKR 100,000',
          summary: 'தனிப்பயன் பலகை, தரவுத்தளம் மற்றும் உள் மேலாண்மை வசதிகள் தேவைப்படும் நிறுவனங்களுக்கு.',
          highlighted: false,
          features: [
            'தனிப்பயன் தகவல் பலகை',
            'தரவுத்தள இணைப்பு',
            'பயனர் மேலாண்மை',
            'வணிகத் தேவைக்கேற்ற வசதிகள்',
            'அறிக்கைகள்',
            'தள வெளியீடு',
          ],
        },
      ],
    },
    contactPage: {
      eyebrow: 'தொடர்பு கொள்ள',
      title: 'உங்கள் திட்டம் குறித்து DigiFlow Solutions உடன் பேசுங்கள்',
      subtitle:
        'கீழுள்ள திட்ட விவரப் படிவத்தைப் பூர்த்தி செய்யுங்கள். உங்கள் தேவைகளை ஆய்வு செய்து தெளிவான அடுத்த கட்ட வழிமுறைகளை வழங்குவோம்.',
      directChannelsTitle: 'நேரடித் தொடர்பு வழிகள்',
      directChannelsNote:
        'இலங்கை மற்றும் சர்வதேச வாடிக்கையாளர்களுடன் தமிழ் மற்றும் ஆங்கிலத்தில் இணைய வழியில் இணைந்து பணியாற்றுகிறோம்.',
      regionsLabel: 'சேவைப் பகுதிகள்',
      regionsValue: 'இலங்கை மற்றும் சர்வதேச வாடிக்கையாளர்கள்',
      languagesLabel: 'தொடர்பு மொழிகள்',
      languagesValue: 'தமிழ் மற்றும் ஆங்கிலம்',
      emailLabel: 'வணிக மின்னஞ்சல்',
      emailNotConfigured:
        'உங்கள் வணிக மின்னஞ்சலைக் காட்ட VITE_CONTACT_EMAIL அமைப்பை உள்ளிடவும்.',
      whatsappLabel: 'வாட்ஸ்அப் ஆலோசனை',
      whatsappAction: 'வாட்ஸ்அப்பில் விசாரணை அனுப்ப',
      whatsappConfigHint:
        'வாட்ஸ்அப் எண் தற்போது மாதிரி நிலையில் உள்ளது. வெளியீட்டிற்கு முன் VITE_WHATSAPP_NUMBER அல்லது siteConfig.ts-ஐ மாற்றவும்.',
      formTitle: 'திட்ட விவரம் மற்றும் விலைப்புள்ளிப் படிவம்',
      formSubtitle: 'தேவையான விவரங்களைத் தெளிவாக அளிப்பது சரியான மதிப்பீட்டை வழங்க உதவும்.',
      fields: {
        name: 'முழுப் பெயர்',
        namePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
        email: 'மின்னஞ்சல் முகவரி',
        emailPlaceholder: 'you@company.com',
        whatsapp: 'வாட்ஸ்அப் எண்',
        whatsappPlaceholder: 'எ.கா: +94 77 000 0000',
        country: 'நாடு',
        countryPlaceholder: 'எ.கா: இலங்கை, இங்கிலாந்து, ஐக்கிய அரபு அமீரகம்',
        businessType: 'வணிக வகை / துறை',
        businessTypePlaceholder: 'எ.கா: ஹோட்டல், கடை, பயிற்சி நிலையம்',
        service: 'தேவையான சேவை',
        servicePlaceholder: 'சேவையைத் தேர்ந்தெடுக்கவும்',
        budget: 'திட்ட பட்ஜெட் மதிப்பீடு',
        budgetPlaceholder: 'பட்ஜெட் வரம்பைத் தேர்ந்தெடுக்கவும்',
        description: 'திட்ட விவரம்',
        descriptionPlaceholder: 'உங்கள் தேவைகள், தேவையான வசதிகள் மற்றும் கால அளவைக் குறிப்பிடவும்...',
        honeypotLabel: 'இந்தக் கட்டத்தைக் காலியாக விடவும்',
      },
      serviceOptions: [
        { value: 'Website Development', label: 'இணையதள உருவாக்கம்' },
        { value: 'Web Application Development', label: 'வலை செயலி உருவாக்கம்' },
        { value: 'Business Management System', label: 'வணிக மேலாண்மை அமைப்பு' },
        { value: 'E-commerce Website', label: 'மின்-வணிக இணையதளம்' },
        { value: 'Other', label: 'மற்றவை' },
      ],
      budgetOptions: [
        { value: 'Below $150', label: '$150-க்குக் கீழ்' },
        { value: '$150–$300', label: '$150–$300' },
        { value: '$300–$500', label: '$300–$500' },
        { value: '$500–$1,000', label: '$500–$1,000' },
        { value: 'Above $1,000', label: '$1,000-க்கு மேல்' },
        { value: 'Not decided', label: 'இன்னும் முடிவு செய்யவில்லை' },
      ],
      submitButton: 'விசாரணையைச் சமர்ப்பிக்கவும்',
      submittingButton: 'சரிபார்க்கப்படுகிறது...',
      validation: {
        nameRequired: 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.',
        emailRequired: 'தயவுசெய்து உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
        emailInvalid: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
        whatsappRequired: 'தயவுசெய்து உங்கள் வாட்ஸ்அப் எண்ணை உள்ளிடவும்.',
        countryRequired: 'தயவுசெய்து உங்கள் நாட்டை உள்ளிடவும்.',
        businessTypeRequired: 'தயவுசெய்து உங்கள் வணிக வகையைக் குறிப்பிடவும்.',
        serviceRequired: 'தயவுசெய்து தேவையான சேவையைத் தேர்ந்தெடுக்கவும்.',
        budgetRequired: 'தயவுசெய்து பட்ஜெட் மதிப்பீட்டைத் தேர்ந்தெடுக்கவும்.',
        descriptionRequired: 'தயவுசெய்து உங்கள் திட்ட விவரத்தை உள்ளிடவும்.',
        descriptionTooShort: 'உங்கள் திட்டத்தைப் பற்றி குறைந்தது 20 எழுத்துக்களில் விவரிக்கவும்.',
      },
      feedback: {
        backendSuccessTitle: 'விசாரணை வெற்றிகரமாக அனுப்பப்பட்டது',
        backendSuccessText:
          'DigiFlow Solutions-ஐத் தொடர்பு கொண்டமைக்கு நன்றி. உங்கள் திட்ட விவரங்கள் பெறப்பட்டன; விரைவில் உங்களைத் தொடர்பு கொள்வோம்.',
        backendErrorTitle: 'மின்னஞ்சல் சேவை மூலம் அனுப்ப முடியவில்லை',
        backendErrorText:
          'இணைக்கப்பட்ட படிவச் சேவையில் பிழை ஏற்பட்டது. கீழுள்ள வாட்ஸ்அப் பொத்தான் மூலம் உங்கள் விவரங்களை நேரடியாக அனுப்பலாம்.',
        whatsappFallbackTitle: 'வாட்ஸ்அப் மூலம் அனுப்பத் தயார்',
        whatsappFallbackText:
          'இந்தத் தளத்தில் தானியங்கி மின்னஞ்சல் சேவை இன்னும் இணைக்கப்படவில்லை. எனவே, கீழுள்ள பொத்தானை அழுத்தி உங்கள் திட்ட விவரங்களை நேரடியாக வாட்ஸ்அப் வழியாக அனுப்பவும் அல்லது நகலெடுக்கவும்.',
        sendViaWhatsApp: 'வாட்ஸ்அப் வழியாக அனுப்பவும்',
        copySummary: 'திட்ட விவரத்தை நகலெடுக்க',
        copiedConfirmation: 'விவரங்கள் நகலெடுக்கப்பட்டன',
        editForm: 'விவரங்களைத் திருத்த',
      },
    },
    whatsapp: {
      floatingLabel: 'வாட்ஸ்அப்பில் DigiFlow Solutions உடன் உரையாட',
      defaultMessage:
        'வணக்கம் DigiFlow Solutions, உங்கள் இணையதளத்தைப் (தமிழ்) பார்த்தேன். ஒரு டிஜிட்டல் திட்டம் குறித்துப் பேச விரும்புகிறேன்.',
      serviceMessagePrefix:
        'வணக்கம் DigiFlow Solutions, நான் உங்கள் சேவையில் (தமிழ்) ஆர்வமாக உள்ளேன்:',
    },
    footer: {
      tagline: 'நவீன டிஜிட்டல் தீர்வுகள். உங்கள் வியாபாரத்தை எளிதாக்குகிறோம்.',
      description:
        'இலங்கை மற்றும் உலகளாவிய வணிகங்களின் அன்றாடச் செயல்பாடுகளை எளிதாக்கும் AI ஆதரவு இணையதளங்கள் மற்றும் டிஜிட்டல் தீர்வுகள்.',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      servicesTitle: 'எங்கள் சேவைகள்',
      contactTitle: 'தொடர்பு & சேவைப் பகுதி',
      regionsNote: 'இலங்கை மற்றும் சர்வதேச வாடிக்கையாளர்களுக்குச் சேவை',
      languageLabel: 'மொழி ஆதரவு',
      socialTitle: 'இணையத் தொடர்பு',
      socialConfigNote: 'சமூக ஊடக இணைப்புகளை environment settings மூலம் இணைக்கலாம்.',
      copyrightPrefix: '©',
      copyrightSuffix: 'DigiFlow Solutions. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
  },
};
