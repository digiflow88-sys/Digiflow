export type ProjectCategory = 'websites' | 'webapps' | 'management';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  image: string;
  /**
   * Configure a verified live deployment URL when an interactive demo is hosted.
   * Keep null for concept/demonstration projects without a hosted live preview.
   */
  liveDemoUrl: string | null;
  isDemo: true;
  stack: string[];
  en: {
    title: string;
    categoryLabel: string;
    statusLabel: string;
    shortDescription: string;
    overview: string;
    targetAudience: string;
    features: string[];
  };
  ta: {
    title: string;
    categoryLabel: string;
    statusLabel: string;
    shortDescription: string;
    overview: string;
    targetAudience: string;
    features: string[];
  };
}

export const portfolioProjects: ProjectItem[] = [
  {
    id: 'hotel-booking-website',
    category: 'websites',
    image: '/src/assets/images/project_hotel_booking_1797062353171.jpg',
    liveDemoUrl: 'https://hotelmandemo.netlify.app/',
    isDemo: true,
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Enquiry'],
    en: {
      title: 'Hotel Booking Website',
      categoryLabel: 'Business Websites',
      statusLabel: 'Demo Project',
      shortDescription:
        'A conversion-focused hospitality showcase built for boutique hotels, villas, and guest houses to present rooms and capture direct booking enquiries.',
      overview:
        'Designed to help hospitality businesses reduce reliance on third-party portals by highlighting property ambiance, room availability details, and direct WhatsApp reservation enquiries.',
      targetAudience: 'Hotels, Resorts & Guest Houses',
      features: [
        'Hotel information & property highlights',
        'Interactive room gallery',
        'Room specifications & amenity details',
        'Structured booking enquiry form',
        'Direct WhatsApp contact integration',
      ],
    },
    ta: {
      title: 'ஹோட்டல் முன்பதிவு இணையதளம்',
      categoryLabel: 'வணிக இணையதளங்கள்',
      statusLabel: 'மாதிரித் திட்டம்',
      shortDescription:
        'ஹோட்டல்கள், வில்லாக்கள் மற்றும் விருந்தினர் இல்லங்கள் தங்கள் அறைகளைக் காட்சிப்படுத்தி நேரடி முன்பதிவு விசாரணைகளைப் பெற உருவாக்கப்பட்ட இணையதள வடிவமைப்பு.',
      overview:
        'மூன்றாம் தரப்பு தளங்களை மட்டும் சார்ந்திருக்காமல், விடுதியின் சிறப்பு அம்சங்கள், அறை விவரங்கள் மற்றும் நேரடி வாட்ஸ்அப் முன்பதிவு வசதிகளுடன் வடிவமைக்கப்பட்டுள்ளது.',
      targetAudience: 'ஹோட்டல்கள் மற்றும் விருந்தினர் இல்லங்கள்',
      features: [
        'ஹோட்டல் மற்றும் வசதிகள் பற்றிய முழு விவரம்',
        'அறைகளின் புகைப்படத் தொகுப்பு',
        'அறை விவரங்கள் மற்றும் கட்டணத் தகவல்கள்',
        'நேரடி முன்பதிவு விசாரணைப் படிவம்',
        'உடனடி வாட்ஸ்அப் தொடர்பு வசதி',
      ],
    },
  },
  {
    id: 'restaurant-website',
    category: 'websites',
    image: '/src/assets/images/project_restaurant_site_1797062353984.jpg',
    liveDemoUrl: null,
    isDemo: true,
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Orders'],
    en: {
      title: 'Restaurant Website',
      categoryLabel: 'Business Websites',
      statusLabel: 'Concept Project',
      shortDescription:
        'A mobile-friendly dining and menu showcase enabling restaurants and cafés to present dishes clearly and receive instant order enquiries.',
      overview:
        'Structured around fast menu browsing on mobile phones, categorized food sections, dining location details, and direct WhatsApp ordering for takeaway or table enquiries.',
      targetAudience: 'Restaurants, Cafés & Catering Services',
      features: [
        'Digital food menu presentation',
        'Organized food categories',
        'Restaurant information & opening hours',
        'Online order enquiry workflow',
        'Direct WhatsApp contact integration',
      ],
    },
    ta: {
      title: 'உணவக இணையதளம்',
      categoryLabel: 'வணிக இணையதளங்கள்',
      statusLabel: 'மாதிரித் திட்டம்',
      shortDescription:
        'உணவகங்கள் மற்றும் கஃபேக்கள் தங்கள் உணவுப் பட்டியலைத் தெளிவாகக் காட்சிப்படுத்தி நேரடி ஆர்டர் விசாரணைகளைப் பெற வடிவமைக்கப்பட்ட இணையதளம்.',
      overview:
        'கைபேசியில் எளிதாகப் பார்க்கக்கூடிய உணவு வகைகள், உணவகத் தகவல்கள் மற்றும் உடனடி வாட்ஸ்அப் ஆர்டர் விசாரணை வசதியுடன் உருவாக்கப்பட்டுள்ளது.',
      targetAudience: 'உணவகங்கள் மற்றும் கேட்டரிங் சேவைகள்',
      features: [
        'டிஜிட்டல் உணவுப் பட்டியல் வடிவமைப்பு',
        'பிரிவு வாரியான உணவு வகைகள்',
        'உணவக முகவரி மற்றும் நேர விவரங்கள்',
        'ஆன்லைன் ஆர்டர் விசாரணை வசதி',
        'நேரடி வாட்ஸ்அப் தொடர்பு இணைப்பு',
      ],
    },
  },
  {
    id: 'inventory-management-system',
    category: 'management',
    image: '/src/assets/images/project_inventory_app_1797062352681.jpg',
    liveDemoUrl: 'https://inventory-management-ry7m.netlify.app/',
    isDemo: true,
    stack: ['React', 'TypeScript', 'Database Integration', 'Role Access'],
    en: {
      title: 'Inventory Management System',
      categoryLabel: 'Management Systems',
      statusLabel: 'Demo Project',
      shortDescription:
        'A centralized stock and sales tracking application engineered for retail and wholesale businesses to prevent stockouts and manual ledger errors.',
      overview:
        'Replaces scattered spreadsheets with structured product catalogs, live stock level adjustments, low-stock warning thresholds, and operational sales summaries.',
      targetAudience: 'Retail Stores, Distributors & Warehouses',
      features: [
        'Product catalog & SKU management',
        'Real-time stock tracking',
        'Daily sales management',
        'Automated low stock alerts',
        'Executive dashboard and reports',
      ],
    },
    ta: {
      title: 'சரக்கு மேலாண்மை அமைப்பு',
      categoryLabel: 'மேலாண்மை அமைப்புகள்',
      statusLabel: 'மாதிரித் திட்டம்',
      shortDescription:
        'சில்லறை மற்றும் மொத்த விற்பனை நிறுவனங்கள் பொருட்களின் இருப்பையும் விற்பனையையும் துல்லியமாகக் கண்காணிக்க வடிவமைக்கப்பட்ட வலை செயலி.',
      overview:
        'பழைய எக்செல் தாள்களுக்குப் பதிலாகப் பொருட்கள் பட்டியல், கையிருப்பு மாற்றங்கள், குறைந்த இருப்பு எச்சரிக்கைகள் மற்றும் விற்பனை அறிக்கைகளை ஒரே இடத்தில் வழங்குகிறது.',
      targetAudience: 'கடைகள், விநியோகஸ்தர்கள் மற்றும் கிடங்குகள்',
      features: [
        'பொருட்கள் மற்றும் SKU மேலாண்மை',
        'நிகழ்நேர சரக்குக் கண்காணிப்பு',
        'தினசரி விற்பனைப் பதிவு மற்றும் மேலாண்மை',
        'குறைந்த இருப்பு எச்சரிக்கை அறிவிப்புகள்',
        'முதன்மைப் பலகை மற்றும் அறிக்கைகள்',
      ],
    },
  },
  {
    id: 'student-management-system',
    category: 'webapps',
    image: '/src/assets/images/project_student_portal_1797062352721.jpg',
    liveDemoUrl: null,
    isDemo: true,
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Structured Database'],
    en: {
      title: 'Student Management System',
      categoryLabel: 'Web Applications',
      statusLabel: 'Demo Project',
      shortDescription:
        'An organized academic administration platform for institutes, academies, and training centers to manage student profiles, attendance, and fees.',
      overview:
        'Streamlines daily school and tuition institute administration by unifying student records, class schedules, attendance logs, fee payment tracking, and term reports.',
      targetAudience: 'Schools, Academies & Training Centers',
      features: [
        'Centralized student records',
        'Class & batch management',
        'Daily attendance tracking',
        'Fee tracking & payment ledger',
        'Academic & administrative reports',
      ],
    },
    ta: {
      title: 'மாணவர் மேலாண்மை அமைப்பு',
      categoryLabel: 'வலை செயலிகள்',
      statusLabel: 'மாதிரித் திட்டம்',
      shortDescription:
        'பள்ளிகள், பயிற்சி நிலையங்கள் மற்றும் கல்வி நிறுவனங்கள் மாணவர் விவரங்கள், வருகைப்பதிவு மற்றும் கட்டணங்களை நிர்வகிக்க உருவாக்கப்பட்ட அமைப்பு.',
      overview:
        'மாணவர் பதிவுகள், வகுப்பு விவரங்கள், தினசரி வருகைப்பதிவு, கட்டண நிலுவைக் கண்காணிப்பு மற்றும் அறிக்கைகளை ஒரே தளத்தில் எளிமையாகக் கையாள உதவுகிறது.',
      targetAudience: 'பள்ளிகள் மற்றும் பயிற்சி நிலையங்கள்',
      features: [
        'முழுமையான மாணவர் விவரப் பதிவுகள்',
        'வகுப்பு மற்றும் பிரிவு மேலாண்மை',
        'தினசரி வருகைப் பதிவு கண்காணிப்பு',
        'கட்டண விவரம் மற்றும் நிலுவை மேலாண்மை',
        'விரிவான கல்வி மற்றும் நிர்வாக அறிக்கைகள்',
      ],
    },
  },
  {
    id: 'business-financial-management',
    category: 'management',
    image: '/src/assets/images/project_financial_dashboard_1797062354273.jpg',
    liveDemoUrl: null,
    isDemo: true,
    stack: ['React', 'TypeScript', 'Analytics', 'Export Reports'],
    en: {
      title: 'Business Financial Management',
      categoryLabel: 'Management Systems',
      statusLabel: 'Demo Project',
      shortDescription:
        'A clear income, expense, and cash-flow tracking dashboard designed to give business owners immediate visibility into monthly financial health.',
      overview:
        'Helps small and medium enterprises record incoming revenue, categorize operating expenses, review monthly profit summaries, and inspect visual cash-flow trends.',
      targetAudience: 'SMEs, Service Agencies & Entrepreneurs',
      features: [
        'Structured income management',
        'Categorized expense management',
        'Clear financial summaries',
        'Monthly performance reports',
        'Visual dashboard analytics',
      ],
    },
    ta: {
      title: 'வணிக நிதி மேலாண்மை அமைப்பு',
      categoryLabel: 'மேலாண்மை அமைப்புகள்',
      statusLabel: 'மாதிரித் திட்டம்',
      shortDescription:
        'நிறுவனங்களின் வரவு, செலவு மற்றும் மாதாந்திர நிதி நிலையைத் தெளிவாகக் கண்காணிக்க வடிவமைக்கப்பட்ட வணிக நிதி மேலாண்மைத் தளம்.',
      overview:
        'சிறு மற்றும் நடுத்தர வணிகங்கள் தங்கள் வருமானம், செயல்பாட்டுச் செலவுகள், மாதாந்திர லாப நட்ட விவரங்கள் மற்றும் நிதிப் போக்குகளை எளிதில் ஆய்வு செய்ய உதவுகிறது.',
      targetAudience: 'சிறு மற்றும் நடுத்தர வணிக நிறுவனங்கள்',
      features: [
        'வருமான விவரப் பதிவு மற்றும் மேலாண்மை',
        'வகைப்படுத்தப்பட்ட செலவு மேலாண்மை',
        'தெளிவான நிதிச் சுருக்க அறிக்கைகள்',
        'மாதாந்திர செயல்பாட்டு அறிக்கைகள்',
        'வரைபடப் பகுப்பாய்வுப் பலகை',
      ],
    },
  },
];
