// API Configuration
const API_CONFIG = {
  healthkei: {
    apiKey: 'YOUR_HEALTHKEI_API_KEY',
    baseUrl: 'https://api.healthkei.com/v2/'
  },
  dialogflow: {
    projectId: 'YOUR_DIALOGFLOW_PROJECT_ID',
    sessionId: 'unique-session-id'
  },
  twilio: {
    sid: 'YOUR_TWILIO_SID',
    token: 'YOUR_TWILIO_TOKEN',
    from: 'YOUR_TWILIO_NUMBER'
  }
};

// Translations
const translations = {
  en: {
    brandTitle: "AI Health Assistant",
    brandP: "Describe your symptoms and I'll suggest likely conditions + prevention",
    initialBot: "Hi — I can suggest possible diseases based on symptoms and show prevention tips. Describe your symptoms now.",
    placeholder: "Type symptoms (e.g., high fever, severe headache, joint pain)",
    send: "Send",
    chips: ["Headache", "Fever + Rash", "Cough + Breathless", "Itchy Skin", "Chest Pain", "Fatigue", "Joint Pain", "Abdominal Pain"],
    results: "Results",
    noDisease: "No disease detected yet",
    symptoms: "Symptoms",
    typeSymptoms: "Type your symptoms in the left panel to see suggestions.",
    prevention: "Prevention",
    preventionTips: "Prevention tips will appear here.",
    note: "This tool provides informational suggestions only — always consult a healthcare professional for diagnosis and treatment.",
    ready: "Ready — enter symptoms to get suggestions",
    noMatch: "No confident match",
    trySpecific: "Try describing symptoms more specifically (duration, severity, location).",
    generalPrevention: "General prevention depends on the condition. Use hygiene, avoid triggers, and consult a doctor.",
    basedOn: "Based on your symptoms, you might have [condition] ([confidence]% confidence). This is not a medical diagnosis.",
    apiError: "Unable to connect to HealthKEI API: [error]. Using local analysis instead.",
    possibleConditions: "Possible conditions based on your symptoms:",
    selectDisease: "Select a disease to see details:"
  },
  bn: {
    brandTitle: "এআই স্বাস্থ্য সহায়ক",
    brandP: "আপনার লক্ষণগুলো বর্ণনা করুন এবং আমি সম্ভাব্য অবস্থা + প্রতিরোধের পরামর্শ দিব",
    initialBot: "হাই — আমি লক্ষণের উপর ভিত্তি করে সম্ভাব্য রোগের পরামর্শ দিতে পারি এবং প্রতিরোধের টিপস দেখাতে পারি. এখন আপনার লক্ষণগুলো বর্ণনা করুন.",
    placeholder: "লক্ষণ টাইপ করুন (যেমন, উচ্চ জ্বর, তীব্র মাথা যন্ত্রণা, জয়েন্ট ব্যথা)",
    send: "পাঠান",
    chips: ["মাথা যন্ত্রণা", "জ্বর + র্যাশ", "কাশি + শ্বাসকষ্ট", "চুলকানি ত্বক", "বুকে ব্যথা", "ক্লান্তি", "জয়েন্ট ব্যথা", "পেট ব্যথা"],
    results: "ফলাফল",
    noDisease: "এখনও কোনো রোগ শনাক্ত হয়নি",
    symptoms: "লক্ষণ",
    typeSymptoms: "পরামর্শ দেখার জন্য বাম প্যানেলে আপনার লক্ষণ টাইপ করুন.",
    prevention: "প্রতিরোধ",
    preventionTips: "প্রতিরোধের টিপস এখানে দেখানো হবে.",
    note: "এই টুল শুধুমাত্র তথ্যমূলক পরামর্শ প্রদান করে — রোগ নির্ণয় এবং চিকিত্সার জন্য সর্বদা স্বাস্থ্যকর্মীকে পরামর্শ করুন.",
    ready: "প্রস্তুত — পরামর্শ পেতে লক্ষণ লিখুন",
    noMatch: "কোনো আত্মবিশ্বাসী মিল নেই",
    trySpecific: "লক্ষণগুলো আরও নির্দিষ্টভাবে বর্ণনা করার চেষ্টা করুন (সময়কাল, তীব্রতা, অবস্থান).",
    generalPrevention: "সাধারণ প্রতিরোধ অবস্থার উপর নির্ভর করে. স্বাস্থ্যবিধি ব্যবহার করুন, ট্রিগার এড়িয়ে চলুন, এবং ডাক্তারকে পরামর্শ করুন.",
    basedOn: "আপনার লক্ষণের উপর ভিত্তি করে, আপনার [condition] হতে পারে ([confidence]% আত্মবিশ্বাস). এটি চিকিত্সা নির্ণয় নয়.",
    apiError: "HealthKEI API-এর সাথে সংযোগ করতে অক্ষম: [error]. পরিবর্তে স্থানীয় বিশ্লেষণ ব্যবহার করা হচ্ছে.",
    possibleConditions: "আপনার লক্ষণের উপর ভিত্তি করে সম্ভাব্য অবস্থা:",
    selectDisease: "বিস্তারিত দেখতে একটি রোগ নির্বাচন করুন:"
  },
  hi: {
    brandTitle: "एआई स्वास्थ्य सहायक",
    brandP: "अपने लक्षणों का वर्णन करें और मैं संभावित स्थितियों + रोकथाम का सुझाव दूंगा",
    initialBot: "हाय — मैं लक्षणों के आधार पर संभावित रोगों का सुझाव दे सकता हूं और रोकथाम के टिप्स दिखा सकता हूं. अब अपने लक्षणों का वर्णन करें.",
    placeholder: "लक्षण टाइप करें (जैसे, उच्च बुखार, गंभीर सिरदर्द, जोड़ों में दर्द)",
    send: "भेजें",
    chips: ["सिरदर्द", "बुखार + दाने", "खांसी + सांस की तकलीफ", "खुजली वाली त्वचा", "सीने में दर्द", "थकान", "जोड़ों में दर्द", "पेट दर्द"],
    results: "परिणाम",
    noDisease: "अभी तक कोई रोग पता नहीं चला",
    symptoms: "लक्षण",
    typeSymptoms: "सुझाव देखने के लिए बाएं पैनल में अपने लक्षण टाइप करें.",
    prevention: "रोकथाम",
    preventionTips: "रोकथाम के टिप्स यहां दिखाई देंगे.",
    note: "यह टूल केवल सूचनात्मक सुझाव प्रदान करता है — निदान और उपचार के लिए हमेशा स्वास्थ्य पेशेवर से परामर्श करें.",
    ready: "तैयार — सुझाव पाने के लिए लक्षण दर्ज करें",
    noMatch: "कोई विश्वसनीय मैच नहीं",
    trySpecific: "लक्षणों का अधिक विशेष रूप से वर्णन करने की कोशिश करें (अवधि, गंभीरता, स्थान).",
    generalPrevention: "सामान्य रोकथाम स्थिति पर निर्भर करता है. स्वच्छता का उपयोग करें, ट्रिगर्स से बचें, और डॉक्टर से परामर्श करें.",
    basedOn: "आपके लक्षणों के आधार पर, आपके पास [condition] हो सकता है ([confidence]% विश्वास). यह चिकित्सा निदान नहीं है.",
    apiError: "HealthKEI API से कनेक्ट करने में असमर्थ: [error]. इसके बजाय स्थानीय विश्लेषण का उपयोग कर रहे हैं.",
    possibleConditions: "आपके लक्षणों के आधार पर संभावित स्थितियां:",
    selectDisease: "विवरण देखने के लिए एक बीमारी चुनें:"
  },
  mr: {
    brandTitle: "एआय आरोग्य सहाय्यक",
    brandP: "तुमच्या लक्षणांचे वर्णन करा आणि मी संभाव्य स्थिती + प्रतिबंध सुचवेल",
    initialBot: "हाय — मी लक्षणांवर आधारित संभाव्य रोग सुचवू शकतो आणि प्रतिबंध टिप्स दाखवू शकतो. आता तुमच्या लक्षणांचे वर्णन करा.",
    placeholder: "लक्षण टाइप करा (उदा., उच्च ताप, गंभीर डोकेदुखी, जोड दुखी)",
    send: "पाठवा",
    chips: ["डोकेदुखी", "ताप + पुरळ", "खोकला + श्वास घेण्यात अडचण", "खाज येणारी त्वचा", "छाती दुखी", "थकवा", "जोड दुखी", "पोट दुखी"],
    results: "परिणाम",
    noDisease: "अजून तरी कोणताही रोग ओळखला नाही",
    symptoms: "लक्षणे",
    typeSymptoms: "सुचवण्यासाठी डाव्या पॅनेलमध्ये तुमच्या लक्षणे टाइप करा.",
    prevention: "प्रतिबंध",
    preventionTips: "प्रतिबंध टिप्स इथे दिसतील.",
    note: "हे साधन फक्त माहितीपूर्ण सुचवणी देते — निदान आणि उपचारासाठी नेहमी आरोग्य व्यावसायिकांचा सल्ला घ्या.",
    ready: "तयार — सुचवणी मिळवण्यासाठी लक्षणे प्रविष्ट करा",
    noMatch: "कोणताही विश्वासार्ह जुळवणी नाही",
    trySpecific: "लक्षणांचे अधिक विशिष्ट वर्णन करण्याचा प्रयत्न करा (कालावधी, तीव्रता, स्थान).",
    generalPrevention: "सामान्य प्रतिबंध स्थितीवर अवलंबून असते. स्वच्छता वापरा, ट्रिगर्स टाळा, आणि डॉक्टरांचा सल्ला घ्या.",
    basedOn: "तुमच्या लक्षणांवर आधारित, तुम्हाला [condition] असू शकते ([confidence]% विश्वास). हे वैद्यकीय निदान नाही.",
    apiError: "HealthKEI API शी कनेक्ट करण्यात असमर्थ: [error]. त्याऐवजी स्थानिक विश्लेषण वापरत आहे.",
    possibleConditions: "तुमच्या लक्षणांवर आधारित संभाव्य परिस्थिती:",
    selectDisease: "तपशील पाहण्यासाठी एक रोग निवडा:"
  },
  ta: {
    brandTitle: "ஏஐ உடல்நல உதவியாளர்",
    brandP: "உங்கள் அறிகுறிகளை விவரிக்கவும், நான் சாத்தியமான நிலைகள் + தடுப்பு பரிந்துரைக்கிறேன்",
    initialBot: "ஹாய் — அறிகுறிகளின் அடிப்படையில் சாத்தியமான நோய்களை பரிந்துரைக்கலாம் மற்றும் தடுப்பு உதவிக்குறிப்புகளை காட்டலாம். இப்போது உங்கள் அறிகுறிகளை விவரிக்கவும்.",
    placeholder: "அறிகுறிகளை டைப் செய்யவும் (எ.கா., உயர் காய்ச்சல், கடுமையான தலைவலி, மூட்டு வலி)",
    send: "அனுப்பு",
    chips: ["தலைவலி", "காய்ச்சல் + சொறி", "இருமல் + மூச்சுத்திணறல்", "சொறி தோல்", "மார்பு வலி", "சோர்வு", "மூட்டு வலி", "வயிறு வலி"],
    results: "முடிவுகள்",
    noDisease: "இன்னும் எந்த நோயும் கண்டறியப்படவில்லை",
    symptoms: "அறிகுறிகள்",
    typeSymptoms: "பரிந்துரைகளை பார்க்க இடது பேனலில் உங்கள் அறிகுறிகளை டைப் செய்யவும்.",
    prevention: "தடுப்பு",
    preventionTips: "தடுப்பு உதவிக்குறிப்புகள் இங்கே தோன்றும்.",
    note: "இந்த கருவி தகவல் பரிந்துரைகளை மட்டுமே வழங்குகிறது — கண்டறிதல் மற்றும் சிகிச்சைக்கு எப்போதும் உடல்நல நிபுணரை அணுகவும்.",
    ready: "தயார் — பரிந்துரைகளை பெற அறிகுறிகளை உள்ளிடவும்",
    noMatch: "நம்பகமான பொருத்தம் இல்லை",
    trySpecific: "அறிகுறிகளை மிகவும் குறிப்பிட்ட வகையில் விவரிக்க முயற்சிக்கவும் (காலம், தீவிரம், இடம்).",
    generalPrevention: "பொது தடுப்பு நிலையை சார்ந்தது. சுகாதாரத்தை பயன்படுத்தவும், தூண்டுதல்களை தவிர்க்கவும், மருத்துவரை அணுகவும்.",
    basedOn: "உங்கள் அறிகுறிகளின் அடிப்படையில், உங்களுக்கு [condition] இருக்கலாம் ([confidence]% நம்பிக்கை). இது மருத்துவ கண்டறிதல் அல்ல.",
    apiError: "HealthKEI API உடன் இணைக்க முடியவில்லை: [error]. அதற்கு பதிலாக உள்ளூர் பகுப்பாய்வை பயன்படுத்துகிறது.",
    possibleConditions: "உங்கள் அறிகுறிகளின் அடிப்படையில் சாத்தியமான நிலைகள்:",
    selectDisease: "விவரங்களைப் பார்க்க ஒரு நோயைத் தேர்ந்தெடுக்கவும்:"
  },
  te: {
    brandTitle: "ఏఐ ఆరోగ్య సహాయకుడు",
    brandP: "మీ లక్షణాలను వివరించండి మరియు నేను సంభావ్య పరిస్థితులు + నివారణ సూచిస్తాను",
    initialBot: "హాయ్ — లక్షణాల ఆధారంగా సంభావ్య వ్యాధులను సూచించగలను మరియు నివారణ చిట్కాలను చూపగలను. ఇప్పుడు మీ లక్షణాలను వివరించండి.",
    placeholder: "లక్షణాలను టైప్ చేయండి (ఉదా., ఎక్కువ జ్వరం, తీవ్రమైన తలనొప్పి, జాయింట్ పెయిన్)",
    send: "పంపండి",
    chips: ["తలనొప్పి", "జ్వరం + రాష్", "దగ్గు + శ్వాసకోశం", "ఇట్చీ స్కిన్", "ఛాతీ నొప్పి", "అలసట", "జాయింట్ పెయిన్", "అబ్డామినల్ పెయిన్"],
    results: "ఫలితాలు",
    noDisease: "ఇంకా ఏ వ్యాధి కనుగొనబడలేదు",
    symptoms: "లక్షణాలు",
    typeSymptoms: "సూచనలు చూడటానికి ఎడమ ప్యానెల్‌లో మీ లక్షణాలను టైప్ చేయండి.",
    prevention: "నివారణ",
    preventionTips: "నివారణ చిట్కాలు ఇక్కడ కనిపిస్తాయి.",
    note: "ఈ సాధనం సమాచార సూచనలను మాత్రమే అందిస్తుంది — డయాగ్నోసిస్ మరియు చికిత్స కోసం ఎల్లప్పుడూ ఆరోగ్య నిపుణుడిని సంప్రదించండి.",
    ready: "సిద్ధం — సూచనలు పొందడానికి లక్షణాలను ఎంటర్ చేయండి",
    noMatch: "విశ్వసనీయ మ్యాచ్ లేదు",
    trySpecific: "లక్షణాలను మరింత నిర్దిష్టంగా వివరించడానికి ప్రయత్నించండి (కాలం, తీవ్రత, స్థానం).",
    generalPrevention: "సాధారణ నివారణ పరిస్థితిపై ఆధారపడి ఉంటుంది. హైజీన్ ఉపయోగించండి, ట్రిగ్గర్లను నివారించండి, మరియు డాక్టర్‌ను సంప్రదించండి.",
    basedOn: "మీ లక్షణాల ఆధారంగా, మీకు [condition] ఉండవచ్చు ([confidence]% విశ్వాసం). ఇది వైద్య డయాగ్నోసిస్ కాదు.",
    apiError: "HealthKEI APIతో కనెక్ట్ చేయడంలో విఫలమైంది: [error]. బదులుగా లోకల్ అనాలిసిస్ ఉపయోగిస్తున్నాం.",
    possibleConditions: "మీ లక్షణాల ఆధారంగా సంభావ్య పరిస్థితులు:",
    selectDisease: "వివరాలు చూడటానికి ఒక వ్యాధిని ఎంచుకోండి:"
  },
  or: {
    brandTitle: "ଏଆଇ ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ",
    brandP: "ଆପଣଙ୍କ ଲକ୍ଷଣଗୁଡ଼ିକୁ ବର୍ଣ୍ଣନା କରନ୍ତୁ ଏବଂ ମୁଁ ସମ୍ଭାବ୍ୟ ଅବସ୍ଥା + ନିବାରଣ ପରାମର୍ଶ ଦେବି",
    initialBot: "ହାଏ — ମୁଁ ଲକ୍ଷଣଗୁଡ଼ିକ ଆଧାରରେ ସମ୍ଭାବ୍ୟ ରୋଗ ପରାମର୍ଶ ଦେଇପାରେ ଏବଂ ନିବାରଣ ଟିପ୍ସ ଦେଖାଇପାରେ। ଏବେ ଆପଣଙ୍କ ଲକ୍ଷଣଗୁଡ଼ିକୁ ବର୍ଣ୍ଣନା କରନ୍ତୁ।",
    placeholder: "ଲକ୍ଷଣଗୁଡ଼ିକୁ ଟାଇପ୍ କରନ୍ତୁ (ଯେମିତି, ଉଚ୍ଚ ଜ୍ୱର, ତୀବ୍ର ମୁଣ୍ଡବିନ୍ଧା, ଜୋଡ଼ି ଯନ୍ତ୍ରଣା)",
    send: "ପଠାନ୍ତୁ",
    chips: ["ମୁଣ୍ଡବିନ୍ଧା", "ଜ୍ୱର + ରାଶ", "କାଶ + ଶ୍ୱାସକଷ୍ଟ", "ଚର୍ମରେ ଖଜୁଣି", "ଛାତି ଯନ୍ତ୍ରଣା", "କ୍ଳାନ୍ତି", "ଜୋଡ଼ି ଯନ୍ତ୍ରଣା", "ପେଟ ଯନ୍ତ୍ରଣା"],
    results: "ଫଳାଫଳ",
    noDisease: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ରୋଗ ଚିହ୍ନଟ ହୋଇନାହିଁ",
    symptoms: "ଲକ୍ଷଣଗୁଡ଼ିକ",
    typeSymptoms: "ପରାମର୍ଶ ଦେଖିବା ପାଇଁ ବାମ ପ୍ୟାନେଲରେ ଆପଣଙ୍କ ଲକ୍ଷଣଗୁଡ଼ିକୁ ଟାଇପ୍ କରନ୍ତୁ।",
    prevention: "ନିବାରଣ",
    preventionTips: "ନିବାରଣ ଟିପ୍ସ ଏଠାରେ ଦେଖାଯିବ।",
    note: "ଏହି ଉପକରଣ କେବଳ ସୂଚନାତ୍ମକ ପରାମର୍ଶ ପ୍ରଦାନ କରେ — ରୋଗ ନିର୍ଣ୍ଣୟ ଏବଂ ଚିକିତ୍ସା ପାଇଁ ସର୍ବଦା ସ୍ୱାସ୍ଥ୍ୟ ବିଶେଷଜ୍ଞଙ୍କୁ ପରାମର୍ଶ କରନ୍ତୁ।",
    ready: "ପ୍ରସ୍ତୁତ — ପରାମର୍ଶ ପାଇବା ପାଇଁ ଲକ୍ଷଣଗୁଡ଼ିକୁ ପ୍ରବେଶ କରନ୍ତୁ",
    noMatch: "କୌଣସି ଆତ୍ମବିଶ୍ୱାସୀ ମେଳ ନାହିଁ",
    trySpecific: "ଲକ୍ଷଣଗୁଡ଼ିକୁ ଅଧିକ ନିର୍ଦ୍ଦିଷ୍ଟ ଭାବେ ବର୍ଣ୍ଣନା କରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ (ଅବଧି, ତୀବ୍ରତା, ସ୍ଥାନ)।",
    generalPrevention: "ସାଧାରଣ ନିବାରଣ ଅବସ୍ଥା ଉପରେ ନିର୍ଭର କରେ। ସ୍ୱାସ୍ଥ୍ୟବିଧି ବ୍ୟବହାର କରନ୍ତୁ, ଟ୍ରିଗର୍‌ଗୁଡ଼ିକୁ ଏଡ଼ାନ୍ତୁ, ଏବଂ ଡାକ୍ତରଙ୍କୁ ପରାମର୍ଶ କରନ୍ତୁ।",
    basedOn: "ଆପଣଙ୍କ ଲକ୍ଷଣଗୁଡ଼ିକ ଆଧାରରେ, ଆପଣଙ୍କୁ [condition] ହୋଇପାରେ ([confidence]% ଆତ୍ମବିଶ୍ୱାସ)। ଏହା ଚିକିତ୍ସା ନିର୍ଣ୍ଣୟ ନୁହେଁ।",
    apiError: "HealthKEI API ସହ ସଂଯୋଗ କରିବାରେ ଅସମର୍ଥ: [error]। ଏହା ବଦଳରେ ସ୍ଥାନୀୟ ବିଶ୍ଳେଷଣ ବ୍ୟବହାର କରୁଛି।",
    possibleConditions: "ଆପଣଙ୍କ ଲକ୍ଷଣଗୁଡ଼ିକ ଆଧାରରେ ସମ୍ଭାବ୍ୟ ଅବସ୍ଥା:",
    selectDisease: "ବିବରଣୀ ଦେଖିବା ପାଇଁ ଗୋଟିଏ ରୋଗ ବାଛନ୍ତୁ:"
  }
};

