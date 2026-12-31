export type SchoolLang = 'en' | 'ta' | 'hi';

export const SCHOOL_LANG_LABELS: Record<SchoolLang, string> = {
  en: 'English',
  ta: 'தமிழ்',
  hi: 'हिन्दी',
};

export interface SchoolI18nDict {
  heroEyebrow: string;
  heroTitle: string;
  heroSub: string;
  applyNow: string;
  exploreTour: string;
  openPortal: string;
  sampleBanner: string;
  navLabels: Record<string, string>;
  sectionTitles: {
    about: string;
    academics: string;
    admissions: string;
    faculty: string;
    facilities: string;
    studentLife: string;
    gallery: string;
    newsEvents: string;
    feesTransport: string;
    portals: string;
    contact: string;
    tourHeading: string;
    principalHeading: string;
    exploreBandTitle: string;
    noticesTitle: string;
    transitTitle: string;
  };
}

export const T5_I18N: Record<SchoolLang, SchoolI18nDict> = {
  en: {
    heroEyebrow: 'IB WORLD CONTINUUM · NET-ZERO ECO CAMPUS · SAMPLE DATA',
    heroTitle: 'Minimalist Global Learning Rooted in Sustainability.',
    heroSub: 'Inquiry-based IB PYP, MYP, and Diploma programmes across sunlit timber studios, multilingual heritage tracks (English, Tamil, Hindi), and interactive virtual campus walks.',
    applyNow: 'Online Admission Enquiry',
    exploreTour: 'Launch 360° Virtual Campus Tour',
    openPortal: 'Student / Parent / Teacher Portal',
    sampleBanner: 'Sample Demo School Website · All student records, fees, portals, and payments are simulated.',
    navLabels: {
      home: 'Home',
      about: 'About & Vision',
      academics: 'Academics',
      admissions: 'Admissions',
      faculty: 'Faculty',
      facilities: 'Facilities',
      'student-life': 'Campus Tour & Life',
      gallery: 'Gallery',
      'news-events': 'News & Calendar',
      'fees-transport': 'Fees & Transport',
      portals: 'Demo Portals',
      contact: 'Contact & Safety',
    },
    sectionTitles: {
      about: 'About Verdant Valley & Principal Message',
      academics: 'IB Curriculum by Grade Band',
      admissions: 'Admissions Enquiry & Status Tracker',
      faculty: 'Faculty Mentors & Advisors',
      facilities: 'Eco-Campus Facilities & Labs',
      studentLife: 'Virtual Campus Tour & Student Life',
      gallery: 'Campus & Illustrated Event Gallery',
      newsEvents: 'News, Notices & Academic Calendar',
      feesTransport: 'Fee Structure, Demo Pay & GPS Transport',
      portals: 'Role-Isolated Student, Parent & Teacher Portals',
      contact: 'Campus Map, Contact & Child Safety Policy',
      tourHeading: 'Interactive 6-Zone Virtual Campus Tour',
      principalHeading: "Principal's Message — Dr. Henrik Lindholm",
      exploreBandTitle: 'Explore Labs, Faculty, Illustrated Gallery & Safe Policy',
      noticesTitle: 'Latest Notices & Calendar',
      transitTitle: 'Safe Campus Transit & FAQs',
    },
  },
  ta: {
    heroEyebrow: 'சர்வதேச ஐபி கல்வி வளாகம் · பசுமைப் பள்ளி · மாதிரி தரவு',
    heroTitle: 'நிலைத்தன்மையுடன் கூடிய உலகளாவிய எளிய கல்வி.',
    heroSub: 'சூரிய ஒளி வகுப்பறைகள், ஆங்கிலம், தமிழ் மற்றும் இந்தி மொழிப் பிரிவுகளுடன் கூடிய ஐபி பாடத்திட்டம் மற்றும் மெய்நிகர் வளாக உலா.',
    applyNow: 'மாணவர் சேர்க்கை விண்ணப்பம்',
    exploreTour: 'மெய்நிகர் வளாக உலா தொடங்க',
    openPortal: 'மாணவர் / பெற்றோர் / ஆசிரியர் உள்நுழைவு',
    sampleBanner: 'மாதிரிப் பள்ளி இணையதளம் · அனைத்து மாணவர் விவரங்கள், கட்டணம் மற்றும் உள்நுழைவுகள் சோதனைக்காக மட்டுமே.',
    navLabels: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      academics: 'பாடத்திட்டம்',
      admissions: 'சேர்க்கை',
      faculty: 'ஆசிரியர்கள்',
      facilities: 'வசதிகள்',
      'student-life': 'வளாக உலா & வாழ்க்கை',
      gallery: 'படத்தொகுப்பு',
      'news-events': 'செய்திகள் & நாட்காட்டி',
      'fees-transport': 'கட்டணம் & பேருந்து',
      portals: 'உள்நுழைவு தளம்',
      contact: 'தொடர்பு & பாதுகாப்பு',
    },
    sectionTitles: {
      about: 'வெர்டன்ட் வேலி பள்ளி & முதல்வர் செய்தி',
      academics: 'வகுப்பு வாரியான ஐபி பாடத்திட்டம்',
      admissions: 'ஆன்லைன் சேர்க்கை & நிலை அறியும் வசதி',
      faculty: 'ஆசிரியர் குழு',
      facilities: 'பசுமை வளாக ஆய்வகங்கள் & வசதிகள்',
      studentLife: 'மெய்நிகர் வளாக உலா & மாணவர் செயல்பாடுகள்',
      gallery: 'பள்ளி நிகழ்வு & வளாக படத்தொகுப்பு',
      newsEvents: 'செய்திகள், அறிவிப்புகள் & கல்வி நாட்காட்டி',
      feesTransport: 'கட்டண விவரம் & பள்ளி பேருந்து வழித்தடங்கள்',
      portals: 'மாணவர், பெற்றோர் மற்றும் ஆசிரியர் தளம்',
      contact: 'வளாக வரைபடம், தொடர்பு & குழந்தை பாதுகாப்பு கொள்கை',
      tourHeading: '6-மண்டல மெய்நிகர் வளாக உலா',
      principalHeading: 'முதல்வர் செய்தி — டாக்டர் ஹென்ரிக் லிண்டோல்ம்',
      exploreBandTitle: 'ஆய்வகங்கள், ஆசிரியர்கள், படத்தொகுப்பு & பாதுகாப்பு கொள்கை',
      noticesTitle: 'சமீபத்திய அறிவிப்புகள் & நாட்காட்டி',
      transitTitle: 'பாதுகாப்பான பள்ளிப் பேருந்து & கேள்விகள்',
    },
  },
  hi: {
    heroEyebrow: 'अंतर्राष्ट्रीय आईबी विश्व विद्यालय · हरित परिसर · नमूना डेटा',
    heroTitle: 'प्रकृति और आधुनिक सोच पर आधारित वैश्विक शिक्षा।',
    heroSub: 'धूप से रोशन कक्षाओं, अंग्रेजी-तमिल-हिंदी भाषा ट्रैक और इंटरैक्टिव वर्चुअल कैंपस टूर के साथ समग्र आईबी पाठ्यक्रम।',
    applyNow: 'ऑनलाइन प्रवेश पूछताछ',
    exploreTour: 'वर्चुअल कैंपस टूर देखें',
    openPortal: 'छात्र / अभिभावक / शिक्षक पोर्टल',
    sampleBanner: 'नमूना डेमो स्कूल वेबसाइट · सभी छात्र रिकॉर्ड, शुल्क और भुगतान केवल डेमो हेतु हैं।',
    navLabels: {
      home: 'मुख्य पृष्ठ',
      about: 'परिचय एवं दृष्टिकोण',
      academics: 'शैक्षणिक',
      admissions: 'प्रवेश प्रक्रिया',
      faculty: 'शिक्षक मंडल',
      facilities: 'सुविधाएं',
      'student-life': 'कैंपस टूर और जीवन',
      gallery: 'चित्र दीर्घा',
      'news-events': 'समाचार व कैलेंडर',
      'fees-transport': 'शुल्क व परिवहन',
      portals: 'डेमो पोर्टल',
      contact: 'संपर्क व सुरक्षा',
    },
    sectionTitles: {
      about: 'विद्यालय परिचय और प्राचार्य संदेश',
      academics: 'कक्षावार आईबी पाठ्यक्रम',
      admissions: 'प्रवेश आवेदन और स्थिति ट्रैकिंग',
      faculty: 'अकादमिक संकाय',
      facilities: 'परिसर प्रयोगशालाएं और सुविधाएं',
      studentLife: 'वर्चुअल कैंपस टूर और छात्र जीवन',
      gallery: 'परिसर और चित्रित कार्यक्रम गैलरी',
      newsEvents: 'ताज़ा समाचार, सूचनाएं और शैक्षणिक कैलेंडर',
      feesTransport: 'शुल्क संरचना, डेमो भुगतान और बस मार्ग',
      portals: 'छात्र, अभिभावक और शिक्षक डेमो पोर्टल',
      contact: 'मानचित्र, संपर्क और बाल सुरक्षा नीति',
      tourHeading: 'इंटरैक्टिव 6-ज़ोन वर्चुअल कैंपस टूर',
      principalHeading: 'प्राचार्य संदेश — डॉ. हेनरिक लिंडहोम',
      exploreBandTitle: 'प्रयोगशालाएं, संकाय, गैलरी और सुरक्षा नीति देखें',
      noticesTitle: 'नवीनतम सूचनाएं और कैलेंडर',
      transitTitle: 'सुरक्षित स्कूल बस और सामान्य प्रश्न',
    },
  },
};
