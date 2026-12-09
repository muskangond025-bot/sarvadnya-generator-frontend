import type { Language } from "./LanguageContext";

const HINDI_WORDS: Record<string, string> = {
  "Portable": "पोर्टेबल",
  "Silent": "साइलेंट",
  "Industrial": "इंडस्ट्रियल",
  "Commercial": "कमर्शियल",
  "Standby": "स्टैंडबाय",
  "Inverter": "इन्वर्टर",
  "Generator": "जनरेटर",
  "Generators": "जनरेटर",
  "Towable": "टोवेबल",
  "Honda": "होंडा",
  "Kirloskar": "किर्लोस्कर",
  "Cummins": "कमिंस",
  "Mahindra": "महिंद्रा",
  "Powerol": "पॉवरोल",
  "Yamaha": "यामाहा",
  "Caterpillar": "कैटरपिलर",
  "Greaves": "ग्रीव्स",
  "Mid-Range": "मिड-रेंज",
  "Heavy": "हैवी",
};

const MARATHI_WORDS: Record<string, string> = {
  "Portable": "पोर्टेबल",
  "Silent": "सायलेंट",
  "Industrial": "इंडस्ट्रियल",
  "Commercial": "कमर्शियल",
  "Standby": "स्टँडबाय",
  "Inverter": "इन्व्हर्टर",
  "Generator": "जनरेटर",
  "Generators": "जनरेटर",
  "Towable": "टोवेबल",
  "Honda": "होंडा",
  "Kirloskar": "किर्लोस्कर",
  "Cummins": "कमिन्स",
  "Mahindra": "महिंद्रा",
  "Powerol": "पॉवरोल",
  "Yamaha": "यामाहा",
  "Caterpillar": "कॅटरपिलर",
  "Greaves": "ग्रीव्हज",
  "Mid-Range": "मिड-रेंज",
  "Heavy": "हेवी",
};

/**
 * Translates generator names into clean Hindi or Marathi based on current language.
 * E.g. "125 kVA Industrial Cummins Generator" -> "125 kVA इंडस्ट्रियल कमिंस जनरेटर"
 */
export function translateGeneratorName(name: string | undefined | null, lang: Language): string {
  if (!name) return "";
  if (lang === "en") return name;

  const dict = lang === "mr" ? MARATHI_WORDS : HINDI_WORDS;

  let translated = name;
  for (const [enWord, transWord] of Object.entries(dict)) {
    const reg = new RegExp(`\\b${enWord}\\b`, "gi");
    translated = translated.replace(reg, transWord);
  }

  return translated;
}

/**
 * Translates categories like "Residential", "Commercial", "Industrial", "Silent Fleet"
 */
export function translateCategoryName(category: string | undefined | null, lang: Language): string {
  if (!category) return lang === "mr" ? "सायलेंट फ्लीट" : lang === "hi" ? "साइलेंट फ्लीट" : "Silent Fleet";
  if (lang === "en") return category;
  const lower = category.toLowerCase();
  if (lower.includes("resident")) return lang === "mr" ? "रेसिडेन्शियल" : "रेसिडेंशियल";
  if (lower.includes("commercial")) return "कमर्शियल";
  if (lower.includes("industr")) return lang === "mr" ? "औद्योगिक" : "इंडस्ट्रियल";
  if (lower.includes("event")) return lang === "mr" ? "इव्हेंट्स" : "इवेंट्स";
  if (lower.includes("silent")) return lang === "mr" ? "सायलेंट फ्लीट" : "साइलेंट फ्लीट";
  if (lower.includes("construct")) return "कन्स्ट्रक्शन";
  return category;
}

/**
 * Translates generator fuel types (diesel, petrol, gas).
 */
