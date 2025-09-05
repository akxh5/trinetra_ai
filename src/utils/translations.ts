export type Language = 'en' | 'hi';

export const translations = {
  en: {
    // Common
    language: 'Language',
    english: 'English',
    hindi: 'हिंदी',
    back: 'Back',
    logout: 'Logout',
    
    // Home Page
    title: 'Trinetra',
    tagline: 'AI-Powered Crowd Safety for Simhastha 2028',
    getStarted: 'Get Started',
    
    // Auth Page
    welcomeBack: 'Welcome Back',
    joinTrinetra: 'Join Trinetra',
    signInAccount: 'Sign in to your account',
    createAccount: 'Create your account',
    emailAddress: 'Email Address',
    enterEmail: 'Enter your email',
    password: 'Password',
    enterPassword: 'Enter your password',
    selectRole: 'Select Role',
    admin: 'Admin',
    volunteer: 'Volunteer',
    signIn: 'Sign In',
    createAccountBtn: 'Create Account',
    noAccount: "Don't have an account? Sign up",
    haveAccount: "Already have an account? Sign in",
    
    // Dashboard Common
    dashboardTitle: 'Trinetra Dashboard',
    welcomeAdmin: 'Welcome back, Administrator',
    welcomeVolunteer: 'Welcome back, Volunteer',
    lastUpdated: 'Last updated',
    
    // Metrics
    peopleCount: 'People Count',
    currentAttendees: 'Current attendees',
    chaosScore: 'Chaos Score',
    realTimeAnalysis: 'Real-time analysis',
    riskLevel: 'Risk Level',
    systemAssessment: 'System assessment',
    safe: 'SAFE',
    warning: 'WARNING',
    danger: 'DANGER',
    
    // Admin Actions
    triggerPA: 'Trigger PA Announcement',
    deployVolunteers: 'Deploy Volunteers',
    openSmartGate: 'Open Smart Gate',
    systemAlerts: 'System Alerts',
    noSystemAlerts: 'No system alerts',
    allSystemsNormal: 'All systems operating normally',
    
    // Volunteer Specific
    currentArea: 'Current Area',
    yourLocation: 'Your assigned location',
    areaStatus: 'Current area status',
    reportIncident: 'Report Incident',
    requestBackup: 'Request Backup',
    currentTasks: 'Current Tasks',
    areaNotifications: 'Area Notifications',
    noAreaNotifications: 'No notifications for your area',
    
    // Tasks
    monitorCrowd: 'Monitor crowd flow at Gate A',
    assistElderly: 'Assist elderly pilgrims',
    active: 'Active',
    ongoing: 'Ongoing',
    
    // Zone
    zoneAMainGate: 'Zone A - Main Gate'
  },
  
  hi: {
    // Common
    language: 'भाषा',
    english: 'English',
    hindi: 'हिंदी',
    back: 'वापस',
    logout: 'लॉगआउट',
    
    // Home Page
    title: 'त्रिनेत्र',
    tagline: 'सिंहस्थ 2028 के लिए AI-संचालित भीड़ सुरक्षा',
    getStarted: 'शुरू करें',
    
    // Auth Page
    welcomeBack: 'वापस स्वागत है',
    joinTrinetra: 'त्रिनेत्र में शामिल हों',
    signInAccount: 'अपने खाते में साइन इन करें',
    createAccount: 'अपना खाता बनाएं',
    emailAddress: 'ईमेल पता',
    enterEmail: 'अपना ईमेल दर्ज करें',
    password: 'पासवर्ड',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    selectRole: 'भूमिका चुनें',
    admin: 'प्रशासक',
    volunteer: 'स्वयंसेवक',
    signIn: 'साइन इन',
    createAccountBtn: 'खाता बनाएं',
    noAccount: "खाता नहीं है? साइन अप करें",
    haveAccount: "पहले से खाता है? साइन इन करें",
    
    // Dashboard Common
    dashboardTitle: 'त्रिनेत्र डैशबोर्ड',
    welcomeAdmin: 'वापस स्वागत है, प्रशासक',
    welcomeVolunteer: 'वापस स्वागत है, स्वयंसेवक',
    lastUpdated: 'अंतिम अपडेट',
    
    // Metrics
    peopleCount: 'लोगों की संख्या',
    currentAttendees: 'वर्तमान उपस्थित',
    chaosScore: 'अराजकता स्कोर',
    realTimeAnalysis: 'रियल-टाइम विश्लेषण',
    riskLevel: 'जोखिम स्तर',
    systemAssessment: 'सिस्टम मूल्यांकन',
    safe: 'सुरक्षित',
    warning: 'चेतावनी',
    danger: 'खतरा',
    
    // Admin Actions
    triggerPA: 'PA घोषणा ट्रिगर करें',
    deployVolunteers: 'स्वयंसेवकों को तैनात करें',
    openSmartGate: 'स्मार्ट गेट खोलें',
    systemAlerts: 'सिस्टम अलर्ट',
    noSystemAlerts: 'कोई सिस्टम अलर्ट नहीं',
    allSystemsNormal: 'सभी सिस्टम सामान्य रूप से काम कर रहे हैं',
    
    // Volunteer Specific
    currentArea: 'वर्तमान क्षेत्र',
    yourLocation: 'आपका निर्दिष्ट स्थान',
    areaStatus: 'वर्तमान क्षेत्र की स्थिति',
    reportIncident: 'घटना की रिपोर्ट करें',
    requestBackup: 'बैकअप का अनुरोध करें',
    currentTasks: 'वर्तमान कार्य',
    areaNotifications: 'क्षेत्र अधिसूचनाएं',
    noAreaNotifications: 'आपके क्षेत्र के लिए कोई अधिसूचना नहीं',
    
    // Tasks
    monitorCrowd: 'गेट A पर भीड़ के प्रवाह की निगरानी करें',
    assistElderly: 'बुजुर्ग तीर्थयात्रियों की सहायता करें',
    active: 'सक्रिय',
    ongoing: 'चालू',
    
    // Zone
    zoneAMainGate: 'जोन A - मुख्य गेट'
  }
};

export const getTranslation = (key: string, language: Language): string => {
  const keys = key.split('.');
  let value: any = translations[language];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};