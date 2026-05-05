export type Language =
  | "English"
  | "Hindi"
  | "Telugu"
  | "Tamil"
  | "Kannada"
  | "Malayalam";

export interface Translations {
  selectLanguage: string;
  languageSubtitle: string;
  appName: string;
  appTagline: string;
  disclaimer: string;
  symptomsPlaceholder: string;
  checkNow: string;
  uploadReport: string;
  emergency: string;
  analyzing: string;
  possibleConditions: string;
  urgencyLabel: string;
  mild: string;
  moderate: string;
  emergencyUrgency: string;
  nextSteps: string;
  conditionDisclaimer: string;
  reportTitle: string;
  reportSubtitle: string;
  uploadImage: string;
  analyzeReport: string;
  analyzing2: string;
  abnormalValues: string;
  noAbnormal: string;
  findings: string;
  emergencyTitle: string;
  emergencyMessage: string;
  goToHospital: string;
  callEmergency: string;
  emergencyNote: string;
  loading: string;
  error: string;
  retry: string;
  back: string;
  noSymptomsError: string;
  notADiagnosis: string;
  consultDoctor: string;
  changeLanguage: string;
  recommendation: string;
  noReportError: string;
  tapToUpload: string;
  summary: string;
}

export const LANGUAGES: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "English", label: "English", nativeLabel: "English" },
  { code: "Hindi", label: "Hindi", nativeLabel: "हिंदी" },
  { code: "Telugu", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "Tamil", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "Kannada", label: "Kannada", nativeLabel: "ಕನ್ನಡ" },
  { code: "Malayalam", label: "Malayalam", nativeLabel: "മലയാളം" },
];