export function translateFuelType(fuelType: string | undefined | null, lang: Language): string {
  if (!fuelType) return "";
  const lower = fuelType.toLowerCase().trim();
  if (lang === "en") {
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  if (lower.includes("diesel")) {
    return lang === "mr" ? "डिझेल" : "डीज़ल";
  }
  if (lower.includes("petrol") || lower.includes("gasoline")) {
    return "पेट्रोल";
  }
  if (lower.includes("cng") || lower.includes("lpg") || lower.includes("gas")) {
    return lang === "mr" ? "गॅस" : "गैस";
  }
  return fuelType;
}

/**
 * Translates brand names and manufacturer labels.
 */
export function translateBrandName(brand: string | undefined | null, lang: Language): string {
  if (!brand) return "";
  if (lang === "en") return brand;

  const lower = brand.toLowerCase().trim();
  if (lower.includes("yamaha")) return "यामाहा";
  if (lower.includes("honda")) return "होंडा";
  if (lower.includes("kirloskar")) return "किर्लोस्कर";
  if (lower.includes("cummins")) return lang === "mr" ? "कमिन्स" : "कमिंस";
  if (lower.includes("mahindra")) return "महिंद्रा";
  if (lower.includes("leyland") || lower.includes("ashok")) return lang === "mr" ? "अशोक लेलँड" : "अशोक लीलैंड";
  if (lower.includes("caterpillar") || lower.includes("cat")) return lang === "mr" ? "कॅटरपिलर" : "कैटरपिलर";
  if (lower.includes("greaves")) return lang === "mr" ? "ग्रीव्हज" : "ग्रीव्स";
  if (lower.includes("commercial")) return "कमर्शियल";
  if (lower.includes("residential")) return lang === "mr" ? "रेसिडेन्शियल" : "रेसिडेंशियल";
  if (lower.includes("industrial")) return lang === "mr" ? "औद्योगिक" : "इंडस्ट्रियल";
  if (lower.includes("portable")) return "पोर्टेबल";
  if (lower.includes("silent")) return lang === "mr" ? "सायलेंट" : "साइलेंट";

  return translateCategoryName(brand, lang);
}

/**
 * Translates generator descriptions into natural, polished Marathi or Hindi.
 */
export function translateGeneratorDescription(
  name: string | undefined | null,
  desc: string | undefined | null,
  lang: Language
): string {
  if (!desc) return "";
  if (lang === "en") return desc;

  const translatedName = translateGeneratorName(name, lang);

  if (lang === "mr") {
    return `${translatedName} - अखंडित वीज पुरवठ्यासाठी उच्च कार्यक्षमतेचा सायलेंट जनरेटर. औद्योगिक प्रकल्प, रुग्णालये, कार्यालये आणि विवाह सोहळ्यांसाठी अत्यंत विश्वसनीय.`;
  }

  if (lang === "hi") {
    return `${translatedName} - बिना रुकावट बिजली बैकअप के लिए दमदार साइलेंट जनरेटर। फैक्ट्रियों, अस्पतालों और बड़े आयोजनों के लिए पूरी तरह भरोसेमंद।`;
  }

  return desc;
}

/**
 * Translates generator feature titles and descriptions.
 */
export function translateGeneratorFeature(feature: string | undefined | null, lang: Language): string {
  if (!feature) return "";
  if (lang === "en") return feature;

  const mapMr: Record<string, string> = {
    "General use": "सर्वसाधारण वापरासाठी",
    "CPCB-II Silent Canopy": "CPCB-II सुपर सायलेंट कॅनोपी",
    "Zero Noise Disruption": "आवाजमुक्त कार्यप्रदर्शन",
    "Auto Start (AMF)": "ऑटो स्टार्ट (AMF सुसंगत)",
    "Remote Monitoring": "रिमोट मॉनिटरिंग सक्षम",
    "Low Fuel Consumption": "कमी इंधन वापर",
    "High Reliability": "उच्च विश्वासार्हता",
    "3 Phase Power": "थ्री फेज अखंडित वीज",
    "Safe for laptops and mobiles": "लॅपटॉप आणि मोबाईलसाठी सुरक्षित",
    "Starts automatically during power cuts": "लाईट जाताच आपोआप सुरू होणारा",
    "16 hours runtime on full tank": "फुल टँकवर 16 तास अखंड वीज",
    "Only 65dB noise level": "केवळ 65dB शांत कार्यप्रदर्शन",
    "Suitable for AC, refrigerator, TV, lights": "AC, फ्रिज, टीव्ही आणि दिव्यांसाठी योग्य",
    "Compact and portable design": "कॉम्पॅक्ट आणि सुलभ पोर्टेबल डिझाइन",
    "Quieter than normal conversation": "संवादापेक्षाही अत्यंत शांत ऑपरेशन्स",
    "Fuel-efficient eco mode": "कमी इंधन वापरणारा प्रगत इको मोड",
    "Ideal for residential areas": "निवासी भागांसाठी अत्यंत योग्य",
    "Suitable for 3-phase loads": "थ्री-फेज लोडसाठी संपूर्ण सुसंगत",
    "Industrial-grade reliability": "औद्योगिक दर्जाची सर्वोच्च विश्वसनीयता",
    "Can power lifts, ACs, and heavy equipment": "लिफ्ट, AC आणि अवजड यंत्रांसाठी सक्षम",
    "24/7 continuous operation capability": "24/7 अविरत चालण्याची पूर्ण क्षमता",
    "Suitable for factories and large facilities": "कारखाने आणि मोठ्या प्रकल्पांसाठी आदर्श",
    "Low maintenance Cummins engine": "कमी देखभालीचे मूळ कमिन्स इंजिन",
    "Can run multiple heavy machines simultaneously": "एकाच वेळी अनेक यंत्रे चालवण्यास सक्षम",
    "Hospital & data center grade reliability": "रुग्णालये आणि डेटा सेंटरसाठी प्रमाणित",
    "Ideal for large weddings and concerts": "भव्य विवाह सोहळे आणि इव्हेंट्ससाठी आदर्श",
    "Can power entire buildings": "संपूर्ण इमारतीला वीज पुरवण्यास सक्षम",
    "Forklift pockets for easy positioning": "सुलभ हालचालीसाठी फोर्कलिफ्ट पॉकेट्स",
    "Made in India - easy servicing": "मेड इन इंडिया - जलद व सुलभ सर्व्हिसिंग",
    "Can run AC, refrigerator, and lights together": "AC, फ्रिज व लाईट्स एकत्र चालवण्यास सक्षम",
    "Budget-friendly rental": "कमी खर्चातील किफायतशीर भाडेतत्वावर",
    "Suitable for small shops and homes": "लहान दुकाने आणि घरांसाठी आदर्श",
  };

  const mapHi: Record<string, string> = {
    "General use": "सामान्य काम के लिए",
    "CPCB-II Silent Canopy": "CPCB-II सुपर साइलेंट कैनोपी",
    "Zero Noise Disruption": "बिना किसी शोर के काम",
    "Auto Start (AMF)": "ऑटो स्टार्ट (AMF सपोर्ट)",
    "Remote Monitoring": "रिमोट मॉनिटरिंग सुविधा",
    "Low Fuel Consumption": "कम डीज़ल खपत",
    "High Reliability": "बहुत भरोसेमंद",
    "3 Phase Power": "थ्री फेज लगातार बिजली",
    "Safe for laptops and mobiles": "लैपटॉप और मोबाइल के लिए सुरक्षित",
    "Starts automatically during power cuts": "बिजली कटने पर तुरंत ऑटो स्टार्ट",
    "16 hours runtime on full tank": "फुल टैंक पर 16 घंटे का बैकअप",
    "Only 65dB noise level": "सिर्फ 65dB कम आवाज़",
    "Suitable for AC, refrigerator, TV, lights": "AC, फ्रिज, टीवी और लाइट्स के लिए सही",
    "Compact and portable design": "कॉम्पैक्ट व पोर्टेबल डिज़ाइन",
    "Quieter than normal conversation": "आम बातचीत से भी ज़्यादा शांत",
    "Fuel-efficient eco mode": "डीज़ल बचाने वाला इको मोड",
    "Ideal for residential areas": "रिहायशी इलाकों के लिए सबसे बढ़िया",
    "Suitable for 3-phase loads": "3-फेज लोड के लिए बिल्कुल सही",
    "Industrial-grade reliability": "इंडस्ट्रियल ग्रेड पक्का भरोसा",
    "Can power lifts, ACs, and heavy equipment": "लिफ्ट, AC और हेवी मशीनें चलाने में सक्षम",
    "24/7 continuous operation capability": "24/7 लगातार चलने की पूरी क्षमता",
    "Suitable for factories and large facilities": "फैक्ट्रियों और बड़े प्लांट्स के लिए सही",
    "Low maintenance Cummins engine": "कम मेंटेनेंस वाला कमिंस इंजन",
    "Can run multiple heavy machines simultaneously": "एक साथ कई मशीनें चलाने में सक्षम",
    "Hospital & data center grade reliability": "अस्पतालों व डेटा सेंटर्स के लिए सर्टिफाइड",
    "Ideal for large weddings and concerts": "बड़ी शादियों और कॉन्सर्ट्स के लिए सबसे बढ़िया",
    "Can power entire buildings": "पूरी बिल्डिंग को पावर देने में सक्षम",
    "Forklift pockets for easy positioning": "आसानी से उठाने के लिए फोर्कलिफ्ट पॉकेट्स",
    "Made in India - easy servicing": "मेड इन इंडिया - आसान व तुरंत सर्विसिंग",
    "Can run AC, refrigerator, and lights together": "AC, फ्रिज और लाइट्स एक साथ चलाने में सक्षम",
    "Budget-friendly rental": "किफायती बजट रेंटल",
    "Suitable for small shops and homes": "छोटी दुकानों और घरों के लिए सही",
  };

  const map = lang === "mr" ? mapMr : mapHi;
  return map[feature] || translateGeneratorName(feature, lang);
}

/**
 * Translates derived key features for generator detail page.
 */
export function getTranslatedHighlights(
  product: {
    canopy_type?: string | null;
    starting_type?: string | null;
    alternator_make?: string | null;
    cooling_system?: string | null;
    features?: Array<{ title: string; description?: string | null }>;
  },
  lang: Language
): Array<{ title: string; desc: string }> {
  if (product.features && product.features.length > 0) {
    return product.features.map((f) => ({
      title: translateGeneratorFeature(f.title, lang),
      desc: f.description
        ? lang === "mr"
          ? "उच्च गुणवत्तेची कार्यक्षमता आणि अचूक व्होल्टेज नियंत्रण."
          : lang === "hi"
            ? "बढ़िया परफॉर्मेंस और स्थिर वोल्टेज कंट्रोल।"
            : f.description
        : "",
    }));
  }

  if (lang === "mr") {
    return [
      {
        title: "ध्वनिरोधक सायलेंट कॅनोपी",
        desc: "कमी आवाजाच्या कामकाजासाठी CPCB-II प्रमाणित अकौस्टिक शील्डिंग.",
      },
      {
        title: "इलेक्ट्रिक स्टार्ट सिस्टीम",
        desc: "सुरक्षित इंटरलॉक्ससह जलद आणि खात्रीशीर इग्निशन पॅनेल.",
      },
      {
        title: `${product.alternator_make || "Stamford"} अल्टरनेटर`,
        desc: "सर्वोच्च लोड असतानाही स्थिर व सुरक्षित व्होल्टेज पुरवठा.",
      },
      {
        title: "प्रगत कूलिंग सिस्टीम",
        desc: "दीर्घकाळ स्थिर तापमानावर अविरत चालण्यासाठी विशेष डिझाइन.",
      },
    ];
  }

  if (lang === "hi") {
    return [
      {
        title: "साउंडप्रूफ साइलेंट कैनोपी",
        desc: "कम आवाज़ में चलने के लिए CPCB-II सर्टिफाइड साउंडप्रूफ बॉडी।",
      },
      {
        title: "इलेक्ट्रिक स्टार्ट सिस्टम",
        desc: "सेफ्टी इंटरलॉक के साथ तुरंत और भरोसेमंद स्टार्ट पैनल।",
      },
      {
        title: `${product.alternator_make || "Stamford"} अल्टरनेटर`,
        desc: "ज़्यादा लोड पर भी स्थिर और सुरक्षित वोल्टेज सप्लाई।",
      },
      {
        title: "बेहतर कूलिंग सिस्टम",
        desc: "लंबे समय तक बिना गर्म हुए लगातार चलने के लिए डिज़ाइन।",
      },
    ];
  }

  return [
    {
      title: `${product.canopy_type || "Silent"} Enclosure`,
      desc: "CPCB-II acoustic shielding for low-noise operation",
    },
    {
      title: product.starting_type || "Electric Start",
      desc: "Reliable quick-ignition panel with safety interlocks",
    },
    {
      title: `${product.alternator_make || "Stamford"} Alternator`,
      desc: "Stable sine wave voltage regulation under peak load",
    },
    {
      title: product.cooling_system || "Air/Water Cooled",
      desc: "Engineered for sustained ambient thermal stability",
    },
  ];
}