// Expanded disease database
const diseaseData = {
  "Influenza": {
    symptoms: ["fever", "cough", "sore throat", "muscle aches", "fatigue", "headache"],
    prevention: ["Get annual flu vaccine", "Wash hands frequently", "Avoid contact with sick people", "Cover mouth when coughing"]
  },
  "Diabetes Type 2": {
    symptoms: ["increased thirst", "frequent urination", "fatigue", "blurred vision", "slow-healing sores"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Monitor blood sugar"]
  },
  "Hypertension": {
    symptoms: ["headache", "dizziness", "nosebleeds", "chest pain", "shortness of breath"],
    prevention: ["Reduce salt intake", "Exercise regularly", "Manage stress", "Limit alcohol"]
  },
  "Tuberculosis": {
    symptoms: ["persistent cough", "weight loss", "night sweats", "fever", "chest pain"],
    prevention: ["Get BCG vaccine", "Avoid close contact with infected individuals", "Ensure good ventilation", "Regular screening"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "joint stiffness", "swelling", "fatigue", "fever"],
    prevention: ["Exercise regularly", "Avoid smoking", "Maintain healthy diet", "Manage stress"]
  },
  
  "Autism Spectrum Disorder": {
    symptoms: ["social challenges", "communication difficulties", "repetitive behaviors", "narrow interests", "sensory issues"],
    prevention: ["No known prevention", "Good prenatal care", "Avoid alcohol/drugs during pregnancy", "Early intervention"]
  },
  "Anorexia Nervosa": {
    symptoms: ["extreme weight loss", "fear of gaining weight", "distorted body image", "restricted eating", "excessive exercise"],
    prevention: ["Develop healthy body image", "Recognize warning signs", "Get treatment early", "Professional help for underlying issues"]
  },
  "Bulimia Nervosa": {
    symptoms: ["binge eating", "purging", "fasting", "excessive exercise", "preoccupation with body shape"],
    prevention: ["Develop healthy body image", "Recognize warning signs", "Get treatment early", "Professional help for underlying issues"]
  },

  "Dengue": {
    symptoms: ["high fever", "severe headache", "joint pain", "muscle pain", "rash", "fatigue"],
    prevention: ["Use mosquito repellent", "Wear protective clothing", "Eliminate standing water", "Use mosquito nets"],
  },
  "Sinusitis": {
    symptoms: ["facial pain", "nasal congestion", "thick discharge", "reduced smell"],
    prevention: ["Avoid allergens", "Good hygiene", "Humidify", "Treat allergies"]
  },
  "Rhinitis": {
    symptoms: ["sneezing", "runny nose", "congestion", "itching"],
    prevention: ["Allergen avoidance", "Air filtration", "Nasal irrigation", "Medication adherence"]
  },
  "Tonsillitis": {
    symptoms: ["sore throat", "red tonsils", "difficulty swallowing", "fever"],
    prevention: ["Good hygiene", "Avoid sick contacts", "Don't share utensils", "Strengthen immunity"]
  },
  "Asthma": {
    symptoms: ["wheezing", "shortness of breath", "chest tightness", "coughing"],
    prevention: ["Avoid triggers like smoke", "Use inhalers as prescribed", "Maintain clean environment", "Monitor symptoms"]
  },
  "Strabismus": {
    symptoms: ["misaligned eyes", "double vision", "squinting", "head tilting"],
    prevention: ["Early detection", "Vision therapy", "Eye exercises", "Regular exams"]
  },
  "Amblyopia": {
    symptoms: ["poor vision", "squinting", "head tilting", "poor depth perception"],
    prevention: ["Early detection", "Vision screening", "Prompt treatment", "Patching therapy"]
  },
  "Otitis Media": {
    symptoms: ["ear pain", "fever", "hearing loss", "irritability"],
    prevention: ["Avoid smoke", "Vaccinations", "Breastfeeding", "Good hygiene"]
  },
  "Otitis Externa": {
    symptoms: ["ear pain", "itching", "redness", "discharge"],
    prevention: ["Keep ears dry", "Avoid objects in ear", "Ear protection", "Dry after swimming"]
  },
  "Tinnitus": {
    symptoms: ["ringing", "buzzing", "hissing", "clicking"],
    prevention: ["Hearing protection", "Manage stress", "Limit ototoxic drugs", "Healthy lifestyle"]
  },
  "Meniere's Disease": {
    symptoms: ["vertigo", "hearing loss", "tinnitus", "ear fullness"],
    prevention: ["Low-salt diet", "Stress management", "Avoid caffeine", "Regular sleep"]
  },
  "Hearing Loss": {
    symptoms: ["muffled hearing", "difficulty understanding", "need for volume increase"],
    prevention: ["Hearing protection", "Avoid loud noise", "Healthy lifestyle", "Regular checkups"]
  },
  "Common Cold": {
    symptoms: ["runny nose", "sneezing", "cough", "sore throat", "mild fever", "headache"],
    prevention: ["Wash hands frequently", "Avoid touching face", "Stay away from sick people", "Maintain good hygiene"],
  },
   "Diabetes Type 2": {
    symptoms: ["increased thirst", "frequent urination", "fatigue", "blurred vision", "slow-healing sores"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Monitor blood sugar"]
  },
  "Hypertension": {
    symptoms: ["headache", "dizziness", "nosebleeds", "chest pain", "shortness of breath"],
    prevention: ["Reduce salt intake", "Exercise regularly", "Manage stress", "Limit alcohol"]
  },
  "Tuberculosis": {
    symptoms: ["persistent cough", "weight loss", "night sweats", "fever", "chest pain"],
    prevention: ["Get BCG vaccine", "Avoid close contact with infected individuals", "Ensure good ventilation", "Regular screening"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "joint stiffness", "swelling", "fatigue", "fever"],
    prevention: ["Exercise regularly", "Avoid smoking", "Maintain healthy diet", "Manage stress"]
  },
  
  "Autism Spectrum Disorder": {
    symptoms: ["social challenges", "communication difficulties", "repetitive behaviors", "narrow interests", "sensory issues"],
    prevention: ["No known prevention", "Good prenatal care", "Avoid alcohol/drugs during pregnancy", "Early intervention"]
  },
  "Anorexia Nervosa": {
    symptoms: ["extreme weight loss", "fear of gaining weight", "distorted body image", "restricted eating", "excessive exercise"],
    prevention: ["Develop healthy body image", "Recognize warning signs", "Get treatment early", "Professional help for underlying issues"]
  },
  "Bulimia Nervosa": {
    symptoms: ["binge eating", "purging", "fasting", "excessive exercise", "preoccupation with body shape"],
    prevention: ["Develop healthy body image", "Recognize warning signs", "Get treatment early", "Professional help for underlying issues"]
  },

  "Dengue": {
    symptoms: ["high fever", "severe headache", "joint pain", "muscle pain", "rash", "fatigue"],
    prevention: ["Use mosquito repellent", "Wear protective clothing", "Eliminate standing water", "Use mosquito nets"],
  },
  "Sinusitis": {
    symptoms: ["facial pain", "nasal congestion", "thick discharge", "reduced smell"],
    prevention: ["Avoid allergens", "Good hygiene", "Humidify", "Treat allergies"]
  },
  "Rhinitis": {
    symptoms: ["sneezing", "runny nose", "congestion", "itching"],
    prevention: ["Allergen avoidance", "Air filtration", "Nasal irrigation", "Medication adherence"]
  },
  "Tonsillitis": {
    symptoms: ["sore throat", "red tonsils", "difficulty swallowing", "fever"],
    prevention: ["Good hygiene", "Avoid sick contacts", "Don't share utensils", "Strengthen immunity"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "joint stiffness", "swelling", "fatigue", "fever"],
    prevention: ["Exercise regularly", "Avoid smoking", "Maintain healthy diet", "Manage stress"]
  },
  "Asthma": {
    symptoms: ["wheezing", "shortness of breath", "chest tightness", "coughing"],
    prevention: ["Avoid triggers like smoke", "Use inhalers as prescribed", "Maintain clean environment", "Monitor symptoms"]
  },
  "Strabismus": {
    symptoms: ["misaligned eyes", "double vision", "squinting", "head tilting"],
    prevention: ["Early detection", "Vision therapy", "Eye exercises", "Regular exams"]
  },
  "Amblyopia": {
    symptoms: ["poor vision", "squinting", "head tilting", "poor depth perception"],
    prevention: ["Early detection", "Vision screening", "Prompt treatment", "Patching therapy"]
  },
  "Otitis Media": {
    symptoms: ["ear pain", "fever", "hearing loss", "irritability"],
    prevention: ["Avoid smoke", "Vaccinations", "Breastfeeding", "Good hygiene"]
  },
  "Otitis Externa": {
    symptoms: ["ear pain", "itching", "redness", "discharge"],
    prevention: ["Keep ears dry", "Avoid objects in ear", "Ear protection", "Dry after swimming"]
  },
  "Tinnitus": {
    symptoms: ["ringing", "buzzing", "hissing", "clicking"],
    prevention: ["Hearing protection", "Manage stress", "Limit ototoxic drugs", "Healthy lifestyle"]
  },
  "Meniere's Disease": {
    symptoms: ["vertigo", "hearing loss", "tinnitus", "ear fullness"],
    prevention: ["Low-salt diet", "Stress management", "Avoid caffeine", "Regular sleep"]
  },
  "Hearing Loss": {
    symptoms: ["muffled hearing", "difficulty understanding", "need for volume increase"],
    prevention: ["Hearing protection", "Avoid loud noise", "Healthy lifestyle", "Regular checkups"]
  },
  "Common Cold": {
    symptoms: ["runny nose", "sneezing", "cough", "sore throat", "mild fever", "headache"],
    prevention: ["Wash hands frequently", "Avoid touching face", "Stay away from sick people", "Maintain good hygiene"],
  },
  "Flu": {
    symptoms: ["high fever", "body aches", "fatigue", "cough", "sore throat", "headache"],
    prevention: ["Get flu vaccine annually", "Practice good hygiene", "Avoid contact with sick individuals", "Stay hydrated"],
  },
  "Allergic Rhinitis": {
    symptoms: ["itchy nose", "sneezing", "runny nose", "itchy eyes", "nasal congestion"],
    prevention: ["Avoid allergens", "Use air purifiers", "Take antihistamines as prescribed", "Keep windows closed during pollen season"],
  },
  "Gastroenteritis": {
    symptoms: ["diarrhea", "vomiting", "abdominal pain", "nausea", "fever"],
    prevention: ["Wash hands thoroughly", "Cook food properly", "Avoid contaminated water", "Maintain hygiene"],
  },
  "Migraine": {
    symptoms: ["severe headache", "nausea", "light sensitivity", "sound sensitivity", "visual disturbances"],
    prevention: ["Manage stress", "Maintain sleep schedule", "Avoid trigger foods", "Stay hydrated"],
  },
   "Influenza": {
    symptoms: ["fever", "cough", "sore throat", "muscle aches", "fatigue", "headache"],
    prevention: ["Get annual flu vaccine", "Wash hands frequently", "Avoid contact with sick people", "Cover mouth when coughing"]
  },
  "Diabetes Type 2": {
    symptoms: ["increased thirst", "frequent urination", "fatigue", "blurred vision", "slow-healing sores"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Monitor blood sugar"]
  },
  "Hypertension": {
    symptoms: ["headache", "dizziness", "nosebleeds", "chest pain", "shortness of breath"],
    prevention: ["Reduce salt intake", "Exercise regularly", "Manage stress", "Limit alcohol"]
  },
  "Tuberculosis": {
    symptoms: ["persistent cough", "weight loss", "night sweats", "fever", "chest pain"],
    prevention: ["Get BCG vaccine", "Avoid close contact with infected individuals", "Ensure good ventilation", "Regular screening"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "joint stiffness", "swelling", "fatigue", "fever"],
    prevention: ["Exercise regularly", "Avoid smoking", "Maintain healthy diet", "Manage stress"]
  },
  "Asthma": {
    symptoms: ["wheezing", "shortness of breath", "chest tightness", "coughing"],
    prevention: ["Avoid triggers like smoke", "Use inhalers as prescribed", "Maintain clean environment", "Monitor symptoms"]
  },
  "Strabismus": {
    symptoms: ["misaligned eyes", "double vision", "squinting", "head tilting"],
    prevention: ["Early detection", "Vision therapy", "Eye exercises", "Regular exams"]
  },
  "Amblyopia": {
    symptoms: ["poor vision", "squinting", "head tilting", "poor depth perception"],
    prevention: ["Early detection", "Vision screening", "Prompt treatment", "Patching therapy"]
  },
  "Otitis Media": {
    symptoms: ["ear pain", "fever", "hearing loss", "irritability"],
    prevention: ["Avoid smoke", "Vaccinations", "Breastfeeding", "Good hygiene"]
  },
  "Otitis Externa": {
    symptoms: ["ear pain", "itching", "redness", "discharge"],
    prevention: ["Keep ears dry", "Avoid objects in ear", "Ear protection", "Dry after swimming"]
  },
  "Tinnitus": {
    symptoms: ["ringing", "buzzing", "hissing", "clicking"],
    prevention: ["Hearing protection", "Manage stress", "Limit ototoxic drugs", "Healthy lifestyle"]
  },
  "Meniere's Disease": {
    symptoms: ["vertigo", "hearing loss", "tinnitus", "ear fullness"],
    prevention: ["Low-salt diet", "Stress management", "Avoid caffeine", "Regular sleep"]
  },
  "Hearing Loss": {
    symptoms: ["muffled hearing", "difficulty understanding", "need for volume increase"],
    prevention: ["Hearing protection", "Avoid loud noise", "Healthy lifestyle", "Regular checkups"]
  },
  "Sinusitis": {
    symptoms: ["facial pain", "nasal congestion", "thick discharge", "reduced smell"],
    prevention: ["Avoid allergens", "Good hygiene", "Humidify", "Treat allergies"]
  },
  "Rhinitis": {
    symptoms: ["sneezing", "runny nose", "congestion", "itching"],
    prevention: ["Allergen avoidance", "Air filtration", "Nasal irrigation", "Medication adherence"]
  },
  "Tonsillitis": {
    symptoms: ["sore throat", "red tonsils", "difficulty swallowing", "fever"],
    prevention: ["Good hygiene", "Avoid sick contacts", "Don't share utensils", "Strengthen immunity"]
  },
  "Laryngitis": {
    symptoms: ["hoarseness", "weak voice", "throat pain", "dry cough"],
    prevention: ["Avoid strain", "Stay hydrated", "Avoid smoke", "Rest voice"]
  },
  "Acanthosis Nigricans": {
    symptoms: ["darkened skin patches", "thickened skin", "velvety texture", "skin tags"],
    prevention: ["Maintain healthy weight", "Control insulin levels", "Treat underlying conditions", "Good skincare"]
  },
  "Achalasia": {
    symptoms: ["difficulty swallowing", "regurgitation", "chest pain", "weight loss"],
    prevention: ["No known prevention", "Early treatment", "Diet modification", "Stress management"]
  },
  "Acoustic Neuroma": {
    symptoms: ["hearing loss", "tinnitus", "balance problems", "facial numbness"],
    prevention: ["No known prevention", "Regular checkups", "Genetic counseling if family history", "Early detection"]
  },
  "Osteogenesis Imperfecta": {
    symptoms: ["frequent fractures", "bone deformities", "hearing loss", "short stature"],
    prevention: ["Avoid high-impact activities", "Maintain calcium intake", "Regular medical care", "Genetic counseling"]
  },
  "Malaria": {
    symptoms: ["high fever", "chills", "sweating", "headache", "nausea"],
    prevention: ["Use mosquito nets", "Apply insect repellent", "Take antimalarial drugs in endemic areas", "Eliminate standing water"]
  },
  "Dengue Fever": {
    symptoms: ["high fever", "severe headache", "pain behind eyes", "joint pain", "rash"],
    prevention: ["Prevent mosquito bites", "Eliminate breeding sites", "Use window screens", "Wear protective clothing"]
  },
  "Chikungunya": {
    symptoms: ["fever", "severe joint pain", "muscle pain", "headache", "rash"],
    prevention: ["Mosquito control", "Use repellents", "Wear long sleeves", "Remove stagnant water"]
  },
  "Typhoid": {
    symptoms: ["sustained fever", "weakness", "stomach pain", "headache", "loss of appetite"],
    prevention: ["Get vaccinated", "Drink safe water", "Practice good hygiene", "Avoid raw fruits/vegetables"]
  },
  "Cholera": {
    symptoms: ["watery diarrhea", "vomiting", "leg cramps", "dehydration"],
    prevention: ["Drink safe water", "Wash hands regularly", "Proper sanitation", "Cook food thoroughly"]
  },
  "Hepatitis A": {
    symptoms: ["fatigue", "nausea", "abdominal pain", "loss of appetite", "jaundice"],
    prevention: ["Get vaccinated", "Practice good hygiene", "Avoid contaminated food/water", "Wash hands frequently"]
  },
  "Hepatitis B": {
    symptoms: ["abdominal pain", "dark urine", "fever", "joint pain", "jaundice"],
    prevention: ["Get vaccinated", "Practice safe sex", "Avoid sharing needles", "Handle blood products safely"]
  },
  "Pneumonia": {
    symptoms: ["cough with phlegm", "fever", "chills", "difficulty breathing", "chest pain"],
    prevention: ["Get vaccinated", "Wash hands", "Don't smoke", "Manage chronic conditions"]
  },
  "Bronchitis": {
    symptoms: ["cough", "production of mucus", "fatigue", "shortness of breath", "chest discomfort"],
    prevention: ["Avoid smoking", "Wash hands frequently", "Wear mask around irritants", "Get flu vaccine"]
  },
  "COVID-19": {
    symptoms: ["fever", "dry cough", "tiredness", "loss of taste/smell", "difficulty breathing"],
    prevention: ["Get vaccinated", "Wear masks in crowded places", "Maintain physical distance", "Wash hands frequently"]
  },
  "Common Cold": {
    symptoms: ["runny nose", "sore throat", "cough", "congestion", "slight body aches"],
    prevention: ["Wash hands frequently", "Avoid close contact with sick people", "Don't touch face with unwashed hands", "Disinfect surfaces"]
  },
  "Gastroenteritis": {
    symptoms: ["watery diarrhea", "cramping", "nausea", "vomiting", "fever"],
    prevention: ["Wash hands frequently", "Avoid contaminated food/water", "Disinfect surfaces", "Practice food safety"]
  },
  "Urinary Tract Infection": {
    symptoms: ["strong urge to urinate", "burning sensation", "passing frequent small amounts", "cloudy urine", "pelvic pain"],
    prevention: ["Drink plenty of water", "Wipe front to back", "Empty bladder after intercourse", "Avoid irritating feminine products"]
  },
  "Conjunctivitis": {
    symptoms: ["redness", "itching", "gritty feeling", "discharge", "tearing"],
    prevention: ["Don't touch eyes with unwashed hands", "Don't share towels/cosmetics", "Replace eye makeup regularly", "Practice good hygiene"]
  },
  "Scabies": {
    symptoms: ["intense itching", "rash", "small blisters", "sores from scratching"],
    prevention: ["Avoid direct skin contact with infected person", "Wash clothing/bedding in hot water", "Treat all household members", "Avoid sharing personal items"]
  },
  "Ringworm": {
    symptoms: ["circular rash", "itchy skin", "red/scaly patches", "hair loss in affected area"],
    prevention: ["Keep skin clean/dry", "Don't share personal items", "Wear shoes in locker rooms", "Avoid infected animals"]
  },
  "Eczema": {
    symptoms: ["dry skin", "itching", "red patches", "cracks behind ears", "rash on cheeks/arms/legs"],
    prevention: ["Moisturize regularly", "Identify and avoid triggers", "Use gentle soaps", "Avoid sudden temperature changes"]
  },
  "Psoriasis": {
    symptoms: ["red patches with silvery scales", "dry/cracked skin", "itching", "thickened/pitted nails"],
    prevention: ["Moisturize regularly", "Avoid triggers", "Manage stress", "Avoid smoking/alcohol"]
  },
  "Gout": {
    symptoms: ["intense joint pain", "lingering discomfort", "inflammation", "redness", "limited range of motion"],
    prevention: ["Stay hydrated", "Limit alcohol", "Eat low-purine diet", "Maintain healthy weight"]
  },
  "Osteoarthritis": {
    symptoms: ["pain", "stiffness", "tenderness", "loss of flexibility", "bone spurs"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Protect joints", "Avoid repetitive stress"]
  },
  "Osteoporosis": {
    symptoms: ["back pain", "loss of height", "stooped posture", "bone fracture"],
    prevention: ["Adequate calcium/vitamin D", "Exercise regularly", "Avoid smoking/excessive alcohol", "Bone density testing"]
  },
  "Migraine": {
    symptoms: ["throbbing headache", "sensitivity to light/sound", "nausea", "aura", "vomiting"],
    prevention: ["Identify and avoid triggers", "Regular sleep schedule", "Stay hydrated", "Manage stress"]
  },
  "Epilepsy": {
    symptoms: ["temporary confusion", "staring spell", "uncont jerking movements", "loss of consciousness", "psychic symptoms"],
    prevention: ["Get enough sleep", "Manage stress", "Avoid alcohol/drugs", "Take medication as prescribed"]
  },
  "Parkinson's Disease": {
    symptoms: ["tremor", "slowed movement", "rigid muscles", "impaired posture", "speech changes"],
    prevention: ["No known prevention", "Regular exercise", "Caffeine consumption may help", "Avoid environmental toxins"]
  },
  "Alzheimer's Disease": {
    symptoms: ["memory loss", "difficulty planning/solving problems", "confusion", "personality changes", "poor judgment"],
    prevention: ["Regular exercise", "Healthy diet", "Mental stimulation", "Quality sleep", "Social engagement"]
  },
  "Multiple Sclerosis": {
    symptoms: ["numbness/weakness", "electric-shock sensations", "tremor", "unsteady gait", "vision problems"],
    prevention: ["Adequate vitamin D", "Don't smoke", "Manage stress", "Regular exercise"]
  },
  "Cataracts": {
    symptoms: ["clouded vision", "difficulty at night", "sensitivity to light", "seeing halos", "frequent prescription changes"],
    prevention: ["Regular eye exams", "Quit smoking", "Manage health problems", "Wear sunglasses", "Healthy diet"]
  },
  "Glaucoma": {
    symptoms: ["patchy blind spots", "tunnel vision", "severe eye pain", "headache", "blurred vision"],
    prevention: ["Regular eye exams", "Exercise safely", "Take prescribed eye drops", "Wear eye protection"]
  },
  "Macular Degeneration": {
    symptoms: ["distorted vision", "reduced central vision", "need for brighter light", "difficulty recognizing faces"],
    prevention: ["Don't smoke", "Regular exercise", "Maintain healthy weight", "Eat fruits/leafy greens"]
  },
  "Appendicitis": {
    symptoms: ["sudden pain near navel", "loss of appetite", "nausea/vomiting", "abdominal swelling", "fever"],
    prevention: ["No known prevention", "High-fiber diet may help", "Seek immediate medical attention for symptoms"]
  },
  "Gallstones": {
    symptoms: ["sudden pain in upper right abdomen", "back pain", "nausea/vomiting", "bloating", "indigestion"],
    prevention: ["Don't skip meals", "Maintain healthy weight", "Exercise regularly", "Eat high-fiber diet"]
  },
  "Kidney Stones": {
    symptoms: ["severe pain in side/back", "pain radiating to lower abdomen", "painful urination", "pink/red urine", "nausea"],
    prevention: ["Drink plenty of water", "Limit salt/animal protein", "Eat calcium-rich foods", "Avoid stone-forming foods"]
  },
  "Endometriosis": {
    symptoms: ["painful periods", "pain with intercourse", "pain with bowel movements", "excessive bleeding", "infertility"],
    prevention: ["Regular exercise", "Avoid excessive alcohol", "Limit caffeine", "Early diagnosis/treatment"]
  },
  "Polycystic Ovary Syndrome": {
    symptoms: ["irregular periods", "excess hair growth", "acne", "weight gain", "thinning hair"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Balanced diet", "Regular medical checkups"]
  },
  "Fibromyalgia": {
    symptoms: ["widespread pain", "fatigue", "cognitive difficulties", "headaches", "sleep problems"],
    prevention: ["Reduce stress", "Get enough sleep", "Exercise regularly", "Pace yourself"]
  },
  "Chronic Fatigue Syndrome": {
    symptoms: ["extreme fatigue", "problems with memory/concentration", "sore throat", "enlarged lymph nodes", "unrefreshing sleep"],
    prevention: ["Manage stress", "Maintain sleep hygiene", "Pace activities", "Avoid overexertion"]
  },
 "Acute Disseminated Encephalomyelitis": {
    symptoms: ["headache", "confusion", "vision loss", "weakness"],
    prevention: ["Vaccinate against infections", "Prompt treatment of infections", "Healthy immune system", "Avoid toxins"]
  },
  "Addison's Disease": {
    symptoms: ["fatigue", "weight loss", "skin darkening", "low blood pressure"],
    prevention: ["Medication adherence", "Regular checkups", "Stress management", "Emergency preparedness"]
  },
  "Adenomyosis": {
    symptoms: ["heavy periods", "pelvic pain", "menstrual cramps", "bloating"],
    prevention: ["Hormonal birth control", "Manage estrogen levels", "Regular checkups", "Healthy lifestyle"]
  },
  "Adrenal Fatigue": {
    symptoms: ["tiredness", "body aches", "nervousness", "sleep disturbances"],
    prevention: ["Stress management", "Adequate sleep", "Balanced diet", "Regular exercise"]
  },
  "Agammaglobulinemia": {
    symptoms: ["frequent infections", "diarrhea", "sinusitis", "pneumonia"],
    prevention: ["IVIG therapy", "Infection avoidance", "Prompt treatment", "Genetic counseling"]
  },
  "Agoraphobia": {
    symptoms: ["fear of places", "avoidance behavior", "panic attacks", "dependence on others"],
    prevention: ["Early treatment of anxiety", "Cognitive behavioral therapy", "Gradual exposure", "Stress management"]
  },
  "Albinism": {
    symptoms: ["light skin", "white hair", "vision problems", "light sensitivity"],
    prevention: ["Genetic counseling", "Sun protection", "Vision care", "Regular skin checks"]
  },
  "Alcohol-Related Liver Disease": {
    symptoms: ["abdominal pain", "nausea", "fatigue", "jaundice"],
    prevention: ["Limit alcohol", "Healthy diet", "Regular exercise", "Avoid hepatotoxins"]
  },
  "Alkaptonuria": {
    symptoms: ["dark urine", "arthritis", "dark ear wax", "heart problems"],
    prevention: ["Genetic counseling", "Low-protein diet", "Symptomatic treatment", "Joint protection"]
  },
  "Allergic Rhinitis": {
    symptoms: ["sneezing", "runny nose", "itchy eyes", "congestion"],
    prevention: ["Allergen avoidance", "Air filtration", "Nasal irrigation", "Medication adherence"]
  },
  "Alopecia Areata": {
    symptoms: ["patchy hair loss", "round bald spots", "nail pitting"],
    prevention: ["Stress management", "Healthy lifestyle", "Avoid hair trauma", "Early treatment"]
  },
  "Alpha-1 Antitrypsin Deficiency": {
    symptoms: ["shortness of breath", "wheezing", "reduced exercise ability", "frequent infections"],
    prevention: ["No smoking", "Avoid pollutants", "Genetic counseling", "Augmentation therapy"]
  },
  "Amyloidosis": {
    symptoms: ["fatigue", "weight loss", "swelling", "numbness"],
    prevention: ["Treat underlying conditions", "Regular monitoring", "Healthy lifestyle", "Early detection"]
  },
  "Amyotrophic Lateral Sclerosis": {
    symptoms: ["muscle weakness", "twitching", "stiffness", "slurred speech"],
    prevention: ["Avoid toxins", "Maintain healthy lifestyle", "Regular exercise", "Balanced diet"]
  },
  "Anaphylaxis": {
    symptoms: ["difficulty breathing", "swelling", "hives", "rapid pulse"],
    prevention: ["Avoid allergens", "Carry epinephrine", "Wear medical alert", "Educate others"]
  },
  "Anemia of Chronic Disease": {
    symptoms: ["fatigue", "pale skin", "shortness of breath", "dizziness"],
    prevention: ["Treat underlying conditions", "Healthy diet", "Iron supplements if needed", "Regular monitoring"]
  },
  "Angioedema": {
    symptoms: ["swelling beneath skin", "hives", "abdominal pain", "difficulty breathing"],
    prevention: ["Avoid triggers", "Medication adherence", "Carry epinephrine if severe", "Identify causes"]
  },
  "Ankylosing Spondylitis": {
    symptoms: ["back pain", "stiffness", "fatigue", "loss of mobility"],
    prevention: ["Regular exercise", "Good posture", "Smoking cessation", "Physical therapy"]
  },
  "Anorexia Nervosa": {
    symptoms: ["extreme weight loss", "fear of gaining weight", "distorted body image", "food restriction"],
    prevention: ["Healthy body image", "Balanced approach to nutrition", "Early intervention", "Therapy"]
  },
  "Anthrax": {
    symptoms: ["skin sores", "fever", "headache", "nausea"],
    prevention: ["Vaccination for high-risk", "Avoid contaminated animals", "Protective equipment", "Food safety"]
  },
  "Antiphospholipid Syndrome": {
    symptoms: ["blood clots", "recurrent miscarriages", "rash", "neurological symptoms"],
    prevention: ["Anticoagulant therapy", "Regular monitoring", "Healthy lifestyle", "Pregnancy care"]
  },
  "Aortic Dissection": {
    symptoms: ["severe chest pain", "shortness of breath", "sweating", "fainting"],
    prevention: ["Control blood pressure", "Manage connective tissue disorders", "Avoid strenuous activity", "Regular checkups"]
  },
  "Aphasia": {
    symptoms: ["difficulty speaking", "trouble understanding", "reading problems", "writing problems"],
    prevention: ["Prevent strokes", "Head injury prevention", "Healthy lifestyle", "Cognitive exercises"]
  },
  "Apraxia": {
    symptoms: ["difficulty with movements", "speech problems", "inability to perform tasks", "coordination issues"],
    prevention: ["Stroke prevention", "Head injury prevention", "Early intervention", "Speech therapy"]
  },
  "Arteriovenous Malformation": {
    symptoms: ["headaches", "seizures", "weakness", "vision problems"],
    prevention: ["No known prevention", "Genetic counseling if family history", "Regular monitoring", "Avoid blood thinners"]
  },
  "Asbestosis": {
    symptoms: ["shortness of breath", "persistent cough", "chest tightness", "loss of appetite"],
    prevention: ["Use protective equipment", "Follow safety protocols", "Avoid asbestos exposure", "Don't smoke"]
  },
  "Asperger Syndrome": {
    symptoms: ["social difficulties", "repetitive behaviors", "narrow interests", "communication challenges"],
    prevention: ["Early intervention", "Social skills training", "Therapy", "Educational support"]
  },
  "Ataxia": {
    symptoms: ["poor coordination", "unsteady walk", "difficulty with fine motor skills", "speech changes"],
    prevention: ["Genetic counseling", "Avoid alcohol", "Treat underlying causes", "Physical therapy"]
  },
  "Atherosclerosis": {
    symptoms: ["chest pain", "leg pain", "shortness of breath", "fatigue"],
    prevention: ["Healthy diet", "Regular exercise", "Don't smoke", "Control blood pressure"]
  },
  "Atrial Fibrillation": {
    symptoms: ["palpitations", "shortness of breath", "weakness", "chest pain"],
    prevention: ["Healthy lifestyle", "Limit alcohol", "Manage stress", "Treat sleep apnea"]
  },
  "Atrial Flutter": {
    symptoms: ["palpitations", "shortness of breath", "fatigue", "chest pain"],
    prevention: ["Treat heart conditions", "Limit stimulants", "Manage stress", "Healthy lifestyle"]
  },
  "Attention-Deficit/Hyperactivity Disorder": {
    symptoms: ["inattention", "hyperactivity", "impulsivity", "disorganization"],
    prevention: ["Healthy pregnancy", "Avoid toxins", "Limit screen time", "Structured environment"]
  },
  "Atypical Depression": {
    symptoms: ["mood reactivity", "increased appetite", "heavy feelings", "sensitivity to rejection"],
    prevention: ["Stress management", "Regular exercise", "Social connection", "Therapy"]
  },
  "Autoimmune Hepatitis": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "joint pain"],
    prevention: ["No known prevention", "Early detection", "Medication adherence", "Regular monitoring"]
  },
  "Autism Spectrum Disorder": {
    symptoms: ["social challenges", "communication difficulties", "repetitive behaviors", "sensory sensitivities"],
    prevention: ["Early intervention", "Healthy pregnancy", "Avoid toxins", "Genetic counseling"]
  },
  "Avian Influenza": {
    symptoms: ["cough", "fever", "sore throat", "muscle aches"],
    prevention: ["Avoid sick birds", "Practice good hygiene", "Cook poultry thoroughly", "Vaccination if available"]
  },
  "Babesiosis": {
    symptoms: ["fever", "chills", "sweats", "fatigue"],
    prevention: ["Tick prevention", "Protective clothing", "Check for ticks", "Avoid endemic areas"]
  },
  "Bacterial Vaginosis": {
    symptoms: ["vaginal discharge", "fishy odor", "itching", "burning"],
    prevention: ["Limit douching", "Practice safe sex", "Cotton underwear", "Probiotics"]
  },
  "Baker's Cyst": {
    symptoms: ["knee pain", "swelling behind knee", "stiffness", "limited movement"],
    prevention: ["Treat arthritis", "Avoid knee strain", "Maintain healthy weight", "Proper exercise"]
  },
  "Balanitis": {
    symptoms: ["penile inflammation", "redness", "itching", "discharge"],
    prevention: ["Good hygiene", "Treat infections", "Avoid irritants", "Manage diabetes"]
  },
  "Barrett's Esophagus": {
    symptoms: ["heartburn", "difficulty swallowing", "chest pain", "regurgitation"],
    prevention: ["Manage GERD", "Healthy weight", "Avoid triggers", "Regular monitoring"]
  },
  "Bartonellosis": {
    symptoms: ["fever", "headache", "swollen lymph nodes", "fatigue"],
    prevention: ["Flea control", "Avoid cat scratches", "Insect repellent", "Good hygiene"]
  },
  "Bedbugs": {
    symptoms: ["itchy bites", "red welts", "anxiety", "sleep disturbances"],
    prevention: ["Inspect hotel rooms", "Protective mattress covers", "Regular cleaning", "Professional extermination"]
  },
  "Behcet's Disease": {
    symptoms: ["mouth sores", "genital sores", "eye inflammation", "skin lesions"],
    prevention: ["No known prevention", "Medication adherence", "Stress management", "Regular eye exams"]
  },
  "Bell's Palsy": {
    symptoms: ["sudden facial weakness", "drooping", "difficulty closing eye", "altered taste"],
    prevention: ["Manage stress", "Good hygiene", "Protect from cold", "Treat infections promptly"]
  },
  "Benign Paroxysmal Positional Vertigo": {
    symptoms: ["dizziness", "spinning sensation", "nausea", "balance problems"],
    prevention: ["Avoid head positions", "Epley maneuver", "Head elevation during sleep", "Calcium supplementation"]
  },
  "Berylliosis": {
    symptoms: ["cough", "shortness of breath", "fatigue", "weight loss"],
    prevention: ["Workplace safety", "Protective equipment", "Regular screening", "Avoid exposure"]
  },
  "Bicuspid Aortic Valve": {
    symptoms: ["chest pain", "shortness of breath", "fatigue", "fainting"],
    prevention: ["No known prevention", "Regular cardiac monitoring", "Infective endocarditis prophylaxis", "Genetic counseling"]
  },
  "Binge Eating Disorder": {
    symptoms: ["eating large amounts", "eating rapidly", "eating when not hungry", "feeling guilty"],
    prevention: ["Healthy relationship with food", "Stress management", "Regular meals", "Therapy"]
  },
  "Bipolar Disorder": {
    symptoms: ["mood swings", "mania", "depression", "irritability"],
    prevention: ["Stress management", "Regular sleep", "Avoid drugs", "Early treatment"]
  },
  "Black Mold Exposure": {
    symptoms: ["coughing", "wheezing", "eye irritation", "skin rash"],
    prevention: ["Control moisture", "Proper ventilation", "Fix leaks", "Professional remediation"]
  },
  "Blastomycosis": {
    symptoms: ["fever", "chills", "cough", "muscle aches"],
    prevention: ["Avoid disturbed soil", "Protective equipment", "Stay indoors during dust storms", "Early treatment"]
  },
  "Body Dysmorphic Disorder": {
    symptoms: ["preoccupation with appearance", "repetitive behaviors", "social avoidance", "depression"],
    prevention: ["Early intervention", "Cognitive behavioral therapy", "Media literacy", "Self-esteem building"]
  },
  "Boils": {
    symptoms: ["painful red bumps", "pus-filled", "fever", "swollen lymph nodes"],
    prevention: ["Good hygiene", "Avoid sharing personal items", "Treat cuts properly", "Healthy immune system"]
  },
  "Borderline Personality Disorder": {
    symptoms: ["emotional instability", "relationship problems", "impulsivity", "self-harm"],
    prevention: ["Early intervention", "Dialectical behavior therapy", "Stress management", "Support system"]
  },
  "Botulism": {
    symptoms: ["double vision", "drooping eyelids", "slurred speech", "difficulty swallowing"],
    prevention: ["Proper food preservation", "Avoid bulging cans", "Honey safety for infants", "Wound care"]
  },
  "Brain Aneurysm": {
    symptoms: ["severe headache", "vision changes", "neck pain", "sensitivity to light"],
    prevention: ["Control blood pressure", "Don't smoke", "Healthy lifestyle", "Genetic counseling if family history"]
  },
  "Breast Abscess": {
    symptoms: ["breast pain", "swelling", "redness", "fever"],
    prevention: ["Proper breastfeeding technique", "Treat mastitis promptly", "Good hygiene", "Avoid tight bras"]
  },
  "Bronchiectasis": {
    symptoms: ["chronic cough", "mucus production", "shortness of breath", "fatigue"],
    prevention: ["Treat infections", "Vaccinations", "Airway clearance", "Avoid smoke"]
  },
  "Brown-Séquard Syndrome": {
    symptoms: ["weakness on one side", "sensory loss on opposite side", "bladder problems", "pain"],
    prevention: ["Spinal injury prevention", "Safe practices", "Early treatment", "Rehabilitation"]
  },
  "Brucellosis": {
    symptoms: ["fever", "sweats", "headache", "joint pain"],
    prevention: ["Avoid unpasteurized dairy", "Protective equipment with animals", "Vaccinate animals", "Cook meat thoroughly"]
  },
  "Brugada Syndrome": {
    symptoms: ["fainting", "irregular heartbeat", "sudden cardiac arrest", "seizures"],
    prevention: ["Genetic testing", "Avoid certain medications", "Implantable defibrillator", "Regular monitoring"]
  },
  "Bubonic Plague": {
    symptoms: ["fever", "headache", "chills", "swollen lymph nodes"],
    prevention: ["Avoid rodent-infested areas", "Use insect repellent", "Control flea populations", "Seek prompt treatment"]
  },
  "Bulimia Nervosa": {
    symptoms: ["binge eating", "purging", "fasting", "excessive exercise"],
    prevention: ["Healthy body image", "Balanced approach to nutrition", "Early intervention", "Therapy"]
  },
  "Bullous Pemphigoid": {
    symptoms: ["large blisters", "itching", "redness", "skin erosions"],
    prevention: ["No known prevention", "Early treatment", "Skin protection", "Medication adherence"]
  },
  "Bunion": {
    symptoms: ["bump on big toe joint", "pain", "swelling", "limited movement"],
    prevention: ["Proper footwear", "Orthotics", "Foot exercises", "Maintain healthy weight"]
  },
  "Burkitt Lymphoma": {
    symptoms: ["abdominal swelling", "swollen lymph nodes", "fever", "weight loss"],
    prevention: ["Prevent malaria", "Treat EBV infections", "Healthy immune system", "Early detection"]
  },
  "Burn Injuries": {
    symptoms: ["blisters", "pain", "redness", "peeling skin"],
    prevention: ["Fire safety", "Proper handling of chemicals", "Sun protection", "Electrical safety"]
  },
  "C. diff Infection": {
    symptoms: ["watery diarrhea", "fever", "loss of appetite", "nausea"],
    prevention: ["Practice good hand hygiene", "Use antibiotics appropriately", "Disinfect surfaces", "Follow isolation protocols"]
  },
  "Caffeine Addiction": {
    symptoms: ["headache", "fatigue", "irritability", "difficulty concentrating"],
    prevention: ["Limit intake", "Gradual reduction", "Adequate sleep", "Stress management"]
  },
  "Calcium Deficiency": {
    symptoms: ["muscle cramps", "brittle nails", "dental problems", "numbness"],
    prevention: ["Calcium-rich diet", "Vitamin D supplementation", "Weight-bearing exercise", "Limit caffeine"]
  },
  "Campylobacter Infection": {
    symptoms: ["diarrhea", "cramping", "fever", "nausea"],
    prevention: ["Cook poultry thoroughly", "Practice good hygiene", "Avoid unpasteurized milk", "Safe food handling"]
  },
  "Candidiasis": {
    symptoms: ["white patches in mouth", "redness", "soreness", "difficulty swallowing"],
    prevention: ["Practice good oral hygiene", "Maintain blood sugar control", "Avoid unnecessary antibiotics", "Wear breathable clothing"]
  },
  "Carbon Monoxide Poisoning": {
    symptoms: ["headache", "dizziness", "nausea", "confusion"],
    prevention: ["CO detectors", "Proper ventilation", "Appliance maintenance", "Never run engines indoors"]
  },
  "Carcinoid Syndrome": {
    symptoms: ["flushing", "diarrhea", "wheezing", "heart palpitations"],
    prevention: ["No known prevention", "Early detection", "Symptom management", "Avoid triggers"]
  },
  "Cardiac Tamponade": {
    symptoms: ["shortness of breath", "fainting", "lightheadedness", "chest pain"],
    prevention: ["Treat underlying conditions", "Monitor after heart procedures", "Early detection", "Prompt treatment"]
  },
  "Carotid Artery Disease": {
    symptoms: ["transient blindness", "weakness", "speech difficulties", "dizziness"],
    prevention: ["Healthy lifestyle", "Control blood pressure", "Don't smoke", "Manage cholesterol"]
  },
  "Carpal Tunnel Syndrome": {
    symptoms: ["hand numbness", "tingling", "weakness", "pain"],
    prevention: ["Take breaks", "Proper ergonomics", "Hand exercises", "Maintain healthy weight"]
  },
  "Cat Scratch Disease": {
    symptoms: ["fever", "headache", "swollen lymph nodes", "fatigue"],
    prevention: ["Avoid cat scratches", "Flea control", "Wash scratches immediately", "Don't rough play with cats"]
  },
  "Cataracts": {
    symptoms: ["cloudy vision", "glare", "fading colors", "double vision"],
    prevention: ["Sun protection", "Don't smoke", "Healthy diet", "Manage diabetes"]
  },
  "Cavernous Sinus Thrombosis": {
    symptoms: ["headache", "fever", "eye swelling", "vision problems"],
    prevention: ["Treat facial infections", "Good dental hygiene", "Avoid squeezing pimples", "Prompt medical care"]
  },
  "Cellulitis": {
    symptoms: ["redness", "swelling", "pain", "warmth"],
    prevention: ["Skin care", "Treat wounds", "Manage conditions", "Good hygiene"]
  },
  "Cerebral Palsy": {
    symptoms: ["movement difficulties", "poor coordination", "stiff muscles", "tremors"],
    prevention: ["Healthy pregnancy", "Prevent premature birth", "Avoid infections during pregnancy", "Proper prenatal care"]
  },
  "Cervical Dysplasia": {
    symptoms: ["usually none", "abnormal Pap smear", "sometimes bleeding"],
    prevention: ["HPV vaccination", "Safe sex practices", "Regular Pap tests", "Don't smoke"]
  },
  "Chagas Disease": {
    symptoms: ["fever", "fatigue", "rash", "body aches"],
    prevention: ["Insect control", "Bed nets", "House improvements", "Screen blood donations"]
  },
  "Chancroid": {
    symptoms: ["genital ulcers", "painful sores", "swollen lymph nodes", "discharge"],
    prevention: ["Safe sex", "Limit partners", "Early treatment", "Partner notification"]
  },
  "Charcot-Marie-Tooth Disease": {
    symptoms: ["foot drop", "muscle weakness", "sensory loss", "high arches"],
    prevention: ["Genetic counseling", "Physical therapy", "Orthopedic devices", "Regular monitoring"]
  },
  "Chemical Burns": {
    symptoms: ["redness", "irritation", "blisters", "pain"],
    prevention: ["Proper handling", "Protective equipment", "Adequate ventilation", "Follow safety protocols"]
  },
  "Chickenpox": {
    symptoms: ["itchy rash", "fever", "headache", "loss of appetite"],
    prevention: ["Get varicella vaccine", "Avoid contact with infected individuals", "Practice good hygiene", "Isolate if infected"]
  },
  "Chikungunya": {
    symptoms: ["fever", "joint pain", "headache", "muscle pain"],
    prevention: ["Mosquito control", "Protective clothing", "Insect repellent", "Eliminate standing water"]
  },
  "Childhood Disintegrative Disorder": {
    symptoms: ["loss of skills", "social withdrawal", "language loss", "behavior changes"],
    prevention: ["Early intervention", "Therapy", "Educational support", "Family counseling"]
  },
  "Chlamydia": {
    symptoms: ["painful urination", "discharge", "pelvic pain", "testicular pain"],
    prevention: ["Safe sex", "Regular testing", "Limit partners", "Partner notification"]
  },
  "Cholangiocarcinoma": {
    symptoms: ["jaundice", "itching", "weight loss", "abdominal pain"],
    prevention: ["Treat liver diseases", "Avoid toxins", "Healthy lifestyle", "Regular checkups if high risk"]
  },
  "Cholecystitis": {
    symptoms: ["abdominal pain", "fever", "nausea", "vomiting"],
    prevention: ["Maintain healthy weight", "Healthy diet", "Regular meals", "Treat gallstones"]
  },
  "Cholera": {
    symptoms: ["severe diarrhea", "vomiting", "dehydration", "muscle cramps"],
    prevention: ["Drink clean water", "Practice good sanitation", "Get vaccinated", "Wash hands frequently"]
  },
  "Cholesterol Embolism": {
    symptoms: ["purple toes", "livedo reticularis", "kidney failure", "gangrene"],
    prevention: ["Manage cholesterol", "Control blood pressure", "Care with vascular procedures", "Healthy lifestyle"]
  },
  "Chondrosarcoma": {
    symptoms: ["bone pain", "swelling", "fractures", "limited movement"],
    prevention: ["No known prevention", "Early detection", "Genetic counseling if family history", "Regular checkups"]
  },
  "Chronic Fatigue Syndrome": {
    symptoms: ["extreme fatigue", "post-exertional malaise", "unrefreshing sleep", "cognitive difficulties"],
    prevention: ["Pace activities", "Stress management", "Gradual exercise", "Healthy sleep habits"]
  },
  "Chronic Inflammatory Demyelinating Polyneuropathy": {
    symptoms: ["weakness", "tingling", "loss of reflexes", "balance problems"],
    prevention: ["No known prevention", "Early treatment", "Physical therapy", "Medication adherence"]
  },
  "Chronic Kidney Disease": {
    symptoms: ["fatigue", "swelling", "shortness of breath", "nausea"],
    prevention: ["Control blood pressure", "Manage diabetes", "Healthy diet", "Avoid nephrotoxins"]
  },
  "Chronic Lymphocytic Leukemia": {
    symptoms: ["swollen lymph nodes", "fatigue", "fever", "night sweats"],
    prevention: ["No known prevention", "Regular checkups", "Avoid carcinogens", "Healthy lifestyle"]
  },
  "Chronic Myeloid Leukemia": {
    symptoms: ["fatigue", "weight loss", "fever", "bone pain"],
    prevention: ["Avoid radiation", "Limit chemical exposure", "Healthy lifestyle", "Regular monitoring"]
  },
  "Chronic Obstructive Pulmonary Disease": {
    symptoms: ["shortness of breath", "wheezing", "chest tightness", "chronic cough"],
    prevention: ["Don't smoke", "Avoid pollutants", "Use respiratory protection", "Get vaccinated"]
  },
  "Chronic Pancreatitis": {
    symptoms: ["abdominal pain", "weight loss", "diarrhea", "nausea"],
    prevention: ["Limit alcohol", "Don't smoke", "Treat gallstones", "Healthy diet"]
  },
  "Chronic Sinusitis": {
    symptoms: ["nasal congestion", "facial pain", "thick discharge", "reduced smell"],
    prevention: ["Treat allergies", "Avoid irritants", "Humidify air", "Good hygiene"]
  },
  "Cirrhosis": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "swelling in legs"],
    prevention: ["Limit alcohol", "Get vaccinated for hepatitis", "Maintain healthy diet", "Avoid toxins"]
  },
  "Claustrophobia": {
    symptoms: ["fear of enclosed spaces", "panic attacks", "sweating", "rapid heartbeat"],
    prevention: ["Gradual exposure", "Cognitive behavioral therapy", "Relaxation techniques", "Stress management"]
  },
  "Clostridium Perfringens Infection": {
    symptoms: ["diarrhea", "abdominal cramps", "dehydration", "nausea"],
    prevention: ["Proper food handling", "Cook food thoroughly", "Refrigerate promptly", "Reheat properly"]
  },
  "Cluster Headaches": {
    symptoms: ["severe pain around eye", "tearing", "redness", "sweating"],
    prevention: ["Avoid alcohol", "Avoid high altitudes", "Maintain regular sleep", "Oxygen therapy"]
  },
  "Coarctation of the Aorta": {
    symptoms: ["high blood pressure", "headache", "chest pain", "leg cramps"],
    prevention: ["No known prevention", "Early detection", "Surgical repair", "Regular monitoring"]
  },
  "Coccidioidomycosis": {
    symptoms: ["fever", "cough", "chest pain", "fatigue"],
    prevention: ["Avoid dust storms", "Wear masks in endemic areas", "Stay indoors during winds", "Protective equipment"]
  },
  "Cold Agglutinin Disease": {
    symptoms: ["anemia", "fatigue", "dizziness", "cold hands and feet"],
    prevention: ["Keep warm", "Avoid cold temperatures", "Treat underlying conditions", "Regular monitoring"]
  },
  "Cold Sores": {
    symptoms: ["blisters on lips", "tingling", "pain", "crusting"],
    prevention: ["Avoid triggers", "Sun protection", "Don't share utensils", "Antiviral medication"]
  },
  "Colorectal Cancer": {
    symptoms: ["change in bowel habits", "blood in stool", "abdominal discomfort", "weakness"],
    prevention: ["Regular screening", "High-fiber diet", "Limit red meat", "Exercise regularly"]
  },
  "Common Cold": {
    symptoms: ["runny nose", "sore throat", "coughing", "sneezing"],
    prevention: ["Hand washing", "Avoid sick people", "Don't touch face", "Boost immunity"]
  },
  "Complex Regional Pain Syndrome": {
    symptoms: ["chronic pain", "swelling", "skin changes", "temperature changes"],
    prevention: ["Early mobilization", "Prompt injury treatment", "Vitamin C after fracture", "Physical therapy"]
  },
  "Concussion": {
    symptoms: ["headache", "confusion", "dizziness", "nausea"],
    prevention: ["Wear protective gear", "Follow safety rules", "Prevent falls", "Safe sports practices"]
  },
  "Condyloma Acuminata": {
    symptoms: ["genital warts", "itching", "bleeding", "discomfort"],
    prevention: ["HPV vaccination", "Safe sex", "Limit partners", "Regular checkups"]
  },
  "Congenital Adrenal Hyperplasia": {
    symptoms: ["ambiguous genitalia", "vomiting", "dehydration", "poor growth"],
    prevention: ["Genetic counseling", "Newborn screening", "Medication adherence", "Regular monitoring"]
  },
  "Congenital Heart Disease": {
    symptoms: ["cyanosis", "rapid breathing", "poor feeding", "fatigue"],
    prevention: ["Healthy pregnancy", "Avoid alcohol/drugs", "Manage diabetes", "Genetic counseling"]
  },
  "Conjunctivitis": {
    symptoms: ["redness", "itching", "discharge", "tearing"],
    prevention: ["Good hygiene", "Avoid rubbing", "Don't share", "Allergen avoidance"]
  },
  "Constipation": {
    symptoms: ["infrequent bowel movements", "straining", "hard stools", "bloating"],
    prevention: ["High-fiber diet", "Adequate fluids", "Regular exercise", "Don't ignore urges"]
  },
  "Conversion Disorder": {
    symptoms: ["blindness", "paralysis", "seizures", "numbness"],
    prevention: ["Stress management", "Mental health treatment", "Early intervention", "Therapy"]
  },
  "Cor Pulmonale": {
    symptoms: ["shortness of breath", "fatigue", "swelling", "chest discomfort"],
    prevention: ["Treat lung diseases", "Don't smoke", "Avoid pollutants", "Healthy lifestyle"]
  },
  "Coronary Artery Disease": {
    symptoms: ["chest pain", "shortness of breath", "fatigue", "heart palpitations"],
    prevention: ["Eat heart-healthy diet", "Exercise regularly", "Avoid smoking", "Control cholesterol"]
  },
  "Corticobasal Degeneration": {
    symptoms: ["stiffness", "tremors", "poor coordination", "speech problems"],
    prevention: ["No known prevention", "Symptomatic treatment", "Physical therapy", "Supportive care"]
  },
  "COVID-19": {
    symptoms: ["fever", "cough", "shortness of breath", "loss of taste"],
    prevention: ["Vaccination", "Mask wearing", "Social distancing", "Hand hygiene"]
  },
  "Coxsackievirus Infection": {
    symptoms: ["fever", "rash", "mouth sores", "sore throat"],
    prevention: ["Good hygiene", "Avoid close contact", "Don't share utensils", "Disinfect surfaces"]
  },
  "Craniopharyngioma": {
    symptoms: ["headaches", "vision problems", "hormonal issues", "growth problems"],
    prevention: ["No known prevention", "Early detection", "Hormone replacement", "Regular monitoring"]
  },
  "Creutzfeldt-Jakob Disease": {
    symptoms: ["dementia", "muscle stiffness", "twitching", "difficulty walking"],
    prevention: ["Safe medical practices", "Avoid contaminated tissue", "Proper sterilization", "No donor screening"]
  },
  "Crohn's Disease": {
    symptoms: ["abdominal pain", "diarrhea", "weight loss", "fatigue"],
    prevention: ["Healthy diet", "Manage stress", "Don't smoke", "Regular medication"]
  },
  "Croup": {
    symptoms: ["barking cough", "hoarseness", "difficulty breathing", "fever"],
    prevention: ["Hand washing", "Avoid sick children", "Vaccinations", "Humidify air"]
  },
  "Cushing's Syndrome": {
    symptoms: ["weight gain", "moon face", "buffalo hump", "skin changes"],
    prevention: ["Limit steroid use", "Regular checkups", "Manage other conditions", "Healthy lifestyle"]
  },
  "Cutaneous Larva Migrans": {
    symptoms: ["itchy rash", "red tracks", "blisters", "swelling"],
    prevention: ["Wear shoes on beaches", "Avoid contaminated soil", "Treat pets for worms", "Good hygiene"]
  },
  "Cyclic Vomiting Syndrome": {
    symptoms: ["recurrent vomiting", "nausea", "pale skin", "lethargy"],
    prevention: ["Avoid triggers", "Stress management", "Regular sleep", "Medication prophylaxis"]
  },
  "Cystic Fibrosis": {
    symptoms: ["salty skin", "persistent cough", "wheezing", "poor growth"],
    prevention: ["Genetic counseling", "Newborn screening", "Airway clearance techniques", "Prompt treatment"]
  },
  "Cysticercosis": {
    symptoms: ["seizures", "headaches", "vision problems", "confusion"],
    prevention: ["Good hygiene", "Cook pork thoroughly", "Proper sanitation", "Treat tapeworm carriers"]
  },
  "Cytomegalovirus Infection": {
    symptoms: ["fever", "fatigue", "swollen glands", "sore throat"],
    prevention: ["Good hygiene", "Safe sex", "Avoid sharing utensils", "Blood product screening"]
  },
  "De Quervain's Tenosynovitis": {
    symptoms: ["wrist pain", "swelling", "difficulty moving thumb", "grinding sensation"],
    prevention: ["Avoid repetitive motions", "Proper ergonomics", "Take breaks", "Wrist exercises"]
  },
  "Deep Vein Thrombosis": {
    symptoms: ["leg swelling", "pain", "redness", "warmth"],
    prevention: ["Move regularly", "Stay hydrated", "Compression stockings", "Avoid prolonged sitting"]
  },
  "Dehydration": {
    symptoms: ["thirst", "dry mouth", "fatigue", "dark urine"],
    prevention: ["Adequate fluid intake", "Electrolyte balance", "Avoid excessive heat", "Monitor during illness"]
  },
  "Dementia": {
    symptoms: ["memory loss", "confusion", "personality changes", "difficulty with tasks"],
    prevention: ["Mental stimulation", "Social engagement", "Healthy diet", "Physical exercise"]
  },
  "Dengue Fever": {
    symptoms: ["high fever", "severe headache", "pain behind eyes", "joint pain"],
    prevention: ["Mosquito control", "Protective clothing", "Insect repellent", "Eliminate standing water"]
  },
  "Dental Caries": {
    symptoms: ["toothache", "sensitivity", "visible holes", "staining"],
    prevention: ["Regular brushing", "Flossing", "Limit sugar", "Dental checkups"]
  },
  "Depersonalization-Derealization Disorder": {
    symptoms: ["detachment from self", "world seems unreal", "emotional numbness", "distorted time perception"],
    prevention: ["Stress management", "Adequate sleep", "Limit drugs/alcohol", "Therapy"]
  },
  "Depression": {
    symptoms: ["persistent sadness", "loss of interest", "fatigue", "changes in sleep"],
    prevention: ["Social connection", "Regular exercise", "Healthy sleep", "Stress management"]
  },
  "Dermatitis": {
    symptoms: ["redness", "itching", "swelling", "blisters"],
    prevention: ["Avoid irritants", "Moisturize", "Identify allergens", "Stress management"]
  },
  "Dermatitis Herpetiformis": {
    symptoms: ["itching", "burning", "blisters", "rashes"],
    prevention: ["Strict gluten-free diet", "Medication adherence", "Avoid iodine-rich foods", "Stress management"]
  },
  "Dermatomyositis": {
    symptoms: ["muscle weakness", "skin rash", "fatigue", "joint pain"],
    prevention: ["No known prevention", "Sun protection", "Medication adherence", "Physical therapy"]
  },
  "Desmoid Tumors": {
    symptoms: ["painless mass", "pain if pressing nerves", "limited movement", "bowel obstruction"],
    prevention: ["Genetic counseling if FAP", "Regular monitoring", "Avoid trauma", "Early detection"]
  },
  "Diabetes Insipidus": {
    symptoms: ["excessive thirst", "large urine volume", "dehydration", "constipation"],
    prevention: ["Adequate hydration", "Treat underlying causes", "Medication adherence", "Regular monitoring"]
  },
  "Diabetes Mellitus": {
    symptoms: ["increased thirst", "frequent urination", "hunger", "weight loss"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Balanced diet", "Regular checkups"]
  },
  "Diabetic Ketoacidosis": {
    symptoms: ["excessive thirst", "frequent urination", "nausea", "confusion"],
    prevention: ["Proper insulin management", "Monitor blood sugar", "Stay hydrated", "Sick day rules"]
  },
  "Diabetic Nephropathy": {
    symptoms: ["swelling", "fatigue", "nausea", "itching"],
    prevention: ["Control blood sugar", "Manage blood pressure", "Regular kidney checks", "Healthy lifestyle"]
  },
  "Diabetic Neuropathy": {
    symptoms: ["numbness", "tingling", "pain", "weakness"],
    prevention: ["Control blood sugar", "Regular foot care", "Avoid alcohol", "Healthy lifestyle"]
  },
  "Diabetic Retinopathy": {
    symptoms: ["floaters", "blurred vision", "vision loss", "dark areas"],
    prevention: ["Control blood sugar", "Manage blood pressure", "Regular eye exams", "Healthy lifestyle"]
  },
  "Diamond-Blackfan Anemia": {
    symptoms: ["pale skin", "fatigue", "shortness of breath", "heart abnormalities"],
    prevention: ["Genetic counseling", "Steroid therapy", "Blood transfusions", "Regular monitoring"]
  },
  "Diffuse Idiopathic Skeletal Hyperostosis": {
    symptoms: ["back stiffness", "pain", "difficulty swallowing", "reduced mobility"],
    prevention: ["Maintain healthy weight", "Regular exercise", "Good posture", "Physical therapy"]
  },
  "Diphtheria": {
    symptoms: ["sore throat", "fever", "swollen glands", "weakness"],
    prevention: ["Vaccination", "Avoid contact with infected individuals", "Practice good hygiene", "Complete antibiotic course if exposed"]
  },
  "Diverticulitis": {
    symptoms: ["abdominal pain", "fever", "nausea", "constipation"],
    prevention: ["High-fiber diet", "Stay hydrated", "Exercise regularly", "Avoid smoking"]
  },
  "Down Syndrome": {
    symptoms: ["developmental delay", "characteristic facial features", "heart defects", "learning difficulties"],
    prevention: ["Genetic counseling", "Prenatal screening", "Early intervention", "Regular health checks"]
  },
  "Dressler's Syndrome": {
    symptoms: ["chest pain", "fever", "shortness of breath", "fatigue"],
    prevention: ["Prompt heart attack treatment", "Anti-inflammatory medication", "Early detection", "Rest"]
  },
  "Dumping Syndrome": {
    symptoms: ["cramping", "diarrhea", "nausea", "dizziness"],
    prevention: ["Diet modification", "Small frequent meals", "Limit fluids with meals", "Avoid simple sugars"]
  },
  "Duodenal Ulcer": {
    symptoms: ["abdominal pain", "bloating", "heartburn", "nausea"],
    prevention: ["Avoid NSAIDs", "Don't smoke", "Limit alcohol", "Manage stress"]
  },
  "Dupuytren's Contracture": {
    symptoms: ["thickened palm tissue", "finger bending", "nodules", "difficulty straightening"],
    prevention: ["Genetic counseling", "Early intervention", "Physical therapy", "Surgery if needed"]
  },
  "Dysautonomia": {
    symptoms: ["dizziness", "fainting", "rapid heartbeat", "digestive issues"],
    prevention: ["Adequate hydration", "Compression garments", "Pace activities", "Avoid triggers"]
  },
  "Dyshidrotic Eczema": {
    symptoms: ["blisters on hands/feet", "itching", "redness", "flaking"],
    prevention: ["Stress management", "Avoid irritants", "Moisturize", "Identify triggers"]
  },
  "Dyslexia": {
    symptoms: ["reading difficulties", "spelling problems", "writing challenges", "mixing up letters"],
    prevention: ["Early intervention", "Specialized education", "Reading support", "Multisensory learning"]
  },
  "Dysmenorrhea": {
    symptoms: ["menstrual cramps", "lower back pain", "headache", "nausea"],
    prevention: ["Regular exercise", "Heat therapy", "Birth control pills", "Stress management"]
  },
  "Dyspareunia": {
    symptoms: ["painful intercourse", "burning", "aching", "throbbing"],
    prevention: ["Adequate lubrication", "Communication with partner", "Treat underlying conditions", "Pelvic floor therapy"]
  },
  "Dysphagia": {
    symptoms: ["difficulty swallowing", "choking", "coughing when eating", "weight loss"],
    prevention: ["Eat slowly", "Small bites", "Proper posture when eating", "Treat underlying causes"]
  },
  "Dystonia": {
    symptoms: ["involuntary muscle contractions", "twisting movements", "tremors", "abnormal postures"],
    prevention: ["Genetic counseling if family history", "Medication management", "Physical therapy", "Stress reduction"]
  },
  "Ear Infection": {
    symptoms: ["ear pain", "fluid drainage", "hearing loss", "fever"],
    prevention: ["Good hygiene", "Avoid smoke", "Vaccinations", "Treat allergies"]
  },
  "Eastern Equine Encephalitis": {
    symptoms: ["fever", "headache", "vomiting", "seizures"],
    prevention: ["Mosquito control", "Protective clothing", "Insect repellent", "Avoid outdoor activities at dusk/dawn"]
  },
  "Ebola Virus Disease": {
    symptoms: ["fever", "headache", "muscle pain", "weakness"],
    prevention: ["Avoid contact with infected individuals", "Practice safe burial practices", "Use personal protective equipment", "Avoid handling bushmeat"]
  },
  "Echinococcosis": {
    symptoms: ["abdominal pain", "nausea", "vomiting", "cough"],
    prevention: ["Good hygiene", "Avoid contact with wild canines", "Proper food handling", "De-worm dogs"]
  },
  "Eclampsia": {
    symptoms: ["seizures", "high blood pressure", "headaches", "vision changes"],
    prevention: ["Regular prenatal care", "Monitor blood pressure", "Early treatment of preeclampsia", "Healthy pregnancy"]
  },
  "Ectopic Pregnancy": {
    symptoms: ["abdominal pain", "vaginal bleeding", "dizziness", "shoulder pain"],
    prevention: ["Treat STIs", "Smoking cessation", "Limit multiple sexual partners", "Early prenatal care"]
  },
  "Eczema": {
    symptoms: ["itchy skin", "red patches", "dry skin", "rashes"],
    prevention: ["Moisturize regularly", "Avoid irritants", "Use mild soaps", "Manage stress"]
  },
  "Edwards Syndrome": {
    symptoms: ["growth deficiency", "clenched fists", "heart defects", "developmental delay"],
    prevention: ["Genetic counseling", "Prenatal screening", "Supportive care", "Palliative care"]
  },
  "Ehlers-Danlos Syndrome": {
    symptoms: ["joint hypermobility", "skin elasticity", "easy bruising", "chronic pain"],
    prevention: ["Genetic counseling", "Joint protection", "Physical therapy", "Avoid injury"]
  },
  "Eisenmenger Syndrome": {
    symptoms: ["cyanosis", "shortness of breath", "fainting", "chest pain"],
    prevention: ["Early repair of heart defects", "Regular cardiac monitoring", "Avoid pregnancy", "Prevent infections"]
  },
  "Emphysema": {
    symptoms: ["shortness of breath", "chronic cough", "fatigue", "weight loss"],
    prevention: ["Don't smoke", "Avoid air pollutants", "Use inhalers as prescribed", "Pulmonary rehabilitation"]
  },
  "Empyema": {
    symptoms: ["chest pain", "fever", "cough", "shortness of breath"],
    prevention: ["Treat pneumonia promptly", "Complete antibiotic courses", "Good respiratory hygiene", "Vaccinations"]
  },
  "Encephalitis": {
    symptoms: ["fever", "headache", "confusion", "seizures"],
    prevention: ["Vaccination", "Mosquito protection", "Tick prevention", "Good hygiene"]
  },
  "Encephalopathy": {
    symptoms: ["confusion", "memory loss", "personality changes", "difficulty concentrating"],
    prevention: ["Treat underlying causes", "Avoid toxins", "Manage metabolic conditions", "Healthy lifestyle"]
  },
  "Endocarditis": {
    symptoms: ["fever", "chills", "fatigue", "muscle aches"],
    prevention: ["Good oral hygiene", "Prompt treatment of infections", "Prophylactic antibiotics if high risk"]
  },
  "Endometriosis": {
    symptoms: ["pelvic pain", "painful periods", "infertility", "fatigue"],
    prevention: ["Hormonal contraceptives", "Regular exercise", "Healthy diet", "Early diagnosis"]
  },
  "Endometrial Cancer": {
    symptoms: ["abnormal bleeding", "pelvic pain", "pain during sex", "unexplained weight loss"],
    prevention: ["Maintain healthy weight", "Control diabetes", "Consider hormone therapy risks", "Discuss family history with doctor"]
  },
  "Eosinophilic Esophagitis": {
    symptoms: ["difficulty swallowing", "food impaction", "chest pain", "heartburn"],
    prevention: ["Identify food allergens", "Diet modification", "Medication adherence", "Regular monitoring"]
  },
  "Epididymitis": {
    symptoms: ["scrotal pain", "swelling", "redness", "fever"],
    prevention: ["Safe sex", "Treat UTIs", "Good hygiene", "Avoid heavy lifting if inflamed"]
  },
  "Epiglottitis": {
    symptoms: ["sore throat", "fever", "difficulty swallowing", "drooling"],
    prevention: ["Vaccination against Hib", "Prompt treatment of infections", "Good hygiene", "Avoid irritants"]
  },
  "Epilepsy": {
    symptoms: ["seizures", "confusion", "staring spells", "uncontrollable movements"],
    prevention: ["Prevent head injuries", "Treat fevers in children", "Healthy pregnancy practices", "Vaccinate against infections"]
  },
  "Erysipelas": {
    symptoms: ["fiery red rash", "swelling", "pain", "fever"],
    prevention: ["Good skin care", "Treat cuts properly", "Manage edema", "Control diabetes"]
  },
  "Erythema Multiforme": {
    symptoms: ["target-shaped lesions", "itching", "fever", "joint pain"],
    prevention: ["Avoid triggers", "Treat infections", "Medication review", "Symptomatic care"]
  },
  "Erythema Nodosum": {
    symptoms: ["painful red nodules", "fever", "joint pain", "fatigue"],
    prevention: ["Treat underlying conditions", "Avoid medications that trigger", "Rest", "Compression stockings"]
  },
  "Erythromelalgia": {
    symptoms: ["burning pain", "redness", "increased skin temperature", "swelling"],
    prevention: ["Avoid triggers", "Cool limbs", "Elevate affected areas", "Medication management"]
  },
  "Esophageal Cancer": {
    symptoms: ["difficulty swallowing", "weight loss", "chest pain", "worsening indigestion"],
    prevention: ["Avoid smoking", "Limit alcohol", "Eat fruits and vegetables", "Maintain healthy weight"]
  },
  "Esophageal Spasms": {
    symptoms: ["chest pain", "difficulty swallowing", "feeling of obstruction", "regurgitation"],
    prevention: ["Avoid trigger foods", "Eat slowly", "Manage stress", "Medication if needed"]
  },
  "Esophageal Varices": {
    symptoms: ["vomiting blood", "black stools", "lightheadedness", "jaundice"],
    prevention: ["Manage liver disease", "Avoid alcohol", "Regular screening", "Medication if needed"]
  },
  "Essential Thrombocythemia": {
    symptoms: ["headache", "dizziness", "chest pain", "burning hands/feet"],
    prevention: ["No known prevention", "Regular monitoring", "Medication to reduce platelets", "Avoid smoking"]
  },
  "Essential Tremor": {
    symptoms: ["shaking hands", "head nodding", "voice tremor", "worsens with movement"],
    prevention: ["Avoid caffeine", "Stress management", "Medication", "Deep brain stimulation if severe"]
  },
  "Ewing Sarcoma": {
    symptoms: ["bone pain", "swelling", "fever", "weight loss"],
    prevention: ["No known prevention", "Early detection", "Genetic counseling", "Prompt treatment"]
  },
  "Exophthalmos": {
    symptoms: ["bulging eyes", "dry eyes", "vision problems", "eye pain"],
    prevention: ["Manage thyroid disease", "Smoking cessation", "Eye protection", "Artificial tears"]
  },
  "Fabry Disease": {
    symptoms: ["burning pain", "skin rash", "reduced sweating", "corneal changes"],
    prevention: ["Genetic counseling", "Enzyme replacement therapy", "Pain management", "Regular monitoring"]
  },
  "Face Blindness": {
    symptoms: ["inability to recognize faces", "social difficulties", "reliance on other cues", "anxiety"],
    prevention: ["No known prevention", "Compensation strategies", "Social support", "Therapy"]
  },
  "Factitious Disorder": {
    symptoms: ["faking illness", "self-harm", "frequent hospitalizations", "extensive medical knowledge"],
    prevention: ["Early psychological intervention", "Therapy", "Stress management", "Support system"]
  },
  "Familial Adenomatous Polyposis": {
    symptoms: ["multiple colorectal polyps", "abdominal pain", "blood in stool", "diarrhea"],
    prevention: ["Genetic testing", "Regular colonoscopy", "Prophylactic colectomy", "Healthy diet"]
  },
  "Familial Hypercholesterolemia": {
    symptoms: ["high cholesterol", "xanthomas", "early heart disease", "corneal arcus"],
    prevention: ["Genetic counseling", "Cholesterol-lowering medication", "Healthy lifestyle", "Regular monitoring"]
  },
  "Fanconi Anemia": {
    symptoms: ["birth defects", "bone marrow failure", "developmental delay", "increased cancer risk"],
    prevention: ["Genetic counseling", "Regular blood tests", "Cancer screening", "Avoid toxins"]
  },
  "Farber's Disease": {
    symptoms: ["hoarse cry", "joint swelling", "nodules under skin", "developmental delay"],
    prevention: ["Genetic counseling", "Supportive care", "Pain management", "Physical therapy"]
  },
  "Fatty Liver Disease": {
    symptoms: ["fatigue", "abdominal discomfort", "jaundice", "swelling"],
    prevention: ["Maintain healthy weight", "Limit alcohol", "Healthy diet", "Regular exercise"]
  },
  "Fetal Alcohol Syndrome": {
    symptoms: ["facial abnormalities", "growth deficiencies", "learning disabilities", "behavioral problems"],
    prevention: ["Avoid alcohol during pregnancy", "Education", "Birth control if drinking", "Early intervention"]
  },
  "Fibromyalgia": {
    symptoms: ["widespread pain", "fatigue", "sleep problems", "memory issues"],
    prevention: ["Stress management", "Regular gentle exercise", "Good sleep hygiene", "Balanced diet"]
  },
  "Filariasis": {
    symptoms: ["swelling", "skin thickening", "fever", "pain"],
    prevention: ["Mosquito control", "Protective clothing", "Insect repellent", "Mass drug administration in endemic areas"]
  },
  "Flat Feet": {
    symptoms: ["foot pain", "swelling", "difficulty standing on toes", "uneven shoe wear"],
    prevention: ["Proper footwear", "Arch supports", "Foot exercises", "Maintain healthy weight"]
  },
  "Flu": {
    symptoms: ["fever", "cough", "sore throat", "muscle aches"],
    prevention: ["Annual vaccination", "Hand hygiene", "Avoid sick people", "Cover coughs"]
  },
  "Folate Deficiency": {
    symptoms: ["fatigue", "mouth sores", "gray hair", "growth problems"],
    prevention: ["Folate-rich diet", "Supplements if needed", "Limit alcohol", "Treat malabsorption"]
  },
  "Food Poisoning": {
    symptoms: ["nausea", "vomiting", "diarrhea", "abdominal cramps"],
    prevention: ["Safe food handling", "Proper cooking", "Hand washing", "Refrigerate promptly"]
  },
  "Frontotemporal Dementia": {
    symptoms: ["personality changes", "language difficulties", "compulsive behaviors", "movement problems"],
    prevention: ["No known prevention", "Genetic counseling if family history", "Supportive care", "Therapy"]
  },
  "Frostbite": {
    symptoms: ["numbness", "tingling", "pale skin", "blistering"],
    prevention: ["Dress in layers", "Protect extremities", "Limit exposure", "Stay dry"]
  },
  "Frozen Shoulder": {
    symptoms: ["shoulder pain", "stiffness", "limited movement", "discomfort at night"],
    prevention: ["Regular movement", "Physical therapy after injury", "Manage diabetes", "Avoid immobility"]
  },
  "Fuchs' Dystrophy": {
    symptoms: ["blurred vision", "glare", "eye pain", "cloudy cornea"],
    prevention: ["No known prevention", "Genetic counseling", "Eye protection", "Regular eye exams"]
  },
  "Functional Neurological Disorder": {
    symptoms: ["weakness", "seizures", "tremors", "sensory symptoms"],
    prevention: ["Stress management", "Early intervention", "Physical therapy", "Psychological support"]
  },
  "Galactorrhea": {
    symptoms: ["milky nipple discharge", "headaches", "vision changes", "irregular periods"],
    prevention: ["Avoid nipple stimulation", "Medication review", "Treat underlying causes", "Regular checkups"]
  },
  "Gallstones": {
    symptoms: ["abdominal pain", "back pain", "nausea", "vomiting"],
    prevention: ["Maintain healthy weight", "Healthy diet", "Regular meals", "Gradual weight loss"]
  },
  "Ganglion Cyst": {
    symptoms: ["lump", "pain", "tingling", "muscle weakness"],
    prevention: ["Avoid joint stress", "Proper ergonomics", "Joint protection", "Early treatment"]
  },
  "Gastric Ulcer": {
    symptoms: ["abdominal pain", "bloating", "heartburn", "nausea"],
    prevention: ["Avoid NSAIDs", "Don't smoke", "Limit alcohol", "Manage stress"]
  },
  "Gastritis": {
    symptoms: ["abdominal pain", "nausea", "vomiting", "indigestion"],
    prevention: ["Limit alcohol", "Avoid NSAIDs", "Manage stress", "Treat H. pylori"]
  },
  "Gastroenteritis": {
    symptoms: ["diarrhea", "abdominal cramps", "nausea", "vomiting"],
    prevention: ["Hand washing", "Safe food handling", "Clean water", "Avoid sick people"]
  },
  "Gastroesophageal Reflux Disease": {
    symptoms: ["heartburn", "regurgitation", "chest pain", "difficulty swallowing"],
    prevention: ["Maintain healthy weight", "Avoid trigger foods", "Eat smaller meals", "Don't lie down after eating"]
  },
  "Gaucher's Disease": {
    symptoms: ["enlarged liver", "enlarged spleen", "bone pain", "anemia"],
    prevention: ["Genetic counseling", "Enzyme replacement therapy", "Regular monitoring", "Bone health management"]
  },
  "Generalized Anxiety Disorder": {
    symptoms: ["excessive worry", "restlessness", "fatigue", "difficulty concentrating"],
    prevention: ["Stress management", "Regular exercise", "Limit caffeine", "Therapy"]
  },
  "Genital Herpes": {
    symptoms: ["painful sores", "itching", "burning", "flu-like symptoms"],
    prevention: ["Safe sex", "Limit partners", "Antiviral medication", "Avoid sex during outbreaks"]
  },
  "Genital Warts": {
    symptoms: ["small bumps", "itching", "discomfort", "bleeding"],
    prevention: ["HPV vaccination", "Safe sex", "Limit partners", "Regular checkups"]
  },
  "Gerstmann Syndrome": {
    symptoms: ["difficulty writing", "problems with math", "right-left confusion", "finger agnosia"],
    prevention: ["No known prevention", "Cognitive rehabilitation", "Educational support", "Therapy"]
  },
  "Giant Cell Arteritis": {
    symptoms: ["headache", "scalp tenderness", "jaw pain", "vision loss"],
    prevention: ["No known prevention", "Early treatment", "Corticosteroids", "Regular monitoring"]
  },
  "Giardiasis": {
    symptoms: ["diarrhea", "gas", "abdominal cramps", "nausea"],
    prevention: ["Practice good hygiene", "Drink clean water", "Avoid swallowing water while swimming", "Wash fruits and vegetables"]
  },
  "Gilbert's Syndrome": {
    symptoms: ["mild jaundice", "fatigue", "abdominal discomfort", "nausea"],
    prevention: ["Avoid fasting", "Stay hydrated", "Limit alcohol", "Manage stress"]
  },
  "Gingivitis": {
    symptoms: ["red gums", "swelling", "bleeding", "bad breath"],
    prevention: ["Regular brushing", "Flossing", "Dental checkups", "Don't smoke"]
  },
  "Glaucoma": {
    symptoms: ["vision loss", "eye pain", "blurred vision", "halos around lights"],
    prevention: ["Regular eye exams", "Use prescribed eye drops", "Avoid smoking", "Maintain healthy diet"]
  },
  "Glioblastoma": {
    symptoms: ["headaches", "seizures", "nausea", "personality changes"],
    prevention: ["No known prevention", "Limit radiation exposure", "Healthy lifestyle", "Early detection"]
  },
  "Glioma": {
    symptoms: ["headaches", "seizures", "memory loss", "speech difficulties"],
    prevention: ["No known prevention", "Limit radiation exposure", "Healthy lifestyle", "Regular checkups"]
  },
  "Glomerulonephritis": {
    symptoms: ["blood in urine", "foamy urine", "swelling", "high blood pressure"],
    prevention: ["Treat infections promptly", "Manage conditions", "Avoid nephrotoxins", "Regular checkups"]
  },
  "Glossitis": {
    symptoms: ["tongue swelling", "redness", "pain", "difficulty speaking"],
    prevention: ["Good oral hygiene", "Avoid irritants", "Treat deficiencies", "Stay hydrated"]
  },
  "Glucose-6-Phosphate Dehydrogenase Deficiency": {
    symptoms: ["fatigue", "pale skin", "dark urine", "jaundice"],
    prevention: ["Avoid trigger foods", "Medication caution", "Treat infections promptly", "Genetic counseling"]
  },
  "Goiter": {
    symptoms: ["neck swelling", "tightness", "coughing", "difficulty swallowing"],
    prevention: ["Adequate iodine", "Treat thyroid conditions", "Regular checkups", "Healthy diet"]
  },
  "Gonorrhea": {
    symptoms: ["painful urination", "discharge", "pelvic pain", "testicular pain"],
    prevention: ["Safe sex", "Limit partners", "Regular testing", "Partner notification"]
  },
  "Gout": {
    symptoms: ["severe joint pain", "swelling", "redness", "limited movement"],
    prevention: ["Limit purine-rich foods", "Stay hydrated", "Maintain healthy weight", "Avoid alcohol"]
  },
  "Granuloma Annulare": {
    symptoms: ["ring-shaped lesions", "skin-colored bumps", "mild itching", "no scaling"],
    prevention: ["No known prevention", "Treat underlying conditions", "Topical steroids", "Phototherapy"]
  },
  "Graves' Disease": {
    symptoms: ["anxiety", "tremor", "heat sensitivity", "goiter"],
    prevention: ["Stress management", "No smoking", "Regular checkups", "Medication adherence"]
  },
  "Guillain-Barré Syndrome": {
    symptoms: ["weakness", "tingling", "pain", "paralysis"],
    prevention: ["Treat infections promptly", "Vaccinations", "Good hygiene", "Early treatment"]
  },
  "H1N1 Influenza": {
    symptoms: ["fever", "cough", "sore throat", "body aches"],
    prevention: ["Vaccination", "Hand hygiene", "Avoid sick people", "Cover coughs"]
  },
  "Hair Loss": {
    symptoms: ["thinning hair", "bald patches", "excessive shedding", "receding hairline"],
    prevention: ["Gentle hair care", "Balanced diet", "Stress management", "Treat underlying conditions"]
  },
  "Hammer Toe": {
    symptoms: ["bent toe", "pain", "corns", "difficulty walking"],
    prevention: ["Proper footwear", "Toe exercises", "Foot care", "Treat foot problems early"]
  },
  "Hand-Foot-and-Mouth Disease": {
    symptoms: ["fever", "mouth sores", "skin rash", "loss of appetite"],
    prevention: ["Good hygiene", "Avoid close contact", "Disinfect surfaces", "Stay home if infected"]
  },
  "Hashimoto's Thyroiditis": {
    symptoms: ["fatigue", "weight gain", "pale skin", "joint pain"],
    prevention: ["Regular monitoring", "Medication adherence", "Healthy lifestyle", "Stress management"]
  },
  "Head Lice": {
    symptoms: ["itching", "visible lice", "nits on hair shafts", "sores from scratching"],
    prevention: ["Avoid head-to-head contact", "Don't share personal items", "Regular checks", "Treatment if infected"]
  },
  "Hearing Loss": {
    symptoms: ["muffled hearing", "difficulty understanding", "need for volume increase"],
    prevention: ["Hearing protection", "Avoid loud noise", "Healthy lifestyle", "Regular checkups"]
  },
  "Heart Attack": {
    symptoms: ["chest pain", "shortness of breath", "nausea", "cold sweat"],
    prevention: ["Healthy lifestyle", "Control blood pressure", "Manage cholesterol", "Don't smoke"]
  },
  "Heart Failure": {
    symptoms: ["shortness of breath", "fatigue", "swelling in legs", "rapid heartbeat"],
    prevention: ["Control blood pressure", "Manage diabetes", "Healthy diet", "Regular exercise"]
  },
  "Heat Exhaustion": {
    symptoms: ["heavy sweating", "weakness", "dizziness", "nausea"],
    prevention: ["Stay hydrated", "Avoid extreme heat", "Wear appropriate clothing", "Take breaks"]
  },
  "Heat Stroke": {
    symptoms: ["high body temperature", "confusion", "nausea", "rapid heartbeat"],
    prevention: ["Stay hydrated", "Avoid extreme heat", "Wear appropriate clothing", "Take breaks"]
  },
  "Heavy Metal Poisoning": {
    symptoms: ["nausea", "vomiting", "abdominal pain", "neurological symptoms"],
    prevention: ["Workplace safety", "Proper handling", "Avoid contaminated food/water", "Regular testing if exposed"]
  },
  "Hemangioma": {
    symptoms: ["red birthmark", "raised skin lesion", "possible bleeding", "ulceration"],
    prevention: ["No known prevention", "Early treatment if problematic", "Protection from trauma", "Regular monitoring"]
  },
  "Hemochromatosis": {
    symptoms: ["joint pain", "fatigue", "abdominal pain", "loss of libido"],
    prevention: ["Genetic testing", "Regular blood donation", "Avoid iron supplements", "Limit vitamin C"]
  },
  "Hemolytic Uremic Syndrome": {
    symptoms: ["diarrhea", "abdominal pain", "decreased urination", "pale skin"],
    prevention: ["Cook meat thoroughly", "Practice good hygiene", "Avoid unpasteurized products", "Proper food handling"]
  },
  "Hemophilia": {
    symptoms: ["excessive bleeding", "bruising", "joint pain", "blood in urine"],
    prevention: ["Genetic counseling", "Avoid injury", "Regular treatment", "Avoid certain medications"]
  },
  "Hemorrhoids": {
    symptoms: ["rectal bleeding", "itching", "pain", "swelling"],
    prevention: ["High-fiber diet", "Stay hydrated", "Exercise", "Avoid straining"]
  },
  "Hantavirus Pulmonary Syndrome": {
    symptoms: ["fever", "muscle aches", "headache", "cough"],
    prevention: ["Avoid rodent-infested areas", "Seal homes against rodents", "Use proper cleaning methods for rodent areas", "Wear masks when cleaning contaminated areas"]
  },
  "Hepatitis A": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "nausea"],
    prevention: ["Vaccination", "Practice good hygiene", "Drink clean water", "Avoid contaminated food"]
  },
  "Hepatitis B": {
    symptoms: ["jaundice", "fatigue", "abdominal pain", "nausea"],
    prevention: ["Vaccination", "Avoid sharing needles", "Practice safe sex", "Screen blood donations"]
  },
  "Hepatitis C": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "loss of appetite"],
    prevention: ["Avoid sharing needles", "Screen blood products", "Practice safe sex", "Regular testing"]
  },
  "Hepatitis D": {
    symptoms: ["jaundice", "abdominal pain", "joint pain", "nausea"],
    prevention: ["Hepatitis B vaccination", "Avoid sharing needles", "Practice safe sex", "Screen blood products"]
  },
  "Hepatitis E": {
    symptoms: ["jaundice", "fatigue", "nausea", "abdominal pain"],
    prevention: ["Practice good hygiene", "Drink clean water", "Avoid undercooked meat", "Proper sanitation"]
  },
  "Hereditary Hemorrhagic Telangiectasia": {
    symptoms: ["nosebleeds", "skin discoloration", "shortness of breath", "GI bleeding"],
    prevention: ["Genetic counseling", "Avoid nose trauma", "Treat AVMs", "Regular screening"]
  },
  "Hernia": {
    symptoms: ["bulge", "pain", "heaviness", "discomfort"],
    prevention: ["Maintain healthy weight", "Proper lifting", "Avoid straining", "High-fiber diet"]
  },
  "Herniated Disk": {
    symptoms: ["back pain", "leg pain", "numbness", "weakness"],
    prevention: ["Proper lifting", "Good posture", "Core strengthening", "Maintain healthy weight"]
  },
  "Herpes Simplex": {
    symptoms: ["painful blisters", "itching", "tingling", "flu-like symptoms"],
    prevention: ["Avoid contact with sores", "Don't share personal items", "Antiviral medication", "Stress management"]
  },
  "Herpes Zoster": {
    symptoms: ["painful rash", "blisters", "itching", "fever"],
    prevention: ["Vaccination", "Healthy immune system", "Stress management", "Avoid contact with susceptible individuals"]
  },
  "Hiatal Hernia": {
    symptoms: ["heartburn", "chest pain", "difficulty swallowing", "regurgitation"],
    prevention: ["Maintain healthy weight", "Avoid large meals", "Don't lie down after eating", "Elevate head of bed"]
  },
  "Hiccups": {
    symptoms: ["involuntary contractions", "characteristic sound", "chest discomfort", "interrupted breathing"],
    prevention: ["Eat slowly", "Avoid carbonated drinks", "Limit alcohol", "Manage stress"]
  },
  "Hidradenitis Suppurativa": {
    symptoms: ["painful lumps", "abscesses", "scarring", "tunnels under skin"],
    prevention: ["Weight management", "Loose clothing", "Smoking cessation", "Good hygiene"]
  },
  "High Blood Pressure": {
    symptoms: ["often none", "headaches", "shortness of breath", "nosebleeds"],
    prevention: ["Healthy diet", "Regular exercise", "Limit alcohol", "Manage stress"]
  },
  "Hirsutism": {
    symptoms: ["excessive hair growth", "male-pattern hair", "acne", "deepening voice"],
    prevention: ["Treat underlying causes", "Hormonal management", "Cosmetic approaches", "Weight management"]
  },
  "HIV/AIDS": {
    symptoms: ["fever", "fatigue", "weight loss", "night sweats"],
    prevention: ["Practice safe sex", "Avoid sharing needles", "Get tested regularly", "Use PrEP if at risk"]
  },
  "Hives": {
    symptoms: ["raised welts", "itching", "redness", "swelling"],
    prevention: ["Avoid triggers", "Identify allergens", "Stress management", "Medication as needed"]
  },
  "Hodgkin's Lymphoma": {
    symptoms: ["swollen lymph nodes", "fever", "night sweats", "weight loss"],
    prevention: ["Avoid HIV infection", "Reduce pesticide exposure", "Maintain healthy immune system", "Avoid unnecessary radiation"]
  },
  "Horner's Syndrome": {
    symptoms: ["drooping eyelid", "constricted pupil", "decreased sweating", "sunken appearance"],
    prevention: ["Prevent injuries", "Treat underlying causes", "Regular checkups", "Early detection"]
  },
  "HPV Infection": {
    symptoms: ["warts", "often none", "abnormal Pap smear", "oral lesions"],
    prevention: ["Vaccination", "Safe sex", "Limit partners", "Regular screening"]
  },
  "Huntington's Disease": {
    symptoms: ["involuntary movements", "emotional problems", "cognitive decline", "difficulty speaking"],
    prevention: ["Genetic counseling", "Maintain healthy lifestyle", "Regular exercise", "Mental stimulation"]
  },
  "Hydrocephalus": {
    symptoms: ["head enlargement", "headache", "nausea", "vision problems"],
    prevention: ["Prevent infections", "Avoid head injuries", "Genetic counseling", "Prenatal care"]
  },
  "Hydronephrosis": {
    symptoms: ["flank pain", "urinary symptoms", "nausea", "fever"],
    prevention: ["Treat kidney stones", "Manage prostate conditions", "Regular checkups", "Stay hydrated"]
  },
  "Hypercalcemia": {
    symptoms: ["thirst", "frequent urination", "constipation", "bone pain"],
    prevention: ["Treat underlying causes", "Adequate hydration", "Medication review", "Regular monitoring"]
  },
  "Hyperemesis Gravidarum": {
    symptoms: ["severe nausea", "vomiting", "dehydration", "weight loss"],
    prevention: ["Small frequent meals", "Ginger", "Vitamin B6", "Medical care if severe"]
  },
  "Hyperlipidemia": {
    symptoms: ["often none", "xanthomas", "corneal arcus", "chest pain"],
    prevention: ["Healthy diet", "Regular exercise", "Maintain healthy weight", "Medication if needed"]
  },
  "Hyperparathyroidism": {
    symptoms: ["bone pain", "kidney stones", "fatigue", "depression"],
    prevention: ["Adequate calcium", "Vitamin D supplementation", "Regular checkups", "Treat if symptomatic"]
  },
  "Hyperthyroidism": {
    symptoms: ["weight loss", "rapid heartbeat", "nervousness", "sweating"],
    prevention: ["Regular checkups", "Medication adherence", "Stress management", "Avoid excess iodine"]
  },
  "Hypertrophic Cardiomyopathy": {
    symptoms: ["shortness of breath", "chest pain", "fainting", "palpitations"],
    prevention: ["Genetic counseling", "Regular cardiac screening", "Avoid strenuous exercise", "Medication adherence"]
  },
  "Hypochondria": {
    symptoms: ["preoccupation with illness", "excessive worry", "frequent doctor visits", "anxiety"],
    prevention: ["Early intervention", "Cognitive behavioral therapy", "Stress management", "Regular checkups with one doctor"]
  },
  "Hypoglycemia": {
    symptoms: ["shaking", "sweating", "hunger", "confusion"],
    prevention: ["Regular meals", "Monitor blood sugar", "Carry snacks", "Medication adjustment"]
  },
  "Hyponatremia": {
    symptoms: ["nausea", "headache", "confusion", "seizures"],
    prevention: ["Adequate electrolyte intake", "Moderate water intake", "Treat underlying causes", "Monitor during endurance events"]
  },
  "Hypoparathyroidism": {
    symptoms: ["tingling", "muscle cramps", "fatigue", "dry skin"],
    prevention: ["Care with thyroid surgery", "Calcium supplementation", "Vitamin D", "Regular monitoring"]
  },
  "Hypothermia": {
    symptoms: ["shivering", "confusion", "slurred speech", "weak pulse"],
    prevention: ["Dress appropriately", "Limit exposure", "Stay dry", "Seek shelter"]
  },
  "Hypothyroidism": {
    symptoms: ["fatigue", "weight gain", "cold intolerance", "constipation"],
    prevention: ["Adequate iodine", "Regular checkups", "Medication adherence", "Balanced diet"]
  },
  "Idiopathic Thrombocytopenic Purpura": {
    symptoms: ["easy bruising", "petechiae", "bleeding", "fatigue"],
    prevention: ["No known prevention", "Treat infections", "Avoid certain medications", "Regular monitoring"]
  },
  "Impetigo": {
    symptoms: ["red sores", "blisters", "honey-colored crusts", "itching"],
    prevention: ["Good hygiene", "Keep clean", "Avoid sharing", "Treat cuts promptly"]
  },
  "Inflammatory Bowel Disease": {
    symptoms: ["abdominal pain", "diarrhea", "fatigue", "weight loss"],
    prevention: ["Healthy diet", "Manage stress", "Don't smoke", "Regular medication"]
  },
  "Influenza": {
    symptoms: ["fever", "cough", "sore throat", "muscle aches"],
    prevention: ["Annual vaccination", "Hand hygiene", "Avoid sick people", "Cover coughs"]
  },
  "Ingrown Toenail": {
    symptoms: ["pain", "redness", "swelling", "infection"],
    prevention: ["Proper nail trimming", "Comfortable footwear", "Good foot hygiene", "Avoid injury"]
  },
  "Insomnia": {
    symptoms: ["difficulty falling asleep", "waking during night", "early waking", "daytime fatigue"],
    prevention: ["Consistent sleep schedule", "Relaxing bedtime routine", "Limit screens before bed", "Avoid caffeine late"]
  },
  "Interstitial Cystitis": {
    symptoms: ["pelvic pain", "urinary urgency", "frequency", "pain during sex"],
    prevention: ["Avoid trigger foods", "Stress management", "Bladder training", "Physical therapy"]
  },
  "Interstitial Lung Disease": {
    symptoms: ["shortness of breath", "dry cough", "fatigue", "weight loss"],
    prevention: ["Avoid pollutants", "Don't smoke", "Protective equipment", "Treat underlying conditions"]
  },
  "Iron Deficiency Anemia": {
    symptoms: ["fatigue", "pale skin", "shortness of breath", "headaches"],
    prevention: ["Iron-rich diet", "Treat underlying causes", "Vitamin C to enhance absorption", "Supplement if needed"]
  },
  "Irritable Bowel Syndrome": {
    symptoms: ["abdominal pain", "bloating", "diarrhea", "constipation"],
    prevention: ["Identify trigger foods", "Manage stress", "Regular exercise", "Adequate fiber"]
  },
  "Jaundice": {
    symptoms: ["yellow skin", "yellow eyes", "dark urine", "pale stools"],
    prevention: ["Treat underlying causes", "Vaccinate against hepatitis", "Limit alcohol", "Avoid toxins"]
  },
  "Kawasaki Disease": {
    symptoms: ["fever", "rash", "swollen hands", "red eyes"],
    prevention: ["Prompt treatment", "IVIG therapy", "Aspirin therapy", "Cardiac monitoring"]
  },
  "Keloids": {
    symptoms: ["raised scars", "itching", "pain", "limited mobility"],
    prevention: ["Avoid unnecessary cuts", "Early treatment", "Pressure therapy", "Silicon sheets"]
  },
  "Kidney Cancer": {
    symptoms: ["blood in urine", "back pain", "weight loss", "fatigue"],
    prevention: ["Don't smoke", "Maintain healthy weight", "Control blood pressure", "Avoid toxin exposure"]
  },
  "Kidney Infection": {
    symptoms: ["back pain", "fever", "urinary symptoms", "nausea"],
    prevention: ["Treat UTIs promptly", "Stay hydrated", "Good hygiene", "Empty bladder after sex"]
  },
  "Kidney Stones": {
    symptoms: ["severe pain", "blood in urine", "nausea", "urinary urgency"],
    prevention: ["Stay hydrated", "Limit salt", "Moderate protein", "Dietary changes based on stone type"]
  },
  "Klinefelter Syndrome": {
    symptoms: ["tall stature", "small testes", "infertility", "learning difficulties"],
    prevention: ["Genetic counseling", "Testosterone therapy", "Educational support", "Regular health monitoring"]
  },
  "Lactose Intolerance": {
    symptoms: ["bloating", "diarrhea", "gas", "abdominal cramps"],
    prevention: ["Limit dairy", "Lactase supplements", "Choose lactose-free products", "Calcium from other sources"]
  },
  "Laryngeal Cancer": {
    symptoms: ["hoarseness", "throat pain", "cough", "difficulty swallowing"],
    prevention: ["Don't smoke", "Limit alcohol", "Voice rest", "Regular checkups if high risk"]
  },
  "Laryngitis": {
    symptoms: ["hoarseness", "weak voice", "throat pain", "dry cough"],
    prevention: ["Avoid strain", "Stay hydrated", "Avoid smoke", "Rest voice"]
  },
  "Lead Poisoning": {
    symptoms: ["abdominal pain", "headache", "memory loss", "tingling"],
    prevention: ["Remove lead sources", "Proper hygiene", "Home testing", "Regular screening"]
  },
  "Legionnaires' Disease": {
    symptoms: ["cough", "shortness of breath", "fever", "muscle aches"],
    prevention: ["Maintain water systems", "Avoid stagnant water", "Use proper disinfection", "Seek prompt treatment for symptoms"]
  },
  "Leukemia": {
    symptoms: ["fatigue", "fever", "frequent infections", "easy bruising"],
    prevention: ["Avoid exposure to chemicals", "Avoid smoking", "Limit radiation exposure", "Maintain healthy lifestyle"]
  },
  "Lice": {
    symptoms: ["itching", "visible insects", "nits on hair", "sores from scratching"],
    prevention: ["Avoid head-to-head contact", "Don't share personal items", "Regular checks", "Treatment if infected"]
  },
  "Lipoma": {
    symptoms: ["soft movable lump", "usually painless", "slow growth", "rubbery texture"],
    prevention: ["No known prevention", "Healthy lifestyle", "Regular monitoring", "Surgical removal if problematic"]
  },
  "Listeriosis": {
    symptoms: ["fever", "muscle aches", "nausea", "diarrhea"],
    prevention: ["Avoid unpasteurized dairy", "Cook meat thoroughly", "Wash produce", "Practice good hygiene"]
  },
  "Liver Cancer": {
    symptoms: ["weight loss", "loss of appetite", "upper abdominal pain", "jaundice"],
    prevention: ["Limit alcohol", "Vaccinate against hepatitis", "Maintain healthy weight", "Avoid aflatoxin exposure"]
  },
  "Lockjaw": {
    symptoms: ["jaw stiffness", "difficulty swallowing", "muscle spasms", "fever"],
    prevention: ["Tetanus vaccination", "Wound care", "Proper hygiene", "Seek medical attention for deep wounds"]
  },
  "Long COVID": {
    symptoms: ["fatigue", "shortness of breath", "brain fog", "chest pain"],
    prevention: ["COVID vaccination", "Early treatment", "Pace activities", "Rehabilitation"]
  },
  "Lou Gehrig's Disease": {
    symptoms: ["muscle weakness", "twitching", "stiffness", "slurred speech"],
    prevention: ["Avoid toxins", "Maintain healthy lifestyle", "Regular exercise", "Balanced diet"]
  },
  "Lung Cancer": {
    symptoms: ["persistent cough", "chest pain", "shortness of breath", "coughing up blood"],
    prevention: ["Don't smoke", "Avoid secondhand smoke", "Test for radon", "Protective equipment if exposed to carcinogens"]
  },
  "Lupus": {
    symptoms: ["butterfly rash", "joint pain", "fatigue", "fever"],
    prevention: ["Sun protection", "Stress management", "Regular checkups", "Medication adherence"]
  },
  "Lyme Disease": {
    symptoms: ["bullseye rash", "fever", "headache", "fatigue"],
    prevention: ["Tick prevention", "Protective clothing", "Check for ticks", "Remove ticks promptly"]
  },
  "Lymphangioleiomyomatosis": {
    symptoms: ["shortness of breath", "cough", "chest pain", "collapse"],
    prevention: ["No known prevention", "Regular monitoring", "Oxygen therapy", "Lung transplantation if severe"]
  },
  "Lymphedema": {
    symptoms: ["swelling", "heaviness", "tightness", "limited mobility"],
    prevention: ["Avoid injury to affected area", "Compression garments", "Elevate limb", "Exercise"]
  },
  "Lymphoma": {
    symptoms: ["swollen lymph nodes", "fever", "night sweats", "weight loss"],
    prevention: ["Avoid HIV infection", "Reduce pesticide exposure", "Maintain healthy immune system", "Avoid unnecessary radiation"]
  },
  "Macular Degeneration": {
    symptoms: ["blurred vision", "blind spots", "difficulty adapting", "reduced intensity"],
    prevention: ["Don't smoke", "Healthy diet", "Exercise", "Sun protection"]
  },
  "Malaria": {
    symptoms: ["fever", "chills", "headache", "nausea"],
    prevention: ["Mosquito nets", "Insect repellent", "Antimalarial drugs", "Eliminate standing water"]
  },
  "Marfan Syndrome": {
    symptoms: ["tall stature", "long limbs", "heart issues", "eye problems"],
    prevention: ["Genetic counseling", "Regular cardiac monitoring", "Avoid contact sports", "Early intervention"]
  },
  "Mastitis": {
    symptoms: ["breast pain", "swelling", "redness", "fever"],
    prevention: ["Proper breastfeeding technique", "Complete emptying of breasts", "Good hygiene", "Avoid tight bras"]
  },
  "Measles": {
    symptoms: ["fever", "cough", "runny nose", "rash"],
    prevention: ["Vaccination", "Avoid contact with infected individuals", "Practice good hygiene", "Isolate if infected"]
  },
  "Melanoma": {
    symptoms: ["changing mole", "asymmetry", "border irregularity", "color variation"],
    prevention: ["Sun protection", "Avoid tanning beds", "Regular skin checks", "Early treatment"]
  },
  "Ménière's Disease": {
    symptoms: ["vertigo", "hearing loss", "tinnitus", "ear fullness"],
    prevention: ["Low-salt diet", "Stress management", "Avoid caffeine", "Regular sleep"]
  },
  "Meningitis": {
    symptoms: ["fever", "headache", "stiff neck", "sensitivity to light"],
    prevention: ["Vaccination", "Good hygiene", "Avoid sharing utensils", "Boost immune system"]
  },
  "Menopause": {
    symptoms: ["hot flashes", "night sweats", "mood changes", "vaginal dryness"],
    prevention: ["Healthy lifestyle", "Regular exercise", "Balanced diet", "Hormone therapy if appropriate"]
  },
  "Mesothelioma": {
    symptoms: ["shortness of breath", "chest pain", "cough", "fatigue"],
    prevention: ["Avoid asbestos exposure", "Use protective equipment", "Follow safety protocols", "Regular medical monitoring"]
  },
  "Migraine": {
    symptoms: ["throbbing headache", "nausea", "sensitivity to light", "aura"],
    prevention: ["Identify triggers", "Regular sleep", "Stay hydrated", "Manage stress"]
  },
  "Miscarriage": {
    symptoms: ["vaginal bleeding", "abdominal pain", "tissue passing", "loss of pregnancy symptoms"],
    prevention: ["Healthy pregnancy", "Avoid alcohol/drugs", "Manage chronic conditions", "Early prenatal care"]
  },
  "Mitral Valve Prolapse": {
    symptoms: ["palpitations", "chest pain", "fatigue", "dizziness"],
    prevention: ["No known prevention", "Regular monitoring", "Antibiotic prophylaxis if needed", "Healthy lifestyle"]
  },
  "Molluscum Contagiosum": {
    symptoms: ["small bumps", "umbilicated center", "itching", "possible spread"],
    prevention: ["Good hygiene", "Avoid sharing personal items", "Don't scratch", "Cover lesions"]
  },
  "Mononucleosis": {
    symptoms: ["fatigue", "sore throat", "fever", "swollen lymph nodes"],
    prevention: ["Avoid sharing utensils", "Practice good hygiene", "Avoid kissing infected individuals", "Rest and hydrate"]
  },
  "Motion Sickness": {
    symptoms: ["nausea", "vomiting", "dizziness", "sweating"],
    prevention: ["Focus on horizon", "Fresh air", "Avoid reading", "Medication if needed"]
  },
  "Multiple Myeloma": {
    symptoms: ["bone pain", "fatigue", "frequent infections", "weight loss"],
    prevention: ["No known prevention", "Regular checkups", "Avoid radiation", "Healthy lifestyle"]
  },
  "Multiple Sclerosis": {
    symptoms: ["numbness", "weakness", "vision problems", "balance issues"],
    prevention: ["Vitamin D supplementation", "Don't smoke", "Healthy diet", "Stress management"]
  },
  "Mumps": {
    symptoms: ["swollen salivary glands", "fever", "headache", "muscle aches"],
    prevention: ["Vaccination", "Avoid sharing utensils", "Practice good hygiene", "Isolate if infected"]
  },
  "Muscular Dystrophy": {
    symptoms: ["muscle weakness", "progressive disability", "falls", "difficulty walking"],
    prevention: ["Genetic counseling", "Physical therapy", "Assistive devices", "Respiratory care"]
  },
  "Myasthenia Gravis": {
    symptoms: ["muscle weakness", "drooping eyelids", "double vision", "difficulty speaking"],
    prevention: ["Medication adherence", "Energy conservation", "Avoid triggers", "Treat infections promptly"]
  },
  "Mycoplasma Infection": {
    symptoms: ["cough", "fever", "sore throat", "headache"],
    prevention: ["Good hygiene", "Avoid close contact", "Cover coughs", "Treat promptly"]
  },
  "Myelodysplastic Syndrome": {
    symptoms: ["fatigue", "shortness of breath", "pale skin", "frequent infections"],
    prevention: ["Avoid benzene", "Limit radiation", "No smoking", "Healthy lifestyle"]
  },
  "Myocardial Infarction": {
    symptoms: ["chest pain", "shortness of breath", "nausea", "cold sweat"],
    prevention: ["Healthy lifestyle", "Control blood pressure", "Manage cholesterol", "Don't smoke"]
  },
  "Narcolepsy": {
    symptoms: ["excessive daytime sleepiness", "cataplexy", "sleep paralysis", "hallucinations"],
    prevention: ["Good sleep hygiene", "Scheduled naps", "Medication management", "Safety precautions"]
  },
  "Necrotizing Fasciitis": {
    symptoms: ["severe pain", "redness", "swelling", "fever"],
    prevention: ["Good hygiene", "Wound care", "Prompt treatment", "Avoid contaminated water"]
  },
  "Neuralgia": {
    symptoms: ["burning pain", "sharp pain", "tingling", "numbness"],
    prevention: ["Manage underlying conditions", "Good blood sugar control", "Healthy lifestyle", "Medication adherence"]
  },
  "Neurofibromatosis": {
    symptoms: ["cafe-au-lait spots", "neurofibromas", "learning problems", "bone abnormalities"],
    prevention: ["Genetic counseling", "Regular monitoring", "Early intervention", "Surgical removal of problematic tumors"]
  },
  "Nocardiosis": {
    symptoms: ["cough", "fever", "chest pain", "skin lesions"],
    prevention: ["Avoid soil exposure if immunocompromised", "Protective equipment", "Good hygiene", "Prompt treatment"]
  },
  "Non-Hodgkin Lymphoma": {
    symptoms: ["swollen lymph nodes", "fever", "night sweats", "weight loss"],
    prevention: ["Avoid HIV infection", "Reduce pesticide exposure", "Maintain healthy immune system", "Avoid unnecessary radiation"]
  },
  "Norovirus": {
    symptoms: ["diarrhea", "vomiting", "nausea", "stomach pain"],
    prevention: ["Good hygiene", "Disinfect surfaces", "Avoid preparing food for others when sick", "Wash fruits and vegetables"]
  },
  "Obesity": {
    symptoms: ["excess body fat", "breathlessness", "joint pain", "fatigue"],
    prevention: ["Healthy diet", "Regular exercise", "Portion control", "Behavior modification"]
  },
  "Obsessive-Compulsive Disorder": {
    symptoms: ["unwanted thoughts", "repetitive behaviors", "fear of contamination", "need for order"],
    prevention: ["Early intervention", "Stress management", "Therapy", "Medication if needed"]
  },
  "Obstructive Sleep Apnea": {
    symptoms: ["loud snoring", "gasping during sleep", "daytime sleepiness", "morning headache"],
    prevention: ["Maintain healthy weight", "Avoid alcohol", "Sleep on side", "Treat nasal congestion"]
  },
  "Osteoarthritis": {
    symptoms: ["joint pain", "stiffness", "tenderness", "loss of flexibility"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Protect joints", "Good posture"]
  },
  "Osteogenesis Imperfecta": {
    symptoms: ["frequent fractures", "bone deformities", "hearing loss", "short stature"],
    prevention: ["Genetic counseling", "Avoid high-impact activities", "Calcium supplementation", "Physical therapy"]
  },
  "Osteomyelitis": {
    symptoms: ["bone pain", "fever", "swelling", "redness"],
    prevention: ["Good hygiene", "Prompt treatment of infections", "Proper wound care", "Manage diabetes"]
  },
  "Osteopenia": {
    symptoms: ["usually none", "sometimes bone pain", "fractures"],
    prevention: ["Adequate calcium", "Vitamin D", "Weight-bearing exercise", "Healthy lifestyle"]
  },
  "Osteoporosis": {
    symptoms: ["back pain", "loss of height", "stooped posture", "bone fractures"],
    prevention: ["Adequate calcium", "Vitamin D", "Weight-bearing exercise", "Don't smoke"]
  },
  "Ovarian Cancer": {
    symptoms: ["abdominal bloating", "pelvic pain", "difficulty eating", "urinary symptoms"],
    prevention: ["Oral contraceptives", "Pregnancy and breastfeeding", "Healthy weight", "Genetic counseling if family history"]
  },
  "Paget's Disease of Bone": {
    symptoms: ["bone pain", "deformities", "hearing loss", "fractures"],
    prevention: ["No known prevention", "Early treatment", "Calcium supplementation", "Regular monitoring"]
  },
  "Pancreatic Cancer": {
    symptoms: ["abdominal pain", "jaundice", "weight loss", "loss of appetite"],
    prevention: ["Don't smoke", "Maintain healthy weight", "Limit alcohol", "Healthy diet"]
  },
  "Pancreatitis": {
    symptoms: ["abdominal pain", "nausea", "vomiting", "fever"],
    prevention: ["Limit alcohol", "Don't smoke", "Treat gallstones", "Healthy diet"]
  },
  "Panic Disorder": {
    symptoms: ["panic attacks", "heart palpitations", "sweating", "trembling"],
    prevention: ["Stress management", "Regular exercise", "Avoid stimulants", "Therapy"]
  },
  "Parkinson's Disease": {
    symptoms: ["tremors", "stiffness", "slow movement", "balance problems"],
    prevention: ["Exercise regularly", "Healthy diet", "Avoid toxins", "Regular checkups"]
  },
  "Paroxysmal Nocturnal Hemoglobinuria": {
    symptoms: ["dark urine", "anemia", "blood clots", "shortness of breath"],
    prevention: ["No known prevention", "Early detection", "Anticoagulation if needed", "Bone marrow transplantation"]
  },
  "PCOS": {
    symptoms: ["irregular periods", "excess hair", "acne", "weight gain"],
    prevention: ["Maintain healthy weight", "Balanced diet", "Regular exercise", "Stress management"]
  },
  "Pelvic Inflammatory Disease": {
    symptoms: ["pelvic pain", "fever", "unusual discharge", "pain during sex"],
    prevention: ["Safe sex", "Regular testing", "Treat infections promptly", "Limit partners"]
  },
  "Peptic Ulcer": {
    symptoms: ["abdominal pain", "bloating", "heartburn", "nausea"],
    prevention: ["Avoid NSAIDs", "Don't smoke", "Limit alcohol", "Manage stress"]
  },
  "Pericarditis": {
    symptoms: ["sharp chest pain", "fever", "weakness", "cough"],
    prevention: ["Treat infections promptly", "Manage autoimmune conditions", "Avoid radiation exposure"]
  },
  "Periodontal Disease": {
    symptoms: ["bleeding gums", "bad breath", "loose teeth", "gum recession"],
    prevention: ["Regular brushing", "Flossing", "Dental checkups", "Don't smoke"]
  },
  "Peripheral Artery Disease": {
    symptoms: ["leg pain", "numbness", "sores", "color changes"],
    prevention: ["Don't smoke", "Control blood sugar", "Manage cholesterol", "Exercise"]
  },
  "Peritonitis": {
    symptoms: ["abdominal pain", "bloating", "fever", "nausea"],
    prevention: ["Prompt treatment of conditions", "Proper technique for peritoneal dialysis", "Antibiotic prophylaxis"]
  },
  "Pertussis": {
    symptoms: ["severe coughing", "whooping sound", "vomiting", "exhaustion"],
    prevention: ["Vaccination", "Avoid contact with infected individuals", "Practice good hygiene", "Cover mouth when coughing"]
  },
  "Pharyngitis": {
    symptoms: ["sore throat", "difficulty swallowing", "redness", "swollen glands"],
    prevention: ["Good hygiene", "Avoid sick contacts", "Don't share", "Strengthen immunity"]
  },
  "Phenylketonuria": {
    symptoms: ["developmental delay", "seizures", "behavioral issues", "musty odor"],
    prevention: ["Newborn screening", "Strict diet", "Regular monitoring", "Genetic counseling"]
  },
  "Pheochromocytoma": {
    symptoms: ["high blood pressure", "headache", "sweating", "rapid heartbeat"],
    prevention: ["No known prevention", "Genetic counseling if family history", "Surgical removal", "Regular monitoring"]
  },
  "Piles": {
    symptoms: ["rectal bleeding", "itching", "pain", "swelling"],
    prevention: ["High-fiber diet", "Stay hydrated", "Exercise", "Avoid straining"]
  },
  "Pink Eye": {
    symptoms: ["redness", "itching", "discharge", "tearing"],
    prevention: ["Good hygiene", "Avoid rubbing", "Don't share", "Allergen avoidance"]
  },
  "Pinworm Infection": {
    symptoms: ["anal itching", "restless sleep", "vaginal itching", "irritability"],
    prevention: ["Good hygiene", "Wash hands frequently", "Keep fingernails short", "Wash bedding and clothing"]
  },
  "Pituitary Tumors": {
    symptoms: ["headaches", "vision problems", "hormonal changes", "fatigue"],
    prevention: ["No known prevention", "Regular checkups", "Early treatment", "Hormone replacement if needed"]
  },
  "Placenta Previa": {
    symptoms: ["painless bleeding", "contractions", "baby in breech position"],
    prevention: ["No known prevention", "Avoid uterine manipulation", "Cesarean delivery", "Close monitoring"]
  },
  "Plague": {
    symptoms: ["fever", "headache", "chills", "swollen lymph nodes"],
    prevention: ["Avoid rodent-infested areas", "Use insect repellent", "Control flea populations", "Seek prompt treatment"]
  },
  "Pleurisy": {
    symptoms: ["sharp chest pain", "shortness of breath", "cough", "fever"],
    prevention: ["Treat infections promptly", "Manage autoimmune conditions", "Avoid injuries", "Don't smoke"]
  },
  "Pneumonia": {
    symptoms: ["cough", "fever", "chest pain", "shortness of breath"],
    prevention: ["Vaccination", "Good hygiene", "Don't smoke", "Healthy lifestyle"]
  },
  "Pneumothorax": {
    symptoms: ["sudden chest pain", "shortness of breath", "rapid heartbeat", "cough"],
    prevention: ["Don't smoke", "Avoid high-pressure activities", "Treat lung diseases", "Be cautious with procedures"]
  },
  "Polio": {
    symptoms: ["fever", "sore throat", "fatigue", "paralysis"],
    prevention: ["Vaccination", "Good hygiene", "Safe water", "Proper sanitation"]
  },
  "Polyarteritis Nodosa": {
    symptoms: ["fever", "fatigue", "weight loss", "muscle aches"],
    prevention: ["Treat hepatitis", "Immunosuppressive therapy", "Regular monitoring", "Healthy lifestyle"]
  },
  "Polycystic Kidney Disease": {
    symptoms: ["high blood pressure", "back pain", "headaches", "blood in urine"],
    prevention: ["Genetic counseling", "Control blood pressure", "Healthy lifestyle", "Regular monitoring"]
  },
  "Polycystic Ovary Syndrome": {
    symptoms: ["irregular periods", "weight gain", "acne", "excess hair growth"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Regular checkups"]
  },
  "Polymyalgia Rheumatica": {
    symptoms: ["muscle pain", "stiffness", "fatigue", "limited movement"],
    prevention: ["No known prevention", "Early treatment", "Corticosteroids", "Regular exercise"]
  },
  "Polymyositis": {
    symptoms: ["muscle weakness", "pain", "fatigue", "difficulty swallowing"],
    prevention: ["No known prevention", "Early treatment", "Physical therapy", "Medication adherence"]
  },
  "Postpartum Depression": {
    symptoms: ["sadness", "anxiety", "fatigue", "difficulty bonding"],
    prevention: ["Social support", "Rest", "Realistic expectations", "Professional help if needed"]
  },
  "Post-traumatic Stress Disorder": {
    symptoms: ["flashbacks", "nightmares", "avoidance", "hypervigilance"],
    prevention: ["Early intervention", "Social support", "Therapy", "Stress management"]
  },
  "Pre-eclampsia": {
    symptoms: ["high blood pressure", "protein in urine", "swelling", "headaches"],
    prevention: ["Regular prenatal care", "Low-dose aspirin if high risk", "Healthy lifestyle", "Monitor blood pressure"]
  },
  "Premenstrual Syndrome": {
    symptoms: ["mood swings", "bloating", "headaches", "food cravings"],
    prevention: ["Regular exercise", "Balanced diet", "Stress management", "Adequate sleep"]
  },
  "Primary Biliary Cholangitis": {
    symptoms: ["fatigue", "itching", "jaundice", "abdominal pain"],
    prevention: ["No known prevention", "Ursodeoxycholic acid", "Symptom management", "Liver transplantation if advanced"]
  },
  "Progeria": {
    symptoms: ["growth failure", "aged appearance", "hair loss", "joint stiffness"],
    prevention: ["Genetic counseling", "Symptomatic treatment", "Supportive care", "Early intervention"]
  },
  "Prostate Cancer": {
    symptoms: ["difficulty urinating", "blood in urine", "bone pain", "erectile dysfunction"],
    prevention: ["Healthy diet", "Maintain healthy weight", "Exercise regularly", "Discuss screening with doctor"]
  },
  "Psoriasis": {
    symptoms: ["red patches", "silvery scales", "itching", "dry skin"],
    prevention: ["Moisturize", "Avoid triggers", "Stress management", "Medication adherence"]
  },
  "Psychosis": {
    symptoms: ["hallucinations", "delusions", "disorganized thinking", "lack of insight"],
    prevention: ["Stress management", "Avoid drugs", "Early intervention", "Medication adherence"]
  },
  "Pulmonary Edema": {
    symptoms: ["extreme shortness of breath", "anxiety", "cough", "sweating"],
    prevention: ["Manage heart conditions", "Avoid fluid overload", "Medication adherence", "Regular monitoring"]
  },
  "Pulmonary Embolism": {
    symptoms: ["shortness of breath", "chest pain", "cough", "rapid heartbeat"],
    prevention: ["Prevent blood clots", "Move after surgery", "Stay hydrated", "Compression stockings"]
  },
  "Pulmonary Fibrosis": {
    symptoms: ["shortness of breath", "dry cough", "fatigue", "weight loss"],
    prevention: ["Avoid pollutants", "Don't smoke", "Use protective equipment", "Treat GERD"]
  },
  "Pulmonary Hypertension": {
    symptoms: ["shortness of breath", "fatigue", "chest pain", "racing heartbeat"],
    prevention: ["Treat underlying conditions", "Avoid appetite suppressants", "Healthy lifestyle", "Regular monitoring"]
  },
  "Rabies": {
    symptoms: ["fever", "headache", "anxiety", "confusion"],
    prevention: ["Vaccinate pets", "Avoid contact with wild animals", "Seek medical care after animal bites", "Post-exposure prophylaxis"]
  },
  "Raynaud's Phenomenon": {
    symptoms: ["cold fingers/toes", "color changes", "numbness", "tingling"],
    prevention: ["Keep warm", "Manage stress", "Avoid caffeine", "Don't smoke"]
  },
  "Rectal Prolapse": {
    symptoms: ["protrusion from anus", "leakage", "bleeding", "discomfort"],
    prevention: ["Avoid straining", "Treat constipation", "Pelvic floor exercises", "Maintain healthy weight"]
  },
  "Restless Legs Syndrome": {
    symptoms: ["urge to move legs", "uncomfortable sensations", "worsening at night", "sleep disruption"],
    prevention: ["Regular exercise", "Limit caffeine", "Good sleep hygiene", "Iron supplementation if deficient"]
  },
  "Rheumatic Fever": {
    symptoms: ["fever", "joint pain", "chest pain", "heart palpitations"],
    prevention: ["Treat strep throat promptly", "Vaccination", "Practice good hygiene", "Regular checkups"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "swelling", "stiffness", "fatigue"],
    prevention: ["Don't smoke", "Maintain healthy weight", "Regular exercise", "Early treatment"]
  },
  "Ricketts": {
    symptoms: ["fever", "headache", "rash", "muscle pain"],
    prevention: ["Tick prevention", "Protective clothing", "Check for ticks", "Remove ticks promptly"]
  },
  "Ringworm": {
    symptoms: ["itchy, red, scaly patches", "hair loss", "blisters", "discolored nails"],
    prevention: ["Keep skin clean and dry", "Avoid sharing personal items", "Wear breathable clothing", "Treat pets if infected"]
  },
  "Rosacea": {
    symptoms: ["facial redness", "visible blood vessels", "bumps", "eye irritation"],
    prevention: ["Sun protection", "Avoid triggers", "Gentle skincare", "Stress management"]
  },
  "Rotator Cuff Injury": {
    symptoms: ["shoulder pain", "weakness", "difficulty lifting", "night pain"],
    prevention: ["Proper technique", "Strength training", "Avoid overuse", "Gradual progression"]
  },
  "Rubella": {
    symptoms: ["mild fever", "rash", "swollen lymph nodes", "red eyes"],
    prevention: ["Vaccination", "Avoid contact with infected individuals", "Practice good hygiene", "Isolate if infected"]
  },
  "Salmonella": {
    symptoms: ["diarrhea", "fever", "abdominal cramps", "vomiting"],
    prevention: ["Cook food thoroughly", "Practice good hygiene", "Avoid raw eggs", "Wash hands after handling pets"]
  },
  "Sarcoidosis": {
    symptoms: ["fatigue", "swollen lymph nodes", "weight loss", "joint pain"],
    prevention: ["Regular checkups", "Healthy lifestyle", "Avoid infections", "Manage stress"]
  },
  "Scabies": {
    symptoms: ["intense itching", "rash", "sores", "thick crusts"],
    prevention: ["Avoid skin-to-skin contact with infected individuals", "Wash clothing and bedding", "Treat all household members", "Avoid sharing personal items"]
  },
  "Scarlet Fever": {
    symptoms: ["red rash", "sore throat", "fever", "red tongue"],
    prevention: ["Practice good hygiene", "Avoid contact with infected individuals", "Complete antibiotic course", "Disinfect surfaces"]
  },
  "Schizophrenia": {
    symptoms: ["hallucinations", "delusions", "disorganized thinking", "lack of motivation"],
    prevention: ["Genetic counseling", "Avoid drugs", "Stress management", "Early intervention"]
  },
  "Sciatica": {
    symptoms: ["pain radiating down leg", "numbness", "tingling", "weakness"],
    prevention: ["Good posture", "Regular exercise", "Proper lifting techniques", "Maintain healthy weight"]
  },
  "Scleroderma": {
    symptoms: ["skin thickening", "Raynaud's", "joint pain", "digestive issues"],
    prevention: ["Avoid smoking", "Protect from cold", "Manage reflux", "Skin care"]
  },
  "Scoliosis": {
    symptoms: ["uneven shoulders", "uneven waist", "one hip higher", "back pain"],
    prevention: ["Early detection", "Physical therapy", "Bracing if needed", "Exercise"]
  },
  "Seasonal Affective Disorder": {
    symptoms: ["depression", "fatigue", "weight gain", "social withdrawal"],
    prevention: ["Light therapy", "Regular exercise", "Vitamin D", "Stress management"]
  },
  "Seborrheic Dermatitis": {
    symptoms: ["scaly patches", "red skin", "dandruff", "itching"],
    prevention: ["Regular washing", "Medicated shampoos", "Stress management", "Avoid triggers"]
  },
  "Seizures": {
    symptoms: ["uncontrollable movements", "loss of consciousness", "staring spells", "confusion"],
    prevention: ["Take prescribed medications", "Get adequate sleep", "Avoid triggers", "Manage stress"]
  },
  "Sepsis": {
    symptoms: ["fever", "rapid heartbeat", "rapid breathing", "confusion"],
    prevention: ["Vaccinations", "Good hygiene", "Proper wound care", "Prompt treatment of infections"]
  },
  "Shingles": {
    symptoms: ["painful rash", "burning sensation", "sensitivity to touch", "fluid-filled blisters"],
    prevention: ["Vaccination", "Healthy immune system", "Avoid contact with susceptible individuals", "Manage stress"]
  },
  "Shock": {
    symptoms: ["cold clammy skin", "rapid pulse", "rapid breathing", "weakness"],
    prevention: ["Treat underlying causes", "Prompt medical care", "Allergy management", "Heart health"]
  },
  "Sickle Cell Anemia": {
    symptoms: ["pain episodes", "fatigue", "swelling in hands and feet", "frequent infections"],
    prevention: ["Genetic counseling", "Stay hydrated", "Avoid extreme temperatures", "Vaccinations"]
  },
  "Silicosis": {
    symptoms: ["cough", "shortness of breath", "fatigue", "weight loss"],
    prevention: ["Use protective equipment", "Dust control", "Regular health screenings", "Avoid smoking"]
  },
  "Sinusitis": {
    symptoms: ["facial pain", "nasal congestion", "thick discharge", "reduced smell"],
    prevention: ["Treat allergies", "Avoid irritants", "Humidify", "Good hygiene"]
  },
  "Sjögren's Syndrome": {
    symptoms: ["dry eyes", "dry mouth", "fatigue", "joint pain"],
    prevention: ["Regular eye care", "Oral hygiene", "Stay hydrated", "Manage symptoms"]
  },
  "Skin Cancer": {
    symptoms: ["changing mole", "new growth", "sore that doesn't heal", "bleeding"],
    prevention: ["Sun protection", "Avoid tanning beds", "Regular skin checks", "Early treatment"]
  },
  "Sleep Apnea": {
    symptoms: ["loud snoring", "gasping during sleep", "daytime sleepiness", "morning headache"],
    prevention: ["Maintain healthy weight", "Avoid alcohol", "Sleep on side", "Treat nasal congestion"]
  },
  "Smallpox": {
    symptoms: ["fever", "body aches", "rash", "blisters"],
    prevention: ["Vaccination", "Isolation of cases", "Contact tracing", "Public health measures"]
  },
  "Social Anxiety Disorder": {
    symptoms: ["fear of social situations", "blushing", "trembling", "avoidance"],
    prevention: ["Early intervention", "Cognitive behavioral therapy", "Gradual exposure", "Stress management"]
  },
  "Somatic Symptom Disorder": {
    symptoms: ["excessive worry about symptoms", "frequent doctor visits", "high anxiety", "disruption of daily life"],
    prevention: ["Early intervention", "Cognitive behavioral therapy", "Stress management", "Regular checkups with one doctor"]
  },
  "Spina Bifida": {
    symptoms: ["physical disabilities", "bladder problems", "bowel problems", "learning difficulties"],
    prevention: ["Folic acid supplementation", "Healthy pregnancy", "Avoid certain medications", "Proper prenatal care"]
  },
  "Spinal Stenosis": {
    symptoms: ["back pain", "numbness", "weakness", "difficulty walking"],
    prevention: ["Maintain healthy weight", "Good posture", "Regular exercise", "Proper body mechanics"]
  },
  "Squamous Cell Carcinoma": {
    symptoms: ["firm red nodule", "flat sore with scaly crust", "new sore on old scar", "wart-like growth"],
    prevention: ["Sun protection", "Avoid peak sun hours", "Wear protective clothing", "Check skin regularly"]
  },
  "Staph Infection": {
    symptoms: ["redness", "swelling", "pain", "pus"],
    prevention: ["Good hygiene", "Keep wounds covered", "Avoid sharing personal items", "Use antibiotics appropriately"]
  },
  "Stomach Cancer": {
    symptoms: ["poor appetite", "weight loss", "abdominal pain", "vague discomfort"],
    prevention: ["Treat H. pylori", "Healthy diet", "Limit smoked foods", "Don't smoke"]
  },
  "Strep Throat": {
    symptoms: ["sore throat", "painful swallowing", "fever", "swollen tonsils"],
    prevention: ["Good hygiene", "Avoid sharing utensils", "Cover mouth when coughing", "Complete antibiotic course"]
  },
  "Stroke": {
    symptoms: ["face drooping", "arm weakness", "speech difficulty", "vision problems"],
    prevention: ["Control blood pressure", "Don't smoke", "Healthy diet", "Exercise"]
  },
  "Stye": {
    symptoms: ["red bump", "pain", "swelling", "crusting"],
    prevention: ["Good hygiene", "Avoid eye rubbing", "Remove makeup", "Clean contacts"]
  },
  "Subarachnoid Hemorrhage": {
    symptoms: ["sudden severe headache", "nausea", "vision changes", "loss of consciousness"],
    prevention: ["Control blood pressure", "Don't smoke", "Manage aneurysms", "Avoid stimulants"]
  },
  "Syphilis": {
    symptoms: ["chancre", "rash", "fever", "swollen lymph nodes"],
    prevention: ["Safe sex", "Limit partners", "Regular testing", "Partner notification"]
  },
  "Systemic Lupus Erythematosus": {
    symptoms: ["butterfly rash", "joint pain", "fatigue", "fever"],
    prevention: ["Sun protection", "Stress management", "Regular checkups", "Medication adherence"]
  },
  "Taeniasis": {
    symptoms: ["abdominal discomfort", "weight loss", "digestive issues", "visible segments in stool"],
    prevention: ["Cook meat thoroughly", "Good hygiene", "Proper sanitation", "Treat infected individuals"]
  },
  "Tay-Sachs Disease": {
    symptoms: ["loss of skills", "seizures", "vision loss", "hearing loss"],
    prevention: ["Genetic counseling", "Carrier screening", "Prenatal testing", "Supportive care"]
  },
  "Temporomandibular Joint Disorder": {
    symptoms: ["jaw pain", "clicking", "headaches", "difficulty chewing"],
    prevention: ["Avoid chewing gum", "Stress management", "Good posture", "Mouth guard if needed"]
  },
  "Pharyngitis": {
    symptoms: ["sore throat", "difficulty swallowing", "redness", "swollen glands"],
    prevention: ["Good hygiene", "Avoid sick contacts", "Don't share", "Strengthen immunity"]
  },
  "Sleep Apnea": {
    symptoms: ["loud snoring", "gasping", "daytime sleepiness", "morning headache"],
    prevention: ["Maintain healthy weight", "Avoid alcohol", "Sleep on side", "Treat nasal congestion"]
  },
  "Deviated Septum": {
    symptoms: ["nasal congestion", "difficulty breathing", "nosebleeds", "facial pain"],
    prevention: ["Protect nose", "Avoid trauma", "Prompt treatment", "Surgery if needed"]
  },
  "Progeria": {
    symptoms: ["growth failure", "aged appearance", "hair loss", "joint stiffness"],
    prevention: ["Genetic counseling", "Symptomatic treatment", "Supportive care", "Early intervention"]
  },
  "Creutzfeldt-Jakob Disease": {
    symptoms: ["dementia", "muscle stiffness", "twitching", "difficulty walking"],
    prevention: ["Safe medical practices", "Avoid contaminated tissue", "Proper sterilization", "No donor screening"]
  },
  "Fatal Familial Insomnia": {
    symptoms: ["insomnia", "weight loss", "hallucinations", "dementia"],
    prevention: ["Genetic counseling", "Symptomatic treatment", "Supportive care", "Palliative care"]
  },
  "Kuru": {
    symptoms: ["tremors", "loss of coordination", "difficulty walking", "emotional instability"],
    prevention: ["Avoid cannibalism", "Safe practices", "Education", "Cultural changes"]
  },
  "Proteus Syndrome": {
    symptoms: ["overgrowth", "skin lesions", "tumors", "skeletal abnormalities"],
    prevention: ["Genetic counseling", "Symptomatic treatment", "Regular monitoring", "Surgical management"]
  },
  "Harlequin Ichthyosis": {
    symptoms: ["thick plates", "red skin", "ectropion", "eclabium"],
    prevention: ["Genetic counseling", "Prenatal testing", "Specialized care", "Moisturization"]
  },
  "Xeroderma Pigmentosum": {
    symptoms: ["severe sunburn", "freckling", "skin cancers", "eye problems"],
    prevention: ["Absolute sun protection", "UV avoidance", "Regular screening", "Early treatment"]
  },
  "Rett Syndrome": {
    symptoms: ["loss of skills", "hand wringing", "slowed growth", "breathing problems"],
    prevention: ["Genetic counseling", "Supportive care", "Therapy", "Symptomatic treatment"]
  },
  "Prader-Willi Syndrome": {
    symptoms: ["poor feeding", "slow growth", "overeating", "obesity"],
    prevention: ["Genetic counseling", "Supportive care", "Therapy", "Symptomatic treatment"]
  },
  "Fibromyalgia": {
    symptoms: ["widespread pain", "fatigue", "sleep problems", "memory issues"],
    prevention: ["Manage stress", "Exercise regularly", "Get adequate sleep", "Maintain healthy diet"]
  },
  "Huntington'S Disease": {
    symptoms: ["movement disorders", "cognitive decline", "mood changes", "difficulty swallowing"],
    prevention: ["Genetic counseling", "Regular medical care", "Maintain healthy lifestyle", "Monitor symptoms"]
  },
  "Cystic Fibrosis": {
    symptoms: ["persistent cough", "lung infections", "difficulty breathing", "poor growth"],
    prevention: ["Follow medical treatment", "Avoid infections", "Maintain nutrition", "Regular checkups"]
  },
  "Glaucoma": {
    symptoms: ["vision loss", "eye pain", "blurred vision", "halos around lights"],
    prevention: ["Regular eye exams", "Use prescribed eye drops", "Avoid smoking", "Maintain healthy diet"]
  },"Malaria": {
    symptoms: ["fever", "chills", "headache", "nausea", "muscle pain"],
    prevention: ["Use mosquito nets", "Apply insect repellent", "Take antimalarial drugs", "Eliminate standing water"]
  },
  "Hepatitis B": {
    symptoms: ["jaundice", "fatigue", "abdominal pain", "nausea", "dark urine"],
    prevention: ["Get vaccinated", "Avoid sharing needles", "Practice safe sex", "Screen blood donations"]
  },
  "Psoriasis": {
    symptoms: ["red patches of skin", "silvery scales", "itching", "dry skin", "nail pits"],
    prevention: ["Moisturize regularly", "Avoid triggers like stress", "Use prescribed topical treatments", "Avoid alcohol"]
  },
  "Vitiligo": {
    symptoms: ["white patches on skin", "premature graying", "loss of skin color", "itching"],
    prevention: ["Use sunscreen", "Avoid skin trauma", "Manage stress", "Consult dermatologist"]
  },
  "Coronary Artery Disease": {
    symptoms: ["chest pain", "shortness of breath", "fatigue", "heart palpitations"],
    prevention: ["Eat heart-healthy diet", "Exercise regularly", "Avoid smoking", "Control cholesterol"]
  },
  "Chronic Obstructive Pulmonary Disease": {
    symptoms: ["chronic cough", "shortness of breath", "wheezing", "chest tightness"],
    prevention: ["Avoid smoking", "Reduce exposure to pollutants", "Use respiratory protection", "Get vaccinated"]
  },
  "Gastroesophageal Reflux Disease": {
    symptoms: ["heartburn", "regurgitation", "chest pain", "difficulty swallowing"],
    prevention: ["Avoid trigger foods", "Maintain healthy weight", "Eat smaller meals", "Avoid lying down after eating"]
  },
  "Migraine": {
    symptoms: ["severe headache", "nausea", "sensitivity to light", "visual disturbances"],
    prevention: ["Identify and avoid triggers", "Maintain regular sleep", "Stay hydrated", "Manage stress"]
  },
  "Celiac Disease": {
    symptoms: ["abdominal pain", "diarrhea", "bloating", "fatigue", "weight loss"],
    prevention: ["Follow gluten-free diet", "Read food labels carefully", "Consult dietitian", "Avoid cross-contamination"]
  },
  "Lyme Disease": {
    symptoms: ["fever", "fatigue", "bullseye rash", "joint pain", "headache"],
    prevention: ["Use insect repellent", "Wear protective clothing", "Check for ticks after outdoor activities", "Remove ticks promptly"]
  },
  "Multiple Sclerosis": {
    symptoms: ["numbness", "fatigue", "vision problems", "muscle weakness", "balance issues"],
    prevention: ["Maintain healthy lifestyle", "Avoid smoking", "Get adequate vitamin D", "Manage stress"]
  },
  "Pneumonia": {
    symptoms: ["cough", "fever", "chest pain", "shortness of breath", "fatigue"],
    prevention: ["Get vaccinated", "Wash hands frequently", "Avoid smoking", "Maintain strong immune system"]
  },
  "Osteoporosis": {
    symptoms: ["back pain", "fractures", "loss of height", "stooped posture"],
    prevention: ["Consume calcium-rich foods", "Exercise regularly", "Avoid smoking", "Limit alcohol"]
  },
  "Marfan Syndrome": {
    symptoms: ["long limbs", "heart murmurs", "vision problems", "joint hypermobility"],
    prevention: ["Regular medical checkups", "Avoid high-impact sports", "Monitor heart health", "Genetic counseling"]
  },
  "Dengue": {
    symptoms: ["high fever", "severe headache", "pain behind eyes", "joint pain", "rash"],
    prevention: ["Use mosquito repellent", "Wear long sleeves", "Eliminate standing water", "Use mosquito nets"]
  },
  "Parkinson’s Disease": {
    symptoms: ["tremors", "stiffness", "slow movement", "balance problems"],
    prevention: ["Exercise regularly", "Maintain healthy diet", "Avoid toxins", "Regular checkups"]
  },
  "Alzheimer’s Disease": {
    symptoms: ["memory loss", "confusion", "difficulty speaking", "mood changes"],
    prevention: ["Engage in mental exercises", "Maintain healthy diet", "Exercise regularly", "Social engagement"]
  },
  "Sickle Cell Anemia": {
    symptoms: ["pain episodes", "fatigue", "swelling in hands and feet", "frequent infections"],
    prevention: ["Stay hydrated", "Avoid extreme temperatures", "Get vaccinated", "Regular medical care"]
  },
  "Lupus": {
    symptoms: ["joint pain", "rash", "fatigue", "fever", "hair loss"],
    prevention: ["Avoid sun exposure", "Manage stress", "Get adequate rest", "Follow medical advice"]
  },
  "Chronic Kidney Disease": {
    symptoms: ["fatigue", "swelling in legs", "high blood pressure", "poor appetite"],
    prevention: ["Control blood sugar", "Manage blood pressure", "Eat kidney-friendly diet", "Stay hydrated"]
  },
  "Hepatitis C": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "loss of appetite", "joint pain"],
    prevention: ["Avoid sharing needles", "Screen blood products", "Practice safe sex", "Regular testing"]
  },
  "Cholera": {
    symptoms: ["severe diarrhea", "vomiting", "dehydration", "muscle cramps"],
    prevention: ["Drink clean water", "Practice good sanitation", "Get vaccinated", "Wash hands frequently"]
  },
  "Eczema": {
    symptoms: ["itchy skin", "red patches", "dry skin", "rashes"],
    prevention: ["Moisturize regularly", "Avoid irritants", "Use mild soaps", "Manage stress"]
  },
  "Thyroid Cancer": {
    symptoms: ["neck lump", "difficulty swallowing", "hoarseness", "neck pain"],
    prevention: ["Regular checkups", "Avoid radiation exposure", "Maintain healthy diet", "Monitor thyroid health"]
  },
  "Leukemia": {
    symptoms: ["fatigue", "frequent infections", "easy bruising", "weight loss"],
    prevention: ["Avoid exposure to chemicals", "Maintain healthy lifestyle", "Regular screenings", "Avoid smoking"]
  },
  "Crohn’s Disease": {
    symptoms: ["abdominal pain", "diarrhea", "weight loss", "fatigue"],
    prevention: ["Eat balanced diet", "Avoid trigger foods", "Manage stress", "Regular medical care"]
  },
  "Ulcerative Colitis": {
    symptoms: ["bloody diarrhea", "abdominal pain", "weight loss", "fatigue"],
    prevention: ["Maintain healthy diet", "Manage stress", "Avoid trigger foods", "Regular checkups"]
  },
  "HIV/AIDS": {
    symptoms: ["fever", "fatigue", "weight loss", "night sweats", "swollen lymph nodes"],
    prevention: ["Practice safe sex", "Avoid sharing needles", "Get tested regularly", "Use PrEP if at risk"]
  },
  "Meningitis": {
    symptoms: ["fever", "stiff neck", "headache", "sensitivity to light", "confusion"],
    prevention: ["Get vaccinated", "Avoid close contact with infected people", "Practice good hygiene", "Boost immune system"]
  },
  "Epilepsy": {
    symptoms: ["seizures", "confusion", "loss of consciousness", "muscle spasms"],
    prevention: ["Take prescribed medications", "Avoid triggers like flashing lights", "Get adequate sleep", "Manage stress"]
  },
  "Gout": {
    symptoms: ["severe joint pain", "swelling", "redness", "limited movement"],
    prevention: ["Limit purine-rich foods", "Stay hydrated", "Maintain healthy weight", "Avoid alcohol"]
  },
  "Anemia": {
    symptoms: ["fatigue", "pale skin", "shortness of breath", "dizziness"],
    prevention: ["Eat iron-rich foods", "Take vitamin supplements", "Manage underlying conditions", "Regular checkups"]
  },
  "Endometriosis": {
    symptoms: ["pelvic pain", "painful periods", "infertility", "fatigue"],
    prevention: ["Maintain healthy diet", "Exercise regularly", "Manage stress", "Regular gynecological exams"]
  },
  "Pancreatitis": {
    symptoms: ["abdominal pain", "nausea", "vomiting", "fever"],
    prevention: ["Limit alcohol", "Eat low-fat diet", "Maintain healthy weight", "Avoid smoking"]
  },
  "Hepatitis A": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "nausea", "fever"],
    prevention: ["Get vaccinated", "Practice good hygiene", "Drink clean water", "Avoid contaminated food"]
  },
  "Polycystic Ovary Syndrome": {
    symptoms: ["irregular periods", "weight gain", "acne", "excess hair growth"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Regular checkups"]
  },
    "Coronary Artery Disease": {
    symptoms: ["chest pain", "shortness of breath", "fatigue", "heart palpitations"],
    prevention: ["Eat heart-healthy diet", "Exercise regularly", "Avoid smoking", "Control cholesterol"]
  },
  "Heart Failure": {
    symptoms: ["shortness of breath", "fatigue", "swelling in legs", "rapid heartbeat"],
    prevention: ["Control blood pressure", "Manage diabetes", "Healthy diet", "Regular exercise"]
  },
  "Myocardial Infarction": {
    symptoms: ["chest pain", "shortness of breath", "nausea", "cold sweat"],
    prevention: ["Don't smoke", "Control blood pressure", "Manage cholesterol", "Regular exercise"]
  },
  "Arrhythmia": {
    symptoms: ["palpitations", "dizziness", "shortness of breath", "chest pain"],
    prevention: ["Limit caffeine", "Avoid excessive alcohol", "Manage stress", "Treat underlying conditions"]
  },
  "Atherosclerosis": {
    symptoms: ["chest pain", "leg pain", "shortness of breath", "fatigue"],
    prevention: ["Healthy diet", "Regular exercise", "Don't smoke", "Control blood pressure"]
  },
  "Cardiomyopathy": {
    symptoms: ["breathlessness", "swelling", "fatigue", "irregular heartbeat"],
    prevention: ["Limit alcohol", "Don't use drugs", "Manage conditions", "Genetic counseling"]
  },
  "Endocarditis": {
    symptoms: ["fever", "chills", "fatigue", "muscle aches"],
    prevention: ["Good oral hygiene", "Prompt treatment of infections", "Prophylactic antibiotics if high risk"]
  },
  "Myocarditis": {
    symptoms: ["chest pain", "fatigue", "shortness of breath", "heart palpitations"],
    prevention: ["Avoid infections", "Practice good hygiene", "Avoid toxins", "Seek prompt treatment"]
  },
  "Pericarditis": {
    symptoms: ["sharp chest pain", "fever", "weakness", "cough"],
    prevention: ["Treat infections promptly", "Manage autoimmune conditions", "Avoid radiation exposure"]
  },
  "Aortic Aneurysm": {
    symptoms: ["pain", "shortness of breath", "hoarseness", "difficulty swallowing"],
    prevention: ["Don't smoke", "Control blood pressure", "Healthy diet", "Regular checkups"]
  },
  "Deep Vein Thrombosis": {
    symptoms: ["leg swelling", "pain", "redness", "warmth"],
    prevention: ["Move regularly", "Stay hydrated", "Compression stockings", "Avoid prolonged sitting"]
  },
  "Pulmonary Embolism": {
    symptoms: ["shortness of breath", "chest pain", "cough", "rapid heartbeat"],
    prevention: ["Prevent blood clots", "Move after surgery", "Stay hydrated", "Compression stockings"]
  },
  "Varicose Veins": {
    symptoms: ["bulging veins", "aching", "itching", "skin discoloration"],
    prevention: ["Exercise", "Elevate legs", "Avoid long standing", "Maintain healthy weight"]
  },
  "Raynaud's Disease": {
    symptoms: ["cold fingers/toes", "color changes", "numbness", "tingling"],
    prevention: ["Keep warm", "Manage stress", "Avoid caffeine", "Don't smoke"]
  },
  "Peripheral Artery Disease": {
    symptoms: ["leg pain", "numbness", "sores", "color changes"],
    prevention: ["Don't smoke", "Control blood sugar", "Manage cholesterol", "Exercise"]
  },
  "Hypercholesterolemia": {
    symptoms: ["xanthomas", "arcus corneae", "chest pain", "shortness of breath"],
    prevention: ["Healthy diet", "Regular exercise", "Maintain healthy weight", "Medication if needed"]
  },
  "Hemophilia": {
    symptoms: ["excessive bleeding", "bruising", "joint pain", "blood in urine"],
    prevention: ["Genetic counseling", "Avoid injury", "Regular treatment", "Avoid certain medications"]
  },
  "Von Willebrand Disease": {
    symptoms: ["easy bruising", "nosebleeds", "heavy periods", "prolonged bleeding"],
    prevention: ["Avoid NSAIDs", "Inform dentists/doctors", "Consider birth control for heavy periods"]
  },
  "Sickle Cell Anemia": {
    symptoms: ["anemia", "pain crises", "swelling", "frequent infections"],
    prevention: ["Genetic counseling", "Stay hydrated", "Avoid extreme temperatures", "Vaccinations"]
  },
  "Thalassemia": {
    symptoms: ["fatigue", "weakness", "pale skin", "facial bone deformities"],
    prevention: ["Genetic counseling", "Prenatal testing", "Regular transfusions if needed", "Chelation therapy"]
  },
  "Aplastic Anemia": {
    symptoms: ["fatigue", "shortness of breath", "rapid heartbeat", "frequent infections"],
    prevention: ["Avoid toxins", "Limit radiation exposure", "Caution with medications", "Treat infections promptly"]
  },
  "Iron Deficiency Anemia": {
    symptoms: ["fatigue", "pale skin", "shortness of breath", "headaches"],
    prevention: ["Iron-rich diet", "Treat underlying causes", "Vitamin C to enhance absorption", "Supplement if needed"]
  },
  "Hemochromatosis": {
    symptoms: ["joint pain", "fatigue", "abdominal pain", "loss of libido"],
    prevention: ["Genetic testing", "Regular blood donation", "Avoid iron supplements", "Limit vitamin C"]
  },
  "Asthma": {
    symptoms: ["wheezing", "shortness of breath", "chest tightness", "coughing"],
    prevention: ["Identify triggers", "Use medications as prescribed", "Avoid allergens", "Get flu vaccine"]
  },
  "Chronic Obstructive Pulmonary Disease": {
    symptoms: ["shortness of breath", "wheezing", "chest tightness", "chronic cough"],
    prevention: ["Don't smoke", "Avoid pollutants", "Use protective equipment", "Get vaccinated"]
  },
  "Emphysema": {
    symptoms: ["shortness of breath", "chronic cough", "fatigue", "weight loss"],
    prevention: ["Don't smoke", "Avoid air pollutants", "Use inhalers as prescribed", "Pulmonary rehabilitation"]
  },
  "Chronic Bronchitis": {
    symptoms: ["persistent cough", "mucus production", "shortness of breath", "chest discomfort"],
    prevention: ["Don't smoke", "Avoid irritants", "Wash hands frequently", "Get vaccinated"]
  },
  "Cystic Fibrosis": {
    symptoms: ["salty skin", "persistent cough", "wheezing", "poor growth"],
    prevention: ["Genetic counseling", "Newborn screening", "Airway clearance techniques", "Prompt treatment"]
  },
  "Pulmonary Fibrosis": {
    symptoms: ["shortness of breath", "dry cough", "fatigue", "weight loss"],
    prevention: ["Avoid pollutants", "Don't smoke", "Use protective equipment", "Treat GERD"]
  },
  "Pulmonary Hypertension": {
    symptoms: ["shortness of breath", "fatigue", "chest pain", "racing heartbeat"],
    prevention: ["Treat underlying conditions", "Avoid appetite suppressants", "Healthy lifestyle", "Regular monitoring"]
  },
  "Sleep Apnea": {
    symptoms: ["loud snoring", "gasping during sleep", "daytime sleepiness", "morning headache"],
    prevention: ["Maintain healthy weight", "Avoid alcohol", "Sleep on side", "Treat nasal congestion"]
  },
  "Silicosis": {
    symptoms: ["cough", "shortness of breath", "fatigue", "weight loss"],
    prevention: ["Use protective equipment", "Dust control", "Regular health screenings", "Avoid smoking"]
  },
  "Asbestosis": {
    symptoms: ["shortness of breath", "persistent cough", "chest tightness", "loss of appetite"],
    prevention: ["Use protective equipment", "Follow safety protocols", "Avoid asbestos exposure", "Don't smoke"]
  },
  "Sarcoidosis": {
    symptoms: ["fatigue", "swollen lymph nodes", "weight loss", "joint pain"],
    prevention: ["Regular checkups", "Healthy lifestyle", "Avoid infections", "Manage stress"]
  },
  "Pleurisy": {
    symptoms: ["sharp chest pain", "shortness of breath", "cough", "fever"],
    prevention: ["Treat infections promptly", "Manage autoimmune conditions", "Avoid injuries", "Don't smoke"]
  },
  "Pneumothorax": {
    symptoms: ["sudden chest pain", "shortness of breath", "rapid heartbeat", "cough"],
    prevention: ["Don't smoke", "Avoid high-pressure activities", "Treat lung diseases", "Be cautious with procedures"]
  },
  "Acute Respiratory Distress Syndrome": {
    symptoms: ["severe shortness of breath", "rapid breathing", "low blood pressure", "confusion"],
    prevention: ["Seek prompt treatment for injuries/infections", "Avoid aspiration", "Protective lung ventilation"]
  },
  "Gastroesophageal Reflux Disease": {
    symptoms: ["heartburn", "regurgitation", "chest pain", "difficulty swallowing"],
    prevention: ["Maintain healthy weight", "Avoid trigger foods", "Eat smaller meals", "Don't lie down after eating"]
  },
  "Peptic Ulcer Disease": {
    symptoms: ["abdominal pain", "bloating", "heartburn", "nausea"],
    prevention: ["Avoid NSAIDs", "Don't smoke", "Limit alcohol", "Manage stress"]
  },
  "Irritable Bowel Syndrome": {
    symptoms: ["abdominal pain", "bloating", "diarrhea", "constipation"],
    prevention: ["Identify trigger foods", "Manage stress", "Regular exercise", "Adequate fiber"]
  },
  "Inflammatory Bowel Disease": {
    symptoms: ["diarrhea", "abdominal pain", "fatigue", "weight loss"],
    prevention: ["Healthy diet", "Manage stress", "Don't smoke", "Regular medication"]
  },
  "Crohn's Disease": {
    symptoms: ["abdominal pain", "diarrhea", "fatigue", "weight loss"],
    prevention: ["Healthy diet", "Manage stress", "Don't smoke", "Regular medication"]
  },
  "Ulcerative Colitis": {
    symptoms: ["diarrhea with blood", "abdominal pain", "rectal pain", "urgency"],
    prevention: ["Healthy diet", "Manage stress", "Regular medication", "Avoid NSAIDs"]
  },
  "Celiac Disease": {
    symptoms: ["diarrhea", "fatigue", "weight loss", "bloating"],
    prevention: ["Strict gluten-free diet", "Read labels carefully", "Avoid cross-contamination", "Nutritional supplements"]
  },
  "Diverticulitis": {
    symptoms: ["abdominal pain", "fever", "nausea", "change in bowel habits"],
    prevention: ["High-fiber diet", "Stay hydrated", "Exercise regularly", "Maintain healthy weight"]
  },
  "Appendicitis": {
    symptoms: ["abdominal pain", "nausea", "vomiting", "fever"],
    prevention: ["High-fiber diet", "Healthy lifestyle", "Prompt treatment of infections"]
  },
  "Gallstones": {
    symptoms: ["abdominal pain", "back pain", "nausea", "vomiting"],
    prevention: ["Maintain healthy weight", "Healthy diet", "Regular meals", "Gradual weight loss"]
  },
  "Pancreatitis": {
    symptoms: ["upper abdominal pain", "back pain", "nausea", "vomiting"],
    prevention: ["Limit alcohol", "Don't smoke", "Maintain healthy weight", "Treat gallstones"]
  },
  "Cirrhosis": {
    symptoms: ["fatigue", "easy bruising", "jaundice", "itching"],
    prevention: ["Limit alcohol", "Vaccinate against hepatitis", "Healthy weight", "Safe sex practices"]
  },
  "Non-alcoholic Fatty Liver Disease": {
    symptoms: ["fatigue", "abdominal discomfort", "jaundice", "swelling"],
    prevention: ["Maintain healthy weight", "Healthy diet", "Exercise regularly", "Control diabetes"]
  },
  "Hepatitis": {
    symptoms: ["fatigue", "jaundice", "nausea", "abdominal pain"],
    prevention: ["Vaccination", "Practice safe sex", "Don't share needles", "Good hygiene"]
  },
  "Hemorrhoids": {
    symptoms: ["rectal bleeding", "itching", "pain", "swelling"],
    prevention: ["High-fiber diet", "Stay hydrated", "Exercise", "Avoid straining"]
  },
  "Lactose Intolerance": {
    symptoms: ["bloating", "diarrhea", "gas", "abdominal cramps"],
    prevention: ["Limit dairy", "Lactase supplements", "Choose lactose-free products", "Calcium from other sources"]
  },
  "Peritonitis": {
    symptoms: ["abdominal pain", "bloating", "fever", "nausea"],
    prevention: ["Prompt treatment of conditions", "Proper technique for peritoneal dialysis", "Antibiotic prophylaxis"]
  },
  "Hirschsprung's Disease": {
    symptoms: ["failure to pass meconium", "abdominal distension", "vomiting", "constipation"],
    prevention: ["Genetic counseling", "Newborn screening", "Prompt diagnosis and treatment"]
  },
  "Osteoarthritis": {
    symptoms: ["joint pain", "stiffness", "tenderness", "loss of flexibility"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Protect joints", "Good posture"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "swelling", "stiffness", "fatigue"],
    prevention: ["Don't smoke", "Maintain healthy weight", "Regular exercise", "Early treatment"]
  },
  "Psoriatic Arthritis": {
    symptoms: ["joint pain", "stiffness", "swelling", "skin patches"],
    prevention: ["Manage psoriasis", "Healthy weight", "Regular exercise", "Stress management"]
  },
  "Gout": {
    symptoms: ["severe joint pain", "redness", "swelling", "tenderness"],
    prevention: ["Limit purine-rich foods", "Stay hydrated", "Limit alcohol", "Maintain healthy weight"]
  },
  "Osteoporosis": {
    symptoms: ["back pain", "loss of height", "stooped posture", "bone fractures"],
    prevention: ["Adequate calcium", "Vitamin D", "Weight-bearing exercise", "Don't smoke"]
  },
  "Osteopenia": {
    symptoms: ["usually none", "sometimes bone pain", "fractures"],
    prevention: ["Adequate calcium", "Vitamin D", "Weight-bearing exercise", "Healthy lifestyle"]
  },
  "Scoliosis": {
    symptoms: ["uneven shoulders", "uneven waist", "one hip higher", "back pain"],
    prevention: ["Early detection", "Physical therapy", "Bracing if needed", "Exercise"]
  },
  "Kyphosis": {
    symptoms: ["rounded back", "back pain", "stiffness", "fatigue"],
    prevention: ["Good posture", "Exercise", "Adequate calcium", "Vitamin D"]
  },
  "Lordosis": {
    symptoms: ["exaggerated posture", "back pain", "discomfort"],
    prevention: ["Maintain healthy weight", "Core strengthening", "Good posture", "Proper footwear"]
  },
  "Ankylosing Spondylitis": {
    symptoms: ["back pain", "stiffness", "fatigue", "loss of mobility"],
    prevention: ["Regular exercise", "Good posture", "Smoking cessation", "Physical therapy"]
  },
  "Systemic Lupus Erythematosus": {
    symptoms: ["fatigue", "joint pain", "rash", "fever"],
    prevention: ["Sun protection", "Stress management", "Regular checkups", "Medication adherence"]
  },
  "Scleroderma": {
    symptoms: ["skin thickening", "Raynaud's", "joint pain", "digestive issues"],
    prevention: ["Avoid smoking", "Protect from cold", "Manage reflux", "Skin care"]
  },
  "Marfan Syndrome": {
    symptoms: ["tall stature", "long limbs", "heart issues", "eye problems"],
    prevention: ["Regular cardiac monitoring", "Avoid contact sports", "Genetic counseling", "Early intervention"]
  },
  "Ehlers-Danlos Syndromes": {
    symptoms: ["joint hypermobility", "skin elasticity", "easy bruising", "chronic pain"],
    prevention: ["Joint protection", "Physical therapy", "Avoid injury", "Genetic counseling"]
  },
  "Fibrodysplasia Ossificans Progressiva": {
    symptoms: ["bone formation in muscles", "limited mobility", "pain", "swelling"],
    prevention: ["Avoid injury", "No biopsies", "Gentle movement", "Genetic counseling"]
  },
  "Muscular Dystrophy": {
    symptoms: ["muscle weakness", "progressive disability", "falls", "difficulty walking"],
    prevention: ["Genetic counseling", "Physical therapy", "Assistive devices", "Respiratory care"]
  },
  "Myasthenia Gravis": {
    symptoms: ["muscle weakness", "drooping eyelids", "double vision", "difficulty speaking"],
    prevention: ["Medication adherence", "Energy conservation", "Avoid triggers", "Treat infections promptly"]
  },
  "Tendinitis": {
    symptoms: ["pain", "tenderness", "mild swelling", "stiffness"],
    prevention: ["Proper technique", "Gradual increase in activity", "Adequate rest", "Cross-training"]
  },
  "Bursitis": {
    symptoms: ["joint pain", "swelling", "redness", "stiffness"],
    prevention: ["Protect joints", "Take breaks", "Maintain healthy weight", "Proper padding"]
  },
  "Carpal Tunnel Syndrome": {
    symptoms: ["hand numbness", "tingling", "weakness", "pain"],
    prevention: ["Take breaks", "Proper ergonomics", "Hand exercises", "Maintain healthy weight"]
  },
  "Rotator Cuff Tear": {
    symptoms: ["shoulder pain", "weakness", "difficulty lifting", "night pain"],
    prevention: ["Proper technique", "Strength training", "Avoid overuse", "Gradual progression"]
  },
  "Osteomyelitis": {
    symptoms: ["bone pain", "fever", "swelling", "redness"],
    prevention: ["Good hygiene", "Prompt treatment of infections", "Proper wound care", "Manage diabetes"]
  },
  "Hypothyroidism": {
    symptoms: ["fatigue", "weight gain", "cold intolerance", "constipation"],
    prevention: ["Adequate iodine", "Regular checkups", "Medication adherence", "Balanced diet"]
  },
  "Hyperthyroidism": {
    symptoms: ["weight loss", "rapid heartbeat", "nervousness", "sweating"],
    prevention: ["Regular checkups", "Medication adherence", "Stress management", "Avoid excess iodine"]
  },
  "Graves' Disease": {
    symptoms: ["anxiety", "tremor", "heat sensitivity", "goiter"],
    prevention: ["Stress management", "No smoking", "Regular checkups", "Medication adherence"]
  },
  "Hashimoto's Thyroiditis": {
    symptoms: ["fatigue", "weight gain", "pale skin", "joint pain"],
    prevention: ["Regular monitoring", "Medication adherence", "Healthy lifestyle", "Stress management"]
  },
  "Cushing's Syndrome": {
    symptoms: ["weight gain", "moon face", "buffalo hump", "skin changes"],
    prevention: ["Limit steroid use", "Regular checkups", "Manage other conditions", "Healthy lifestyle"]
  },
  "Addison's Disease": {
    symptoms: ["fatigue", "weight loss", "skin darkening", "low blood pressure"],
    prevention: ["Medication adherence", "Regular checkups", "Stress management", "Emergency preparedness"]
  },
  "Polycystic Ovary Syndrome": {
    symptoms: ["irregular periods", "excess hair", "acne", "weight gain"],
    prevention: ["Maintain healthy weight", "Balanced diet", "Regular exercise", "Stress management"]
  },
  "Metabolic Syndrome": {
    symptoms: ["increased waist size", "high blood pressure", "high blood sugar", "high triglycerides"],
    prevention: ["Healthy weight", "Regular exercise", "Balanced diet", "No smoking"]
  },
  "Phenylketonuria": {
    symptoms: ["developmental delay", "seizures", "behavioral issues", "musty odor"],
    prevention: ["Newborn screening", "Strict diet", "Regular monitoring", "Genetic counseling"]
  },
  "Wilson's Disease": {
    symptoms: ["fatigue", "jaundice", "tremor", "personality changes"],
    prevention: ["Genetic counseling", "Early detection", "Medication adherence", "Low-copper diet"]
  },
  "Acromegaly": {
    symptoms: ["enlarged hands/feet", "facial changes", "joint pain", "deep voice"],
    prevention: ["Regular checkups", "Early treatment", "Medication adherence", "Manage complications"]
  },
  "Gigantism": {
    symptoms: ["excessive growth", "large hands/feet", "coarse features", "headaches"],
    prevention: ["Early detection", "Prompt treatment", "Regular monitoring", "Manage complications"]
  },
  "Dwarfism": {
    symptoms: ["short stature", "disproportionate features", "joint pain", "mobility issues"],
    prevention: ["Genetic counseling", "Early intervention", "Physical therapy", "Manage complications"]
  },
  "Goiter": {
    symptoms: ["neck swelling", "tightness", "coughing", "difficulty swallowing"],
    prevention: ["Adequate iodine", "Treat thyroid conditions", "Regular checkups", "Healthy diet"]
  },
   "Hypertension": {
    symptoms: ["headache", "dizziness", "nosebleeds", "chest pain", "shortness of breath"],
    prevention: ["Reduce salt intake", "Exercise regularly", "Manage stress", "Limit alcohol"]
  },
  "Tuberculosis": {
    symptoms: ["persistent cough", "weight loss", "night sweats", "fever", "chest pain"],
    prevention: ["Get BCG vaccine", "Avoid close contact with infected individuals", "Ensure good ventilation", "Regular screening"]
  },
  "Rheumatoid Arthritis": {
    symptoms: ["joint pain", "joint stiffness", "swelling", "fatigue", "fever"],
    prevention: ["Exercise regularly", "Avoid smoking", "Maintain healthy diet", "Manage stress"]
  },
  "Asthma": {
    symptoms: ["wheezing", "shortness of breath", "chest tightness", "coughing"],
    prevention: ["Avoid triggers like smoke", "Use inhalers as prescribed", "Maintain clean environment", "Monitor symptoms"]
  },
  "Malaria": {
    symptoms: ["fever", "chills", "headache", "nausea", "muscle pain"],
    prevention: ["Use mosquito nets", "Apply insect repellent", "Take antimalarial drugs", "Eliminate standing water"]
  },
  "Hepatitis B": {
    symptoms: ["jaundice", "fatigue", "abdominal pain", "nausea", "dark urine"],
    prevention: ["Get vaccinated", "Avoid sharing needles", "Practice safe sex", "Screen blood donations"]
  },
  "Psoriasis": {
    symptoms: ["red patches of skin", "silvery scales", "itching", "dry skin", "nail pits"],
    prevention: ["Moisturize regularly", "Avoid triggers like stress", "Use prescribed topical treatments", "Avoid alcohol"]
  },
  "Vitiligo": {
    symptoms: ["white patches on skin", "premature graying", "loss of skin color", "itching"],
    prevention: ["Use sunscreen", "Avoid skin trauma", "Manage stress", "Consult dermatologist"]
  },
  "Coronary Artery Disease": {
    symptoms: ["chest pain", "shortness of breath", "fatigue", "heart palpitations"],
    prevention: ["Eat heart-healthy diet", "Exercise regularly", "Avoid smoking", "Control cholesterol"]
  },
  "Chronic Obstructive Pulmonary Disease": {
    symptoms: ["chronic cough", "shortness of breath", "wheezing", "chest tightness"],
    prevention: ["Avoid smoking", "Reduce exposure to pollutants", "Use respiratory protection", "Get vaccinated"]
  },
  "Gastroesophageal Reflux Disease": {
    symptoms: ["heartburn", "regurgitation", "chest pain", "difficulty swallowing"],
    prevention: ["Avoid trigger foods", "Maintain healthy weight", "Eat smaller meals", "Avoid lying down after eating"]
  },
  "Migraine": {
    symptoms: ["severe headache", "nausea", "sensitivity to light", "visual disturbances"],
    prevention: ["Identify and avoid triggers", "Maintain regular sleep", "Stay hydrated", "Manage stress"]
  },
  "Celiac Disease": {
    symptoms: ["abdominal pain", "diarrhea", "bloating", "fatigue", "weight loss"],
    prevention: ["Follow gluten-free diet", "Read food labels carefully", "Consult dietitian", "Avoid cross-contamination"]
  },
  "Lyme Disease": {
    symptoms: ["fever", "fatigue", "bullseye rash", "joint pain", "headache"],
    prevention: ["Use insect repellent", "Wear protective clothing", "Check for ticks after outdoor activities", "Remove ticks promptly"]
  },
  "Multiple Sclerosis": {
    symptoms: ["numbness", "fatigue", "vision problems", "muscle weakness", "balance issues"],
    prevention: ["Maintain healthy lifestyle", "Avoid smoking", "Get adequate vitamin D", "Manage stress"]
  },
  "Pneumonia": {
    symptoms: ["cough", "fever", "chest pain", "shortness of breath", "fatigue"],
    prevention: ["Get vaccinated", "Wash hands frequently", "Avoid smoking", "Maintain strong immune system"]
  },
  "Osteoporosis": {
    symptoms: ["back pain", "fractures", "loss of height", "stooped posture"],
    prevention: ["Consume calcium-rich foods", "Exercise regularly", "Avoid smoking", "Limit alcohol"]
  },
  "Marfan Syndrome": {
    symptoms: ["long limbs", "heart murmurs", "vision problems", "joint hypermobility"],
    prevention: ["Regular medical checkups", "Avoid high-impact sports", "Monitor heart health", "Genetic counseling"]
  },
  "Dengue": {
    symptoms: ["high fever", "severe headache", "pain behind eyes", "joint pain", "rash"],
    prevention: ["Use mosquito repellent", "Wear long sleeves", "Eliminate standing water", "Use mosquito nets"]
  },
  "Parkinson's Disease": {
    symptoms: ["tremors", "stiffness", "slow movement", "balance problems"],
    prevention: ["Exercise regularly", "Maintain healthy diet", "Avoid toxins", "Regular checkups"]
  },
  "Alzheimer's Disease": {
    symptoms: ["memory loss", "confusion", "difficulty speaking", "mood changes"],
    prevention: ["Engage in mental exercises", "Maintain healthy diet", "Exercise regularly", "Social engagement"]
  },
  "Sickle Cell Anemia": {
    symptoms: ["pain episodes", "fatigue", "swelling in hands and feet", "frequent infections"],
    prevention: ["Stay hydrated", "Avoid extreme temperatures", "Get vaccinated", "Regular medical care"]
  },
  "Lupus": {
    symptoms: ["joint pain", "rash", "fatigue", "fever", "hair loss"],
    prevention: ["Avoid sun exposure", "Manage stress", "Get adequate rest", "Follow medical advice"]
  },
  "Chronic Kidney Disease": {
    symptoms: ["fatigue", "swelling in legs", "high blood pressure", "poor appetite"],
    prevention: ["Control blood sugar", "Manage blood pressure", "Eat kidney-friendly diet", "Stay hydrated"]
  },
  "Hepatitis C": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "loss of appetite", "joint pain"],
    prevention: ["Avoid sharing needles", "Screen blood products", "Practice safe sex", "Regular testing"]
  },
  "Cholera": {
    symptoms: ["severe diarrhea", "vomiting", "dehydration", "muscle cramps"],
    prevention: ["Drink clean water", "Practice good sanitation", "Get vaccinated", "Wash hands frequently"]
  },
  "Eczema": {
    symptoms: ["itchy skin", "red patches", "dry skin", "rashes"],
    prevention: ["Moisturize regularly", "Avoid irritants", "Use mild soaps", "Manage stress"]
  },
  "Thyroid Cancer": {
    symptoms: ["neck lump", "difficulty swallowing", "hoarseness", "neck pain"],
    prevention: ["Regular checkups", "Avoid radiation exposure", "Maintain healthy diet", "Monitor thyroid health"]
  },
  "Leukemia": {
    symptoms: ["fatigue", "frequent infections", "easy bruising", "weight loss"],
    prevention: ["Avoid exposure to chemicals", "Maintain healthy lifestyle", "Regular screenings", "Avoid smoking"]
  },
  "Crohn's Disease": {
    symptoms: ["abdominal pain", "diarrhea", "weight loss", "fatigue"],
    prevention: ["Eat balanced diet", "Avoid trigger foods", "Manage stress", "Regular medical care"]
  },
  "Ulcerative Colitis": {
    symptoms: ["bloody diarrhea", "abdominal pain", "weight loss", "fatigue"],
    prevention: ["Maintain healthy diet", "Manage stress", "Avoid trigger foods", "Regular checkups"]
  },
  "HIV/AIDS": {
    symptoms: ["fever", "fatigue", "weight loss", "night sweats", "swollen lymph nodes"],
    prevention: ["Practice safe sex", "Avoid sharing needles", "Get tested regularly", "Use PrEP if at risk"]
  },
  "Meningitis": {
    symptoms: ["fever", "stiff neck", "headache", "sensitivity to light", "confusion"],
    prevention: ["Get vaccinated", "Avoid close contact with infected people", "Practice good hygiene", "Boost immune system"]
  },
  "Epilepsy": {
    symptoms: ["seizures", "confusion", "loss of consciousness", "muscle spasms"],
    prevention: ["Take prescribed medications", "Avoid triggers like flashing lights", "Get adequate sleep", "Manage stress"]
  },
  "Gout": {
    symptoms: ["severe joint pain", "swelling", "redness", "limited movement"],
    prevention: ["Limit purine-rich foods", "Stay hydrated", "Maintain healthy weight", "Avoid alcohol"]
  },
  "Anemia": {
    symptoms: ["fatigue", "pale skin", "shortness of breath", "dizziness"],
    prevention: ["Eat iron-rich foods", "Take vitamin supplements", "Manage underlying conditions", "Regular checkups"]
  },
  "Endometriosis": {
    symptoms: ["pelvic pain", "painful periods", "infertility", "fatigue"],
    prevention: ["Maintain healthy diet", "Exercise regularly", "Manage stress", "Regular gynecological exams"]
  },
  "Pancreatitis": {
    symptoms: ["abdominal pain", "nausea", "vomiting", "fever"],
    prevention: ["Limit alcohol", "Eat low-fat diet", "Maintain healthy weight", "Avoid smoking"]
  },
  "Hepatitis A": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "nausea", "fever"],
    prevention: ["Get vaccinated", "Practice good hygiene", "Drink clean water", "Avoid contaminated food"]
  },
  "Polycystic Ovary Syndrome": {
    symptoms: ["irregular periods", "weight gain", "acne", "excess hair growth"],
    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Regular checkups"]
  },
  "Fibromyalgia": {
    symptoms: ["widespread pain", "fatigue", "sleep problems", "memory issues"],
    prevention: ["Manage stress", "Exercise regularly", "Get adequate sleep", "Maintain healthy diet"]
  },
  "Huntington's Disease": {
    symptoms: ["movement disorders", "cognitive decline", "mood changes", "difficulty swallowing"],
    prevention: ["Genetic counseling", "Regular medical care", "Maintain healthy lifestyle", "Monitor symptoms"]
  },
  "Cystic Fibrosis": {
    symptoms: ["persistent cough", "lung infections", "difficulty breathing", "poor growth"],
    prevention: ["Follow medical treatment", "Avoid infections", "Maintain nutrition", "Regular checkups"]
  },
  "Glaucoma": {
    symptoms: ["vision loss", "eye pain", "blurred vision", "halos around lights"],
    prevention: ["Regular eye exams", "Use prescribed eye drops", "Avoid smoking", "Maintain healthy diet"]
  },
  "Cirrhosis": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "swelling in legs"],
    prevention: ["Limit alcohol", "Get vaccinated for hepatitis", "Maintain healthy diet", "Avoid toxins"]
  },
  "Rheumatic Fever": {
    symptoms: ["fever", "joint pain", "chest pain", "heart palpitations"],
    prevention: ["Treat strep throat promptly", "Get vaccinated", "Practice good hygiene", "Regular checkups"]
  },
  "Diverticulitis": {
    symptoms: ["abdominal pain", "fever", "nausea", "constipation"],
    prevention: ["Eat high-fiber diet", "Stay hydrated", "Exercise regularly", "Avoid smoking"]
  },
  "Osteogenesis Imperfecta": {
    symptoms: ["frequent fractures", "bone deformities", "hearing loss", "short stature"],
    prevention: ["Avoid high-impact activities", "Maintain calcium intake", "Regular medical care", "Genetic counseling"]
  },
  "Measles": {
    symptoms: ["fever", "cough", "runny nose", "red eyes", "rash"],
    prevention: ["Get MMR vaccine", "Avoid contact with infected individuals", "Practice good hygiene", "Isolate if infected"]
  },
  "Mumps": {
    symptoms: ["swollen salivary glands", "fever", "headache", "muscle aches"],
    prevention: ["Get MMR vaccine", "Avoid sharing utensils", "Practice good hygiene", "Isolate if infected"]
  },
  "Rubella": {
    symptoms: ["mild fever", "rash", "swollen lymph nodes", "red eyes"],
    prevention: ["Get MMR vaccine", "Avoid contact with infected individuals", "Practice good hygiene", "Isolate if infected"]
  },
  "Chickenpox": {
    symptoms: ["itchy rash", "fever", "headache", "loss of appetite"],
    prevention: ["Get varicella vaccine", "Avoid contact with infected individuals", "Practice good hygiene", "Isolate if infected"]
  },
  "Shingles": {
    symptoms: ["painful rash", "burning sensation", "sensitivity to touch", "fluid-filled blisters"],
    prevention: ["Get shingles vaccine", "Maintain strong immune system", "Avoid contact with susceptible individuals", "Manage stress"]
  },
  "Mononucleosis": {
    symptoms: ["fatigue", "sore throat", "fever", "swollen lymph nodes"],
    prevention: ["Avoid sharing utensils", "Practice good hygiene", "Avoid kissing infected individuals", "Rest and hydrate"]
  },
  "Rabies": {
    symptoms: ["fever", "headache", "anxiety", "confusion", "hydrophobia"],
    prevention: ["Vaccinate pets", "Avoid contact with wild animals", "Seek medical care after animal bites", "Post-exposure prophylaxis"]
  },
  "Tetanus": {
    symptoms: ["muscle stiffness", "jaw cramping", "difficulty swallowing", "muscle spasms"],
    prevention: ["Get tetanus vaccine", "Keep wounds clean", "Use proper wound care", "Seek medical attention for deep wounds"]
  },
  "Diphtheria": {
    symptoms: ["sore throat", "fever", "swollen glands", "weakness"],
    prevention: ["Get DTaP vaccine", "Avoid contact with infected individuals", "Practice good hygiene", "Complete antibiotic course if exposed"]
  },
  "Whooping Cough": {
    symptoms: ["severe coughing", "whooping sound", "vomiting", "exhaustion"],
    prevention: ["Get DTaP vaccine", "Avoid contact with infected individuals", "Practice good hygiene", "Cover mouth when coughing"]
  },
  "Legionnaires' Disease": {
    symptoms: ["cough", "shortness of breath", "fever", "muscle aches", "headache"],
    prevention: ["Maintain water systems", "Avoid stagnant water", "Use proper disinfection", "Seek prompt treatment for symptoms"]
  },
  "Salmonella": {
    symptoms: ["diarrhea", "fever", "abdominal cramps", "vomiting"],
    prevention: ["Cook food thoroughly", "Practice good hygiene", "Avoid raw eggs", "Wash hands after handling pets"]
  },
  "E. coli infection": {
    symptoms: ["diarrhea", "abdominal pain", "nausea", "vomiting"],
    prevention: ["Cook meat thoroughly", "Wash fruits and vegetables", "Practice good hygiene", "Avoid unpasteurized dairy"]
  },
  "Typhoid Fever": {
    symptoms: ["high fever", "weakness", "stomach pain", "headache", "loss of appetite"],
    prevention: ["Get vaccinated", "Drink clean water", "Practice good hygiene", "Avoid risky foods"]
  },
  "Bubonic Plague": {
    symptoms: ["fever", "headache", "chills", "swollen lymph nodes"],
    prevention: ["Avoid rodent-infested areas", "Use insect repellent", "Control flea populations", "Seek prompt treatment"]
  },
  "Leprosy": {
    symptoms: ["skin lesions", "numbness", "muscle weakness", "eye problems"],
    prevention: ["Avoid contact with infected individuals", "Practice good hygiene", "Early treatment", "BCG vaccine may provide some protection"]
  },
  "Rocky Mountain Spotted Fever": {
    symptoms: ["fever", "headache", "rash", "nausea", "vomiting"],
    prevention: ["Use tick repellent", "Wear protective clothing", "Check for ticks after outdoor activities", "Remove ticks promptly"]
  },
  "Scarlet Fever": {
    symptoms: ["red rash", "sore throat", "fever", "red tongue"],
    prevention: ["Practice good hygiene", "Avoid contact with infected individuals", "Complete antibiotic course", "Disinfect surfaces"]
  },
  "Strep Throat": {
    symptoms: ["sore throat", "painful swallowing", "fever", "swollen tonsils"],
    prevention: ["Practice good hygiene", "Avoid sharing utensils", "Cover mouth when coughing", "Complete antibiotic course"]
  },
  "MRSA": {
    symptoms: ["skin redness", "swelling", "pain", "pus-filled boils"],
    prevention: ["Practice good hygiene", "Keep wounds covered", "Avoid sharing personal items", "Use antibiotics appropriately"]
  },
  "C. diff": {
    symptoms: ["watery diarrhea", "fever", "loss of appetite", "nausea"],
    prevention: ["Practice good hand hygiene", "Use antibiotics appropriately", "Disinfect surfaces", "Follow isolation protocols"]
  },
  "Norovirus": {
    symptoms: ["diarrhea", "vomiting", "nausea", "stomach pain"],
    prevention: ["Practice good hygiene", "Disinfect surfaces", "Avoid preparing food for others when sick", "Wash fruits and vegetables"]
  },
  "Rotavirus": {
    symptoms: ["watery diarrhea", "fever", "vomiting", "abdominal pain"],
    prevention: ["Get rotavirus vaccine", "Practice good hygiene", "Disinfect surfaces", "Breastfeed infants"]
  },
  "Zika Virus": {
    symptoms: ["fever", "rash", "joint pain", "red eyes"],
    prevention: ["Use mosquito repellent", "Eliminate standing water", "Use condoms or abstain from sex if exposed", "Avoid travel to affected areas during pregnancy"]
  },
  "Ebola Virus Disease": {
    symptoms: ["fever", "headache", "muscle pain", "weakness", "diarrhea"],
    prevention: ["Avoid contact with infected individuals", "Practice safe burial practices", "Use personal protective equipment", "Avoid handling bushmeat"]
  },
  "West Nile Virus": {
    symptoms: ["fever", "headache", "body aches", "joint pains", "vomiting"],
    prevention: ["Use mosquito repellent", "Wear protective clothing", "Eliminate standing water", "Use window screens"]
  },
  "Yellow Fever": {
    symptoms: ["fever", "headache", "muscle pain", "nausea", "vomiting"],
    prevention: ["Get yellow fever vaccine", "Use mosquito repellent", "Wear protective clothing", "Eliminate standing water"]
  },
  "Hantavirus Pulmonary Syndrome": {
    symptoms: ["fever", "muscle aches", "headache", "cough", "shortness of breath"],
    prevention: ["Avoid rodent-infested areas", "Seal homes against rodents", "Use proper cleaning methods for rodent areas", "Wear masks when cleaning contaminated areas"]
  },
  "Cryptococcosis": {
    symptoms: ["headache", "fever", "cough", "chest pain", "confusion"],
    prevention: ["Avoid soil contaminated with bird droppings", "Wear masks in high-risk environments", "Maintain strong immune system", "Antifungal prophylaxis for immunocompromised"]
  },
  "Candidiasis": {
    symptoms: ["white patches in mouth", "redness", "soreness", "difficulty swallowing"],
    prevention: ["Practice good oral hygiene", "Maintain blood sugar control", "Avoid unnecessary antibiotics", "Wear breathable clothing"]
  },
  "Aspergillosis": {
    symptoms: ["fever", "cough", "chest pain", "shortness of breath", "wheezing"],
    prevention: ["Avoid dusty environments", "Wear masks in high-risk areas", "Control moisture in homes", "Maintain strong immune system"]
  },
  "Histoplasmosis": {
    symptoms: ["fever", "chills", "headache", "muscle aches", "dry cough"],
    prevention: ["Avoid areas with bird or bat droppings", "Wear masks when cleaning contaminated areas", "Spray contaminated soil with water", "Use proper protective equipment"]
  },
  "Valley Fever": {
    symptoms: ["fatigue", "cough", "fever", "shortness of breath", "headache"],
    prevention: ["Avoid dusty environments", "Stay indoors during dust storms", "Wear masks in endemic areas", "Keep car windows closed when driving"]
  },
  "Athlete's Foot": {
    symptoms: ["itching", "stinging", "burning", "blisters", "cracking skin"],
    prevention: ["Keep feet clean and dry", "Wear shower shoes in public areas", "Change socks regularly", "Use antifungal powder"]
  },
  "Ringworm": {
    symptoms: ["itchy, red, scaly patches", "hair loss", "blisters", "discolored nails"],
    prevention: ["Keep skin clean and dry", "Avoid sharing personal items", "Wear breathable clothing", "Treat pets if infected"]
  },
  "Giardiasis": {
    symptoms: ["diarrhea", "gas", "abdominal cramps", "nausea", "dehydration"],
    prevention: ["Practice good hygiene", "Drink clean water", "Avoid swallowing water while swimming", "Wash fruits and vegetables"]
  },
  "Amoebic Dysentery": {
    symptoms: ["abdominal cramps", "diarrhea with blood", "fever", "fatigue"],
    prevention: ["Practice good hygiene", "Drink clean water", "Avoid risky foods", "Wash hands frequently"]
  },
  "Toxoplasmosis": {
    symptoms: ["flu-like symptoms", "swollen lymph nodes", "muscle aches", "headaches"],
    prevention: ["Cook meat thoroughly", "Wash hands after handling raw meat", "Clean cat litter boxes daily", "Wear gloves when gardening"]
  },
  "Trichomoniasis": {
    symptoms: ["itching", "burning", "redness", "discomfort during urination", "discharge"],
    prevention: ["Practice safe sex", "Use condoms", "Get tested regularly", "Treat sexual partners"]
  },
  "Pinworm Infection": {
    symptoms: ["anal itching", "restless sleep", "vaginal itching", "irritability"],
    prevention: ["Practice good hygiene", "Wash hands frequently", "Keep fingernails short", "Wash bedding and clothing"]
  },
  "Hookworm Infection": {
    symptoms: ["itchy rash", "abdominal pain", "diarrhea", "weight loss", "fatigue"],
    prevention: ["Wear shoes outdoors", "Avoid walking barefoot in contaminated soil", "Practice good sanitation", "Treat soil in endemic areas"]
  },
  "Tapeworm Infection": {
    symptoms: ["nausea", "weakness", "loss of appetite", "abdominal pain", "diarrhea"],
    prevention: ["Cook meat thoroughly", "Freeze meat before consumption", "Practice good hygiene", "Wash fruits and vegetables"]
  },
  "Schistosomiasis": {
    symptoms: ["rash", "fever", "chills", "cough", "muscle aches"],
    prevention: ["Avoid swimming in freshwater in endemic areas", "Drink safe water", "Boil or filter water", "Improve sanitation"]
  },
  "Elephantiasis": {
    symptoms: ["swelling of limbs", "thickening of skin", "pain", "fever"],
    prevention: ["Use mosquito repellent", "Sleep under mosquito nets", "Take preventive medication in endemic areas", "Wear protective clothing"]
  },
  "River Blindness": {
    symptoms: ["itching", "skin nodules", "vision changes", "blindness"],
    prevention: ["Use insect repellent", "Wear protective clothing", "Take preventive medication in endemic areas", "Avoid blackfly habitats"]
  },
  "Scabies": {
    symptoms: ["intense itching", "rash", "sores", "thick crusts"],
    prevention: ["Avoid skin-to-skin contact with infected individuals", "Wash clothing and bedding", "Treat all household members", "Avoid sharing personal items"]
  },
  "Lice Infestation": {
    symptoms: ["itching", "tickling feeling", "sores", "irritability"],
    prevention: ["Avoid head-to-head contact", "Don't share personal items", "Wash clothing and bedding", "Use preventive products"]
  },
  "Lung Cancer": {
    symptoms: ["persistent cough", "chest pain", "shortness of breath", "coughing up blood", "weight loss"],
    prevention: ["Avoid smoking", "Limit exposure to radon", "Avoid carcinogens", "Eat healthy diet"]
  },
  "Breast Cancer": {
    symptoms: ["breast lump", "change in breast shape", "skin changes", "nipple discharge", "redness"],
    prevention: ["Limit alcohol", "Maintain healthy weight", "Exercise regularly", "Breastfeed if possible"]
  },
  "Prostate Cancer": {
    symptoms: ["difficulty urinating", "blood in urine", "bone pain", "erectile dysfunction"],
    prevention: ["Eat healthy diet", "Maintain healthy weight", "Exercise regularly", "Discuss screening with doctor"]
  },
  "Colorectal Cancer": {
    symptoms: ["change in bowel habits", "blood in stool", "abdominal discomfort", "weakness", "weight loss"],
    prevention: ["Eat high-fiber diet", "Limit red meat", "Exercise regularly", "Get screened regularly"]
  },
  "Pancreatic Cancer": {
    symptoms: ["abdominal pain", "jaundice", "weight loss", "loss of appetite", "nausea"],
    prevention: ["Avoid smoking", "Maintain healthy weight", "Limit alcohol", "Eat healthy diet"]
  },
  "Leukemia": {
    symptoms: ["fatigue", "fever", "frequent infections", "easy bruising", "night sweats"],
    prevention: ["Avoid exposure to chemicals", "Avoid smoking", "Limit radiation exposure", "Maintain healthy lifestyle"]
  },
  "Non-Hodgkin Lymphoma": {
    symptoms: ["swollen lymph nodes", "fever", "night sweats", "weight loss", "chest pain"],
    prevention: ["Avoid HIV infection", "Reduce pesticide exposure", "Maintain healthy immune system", "Avoid unnecessary radiation"]
  },
  "Hodgkin Lymphoma": {
    symptoms: ["swollen lymph nodes", "fever", "night sweats", "weight loss", "itching"],
    prevention: ["Avoid HIV infection", "Reduce pesticide exposure", "Maintain healthy immune system", "Avoid unnecessary radiation"]
  },
  "Melanoma": {
    symptoms: ["changing mole", "unusual growth", "sore that doesn't heal", "spread of pigment"],
    prevention: ["Use sunscreen", "Avoid tanning beds", "Wear protective clothing", "Check skin regularly"]
  },
  "Basal Cell Carcinoma": {
    symptoms: ["pearly bump", "waxy lesion", "flat scar-like lesion", "bleeding sore"],
    prevention: ["Use sunscreen", "Avoid peak sun hours", "Wear protective clothing", "Check skin regularly"]
  },
  "Squamous Cell Carcinoma": {
    symptoms: ["firm red nodule", "flat sore with scaly crust", "new sore on old scar", "wart-like growth"],
    prevention: ["Use sunscreen", "Avoid peak sun hours", "Wear protective clothing", "Check skin regularly"]
  },
  "Ovarian Cancer": {
    symptoms: ["abdominal bloating", "pelvic pain", "difficulty eating", "urinary symptoms"],
    prevention: ["Consider birth control pills", "Breastfeed", "Maintain healthy weight", "Discuss family history with doctor"]
  },
  "Cervical Cancer": {
    symptoms: ["vaginal bleeding", "pelvic pain", "pain during sex", "unusual discharge"],
    prevention: ["Get HPV vaccine", "Practice safe sex", "Get regular Pap tests", "Don't smoke"]
  },
  "Uterine Cancer": {
    symptoms: ["abnormal vaginal bleeding", "pelvic pain", "pain during sex", "unexplained weight loss"],
    prevention: ["Maintain healthy weight", "Control diabetes", "Consider hormone therapy risks", "Discuss family history with doctor"]
  },
  "Bladder Cancer": {
    symptoms: ["blood in urine", "painful urination", "pelvic pain", "back pain"],
    prevention: ["Don't smoke", "Limit chemical exposure", "Drink plenty of fluids", "Eat fruits and vegetables"]
  },
  "Kidney Cancer": {
    symptoms: ["blood in urine", "back pain", "weight loss", "fatigue", "fever"],
    prevention: ["Don't smoke", "Maintain healthy weight", "Control blood pressure", "Avoid toxin exposure"]
  },
  "Liver Cancer": {
    symptoms: ["weight loss", "loss of appetite", "upper abdominal pain", "nausea", "jaundice"],
    prevention: ["Limit alcohol", "Get vaccinated for hepatitis", "Maintain healthy weight", "Avoid aflatoxin exposure"]
  },
  "Thyroid Cancer": {
    symptoms: ["neck lump", "hoarseness", "difficulty swallowing", "neck pain", "swollen lymph nodes"],
    prevention: ["Avoid radiation exposure", "Consider genetic counseling if family history", "Eat balanced diet", "Regular checkups"]
  },
  "Stomach Cancer": {
    symptoms: ["poor appetite", "weight loss", "abdominal pain", "vague discomfort", "fullness"],
    prevention: ["Eat healthy diet", "Limit smoked foods", "Don't smoke", "Treat H. pylori infections"]
  },
  "Esophageal Cancer": {
    symptoms: ["difficulty swallowing", "weight loss", "chest pain", "worsening indigestion", "coughing"],
    prevention: ["Avoid smoking", "Limit alcohol", "Eat fruits and vegetables", "Maintain healthy weight"]
  },
  "Brain Tumor": {
    symptoms: ["headaches", "seizures", "vision problems", "personality changes", "memory loss"],
    prevention: ["Avoid radiation exposure", "Limit cell phone use", "Maintain healthy lifestyle", "Regular checkups"]
  },
  "Bone Cancer": {
    symptoms: ["bone pain", "swelling", "fractures", "fatigue", "weight loss"],
    prevention: ["Avoid radiation exposure", "Maintain healthy lifestyle", "Regular exercise", "Balanced diet"]
  },
  "Multiple Myeloma": {
    symptoms: ["bone pain", "fatigue", "frequent infections", "weight loss", "nausea"],
    prevention: ["Maintain healthy weight", "Avoid radiation exposure", "Limit pesticide exposure", "Regular checkups"]
  },
  "Mesothelioma": {
    symptoms: ["shortness of breath", "chest pain", "cough", "fatigue", "weight loss"],
    prevention: ["Avoid asbestos exposure", "Use protective equipment", "Follow safety protocols", "Regular medical monitoring"]
  },
  "Testicular Cancer": {
    symptoms: ["testicular lump", "testicular pain", "heaviness", "back pain", "breast growth"],
    prevention: ["Perform regular self-exams", "Discuss family history with doctor", "Maintain healthy lifestyle", "Regular checkups"]
  },
  "Alzheimer's Disease": {
    symptoms: ["memory loss", "confusion", "difficulty with tasks", "personality changes", "poor judgment"],
    prevention: ["Stay mentally active", "Exercise regularly", "Social engagement", "Healthy diet", "Quality sleep"]
  },
  "Parkinson's Disease": {
    symptoms: ["tremors", "stiffness", "slow movement", "balance problems", "speech changes"],
    prevention: ["Exercise regularly", "Avoid toxins", "Caffeine may be protective", "Healthy diet", "Green tea"]
  },
  "Amyotrophic Lateral Sclerosis": {
    symptoms: ["muscle weakness", "twitching", "stiffness", "slurred speech", "difficulty breathing"],
    prevention: ["Avoid toxins", "Maintain healthy lifestyle", "Regular exercise", "Balanced diet"]
  },
  "Multiple Sclerosis": {
    symptoms: ["numbness", "weakness", "vision problems", "tremor", "lack of coordination"],
    prevention: ["Vitamin D supplementation", "Don't smoke", "Healthy diet", "Stress management"]
  },
  "Huntington's Disease": {
    symptoms: ["involuntary movements", "emotional problems", "cognitive decline", "difficulty speaking"],
    prevention: ["Genetic counseling", "Maintain healthy lifestyle", "Regular exercise", "Mental stimulation"]
  },
  "Epilepsy": {
    symptoms: ["seizures", "temporary confusion", "staring spells", "uncontrollable movements", "loss of consciousness"],
    prevention: ["Prevent head injuries", "Treat fevers in children", "Healthy pregnancy practices", "Vaccinate against infections"]
  },
  "Migraine": {
    symptoms: ["throbbing headache", "sensitivity to light", "nausea", "aura", "vomiting"],
    prevention: ["Identify triggers", "Regular sleep", "Stress management", "Regular meals", "Stay hydrated"]
  },
  "Cluster Headaches": {
    symptoms: ["severe pain around eye", "tearing", "redness", "sweating", "restlessness"],
    prevention: ["Avoid alcohol", "Avoid high altitudes", "Maintain regular sleep", "Oxygen therapy", "Medication"]
  },
  "Tension Headaches": {
    symptoms: ["dull head pain", "tightness around forehead", "tenderness", "pressure"],
    prevention: ["Stress management", "Regular exercise", "Good posture", "Regular sleep", "Eye strain reduction"]
  },
  "Stroke": {
    symptoms: ["face drooping", "arm weakness", "speech difficulty", "vision problems", "dizziness"],
    prevention: ["Control blood pressure", "Don't smoke", "Healthy diet", "Exercise", "Limit alcohol"]
  },
  "Transient Ischemic Attack": {
    symptoms: ["temporary weakness", "speech difficulty", "vision changes", "dizziness", "loss of balance"],
    prevention: ["Control blood pressure", "Don't smoke", "Manage diabetes", "Healthy diet", "Exercise"]
  },
  "Autism Spectrum Disorder": {
    symptoms: ["social challenges", "communication difficulties", "repetitive behaviors", "sensory sensitivities"],
    prevention: ["Early intervention", "Healthy pregnancy", "Avoid toxins", "Genetic counseling"]
  },
  "ADHD": {
    symptoms: ["inattention", "hyperactivity", "impulsivity", "disorganization", "forgetfulness"],
    prevention: ["Healthy pregnancy", "Avoid toxins", "Limit screen time", "Structured environment"]
  },
  "Schizophrenia": {
    symptoms: ["hallucinations", "delusions", "disorganized thinking", "lack of motivation", "social withdrawal"],
    prevention: ["Genetic counseling", "Avoid drugs", "Stress management", "Early intervention"]
  },
  "Bipolar Disorder": {
    symptoms: ["mood swings", "mania", "depression", "irritability", "risk-taking behavior"],
    prevention: ["Stress management", "Regular sleep", "Avoid drugs", "Early treatment"]
  },
  "Major Depressive Disorder": {
    symptoms: ["persistent sadness", "loss of interest", "fatigue", "changes in sleep", "feelings of worthlessness"],
    prevention: ["Stress management", "Regular exercise", "Social connection", "Healthy sleep", "Therapy"]
  },
  "Generalized Anxiety Disorder": {
    symptoms: ["excessive worry", "restlessness", "fatigue", "difficulty concentrating", "irritability"],
    prevention: ["Stress management", "Regular exercise", "Limit caffeine", "Therapy", "Mindfulness"]
  },
  "Obsessive-Compulsive Disorder": {
    symptoms: ["unwanted thoughts", "repetitive behaviors", "fear of contamination", "need for order"],
    prevention: ["Early intervention", "Stress management", "Therapy", "Medication if needed"]
  },
  "Post-Traumatic Stress Disorder": {
    symptoms: ["flashbacks", "nightmares", "avoidance", "hypervigilance", "negative thoughts"],
    prevention: ["Early intervention", "Social support", "Therapy", "Stress management"]
  },
  "Panic Disorder": {
    symptoms: ["panic attacks", "heart palpitations", "sweating", "trembling", "fear of losing control"],
    prevention: ["Stress management", "Regular exercise", "Avoid stimulants", "Therapy", "Breathing techniques"]
  },
  "Anorexia Nervosa": {
    symptoms: ["extreme weight loss", "fear of gaining weight", "distorted body image", "food restriction"],
    prevention: ["Healthy body image", "Balanced approach to nutrition", "Early intervention", "Therapy"]
  },
  "Bulimia Nervosa": {
    symptoms: ["binge eating", "purging", "fasting", "excessive exercise", "dental problems"],
    prevention: ["Healthy body image", "Balanced approach to nutrition", "Early intervention", "Therapy"]
  },
  "Tourette Syndrome": {
    symptoms: ["tics", "vocalizations", "involuntary movements", "coprolalia"],
    prevention: ["Genetic counseling", "Stress management", "Early intervention", "Therapy"]
  },
  "Restless Legs Syndrome": {
    symptoms: ["urge to move legs", "uncomfortable sensations", "worsening at night", "sleep disruption"],
    prevention: ["Regular exercise", "Limit caffeine", "Good sleep hygiene", "Iron supplementation if deficient"]
  },
  "Narcolepsy": {
    symptoms: ["excessive daytime sleepiness", "cataplexy", "sleep paralysis", "hallucinations"],
    prevention: ["Good sleep hygiene", "Scheduled naps", "Medication management", "Safety precautions"]
  },
  "Insomnia": {
    symptoms: ["difficulty falling asleep", "waking during night", "early waking", "daytime fatigue"],
    prevention: ["Consistent sleep schedule", "Relaxing bedtime routine", "Limit screens before bed", "Avoid caffeine late"]
  },
  "Chronic Fatigue Syndrome": {
    symptoms: ["extreme fatigue", "post-exertional malaise", "unrefreshing sleep", "cognitive difficulties"],
    prevention: ["Pace activities", "Stress management", "Gradual exercise", "Healthy sleep habits"]
  },
  "Fibromyalgia": {
    symptoms: ["widespread pain", "fatigue", "sleep problems", "cognitive issues", "headaches"],
    prevention: ["Stress management", "Regular gentle exercise", "Good sleep hygiene", "Balanced diet"]
  },
  "Peripheral Neuropathy": {
    symptoms: ["numbness", "tingling", "burning pain", "sensitivity to touch", "weakness"],
    prevention: ["Manage underlying conditions", "Limit alcohol", "Avoid toxins", "Healthy diet", "Vitamin B12"]
  },
  "Bell's Palsy": {
    symptoms: ["sudden facial weakness", "drooping", "difficulty closing eye", "altered taste"],
    prevention: ["Manage stress", "Good hygiene", "Protect from cold", "Treat infections promptly"]
  },
  "Trigeminal Neuralgia": {
    symptoms: ["severe facial pain", "electric shock sensations", "triggered by touch", "spasms"],
    prevention: ["Manage stress", "Avoid triggers", "Good dental care", "Medication compliance"]
  },
  "Sciatica": {
    symptoms: ["pain radiating down leg", "numbness", "tingling", "weakness"],
    prevention: ["Good posture", "Regular exercise", "Proper lifting techniques", "Maintain healthy weight"]
  },
  "Meningitis": {
    symptoms: ["fever", "headache", "stiff neck", "sensitivity to light", "confusion"],
    prevention: ["Vaccination", "Good hygiene", "Avoid sharing utensils", "Boost immune system"]
  },
  "Encephalitis": {
    symptoms: ["fever", "headache", "confusion", "seizures", "sensitivity to light"],
    prevention: ["Vaccination", "Mosquito protection", "Tick prevention", "Good hygiene"]
  },
  "Cerebral Palsy": {
    symptoms: ["movement difficulties", "poor coordination", "stiff muscles", "tremors"],
    prevention: ["Healthy pregnancy", "Prevent premature birth", "Avoid infections during pregnancy", "Proper prenatal care"]
  },
  "Spina Bifida": {
    symptoms: ["physical disabilities", "bladder problems", "bowel problems", "learning difficulties"],
    prevention: ["Folic acid supplementation", "Healthy pregnancy", "Avoid certain medications", "Proper prenatal care"]
  },
  "Hydrocephalus": {
    symptoms: ["head enlargement", "headache", "nausea", "vision problems", "balance issues"],
    prevention: ["Prevent infections", "Avoid head injuries", "Genetic counseling", "Prenatal care"]
  },
  "Concussion": {
    symptoms: ["headache", "confusion", "dizziness", "nausea", "sensitivity to light"],
    prevention: ["Wear protective gear", "Follow safety rules", "Prevent falls", "Safe sports practices"]
  },
  "Osteomalacia": {
    symptoms: ["bone pain", "muscle weakness", "difficulty walking", "fractures"],
    prevention: ["Adequate vitamin D", "Calcium intake", "Sun exposure", "Treat underlying conditions"]
  },
  "Rickets": {
    symptoms: ["bone pain", "bowed legs", "thickened wrists", "delayed growth"],
    prevention: ["Adequate vitamin D", "Calcium intake", "Sun exposure", "Balanced diet"]
  },
  "Chronic Kidney Disease": {
    symptoms: ["fatigue", "swelling", "shortness of breath", "nausea"],
    prevention: ["Control blood pressure", "Manage diabetes", "Healthy diet", "Avoid nephrotoxins"]
  },
  "Acute Kidney Injury": {
    symptoms: ["decreased urine", "swelling", "fatigue", "confusion"],
    prevention: ["Stay hydrated", "Avoid nephrotoxins", "Manage conditions", "Monitor medications"]
  },
  "Kidney Stones": {
    symptoms: ["severe pain", "blood in urine", "nausea", "urinary urgency"],
    prevention: ["Stay hydrated", "Limit salt", "Moderate protein", "Dietary changes based on stone type"]
  },
  "Glomerulonephritis": {
    symptoms: ["blood in urine", "foamy urine", "swelling", "high blood pressure"],
    prevention: ["Treat infections promptly", "Manage conditions", "Avoid nephrotoxins", "Regular checkups"]
  },
  "Polycystic Kidney Disease": {
    symptoms: ["high blood pressure", "back pain", "headaches", "blood in urine"],
    prevention: ["Genetic counseling", "Control blood pressure", "Healthy lifestyle", "Regular monitoring"]
  },
  "Urinary Tract Infection": {
    symptoms: ["burning urination", "frequent urination", "cloudy urine", "pelvic pain"],
    prevention: ["Stay hydrated", "Wipe front to back", "Urinate after sex", "Avoid irritants"]
  },
  "Pyelonephritis": {
    symptoms: ["fever", "flank pain", "nausea", "painful urination"],
    prevention: ["Treat UTIs promptly", "Stay hydrated", "Good hygiene", "Complete antibiotics"]
  },
  "Interstitial Cystitis": {
    symptoms: ["pelvic pain", "urinary urgency", "frequency", "pain during sex"],
    prevention: ["Avoid trigger foods", "Stress management", "Bladder training", "Physical therapy"]
  },
  "Nephrotic Syndrome": {
    symptoms: ["swelling", "foamy urine", "weight gain", "fatigue"],
    prevention: ["Manage underlying conditions", "Healthy diet", "Medication adherence", "Regular monitoring"]
  },
  "Benign Prostatic Hyperplasia": {
    symptoms: ["frequent urination", "urgency", "weak stream", "incomplete emptying"],
    prevention: ["Healthy weight", "Regular exercise", "Limit fluids before bed", "Avoid decongestants"]
  },
  "Psoriasis": {
    symptoms: ["red patches", "silvery scales", "itching", "dry skin"],
    prevention: ["Moisturize", "Avoid triggers", "Stress management", "Medication adherence"]
  },
  "Eczema": {
    symptoms: ["itchy skin", "redness", "dryness", "cracking"],
    prevention: ["Moisturize regularly", "Avoid irritants", "Identify triggers", "Stress management"]
  },
  "Contact Dermatitis": {
    symptoms: ["red rash", "itching", "dryness", "blisters"],
    prevention: ["Avoid irritants", "Use protective equipment", "Moisturize", "Patch test new products"]
  },
  "Rosacea": {
    symptoms: ["facial redness", "visible blood vessels", "bumps", "eye irritation"],
    prevention: ["Sun protection", "Avoid triggers", "Gentle skincare", "Stress management"]
  },
  "Acne Vulgaris": {
    symptoms: ["pimples", "blackheads", "whiteheads", "oiliness"],
    prevention: ["Gentle cleansing", "Avoid picking", "Non-comedogenic products", "Healthy diet"]
  },
  "Vitiligo": {
    symptoms: ["white patches", "premature graying", "loss of color"],
    prevention: ["Sun protection", "Avoid skin trauma", "Cosmetic coverings", "Stress management"]
  },
  "Alopecia Areata": {
    symptoms: ["patchy hair loss", "round bald spots", "nail pitting"],
    prevention: ["Stress management", "Healthy lifestyle", "Avoid hair trauma", "Early treatment"]
  },
  "Hives": {
    symptoms: ["raised welts", "itching", "redness", "swelling"],
    prevention: ["Avoid triggers", "Identify allergens", "Stress management", "Medication as needed"]
  },
  "Impetigo": {
    symptoms: ["red sores", "blisters", "honey-colored crusts", "itching"],
    prevention: ["Good hygiene", "Keep clean", "Avoid sharing", "Treat cuts promptly"]
  },
  "Cellulitis": {
    symptoms: ["redness", "swelling", "pain", "warmth"],
    prevention: ["Skin care", "Treat wounds", "Manage conditions", "Good hygiene"]
  },
  "Necrotizing Fasciitis": {
    symptoms: ["severe pain", "redness", "swelling", "fever"],
    prevention: ["Good hygiene", "Wound care", "Prompt treatment", "Avoid contaminated water"]
  },
  "Keloids": {
    symptoms: ["raised scars", "itching", "pain", "limited mobility"],
    prevention: ["Avoid unnecessary cuts", "Early treatment", "Pressure therapy", "Silicon sheets"]
  },
  "Basal Cell Carcinoma": {
    symptoms: ["pearly bump", "waxy scar", "bleeding", "sore"],
    prevention: ["Sun protection", "Avoid tanning", "Regular skin checks", "Early treatment"]
  },
  "Squamous Cell Carcinoma": {
    symptoms: ["red nodule", "flat sore", "crusting", "bleeding"],
    prevention: ["Sun protection", "Avoid tanning", "Regular skin checks", "Early treatment"]
  },
  "Decubitus Ulcer": {
    symptoms: ["skin breakdown", "redness", "pain", "drainage"],
    prevention: ["Frequent repositioning", "Good nutrition", "Skin care", "Pressure relief"]
  },
  "Pemphigus Vulgaris": {
    symptoms: ["blisters", "sores", "pain", "itching"],
    prevention: ["Early treatment", "Medication adherence", "Avoid trauma", "Good oral hygiene"]
  },
  "Dermatitis Herpetiformis": {
    symptoms: ["itching", "burning", "blisters", "rashes"],
    prevention: ["Strict gluten-free diet", "Medication adherence", "Avoid iodine-rich foods", "Stress management"]
  },
  "Cataracts": {
    symptoms: ["cloudy vision", "glare", "fading colors", "double vision"],
    prevention: ["Sun protection", "Don't smoke", "Healthy diet", "Manage diabetes"]
  },
  "Glaucoma": {
    symptoms: ["vision loss", "eye pain", "halos", "redness"],
    prevention: ["Regular eye exams", "Eye protection", "Healthy lifestyle", "Manage conditions"]
  },
  "Macular Degeneration": {
    symptoms: ["vision distortion", "blind spots", "difficulty adapting", "reduced intensity"],
    prevention: ["Don't smoke", "Healthy diet", "Exercise", "Sun protection"]
  },
  "Diabetic Retinopathy": {
    symptoms: ["floaters", "blurred vision", "vision loss", "dark areas"],
    prevention: ["Control blood sugar", "Manage blood pressure", "Regular eye exams", "Healthy lifestyle"]
  },
  "Retinal Detachment": {
    symptoms: ["floaters", "flashes", "shadow", "vision loss"],
    prevention: ["Eye protection", "Regular exams", "Prompt treatment", "Manage conditions"]
  },
  "Conjunctivitis": {
    symptoms: ["redness", "itching", "discharge", "tearing"],
    prevention: ["Good hygiene", "Avoid rubbing", "Don't share", "Allergen avoidance"]
  },
  "Stye": {
    symptoms: ["red bump", "pain", "swelling", "crusting"],
    prevention: ["Good hygiene", "Avoid eye rubbing", "Remove makeup", "Clean contacts"]
  },
  "Blepharitis": {
    symptoms: ["red eyes", "itching", "burning", "crusting"],
    prevention: ["Eyelid hygiene", "Warm compresses", "Avoid eye rubbing", "Manage conditions"]
  },
  "Dry Eye Syndrome": {
    symptoms: ["stinging", "burning", "redness", "blurred vision"],
    prevention: ["Blink regularly", "Humidify air", "Avoid drafts", "Omega-3 supplements"]
  },
  "Uveitis": {
    symptoms: ["eye redness", "pain", "light sensitivity", "blurred vision"],
    prevention: ["Treat underlying conditions", "Eye protection", "Regular exams", "Early treatment"]
  },
  "Color Blindness": {
    symptoms: ["difficulty distinguishing colors", "certain colors appear muted"],
    prevention: ["Genetic counseling", "Occupational adaptations", "Assistive technology"]
  },
  "Keratoconus": {
    symptoms: ["blurred vision", "light sensitivity", "glare", "eye strain"],
    prevention: ["Eye protection", "Avoid rubbing", "Regular exams", "Early treatment"]
  },
  "Cirrhosis": {
    symptoms: ["fatigue", "jaundice", "abdominal pain", "swelling in legs"],
    prevention: ["Limit alcohol", "Get vaccinated for hepatitis", "Maintain healthy diet", "Avoid toxins"]
  },
  "Rheumatic Fever": {
    symptoms: ["fever", "joint pain", "chest pain", "heart palpitations"],
    prevention: ["Treat strep throat promptly", "Get vaccinated", "Practice good hygiene", "Regular checkups"]
  },
  "Lupus": {
    symptoms: ["fatigue", "fever", "joint pain", "butterfly rash", "skin lesions"],
    prevention: ["Avoid sun exposure", "Wear sunscreen", "Exercise regularly", "Don't smoke", "Healthy diet"]
  },
  "Sjogren's Syndrome": {
    symptoms: ["dry eyes", "dry mouth", "joint pain", "skin rashes", "vaginal dryness"],
    prevention: ["No known prevention", "Regular dental care", "Use artificial tears", "Stay hydrated"]
  },
  "Celiac Disease": {
    symptoms: ["diarrhea", "fatigue", "weight loss", "bloating", "anemia"],
    prevention: ["No known prevention", "Strict gluten-free diet if diagnosed", "Genetic counseling if family history"]
  },
  "Crohn's Disease": {
    symptoms: ["diarrhea", "abdominal pain", "fatigue", "blood in stool", "weight loss"],
    prevention: ["No known prevention", "Healthy diet", "Manage stress", "Don't smoke", "Regular exercise"]
  },
  "Ulcerative Colitis": {
    symptoms: ["diarrhea with blood", "abdominal pain", "rectal pain", "urgency to defecate", "weight loss"],
    prevention: ["No known prevention", "Healthy diet", "Manage stress", "Regular medical care"]
  },
  "Irritable Bowel Syndrome": {
    symptoms: ["abdominal pain", "bloating", "gas", "diarrhea/constipation", "mucus in stool"],
    prevention: ["Identify trigger foods", "High-fiber diet", "Manage stress", "Regular exercise", "Adequate sleep"]
  },
  "Diverticulitis": {
    symptoms: ["abdominal pain", "fever", "nausea", "change in bowel habits", "tenderness in abdomen"],
    prevention: ["High-fiber diet", "Drink plenty of fluids", "Exercise regularly", "Avoid smoking"]
  },
  "Hemorrhoids": {
    symptoms: ["bleeding during bowel movements", "itching", "pain", "swelling", "lump near anus"],
    prevention: ["Eat high-fiber foods", "Drink plenty of fluids", "Avoid straining", "Exercise regularly", "Don't delay bowel movements"]
  },
  "Anemia": {
    symptoms: ["fatigue", "weakness", "pale skin", "shortness of breath", "dizziness"],
    prevention: ["Iron-rich diet", "Vitamin C to absorb iron", "Treat underlying causes", "Regular blood tests if at risk"]
  },
  "Leukemia": {
    symptoms: ["fever/chills", "persistent fatigue", "frequent infections", "weight loss", "easy bruising/bleeding"],
    prevention: ["Avoid smoking", "Limit chemical exposure", "Maintain healthy weight", "Regular checkups if high risk"]
  },
  "Lymphoma": {
    symptoms: ["swollen lymph nodes", "fatigue", "fever", "night sweats", "weight loss"],
    prevention: ["No known prevention", "Reduce HIV risk", "Avoid immune-suppressing drugs when possible", "Healthy lifestyle"]
  },
  "Melanoma": {
    symptoms: ["changing mole", "new pigmented growth", "sore that doesn't heal", "redness/swelling beyond border", "itchiness/tenderness"],
    prevention: ["Avoid sun during peak hours", "Use sunscreen", "Wear protective clothing", "Avoid tanning beds", "Regular skin checks"]
  },
  "Basal Cell Carcinoma": {
    symptoms: ["pearly bump", "waxy scar", "bleeding sore", "red patch", "irritated area"],
    prevention: ["Sun protection", "Avoid tanning beds", "Regular skin exams", "Self-examine skin monthly"]
  },
  "Squamous Cell Carcinoma": {
    symptoms: ["firm red nodule", "flat sore with scaly crust", "new sore on old scar", "rough scaly patch", "wart-like growth"],
    prevention: ["Sun protection", "Avoid tanning beds", "Regular skin exams", "Self-examine skin monthly"]
  },
  "Breast Cancer": {
    symptoms: ["breast lump", "change in size/shape", "dimpling", "nipple discharge", "redness/pitting"],
    prevention: ["Limit alcohol", "Don't smoke", "Control weight", "Breastfeed if possible", "Regular screening"]
  },
  "Lung Cancer": {
    symptoms: ["persistent cough", "coughing blood", "shortness of breath", "chest pain", "hoarseness"],
    prevention: ["Don't smoke", "Avoid secondhand smoke", "Test for radon", "Avoid carcinogens", "Healthy diet"]
  },
  "Prostate Cancer": {
    symptoms: ["trouble urinating", "decreased force", "blood in semen", "pelvic discomfort", "bone pain"],
    prevention: ["Healthy diet", "Exercise regularly", "Maintain healthy weight", "Discuss screening with doctor"]
  },
  "Colorectal Cancer": {
    symptoms: ["change in bowel habits", "blood in stool", "abdominal discomfort", "weakness/fatigue", "unexplained weight loss"],
    prevention: ["Regular screening", "Healthy diet", "Exercise regularly", "Maintain healthy weight", "Limit alcohol", "Don't smoke"]
  },
  "Pancreatic Cancer": {
    symptoms: ["abdominal pain", "jaundice", "loss of appetite", "weight loss", "depression"],
    prevention: ["Don't smoke", "Maintain healthy weight", "Healthy diet", "Limit alcohol", "Regular checkups if high risk"]
  },
  "Ovarian Cancer": {
    symptoms: ["abdominal bloating", "quickly feeling full", "weight loss", "pelvic discomfort", "changes in bowel habits"],
    prevention: ["Consider birth control pills", "Discuss risk with doctor", "Healthy lifestyle", "Genetic counseling if family history"]
  },
  "Cervical Cancer": {
    symptoms: ["vaginal bleeding", "watery bloody discharge", "pelvic pain", "pain during intercourse"],
    prevention: ["HPV vaccination", "Regular Pap tests", "Practice safe sex", "Don't smoke"]
  },
  "Testicular Cancer": {
    symptoms: ["lump in testicle", "heaviness in scrotum", "dull ache in abdomen", "sudden fluid collection", "pain/discomfort"],
    prevention: ["No known prevention", "Regular self-exams", "Early treatment", "Discuss risk with doctor"]
  },
  "Bladder Cancer": {
    symptoms: ["blood in urine", "painful urination", "pelvic pain", "back pain", "frequent urination"],
    prevention: ["Don't smoke", "Limit chemical exposure", "Drink plenty of fluids", "Eat fruits/vegetables"]
  },
  "Thyroid Cancer": {
    symptoms: ["lump in neck", "voice changes", "difficulty swallowing", "neck pain", "swollen lymph nodes"],
    prevention: ["Avoid unnecessary radiation", "Consider genetic counseling if family history", "Regular checkups if high risk"]
  },
  "HIV/AIDS": {
    symptoms: ["fever", "fatigue", "swollen lymph nodes", "sore throat", "rash"],
    prevention: ["Use protection during sex", "Get tested", "Don't share needles", "Pre-exposure prophylaxis if high risk"]
  },
  "Syphilis": {
    symptoms: ["small sore", "rash", "fever", "fatigue", "headache"],
    prevention: ["Use protection during sex", "Get tested", "Mutual monogamy", "Avoid alcohol/drugs that impair judgment"]
  },
  "Gonorrhea": {
    symptoms: ["painful urination", "discharge", "painful/swollen testicles", "vaginal bleeding", "anal itching"],
    prevention: ["Use protection during sex", "Get tested", "Mutual monogamy", "Regular screenings if high risk"]
  },
  "Chlamydia": {
    symptoms: ["painful urination", "discharge", "pain during intercourse", "bleeding between periods", "testicular pain"],
    prevention: ["Use protection during sex", "Get tested", "Mutual monogamy", "Regular screenings if high risk"]
  },
  "Genital Herpes": {
    symptoms: ["small red bumps", "blisters", "ulcers", "pain/itching", "scabs"],
    prevention: ["Use protection during sex", "Get tested", "Mutual monogamy", "Avoid sex during outbreaks"]
  },
  "HPV": {
    symptoms: ["genital warts", "common warts", "plantar warts", "precancerous lesions"],
    prevention: ["HPV vaccination", "Use protection during sex", "Get regular Pap tests", "Don't smoke"]
  },
  "Trichomoniasis": {
    symptoms: ["clear/white discharge", "strong odor", "genital itching", "pain during urination/sex"],
    prevention: ["Use protection during sex", "Get tested", "Mutual monogamy", "Complete treatment if infected"]
  },
  "Schizophrenia": {
    symptoms: ["delusions", "hallucinations", "disorganized thinking", "abnormal motor behavior", "negative symptoms"],
    prevention: ["No known prevention", "Early treatment", "Avoid drugs that may trigger symptoms", "Genetic counseling if family history"]
  },
  "Bipolar Disorder": {
    symptoms: ["mania", "hypomania", "depression", "mood swings", "impulsive behavior"],
    prevention: ["No known prevention", "Early treatment", "Avoid drugs/alcohol", "Manage stress", "Regular sleep schedule"]
  },
  "Depression": {
    symptoms: ["sadness", "loss of interest", "changes in appetite", "sleep problems", "fatigue"],
    prevention: ["Manage stress", "Build strong relationships", "Get treatment early", "Exercise regularly", "Avoid alcohol/drugs"]
  },
  "Anxiety Disorder": {
    symptoms: ["nervousness", "increased heart rate", "rapid breathing", "sweating", "trembling"],
    prevention: ["Get help early", "Stay active", "Avoid alcohol/drugs", "Reduce caffeine", "Practice stress management"]
  },
  "OCD": {
    symptoms: ["obsessive thoughts", "compulsive behaviors", "fear of contamination", "need for order", "aggressive thoughts"],
    prevention: ["No known prevention", "Early treatment", "Manage stress", "Get treatment for related conditions"]
  },
  "PTSD": {
    symptoms: ["flashbacks", "nightmares", "severe anxiety", "uncontrollable thoughts", "emotional numbness"],
    prevention: ["Seek support after trauma", "Develop coping strategies", "Professional help if symptoms persist", "Support groups"]
  },
  "ADHD": {
    symptoms: ["inattention", "hyperactivity", "impulsivity", "disorganization", "poor time management"],
    prevention: ["No known prevention", "Avoid alcohol/tobacco during pregnancy", "Protect children from toxins", "Early intervention"]
  },
  "Autism Spectrum Disorder": {
    symptoms: ["social challenges", "communication difficulties", "repetitive behaviors", "narrow interests", "sensory issues"],
    prevention: ["No known prevention", "Good prenatal care", "Avoid alcohol/drugs during pregnancy", "Early intervention"]
  },
  "Anorexia Nervosa": {
    symptoms: ["extreme weight loss", "fear of gaining weight", "distorted body image", "restricted eating", "excessive exercise"],
    prevention: ["Develop healthy body image", "Recognize warning signs", "Get treatment early", "Professional help for underlying issues"]
  },
  "Bulimia Nervosa": {
    symptoms: ["binge eating", "purging", "fasting", "excessive exercise", "preoccupation with body shape"],
    prevention: ["Develop healthy body image", "Recognize warning signs", "Get treatment early", "Professional help for underlying issues"]
  },

  "Dengue": {
    symptoms: ["high fever", "severe headache", "joint pain", "muscle pain", "rash", "fatigue"],
    prevention: ["Use mosquito repellent", "Wear protective clothing", "Eliminate standing water", "Use mosquito nets"],
  },
  "Sinusitis": {
    symptoms: ["facial pain", "nasal congestion", "thick discharge", "reduced smell"],
    prevention: ["Avoid allergens", "Good hygiene", "Humidify", "Treat allergies"]
  },
  "Rhinitis": {
    symptoms: ["sneezing", "runny nose", "congestion", "itching"],
    prevention: ["Allergen avoidance", "Air filtration", "Nasal irrigation", "Medication adherence"]
  },
  "Tonsillitis": {
    symptoms: ["sore throat", "red tonsils", "difficulty swallowing", "fever"],
    prevention: ["Good hygiene", "Avoid sick contacts", "Don't share utensils", "Strengthen immunity"]
  },
  "Flu": {
    symptoms: ["high fever", "body aches", "fatigue", "cough", "sore throat", "headache"],
    prevention: ["Get flu vaccine annually", "Practice good hygiene", "Avoid contact with sick individuals", "Stay hydrated"],
  },
  "Allergic Rhinitis": {
    symptoms: ["itchy nose", "sneezing", "runny nose", "itchy eyes", "nasal congestion"],
    prevention: ["Avoid allergens", "Use air purifiers", "Take antihistamines as prescribed", "Keep windows closed during pollen season"],
  },
  "Gastroenteritis": {
    symptoms: ["diarrhea", "vomiting", "abdominal pain", "nausea", "fever"],
    prevention: ["Wash hands thoroughly", "Cook food properly", "Avoid contaminated water", "Maintain hygiene"],
  },
  "Migraine": {
    symptoms: ["severe headache", "nausea", "light sensitivity", "sound sensitivity", "visual disturbances"],
    prevention: ["Manage stress", "Maintain sleep schedule", "Avoid trigger foods", "Stay hydrated"],
  }
};

