export type SuryaLang = 'en' | 'ta' | 'hi';

export const SURYA_LANG_LABELS: Record<SuryaLang, string> = {
  en: 'English',
  ta: 'தமிழ்',
  hi: 'हिन्दी',
};

export interface SuryaTranslations {
  brandName: string;
  brandSub: string;
  emergencyBadge: string;
  helplineLabel: string;
  sampleBanner: string;
  searchPlaceholder: string;
  heroTag: string;
  heroTitle: string;
  heroSub: string;
  bookAppointment: string;
  findDoctor: string;
  healthCheck: string;
  emergencyCall: string;
  videoConsult: string;
  specialtiesTitle: string;
  packagesTitle: string;
  doctorsTitle: string;
  storiesTitle: string;
  faqTitle: string;
  keyNumbersTitle: string;
  viewAll: string;
  bookNow: string;
  viewProfile: string;
  demoNotice: string;
  nav: {
    home: string;
    about: string;
    specialties: string;
    doctors: string;
    appointments: string;
    videoConsult: string;
    packages: string;
    portal: string;
    international: string;
    emergency: string;
  };
}

export const SURYA_I18N: Record<SuryaLang, SuryaTranslations> = {
  en: {
    brandName: 'SuryaMed Super Speciality',
    brandSub: 'Command Clinical Network · Chennai · Bengaluru · Hyderabad',
    emergencyBadge: '24×7 Trauma & Cardiac Emergency: 1066',
    helplineLabel: 'Appointment Desk: +91 44 4800 1066',
    sampleBanner: 'Sample Data · Demo Hospital Portal (No real patient data collected)',
    searchPlaceholder: 'Search doctors, specialties, health packages, or campuses...',
    heroTag: 'CLINICAL COMMAND DASHBOARD · SAMPLE DATA',
    heroTitle: 'Precision Tertiary Care, Coordinated in Real Time.',
    heroSub:
      'Integrated multi-speciality hospital network offering robotic surgery, 24×7 cardiac trauma response, digital health records, and multilingual patient care.',
    bookAppointment: 'Book Appointment',
    findDoctor: 'Find a Doctor',
    healthCheck: 'Health Packages',
    emergencyCall: 'Emergency 1066',
    videoConsult: 'Video Consult',
    specialtiesTitle: 'Centres of Clinical Excellence',
    packagesTitle: 'Preventive Health Check Packages (Sample INR)',
    doctorsTitle: 'Senior Clinical Specialists',
    storiesTitle: 'Patient Recovery Stories (Sample)',
    faqTitle: 'Frequently Asked Questions',
    keyNumbersTitle: 'Network Clinical Telemetry (Sample)',
    viewAll: 'View All',
    bookNow: 'Book Slot',
    viewProfile: 'View Profile',
    demoNotice: 'Demo Mode: Bookings, video calls, and portal actions are simulated locally.',
    nav: {
      home: 'Home',
      about: 'About',
      specialties: 'Specialties',
      doctors: 'Find a Doctor',
      appointments: 'Appointments',
      videoConsult: 'Video Consult',
      packages: 'Health Packages',
      portal: 'Patient Portal',
      international: 'International',
      emergency: 'Emergency & Contact',
    },
  },
  ta: {
    brandName: 'சூர்யா மெட் சிறப்பு மருத்துவமனை',
    brandSub: 'மருத்துவ வலைப்பின்னல் · சென்னை · பெங்களூரு · ஹைதராபாத்',
    emergencyBadge: '24×7 அவசர சிகிச்சை & இதய பிரிவு: 1066',
    helplineLabel: 'முன்பதிவு உதவி: +91 44 4800 1066',
    sampleBanner: 'மாதிரி தரவு · டெமோ மருத்துவமனை தளம் (உண்மையான நோயாளி தரவு இல்லை)',
    searchPlaceholder: 'மருத்துவர், துறை, பரிசோதனை தொகுப்புகளைத் தேடுங்கள்...',
    heroTag: 'மருத்துவக் கட்டுப்பாட்டுப் பலகை · மாதிரி தரவு',
    heroTitle: 'நவீன உயர்தர மருத்துவ சிகிச்சை, உடனுக்குடன் ஒருங்கிணைப்பு.',
    heroSub:
      'ரோபோடிக் அறுவை சிகிச்சை, 24×7 இதய அவசர சிகிச்சை, டிஜிட்டல் மருத்துவ அறிக்கைகள் மற்றும் பன்மொழி நோயாளி சேவை.',
    bookAppointment: 'நேரம் முன்பதிவு',
    findDoctor: 'மருத்துவரைத் தேடு',
    healthCheck: 'உடல்நலப் பரிசோதனை',
    emergencyCall: 'அவசர உதவி 1066',
    videoConsult: 'வீடியோ ஆலோசனை',
    specialtiesTitle: 'சிறப்பு மருத்துவத் துறைகள்',
    packagesTitle: 'முழு உடல் பரிசோதனை தொகுப்புகள் (மாதிரி விலை)',
    doctorsTitle: 'மூத்த சிறப்பு மருத்துவர்கள்',
    storiesTitle: 'நோயாளி குணமடைந்த கதைகள் (மாதிரி)',
    faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    keyNumbersTitle: 'மருத்துவமனை புள்ளிவிவரங்கள் (மாதிரி)',
    viewAll: 'அனைத்தும் காண்க',
    bookNow: 'முன்பதிவு செய்',
    viewProfile: 'சுயவிவரம்',
    demoNotice: 'டெமோ முறை: முன்பதிவு மற்றும் வீடியோ அழைப்புகள் மாதிரியாக இயக்கப்படுகின்றன.',
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      specialties: 'துறைகள்',
      doctors: 'மருத்துவர்கள்',
      appointments: 'முன்பதிவு',
      videoConsult: 'வீடியோ ஆலோசனை',
      packages: 'பரிசோதனைகள்',
      portal: 'நோயாளி தளம்',
      international: 'வெளிநாட்டு சேவை',
      emergency: 'அவசரம் & தொடர்பு',
    },
  },
  hi: {
    brandName: 'सूर्यामेड सुपर स्पेशलिटी हॉस्पिटल',
    brandSub: 'क्लिनिकल नेटवर्क · चेन्नई · बेंगलुरु · हैदराबाद',
    emergencyBadge: '24×7 ट्रॉमा एवं हृदय आपातकाल: 1066',
    helplineLabel: 'अपॉइंटमेंट हेल्पलाइन: +91 44 4800 1066',
    sampleBanner: 'सैंपल डेटा · डेमो हॉस्पिटल पोर्टल (कोई वास्तविक रोगी डेटा नहीं)',
    searchPlaceholder: 'डॉक्टर, विभाग, हेल्थ पैकेज या कैंपस खोजें...',
    heroTag: 'क्लिनिकल कमांड डैशबोर्ड · सैंपल डेटा',
    heroTitle: 'उच्च-स्तरीय चिकित्सा सेवा, रीयल-टाइम समन्वय के साथ।',
    heroSub:
      'रोबोटिक सर्जरी, 24×7 कार्डियक ट्रॉमा रिस्पॉन्स, डिजिटल हेल्थ रिकॉर्ड और बहुभाषी रोगी देखभाल।',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    findDoctor: 'डॉक्टर खोजें',
    healthCheck: 'हेल्थ पैकेज',
    emergencyCall: 'आपातकाल 1066',
    videoConsult: 'वीडियो परामर्श',
    specialtiesTitle: 'उत्कृष्टता के प्रमुख विभाग',
    packagesTitle: 'प्रिवेंटिव हेल्थ चेक पैकेज (सैंपल मूल्य)',
    doctorsTitle: 'वरिष्ठ विशेषज्ञ डॉक्टर',
    storiesTitle: 'रोगी स्वास्थ्य लाभ कहानियाँ (सैंपल)',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    keyNumbersTitle: 'नेटवर्क क्लिनिकल आँकड़े (सैंपल)',
    viewAll: 'सभी देखें',
    bookNow: 'स्लॉट बुक करें',
    viewProfile: 'प्रोफ़ाइल देखें',
    demoNotice: 'डेमो मोड: बुकिंग, वीडियो कॉल और पोर्टल क्रियाएँ केवल परीक्षण हेतु सिम्युलेटेड हैं।',
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      specialties: 'विभाग',
      doctors: 'डॉक्टर खोजें',
      appointments: 'अपॉइंटमेंट',
      videoConsult: 'वीडियो परामर्श',
      packages: 'हेल्थ पैकेज',
      portal: 'रोगी पोर्टल',
      international: 'अंतर्राष्ट्रीय रोगी',
      emergency: 'आपातकाल और संपर्क',
    },
  },
};