const translationsMap: Record<Language, Translations> = {
  English: {
    selectLanguage: "Select Language",
    languageSubtitle: "Choose your preferred language to continue",
    appName: "AI Doctor",
    appTagline: "Medical Triage Assistant",
    disclaimer: "⚠️ This is NOT a medical diagnosis",
    symptomsPlaceholder: "Describe your symptoms here...",
    checkNow: "Check Now",
    uploadReport: "Analyze Report",
    emergency: "Emergency Help",
    analyzing: "Analyzing symptoms...",
    possibleConditions: "Possible Conditions",
    urgencyLabel: "Urgency Level",
    mild: "Mild",
    moderate: "Moderate",
    emergencyUrgency: "Emergency",
    nextSteps: "Next Steps",
    conditionDisclaimer: "This is only a possible condition, not a confirmed diagnosis",
    reportTitle: "Report Analyzer",
    reportSubtitle: "Upload a medical report for analysis",
    uploadImage: "Upload Report Image",
    analyzeReport: "Analyze Report",
    analyzing2: "Analyzing report...",
    abnormalValues: "Abnormal Values Found",
    noAbnormal: "No abnormal values found",
    findings: "Findings",
    emergencyTitle: "Medical Emergency",
    emergencyMessage:
      "This may be a medical emergency.\nGo to the nearest hospital immediately.",
    goToHospital: "Go to Hospital",
    callEmergency: "Call 112",
    emergencyNote: "Do not rely on this app in emergencies",
    loading: "Loading...",
    error: "Something went wrong. Please try again.",
    retry: "Try Again",
    back: "Back",
    noSymptomsError: "Please enter your symptoms first",
    notADiagnosis: "This is NOT a medical diagnosis. Please consult a doctor.",
    consultDoctor: "Please consult a qualified doctor",
    changeLanguage: "Change Language",
    recommendation: "Recommendation",
    noReportError: "Please upload a report image first",
    tapToUpload: "Tap to upload report image",
    summary: "Summary",
  },
  Hindi: {
    selectLanguage: "भाषा चुनें",
    languageSubtitle: "जारी रखने के लिए अपनी पसंदीदा भाषा चुनें",
    appName: "AI Doctor",
    appTagline: "मेडिकल ट्राइज असिस्टेंट",
    disclaimer: "⚠️ यह चिकित्सा निदान नहीं है",
    symptomsPlaceholder: "अपने लक्षण यहाँ लिखें...",
    checkNow: "अभी जांचें",
    uploadReport: "रिपोर्ट विश्लेषण",
    emergency: "आपातकालीन सहायता",
    analyzing: "लक्षणों का विश्लेषण हो रहा है...",
    possibleConditions: "संभावित स्थितियाँ",
    urgencyLabel: "जरूरी स्तर",
    mild: "हल्का",
    moderate: "मध्यम",
    emergencyUrgency: "आपातकाल",
    nextSteps: "अगले कदम",
    conditionDisclaimer: "यह केवल एक संभावित स्थिति है, कोई पुष्टि निदान नहीं",
    reportTitle: "रिपोर्ट विश्लेषक",
    reportSubtitle: "विश्लेषण के लिए मेडिकल रिपोर्ट अपलोड करें",
    uploadImage: "रिपोर्ट छवि अपलोड करें",
    analyzeReport: "रिपोर्ट की जांच करें",
    analyzing2: "रिपोर्ट का विश्लेषण हो रहा है...",
    abnormalValues: "असामान्य मूल्य पाए गए",
    noAbnormal: "कोई असामान्य मूल्य नहीं मिला",
    findings: "निष्कर्ष",
    emergencyTitle: "चिकित्सा आपातकाल",
    emergencyMessage: "यह चिकित्सा आपातकाल हो सकती है।\nतुरंत नजदीकी अस्पताल जाएं।",
    goToHospital: "अस्पताल जाएं",
    callEmergency: "112 कॉल करें",
    emergencyNote: "आपातकाल में इस ऐप पर निर्भर न रहें",
    loading: "लोड हो रहा है...",
    error: "कुछ गलत हुआ। कृपया पुनः प्रयास करें।",
    retry: "पुनः प्रयास करें",
    back: "वापस",
    noSymptomsError: "कृपया पहले अपने लक्षण दर्ज करें",
    notADiagnosis: "यह चिकित्सा निदान नहीं है। कृपया डॉक्टर से मिलें।",
    consultDoctor: "कृपया एक योग्य डॉक्टर से परामर्श करें",
    changeLanguage: "भाषा बदलें",
    recommendation: "सिफारिश",
    noReportError: "कृपया पहले रिपोर्ट छवि अपलोड करें",
    tapToUpload: "रिपोर्ट छवि अपलोड करने के लिए टैप करें",
    summary: "सारांश",
  },
  Telugu: {
    selectLanguage: "భాష ఎంచుకోండి",
    languageSubtitle: "కొనసాగించడానికి మీకు ఇష్టమైన భాషను ఎంచుకోండి",
    appName: "AI Doctor",
    appTagline: "మెడికల్ ట్రియాజ్ అసిస్టెంట్",
    disclaimer: "⚠️ ఇది వైద్య నిర్ధారణ కాదు",
    symptomsPlaceholder: "మీ లక్షణాలను ఇక్కడ వివరించండి...",
    checkNow: "ఇప్పుడు తనిఖీ చేయండి",
    uploadReport: "నివేదిక విశ్లేషణ",
    emergency: "అత్యవసర సహాయం",
    analyzing: "లక్షణాలు విశ్లేషిస్తున్నారు...",
    possibleConditions: "సాధ్యమయ్యే పరిస్థితులు",
    urgencyLabel: "అత్యవసర స్థాయి",
    mild: "తేలికపాటి",
    moderate: "మధ్యస్థ",
    emergencyUrgency: "అత్యవసరం",
    nextSteps: "తదుపరి దశలు",
    conditionDisclaimer: "ఇది కేవలం సాధ్యమయ్యే పరిస్థితి, నిర్ధారించిన వ్యాధి నిర్ధారణ కాదు",
    reportTitle: "నివేదిక విశ్లేషకుడు",
    reportSubtitle: "విశ్లేషణ కోసం వైద్య నివేదికను అప్‌లోడ్ చేయండి",
    uploadImage: "నివేదిక చిత్రాన్ని అప్‌లోడ్ చేయండి",
    analyzeReport: "నివేదికను విశ్లేషించండి",
    analyzing2: "నివేదికను విశ్లేషిస్తున్నారు...",
    abnormalValues: "అసాధారణ విలువలు కనుగొనబడ్డాయి",
    noAbnormal: "అసాధారణ విలువలు కనుగొనబడలేదు",
    findings: "ఫలితాలు",
    emergencyTitle: "వైద్య అత్యవసరం",
    emergencyMessage: "ఇది వైద్య అత్యవసర స్థితి కావచ్చు.\nవెంటనే సమీపంలోని ఆసుపత్రికి వెళ్ళండి.",
    goToHospital: "ఆసుపత్రికి వెళ్ళండి",
    callEmergency: "112 కాల్ చేయండి",
    emergencyNote: "అత్యవసర పరిస్థితుల్లో ఈ యాప్‌పై ఆధారపడవద్దు",
    loading: "లోడ్ అవుతోంది...",
    error: "ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
    retry: "మళ్ళీ ప్రయత్నించండి",
    back: "వెనక్కి",
    noSymptomsError: "దయచేసి ముందు మీ లక్షణాలను నమోదు చేయండి",
    notADiagnosis: "ఇది వైద్య నిర్ధారణ కాదు. దయచేసి వైద్యుడిని సంప్రదించండి.",
    consultDoctor: "దయచేసి అర్హత కలిగిన వైద్యుడిని సంప్రదించండి",
    changeLanguage: "భాష మార్చండి",
    recommendation: "సిఫారసు",
    noReportError: "దయచేసి ముందు నివేదిక చిత్రాన్ని అప్‌లోడ్ చేయండి",
    tapToUpload: "నివేదిక చిత్రాన్ని అప్‌లోడ్ చేయడానికి నొక్కండి",
    summary: "సారాంశం",
  },
  Tamil: {
    selectLanguage: "மொழி தேர்ந்தெடு",
    languageSubtitle: "தொடர உங்கள் விருப்பமான மொழியை தேர்ந்தெடுக்கவும்",
    appName: "AI Doctor",
    appTagline: "மருத்துவ தீர்ப்பு உதவியாளர்",
    disclaimer: "⚠️ இது மருத்துவ நோய் கண்டறிதல் அல்ல",
    symptomsPlaceholder: "உங்கள் அறிகுறிகளை இங்கே விவரிக்கவும்...",
    checkNow: "இப்போது சரிபார்க்கவும்",
    uploadReport: "அறிக்கை பகுப்பாய்வு",
    emergency: "அவசர உதவி",
    analyzing: "அறிகுறிகளை பகுப்பாய்வு செய்கிறது...",
    possibleConditions: "சாத்தியமான நிலைமைகள்",
    urgencyLabel: "அவசர நிலை",
    mild: "லேசானது",
    moderate: "மிதமானது",
    emergencyUrgency: "அவசரநிலை",
    nextSteps: "அடுத்த படிகள்",
    conditionDisclaimer: "இது ஒரு சாத்தியமான நிலை மட்டுமே, உறுதிப்படுத்தப்பட்ட நோயறிதல் அல்ல",
    reportTitle: "அறிக்கை பகுப்பாய்வி",
    reportSubtitle: "பகுப்பாய்வுக்கு மருத்துவ அறிக்கையை பதிவேற்றவும்",
    uploadImage: "அறிக்கை படத்தை பதிவேற்றவும்",
    analyzeReport: "அறிக்கையை பகுப்பாய்வு செய்யவும்",
    analyzing2: "அறிக்கையை பகுப்பாய்வு செய்கிறது...",
    abnormalValues: "அசாதாரண மதிப்புகள் கண்டறியப்பட்டன",
    noAbnormal: "அசாதாரண மதிப்புகள் எதுவும் இல்லை",
    findings: "கண்டுபிடிப்புகள்",
    emergencyTitle: "மருத்துவ அவசரநிலை",
    emergencyMessage:
      "இது மருத்துவ அவசரநிலையாக இருக்கலாம்.\nதாமதிக்காமல் அருகிலுள்ள மருத்துவமனைக்கு செல்லுங்கள்.",
    goToHospital: "மருத்துவமனைக்கு செல்லுங்கள்",
    callEmergency: "112 அழைக்கவும்",
    emergencyNote: "அவசரநிலைகளில் இந்த ஆப்பை நம்பாதீர்கள்",
    loading: "ஏற்றுகிறது...",
    error: "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
    retry: "மீண்டும் முயற்சிக்கவும்",
    back: "பின்னால்",
    noSymptomsError: "முதலில் உங்கள் அறிகுறிகளை உள்ளிடவும்",
    notADiagnosis: "இது மருத்துவ நோய் கண்டறிதல் அல்ல. மருத்துவரை அணுகவும்.",
    consultDoctor: "தகுதிவாய்ந்த மருத்துவரை அணுகவும்",
    changeLanguage: "மொழி மாற்றவும்",
    recommendation: "பரிந்துரை",
    noReportError: "முதலில் அறிக்கை படத்தை பதிவேற்றவும்",
    tapToUpload: "அறிக்கை படத்தை பதிவேற்ற தட்டவும்",
    summary: "சுருக்கம்",
  },
  Kannada: {
    selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    languageSubtitle: "ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ಪ್ರಿಯವಾದ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    appName: "AI Doctor",
    appTagline: "ವೈದ್ಯಕೀಯ ಟ್ರಿಯಾಜ್ ಸಹಾಯಕ",
    disclaimer: "⚠️ ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ಅಲ್ಲ",
    symptomsPlaceholder: "ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಇಲ್ಲಿ ವಿವರಿಸಿ...",
    checkNow: "ಈಗ ಪರೀಕ್ಷಿಸಿ",
    uploadReport: "ವರದಿ ವಿಶ್ಲೇಷಣೆ",
    emergency: "ತುರ್ತು ಸಹಾಯ",
    analyzing: "ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    possibleConditions: "ಸಂಭಾವ್ಯ ಪರಿಸ್ಥಿತಿಗಳು",
    urgencyLabel: "ತುರ್ತು ಮಟ್ಟ",
    mild: "ಸಾಧಾರಣ",
    moderate: "ಮಧ್ಯಮ",
    emergencyUrgency: "ತುರ್ತು",
    nextSteps: "ಮುಂದಿನ ಹಂತಗಳು",
    conditionDisclaimer: "ಇದು ಕೇವಲ ಸಂಭಾವ್ಯ ಸ್ಥಿತಿ, ದೃಢಪಡಿಸಿದ ರೋಗನಿರ್ಣಯ ಅಲ್ಲ",
    reportTitle: "ವರದಿ ವಿಶ್ಲೇಷಕ",
    reportSubtitle: "ವಿಶ್ಲೇಷಣೆಗಾಗಿ ವೈದ್ಯಕೀಯ ವರದಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    uploadImage: "ವರದಿ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    analyzeReport: "ವರದಿ ವಿಶ್ಲೇಷಿಸಿ",
    analyzing2: "ವರದಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    abnormalValues: "ಅಸಾಮಾನ್ಯ ಮೌಲ್ಯಗಳು ಕಂಡುಬಂದಿವೆ",
    noAbnormal: "ಯಾವುದೇ ಅಸಾಮಾನ್ಯ ಮೌಲ್ಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    findings: "ಸಂಶೋಧನೆಗಳು",
    emergencyTitle: "ವೈದ್ಯಕೀಯ ತುರ್ತು",
    emergencyMessage:
      "ಇದು ವೈದ್ಯಕೀಯ ತುರ್ತು ಆಗಿರಬಹುದು.\nತಕ್ಷಣ ಸಮೀಪದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.",
    goToHospital: "ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ",
    callEmergency: "112 ಕರೆ ಮಾಡಿ",
    emergencyNote: "ತುರ್ತು ಸಂದರ್ಭಗಳಲ್ಲಿ ಈ ಆ್ಯಪ್ ಅನ್ನು ನಂಬಬೇಡಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    error: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    back: "ಹಿಂದೆ",
    noSymptomsError: "ದಯವಿಟ್ಟು ಮೊದಲು ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ನಮೂದಿಸಿ",
    notADiagnosis: "ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ಅಲ್ಲ. ದಯವಿಟ್ಟು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    consultDoctor: "ದಯವಿಟ್ಟು ಅರ್ಹ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ",
    changeLanguage: "ಭಾಷೆ ಬದಲಿಸಿ",
    recommendation: "ಶಿಫಾರಸು",
    noReportError: "ದಯವಿಟ್ಟು ಮೊದಲು ವರದಿ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    tapToUpload: "ವರದಿ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    summary: "ಸಾರಾಂಶ",
  },
  Malayalam: {
    selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
    languageSubtitle: "തുടരുന്നതിന് നിങ്ങളുടെ ഇഷ്ടഭാഷ തിരഞ്ഞെടുക്കുക",
    appName: "AI Doctor",
    appTagline: "മെഡിക്കൽ ട്രിയാജ് അസിസ്റ്റന്റ്",
    disclaimer: "⚠️ ഇത് ഒരു വൈദ്യ രോഗനിർണ്ണയം അല്ല",
    symptomsPlaceholder: "നിങ്ങളുടെ ലക്ഷണങ്ങൾ ഇവിടെ വിവരിക്കുക...",
    checkNow: "ഇപ്പോൾ പരിശോധിക്കുക",
    uploadReport: "റിപ്പോർട്ട് വിശകലനം",
    emergency: "അടിയന്തര സഹായം",
    analyzing: "ലക്ഷണങ്ങൾ വിശകലനം ചെയ്യുന്നു...",
    possibleConditions: "സാധ്യമായ അവസ്ഥകൾ",
    urgencyLabel: "അടിയന്തരത നില",
    mild: "ലഘു",
    moderate: "മിതമായ",
    emergencyUrgency: "അടിയന്തരം",
    nextSteps: "അടുത്ത ഘട്ടങ്ങൾ",
    conditionDisclaimer: "ഇത് ഒരു സാധ്യമായ അവസ്ഥ മാത്രമാണ്, സ്ഥിരീകരിച്ച രോഗനിർണ്ണയം അല്ല",
    reportTitle: "റിപ്പോർട്ട് വിശകലകൻ",
    reportSubtitle: "വിശകലനത്തിനായി മെഡിക്കൽ റിപ്പോർട്ട് അപ്‌ലോഡ് ചെയ്യുക",
    uploadImage: "റിപ്പോർട്ട് ചിത്രം അപ്‌ലോഡ് ചെയ്യുക",
    analyzeReport: "റിപ്പോർട്ട് വിശകലനം ചെയ്യുക",
    analyzing2: "റിപ്പോർട്ട് വിശകലനം ചെയ്യുന്നു...",
    abnormalValues: "അസാധാരണ മൂല്യങ്ങൾ കണ്ടെത്തി",
    noAbnormal: "അസാധാരണ മൂല്യങ്ങൾ ഒന്നും കണ്ടെത്തിയില്ല",
    findings: "കണ്ടെത്തലുകൾ",
    emergencyTitle: "വൈദ്യ അടിയന്തരാവസ്ഥ",
    emergencyMessage:
      "ഇത് ഒരു വൈദ്യ അടിയന്തരാവസ്ഥ ആകാം.\nഉടൻ അടുത്തുള്ള ആശുപത്രിയിൽ പോകുക.",
    goToHospital: "ആശുപത്രിയിൽ പോകുക",
    callEmergency: "112 വിളിക്കുക",
    emergencyNote: "അടിയന്തര സാഹചര്യങ്ങളിൽ ഈ ആപ്പിനെ ആശ്രയിക്കരുത്",
    loading: "ലോഡ് ചെയ്യുന്നു...",
    error: "എന്തോ തെറ്റ് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക.",
    retry: "വീണ്ടും ശ്രമിക്കുക",
    back: "പിന്നോട്ട്",
    noSymptomsError: "ദയവായി ആദ്യം നിങ്ങളുടെ ലക്ഷണങ്ങൾ നൽകുക",
    notADiagnosis: "ഇത് ഒരു വൈദ്യ രോഗനിർണ്ണയം അല്ല. ദയവായി ഡോക്ടറെ സമീപിക്കുക.",
    consultDoctor: "ദയവായി ഒരു യോഗ്യനായ ഡോക്ടറെ സമീപിക്കുക",
    changeLanguage: "ഭാഷ മാറ്റുക",
    recommendation: "ശുപാർശ",
    noReportError: "ദയവായി ആദ്യം റിപ്പോർട്ട് ചിത്രം അപ്‌ലോഡ് ചെയ്യുക",
    tapToUpload: "റിപ്പോർട്ട് ചിത്രം അപ്‌ലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",
    summary: "സംഗ്രഹം",
  },
};

export function getTranslations(language: Language): Translations {
  return translationsMap[language] || translationsMap.English;
}