// UI references
const chat = document.getElementById('chat');
const input = document.getElementById('input');
const sendBtn = document.getElementById('send');
const languageSelect = document.getElementById('language');
const container3d = document.getElementById('container3d');
const vaccBtn = document.getElementById('vaccBtn');
const vaccModal = document.getElementById('vaccModal');
const loginContainer = document.getElementById('loginContainer');
const loginForm = document.getElementById('loginForm');

// Login functionality
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get username and password
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  // For demo purposes, any login will work
  if (username && password) {
    // Show loading effect
    const loginBtn = loginForm.querySelector('.login-btn');
    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    loginBtn.disabled = true;
    
    // Simulate login process
    setTimeout(() => {
      // Hide login and show main app
      loginContainer.style.opacity = '0';
      setTimeout(() => {
        loginContainer.classList.add('hidden');
        container3d.classList.remove('hidden');
        setTimeout(() => {
          container3d.classList.add('show');
        }, 100);
      }, 500);
    }, 1500);
  }
});

// Add 3D tilt effect to container
if (container3d) {
  document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const tiltX = (y - 0.5) * 10;
    const tiltY = (0.5 - x) * 10;
    container3d.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  document.addEventListener('mouseleave', () => {
    container3d.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
}

// Send function
async function send(event) {
  let txt = input.value.trim();
  if (event && event.target.classList.contains('chip')) {
    txt = event.target.dataset.s;
    input.value = txt;
  }
  if (!txt) {
    console.warn('Send called with empty input');
    return;
  }
  appendMessage(txt, 'user');
  input.value = '';

  const typing = createTypingIndicator();
  setTimeout(async () => {
    try {
      // Use Dialogflow as primary backend
      const dfResponse = await queryDialogflow(txt);
      if (dfResponse) {
        typing.remove();
        appendMessage(dfResponse.text, 'bot');
        const condition = dfResponse.condition || null;
        const confidence = dfResponse.confidence || 0.85;
        const localData = diseaseData[condition] || { symptoms: [], prevention: [] };
        showResult(condition, confidence, localData);
        if (condition) {
          triggerAlert(condition);
        }
        return;
      }
      // Fallback to HealthKEI or local
      const apiResult = await callHealthKEIAPI(txt);
      if (apiResult && apiResult.conditions && apiResult.conditions.length > 0) {
        typing.remove();
        const topCondition = apiResult.conditions[0];
        const conditionName = topCondition.name;
        const confidence = topCondition.probability || 0.85;
        const localData = diseaseData[conditionName] || {
          symptoms: topCondition.symptoms || ["No additional symptom details available"],
          prevention: topCondition.prevention || ["Consult a healthcare professional for prevention advice"]
        };
        appendMessage(translations[languageSelect.value].basedOn.replace('[condition]', conditionName).replace('[confidence]', Math.round(confidence * 100)), 'bot');
        showResult(conditionName, confidence, localData);
        if (conditionName) {
          triggerAlert(conditionName);
        }
      } else {
        const res = analyze(txt);
        typing.remove();
        appendMessage(res.plainResponse, 'bot');
        showResult(res.best, res.confidence, res.matches);
        if (res.best) {
          triggerAlert(res.best);
        }
      }
    } catch (error) {
      console.error('Error in send:', error);
      const res = analyze(txt);
      typing.remove();
      appendMessage(translations[languageSelect.value].apiError.replace('[error]', error.message), 'bot');
      showResult(res.best, res.confidence, res.matches);
      if (res.best) {
        triggerAlert(res.best);
      }
    }
  }, 1000);
}

// Dialogflow integration
async function queryDialogflow(text) {
  try {
    const sessionPath = `projects/${API_CONFIG.dialogflow.projectId}/agent/sessions/${API_CONFIG.dialogflow.sessionId}`;
    const request = {
      session: sessionPath,
      queryInput: {
        text: {
          text: text,
          languageCode: languageSelect.value || 'en'
        }
      }
    };
    const response = await fetch(`https://dialogflow.googleapis.com/v2/${sessionPath}:detectIntent`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer YOUR_DIALOGFLOW_ACCESS_TOKEN',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(request)
    });
    const data = await response.json();
    return {
      text: data.queryResult.fulfillmentText,
      condition: data.queryResult.parameters.condition,
      confidence: data.queryResult.intentDetectionConfidence
    };
  } catch (error) {
    console.error('Dialogflow Error:', error);
    return null;
  }
}

// Language change event
languageSelect.addEventListener('change', updateLanguage);

function updateLanguage() {
  const lang = languageSelect.value;
  const t = translations[lang];

  document.querySelector('.brand h1').innerHTML = '<i class="fas fa-robot"></i> ' + t.brandTitle;
  document.querySelector('.brand p').textContent = t.brandP;

  if (chat.children.length === 1) {
    chat.querySelector('.message-bubble.bot').innerHTML = '<i class="fas fa-comment-medical"></i> ' + t.initialBot;
  }

  document.querySelectorAll('.chip').forEach((chip, i) => {
    chip.innerHTML = `<i class="${chip.querySelector('i').className}"></i> ${t.chips[i]}`;
    chip.dataset.s = t.chips[i];
  });

  input.placeholder = t.placeholder;
}

// Add chip clicks
document.querySelectorAll('.chip').forEach(c => {
  c.addEventListener('click', send);
});

// Other event listeners
sendBtn.addEventListener('click', send);
input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });

// Vaccination button
vaccBtn.addEventListener('click', () => {
  vaccModal.style.display = 'flex';
});

// Create typing indicator
function createTypingIndicator() {
  const msg = document.createElement('div');
  msg.className = 'message bot';
  const b = document.createElement('div');
  b.className = 'message-bubble bot typing-indicator';
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'typing-dot';
    b.appendChild(dot);
  }
  msg.appendChild(b);
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
  return msg;
}

// Append message bubble
function appendMessage(text, who = 'bot') {
  const msg = document.createElement('div');
  msg.className = 'message ' + (who === 'user' ? 'user' : 'bot');
  const b = document.createElement('div');
  b.className = 'message-bubble ' + (who === 'user' ? 'user' : 'bot');
  b.innerHTML = who === 'bot' ? `<i class="fas fa-robot"></i> ${text}` : `<i class="fas fa-user"></i> ${text}`;
  msg.appendChild(b);
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
  return msg;
}

// API call to HealthKEI
async function callHealthKEIAPI(text) {
  try {
    if (!API_CONFIG.healthkei.apiKey || API_CONFIG.healthkei.apiKey === 'YOUR_HEALTHKEI_API_KEY') {
      throw new Error('Invalid or missing API key. Please configure HealthKEI API credentials.');
    }
    const response = await fetch(`${API_CONFIG.healthkei.baseUrl}symptom-analyzer`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_CONFIG.healthkei.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        symptoms: text,
        details: true
      })
    });
    if (!response.ok) {
      throw new Error(`HealthKEI API request failed: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('HealthKEI API Error:', error.message);
    return null;
  }
}

// Create inverted index for local analysis
function createInvertedIndex() {
  const index = {};
  const docFreq = {};
  const totalDocs = Object.keys(diseaseData).length;
  const termCache = new Set();
  for (const [disease, info] of Object.entries(diseaseData)) {
    const allText = disease.toLowerCase() + ' ' + info.symptoms.join(' ').toLowerCase();
    const tokens = tokenize(allText);
    const termFreq = {};
    tokens.forEach(token => {
      if (!termCache.has(token)) {
        termCache.add(token);
        termFreq[token] = (termFreq[token] || 0) + 1;
      }
    });
    for (const [term, freq] of Object.entries(termFreq)) {
      if (!index[term]) index[term] = {};
      index[term][disease] = freq;
      docFreq[term] = (docFreq[term] || 0) + 1;
    }
  }
  for (const term in index) {
    const idf = Math.log(totalDocs / (docFreq[term] || 1));
    for (const disease in index[term]) {
      index[term][disease] = index[term][disease] * idf;
    }
  }
  return index;
}

const invertedIndex = createInvertedIndex();

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter(word => word.length > 2);
}

// Local analysis function
function analyze(text) {
  const tokens = tokenize(text);
  const scores = {};
  let matchedSymptoms = 0;
  for (const token of tokens) {
    if (invertedIndex[token]) {
      for (const [disease, weight] of Object.entries(invertedIndex[token])) {
        scores[disease] = (scores[disease] || 0) + weight;
      }
    }
  }
  for (const [disease, info] of Object.entries(diseaseData)) {
    for (const phrase of info.symptoms) {
      if (text.toLowerCase().includes(phrase.toLowerCase())) {
        scores[disease] = (scores[disease] || 0) + 5;
        matchedSymptoms++;
      }
    }
  }
  let best = null;
  let bestScore = 0;
  for (const [disease, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      best = disease;
    }
  }
  const maxPossibleScore = matchedSymptoms * 5 + tokens.length;
  const confidence = bestScore ? Math.min(0.95, bestScore / (maxPossibleScore || 1)) : 0;
  const plainResponse = best
    ? translations[languageSelect.value].basedOn.replace('[condition]', best).replace('[confidence]', Math.round(confidence * 100))
    : translations[languageSelect.value].noMatch + '. ' + translations[languageSelect.value].trySpecific;
  return {
    best,
    confidence,
    matches: best ? diseaseData[best] : { symptoms: [], prevention: [translations[languageSelect.value].generalPrevention] },
    plainResponse
  };
}

// Show result in chat with disease options
function showResult(condition, confidence, data) {
  const lang = languageSelect.value;
  const t = translations[lang];
  
  // Get top 5 matching diseases
  const topDiseases = getTopDiseases(condition, 5);
  
  const resultText = `
    <h3>${condition || t.noDisease}</h3>
    <p>Confidence: ${Math.round(confidence * 100)}%</p>
    <h4>${t.symptoms}</h4>
    <ul>${data.symptoms.length ? data.symptoms.map(s => `<li>${s}</li>`).join('') : `<li>${t.typeSymptoms}</li>`}</ul>
    <h4>${t.prevention}</h4>
    <ul>${data.prevention.length ? data.prevention.map(p => `<li>${p}</li>`).join('') : `<li>${t.preventionTips}</li>`}</ul>
    <p>${t.note}</p>
  `;
  
  const messageDiv = appendMessage(resultText, 'bot');
  
  // Add disease options if we have multiple matches
  if (topDiseases.length > 1) {
    const diseaseOptions = document.createElement('div');
    diseaseOptions.className = 'disease-options';
    
    const optionsTitle = document.createElement('p');
    optionsTitle.innerHTML = `<strong>${t.selectDisease}</strong>`;
    diseaseOptions.appendChild(optionsTitle);
    
    topDiseases.forEach(disease => {
      if (disease !== condition) {
        const option = document.createElement('div');
        option.className = 'disease-option';
        option.textContent = disease;
        option.addEventListener('click', () => {
          const diseaseData = getDiseaseData(disease);
          showDiseaseDetails(disease, diseaseData);
        });
        diseaseOptions.appendChild(option);
      }
    });
    
    messageDiv.appendChild(diseaseOptions);
  }
}

// Get top matching diseases
function getTopDiseases(condition, count) {
  const diseases = Object.keys(diseaseData);
  // For demo, return the condition plus some related diseases
  const related = diseases.filter(d => d !== condition).slice(0, count-1);
  return [condition, ...related];
}

// Get disease data
function getDiseaseData(diseaseName) {
  return diseaseData[diseaseName] || { symptoms: [], prevention: [] };
}

// Show disease details
function showDiseaseDetails(diseaseName, data) {
  const lang = languageSelect.value;
  const t = translations[lang];
  
  const detailsText = `
    <h3>${diseaseName}</h3>
    <h4>${t.symptoms}</h4>
    <ul>${data.symptoms.length ? data.symptoms.map(s => `<li>${s}</li>`).join('') : `<li>${t.typeSymptoms}</li>`}</ul>
    <h4>${t.prevention}</h4>
    <ul>${data.prevention.length ? data.prevention.map(p => `<li>${p}</li>`).join('') : `<li>${t.preventionTips}</li>`}</ul>
    <p>${t.note}</p>
  `;
  
  appendMessage(detailsText, 'bot');
}

// Trigger disease alert and notification
function triggerAlert(condition) {
  const alertText = `<div class="alert-bar">Alert: Potential ${condition}! Consult a doctor immediately.</div>`;
  appendMessage(alertText, 'bot');
  
  // Note: Twilio integration would require actual API credentials
  // This is just a placeholder for the implementation
  const phone = '+1234567890'; // Placeholder phone
  fetch('https://api.twilio.com/2010-04-01/Accounts/' + API_CONFIG.twilio.sid + '/Messages.json', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + btoa(API_CONFIG.twilio.sid + ':' + API_CONFIG.twilio.token),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: `To=${phone}&From=${API_CONFIG.twilio.from}&Body=Health Alert: Potential ${condition}!`
  }).catch(console.error);

  const waConnect = document.createElement('div');
  waConnect.className = 'whatsapp-connect';
  waConnect.textContent = 'Connect WhatsApp for Alerts';
  waConnect.onclick = () => {
    window.open(`https://wa.me/?text=Health Alert: Potential ${condition}!`, '_blank');
  };
  chat.appendChild(waConnect);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  updateLanguage();
});