
/* =========================================================
   APNA GAON — FINAL UPDATED JAVASCRIPT
========================================================= */

"use strict";

/* =========================================================
   1. DEMO DATA
========================================================= */

const villageData = {
  villageName: "भमौरी खुर्द",

  banners: [
    {
      // title: "अपना गाँव",
      // subtitle: "एक गाँव, एक पहचान, अनेक कहानियाँ।",
      image: "Categories/Apna Gaon.jpeg"
    },
    {
      // title: "गाँव की सेवाएँ",
      // subtitle: "स्थानीय सेवाओं की जानकारी एक ही जगह।",
      image: "imgs/2.jpeg"
    },
    {
      // title: "हमारा गाँव",
      // subtitle: "जुड़ें, जानें और आगे बढ़ें।",
      image: "imgs/about.png"
    }
  ],

  categories: [
    
        // 1. Construction Subcategory

    {
  id: "Construction मकान निर्माण",
  name: "मकान निर्माण एवं निर्माण सेवाएँ",
  icon: "fa-house-chimney",
  description: "मकान निर्माण, मरम्मत और कारीगरी से जुड़ी सभी सेवाएँ",
  image: "Categories/Construction.jpeg",

  subcategories: [


    {
      id: "Engineer",
      name: "Engineer नक्शा",
      image: "Construction/1.jpeg",
      detailFields: [
        { key: "mapTypes", label: "नक्शे के प्रकार", icon: "fa-map" },
        { key: "designServices", label: "डिजाइन सेवाएँ", icon: "fa-pen-ruler" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],
      providers: [
        {
          id: "p101",
          name: "डेमो सेवा प्रदाता 01",
          image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
          address: "डेमो पता, भमौरी खुर्द",
          phone: "7247835971",
          description: "नमस्कार! मकान एवं भवन निर्माण के लिए नक्शा बनाने और डिजाइन तैयार करने की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/1.jpeg",
          extraDetails: {
            mapTypes: "मकान एवं भवन के नक्शे",
            designServices: "2D एवं 3D डिजाइन",
            serviceTime: "जानकारी के लिए संपर्क करें।"
          }
        },
        {
          id: "p102",
          name: "डेमो सेवा प्रदाता 02",
          image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
          address: "डेमो पता, भमौरी खुर्द",
          phone: "7247835971",
          description: "मकान के नक्शे, डिजाइन एवं निर्माण योजना तैयार करने की अस्थायी डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/1.jpeg",
          extraDetails: {
            mapTypes: "मकान एवं दुकान के नक्शे",
            designServices: "घर का डिजाइन एवं प्लान",
            serviceTime: "पहले संपर्क करें।"
          }
        }
      ]
    },

    {
      id: "Rajmistr",
      name: "राजमिस्त्री",
      image: "Construction/2.jpeg",
      detailFields: [
        { key: "constructionWork", label: "निर्माण कार्य", icon: "fa-house" },
        { key: "otherWork", label: "अन्य कार्य", icon: "fa-hammer" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "p103",
          name: "अनिल",
          image: "construction/2.jpeg",
          address: "नाह",
          phone: "",
          description: "🙏 नमस्कार! मैं नए मकान 🧱 के निर्माण का पूरा काम करता हूँ, जैसे घर की चिनाई, किचन, सीढ़ियाँ, शौचालय, प्लास्टर आदि। मजबूत और साफ-सुथरे काम के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — पुष्टि आवश्यक।",
          detailImage: "construction/2.jpeg",
          extraDetails: {
            constructionWork: "मकान निर्माण, चिनाई एवं प्लास्टर",
            otherWork: "किचन, सीढ़ियाँ एवं शौचालय",
            serviceArea: "नाह एवं आसपास के क्षेत्र"
          }
        },
        {
          id: "p104",
          name: "अनिल",
          image: "construction/2.jpeg",
          address: "अचला नगला",
          phone: "",
          description: "🙏 नमस्कार! मैं नए 🧱 मकान के निर्माण का पूरा कार्य करता हूँ। घर की नींव से लेकर चिनाई, किचन, सीढ़ियाँ, शौचालय, प्लास्टर एवं अन्य सभी प्रकार के निर्माण कार्य किए जाते हैं। मजबूती, सफाई और अच्छी कारीगरी का विशेष ध्यान रखा जाता है। अपने मकान के निर्माण के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — पुष्टि आवश्यक।",
          detailImage: "construction/2.jpeg",
          extraDetails: {
            constructionWork: "नींव, चिनाई एवं मकान निर्माण",
            otherWork: "किचन, सीढ़ियाँ, शौचालय एवं प्लास्टर",
            serviceArea: "अचला नगला एवं आसपास के क्षेत्र"
          }
        }
      ]
    },

    {
      id: "Bricks",
      name: "ईंट-ब्लॉक",
      image: "Construction/3.jpeg",
      detailFields: [
        { key: "brickTypes", label: "ईंटों के प्रकार", icon: "fa-cubes" },
        { key: "supplyFacility", label: "सप्लाई की सुविधा", icon: "fa-truck" },
        { key: "serviceArea", label: "सप्लाई क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "Bricks01",
          name: "KPS ईंट उद्योग",
          image: "Construction/3.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "🙏 नमस्कार! हमारे यहाँ मजबूत और टिकाऊ अव्वल, दोयम एवं हर ग्रेड की पक्की ईंटें उचित रेट पर उपलब्ध हैं। मकान, दुकान एवं अन्य निर्माण कार्यों के लिए बढ़िया ईंटों की सप्लाई की जाती है। 🧱🚚 एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/3.jpeg",
          extraDetails: {
            brickTypes: "अव्वल, दोयम एवं अन्य ग्रेड की ईंटें",
            supplyFacility: "मकान एवं दुकान के लिए सप्लाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "Bricks02",
          name: "RS ईंट उद्योग",
          image: "Construction/3.jpeg",
          address: "आलमपुर चौराहा",
          phone: "7247835971",
          description: "🙏 नमस्कार! मकान 🏠 दुकान एवं अन्य निर्माण कार्यों के लिए मजबूत और बढ़िया ईंटें उपलब्ध हैं। उचित रेट पर ईंटों की सप्लाई के लिए संपर्क करें। 🧱",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/3.jpeg",
          extraDetails: {
            brickTypes: "पक्की एवं मजबूत ईंटें",
            supplyFacility: "निर्माण कार्यों के लिए सप्लाई",
            serviceArea: "आलमपुर चौराहा एवं आसपास"
          }
        },
        {
          id: "Bricks04",
          name: "BABA ईंट उद्योग",
          image: "Construction/3.jpeg",
          address: "आलमपुर",
          phone: "7247835971",
          description: "🙏 नमस्कार! हमारे यहाँ मकान, दुकान एवं अन्य भवन निर्माण के लिए अच्छी और टिकाऊ ईंटें उपलब्ध हैं। छोटी-बड़ी सभी जरूरतों के अनुसार ईंटों की व्यवस्था की जाती है। उचित मूल्य और बेहतर गुणवत्ता के लिए संपर्क करें। 🏡",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/3.jpeg",
          extraDetails: {
            brickTypes: "मकान एवं भवन निर्माण की ईंटें",
            supplyFacility: "जरूरत के अनुसार सप्लाई",
            serviceArea: "आलमपुर एवं आसपास"
          }
        },
        {
          id: "Bricks05",
          name: "ईंट उद्योग",
          image: "Construction/3.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "🙏 नमस्कार! नए मकान का निर्माण हो या किसी पुराने मकान की मरम्मत, सभी कार्यों के लिए बढ़िया ईंटें उपलब्ध हैं। उचित दाम और समय पर सप्लाई के लिए संपर्क करें। 🧱🚚 हमें सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/3.jpeg",
          extraDetails: {
            brickTypes: "पक्की निर्माण ईंटें",
            supplyFacility: "समय पर सप्लाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "cement",
      name: "बालू-सरिया एवं सीमेंट",
      image: "Construction/4.jpeg",
      detailFields: [
        { key: "constructionItems", label: "उपलब्ध निर्माण सामग्री", icon: "fa-boxes-stacked" },
        { key: "deliveryFacility", label: "डिलीवरी की सुविधा", icon: "fa-truck" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],
      providers: [
        {
          id: "cem01",
          name: "हसेले धर्म कांटा",
          image: "Construction/4.jpeg",
          address: "आलमपुर चौराहा",
          phone: "7247835971",
          description: "🙏 नमस्कार! हमारे यहाँ मकान निर्माण से जुड़ी सभी सामग्री उपलब्ध है, जैसे सीमेंट, बालू, बदरपुर, गिट्टी, सरिया एवं अन्य निर्माण सामग्री। अच्छी गुणवत्ता और उचित दाम के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/4.jpeg",
          extraDetails: {
            constructionItems: "सीमेंट, बालू, बदरपुर, गिट्टी एवं सरिया",
            deliveryFacility: "जानकारी के लिए संपर्क करें।",
            shopTime: "दुकान के समय की पुष्टि करें।"
          }
        },
        {
          id: "cem02",
          name: "सीमेंट विक्रेता 01",
          image: "Construction/4.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "सीमेंट की बिक्री एवं निर्माण कार्य के लिए सीमेंट उपलब्ध कराने की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/4.jpeg",
          extraDetails: {
            constructionItems: "सीमेंट एवं निर्माण सामग्री",
            deliveryFacility: "संपर्क करके जानकारी लें।",
            shopTime: "जानकारी के लिए संपर्क करें।"
          }
        },
        {
          id: "cem03",
          name: "सीमेंट विक्रेता 02",
          image: "Construction/4.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "विभिन्न निर्माण कार्यों के लिए सीमेंट संबंधी सेवाओं की डेमो जानकारी।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/4.jpeg",
          extraDetails: {
            constructionItems: "सीमेंट एवं अन्य निर्माण सामग्री",
            deliveryFacility: "संपर्क करके जानकारी लें।",
            shopTime: "जानकारी के लिए संपर्क करें।"
          }
        },
        {
          id: "cem04",
          name: "सीमेंट विक्रेता 03",
          image: "Construction/4.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "सीमेंट एवं निर्माण सामग्री उपलब्ध कराने की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/4.jpeg",
          extraDetails: {
            constructionItems: "सीमेंट एवं निर्माण सामग्री",
            deliveryFacility: "संपर्क करके जानकारी लें।",
            shopTime: "जानकारी के लिए संपर्क करें।"
          }
        }
      ]
    },

    {
      id: "hardware",
      name: "हार्डवेयर-पेंट",
      image: "Construction/5.jpeg",
      detailFields: [
        { key: "hardwareItems", label: "हार्डवेयर सामान", icon: "fa-screwdriver-wrench" },
        { key: "paintItems", label: "पेंट एवं रंगाई सामग्री", icon: "fa-paint-roller" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],
      providers: [
        {
          id: "har01",
          name: "शकील मशीनरी स्टोर",
          image: "Construction/5.jpeg",
          address: "आलमपुर चौराहा",
          phone: "7247835971",
          description: "हमारे यहाँ मकान निर्माण एवं मरम्मत से संबंधित सभी प्रकार का हार्डवेयर सामान उपलब्ध है। कील, पेंच, ताले, कुंडी, पाइप फिटिंग, बिजली फिटिंग, पेंट, औजार एवं घर की जरूरत का अन्य सामान उचित दाम पर मिलता है। अच्छी गुणवत्ता और सही रेट के लिए संपर्क करें। 🛠️🏠",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/5.jpeg",
          extraDetails: {
            hardwareItems: "कील, पेंच, ताले, कुंडी, पाइप फिटिंग एवं औजार",
            paintItems: "पेंट एवं रंगाई-पुताई का सामान",
            shopTime: "दुकान के समय की पुष्टि करें।"
          }
        },
        {
          id: "har02",
          name: "हार्डवेयर विक्रेता 02",
          image: "Construction/5.jpeg",
          address: "दादों",
          phone: "7247835971",
          description: "हमारे यहाँ मकान निर्माण एवं मरम्मत के लिए सभी प्रकार का हार्डवेयर सामान उपलब्ध है। सीमेंट, कील, पेंच, ताले, कुंडी, पाइप फिटिंग, बिजली फिटिंग, पेंट, पुट्टी, ब्रश, रोलर एवं रंगाई-पुताई का सभी सामान उचित दाम पर मिलता है। 🛠️🎨 अच्छी गुणवत्ता और उचित रेट के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/5.jpeg",
          extraDetails: {
            hardwareItems: "हार्डवेयर, पाइप एवं बिजली फिटिंग",
            paintItems: "पेंट, पुट्टी, ब्रश एवं रोलर",
            shopTime: "दुकान के समय की पुष्टि करें।"
          }
        },
        {
          id: "har03",
          name: "हार्डवेयर विक्रेता 03",
          image: "Construction/5.jpeg",
          address: "दादों",
          phone: "7247835971",
          description: "मकान बनाने से लेकर उसकी सजावट और मरम्मत तक का जरूरी सामान हमारे यहाँ उपलब्ध है। हार्डवेयर, पेंट, पुट्टी, डिस्टेंपर, कलर, ब्रश, रोलर, पाइप फिटिंग एवं अन्य निर्माण सामग्री की पूरी रेंज उचित दाम पर मिलती है। 🏠🎨 अपने काम के लिए जरूरी सामान लेने हेतु संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/5.jpeg",
          extraDetails: {
            hardwareItems: "हार्डवेयर एवं निर्माण सामग्री",
            paintItems: "डिस्टेंपर, कलर, पुट्टी एवं पेंट",
            shopTime: "दुकान के समय की पुष्टि करें।"
          }
        },
        {
          id: "har04",
          name: "हार्डवेयर विक्रेता 04",
          image: "Construction/5.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "हार्डवेयर और मरम्मत सामग्री उपलब्ध कराने की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/5.jpeg",
          extraDetails: {
            hardwareItems: "हार्डवेयर एवं मरम्मत सामग्री",
            paintItems: "पेंट एवं रंगाई सामग्री",
            shopTime: "जानकारी के लिए संपर्क करें।"
          }
        }
      ]
    },

    {
      id: "tiles",
      name: "टाइल्स मिस्त्री",
      image: "Construction/6.jpeg",
      detailFields: [
        { key: "tileWork", label: "टाइल्स एवं मार्बल कार्य", icon: "fa-border-all" },
        { key: "otherWork", label: "अन्य कार्य", icon: "fa-hammer" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "til01",
          name: "पंकज",
          image: "Construction/6.jpeg",
          address: "हरदोई",
          phone: "7247835971",
          description: "🙏 नमस्कार! मैं मकान के बाथरूम, किचन, फर्श एवं दीवारों पर टाइल्स और मार्बल लगाने का कार्य करता हूँ। कजारिया, सोमानी या किसी भी कंपनी की टाइल्स लगाने की सुविधा उपलब्ध है। सीढ़ियों पर ग्रेनाइट कटिंग एवं फिटिंग का काम बिल्कुल सही नाप और लेवल के साथ किया जाता है। काम की फिनिशिंग बेहतरीन और मजदूरी प्रति वर्ग फुट के हिसाब से उचित रहती है। 🏠✨ अधिक जानकारी के लिए कॉल करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/6.jpeg",
          extraDetails: {
            tileWork: "फर्श, दीवार, बाथरूम एवं किचन टाइल्स",
            otherWork: "मार्बल एवं ग्रेनाइट कटिंग-फिटिंग",
            serviceArea: "हरदोई एवं आसपास"
          }
        },
        {
          id: "til02",
          name: "टाइल्स विक्रेता 02",
          image: "Construction/6.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "घर एवं भवन निर्माण के लिए टाइल्स संबंधी डेमो जानकारी।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/6.jpeg",
          extraDetails: {
            tileWork: "फर्श एवं दीवारों की टाइल्स",
            otherWork: "बाथरूम एवं किचन फिटिंग",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "til03",
          name: "टाइल्स विक्रेता 03",
          image: "Construction/6.jpeg",
          address: "भमौरी खुर्द",
          phone: "7247835971",
          description: "विभिन्न प्रकार की टाइल्स उपलब्ध कराने की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/6.jpeg",
          extraDetails: {
            tileWork: "टाइल्स एवं मार्बल",
            otherWork: "फिटिंग एवं फिनिशिंग",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "water-tanker",
      name: "पानी टैंकर",
      image: "Construction/7.jpeg",
      detailFields: [
        { key: "tankerTypes", label: "टैंकर के प्रकार", icon: "fa-truck" },
        { key: "supplyFacility", label: "पानी सप्लाई की सुविधा", icon: "fa-droplet" },
        { key: "serviceArea", label: "सप्लाई क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "wat01",
          name: "पानी टैंकर सेवा 01",
          image: "Construction/7.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🚛 मकान निर्माण, घरेलू उपयोग एवं अन्य जरूरतों के लिए पानी के टैंकर की डेमो सेवा। टैंकर की उपलब्धता और किराये की जानकारी के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/7.jpeg",
          extraDetails: {
            tankerTypes: "पानी के टैंकर",
            supplyFacility: "जरूरत के अनुसार पानी सप्लाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "wat02",
          name: "पानी टैंकर सेवा 02",
          image: "Construction/7.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "💧 मकान निर्माण एवं घरेलू जरूरतों के लिए पानी सप्लाई की डेमो सुविधा। बुकिंग और उपलब्धता की जानकारी के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/7.jpeg",
          extraDetails: {
            tankerTypes: "पानी सप्लाई टैंकर",
            supplyFacility: "बुकिंग के अनुसार सप्लाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "linter",
      name: "लिंटर मशीन",
      image: "Construction/8.jpeg",
      detailFields: [
        { key: "machineTypes", label: "मशीन के प्रकार", icon: "fa-gears" },
        { key: "constructionWork", label: "ढलाई का कार्य", icon: "fa-house" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-calendar-check" }
      ],
      providers: [
        {
          id: "lin01",
          name: "लिंटर ठेकेदार 01",
          image: "Construction/8.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏗️ मकान, दुकान एवं अन्य भवनों की छत का लिंटर डालने के लिए मशीन उपलब्ध है। छत की ढलाई का कार्य अच्छी व्यवस्था और कुशलता के साथ किया जाता है। समय पर सेवा एवं उचित किराये के लिए संपर्क करें। अपने निर्माण कार्य को आसान और बेहतर बनाने के लिए एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/8.jpeg",
          extraDetails: {
            machineTypes: "लिंटर डालने की मशीन",
            constructionWork: "छत एवं स्लैब की ढलाई",
            bookingTime: "पहले से बुकिंग करें।"
          }
        },
        {
          id: "lin02",
          name: "लिंटर ठेकेदार 02",
          image: "Construction/8.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏗️ मकान, दुकान एवं अन्य भवनों की छत का लिंटर डालने के लिए मशीन उपलब्ध है। छत की ढलाई का कार्य अच्छी व्यवस्था और कुशलता के साथ किया जाता है। समय पर सेवा एवं उचित किराये के लिए संपर्क करें। अपने निर्माण कार्य को आसान और बेहतर बनाने के लिए एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/8.jpeg",
          extraDetails: {
            machineTypes: "लिंटर मशीन",
            constructionWork: "मकान एवं दुकान की छत ढलाई",
            bookingTime: "पहले से संपर्क करें।"
          }
        },
        {
          id: "lin03",
          name: "लिंटर ठेकेदार 03",
          image: "Construction/8.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏗️ नए मकान की छत हो या किसी भवन का लिंटर डालने का काम, हमारी मशीन से ढलाई की सुविधा उपलब्ध है। छोटे-बड़े सभी प्रकार के निर्माण कार्यों के लिए मशीन बुक कर सकते हैं। समय पर उपलब्धता और उचित किराये की जानकारी के लिए संपर्क करें। मजबूत निर्माण की शुरुआत बेहतर ढलाई से करें। 🤝",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/8.jpeg",
          extraDetails: {
            machineTypes: "लिंटर डालने की मशीन",
            constructionWork: "छत एवं भवन की ढलाई",
            bookingTime: "बुकिंग के लिए संपर्क करें।"
          }
        }
      ]
    },

    {
      id: "shuttering",
      name: "शटरिंग",
      image: "Construction/9.jpeg",
      detailFields: [
        { key: "shutteringItems", label: "शटरिंग का सामान", icon: "fa-layer-group" },
        { key: "constructionWork", label: "निर्माण कार्य", icon: "fa-building" },
        { key: "rentalFacility", label: "किराये की सुविधा", icon: "fa-handshake" }
      ],
      providers: [
        {
          id: "shu01",
          name: "शटरिंग सेवा 01",
          image: "Construction/9.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏗️ मकान, दुकान एवं अन्य भवनों की छत का लिंटर डालने के लिए शटरिंग लगाने की सुविधा उपलब्ध है। छत, बीम, कॉलम एवं अन्य निर्माण कार्यों के लिए शटरिंग का सामान उचित किराये पर उपलब्ध कराया जाता है। मजबूत और सुरक्षित ढलाई के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें। 🤝",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/9.jpeg",
          extraDetails: {
            shutteringItems: "शटरिंग प्लेट, बल्लियाँ एवं सपोर्ट",
            constructionWork: "छत, बीम एवं कॉलम",
            rentalFacility: "किराये पर सामान उपलब्ध"
          }
        },
        {
          id: "shu02",
          name: "शटरिंग सेवा 02",
          image: "Construction/9.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏠 मकान की छत, बीम, कॉलम एवं लिंटर की ढलाई के लिए शटरिंग का पूरा सामान उपलब्ध है। जरूरत के अनुसार शटरिंग लगाने एवं किराये पर सामान देने की सुविधा मिलती है। मजबूत सपोर्ट, सही व्यवस्था और उचित किराये के लिए संपर्क करें। 🏗️ एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/9.jpeg",
          extraDetails: {
            shutteringItems: "शटरिंग प्लेट एवं सपोर्ट",
            constructionWork: "छत, बीम, कॉलम एवं लिंटर",
            rentalFacility: "जरूरत के अनुसार किराये पर"
          }
        },
        {
          id: "shu03",
          name: "शटरिंग सेवा 03",
          image: "Construction/9.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏗️ मकान एवं भवन निर्माण के लिए छत, लिंटर, बीम और कॉलम की शटरिंग का सामान उपलब्ध है। छोटे-बड़े सभी प्रकार के निर्माण कार्यों के लिए जरूरत के अनुसार शटरिंग की व्यवस्था की जाती है। उचित किराये और बेहतर सुविधा के लिए संपर्क करें। 🤝 एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/9.jpeg",
          extraDetails: {
            shutteringItems: "छत, स्लैब एवं कॉलम शटरिंग",
            constructionWork: "भवन एवं मकान निर्माण",
            rentalFacility: "किराये की सुविधा के लिए संपर्क करें।"
          }
        },
        {
          id: "shu04",
          name: "शटरिंग सेवा 04",
          image: "Construction/9.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏗️ मकान, दुकान एवं अन्य भवनों की छत का लिंटर डालने के लिए शटरिंग लगाने की सुविधा उपलब्ध है। छत, बीम, कॉलम एवं अन्य निर्माण कार्यों के लिए शटरिंग का सामान उचित किराये पर उपलब्ध कराया जाता है। मजबूत और सुरक्षित ढलाई के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें। 🤝",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/9.jpeg",
          extraDetails: {
            shutteringItems: "शटरिंग प्लेट एवं सपोर्ट",
            constructionWork: "छत एवं कॉलम की ढलाई",
            rentalFacility: "किराये पर सामान उपलब्ध"
          }
        }
      ]
    },

    {
      id: "electrician",
      name: "इलेक्ट्रीशियन",
      image: "Construction/10.jpeg",
      detailFields: [
        { key: "electricalWork", label: "बिजली के कार्य", icon: "fa-bolt" },
        { key: "fittingServices", label: "फिटिंग सेवाएँ", icon: "fa-plug" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "ele01",
          name: "इलेक्ट्रीशियन सेवा 01",
          image: "Construction/10.jpeg",
          address: "दादों",
          phone: "",
          description: "⚡ मकान, दुकान एवं अन्य भवनों में बिजली फिटिंग का पूरा कार्य किया जाता है। नई वायरिंग, स्विच, बोर्ड, पंखे, लाइट, इन्वर्टर फिटिंग एवं बिजली से जुड़ी सभी प्रकार की मरम्मत की सुविधा उपलब्ध है। सुरक्षित और साफ-सुथरे काम के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/10.jpeg",
          extraDetails: {
            electricalWork: "नई वायरिंग एवं बिजली मरम्मत",
            fittingServices: "पंखे, लाइट, स्विच एवं इन्वर्टर",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "ele02",
          name: "इलेक्ट्रीशियन सेवा 02",
          image: "Construction/10.jpeg",
          address: "दादों",
          phone: "",
          description: "⚡ घर की नई वायरिंग करवानी हो या पुरानी बिजली फिटिंग की मरम्मत, सभी प्रकार के इलेक्ट्रिकल कार्य किए जाते हैं। पंखे, कूलर, लाइट, स्विच, बोर्ड, MCB एवं मीटर फिटिंग का काम भी किया जाता है। सही कनेक्शन, साफ-सुथरी फिटिंग और उचित मजदूरी के लिए संपर्क करें। 🏠 एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/10.jpeg",
          extraDetails: {
            electricalWork: "वायरिंग, मीटर एवं बिजली मरम्मत",
            fittingServices: "MCB, पंखे, कूलर एवं लाइट",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "ele03",
          name: "इलेक्ट्रीशियन सेवा 03",
          image: "Construction/10.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "⚡ घर, दुकान एवं खेतों में बिजली से जुड़े सभी प्रकार के कार्य किए जाते हैं। नई इलेक्ट्रिक वायरिंग, पंखे-लाइट लगाना, स्विच-बोर्ड फिटिंग, शॉर्ट सर्किट की समस्या एवं पुरानी वायरिंग की मरम्मत की सुविधा उपलब्ध है। काम में सुरक्षा और सफाई का विशेष ध्यान रखा जाता है। उचित रेट पर सेवा के लिए संपर्क करें। 🔧🏠",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/10.jpeg",
          extraDetails: {
            electricalWork: "वायरिंग एवं शॉर्ट सर्किट मरम्मत",
            fittingServices: "स्विच-बोर्ड, पंखे एवं लाइट",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "ele04",
          name: "इलेक्ट्रीशियन सेवा 04",
          image: "Construction/10.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "⚡ मकान, दुकान एवं अन्य भवनों में बिजली फिटिंग का पूरा कार्य किया जाता है। नई वायरिंग, स्विच, बोर्ड, पंखे, लाइट, इन्वर्टर फिटिंग एवं बिजली से जुड़ी सभी प्रकार की मरम्मत की सुविधा उपलब्ध है। सुरक्षित और साफ-सुथरे काम के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/10.jpeg",
          extraDetails: {
            electricalWork: "बिजली फिटिंग एवं मरम्मत",
            fittingServices: "पंखे, लाइट, स्विच एवं बोर्ड",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "plumber",
      name: "नल मिस्त्री",
      image: "Construction/11.jpeg",
      detailFields: [
        { key: "plumbingWork", label: "प्लंबिंग कार्य", icon: "fa-faucet" },
        { key: "fittingServices", label: "फिटिंग सेवाएँ", icon: "fa-wrench" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "plu01",
          name: "प्लंबर 01",
          image: "Construction/11.jpeg",
          address: "दादों",
          phone: "",
          description: "🚰 घर, दुकान एवं भवनों में पानी की पाइपलाइन, नल, टोंटी, टंकी, वॉशबेसिन, बाथरूम एवं किचन की फिटिंग का कार्य किया जाता है। पाइप लीकेज, पानी की टंकी कनेक्शन और पुरानी फिटिंग की मरम्मत की सुविधा भी उपलब्ध है। साफ-सुथरे काम और उचित मजदूरी के लिए संपर्क करें। 🛠️🏠 एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/11.jpeg",
          extraDetails: {
            plumbingWork: "पाइपलाइन एवं लीकेज मरम्मत",
            fittingServices: "नल, टोंटी, टंकी एवं वॉशबेसिन",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "plu02",
          name: "प्लंबर 02",
          image: "Construction/11.jpeg",
          address: "दादों",
          phone: "",
          description: "🚿 मकान के बाथरूम, किचन एवं अन्य स्थानों पर पानी की फिटिंग और प्लंबिंग का पूरा काम किया जाता है। नई पाइपलाइन डालना, नल-टोंटी लगाना, पानी की टंकी फिट करना, लीकेज ठीक करना, कमोड, वॉशबेसिन एवं शॉवर लगाने की सुविधा उपलब्ध है। हर काम सही तरीके और अच्छी फिनिशिंग के साथ किया जाता है। उचित रेट पर सेवा के लिए संपर्क करें। 🔧🤝",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/11.jpeg",
          extraDetails: {
            plumbingWork: "नई पाइपलाइन एवं मरम्मत",
            fittingServices: "कमोड, शॉवर एवं वॉशबेसिन",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "plu03",
          name: "प्लंबर 03",
          image: "Construction/11.jpeg",
          address: "दादों",
          phone: "",
          description: "🚰 घर बनवाते समय या पुरानी पाइपलाइन की मरम्मत के लिए सभी प्रकार की प्लंबिंग सेवाएँ उपलब्ध हैं। पानी की लाइन बिछाना, बाथरूम और किचन की फिटिंग, नल, टोंटी, शॉवर, कमोड, वॉशबेसिन एवं पानी की टंकी का कनेक्शन आदि कार्य किए जाते हैं। काम में मजबूती, सफाई और सही फिटिंग का पूरा ध्यान रखा जाता है। 🛠️ उचित मजदूरी के लिए संपर्क करें",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/11.jpeg",
          extraDetails: {
            plumbingWork: "पानी की लाइन एवं पाइप मरम्मत",
            fittingServices: "बाथरूम एवं किचन फिटिंग",
            serviceArea: "दादों एवं आसपास"
          }
        }
      ]
    },

    {
      id: "painter",
      name: "पेंटर",
      image: "Construction/12.jpeg",
      detailFields: [
        { key: "paintingWork", label: "पेंटिंग कार्य", icon: "fa-paint-roller" },
        { key: "paintTypes", label: "पेंट के प्रकार", icon: "fa-palette" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "pai01",
          name: "लल्ला",
          image: "Construction/12.jpeg",
          address: "दादों",
          phone: "",
          description: "🙏 नमस्कार! घर, दुकान एवं अन्य स्थानों पर पेंटिंग और रंगाई-पुताई का कार्य किया जाता है। दीवारों पर पुट्टी, प्राइमर, डिस्टेंपर, इमल्शन एवं डिजाइनर पेंट लगाने की सुविधा उपलब्ध है। पुराने पेंट की मरम्मत और नए मकान की शानदार फिनिशिंग का विशेष ध्यान रखा जाता है। 🎨🏠 उचित मजदूरी और अच्छी कारीगरी के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/12.jpeg",
          extraDetails: {
            paintingWork: "मकान एवं दुकान की रंगाई-पुताई",
            paintTypes: "पुट्टी, प्राइमर, डिस्टेंपर एवं इमल्शन",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "pai02",
          name: "शान मोहम्मद",
          image: "Construction/12.jpeg",
          address: "दादों",
          phone: "",
          description: "🎨 नमस्कार! मकान की अंदरूनी और बाहरी दीवारों की रंगाई-पुताई, पुट्टी, वॉल पेंटिंग एवं आकर्षक डिजाइन बनाने का कार्य किया जाता है। नए मकान से लेकर पुराने घर की पेंटिंग तक सभी काम आपकी पसंद और जरूरत के अनुसार किए जाते हैं। साफ-सुथरा काम, सुंदर फिनिशिंग और उचित रेट के लिए संपर्क करें। 🏡🤝",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/12.jpeg",
          extraDetails: {
            paintingWork: "अंदरूनी एवं बाहरी पेंटिंग",
            paintTypes: "वॉल पेंट एवं डिजाइनर कलर",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "pai03",
          name: "पेंटर 03",
          image: "Construction/12.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! घर, दुकान एवं कमर्शियल बिल्डिंग की पेंटिंग का कार्य अनुभवी कारीगरी के साथ किया जाता है। वॉल पुट्टी, कलर, टेक्सचर डिजाइन, सीलिंग पेंटिंग और बाहरी दीवारों की रंगाई की सुविधा उपलब्ध है। आपकी पसंद के रंग और डिजाइन के अनुसार बेहतरीन लुक देने का प्रयास किया जाता है। 🎨✨ काम करवाने के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/12.jpeg",
          extraDetails: {
            paintingWork: "बिल्डिंग एवं सीलिंग पेंटिंग",
            paintTypes: "टेक्सचर एवं डिजाइनर पेंट",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "pai04",
          name: "पेंटर 04",
          image: "Construction/12.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🏠 नमस्कार! मकान की पूरी रंगाई-पुताई से लेकर एक कमरे की पेंटिंग तक सभी प्रकार के कार्य किए जाते हैं। दीवारों की घिसाई, पुट्टी, प्राइमर, रंगाई और नए डिजाइन बनाने का काम किया जाता है। काम की मजबूती, सफाई और सुंदर फिनिशिंग का पूरा ध्यान रखा जाता है। 🎨 उचित रेट पर सेवा के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/12.jpeg",
          extraDetails: {
            paintingWork: "कमरे एवं मकान की पेंटिंग",
            paintTypes: "पुट्टी, प्राइमर एवं रंग",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "carpenter",
      name: "बढ़ई",
      image: "Construction/13.jpeg",
      detailFields: [
        { key: "woodWork", label: "लकड़ी के कार्य", icon: "fa-hammer" },
        { key: "furnitureWork", label: "फर्नीचर के कार्य", icon: "fa-couch" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "car01",
          name: "सद्दाम",
          image: "Construction/13.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🪚 नमस्कार! लकड़ी से जुड़े सभी प्रकार के काम किए जाते हैं। दरवाजे, खिड़कियाँ, चौखट, अलमारी, पलंग, मेज, कुर्सी एवं फर्नीचर बनाने और मरम्मत करने की सुविधा उपलब्ध है। घर की जरूरत के अनुसार हर छोटा-बड़ा काम अच्छी कारीगरी और साफ-सुथरी फिनिशिंग के साथ किया जाता है। उचित मजदूरी के लिए संपर्क करें। 🪵 एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/13.jpeg",
          extraDetails: {
            woodWork: "दरवाजे, खिड़कियाँ एवं चौखट",
            furnitureWork: "अलमारी, पलंग, मेज एवं कुर्सी",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "car02",
          name: "बढ़ई 06",
          image: "Construction/13.jpeg",
          address: "दादों",
          phone: "",
          description: "🪚 लकड़ी एवं फर्नीचर से संबंधित सभी प्रकार के कार्य आधुनिक डिजाइन और बेहतरीन कारीगरी के साथ किए जाते हैं। दरवाजे, खिड़कियाँ, चौखट, मॉड्यूलर किचन, अलमारी, बेड, सोफा एवं कस्टम फर्नीचर बनाने और फिटिंग का कार्य भी किया जाता है। हर काम में मजबूती, सही नाप और शानदार फिनिशिंग का विशेष ध्यान रखा जाता है। 🪵 अपने पसंदीदा डिजाइन में काम करवाने के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/13.jpeg",
          extraDetails: {
            woodWork: "मॉड्यूलर किचन एवं लकड़ी फिटिंग",
            furnitureWork: "बेड, सोफा एवं कस्टम फर्नीचर",
            serviceArea: "दादों एवं आसपास"
          }
        }
      ]
    },

    {
      id: "labour",
      name: "मजदूर",
      image: "Construction/14.jpeg",
      detailFields: [
        { key: "labourWork", label: "मजदूरी के कार्य", icon: "fa-person-digging" },
        { key: "agricultureWork", label: "खेती से जुड़े कार्य", icon: "fa-tractor" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "lab01",
          name: "बाबू",
          image: "Construction/14.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं मकान निर्माण, खुदाई, ईंट-सीमेंट एवं अन्य मजदूरी के काम करता हूँ। इसके साथ ही खेतों में जुताई, बुवाई, निराई-गुड़ाई, फसल कटाई एवं खेती-बाड़ी से जुड़े अन्य कार्य भी करता हूँ। 💪🌾 पूरी मेहनत और जिम्मेदारी के साथ काम करने के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/14.jpeg",
          extraDetails: {
            labourWork: "मकान निर्माण एवं खुदाई",
            agricultureWork: "जुताई, बुवाई एवं फसल कटाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "lab02",
          name: "सुधीर",
          image: "Construction/14.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं खेती-बाड़ी और मकान निर्माण से जुड़े मजदूरी के सभी प्रकार के काम करता हूँ। खेतों में फसल की बुवाई, कटाई, निराई-गुड़ाई एवं अन्य कृषि कार्यों के साथ मकान की चिनाई, खुदाई, लिंटर और सामान ढुलाई का काम भी करता हूँ। 🌾🏗️ मेहनत और लगन से उचित मजदूरी पर काम करने के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/14.jpeg",
          extraDetails: {
            labourWork: "चिनाई, खुदाई एवं सामान ढुलाई",
            agricultureWork: "बुवाई, कटाई एवं निराई-गुड़ाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "lab03",
          name: "मजदूर समूह 03",
          image: "Construction/14.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं खेतों और मकान दोनों जगह मजदूरी का काम करता हूँ। खेती में बुवाई, फसल कटाई, निराई-गुड़ाई, खेत की सफाई एवं अन्य कृषि कार्य करता हूँ। साथ ही मकान निर्माण, खुदाई, ईंट-सीमेंट और अन्य मेहनत-मजदूरी के काम भी पूरी जिम्मेदारी से करता हूँ। 🌾💪 काम की जरूरत होने पर संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/14.jpeg",
          extraDetails: {
            labourWork: "निर्माण एवं सामान्य मजदूरी",
            agricultureWork: "खेत की सफाई एवं फसल कटाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "lab04",
          name: "मजदूर समूह 04",
          image: "Construction/14.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं खेती-बाड़ी से लेकर मकान निर्माण तक हर तरह के मेहनत-मजदूरी के कार्य करता हूँ। खेतों में बुवाई, कटाई, फसल की देखभाल, निराई-गुड़ाई तथा मकान में खुदाई, चिनाई, लिंटर एवं अन्य मजदूरी का काम उपलब्ध है। 🌾🏠 पूरी लगन और ईमानदारी से काम करता हूँ। जरूरत पड़ने पर संपर्क करें, एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/14.jpeg",
          extraDetails: {
            labourWork: "खुदाई, चिनाई एवं लिंटर मजदूरी",
            agricultureWork: "बुवाई, कटाई एवं फसल देखभाल",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "lab05",
          name: "मजदूर समूह 05",
          image: "Construction/14.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं खेती और निर्माण कार्यों से संबंधित मजदूरी का काम करता हूँ। खेतों में फसल बोने, काटने, खेत की सफाई एवं अन्य कृषि कार्यों के साथ मकान बनाने, मिट्टी की खुदाई, ईंट लगाने और सामान उठाने जैसे काम भी करता हूँ। 🌾🏗️ हर काम मेहनत और जिम्मेदारी से करता हूँ। उचित मजदूरी पर काम करवाने के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/14.jpeg",
          extraDetails: {
            labourWork: "मकान निर्माण एवं सामान ढुलाई",
            agricultureWork: "फसल बुवाई एवं कटाई",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "glass-aluminium",
      name: "ग्लास एवं एल्युमिनियम",
      image: "Construction/15.jpeg",
      detailFields: [
        { key: "glassWork", label: "ग्लास के कार्य", icon: "fa-window-maximize" },
        { key: "aluminiumWork", label: "एल्युमिनियम के कार्य", icon: "fa-border-all" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "gla01",
          name: "ग्लास एवं एल्युमिनियम सेवा 01",
          image: "Construction/15.jpeg",
          address: "दादों",
          phone: "",
          description: "🙏 नमस्कार! मैं शीशे से जुड़े सभी प्रकार के काम करता हूँ। घर, दुकान एवं अन्य जगहों पर शीशे लगाना, खिड़की-दरवाजों में ग्लास फिटिंग, मिरर लगाना और पुराने शीशे बदलने का कार्य करता हूँ। सही नाप और साफ-सुथरी फिटिंग के साथ पूरी मेहनत से काम करता हूँ। 🪟✨ काम करवाने के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/15.jpeg",
          extraDetails: {
            glassWork: "शीशे, मिरर एवं ग्लास फिटिंग",
            aluminiumWork: "एल्युमिनियम फिटिंग की जानकारी लें।",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "gla02",
          name: "ग्लास एवं एल्युमिनियम सेवा 02",
          image: "Construction/15.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं घरों, दुकानों एवं अन्य भवनों में शीशे लगाने और फिटिंग का काम करता हूँ। खिड़की, दरवाजे, शोकेस, मिरर एवं ग्लास पार्टिशन से जुड़े कार्य भी करता हूँ। पुराने शीशे बदलने और जरूरत के अनुसार नए शीशे तैयार करने की सुविधा भी उपलब्ध है। 🪟 मेहनत और सफाई से काम करने के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/15.jpeg",
          extraDetails: {
            glassWork: "शोकेस, मिरर एवं ग्लास पार्टिशन",
            aluminiumWork: "एल्युमिनियम खिड़की एवं दरवाजे",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "gla03",
          name: "ग्लास एवं एल्युमिनियम सेवा 05",
          image: "Construction/15.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "🙏 नमस्कार! मैं शीशे की कटिंग, फिटिंग एवं लगाने का कार्य करता हूँ। घरों और दुकानों के लिए खिड़की के शीशे, दरवाजों के ग्लास, बड़े मिरर, फैंसी शीशे और अन्य ग्लास वर्क का काम उपलब्ध है। सही माप और अच्छी फिनिशिंग के साथ काम किया जाता है। 🪟✨ जरूरत पड़ने पर संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/15.jpeg",
          extraDetails: {
            glassWork: "ग्लास कटिंग एवं फिटिंग",
            aluminiumWork: "एल्युमिनियम से संबंधित कार्य",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "pop-pvc",
      name: "POP एवं PVC सीलिंग",
      image: "Construction/16.jpeg",
      detailFields: [
        { key: "ceilingWork", label: "सीलिंग के कार्य", icon: "fa-house" },
        { key: "designTypes", label: "डिजाइन के प्रकार", icon: "fa-palette" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "pop01",
          name: "लल्ला",
          image: "Construction/16.jpeg",
          address: "दादों",
          phone: "",
          description: "🙏 नमस्कार! मैं घरों, दुकानों एवं अन्य भवनों में POP से जुड़े सभी प्रकार के कार्य करता हूँ। छत की POP डिजाइन, दीवारों की सजावट, फॉल्स सीलिंग, कॉर्नर डिजाइन एवं आकर्षक डेकोरेटिव पैटर्न बनाने का काम करता हूँ। आपकी पसंद के अनुसार सुंदर डिजाइन और बेहतरीन फिनिशिंग के साथ काम किया जाता है। 🏠✨ उचित रेट पर काम करवाने के लिए संपर्क करें। एक बार सेवा का अवसर अवश्य दें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/16.jpeg",
          extraDetails: {
            ceilingWork: "POP एवं फॉल्स सीलिंग",
            designTypes: "कॉर्नर एवं डेकोरेटिव डिजाइन",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "pop02",
          name: "शान मोहम्मद",
          image: "Construction/16.jpeg",
          address: "दादों",
          phone: "",
          description: "🙏 नमस्कार! मैं मकान की छत और दीवारों पर POP का काम करता हूँ। अलग-अलग डिजाइन की फॉल्स सीलिंग, छत की सजावट, LED लाइट के लिए डिजाइन, बॉर्डर एवं आकर्षक POP पैटर्न तैयार करता हूँ। हर काम में सही नाप, सुंदर डिजाइन और बेहतरीन फिनिशिंग का ध्यान रखा जाता है। 🏠💡 अपने घर को नया और शानदार लुक देने के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/16.jpeg",
          extraDetails: {
            ceilingWork: "फॉल्स सीलिंग एवं छत सजावट",
            designTypes: "LED एवं बॉर्डर डिजाइन",
            serviceArea: "दादों एवं आसपास"
          }
        },
        {
          id: "pop03",
          name: "पीओपी एवं पीवीसी सेवा 03",
          image: "Construction/16.jpeg",
          address: "दादों",
          phone: "",
          description: "🙏 नमस्कार! मैं घरों एवं दुकानों में POP डिजाइन और सजावट का कार्य करता हूँ। छत पर आकर्षक डिजाइन, जिप्सम फॉल्स सीलिंग, दीवारों पर POP वर्क, डिजाइनर बॉर्डर और लाइट फिटिंग के अनुसार छत की सजावट की जाती है। आपकी पसंद और कमरे की बनावट के अनुसार सुंदर डिजाइन तैयार किए जाते हैं। ✨🏡 अच्छी कारीगरी और शानदार फिनिशिंग के लिए संपर्क करें।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/16.jpeg",
          extraDetails: {
            ceilingWork: "जिप्सम एवं POP फॉल्स सीलिंग",
            designTypes: "डिजाइनर बॉर्डर एवं लाइट डिजाइन",
            serviceArea: "दादों एवं आसपास"
          }
        }
      ]
    },

    {
      id: "welding",
      name: "वेल्डिंग",
      image: "Construction/17.jpeg",
      detailFields: [
        { key: "weldingWork", label: "वेल्डिंग के कार्य", icon: "fa-fire" },
        { key: "ironItems", label: "लोहे के सामान", icon: "fa-industry" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "wel01",
          name: "वेल्डिंग कारीगर 01",
          image: "imgs/1.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "लोहे के गेट, ग्रिल एवं अन्य सामान की वेल्डिंग की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/17.jpeg",
          extraDetails: {
            weldingWork: "गेट एवं ग्रिल वेल्डिंग",
            ironItems: "लोहे के गेट एवं ग्रिल",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "wel02",
          name: "वेल्डिंग कारीगर 02",
          image: "imgs/2.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "लोहे के दरवाजे एवं रेलिंग बनाने की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/17.jpeg",
          extraDetails: {
            weldingWork: "दरवाजे एवं रेलिंग निर्माण",
            ironItems: "लोहे के दरवाजे एवं रेलिंग",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "wel03",
          name: "वेल्डिंग कारीगर 03",
          image: "imgs/3.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "लोहे की मरम्मत एवं वेल्डिंग कार्य की डेमो जानकारी।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/17.jpeg",
          extraDetails: {
            weldingWork: "लोहे की मरम्मत एवं वेल्डिंग",
            ironItems: "लोहे के सामान",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "wel04",
          name: "वेल्डिंग कारीगर 04",
          image: "imgs/1.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "गेट, ग्रिल एवं शेड निर्माण की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/17.jpeg",
          extraDetails: {
            weldingWork: "गेट, ग्रिल एवं शेड निर्माण",
            ironItems: "लोहे के शेड एवं फ्रेम",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "wel05",
          name: "वेल्डिंग कारीगर 05",
          image: "imgs/2.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "स्थानीय वेल्डिंग कारीगर की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/17.jpeg",
          extraDetails: {
            weldingWork: "वेल्डिंग एवं मरम्मत",
            ironItems: "लोहे के घरेलू सामान",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "rcc-tank",
      name: "RCC पानी टंकी",
      image: "Construction/18.jpeg",
      detailFields: [
        { key: "tankTypes", label: "टंकी के प्रकार", icon: "fa-database" },
        { key: "constructionWork", label: "निर्माण कार्य", icon: "fa-house" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "rcc01",
          name: "आरसीसी टैंक सेवा 01",
          image: "imgs/1.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "पानी की टंकी के निर्माण से संबंधित डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/18.jpeg",
          extraDetails: {
            tankTypes: "आरसीसी पानी की टंकी",
            constructionWork: "टंकी निर्माण",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "rcc02",
          name: "आरसीसी टैंक सेवा 02",
          image: "imgs/2.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "आरसीसी टैंक निर्माण एवं मरम्मत की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/18.jpeg",
          extraDetails: {
            tankTypes: "आरसीसी पानी की टंकी",
            constructionWork: "निर्माण एवं मरम्मत",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "rcc03",
          name: "आरसीसी टैंक सेवा 03",
          image: "imgs/3.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "छत एवं जमीन पर पानी की टंकी बनाने की डेमो जानकारी।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/18.jpeg",
          extraDetails: {
            tankTypes: "छत एवं जमीन की टंकी",
            constructionWork: "टंकी निर्माण",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "rcc04",
          name: "आरसीसी टैंक सेवा 04",
          image: "imgs/1.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "आरसीसी टैंक की ढलाई एवं निर्माण कार्य की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/18.jpeg",
          extraDetails: {
            tankTypes: "आरसीसी टैंक",
            constructionWork: "ढलाई एवं निर्माण",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "rcc05",
          name: "आरसीसी टैंक सेवा 05",
          image: "imgs/2.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "स्थानीय आरसीसी टैंक सेवा की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/18.jpeg",
          extraDetails: {
            tankTypes: "आरसीसी पानी की टंकी",
            constructionWork: "निर्माण एवं मरम्मत",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    },

    {
      id: "tin-shed",
      name: "टीन शेड",
      image: "Construction/19.jpeg",
      detailFields: [
        { key: "shedTypes", label: "शेड के प्रकार", icon: "fa-warehouse" },
        { key: "constructionWork", label: "निर्माण कार्य", icon: "fa-hammer" },
        { key: "serviceArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" }
      ],
      providers: [
        {
          id: "tin01",
          name: "टीन शेड सेवा 01",
          image: "imgs/1.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "घर एवं दुकानों के लिए टीन शेड लगाने की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/19.jpeg",
          extraDetails: {
            shedTypes: "घर एवं दुकान के टीन शेड",
            constructionWork: "टीन शेड लगाना",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "tin02",
          name: "टीन शेड सेवा 02",
          image: "imgs/2.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "लोहे के फ्रेम एवं टीन शेड निर्माण की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/19.jpeg",
          extraDetails: {
            shedTypes: "लोहे के फ्रेम वाले शेड",
            constructionWork: "फ्रेम एवं शेड निर्माण",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "tin03",
          name: "टीन शेड सेवा 03",
          image: "imgs/3.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "पशुशाला एवं अन्य स्थानों पर टीन शेड लगाने की डेमो जानकारी।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/19.jpeg",
          extraDetails: {
            shedTypes: "पशुशाला एवं अन्य शेड",
            constructionWork: "टीन शेड लगाना",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "tin04",
          name: "टीन शेड सेवा 04",
          image: "imgs/1.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "टीन शेड की मरम्मत एवं निर्माण की डेमो सेवा।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/19.jpeg",
          extraDetails: {
            shedTypes: "टीन शेड एवं लोहे के फ्रेम",
            constructionWork: "मरम्मत एवं निर्माण",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        },
        {
          id: "tin05",
          name: "टीन शेड सेवा 05",
          image: "imgs/2.jpeg",
          address: "भमौरी खुर्द",
          phone: "",
          description: "स्थानीय टीन शेड सेवा की डेमो प्रोफाइल।",
          availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।",
          detailImage: "Construction/19.jpeg",
          extraDetails: {
            shedTypes: "टीन शेड",
            constructionWork: "शेड निर्माण",
            serviceArea: "भमौरी खुर्द एवं आसपास"
          }
        }
      ]
    }

  ]
},  
/* =========================================================
  2.  EDUCATION — शिक्षा एवं प्रशिक्षण
========================================================= */

{
  id: "Education शिक्षा",
  name: "शिक्षा एवं प्रशिक्षण",
  icon: "fa-graduation-cap",
  description: "शिक्षा, पढ़ाई और विभिन्न प्रशिक्षण सेवाओं से जुड़ी जानकारी",
  image: "Categories/education.png",

  subcategories: [

    {
      id: "Coaching",
      name: "Coaching कोचिंग",
      image: "education/1.jpeg",

      detailFields: [
        { key: "subjects", label: "पढ़ाए जाने वाले विषय", icon: "fa-book-open" },
        { key: "classes", label: "कक्षाएँ", icon: "fa-graduation-cap" },
        { key: "coachingTime", label: "कोचिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p201", "Aman Yadav", "यह शिक्षा श्रेणी की डेमो प्रोफाइल है। विषय, कक्षा और पढ़ाने के अनुभव की जानकारी यहाँ जोड़ें।", "", "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80", "डेमो पता, भमौरी खुर्द", "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80", "डेमो जानकारी — पुष्टि आवश्यक।", "गणित, विज्ञान एवं अन्य विषय", "कक्षा 6 से 12", "समय की पुष्टि करें"],
        ["p202", "Ram", "यह अस्थायी शिक्षक प्रोफाइल है। वास्तविक नाम, विषय और संपर्क विवरण बाद में बदलें।", "", "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80", "डेमो पता, भमौरी खुर्द", "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80", "डेमो जानकारी — पुष्टि आवश्यक।", "हिंदी, अंग्रेजी एवं अन्य विषय", "कक्षा 1 से 10", "समय की पुष्टि करें"]
      ]
    },

    {
      id: "College",
      name: "College कॉलेज",
      image: "education/2.jpeg",

      detailFields: [
        { key: "courses", label: "उपलब्ध कोर्स", icon: "fa-book" },
        { key: "collegeFacilities", label: "कॉलेज सुविधाएँ", icon: "fa-building-columns" },
        { key: "admissionTime", label: "प्रवेश संबंधी समय", icon: "fa-clock" }
      ],

      providers: [
        ["p203", "डेमो कंप्यूटर प्रशिक्षक", "कंप्यूटर शिक्षा से जुड़ी डेमो जानकारी। कोर्स और प्रशिक्षण का विवरण बाद में जोड़ें।", "", "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=600&q=80", "डेमो पता, भमौरी खुर्द", "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=600&q=80", "डेमो जानकारी — पुष्टि आवश्यक।", "कंप्यूटर एवं सामान्य कोर्स", "कंप्यूटर प्रशिक्षण", "प्रवेश समय की पुष्टि करें"],
        ["p204", "डेमो कॉलेज 02", "कॉलेज में पढ़ाई और प्रवेश संबंधी डेमो जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "स्नातक एवं अन्य कोर्स", "लाइब्रेरी एवं पढ़ाई की सुविधा", "प्रवेश समय की पुष्टि करें"]
      ]
    },

    {
      id: "School",
      name: "School स्कूल",
      image: "education/3.jpeg",

      detailFields: [
        { key: "schoolClasses", label: "कक्षाएँ", icon: "fa-school" },
        { key: "schoolFacilities", label: "स्कूल की सुविधाएँ", icon: "fa-book-open" },
        { key: "schoolTime", label: "स्कूल का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p205", "डेमो स्कूल 01", "बच्चों की प्रारंभिक एवं माध्यमिक शिक्षा से जुड़ी जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "कक्षा 1 से 8", "पढ़ाई एवं खेलकूद", "सुबह का समय — पुष्टि करें"],
        ["p206", "डेमो स्कूल 02", "स्कूली शिक्षा और बच्चों के सर्वांगीण विकास की जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "कक्षा 1 से 12", "शिक्षा एवं अन्य गतिविधियाँ", "समय की पुष्टि करें"]
      ]
    },

    {
      id: "Home Tutor",
      name: "Home Tutor होम ट्यूटर",
      image: "education/4.jpeg",

      detailFields: [
        { key: "tutorSubjects", label: "पढ़ाए जाने वाले विषय", icon: "fa-book-open" },
        { key: "tutorClasses", label: "कक्षाएँ", icon: "fa-graduation-cap" },
        { key: "tutorArea", label: "पढ़ाने का क्षेत्र", icon: "fa-location-dot" }
      ],

      providers: [
        ["p207", "डेमो होम ट्यूटर 01", "घर पर जाकर बच्चों को पढ़ाने की डेमो सुविधा।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "गणित एवं विज्ञान", "कक्षा 1 से 10", "घर पर पढ़ाने की सुविधा"],
        ["p208", "डेमो होम ट्यूटर 02", "बच्चों की पढ़ाई और होमवर्क में सहायता।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "हिंदी एवं अंग्रेजी", "कक्षा 1 से 8", "स्थानीय क्षेत्र में सेवा"]
      ]
    },

    {
      id: "Computer",
      name: "Computer कंप्यूटर",
      image: "education/5.jpeg",

      detailFields: [
        { key: "computerCourses", label: "कंप्यूटर कोर्स", icon: "fa-laptop" },
        { key: "computerSkills", label: "प्रशिक्षण विषय", icon: "fa-desktop" },
        { key: "courseDuration", label: "कोर्स की अवधि", icon: "fa-clock" }
      ],

      providers: [
        ["p209", "डेमो कंप्यूटर सेंटर 01", "कंप्यूटर की बेसिक जानकारी और प्रशिक्षण।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "DCA, ADCA एवं बेसिक कंप्यूटर", "MS Office, इंटरनेट एवं टाइपिंग", "कोर्स के अनुसार"],
        ["p210", "डेमो कंप्यूटर सेंटर 02", "कंप्यूटर और डिजिटल स्किल से जुड़े प्रशिक्षण।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "CCC एवं अन्य कंप्यूटर कोर्स", "कंप्यूटर ऑपरेशन एवं डिजिटल स्किल", "कोर्स के अनुसार"]
      ]
    },

    {
      id: "Parlour",
      name: "Parlour पार्लर क्लास",
      image: "education/6.jpeg",

      detailFields: [
        { key: "beautyCourses", label: "ब्यूटी कोर्स", icon: "fa-spa" },
        { key: "parlourTraining", label: "ट्रेनिंग सुविधाएँ", icon: "fa-scissors" },
        { key: "courseDuration", label: "कोर्स की अवधि", icon: "fa-clock" }
      ],

      providers: [
        ["p211", "डेमो ब्यूटी ट्रेनिंग 01", "ब्यूटी पार्लर और मेकअप प्रशिक्षण की जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "बेसिक ब्यूटी कोर्स", "मेकअप एवं स्किन केयर", "कोर्स के अनुसार"],
        ["p212", "डेमो ब्यूटी ट्रेनिंग 02", "महिलाओं के लिए पार्लर प्रशिक्षण की डेमो सुविधा।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "एडवांस ब्यूटी कोर्स", "हेयर स्टाइल एवं मेहंदी", "कोर्स के अनुसार"]
      ]
    },

    {
      id: "Dance & Music",
      name: "Dance & Music डांस एवं म्यूजिक",
      image: "education/7.jpeg",

      detailFields: [
        { key: "danceTypes", label: "डांस के प्रकार", icon: "fa-person-dancing" },
        { key: "musicTraining", label: "म्यूजिक प्रशिक्षण", icon: "fa-music" },
        { key: "classTime", label: "क्लास का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p213", "डेमो डांस क्लास 01", "बच्चों और युवाओं के लिए डांस प्रशिक्षण।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "फ्रीस्टाइल एवं बॉलीवुड डांस", "डांस प्रैक्टिस एवं प्रशिक्षण", "क्लास के अनुसार"],
        ["p214", "डेमो म्यूजिक क्लास 02", "गायन और संगीत सीखने की डेमो सुविधा।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "गायन एवं संगीत", "संगीत की बेसिक ट्रेनिंग", "क्लास के अनुसार"]
      ]
    },

    {
      id: "Drawing",
      name: "Drawing चित्रकला",
      image: "education/8.jpeg",

      detailFields: [
        { key: "artTypes", label: "चित्रकला के प्रकार", icon: "fa-palette" },
        { key: "artTraining", label: "प्रशिक्षण सुविधा", icon: "fa-pencil" },
        { key: "classTime", label: "क्लास का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p215", "डेमो ड्राइंग क्लास 01", "बच्चों को ड्राइंग और चित्रकला सिखाने की सुविधा।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "स्केच एवं पेंटिंग", "बेसिक ड्राइंग ट्रेनिंग", "क्लास के अनुसार"],
        ["p216", "डेमो आर्ट क्लास 02", "चित्रकला और क्रिएटिव आर्ट से जुड़ा प्रशिक्षण।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "पेंसिल आर्ट एवं कलरिंग", "आर्ट एवं क्राफ्ट", "क्लास के अनुसार"]
      ]
    },

    {
      id: "Hostel",
      name: "Hostel हॉस्टल",
      image: "education/9.jpeg",

      detailFields: [
        { key: "hostelType", label: "हॉस्टल का प्रकार", icon: "fa-building" },
        { key: "hostelFacilities", label: "उपलब्ध सुविधाएँ", icon: "fa-bed" },
        { key: "hostelRules", label: "समय एवं नियम", icon: "fa-clock" }
      ],

      providers: [
        ["p217", "डेमो हॉस्टल 01", "विद्यार्थियों के रहने की व्यवस्था से जुड़ी जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "छात्र हॉस्टल", "कमरा एवं भोजन की सुविधा", "नियमों की पुष्टि करें"],
        ["p218", "डेमो हॉस्टल 02", "पढ़ाई करने वाले विद्यार्थियों के लिए आवास की डेमो जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "छात्र एवं छात्रा आवास", "रहने एवं अन्य सुविधाएँ", "नियमों की पुष्टि करें"]
      ]
    },

    {
      id: "Yoga & Gym",
      name: "Yoga & Gym योग एवं जिम",
      image: "education/10.jpeg",

      detailFields: [
        { key: "fitnessServices", label: "फिटनेस सुविधाएँ", icon: "fa-dumbbell" },
        { key: "trainingTypes", label: "प्रशिक्षण के प्रकार", icon: "fa-person-running" },
        { key: "gymTime", label: "जिम का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p219", "डेमो जिम सेंटर 01", "व्यायाम और फिटनेस प्रशिक्षण की डेमो जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "जिम एवं वर्कआउट", "फिटनेस प्रशिक्षण", "समय की पुष्टि करें"],
        ["p220", "डेमो योग सेंटर 02", "योग और सामान्य फिटनेस गतिविधियों की जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "योग एवं ध्यान", "योग प्रशिक्षण", "समय की पुष्टि करें"]
      ]
    },

    {
      id: "Sports",
      name: "Sports खेलकूद",
      image: "education/11.jpeg",

      detailFields: [
        { key: "sportsTypes", label: "खेल के प्रकार", icon: "fa-futbol" },
        { key: "sportsFacilities", label: "खेल सुविधाएँ", icon: "fa-medal" },
        { key: "practiceTime", label: "अभ्यास का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p221", "डेमो स्पोर्ट्स ट्रेनर 01", "बच्चों और युवाओं के लिए खेल प्रशिक्षण।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "क्रिकेट एवं फुटबॉल", "खेल अभ्यास एवं प्रशिक्षण", "अभ्यास समय की पुष्टि करें"],
        ["p222", "डेमो स्पोर्ट्स क्लब 02", "स्थानीय खेल गतिविधियों और अभ्यास की जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "कबड्डी एवं वॉलीबॉल", "खेलकूद गतिविधियाँ", "अभ्यास समय की पुष्टि करें"]
      ]
    },

    {
      id: "Driving",
      name: "Driving ड्राइविंग क्लास",
      image: "education/12.jpeg",

      detailFields: [
        { key: "vehicleTraining", label: "वाहन प्रशिक्षण", icon: "fa-car" },
        { key: "licenseGuidance", label: "लाइसेंस संबंधी सहायता", icon: "fa-id-card" },
        { key: "trainingTime", label: "प्रशिक्षण का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p223", "डेमो ड्राइविंग स्कूल 01", "कार चलाना सीखने के लिए ड्राइविंग प्रशिक्षण की जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "कार ड्राइविंग", "ड्राइविंग एवं ट्रैफिक नियमों का प्रशिक्षण", "समय की पुष्टि करें"],
        ["p224", "डेमो ड्राइविंग स्कूल 02", "वाहन चलाने के अभ्यास और प्रशिक्षण की डेमो सुविधा।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "बाइक एवं कार", "वाहन चलाने का प्रशिक्षण", "समय की पुष्टि करें"]
      ]
    },

    {
      id: "Books",
      name: "Books किताब-कॉपी",
      image: "education/13.jpeg",

      detailFields: [
        { key: "bookTypes", label: "उपलब्ध किताबें", icon: "fa-book" },
        { key: "stationeryItems", label: "स्टेशनरी सामग्री", icon: "fa-pen" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p225", "डेमो बुक स्टोर 01", "स्कूल और कॉलेज की किताबों एवं स्टेशनरी की जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "स्कूल एवं कॉलेज की किताबें", "किताब, कॉपी एवं पेन", "समय की पुष्टि करें"],
        ["p226", "डेमो बुक स्टोर 02", "शैक्षिक सामग्री और सामान्य किताबों की डेमो दुकान।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "गाइड एवं प्रतियोगी परीक्षा की किताबें", "स्टेशनरी एवं अन्य सामग्री", "समय की पुष्टि करें"]
      ]
    },

    {
      id: "library",
      name: "Library लाइब्रेरी",
      image: "education/14.jpeg",

      detailFields: [
        { key: "libraryBooks", label: "उपलब्ध किताबें", icon: "fa-book-open" },
        { key: "libraryFacilities", label: "लाइब्रेरी सुविधाएँ", icon: "fa-chair" },
        { key: "libraryTime", label: "लाइब्रेरी का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p227", "डेमो लाइब्रेरी 01", "विद्यार्थियों के अध्ययन और किताबें पढ़ने की सुविधा।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "शैक्षिक एवं सामान्य पुस्तकें", "बैठकर पढ़ने की सुविधा", "समय की पुष्टि करें"],
        ["p228", "डेमो लाइब्रेरी 02", "प्रतियोगी परीक्षाओं और सामान्य अध्ययन की किताबों की जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — पुष्टि आवश्यक।", "प्रतियोगी परीक्षा की पुस्तकें", "अध्ययन एवं रीडिंग सुविधा", "समय की पुष्टि करें"]
      ]
    }

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],
      phone: p[3],
      image: p[4],
      address: p[5],
      detailImage: p[6],
      availability: p[7],

      extraDetails: Object.fromEntries(
        sub.detailFields.map((field, index) => [
          field.key,
          p[8 + index]
        ])
      )
    }))
  }))
},

/* =========================================================
  5  HEALTH — स्वास्थ्य एवं चिकित्सा सेवाएँ
========================================================= */

{
  id: "health",
  name: "स्वास्थ्य एवं चिकित्सा सेवाएँ",
  icon: "fa-heart-pulse",
  description: "स्वास्थ्य, चिकित्सा और देखभाल से जुड़ी सेवाएँ",
  image: "Categories/Hospital.jpeg",

  subcategories: [

    {
      id: "Medical",
      name: "Medical दवाई दुकान",
      image: "Doctor/1.jpeg",

      detailFields: [
        { key: "medicineTypes", label: "उपलब्ध दवाइयाँ", icon: "fa-pills" },
        { key: "healthProducts", label: "स्वास्थ्य सामग्री", icon: "fa-kit-medical" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p301", "डेमो मेडिकल स्टोर 01", "सामान्य दवाइयों और स्वास्थ्य सामग्री की दुकान।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "सामान्य दवाइयाँ", "स्वास्थ्य उत्पाद", "सुबह 9 से रात 9 बजे तक"],
        ["p302", "डेमो मेडिकल स्टोर 02", "दवाइयों और मेडिकल जरूरतों से जुड़ी जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "दवाइयाँ एवं अन्य सामग्री", "फर्स्ट एड सामग्री", "सुबह 10 से रात 8 बजे तक"]
      ]
    },

    {
      id: "Genera",
      name: "सामान्य डॉक्टर General",
      image: "Doctor/2.jpeg",

      detailFields: [
        { key: "consultationType", label: "परामर्श का प्रकार", icon: "fa-stethoscope" },
        { key: "healthServices", label: "चिकित्सा सेवाएँ", icon: "fa-heart-pulse" },
        { key: "consultationTime", label: "परामर्श का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p303", "डेमो सामान्य चिकित्सक 01", "सामान्य स्वास्थ्य जाँच और चिकित्सकीय परामर्श।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "सामान्य स्वास्थ्य परामर्श", "स्वास्थ्य जाँच एवं परामर्श", "पूर्व संपर्क करके समय लें"],
        ["p304", "डेमो सामान्य चिकित्सक 02", "बुखार, खाँसी और सामान्य स्वास्थ्य समस्याओं के लिए परामर्श।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "सामान्य चिकित्सा", "प्राथमिक स्वास्थ्य परामर्श", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Eye",
      name: "आँख डॉक्टर Eye",
      image: "Doctor/3.jpeg",

      detailFields: [
        { key: "eyeServices", label: "आँखों की सेवाएँ", icon: "fa-eye" },
        { key: "eyeCheckup", label: "जाँच की सुविधा", icon: "fa-clipboard-check" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p305", "डेमो नेत्र चिकित्सक 01", "आँखों की जाँच और दृष्टि संबंधी परामर्श।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "आँखों की सामान्य जाँच", "दृष्टि परीक्षण", "पूर्व संपर्क करके समय लें"],
        ["p306", "डेमो नेत्र चिकित्सक 02", "आँखों की देखभाल और नेत्र संबंधी समस्याओं का परामर्श।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "नेत्र परामर्श", "आँखों की जाँच", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Dentis",
      name: "दाँत डॉक्टर Dentist",
      image: "Doctor/4.jpeg",

      detailFields: [
        { key: "dentalServices", label: "दंत चिकित्सा सेवाएँ", icon: "fa-tooth" },
        { key: "dentalTreatment", label: "उपचार की सुविधा", icon: "fa-briefcase-medical" },
        { key: "clinicTime", label: "क्लिनिक का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p307", "डेमो दंत चिकित्सक 01", "दाँतों की जाँच, सफाई और सामान्य उपचार।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "दाँतों की जाँच एवं सफाई", "सामान्य दंत उपचार", "पूर्व संपर्क करके समय लें"],
        ["p308", "डेमो दंत चिकित्सक 02", "दाँत दर्द और मसूड़ों से जुड़ी समस्याओं का परामर्श।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "दाँत एवं मसूड़ों का परामर्श", "दंत चिकित्सा", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Lady",
      name: "महिला डॉक्टर Lady",
      image: "Doctor/5.jpeg",

      detailFields: [
        { key: "womenServices", label: "महिला स्वास्थ्य सेवाएँ", icon: "fa-person-dress" },
        { key: "consultationFacility", label: "परामर्श सुविधा", icon: "fa-user-doctor" },
        { key: "consultationTime", label: "परामर्श का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p309", "डेमो महिला चिकित्सक 01", "महिलाओं के स्वास्थ्य और सामान्य चिकित्सा परामर्श।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "महिला स्वास्थ्य परामर्श", "सामान्य चिकित्सा परामर्श", "पूर्व संपर्क करके समय लें"],
        ["p310", "डेमो महिला चिकित्सक 02", "महिलाओं के स्वास्थ्य संबंधी समस्याओं के लिए परामर्श।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "महिला स्वास्थ्य देखभाल", "स्वास्थ्य परामर्श", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Child",
      name: "बच्चों के डॉक्टर Child",
      image: "Doctor/6.jpeg",

      detailFields: [
        { key: "childServices", label: "बच्चों की चिकित्सा सेवाएँ", icon: "fa-baby" },
        { key: "childCheckup", label: "जाँच एवं देखभाल", icon: "fa-clipboard-check" },
        { key: "clinicTime", label: "क्लिनिक का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p311", "डेमो बाल चिकित्सक 01", "बच्चों के स्वास्थ्य और सामान्य बीमारियों का परामर्श।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "बच्चों का स्वास्थ्य परामर्श", "सामान्य जाँच एवं देखभाल", "पूर्व संपर्क करके समय लें"],
        ["p312", "डेमो बाल चिकित्सक 02", "बच्चों की नियमित स्वास्थ्य जाँच और देखभाल।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "बाल स्वास्थ्य सेवाएँ", "बच्चों की सामान्य जाँच", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Vet",
      name: "पशु डॉक्टर Vet",
      image: "Doctor/7.jpeg",

      detailFields: [
        { key: "animalTypes", label: "पशुओं के प्रकार", icon: "fa-paw" },
        { key: "veterinaryServices", label: "पशु चिकित्सा सेवाएँ", icon: "fa-syringe" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p313", "डेमो पशु चिकित्सक 01", "गाय, भैंस और अन्य पशुओं के स्वास्थ्य की देखभाल।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "गाय, भैंस एवं अन्य पशु", "पशु स्वास्थ्य जाँच एवं परामर्श", "पूर्व संपर्क करके समय लें"],
        ["p314", "डेमो पशु चिकित्सक 02", "पशुओं की सामान्य बीमारियों और देखभाल संबंधी सेवाएँ।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "घरेलू एवं कृषि पशु", "पशु चिकित्सा परामर्श", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Lab",
      name: "Lab खून जाँच",
      image: "Doctor/8.jpeg",

      detailFields: [
        { key: "testTypes", label: "उपलब्ध जाँच", icon: "fa-vial" },
        { key: "sampleFacility", label: "सैंपल की सुविधा", icon: "fa-flask" },
        { key: "labTime", label: "लैब का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p315", "डेमो पैथोलॉजी लैब 01", "खून और सामान्य स्वास्थ्य जाँच संबंधी जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "ब्लड एवं सामान्य जाँच", "लैब में सैंपल जाँच", "सुबह 8 से दोपहर 2 बजे तक"],
        ["p316", "डेमो पैथोलॉजी लैब 02", "विभिन्न प्रकार की लैब जाँच की सुविधा।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "खून एवं अन्य जाँच", "सैंपल कलेक्शन की सुविधा", "सुबह 9 से शाम 5 बजे तक"]
      ]
    },

    {
      id: "Desi",
      name: "देसी इलाज Desi",
      image: "Doctor/9.jpeg",

      detailFields: [
        { key: "treatmentTypes", label: "उपचार के प्रकार", icon: "fa-leaf" },
        { key: "availableServices", label: "उपलब्ध सेवाएँ", icon: "fa-hand-holding-medical" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p317", "डेमो देसी उपचार केंद्र 01", "पारंपरिक घरेलू देखभाल और उपचार संबंधी जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "पारंपरिक देखभाल", "सामान्य स्वास्थ्य संबंधी जानकारी", "पूर्व संपर्क करके समय लें"],
        ["p318", "डेमो देसी उपचार केंद्र 02", "पारंपरिक उपचार पद्धतियों से जुड़ी जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "देसी उपचार संबंधी जानकारी", "सामान्य देखभाल", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Specialis",
      name: "Specialist विशेषज्ञ डॉक्टर",
      image: "Doctor/10.jpeg",

      detailFields: [
        { key: "specialization", label: "विशेषज्ञता", icon: "fa-user-doctor" },
        { key: "specialistServices", label: "विशेष चिकित्सा सेवाएँ", icon: "fa-stethoscope" },
        { key: "consultationTime", label: "परामर्श का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p319", "डेमो विशेषज्ञ चिकित्सक 01", "विशेष स्वास्थ्य समस्याओं के लिए चिकित्सकीय परामर्श।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "विशेष चिकित्सा परामर्श", "विशेषज्ञ जाँच एवं सलाह", "पूर्व संपर्क करके समय लें"],
        ["p320", "डेमो विशेषज्ञ चिकित्सक 02", "विशेषज्ञ डॉक्टर से परामर्श संबंधी जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "विशेषज्ञ चिकित्सा", "स्वास्थ्य परामर्श", "पूर्व संपर्क करके समय लें"]
      ]
    },

    {
      id: "Hospital",
      name: "Hospital अस्पताल",
      image: "Doctor/11.jpeg",

      detailFields: [
        { key: "hospitalFacilities", label: "अस्पताल की सुविधाएँ", icon: "fa-hospital" },
        { key: "medicalDepartments", label: "चिकित्सा विभाग", icon: "fa-house-medical" },
        { key: "hospitalTime", label: "अस्पताल का समय", icon: "fa-clock" }
      ],

      providers: [
        ["p321", "डेमो अस्पताल 01", "सामान्य चिकित्सा और मरीजों की देखभाल संबंधी जानकारी।", "", "imgs/1.jpeg", "भमौरी खुर्द", "imgs/1.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "सामान्य चिकित्सा सुविधा", "सामान्य स्वास्थ्य सेवाएँ", "अस्पताल के समय की पुष्टि करें"],
        ["p322", "डेमो अस्पताल 02", "स्वास्थ्य जाँच और चिकित्सा सुविधाओं की जानकारी।", "", "imgs/2.jpeg", "भमौरी खुर्द", "imgs/2.jpeg", "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।", "स्वास्थ्य जाँच सुविधा", "चिकित्सा एवं मरीज देखभाल", "अस्पताल के समय की पुष्टि करें"]
      ]
    }

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],
      phone: p[3],
      image: p[4],
      address: p[5],
      detailImage: p[6],
      availability: p[7],

      extraDetails: Object.fromEntries(
        sub.detailFields.map((field, index) => [
          field.key,
          p[8 + index]
        ])
      )
    }))
  }))
},
    
 /* =========================================================
   6. TRANSPORT — वाहन एवं परिवहन
========================================================= */

{
  id: "transport",
  name: "वाहन एवं परिवहन",
  icon: "fa-car",
  description: "आवागमन, वाहन किराया, माल ढुलाई और वाहन सेवाएँ",
  image: "Categories/Transport.png",

  subcategories: [

    /* ================= BIKE ================= */

    {
      id: "Bike",
      name: "Bike बाइक भाड़ा",
      image: "Transport/1.jpeg",

      detailFields: [
        { key: "bikeTypes", label: "उपलब्ध बाइक", icon: "fa-motorcycle" },
        { key: "rentalFacility", label: "किराया सुविधा", icon: "fa-indian-rupee-sign" },
        { key: "serviceTime", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p501",
          "डेमो बाइक सेवा 01",
          "🙏 नमस्कार! स्थानीय आवागमन एवं आसपास के क्षेत्रों में जाने के लिए बाइक किराये पर उपलब्ध है। 🏍️",
          "",
          "Transport/1.jpeg",
          "भमौरी खुर्द",
          "Transport/1.jpeg",
          "सुबह 7 बजे से शाम 8 बजे तक",
          "सामान्य एवं अन्य बाइक",
          "घंटे एवं दिन के हिसाब से किराया",
          "सुबह 7 बजे से शाम 8 बजे तक"
        ],
        [
          "p502",
          "डेमो बाइक सेवा 02",
          "🙏 नमस्कार! जरूरी काम और स्थानीय यात्रा के लिए बाइक किराये पर लेने हेतु संपर्क करें।",
          "",
          "Transport/1.jpeg",
          "भमौरी खुर्द",
          "Transport/1.jpeg",
          "सुबह 8 बजे से शाम 7 बजे तक",
          "विभिन्न प्रकार की बाइक",
          "उपलब्धता के अनुसार किराया",
          "सुबह 8 बजे से शाम 7 बजे तक"
        ]
      ]
    },

    /* ================= AUTO ================= */

    {
      id: "Auto",
      name: "Auto ई-रिक्शा",
      image: "Transport/2.jpeg",

      detailFields: [
        { key: "vehicleTypes", label: "वाहन का प्रकार", icon: "fa-car-side" },
        { key: "travelRoutes", label: "यात्रा क्षेत्र", icon: "fa-route" },
        { key: "serviceTime", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p503",
          "डेमो ई-रिक्शा सेवा 01",
          "🙏 नमस्कार! गाँव एवं आसपास के बाजारों में आने-जाने के लिए ई-रिक्शा की सुविधा उपलब्ध है।",
          "",
          "Transport/2.jpeg",
          "भमौरी खुर्द",
          "Transport/2.jpeg",
          "सुबह 7 बजे से रात 8 बजे तक",
          "ई-रिक्शा",
          "गाँव, बाजार एवं आसपास के क्षेत्र",
          "सुबह 7 बजे से रात 8 बजे तक"
        ],
        [
          "p504",
          "डेमो ई-रिक्शा सेवा 02",
          "🙏 नमस्कार! स्थानीय सवारी एवं जरूरी सामान ले जाने के लिए ई-रिक्शा सेवा उपलब्ध है।",
          "",
          "Transport/2.jpeg",
          "भमौरी खुर्द",
          "Transport/2.jpeg",
          "सुबह 8 बजे से रात 9 बजे तक",
          "ई-रिक्शा",
          "स्थानीय एवं आसपास की यात्रा",
          "सुबह 8 बजे से रात 9 बजे तक"
        ]
      ]
    },

    /* ================= CAR ================= */

    {
      id: "Car",
      name: "Car बोलेरो-कार",
      image: "Transport/3.jpeg",

      detailFields: [
        { key: "vehicleTypes", label: "उपलब्ध वाहन", icon: "fa-car" },
        { key: "travelFacility", label: "यात्रा सुविधा", icon: "fa-route" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p505",
          "डेमो कार सेवा 01",
          "🙏 नमस्कार! शादी, समारोह, पारिवारिक कार्यक्रम एवं अन्य यात्राओं के लिए वाहन किराये पर उपलब्ध हैं। 🚗",
          "",
          "Transport/3.jpeg",
          "भमौरी खुर्द",
          "Transport/3.jpeg",
          "बुकिंग के अनुसार",
          "बोलेरो, कार एवं अन्य चार पहिया वाहन",
          "स्थानीय एवं बाहरी यात्रा",
          "पहले से बुकिंग करें"
        ],
        [
          "p506",
          "डेमो कार सेवा 02",
          "🙏 नमस्कार! परिवार के साथ यात्रा एवं जरूरी कामों के लिए कार और अन्य वाहन बुक करने हेतु संपर्क करें।",
          "",
          "Transport/3.jpeg",
          "भमौरी खुर्द",
          "Transport/3.jpeg",
          "बुकिंग के अनुसार",
          "कार एवं बोलेरो",
          "एक तरफ एवं आने-जाने की यात्रा",
          "पहले से बुकिंग करें"
        ]
      ]
    },

    /* ================= PICKUP ================= */

    {
      id: "Picup",
      name: "Picup माल ढुलाई",
      image: "Transport/4.jpeg",

      detailFields: [
        { key: "vehicleTypes", label: "उपलब्ध वाहन", icon: "fa-truck-pickup" },
        { key: "loadingItems", label: "ढुलाई का सामान", icon: "fa-boxes-stacked" },
        { key: "serviceArea", label: "सेवा क्षेत्र", icon: "fa-location-dot" }
      ],

      providers: [
        [
          "p507",
          "डेमो पिकअप सेवा 01",
          "🙏 नमस्कार! घरेलू सामान, दुकान के माल एवं अन्य सामान की ढुलाई के लिए पिकअप उपलब्ध है।",
          "",
          "Transport/4.jpeg",
          "भमौरी खुर्द",
          "Transport/4.jpeg",
          "सुबह 7 बजे से शाम 7 बजे तक",
          "पिकअप वाहन",
          "घरेलू सामान, व्यापारिक माल एवं कृषि उत्पाद",
          "भमौरी खुर्द एवं आसपास का क्षेत्र"
        ],
        [
          "p508",
          "डेमो पिकअप सेवा 02",
          "🙏 नमस्कार! सामान को एक स्थान से दूसरे स्थान तक पहुँचाने के लिए माल ढुलाई की सुविधा उपलब्ध है।",
          "",
          "Transport/4.jpeg",
          "भमौरी खुर्द",
          "Transport/4.jpeg",
          "सुबह 8 बजे से शाम 8 बजे तक",
          "लोडिंग पिकअप",
          "निर्माण सामग्री एवं घरेलू सामान",
          "स्थानीय एवं बाहरी क्षेत्र"
        ]
      ]
    },

    /* ================= TRACTOR ================= */

    {
      id: "Tractor",
      name: "Tractor ट्रैक्टर",
      image: "Transport/5.jpeg",

      detailFields: [
        { key: "tractorTypes", label: "उपलब्ध ट्रैक्टर", icon: "fa-tractor" },
        { key: "tractorServices", label: "उपलब्ध सेवाएँ", icon: "fa-gears" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p509",
          "डेमो ट्रैक्टर सेवा 01",
          "🙏 नमस्कार! खेती, जुताई एवं ट्रॉली से सामान ढुलाई के लिए ट्रैक्टर उपलब्ध है। 🚜",
          "",
          "Transport/5.jpeg",
          "भमौरी खुर्द",
          "Transport/5.jpeg",
          "सुबह 6 बजे से शाम 7 बजे तक",
          "ट्रैक्टर एवं ट्रॉली",
          "खेत की जुताई, कृषि कार्य एवं माल ढुलाई",
          "सुबह 6 बजे से शाम 7 बजे तक"
        ],
        [
          "p510",
          "डेमो ट्रैक्टर सेवा 02",
          "🙏 नमस्कार! कृषि कार्यों और ईंट, मिट्टी, रेत एवं अन्य सामान की ढुलाई के लिए ट्रैक्टर सेवा उपलब्ध है।",
          "",
          "Transport/5.jpeg",
          "भमौरी खुर्द",
          "Transport/5.jpeg",
          "सुबह 7 बजे से शाम 6 बजे तक",
          "ट्रैक्टर एवं ट्रॉली",
          "खेती एवं निर्माण सामग्री की ढुलाई",
          "सुबह 7 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= DAILY PASSENGER ================= */

    {
      id: "Daily",
      name: "सवारी गाड़ी Daily",
      image: "Transport/6.jpeg",

      detailFields: [
        { key: "vehicleTypes", label: "सवारी वाहन", icon: "fa-van-shuttle" },
        { key: "travelRoutes", label: "यात्रा मार्ग", icon: "fa-route" },
        { key: "travelTime", label: "यात्रा का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p511",
          "डेमो सवारी गाड़ी 01",
          "🙏 नमस्कार! गाँव से बाजार एवं आसपास के प्रमुख स्थानों तक आने-जाने की सवारी सुविधा उपलब्ध है।",
          "",
          "Transport/6.jpeg",
          "भमौरी खुर्द",
          "Transport/6.jpeg",
          "सुबह 7 बजे से शाम 7 बजे तक",
          "सवारी गाड़ी एवं अन्य यात्री वाहन",
          "गाँव से आसपास के बाजार एवं कस्बे",
          "निर्धारित समय के अनुसार"
        ],
        [
          "p512",
          "डेमो सवारी गाड़ी 02",
          "🙏 नमस्कार! रोजाना आने-जाने वाले यात्रियों के लिए स्थानीय सवारी सेवा उपलब्ध है।",
          "",
          "Transport/6.jpeg",
          "भमौरी खुर्द",
          "Transport/6.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "सवारी गाड़ी",
          "स्थानीय एवं आसपास के यात्रा मार्ग",
          "निर्धारित समय के अनुसार"
        ]
      ]
    },

    /* ================= JCB ================= */

    {
      id: "JCB",
      name: "JCB जेसीबी",
      image: "Transport/7.jpeg",

      detailFields: [
        { key: "machineTypes", label: "उपलब्ध मशीन", icon: "fa-truck-monster" },
        { key: "jcbServices", label: "उपलब्ध कार्य", icon: "fa-person-digging" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p513",
          "डेमो जेसीबी सेवा 01",
          "🙏 नमस्कार! मकान निर्माण, नींव खुदाई एवं जमीन समतल करने के लिए जेसीबी उपलब्ध है।",
          "",
          "Transport/7.jpeg",
          "भमौरी खुर्द",
          "Transport/7.jpeg",
          "सुबह 7 बजे से शाम 7 बजे तक",
          "जेसीबी मशीन",
          "खुदाई, मिट्टी हटाना एवं जमीन समतल करना",
          "पहले से बुकिंग करें"
        ],
        [
          "p514",
          "डेमो जेसीबी सेवा 02",
          "🙏 नमस्कार! खेत, प्लॉट एवं निर्माण स्थल पर खुदाई और मिट्टी भराई के लिए जेसीबी सेवा उपलब्ध है।",
          "",
          "Transport/7.jpeg",
          "भमौरी खुर्द",
          "Transport/7.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "जेसीबी मशीन",
          "नींव खुदाई, मिट्टी भराई एवं सफाई",
          "पहले से बुकिंग करें"
        ]
      ]
    },

    /* ================= DUMPER ================= */

    {
      id: "Dumper",
      name: "Dumper डंपर ट्रक",
      image: "Transport/8.jpeg",

      detailFields: [
        { key: "vehicleTypes", label: "उपलब्ध वाहन", icon: "fa-truck" },
        { key: "materialTypes", label: "ढुलाई सामग्री", icon: "fa-boxes-stacked" },
        { key: "serviceArea", label: "सेवा क्षेत्र", icon: "fa-location-dot" }
      ],

      providers: [
        [
          "p515",
          "डेमो डंपर सेवा 01",
          "🙏 नमस्कार! निर्माण कार्यों के लिए मिट्टी, बालू, गिट्टी एवं अन्य सामग्री की ढुलाई हेतु डंपर उपलब्ध है।",
          "",
          "Transport/8.jpeg",
          "भमौरी खुर्द",
          "Transport/8.jpeg",
          "सुबह 7 बजे से शाम 7 बजे तक",
          "डंपर ट्रक",
          "मिट्टी, बालू, गिट्टी एवं निर्माण सामग्री",
          "स्थानीय एवं आसपास का क्षेत्र"
        ],
        [
          "p516",
          "डेमो डंपर सेवा 02",
          "🙏 नमस्कार! बड़े स्तर पर निर्माण सामग्री एवं अन्य भारी सामान की ढुलाई के लिए संपर्क करें।",
          "",
          "Transport/8.jpeg",
          "भमौरी खुर्द",
          "Transport/8.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "डंपर एवं मालवाहक ट्रक",
          "मिट्टी, रोड़ी, बालू एवं अन्य सामग्री",
          "स्थानीय एवं बाहरी क्षेत्र"
        ]
      ]
    },

    /* ================= NEW VEHICLE SHOWROOM ================= */

    {
      id: "New Vehicle",
      name: "New Vehicle शोरूम",
      image: "Transport/9.jpeg",

      detailFields: [
        { key: "vehicleBrands", label: "उपलब्ध वाहन", icon: "fa-car-side" },
        { key: "showroomServices", label: "उपलब्ध सुविधाएँ", icon: "fa-store" },
        { key: "showroomTime", label: "शोरूम का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p517",
          "डेमो वाहन शोरूम 01",
          "🙏 नमस्कार! नए दोपहिया एवं चार पहिया वाहनों की जानकारी और खरीदारी के लिए संपर्क करें।",
          "",
          "Transport/9.jpeg",
          "भमौरी खुर्द",
          "Transport/9.jpeg",
          "सुबह 10 बजे से शाम 7 बजे तक",
          "बाइक, स्कूटर एवं अन्य वाहन",
          "वाहन बुकिंग एवं खरीद संबंधी जानकारी",
          "सुबह 10 बजे से शाम 7 बजे तक"
        ],
        [
          "p518",
          "डेमो वाहन शोरूम 02",
          "🙏 नमस्कार! नए वाहन, मॉडल एवं उपलब्ध सुविधाओं की जानकारी के लिए संपर्क करें।",
          "",
          "Transport/9.jpeg",
          "भमौरी खुर्द",
          "Transport/9.jpeg",
          "सुबह 10 बजे से शाम 6 बजे तक",
          "दोपहिया एवं चार पहिया वाहन",
          "वाहन खरीद एवं फाइनेंस संबंधी जानकारी",
          "सुबह 10 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= REPAIR ================= */

    {
      id: "Repair",
      name: "Repair रिपेयरिंग",
      image: "Transport/10.jpeg",

      detailFields: [
        { key: "repairTypes", label: "मरम्मत सेवाएँ", icon: "fa-screwdriver-wrench" },
        { key: "vehicleTypes", label: "किन वाहनों की मरम्मत", icon: "fa-car" },
        { key: "serviceTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p519",
          "डेमो वाहन रिपेयरिंग सेंटर 01",
          "🙏 नमस्कार! बाइक, कार एवं अन्य वाहनों की मरम्मत और सर्विसिंग के लिए संपर्क करें।",
          "",
          "Transport/10.jpeg",
          "भमौरी खुर्द",
          "Transport/10.jpeg",
          "सुबह 9 बजे से शाम 7 बजे तक",
          "सर्विसिंग, इंजन एवं सामान्य मरम्मत",
          "बाइक एवं चार पहिया वाहन",
          "सुबह 9 बजे से शाम 7 बजे तक"
        ],
        [
          "p520",
          "डेमो वाहन रिपेयरिंग सेंटर 02",
          "🙏 नमस्कार! वाहन की खराबी, पार्ट्स बदलने एवं नियमित सर्विसिंग की सुविधा उपलब्ध है।",
          "",
          "Transport/10.jpeg",
          "भमौरी खुर्द",
          "Transport/10.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "वाहन मरम्मत एवं सर्विसिंग",
          "बाइक, कार एवं अन्य वाहन",
          "सुबह 8 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= DRIVER ================= */

    {
      id: "bus-service",
      name: "Driver ड्राइवर",
      image: "Transport/11.jpeg",

      detailFields: [
        { key: "drivingTypes", label: "ड्राइविंग अनुभव", icon: "fa-id-card" },
        { key: "vehicleTypes", label: "चलाने वाले वाहन", icon: "fa-car" },
        { key: "availabilityTime", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p521",
          "डेमो ड्राइवर 01",
          "🙏 नमस्कार! निजी, पारिवारिक एवं व्यावसायिक यात्राओं के लिए अनुभवी ड्राइवर की सुविधा हेतु संपर्क करें।",
          "",
          "Transport/11.jpeg",
          "भमौरी खुर्द",
          "Transport/11.jpeg",
          "बुकिंग के अनुसार",
          "अनुभव के अनुसार ड्राइविंग सेवा",
          "कार, बोलेरो एवं अन्य चार पहिया वाहन",
          "पहले से संपर्क करें"
        ],
        [
          "p522",
          "डेमो ड्राइवर 02",
          "🙏 नमस्कार! शादी, समारोह, बाहर की यात्रा एवं अन्य जरूरी कामों के लिए ड्राइवर उपलब्ध है।",
          "",
          "Transport/11.jpeg",
          "भमौरी खुर्द",
          "Transport/11.jpeg",
          "बुकिंग के अनुसार",
          "निजी एवं व्यावसायिक ड्राइविंग",
          "कार एवं अन्य चार पहिया वाहन",
          "पहले से संपर्क करें"
        ]
      ]
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},
    // add more categories as needed
/* =========================================================
   7. KISAN MANDI — किसान एवं कृषि सेवाएँ
========================================================= */

{
  id: "Kisan-mandi",
  name: "किसान मंडी",
  icon: "fa-tractor",
  description: "किसानों, मंडी भाव, कृषि उपकरण और खेती से जुड़ी सेवाओं की जानकारी",
  image: "Categories/Kisan Mandi.png",

  subcategories: [

    /* ================= MANDI ================= */

    {
      id: "Mand",
      name: "मंडी भाव Mandi",
      image: "Farmers/1.jpeg",

      detailFields: [
        { key: "cropNames", label: "प्रमुख फसलें", icon: "fa-wheat-awn" },
        { key: "marketRates", label: "मंडी भाव की जानकारी", icon: "fa-indian-rupee-sign" },
        { key: "marketTime", label: "मंडी का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p701",
          "डेमो मंडी जानकारी केंद्र 01",
          "🙏 नमस्कार! गेहूँ, धान, सरसों एवं अन्य फसलों के मंडी भाव की जानकारी के लिए संपर्क करें। 🌾",
          "",
          "Farmers/1.jpeg",
          "भमौरी खुर्द",
          "Farmers/1.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "गेहूँ, धान, सरसों, बाजरा एवं अन्य फसलें",
          "स्थानीय मंडी के भाव की जानकारी",
          "सुबह 8 बजे से शाम 6 बजे तक"
        ],
        [
          "p702",
          "डेमो मंडी सेवा 02",
          "🙏 नमस्कार! किसानों को फसल की बिक्री और बाजार भाव से जुड़ी जानकारी उपलब्ध कराने में सहायता।",
          "",
          "Farmers/1.jpeg",
          "भमौरी खुर्द",
          "Farmers/1.jpeg",
          "सुबह 9 बजे से शाम 5 बजे तक",
          "अनाज, दलहन एवं तिलहन",
          "फसल बिक्री एवं मंडी भाव की जानकारी",
          "सुबह 9 बजे से शाम 5 बजे तक"
        ]
      ]
    },

    /* ================= NURSERY ================= */

    {
      id: "Nursery",
      name: "पौध नर्सरी Nursery",
      image: "Farmers/2.jpeg",

      detailFields: [
        { key: "plantTypes", label: "उपलब्ध पौधे", icon: "fa-seedling" },
        { key: "nurseryServices", label: "अन्य सुविधाएँ", icon: "fa-leaf" },
        { key: "shopTime", label: "नर्सरी का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p703",
          "डेमो पौध नर्सरी 01",
          "🙏 नमस्कार! फलदार, छायादार एवं सजावटी पौधे उपलब्ध हैं। पौधों की जानकारी के लिए संपर्क करें। 🌱",
          "",
          "Farmers/2.jpeg",
          "भमौरी खुर्द",
          "Farmers/2.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "आम, अमरूद, नींबू एवं सजावटी पौधे",
          "पौधों की बिक्री एवं देखभाल की जानकारी",
          "सुबह 8 बजे से शाम 6 बजे तक"
        ],
        [
          "p704",
          "डेमो पौध नर्सरी 02",
          "🙏 नमस्कार! खेती और बागवानी के लिए विभिन्न प्रकार के पौधे एवं छोटे पौधों की जानकारी उपलब्ध है।",
          "",
          "Farmers/2.jpeg",
          "भमौरी खुर्द",
          "Farmers/2.jpeg",
          "सुबह 9 बजे से शाम 5 बजे तक",
          "फलदार, फूलदार एवं सब्जियों के पौधे",
          "पौधों की उपलब्धता एवं देखभाल संबंधी जानकारी",
          "सुबह 9 बजे से शाम 5 बजे तक"
        ]
      ]
    },

    /* ================= KHAD BEEJ ================= */

    {
      id: "Kisan",
      name: "खाद-बीज Kisaan",
      image: "Farmers/3.jpeg",

      detailFields: [
        { key: "agriProducts", label: "उपलब्ध सामग्री", icon: "fa-seedling" },
        { key: "seedTypes", label: "बीज की किस्में", icon: "fa-wheat-awn" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p705",
          "डेमो खाद-बीज भंडार 01",
          "🙏 नमस्कार! किसानों के लिए विभिन्न प्रकार के बीज, खाद एवं कृषि सामग्री उपलब्ध है। 🌾",
          "",
          "Farmers/3.jpeg",
          "भमौरी खुर्द",
          "Farmers/3.jpeg",
          "सुबह 8 बजे से शाम 7 बजे तक",
          "खाद, बीज एवं कृषि उपयोगी सामग्री",
          "गेहूँ, धान, सरसों एवं सब्जियों के बीज",
          "सुबह 8 बजे से शाम 7 बजे तक"
        ],
        [
          "p706",
          "डेमो किसान सेवा भंडार 02",
          "🙏 नमस्कार! खेती के लिए उपयोगी खाद, बीज और अन्य कृषि उत्पादों की जानकारी के लिए संपर्क करें।",
          "",
          "Farmers/3.jpeg",
          "भमौरी खुर्द",
          "Farmers/3.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "उर्वरक, बीज एवं कृषि उत्पाद",
          "मौसमी फसलों के बीज",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= AGRI MACHINES ================= */

    {
      id: "Agri",
      name: "खेती मशीन Agri",
      image: "Farmers/4.jpeg",

      detailFields: [
        { key: "machineTypes", label: "उपलब्ध मशीनें", icon: "fa-tractor" },
        { key: "machineServices", label: "उपलब्ध सेवाएँ", icon: "fa-gears" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p707",
          "डेमो कृषि मशीन सेवा 01",
          "🙏 नमस्कार! खेत की जुताई, बुवाई एवं अन्य कृषि कार्यों के लिए मशीनें उपलब्ध हैं। 🚜",
          "",
          "Farmers/4.jpeg",
          "भमौरी खुर्द",
          "Farmers/4.jpeg",
          "सुबह 7 बजे से शाम 7 बजे तक",
          "ट्रैक्टर, रोटावेटर एवं कल्टीवेटर",
          "खेत की जुताई एवं मिट्टी तैयार करना",
          "सुबह 7 बजे से शाम 7 बजे तक"
        ],
        [
          "p708",
          "डेमो कृषि उपकरण सेवा 02",
          "🙏 नमस्कार! किसानों के लिए कृषि मशीनरी एवं उपकरण किराये पर उपलब्ध कराने की सुविधा।",
          "",
          "Farmers/4.jpeg",
          "भमौरी खुर्द",
          "Farmers/4.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "रोटावेटर, सीड ड्रिल एवं अन्य उपकरण",
          "कृषि मशीनों की किराया सुविधा",
          "सुबह 8 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= GALLA VYAPARI ================= */

    {
      id: "Buyer",
      name: "गल्ला व्यापारी Buyer",
      image: "Farmers/5.jpeg",

      detailFields: [
        { key: "cropPurchase", label: "खरीदी जाने वाली फसलें", icon: "fa-wheat-awn" },
        { key: "purchaseServices", label: "खरीद संबंधी सुविधा", icon: "fa-scale-balanced" },
        { key: "businessTime", label: "व्यापार का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p709",
          "डेमो गल्ला व्यापारी 01",
          "🙏 नमस्कार! किसानों से गेहूँ, धान, सरसों एवं अन्य अनाज की खरीद की जानकारी के लिए संपर्क करें।",
          "",
          "Farmers/5.jpeg",
          "भमौरी खुर्द",
          "Farmers/5.jpeg",
          "सुबह 8 बजे से शाम 7 बजे तक",
          "गेहूँ, धान, सरसों एवं बाजरा",
          "फसल खरीद एवं तौल की सुविधा",
          "सुबह 8 बजे से शाम 7 बजे तक"
        ],
        [
          "p710",
          "डेमो अनाज व्यापारी 02",
          "🙏 नमस्कार! किसानों की फसल खरीदने एवं अनाज के व्यापार से संबंधित जानकारी उपलब्ध है।",
          "",
          "Farmers/5.jpeg",
          "भमौरी खुर्द",
          "Farmers/5.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "गेहूँ, धान, दलहन एवं तिलहन",
          "अनाज की खरीद एवं बिक्री",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= AGRICULTURE ADVISOR ================= */

    {
      id: "Advisor",
      name: "खेती सलाह Advisor",
      image: "Farmers/6.jpeg",

      detailFields: [
        { key: "advisoryTopics", label: "सलाह संबंधी विषय", icon: "fa-lightbulb" },
        { key: "farmingServices", label: "उपलब्ध सहायता", icon: "fa-leaf" },
        { key: "contactTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p711",
          "डेमो कृषि सलाहकार 01",
          "🙏 नमस्कार! फसल की बुवाई, सिंचाई, खाद एवं फसल देखभाल से संबंधित जानकारी के लिए संपर्क करें।",
          "",
          "Farmers/6.jpeg",
          "भमौरी खुर्द",
          "Farmers/6.jpeg",
          "सुबह 9 बजे से शाम 5 बजे तक",
          "बुवाई, सिंचाई, खाद एवं फसल देखभाल",
          "खेती संबंधी सामान्य मार्गदर्शन",
          "सुबह 9 बजे से शाम 5 बजे तक"
        ],
        [
          "p712",
          "डेमो खेती सलाह केंद्र 02",
          "🙏 नमस्कार! किसानों को फसल उत्पादन एवं खेती की समस्याओं से संबंधित मार्गदर्शन उपलब्ध है।",
          "",
          "Farmers/6.jpeg",
          "भमौरी खुर्द",
          "Farmers/6.jpeg",
          "सुबह 10 बजे से शाम 6 बजे तक",
          "फसल प्रबंधन एवं कृषि संबंधी जानकारी",
          "मौसमी खेती एवं फसल देखभाल का मार्गदर्शन",
          "सुबह 10 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= FRUIT VEGETABLE ================= */

    {
      id: "Fruit",
      name: "फल-सब्ज़ी Fruit",
      image: "Farmers/7.jpeg",

      detailFields: [
        { key: "fruitVegetables", label: "उपलब्ध फल-सब्जियाँ", icon: "fa-carrot" },
        { key: "supplyServices", label: "सप्लाई की सुविधा", icon: "fa-truck" },
        { key: "availabilityTime", label: "उपलब्धता का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p713",
          "डेमो फल-सब्जी विक्रेता 01",
          "🙏 नमस्कार! ताजे मौसमी फल एवं सब्जियों की खरीद और सप्लाई के लिए संपर्क करें। 🍎",
          "",
          "Farmers/7.jpeg",
          "भमौरी खुर्द",
          "Farmers/7.jpeg",
          "सुबह 7 बजे से शाम 7 बजे तक",
          "आलू, प्याज, टमाटर एवं मौसमी फल-सब्जियाँ",
          "स्थानीय सप्लाई की सुविधा",
          "सुबह 7 बजे से शाम 7 बजे तक"
        ],
        [
          "p714",
          "डेमो फल-सब्जी विक्रेता 02",
          "🙏 नमस्कार! ताजे फल, हरी सब्जियाँ एवं मौसमी कृषि उत्पाद उपलब्ध हैं।",
          "",
          "Farmers/7.jpeg",
          "भमौरी खुर्द",
          "Farmers/7.jpeg",
          "सुबह 8 बजे से शाम 6 बजे तक",
          "मौसमी फल एवं हरी सब्जियाँ",
          "खुदरा एवं थोक बिक्री",
          "सुबह 8 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= COLD STORAGE ================= */

    {
      id: "Cold",
      name: "कोल्ड स्टोरेज Cold",
      image: "Farmers/8.jpeg",

      detailFields: [
        { key: "storageProducts", label: "भंडारण सामग्री", icon: "fa-boxes-stacked" },
        { key: "storageServices", label: "भंडारण सुविधा", icon: "fa-warehouse" },
        { key: "contactTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p715",
          "डेमो कोल्ड स्टोरेज 01",
          "🙏 नमस्कार! किसानों एवं व्यापारियों के लिए कृषि उत्पादों के सुरक्षित भंडारण संबंधी जानकारी उपलब्ध है।",
          "",
          "Farmers/8.jpeg",
          "भमौरी खुर्द",
          "Farmers/8.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "आलू, फल एवं अन्य कृषि उत्पाद",
          "ठंडे वातावरण में भंडारण की सुविधा",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ],
        [
          "p716",
          "डेमो भंडारण सेवा 02",
          "🙏 नमस्कार! फसल एवं अन्य कृषि उत्पादों के भंडारण की सुविधा संबंधी जानकारी के लिए संपर्क करें।",
          "",
          "Farmers/8.jpeg",
          "भमौरी खुर्द",
          "Farmers/8.jpeg",
          "सुबह 10 बजे से शाम 5 बजे तक",
          "आलू, फल एवं सब्जियाँ",
          "भंडारण एवं माल की उपलब्धता संबंधी जानकारी",
          "सुबह 10 बजे से शाम 5 बजे तक"
        ]
      ]
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},

/* =========================================================
   LEGAL — कानूनी सेवाएँ एवं वकील
========================================================= */

{
  id: "legal",
  name: "कानूनी सेवाएँ एवं वकील",
  icon: "fa-scale-balanced",
  description: "कानूनी सलाह, संपत्ति, टैक्स और अन्य सेवाओं से जुड़ी जानकारी",
  image: "Categories/Property.png",

  subcategories: [

    /* ================= PROPERTY ================= */

    {
      id: "Property",
      name: "Property प्रॉपर्टी डीलर",
      image: "Property/1.jpeg",

      detailFields: [
        { key: "propertyType", label: "प्रॉपर्टी का प्रकार", icon: "fa-house" },
        { key: "propertyServices", label: "उपलब्ध सेवाएँ", icon: "fa-file-contract" },
        { key: "serviceTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p901",
          "डेमो प्रॉपर्टी डीलर 01",
          "🙏 नमस्कार! हमारे यहाँ मकान, प्लॉट, जमीन खरीदने, बेचने एवं किराये पर लेने से संबंधित जानकारी उपलब्ध है।",
          "",
          "Property/1.jpeg",
          "भमौरी खुर्द",
          "Property/1.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "मकान, प्लॉट, कृषि भूमि",
          "खरीदना, बेचना एवं किराये पर लेना",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ],
        [
          "p902",
          "डेमो प्रॉपर्टी डीलर 02",
          "🙏 नमस्कार! प्रॉपर्टी से संबंधित जानकारी एवं खरीद-बिक्री में सहायता के लिए संपर्क करें।",
          "",
          "Property/1.jpeg",
          "भमौरी खुर्द",
          "Property/1.jpeg",
          "सुबह 10 बजे से शाम 7 बजे तक",
          "आवासीय एवं कृषि भूमि",
          "प्रॉपर्टी की जानकारी एवं सौदे में सहायता",
          "सुबह 10 बजे से शाम 7 बजे तक"
        ]
      ]
    },

    /* ================= LEADERS ================= */

    {
      id: "Leaders",
      name: "चुनाव व जनप्रतिनिधि Leaders",
      image: "Property/2.jpeg",

      detailFields: [
        { key: "publicServices", label: "संबंधित सेवाएँ", icon: "fa-users" },
        { key: "workArea", label: "कार्य क्षेत्र", icon: "fa-location-dot" },
        { key: "contactTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p903",
          "डेमो जनप्रतिनिधि 01",
          "🙏 नमस्कार! क्षेत्र के लोगों की समस्याओं, जनसुविधाओं एवं सामाजिक कार्यों से संबंधित जानकारी के लिए संपर्क करें।",
          "",
          "Property/2.jpeg",
          "भमौरी खुर्द",
          "Property/2.jpeg",
          "सुबह 10 बजे से शाम 6 बजे तक",
          "जनसमस्याएँ, जनसुविधाएँ एवं सामाजिक कार्य",
          "भमौरी खुर्द एवं आसपास का क्षेत्र",
          "सुबह 10 बजे से शाम 6 बजे तक"
        ],
        [
          "p904",
          "डेमो जनप्रतिनिधि 02",
          "🙏 नमस्कार! चुनाव एवं स्थानीय जनप्रतिनिधियों से जुड़ी जानकारी और जनसंपर्क के लिए संपर्क करें।",
          "",
          "Property/2.jpeg",
          "भमौरी खुर्द",
          "Property/2.jpeg",
          "सुबह 9 बजे से शाम 5 बजे तक",
          "जनसंपर्क एवं स्थानीय समस्याओं से संबंधित जानकारी",
          "स्थानीय क्षेत्र",
          "सुबह 9 बजे से शाम 5 बजे तक"
        ]
      ]
    },

    /* ================= GST ================= */

    {
      id: "GST",
      name: "CA टैक्स-GST",
      image: "Property/3.jpeg",

      detailFields: [
        { key: "taxServices", label: "उपलब्ध सेवाएँ", icon: "fa-file-invoice" },
        { key: "businessServices", label: "व्यापार संबंधी सेवाएँ", icon: "fa-briefcase" },
        { key: "serviceTime", label: "सेवा का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p905",
          "डेमो CA एवं टैक्स सलाहकार 01",
          "🙏 नमस्कार! इनकम टैक्स रिटर्न, GST रजिस्ट्रेशन एवं टैक्स संबंधी कार्यों के लिए संपर्क करें।",
          "",
          "Property/3.jpeg",
          "भमौरी खुर्द",
          "Property/3.jpeg",
          "सुबह 10 बजे से शाम 6 बजे तक",
          "GST, ITR एवं टैक्स संबंधी कार्य",
          "व्यापार रजिस्ट्रेशन एवं अकाउंटिंग",
          "सुबह 10 बजे से शाम 6 बजे तक"
        ],
        [
          "p906",
          "डेमो टैक्स सेवा केंद्र 02",
          "🙏 नमस्कार! छोटे व्यापारियों एवं दुकानदारों के लिए GST और टैक्स फाइलिंग से जुड़ी सहायता उपलब्ध है।",
          "",
          "Property/3.jpeg",
          "भमौरी खुर्द",
          "Property/3.jpeg",
          "सुबह 9 बजे से शाम 5 बजे तक",
          "GST रिटर्न एवं इनकम टैक्स",
          "बिलिंग और अकाउंटिंग सहायता",
          "सुबह 9 बजे से शाम 5 बजे तक"
        ]
      ]
    },

    /* ================= INSURANCE ================= */

    {
      id: "Insurance",
      name: "Insurance बीमा",
      image: "Property/4.jpeg",

      detailFields: [
        { key: "insuranceType", label: "बीमा के प्रकार", icon: "fa-shield-halved" },
        { key: "insuranceServices", label: "उपलब्ध सेवाएँ", icon: "fa-file-shield" },
        { key: "contactTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p907",
          "डेमो बीमा सलाहकार 01",
          "🙏 नमस्कार! जीवन बीमा, स्वास्थ्य बीमा एवं अन्य बीमा योजनाओं की जानकारी के लिए संपर्क करें।",
          "",
          "Property/4.jpeg",
          "भमौरी खुर्द",
          "Property/4.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "जीवन, स्वास्थ्य एवं दुर्घटना बीमा",
          "नई पॉलिसी एवं पॉलिसी नवीनीकरण",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ],
        [
          "p908",
          "डेमो बीमा सेवा 02",
          "🙏 नमस्कार! वाहन, दुकान एवं अन्य संपत्ति बीमा से संबंधित जानकारी और सहायता के लिए संपर्क करें।",
          "",
          "Property/4.jpeg",
          "भमौरी खुर्द",
          "Property/4.jpeg",
          "सुबह 10 बजे से शाम 7 बजे तक",
          "वाहन, दुकान एवं संपत्ति बीमा",
          "पॉलिसी एवं क्लेम संबंधी सहायता",
          "सुबह 10 बजे से शाम 7 बजे तक"
        ]
      ]
    },

    /* ================= LAWYER ================= */

    {
      id: "Lawyer",
      name: "Lawyer वकील",
      image: "Property/5.jpeg",

      detailFields: [
        { key: "legalCases", label: "कानूनी मामले", icon: "fa-scale-balanced" },
        { key: "legalServices", label: "उपलब्ध सेवाएँ", icon: "fa-file-contract" },
        { key: "consultationTime", label: "परामर्श का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p909",
          "डेमो अधिवक्ता 01",
          "🙏 नमस्कार! सिविल, पारिवारिक एवं अन्य कानूनी मामलों में परामर्श और वकालत संबंधी सहायता के लिए संपर्क करें।",
          "",
          "Property/5.jpeg",
          "भमौरी खुर्द",
          "Property/5.jpeg",
          "सुबह 10 बजे से शाम 5 बजे तक",
          "सिविल, पारिवारिक एवं संपत्ति संबंधी मामले",
          "कानूनी सलाह एवं न्यायालय में पैरवी",
          "सुबह 10 बजे से शाम 5 बजे तक"
        ],
        [
          "p910",
          "डेमो अधिवक्ता 02",
          "🙏 नमस्कार! विभिन्न कानूनी विवादों, दस्तावेजों एवं न्यायालय संबंधी कार्यों के लिए संपर्क करें।",
          "",
          "Property/5.jpeg",
          "भमौरी खुर्द",
          "Property/5.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "आपराधिक एवं अन्य कानूनी मामले",
          "कानूनी परामर्श एवं दस्तावेज संबंधी सहायता",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ]
      ]
    },

    /* ================= LOAN ================= */

    {
      id: "Loan",
      name: "Loan लोन (ऋण)",
      image: "Property/6.jpeg",

      detailFields: [
        { key: "loanType", label: "ऋण के प्रकार", icon: "fa-money-bill-wave" },
        { key: "loanServices", label: "उपलब्ध सेवाएँ", icon: "fa-file-invoice-dollar" },
        { key: "serviceTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p911",
          "डेमो ऋण सलाहकार 01",
          "🙏 नमस्कार! व्यक्तिगत, व्यवसाय एवं कृषि ऋण की जानकारी और आवेदन संबंधी सहायता के लिए संपर्क करें।",
          "",
          "Property/6.jpeg",
          "भमौरी खुर्द",
          "Property/6.jpeg",
          "सुबह 9 बजे से शाम 6 बजे तक",
          "व्यक्तिगत, व्यवसाय एवं कृषि ऋण",
          "ऋण आवेदन एवं दस्तावेज संबंधी सहायता",
          "सुबह 9 बजे से शाम 6 बजे तक"
        ],
        [
          "p912",
          "डेमो ऋण सेवा केंद्र 02",
          "🙏 नमस्कार! बैंक एवं वित्तीय संस्थानों की ऋण योजनाओं की जानकारी के लिए संपर्क करें।",
          "",
          "Property/6.jpeg",
          "भमौरी खुर्द",
          "Property/6.jpeg",
          "सुबह 10 बजे से शाम 5 बजे तक",
          "होम लोन एवं वाहन ऋण",
          "आवेदन प्रक्रिया एवं दस्तावेज सहायता",
          "सुबह 10 बजे से शाम 5 बजे तक"
        ]
      ]
    },

    /* ================= PATWARI ================= */

    {
      id: "Patwari",
      name: "लेखपाल & Patwari",
      image: "Property/7.jpeg",

      detailFields: [
        { key: "revenueServices", label: "राजस्व संबंधी सेवाएँ", icon: "fa-landmark" },
        { key: "documentServices", label: "दस्तावेज संबंधी कार्य", icon: "fa-file-lines" },
        { key: "contactTime", label: "संपर्क का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p913",
          "डेमो लेखपाल सेवा 01",
          "🙏 नमस्कार! भूमि अभिलेख, खसरा-खतौनी एवं राजस्व संबंधी जानकारी के लिए संपर्क करें।",
          "",
          "Property/7.jpeg",
          "भमौरी खुर्द",
          "Property/7.jpeg",
          "सरकारी कार्यालय समय के अनुसार",
          "खसरा, खतौनी एवं भूमि अभिलेख संबंधी जानकारी",
          "राजस्व अभिलेख एवं आवेदन संबंधी मार्गदर्शन",
          "सरकारी कार्यालय समय के अनुसार"
        ],
        [
          "p914",
          "डेमो पटवारी सेवा 02",
          "🙏 नमस्कार! भूमि मापन एवं राजस्व रिकॉर्ड से जुड़ी जानकारी के लिए संपर्क करें।",
          "",
          "Property/7.jpeg",
          "भमौरी खुर्द",
          "Property/7.jpeg",
          "सरकारी कार्यालय समय के अनुसार",
          "भूमि मापन एवं राजस्व संबंधी जानकारी",
          "भूमि रिकॉर्ड संबंधी मार्गदर्शन",
          "सरकारी कार्यालय समय के अनुसार"
        ]
      ]
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},

// new category Rasan Khana Food
/* =========================================================
   FOOD — राशन एवं खाद्य सामग्री
========================================================= */

{
  id: "food",
  name: "राशन एवं खाद्य सामग्री",
  icon: "fa-basket-shopping",
  description: "राशन, किराना और खाद्य सामग्री से जुड़ी दुकानें",
  image: "Categories/Food.png",

  subcategories: [

    /* ================= CAKE & BAKERY ================= */

   {
  id: "Cake & Bakery",
  name: "Cake & Bakery",
  image: "Rasan Food/1.jpeg",

  detailFields: [
    { key: "bakeryItems", label: "उपलब्ध सामग्री", icon: "fa-cake-candles" },
    { key: "customOrder", label: "ऑर्डर की सुविधा", icon: "fa-clipboard-check" },
    { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
  ],

  providers: [
    [
      "p1001",
      "डेमो बेकरी 01",
      "🙏 नमस्कार! हमारे यहाँ ताजे ब्रेड, बिस्कुट, केक एवं अन्य बेकरी उत्पाद उपलब्ध हैं। 🎂",
      "",
      "Rasan Food/1.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/1.jpeg",
      "सुबह 8 बजे से रात 9 बजे तक",
      "ब्रेड, बिस्कुट, केक, पेस्ट्री और अन्य बेकरी उत्पाद",
      "हाँ, उपलब्ध है",
      "सुबह 8 बजे से रात 9 बजे तक"
    ],
    [
      "p1002",
      "डेमो बेकरी 02",
      "🙏 नमस्कार! जन्मदिन, शादी एवं अन्य खास अवसरों के लिए केक और बेकरी से जुड़े उत्पाद उपलब्ध हैं। 🎂",
      "",
      "Rasan Food/1.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/1.jpeg",
      "सुबह 9 बजे से रात 10 बजे तक",
      "केक, पेस्ट्री, बिस्कुट और नमकीन",
      "हाँ, ऑर्डर पर उपलब्ध है",
      "सुबह 9 बजे से रात 10 बजे तक"
    ]
  ]
},

    /* ================= HOTEL / DHABA ================= */

   {
  id: "Hotel",
  name: "Hotel / ढाबा / टिफिन",
  image: "Rasan Food/2.jpeg",

  detailFields: [
    { key: "foodType", label: "भोजन की सुविधा", icon: "fa-utensils" },
    { key: "delivery", label: "डिलीवरी की सुविधा", icon: "fa-motorcycle" },
    { key: "shopTime", label: "उपलब्ध समय", icon: "fa-clock" }
  ],

  providers: [
    [
      "p1003",
      "डेमो ढाबा 01",
      "🙏 नमस्कार! हमारे यहाँ स्वादिष्ट नाश्ता, दोपहर और रात के भोजन की सुविधा उपलब्ध है। 🍽️",
      "",
      "Rasan Food/2.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/2.jpeg",
      "सुबह 8 बजे से रात 10 बजे तक",
      "नाश्ता, दाल, सब्जी, रोटी, चावल और थाली",
      "हाँ, उपलब्ध है",
      "सुबह 8 बजे से रात 10 बजे तक"
    ],
    [
      "p1004",
      "डेमो टिफिन सेवा 02",
      "🙏 नमस्कार! घर और ऑफिस के लिए साफ-सुथरा, ताजा एवं घर जैसा भोजन टिफिन के माध्यम से उपलब्ध है। 🍱",
      "",
      "Rasan Food/2.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/2.jpeg",
      "सुबह 7 बजे से रात 9 बजे तक",
      "दाल, सब्जी, रोटी, चावल और दैनिक टिफिन",
      "हाँ, घर तक डिलीवरी उपलब्ध है",
      "सुबह 7 बजे से रात 9 बजे तक"
    ]
  ]
},

    /* ================= KIRANA ================= */

    {
      id: "Kirana",
      name: "Kirana किराना",
      image: "Rasan Food/3.jpeg",

      detailFields: [
        { key: "shopItems", label: "उपलब्ध सामान", icon: "fa-basket-shopping" },
        { key: "homeDelivery", label: "होम डिलीवरी", icon: "fa-truck" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
  "p1005",
  "हरिओम की दुकान",
  "🙏 नमस्कार! हमारे यहाँ रोजमर्रा की जरूरत का सभी प्रकार का किराना सामान उपलब्ध है। 🛒",
  "7247835971",
  "Rasan Food/3.jpeg",
  "भमौरी खुर्द",

  "Rasan Food/3.jpeg",                  // Detail Image
  "सुबह 8 बजे से रात 9 बजे तक",        // Availability

  "राशन, दाल, चावल, तेल, मसाले",      // उपलब्ध सामान
  "हाँ, उपलब्ध है",                     // होम डिलीवरी
  "सुबह 8 बजे से रात 9 बजे तक"        // दुकान का समय
],
        [
          "p1006",
        "हरिओम की दुकान",
  "🙏 नमस्कार! हमारे यहाँ रोजमर्रा की जरूरत का सभी प्रकार का किराना सामान उपलब्ध है। 🛒",
  "7247835971",
  "Rasan Food/3.jpeg",
  "भमौरी खुर्द",

  "Rasan Food/3.jpeg",                  // Detail Image
  "सुबह 8 बजे से रात 9 बजे तक",        // Availability

  "राशन, दाल, चावल, तेल, मसाले",      // उपलब्ध सामान
  "हाँ, उपलब्ध है",                     // होम डिलीवरी
  "सुबह 8 बजे से रात 9 बजे तक"     
        ],
        [
          "p1007",
         "हरिओम की दुकान",
  "🙏 नमस्कार! हमारे यहाँ रोजमर्रा की जरूरत का सभी प्रकार का किराना सामान उपलब्ध है। 🛒",
  "7247835971",
  "Rasan Food/3.jpeg",
  "भमौरी खुर्द",

  "Rasan Food/3.jpeg",                  // Detail Image
  "सुबह 8 बजे से रात 9 बजे तक",        // Availability

  "राशन, दाल, चावल, तेल, मसाले",      // उपलब्ध सामान
  "हाँ, उपलब्ध है",                     // होम डिलीवरी
  "सुबह 8 बजे से रात 9 बजे तक"     
        ],
        [
          "p1008",
          "हरिओम की दुकान",
  "🙏 नमस्कार! हमारे यहाँ रोजमर्रा की जरूरत का सभी प्रकार का किराना सामान उपलब्ध है। 🛒",
  "7247835971",
  "Rasan Food/3.jpeg",
  "भमौरी खुर्द",

  "Rasan Food/3.jpeg",                  // Detail Image
  "सुबह 8 बजे से रात 9 बजे तक",        // Availability

  "राशन, दाल, चावल, तेल, मसाले",      // उपलब्ध सामान
  "हाँ, उपलब्ध है",                     // होम डिलीवरी
  "सुबह 8 बजे से रात 9 बजे तक"     
        ]
      ]
    },

    /* ================= MILKMAN / DAIRY ================= */

    {
      id: "Milkman",
      name: "Milkman दूध डेयरी",
      image: "Rasan Food/4.jpeg",

      detailFields: [
        { key: "milkType", label: "दूध का प्रकार", icon: "fa-cow" },
        { key: "milkPrice", label: "दूध की कीमत", icon: "fa-indian-rupee-sign" },
        { key: "dairyTime", label: "डेयरी का समय", icon: "fa-clock" },
        { key: "otherProducts", label: "अन्य उत्पाद", icon: "fa-box-open" }
      ],

      providers: [

        [
          "p1009",
          "कृपाराम डेयरी PVT LTD",
          "🙏 नमस्कार! मैं हरिओम सिंह, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "7247835971",
          "https://liladhar.co.in/wp-content/uploads/2025/04/logo-1-1.png",
          "भमौरी खुर्द",
          "me.png",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1010",
          "परम डेयरी PVT LTD",
          "🙏 नमस्कार! मैं हरिओम सिंह, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "7247835971",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0cjABOKsw6lMbxXYGY8h1oupEOr8dOv70grgoaqyukw&s",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1011",
          "पारस डेयरी PVT LTD",
          "🙏 नमस्कार! मैं हरिओम सिंह, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "7247835971",
          "https://www.parasdairy.com/images/logo-two.png",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1012",
          "प्रमोद डेयरी",
          "🙏 नमस्कार! मैं प्रमोद, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "7247835971",
          "Rasan Food/4.jpeg",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1013",
          "मधुसूदन डेयरी PVT LTD",
          "🙏 नमस्कार! मैं कुलदीप शर्मा, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "",
          "https://madhusudanworld.com/assets/images/logo.png",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1014",
          "मधुसूदन डेयरी PVT LTD",
          "🙏 नमस्कार! मेरा नाम बनारसी दास है। गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "",
          "https://madhusudanworld.com/assets/images/logo.png",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1015",
          "मनोज डेयरी",
          "🙏 नमस्कार! मैं मनोज, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "",
          "Rasan Food/4.jpeg",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ],

        [
          "p1016",
          "आनंदा डेयरी PVT LTD",
          "🙏 नमस्कार! मैं हरिओम पचोमार, गाँव के पशुपालक अपनी गाय और भैंस का दूध हमारी डेयरी पर बेचते हैं। दूध खरीदने एवं बेचने के लिए संपर्क करें। 🐄🥛",
          "",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNJmCV7R1GrAEspFgqUMWtPEkyPQcr7XhjvRtrm6_2IxqGiwlg3xc1X7A&s=10",
          "भमौरी खुर्द",
          "imgs/kriparam-details.jpeg",
          "सुबह 7 बजे से रात 9 बजे तक",
          "गाय और भैंस दोनों का दूध",
          "₹60 प्रति लीटर",
          "सुबह 7–10 और शाम 5–8 बजे",
          "दही, पनीर, घी और मक्खन"
        ]

      ]
    },

    /* ================= SWEETS ================= */

    {
  id: "Sweets",
  name: "मिठाई-समोसा Sweets",
  image: "Rasan Food/5.jpeg",

  detailFields: [
    { key: "sweetItems", label: "उपलब्ध मिठाइयाँ", icon: "fa-candy-cane" },
    { key: "orderFacility", label: "ऑर्डर की सुविधा", icon: "fa-clipboard-check" },
    { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
  ],

  providers: [
    [
      "p1017",
      "डेमो मिठाई दुकान 01",
      "🙏 नमस्कार! हमारे यहाँ ताजी मिठाइयाँ, समोसे और पारंपरिक पकवान उपलब्ध हैं। 🍬",
      "",
      "Rasan Food/5.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/5.jpeg",
      "सुबह 8 बजे से रात 9 बजे तक",
      "लड्डू, बर्फी, गुलाब जामुन, रसगुल्ला और समोसे",
      "हाँ, उपलब्ध है",
      "सुबह 8 बजे से रात 9 बजे तक"
    ],
    [
      "p1018",
      "डेमो मिठाई दुकान 02",
      "🙏 नमस्कार! त्योहारों, शादी-विवाह एवं अन्य समारोहों के लिए मिठाइयाँ और विशेष पकवान ऑर्डर पर उपलब्ध हैं। 🎉",
      "",
      "Rasan Food/5.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/5.jpeg",
      "सुबह 9 बजे से रात 10 बजे तक",
      "काजू कतली, पेड़ा, जलेबी, रसगुल्ला और अन्य मिठाइयाँ",
      "हाँ, विशेष ऑर्डर उपलब्ध हैं",
      "सुबह 9 बजे से रात 10 बजे तक"
    ]
  ]
},

   /* ================= PANI PURI ================= */

{
  id: "Pani Puri",
  name: "चाट-टिक्की Pani Puri",
  image: "Rasan Food/6.jpeg",

  detailFields: [
    { key: "foodItems", label: "उपलब्ध व्यंजन", icon: "fa-bowl-food" },
    { key: "priceRange", label: "कीमत", icon: "fa-indian-rupee-sign" },
    { key: "shopTime", label: "उपलब्ध समय", icon: "fa-clock" }
  ],

  providers: [
    [
      "p1019",
      "डेमो चाट सेंटर 01",
      "🙏 नमस्कार! हमारे यहाँ गोलगप्पे, आलू टिक्की, पापड़ी चाट और अन्य स्वादिष्ट नाश्ते उपलब्ध हैं। 😋",
      "",
      "Rasan Food/6.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/6.jpeg",
      "शाम 4 बजे से रात 10 बजे तक",
      "गोलगप्पे, आलू टिक्की, पापड़ी चाट, दही भल्ले और समोसा चाट",
      "₹20 से ₹60 तक",
      "शाम 4 बजे से रात 10 बजे तक"
    ],
    [
      "p1020",
      "डेमो चाट सेंटर 02",
      "🙏 नमस्कार! हमारे यहाँ ताजी और स्वादिष्ट चाट, टिक्की एवं कई तरह के नाश्ते उपलब्ध हैं। 🌶️",
      "",
      "Rasan Food/6.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/6.jpeg",
      "शाम 5 बजे से रात 9 बजे तक",
      "पानी पूरी, आलू टिक्की, भेलपुरी, चना चाट और दही पूरी",
      "₹20 से ₹80 तक",
      "शाम 5 बजे से रात 9 बजे तक"
    ]
  ]
},

   /* ================= JUICE & ICE CREAM ================= */

{
  id: "Juice",
  name: "Juice आइसक्रीम",
  image: "Rasan Food/7.jpeg",

  detailFields: [
    { key: "juiceItems", label: "उपलब्ध उत्पाद", icon: "fa-glass-water" },
    { key: "homeDelivery", label: "होम डिलीवरी", icon: "fa-truck" },
    { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
  ],

  providers: [
    [
      "p1021",
      "डेमो जूस सेंटर 01",
      "🙏 नमस्कार! हमारे यहाँ ताजे फलों का जूस, शेक और ठंडे पेय पदार्थ उपलब्ध हैं। 🥤",
      "7247835971",
      "Rasan Food/7.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/7.jpeg",
      "सुबह 10 बजे से रात 9 बजे तक",
      "मौसमी फलों का जूस, मैंगो शेक, बनाना शेक और अन्य ठंडे पेय",
      "हाँ, उपलब्ध है",
      "सुबह 10 बजे से रात 9 बजे तक"
    ],
    [
      "p1022",
      "डेमो आइसक्रीम सेंटर 02",
      "🙏 नमस्कार! हमारे यहाँ अलग-अलग स्वाद की आइसक्रीम, कुल्फी और ठंडी मिठाइयाँ उपलब्ध हैं। 🍦",
      "",
      "Rasan Food/7.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/7.jpeg",
      "दोपहर 12 बजे से रात 10 बजे तक",
      "वनीला, चॉकलेट, स्ट्रॉबेरी, बटरस्कॉच आइसक्रीम और कुल्फी",
      "हाँ, उपलब्ध है",
      "दोपहर 12 बजे से रात 10 बजे तक"
    ]
  ]
},
    /* ================= PAAN ================= */

{
  id: "Paan",
  name: "Paan पान की दुकान",
  image: "Rasan Food/8.jpeg",

  detailFields: [
    { key: "paanItems", label: "उपलब्ध सामग्री", icon: "fa-store" },
    { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
  ],

  providers: [
    [
      "p1023",
      "डेमो पान दुकान 01",
      "🙏 नमस्कार! हमारे यहाँ मीठा पान, सादा पान और पान से जुड़ी अन्य सामग्री उपलब्ध है। 🌿",
      "",
      "Rasan Food/8.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/8.jpeg",
      "सुबह 8 बजे से रात 10 बजे तक",
      "मीठा पान, सादा पान, पान मसाला और अन्य सामग्री",
      "सुबह 8 बजे से रात 10 बजे तक"
    ],
    [
      "p1024",
      "डेमो पान दुकान 02",
      "🙏 नमस्कार! हमारे यहाँ पान के साथ रोजमर्रा की छोटी जरूरत का सामान भी उपलब्ध है। 🏪",
      "",
      "Rasan Food/8.jpeg",
      "भमौरी खुर्द",
      "Rasan Food/8.jpeg",
      "सुबह 9 बजे से रात 11 बजे तक",
      "मीठा पान, सादा पान, इलायची, सौंफ और अन्य छोटी सामग्री",
      "सुबह 9 बजे से रात 11 बजे तक"
    ]
  ]
}

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},



/* =========================================================
   ELECTRONICS — इलेक्ट्रॉनिक्स एवं इलेक्ट्रिकल सेवाएँ
========================================================= */

{
  id: "electronics",
  // name: "Electronics",
  icon: "fa-plug",
  description: "इलेक्ट्रॉनिक सामान और मरम्मत से जुड़ी सेवाएँ",
  image: "Categories/Electronics.png",

  subcategories: [

    /* ================= MOBILE ================= */

    {
      id: "Mobile",
      name: "Mobile मोबाइल",
      image: "Electronics/1.jpeg",

      detailFields: [
        { key: "repairServices", label: "मोबाइल सेवाएँ", icon: "fa-screwdriver-wrench" },
        { key: "mobileSales", label: "मोबाइल की उपलब्धता", icon: "fa-mobile-screen" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1101",
          "मामा भांजा मोबाइल रिपेयरिंग सेंटर",
          "🙏 नमस्कार! मैं विकास, हमारे यहाँ सभी प्रकार के📱 मोबाइल की मरम्मत का कार्य संतोषजनक तरीके से किया जाता है। साथ ही नए एवं पुराने मोबाइल फोन उचित कीमत पर उपलब्ध हैं। मोबाइल रिपेयरिंग, मोबाइल की खराबी ठीक करवाने एवं नया-पुराना मोबाइल खरीदने के लिए संपर्क करें।",
          "8010602400",
          "Categories/Electronics.png",
          "आलमपुर चौराहा, अभिलाष कैलाश किराना स्टोर के बराबर।",
          "Categories/Electronics.png",
          "दुकान के समय में संपर्क करें",
          "सभी प्रकार के मोबाइल की मरम्मत एवं मोबाइल रिपेयरिंग",
          "नए एवं पुराने मोबाइल फोन उपलब्ध हैं",
          "दुकान के समय में संपर्क करें"
        ],
        [
          "p1102",
          "मामा भांजा मोबाइल रिपेयरिंग सेंटर",
          "🙏 नमस्कार! मैं विकास, हमारे यहाँ सभी प्रकार के📱 मोबाइल की मरम्मत का कार्य संतोषजनक तरीके से किया जाता है। साथ ही नए एवं पुराने मोबाइल फोन उचित कीमत पर उपलब्ध हैं। मोबाइल रिपेयरिंग, मोबाइल की खराबी ठीक करवाने एवं नया-पुराना मोबाइल खरीदने के लिए संपर्क करें।",
          "",
          "Categories/Electronics.png",
          "आलमपुर चौराहा, अभिलाष कैलाश किराना स्टोर के बराबर।",
          "Categories/Electronics.png",
          "दुकान के समय में संपर्क करें",
          "मोबाइल की खराबी ठीक करना एवं रिपेयरिंग",
          "नए एवं पुराने मोबाइल फोन उपलब्ध हैं",
          "दुकान के समय में संपर्क करें"
        ],
        [
          "p1103",
          "मामा भांजा मोबाइल रिपेयरिंग सेंटर",
          "🙏 नमस्कार! मैं विकास, हमारे यहाँ सभी प्रकार के📱 मोबाइल की मरम्मत का कार्य संतोषजनक तरीके से किया जाता है। साथ ही नए एवं पुराने मोबाइल फोन उचित कीमत पर उपलब्ध हैं। मोबाइल रिपेयरिंग, मोबाइल की खराबी ठीक करवाने एवं नया-पुराना मोबाइल खरीदने के लिए संपर्क करें।",
          "",
          "Categories/Electronics.png",
          "आलमपुर चौराहा, अभिलाष कैलाश किराना स्टोर के बराबर।",
          "Categories/Electronics.png",
          "दुकान के समय में संपर्क करें",
          "मोबाइल रिपेयरिंग एवं तकनीकी खराबियों का समाधान",
          "नए एवं पुराने मोबाइल फोन उपलब्ध हैं",
          "दुकान के समय में संपर्क करें"
        ]
      ]
    },

    /* ================= TV & FRIDGE ================= */

    {
      id: "TV-Fridge",
      name: "TV-Fridge दुकान",
      image: "Electronics/2.jpeg",

      detailFields: [
        { key: "availableProducts", label: "उपलब्ध सामान", icon: "fa-tv" },
        { key: "repairFacility", label: "मरम्मत की सुविधा", icon: "fa-screwdriver-wrench" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1111",
          "डेमो TV-Fridge दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ टीवी, फ्रिज एवं अन्य इलेक्ट्रॉनिक सामान उपलब्ध हैं। खरीदारी और जानकारी के लिए संपर्क करें। 📺",
          "",
          "Electronics/2.jpeg",
          "भमौरी खुर्द",
          "Electronics/2.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "टीवी, फ्रिज और अन्य इलेक्ट्रॉनिक उपकरण",
          "मरम्मत की सुविधा के लिए संपर्क करें",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1112",
          "डेमो TV-Fridge दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ घरेलू उपयोग के लिए टीवी, फ्रिज और इलेक्ट्रॉनिक उपकरण उपलब्ध हैं। 📺",
          "",
          "Electronics/2.jpeg",
          "भमौरी खुर्द",
          "Electronics/2.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "टीवी, फ्रिज और इलेक्ट्रॉनिक सामान",
          "मरम्मत की सुविधा के लिए संपर्क करें",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= AC & FRIDGE REPAIR ================= */

    {
      id: "AC-Fridge",
      name: "AC-Fridge रिपेयर",
      image: "Electronics/3.jpeg",

      detailFields: [
        { key: "repairServices", label: "मरम्मत की सेवाएँ", icon: "fa-screwdriver-wrench" },
        { key: "homeService", label: "घर पर सर्विस", icon: "fa-house" },
        { key: "serviceTime", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1105",
          "डेमो रिपेयर सेवा 01",
          "🙏 नमस्कार! हमारे यहाँ AC, फ्रिज एवं अन्य इलेक्ट्रॉनिक उपकरणों की मरम्मत की सुविधा उपलब्ध है।",
          "",
          "Electronics/3.jpeg",
          "भमौरी खुर्द",
          "Electronics/3.jpeg",
          "सुबह 9 बजे से शाम 7 बजे तक",
          "AC और फ्रिज की जाँच एवं मरम्मत",
          "घर पर सर्विस के लिए संपर्क करें",
          "सुबह 9 बजे से शाम 7 बजे तक"
        ],
        [
          "p1106",
          "डेमो रिपेयर सेवा 02",
          "🙏 नमस्कार! AC और फ्रिज से जुड़ी खराबियों को ठीक करवाने के लिए संपर्क करें।",
          "",
          "Electronics/3.jpeg",
          "भमौरी खुर्द",
          "Electronics/3.jpeg",
          "सुबह 10 बजे से शाम 7 बजे तक",
          "AC, फ्रिज एवं कूलिंग से जुड़ी मरम्मत",
          "घर पर सर्विस के लिए संपर्क करें",
          "सुबह 10 बजे से शाम 7 बजे तक"
        ]
      ]
    },

    /* ================= ELECTRICAL SHOP ================= */

    {
      id: "electrical-shop",
      name: "इलेक्ट्रिकल दुकान",
      image: "Electronics/4.jpeg",

      detailFields: [
        { key: "electricalItems", label: "उपलब्ध सामान", icon: "fa-plug" },
        { key: "homeDelivery", label: "होम डिलीवरी", icon: "fa-truck" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1107",
          "डेमो इलेक्ट्रिकल दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ घर एवं दुकानों में उपयोग होने वाला बिजली का सामान उपलब्ध है। ⚡",
          "",
          "Electronics/4.jpeg",
          "भमौरी खुर्द",
          "Electronics/4.jpeg",
          "सुबह 8 बजे से रात 9 बजे तक",
          "बिजली के तार, स्विच, बोर्ड, सॉकेट और अन्य सामान",
          "जानकारी के लिए संपर्क करें",
          "सुबह 8 बजे से रात 9 बजे तक"
        ],
        [
          "p1108",
          "डेमो इलेक्ट्रिकल दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ लाइट, पंखे और अन्य इलेक्ट्रिकल सामग्री उपलब्ध है। 💡",
          "",
          "Electronics/4.jpeg",
          "भमौरी खुर्द",
          "Electronics/4.jpeg",
          "सुबह 9 बजे से रात 8 बजे तक",
          "LED लाइट, पंखे, वायरिंग सामग्री और इलेक्ट्रिकल उपकरण",
          "जानकारी के लिए संपर्क करें",
          "सुबह 9 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= HOME APPLIANCE REPAIR ================= */

    {
      id: "appliance-repair",
      name: "घरेलू उपकरण मरम्मत",
      image: "Electronics/5.jpeg",

      detailFields: [
        { key: "applianceServices", label: "मरम्मत की सेवाएँ", icon: "fa-gears" },
        { key: "homeService", label: "घर पर सर्विस", icon: "fa-house" },
        { key: "serviceTime", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1109",
          "डेमो उपकरण मरम्मत 01",
          "🙏 नमस्कार! कूलर, पंखे और वॉशिंग मशीन जैसे घरेलू उपकरणों की मरम्मत के लिए संपर्क करें।",
          "",
          "Electronics/5.jpeg",
          "भमौरी खुर्द",
          "Electronics/5.jpeg",
          "सुबह 9 बजे से शाम 7 बजे तक",
          "कूलर, पंखे और वॉशिंग मशीन की मरम्मत",
          "घर पर सर्विस के लिए संपर्क करें",
          "सुबह 9 बजे से शाम 7 बजे तक"
        ],
        [
          "p1110",
          "डेमो उपकरण मरम्मत 02",
          "🙏 नमस्कार! फ्रिज और अन्य घरेलू इलेक्ट्रॉनिक उपकरणों की मरम्मत की सुविधा उपलब्ध है।",
          "",
          "Electronics/5.jpeg",
          "भमौरी खुर्द",
          "Electronics/5.jpeg",
          "सुबह 10 बजे से शाम 7 बजे तक",
          "फ्रिज एवं अन्य घरेलू इलेक्ट्रॉनिक उपकरणों की मरम्मत",
          "घर पर सर्विस के लिए संपर्क करें",
          "सुबह 10 बजे से शाम 7 बजे तक"
        ]
      ]
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
}
,

/* =========================================================
   FASHION — कपड़े, जूते एवं फैशन
========================================================= */

{
  id: "fashion",
  // name: "कपड़े, जूते एवं फैशन",
  icon: "fa-shirt",
  description: "कपड़े, जूते और फैशन से जुड़ी दुकानें",
  image: "Categories/Fashion.png",

  subcategories: [

    /* ================= GENTS & KIDS ================= */

    {
      id: "Gents & Kids",
      name: "Gents & Kids कपड़े",
      image: "Clothes Fashion/1.jpeg",

      detailFields: [
        { key: "clothingItems", label: "उपलब्ध कपड़े", icon: "fa-shirt" },
        { key: "sizes", label: "उपलब्ध साइज", icon: "fa-ruler" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1201",
          "डेमो कपड़ा दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ पुरुषों, महिलाओं और बच्चों के लिए विभिन्न प्रकार के कपड़े उपलब्ध हैं। 👕",
          "",
          "Clothes Fashion/1.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/1.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "शर्ट, टी-शर्ट, जींस, पैंट, कुर्ती और बच्चों के कपड़े",
          "सभी सामान्य साइज उपलब्ध",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1202",
          "डेमो कपड़ा दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ दैनिक उपयोग और फैशन के लिए नए डिजाइन के कपड़े उपलब्ध हैं।",
          "",
          "Clothes Fashion/1.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/1.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "पुरुषों, महिलाओं और बच्चों के फैशन कपड़े",
          "अलग-अलग साइज उपलब्ध",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= LADIES ================= */

    {
      id: "Ladies",
      name: "Ladies साड़ी-सूट",
      image: "Clothes Fashion/2.jpeg",

      detailFields: [
        { key: "ladiesItems", label: "उपलब्ध परिधान", icon: "fa-person-dress" },
        { key: "stitching", label: "सिलाई की सुविधा", icon: "fa-scissors" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1203",
          "डेमो लेडीज वियर 01",
          "🙏 नमस्कार! हमारे यहाँ महिलाओं के लिए साड़ी, सूट और विभिन्न प्रकार के आकर्षक परिधान उपलब्ध हैं। 🌸",
          "",
          "Clothes Fashion/2.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/2.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "साड़ी, सूट, सलवार-कमीज, कुर्ती और दुपट्टे",
          "सिलाई की सुविधा के लिए संपर्क करें",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1204",
          "डेमो लेडीज वियर 02",
          "🙏 नमस्कार! हमारे यहाँ महिलाओं के लिए नए डिजाइन के साड़ी-सूट और फैशन परिधान उपलब्ध हैं।",
          "",
          "Clothes Fashion/2.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/2.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "साड़ी, सूट, डिजाइनर कुर्ती और अन्य परिधान",
          "सिलाई की सुविधा के लिए संपर्क करें",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= FOOTWEAR ================= */

    {
      id: "Footwear",
      name: "Footwear जूते-चप्पल",
      image: "Clothes Fashion/3.jpeg",

      detailFields: [
        { key: "footwearItems", label: "उपलब्ध फुटवियर", icon: "fa-shoe-prints" },
        { key: "availableSizes", label: "उपलब्ध साइज", icon: "fa-ruler" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1205",
          "डेमो फुटवियर दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ पुरुषों, महिलाओं और बच्चों के लिए जूते, चप्पल एवं सैंडल उपलब्ध हैं। 👟",
          "",
          "Clothes Fashion/3.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/3.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "जूते, चप्पल, सैंडल और स्पोर्ट्स शूज",
          "अलग-अलग साइज उपलब्ध",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1206",
          "डेमो फुटवियर दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ दैनिक उपयोग और फैशन के लिए विभिन्न प्रकार के फुटवियर उपलब्ध हैं।",
          "",
          "Clothes Fashion/3.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/3.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "पुरुषों एवं महिलाओं के जूते, चप्पल और सैंडल",
          "अलग-अलग साइज उपलब्ध",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= COSMETIC ================= */

    {
      id: "Cosmetic",
      name: "Cosmetic श्रृंगार",
      image: "Clothes Fashion/4.jpeg",

      detailFields: [
        { key: "cosmeticItems", label: "उपलब्ध सामग्री", icon: "fa-palette" },
        { key: "beautyProducts", label: "ब्यूटी उत्पाद", icon: "fa-wand-magic-sparkles" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1207",
          "डेमो कॉस्मेटिक दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ मेकअप, श्रृंगार और दैनिक उपयोग के सौंदर्य उत्पाद उपलब्ध हैं। 💄",
          "",
          "Clothes Fashion/4.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/4.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "लिपस्टिक, काजल, नेल पॉलिश, बिंदी और चूड़ियाँ",
          "फेस क्रीम, मेकअप और अन्य सौंदर्य उत्पाद",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1208",
          "डेमो कॉस्मेटिक दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ महिलाओं के लिए श्रृंगार, मेकअप और पर्सनल केयर का सामान उपलब्ध है।",
          "",
          "Clothes Fashion/4.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/4.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "बिंदी, चूड़ियाँ, कंगन, लिपस्टिक और अन्य श्रृंगार सामग्री",
          "स्किन केयर और ब्यूटी उत्पाद",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= IRON / PRESS ================= */

    {
      id: "Iron",
      name: "Iron कपड़ा प्रेस",
      image: "Clothes Fashion/5.jpeg",

      detailFields: [
        { key: "pressServices", label: "उपलब्ध सेवाएँ", icon: "fa-shirt" },
        { key: "pickupDelivery", label: "कपड़े लेने-देने की सुविधा", icon: "fa-truck" },
        { key: "serviceTime", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1209",
          "डेमो कपड़ा प्रेस 01",
          "🙏 नमस्कार! हमारे यहाँ कपड़ों की प्रेस एवं इस्त्री का कार्य सावधानीपूर्वक किया जाता है।",
          "",
          "Clothes Fashion/5.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/5.jpeg",
          "सुबह 8 बजे से रात 8 बजे तक",
          "शर्ट, पैंट, साड़ी और अन्य कपड़ों की प्रेस",
          "कपड़े लेने-देने के लिए संपर्क करें",
          "सुबह 8 बजे से रात 8 बजे तक"
        ],
        [
          "p1210",
          "डेमो कपड़ा प्रेस 02",
          "🙏 नमस्कार! हमारे यहाँ दैनिक उपयोग के कपड़ों की प्रेस और इस्त्री की सुविधा उपलब्ध है।",
          "",
          "Clothes Fashion/5.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/5.jpeg",
          "सुबह 9 बजे से शाम 7 बजे तक",
          "सभी प्रकार के सामान्य कपड़ों की प्रेस",
          "सुविधा के लिए संपर्क करें",
          "सुबह 9 बजे से शाम 7 बजे तक"
        ]
      ]
    },

    /* ================= TAILOR ================= */

    {
      id: "Tailor",
      name: "Tailor दर्जी",
      image: "Clothes Fashion/6.jpeg",

      detailFields: [
        { key: "stitchingServices", label: "सिलाई की सेवाएँ", icon: "fa-scissors" },
        { key: "alteration", label: "फिटिंग एवं सुधार", icon: "fa-ruler-combined" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1211",
          "डेमो दर्जी 01",
          "🙏 नमस्कार! हमारे यहाँ नए कपड़ों की सिलाई और सही फिटिंग का कार्य किया जाता है।",
          "",
          "Clothes Fashion/6.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/6.jpeg",
          "सुबह 9 बजे से रात 8 बजे तक",
          "शर्ट, पैंट, कुर्ता-पायजामा और अन्य कपड़ों की सिलाई",
          "कपड़ों की फिटिंग एवं सुधार उपलब्ध",
          "सुबह 9 बजे से रात 8 बजे तक"
        ],
        [
          "p1212",
          "डेमो दर्जी 02",
          "🙏 नमस्कार! हमारे यहाँ महिलाओं के कपड़ों की सिलाई और डिजाइन के अनुसार फिटिंग की सुविधा उपलब्ध है।",
          "",
          "Clothes Fashion/6.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/6.jpeg",
          "सुबह 10 बजे से रात 7 बजे तक",
          "ब्लाउज, सूट, सलवार-कमीज और अन्य कपड़ों की सिलाई",
          "फिटिंग एवं कपड़ों में बदलाव उपलब्ध",
          "सुबह 10 बजे से रात 7 बजे तक"
        ]
      ]
    },

    /* ================= COSMETICS & BEAUTY ================= */

    {
      id: "cosmetics",
      name: "कॉस्मेटिक्स एवं ब्यूटी",
      image: "Clothes Fashion/7.jpeg",

      detailFields: [
        { key: "beautyItems", label: "उपलब्ध उत्पाद", icon: "fa-spa" },
        { key: "personalCare", label: "पर्सनल केयर", icon: "fa-heart" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1213",
          "डेमो कॉस्मेटिक दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ मेकअप और सौंदर्य से जुड़े विभिन्न प्रकार के उत्पाद उपलब्ध हैं। 💄",
          "",
          "Clothes Fashion/7.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/7.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "मेकअप किट, लिपस्टिक, फाउंडेशन और अन्य ब्यूटी उत्पाद",
          "स्किन केयर एवं पर्सनल केयर सामग्री",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1214",
          "डेमो कॉस्मेटिक दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ दैनिक उपयोग और पर्सनल केयर के लिए सौंदर्य उत्पाद उपलब्ध हैं।",
          "",
          "Clothes Fashion/7.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/7.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "क्रीम, फेस वॉश, शैंपू, मेकअप और अन्य उत्पाद",
          "पर्सनल केयर एवं ब्यूटी सामग्री",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    },

    /* ================= FASHION ACCESSORIES ================= */

    {
      id: "fashion-accessories",
      name: "फैशन एवं एक्सेसरीज़",
      image: "Clothes Fashion/8.jpeg",

      detailFields: [
        { key: "accessoryItems", label: "उपलब्ध एक्सेसरीज़", icon: "fa-bag-shopping" },
        { key: "brands", label: "उपलब्ध विकल्प", icon: "fa-tags" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1215",
          "डेमो फैशन दुकान 01",
          "🙏 नमस्कार! हमारे यहाँ फैशन और दैनिक उपयोग के लिए विभिन्न प्रकार की एक्सेसरीज़ उपलब्ध हैं।",
          "",
          "Clothes Fashion/8.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/8.jpeg",
          "सुबह 9 बजे से रात 9 बजे तक",
          "हैंडबैग, पर्स, बेल्ट और अन्य फैशन एक्सेसरीज़",
          "अलग-अलग डिजाइन और विकल्प उपलब्ध",
          "सुबह 9 बजे से रात 9 बजे तक"
        ],
        [
          "p1216",
          "डेमो फैशन दुकान 02",
          "🙏 नमस्कार! हमारे यहाँ घड़ी, चश्मे और फैशन से जुड़ी अन्य उपयोगी सामग्री उपलब्ध है।",
          "",
          "Clothes Fashion/8.jpeg",
          "भमौरी खुर्द",
          "Clothes Fashion/8.jpeg",
          "सुबह 10 बजे से रात 8 बजे तक",
          "घड़ी, चश्मे, पर्स और अन्य फैशन सामान",
          "अलग-अलग डिजाइन और विकल्प उपलब्ध",
          "सुबह 10 बजे से रात 8 बजे तक"
        ]
      ]
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},


/* =========================================================
   OTHER SERVICES — अन्य सेवाएँ
========================================================= */

{
  id: "other-services",
  // name: "अन्य सेवाएँ Daily",
  icon: "fa-solid fa-layer-group",
  description: "रोजमर्रा की अन्य उपयोगी सेवाओं से जुड़ी जानकारी",
  image: "Categories/Other Services.jpeg",

  subcategories: [

    /* ================= CSC / PHOTOCOPY ================= */

    {
      id: "CSC",
      name: "CSC फोटोकॉपी",
      image: "Other Services/1.jpeg",

      detailFields: [
        { key: "digitalServices", label: "उपलब्ध डिजिटल सेवाएँ", icon: "fa-laptop" },
        { key: "onlineServices", label: "ऑनलाइन सुविधाएँ", icon: "fa-globe" },
        { key: "shopTime", label: "केंद्र का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1301",
          "अमन कुमार – सॉफ्टवेयर इंजीनियर",
          "वेबसाइट डिजाइन एवं डेवलपमेंट, डिजिटल सेवाएँ और ऑनलाइन प्रोजेक्ट्स से जुड़ी सुविधाओं के लिए संपर्क करें।",
          "7247635971",
          "5-removebg-preview.png",
          "भमौरी खुर्द, अलीगढ़",
          "5-removebg-preview.png",
          "संपर्क करके समय की जानकारी लें",
          "वेबसाइट डिजाइन, डेवलपमेंट और डिजिटल प्रोजेक्ट्स",
          "ऑनलाइन प्रोजेक्ट एवं डिजिटल कार्यों के लिए संपर्क करें",
          "संपर्क करके समय की जानकारी लें"
        ],
        [
          "p1302",
          "अतुल जनसेवा केंद्र",
          "हमारे यहाँ आधार कार्ड, पैन कार्ड, आयुष्मान कार्ड एवं ऑनलाइन आवेदन की सुविधा उपलब्ध है। सभी प्रकार के सरकारी एवं डिजिटल कार्यों के लिए संपर्क करें।",
          "1234567890",
          "Other Services/1.jpeg",
          "आलमपुर चौराहा",
          "Other Services/1.jpeg",
          "केंद्र के समय की जानकारी के लिए संपर्क करें",
          "आधार कार्ड, पैन कार्ड, आयुष्मान कार्ड से जुड़ी सेवाएँ",
          "ऑनलाइन आवेदन एवं अन्य डिजिटल कार्य",
          "केंद्र के समय की जानकारी के लिए संपर्क करें"
        ],
        [
          "p1303",
          "साँवरिया जन सेवा केंद्र",
          "यहाँ आधार कार्ड अपडेट, पैन कार्ड, ऑनलाइन आवेदन एवं अन्य डिजिटल सेवाओं की सुविधा उपलब्ध है। सभी प्रकार के जनसेवा एवं ऑनलाइन कार्यों के लिए संपर्क करें।",
          "7247835971",
          "Other Services/1.jpeg",
          "आलमपुर चौराहा",
          "Other Services/1.jpeg",
          "केंद्र के समय की जानकारी के लिए संपर्क करें",
          "आधार कार्ड अपडेट, पैन कार्ड एवं जनसेवा संबंधी कार्य",
          "ऑनलाइन आवेदन एवं डिजिटल सेवाएँ",
          "केंद्र के समय की जानकारी के लिए संपर्क करें"
        ],
        [
          "p1304",
          "Dp Singh CSC",
          "यहाँ आधार कार्ड अपडेट, पैन कार्ड, ऑनलाइन आवेदन एवं अन्य डिजिटल सेवाओं की सुविधा उपलब्ध है। सभी प्रकार के जनसेवा एवं ऑनलाइन कार्यों के लिए संपर्क करें।",
          "7247835971",
          "Other Services/1.jpeg",
          "दादों",
          "Other Services/1.jpeg",
          "केंद्र के समय की जानकारी के लिए संपर्क करें",
          "आधार कार्ड, पैन कार्ड एवं अन्य जनसेवा कार्य",
          "ऑनलाइन आवेदन एवं डिजिटल सेवाएँ",
          "केंद्र के समय की जानकारी के लिए संपर्क करें"
        ],
        [
          "p1305",
          "Sagar CSC",
          "यहाँ आधार कार्ड अपडेट, पैन कार्ड, ऑनलाइन आवेदन एवं अन्य डिजिटल सेवाओं की सुविधा उपलब्ध है। सभी प्रकार के जनसेवा एवं ऑनलाइन कार्यों के लिए संपर्क करें।",
          "7247835971",
          "Other Services/1.jpeg",
          "दादों",
          "Other Services/1.jpeg",
          "केंद्र के समय की जानकारी के लिए संपर्क करें",
          "आधार कार्ड, पैन कार्ड एवं अन्य जनसेवा कार्य",
          "ऑनलाइन आवेदन एवं डिजिटल सेवाएँ",
          "केंद्र के समय की जानकारी के लिए संपर्क करें"
        ],
        [
          "p1306",
          "Ram G CyberCaffe",
          "यहाँ आधार कार्ड अपडेट, पैन कार्ड, ऑनलाइन आवेदन एवं अन्य डिजिटल सेवाओं की सुविधा उपलब्ध है। सभी प्रकार के जनसेवा एवं ऑनलाइन कार्यों के लिए संपर्क करें।",
          "7247835971",
          "Other Services/1.jpeg",
          "दादों",
          "Other Services/1.jpeg",
          "केंद्र के समय की जानकारी के लिए संपर्क करें",
          "आधार कार्ड, पैन कार्ड एवं अन्य डिजिटल कार्य",
          "ऑनलाइन आवेदन एवं साइबर कैफे सेवाएँ",
          "केंद्र के समय की जानकारी के लिए संपर्क करें"
        ]
      ]
    },

    /* ================= GIFT SHOP ================= */

    {
      id: "Gift",
      name: "Gift गिफ्ट शॉप",
      image: "Other Services/2.jpeg",

      detailFields: [
        { key: "giftItems", label: "उपलब्ध गिफ्ट आइटम", icon: "fa-gift" },
        { key: "customization", label: "कस्टमाइजेशन सुविधा", icon: "fa-wand-magic-sparkles" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= ARTISTS ================= */

    {
      id: "Artists कलाकार",
      name: "Artists कलाकार",
      image: "Other Services/3.jpeg",

      detailFields: [
        { key: "artServices", label: "उपलब्ध कलात्मक सेवाएँ", icon: "fa-palette" },
        { key: "customWork", label: "कस्टम कार्य", icon: "fa-paintbrush" },
        { key: "availability", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= SPORTS ================= */

    {
      id: "Sports",
      name: "Sports खेल सामान",
      image: "Other Services/4.jpeg",

      detailFields: [
        { key: "sportsItems", label: "उपलब्ध खेल सामग्री", icon: "fa-volleyball" },
        { key: "sportsEquipment", label: "खेल उपकरण", icon: "fa-baseball" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= KABADI ================= */

    {
      id: "Kabadi",
      name: "Kabadi कबाड़ी",
      image: "Other Services/5.jpeg",

      detailFields: [
        { key: "scrapItems", label: "खरीदा जाने वाला कबाड़", icon: "fa-recycle" },
        { key: "pickupFacility", label: "कबाड़ उठाने की सुविधा", icon: "fa-truck" },
        { key: "availability", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= ATTA CHAKKI ================= */

    {
      id: "Atta Chakki",
      name: "Atta Chakki चक्की",
      image: "Other Services/6.jpeg",

      detailFields: [
        { key: "grains", label: "अनाज की पिसाई", icon: "fa-wheat-awn" },
        { key: "specialService", label: "विशेष सुविधा", icon: "fa-gears" },
        { key: "shopTime", label: "चक्की का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p1311",
          "रौदाश / Raudash",
          "नमस्कार 🙏, हमारे यहाँ गेहूँ, बाजरा एवं अन्य अनाज की साफ-सुथरी पिसाई की सुविधा उपलब्ध है। शादी-ब्याह एवं अन्य शुभ अवसरों के लिए बढ़िया आटा तैयार किया जाता है। एक बार सेवा का अवसर अवश्य दें।",
          "9818449142",
          "Other Services/6.jpeg",
          "भमौरी खुर्द",
          "Other Services/6.jpeg",
          "चक्की के समय की जानकारी के लिए संपर्क करें",
          "गेहूँ, बाजरा एवं अन्य अनाज की पिसाई",
          "शादी-ब्याह एवं अन्य शुभ अवसरों के लिए आटा तैयार किया जाता है",
          "चक्की के समय की जानकारी के लिए संपर्क करें"
        ],
        [
          "p1312",
          "राजवीर सिंह / Rajveer Singh",
          "नमस्कार 🙏, हमारे यहाँ गेहूँ, बाजरा और अन्य अनाज की पिसाई की सुविधा उपलब्ध है। शादी-ब्याह के लिए बढ़िया आटा तैयार किया जाता है, एक बार सेवा का अवसर अवश्य दें।",
          "",
          "Other Services/6.jpeg",
          "भमौरी खुर्द",
          "Other Services/6.jpeg",
          "चक्की के समय की जानकारी के लिए संपर्क करें",
          "गेहूँ, बाजरा और अन्य अनाज की पिसाई",
          "शादी-ब्याह के लिए आटा तैयार करने की सुविधा",
          "चक्की के समय की जानकारी के लिए संपर्क करें"
        ]
      ]
    },

    /* ================= GUEST HOUSE ================= */

    {
      id: "Guest House",
      name: "Guest House",
      image: "Other Services/7.jpeg",

      detailFields: [
        { key: "roomFacility", label: "कमरे की सुविधा", icon: "fa-bed" },
        { key: "bookingFacility", label: "बुकिंग की सुविधा", icon: "fa-calendar-check" },
        { key: "availability", label: "उपलब्धता", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= BANNER / POSTER ================= */

    {
      id: "Banner",
      name: "Banner पोस्टर",
      image: "Other Services/8.jpeg",

      detailFields: [
        { key: "printingServices", label: "उपलब्ध प्रिंटिंग सेवाएँ", icon: "fa-print" },
        { key: "designServices", label: "डिजाइन की सुविधा", icon: "fa-pen-ruler" },
        { key: "orderTime", label: "ऑर्डर का समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= NEWS / NEWSPAPER ================= */

    {
      id: "News",
      name: "News अखबार",
      image: "Other Services/9.jpeg",

      detailFields: [
        { key: "newspapers", label: "उपलब्ध अखबार", icon: "fa-newspaper" },
        { key: "delivery", label: "घर पर अखबार", icon: "fa-truck" },
        { key: "availability", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= RAJAI / MATTRESS ================= */

    {
      id: "Rajai",
      name: "गद्दा-रजाई Rajai",
      image: "Other Services/10.jpeg",

      detailFields: [
        { key: "beddingItems", label: "उपलब्ध सामान", icon: "fa-bed" },
        { key: "customWork", label: "बनवाने की सुविधा", icon: "fa-scissors" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: []
    },

    /* ================= WATER SUPPLY ================= */

    {
      id: "water-supply",
      name: "पानी की सप्लाई",
      image: "Other Services/11.jpeg",

      detailFields: [
        { key: "waterSupply", label: "पानी की सुविधा", icon: "fa-droplet" },
        { key: "vehicleType", label: "सप्लाई का साधन", icon: "fa-truck" },
        { key: "availability", label: "उपलब्ध समय", icon: "fa-clock" }
      ],

      providers: []
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},




   
/* =========================================================
   8. WEDDING — शादी एवं समारोह
========================================================= */

{
  id: "wedding",
  // name: "शादी एवं समारोह",
  icon: "fa-champagne-glasses",
  description: "शादी और समारोह से जुड़ी सेवाएँ",
  image: "Categories/Wedding.jpeg",

  subcategories: [

    /* ================= PANDIT ================= */

    {
      id: "Pandit",
      name: "पंडित जी Pandit",
      image: "Wedding/1.jpeg",

      detailFields: [
        { key: "poojaServices", label: "पूजा एवं धार्मिक सेवाएँ", icon: "fa-om" },
        { key: "ceremony", label: "शुभ कार्य एवं संस्कार", icon: "fa-hands-praying" },
        { key: "availability", label: "उपलब्धता", icon: "fa-clock" }
      ],

      providers: [
        [
          "p801",
          "डेमो पंडित जी 01",
          "शादी-विवाह, गृह प्रवेश एवं अन्य धार्मिक कार्यक्रमों के लिए पूजा-पाठ और वैदिक विधि से अनुष्ठान की सुविधा।",
          "",
          "Wedding/1.jpeg",
          "भमौरी खुर्द",
          "Wedding/1.jpeg",
          "कार्यक्रम के अनुसार समय तय करें",
          "विवाह पूजा, हवन एवं गृह प्रवेश",
          "विवाह संस्कार एवं अन्य धार्मिक अनुष्ठान",
          "कार्यक्रम के अनुसार समय तय करें"
        ],
        [
          "p802",
          "डेमो पंडित जी 02",
          "विभिन्न शुभ अवसरों पर पूजा-पाठ, मंत्रोच्चार एवं धार्मिक विधियों के लिए संपर्क करें।",
          "",
          "Wedding/1.jpeg",
          "आलमपुर चौराहा",
          "Wedding/1.jpeg",
          "पहले संपर्क करके समय तय करें",
          "शादी की पूजा एवं हवन",
          "शुभ कार्य एवं धार्मिक संस्कार",
          "पहले संपर्क करके समय तय करें"
        ]
      ]
    },

    /* ================= WEDDING CARD ================= */

    {
      id: "Card",
      name: "शादी कार्ड Card",
      image: "Wedding/2.jpeg",

      detailFields: [
        { key: "cardDesigns", label: "उपलब्ध कार्ड डिजाइन", icon: "fa-envelope" },
        { key: "printingServices", label: "प्रिंटिंग सुविधा", icon: "fa-print" },
        { key: "orderTime", label: "ऑर्डर का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p803",
          "डेमो शादी कार्ड सेंटर 01",
          "शादी एवं अन्य समारोहों के लिए आकर्षक निमंत्रण कार्ड डिजाइन और प्रिंट करवाने की सुविधा।",
          "",
          "Wedding/2.jpeg",
          "भमौरी खुर्द",
          "Wedding/2.jpeg",
          "ऑर्डर के अनुसार",
          "शादी कार्ड एवं निमंत्रण पत्र",
          "डिजाइन और प्रिंटिंग की सुविधा",
          "ऑर्डर के अनुसार"
        ],
        [
          "p804",
          "डेमो कार्ड प्रिंटिंग सेंटर 02",
          "विभिन्न डिजाइन और बजट में शादी के कार्ड तैयार करवाने के लिए संपर्क करें।",
          "",
          "Wedding/2.jpeg",
          "आलमपुर चौराहा",
          "Wedding/2.jpeg",
          "पहले संपर्क करके ऑर्डर दें",
          "पारंपरिक एवं आधुनिक शादी कार्ड",
          "कस्टम डिजाइन और प्रिंटिंग",
          "पहले संपर्क करके ऑर्डर दें"
        ]
      ]
    },

    /* ================= POOJA ITEMS ================= */

    {
      id: "Pooja",
      name: "पूजा सामान Pooja",
      image: "Wedding/3.jpeg",

      detailFields: [
        { key: "poojaItems", label: "उपलब्ध पूजा सामग्री", icon: "fa-om" },
        { key: "specialItems", label: "विशेष सामग्री", icon: "fa-box" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p805",
          "डेमो पूजा सामग्री भंडार 01",
          "शादी-विवाह, हवन एवं अन्य धार्मिक कार्यक्रमों के लिए पूजा सामग्री उपलब्ध है।",
          "",
          "Wedding/3.jpeg",
          "भमौरी खुर्द",
          "Wedding/3.jpeg",
          "दुकान के समय की जानकारी के लिए संपर्क करें",
          "पूजा थाली, रोली, कलावा एवं अगरबत्ती",
          "हवन सामग्री एवं विवाह पूजा का सामान",
          "दुकान के समय की जानकारी के लिए संपर्क करें"
        ],
        [
          "p806",
          "डेमो पूजा सामग्री दुकान 02",
          "विभिन्न धार्मिक कार्यों और शुभ अवसरों के लिए आवश्यक पूजा सामग्री प्राप्त करें।",
          "",
          "Wedding/3.jpeg",
          "आलमपुर चौराहा",
          "Wedding/3.jpeg",
          "उपलब्धता के अनुसार",
          "दीपक, कपूर, धूप एवं पूजा सामग्री",
          "शादी एवं हवन के लिए विशेष सामान",
          "उपलब्धता के अनुसार"
        ]
      ]
    },

    /* ================= HALL ================= */

    {
      id: "Hall",
      name: "बारात घर Hall",
      image: "Wedding/4.jpeg",

      detailFields: [
        { key: "hallFacility", label: "उपलब्ध सुविधाएँ", icon: "fa-building" },
        { key: "bookingFacility", label: "बुकिंग सुविधा", icon: "fa-calendar-check" },
        { key: "capacity", label: "कार्यक्रम की क्षमता", icon: "fa-users" }
      ],

      providers: [
        [
          "p807",
          "डेमो बारात घर 01",
          "शादी, सगाई एवं अन्य समारोहों के आयोजन के लिए स्थान और आवश्यक सुविधाएँ उपलब्ध कराने की व्यवस्था।",
          "",
          "Wedding/4.jpeg",
          "भमौरी खुर्द",
          "Wedding/4.jpeg",
          "बुकिंग के अनुसार उपलब्धता",
          "शादी एवं समारोह के लिए हॉल",
          "पहले से बुकिंग की सुविधा",
          "क्षमता की जानकारी के लिए संपर्क करें"
        ],
        [
          "p808",
          "डेमो मैरिज हॉल 02",
          "पारिवारिक कार्यक्रमों एवं शादी समारोहों के लिए उपयुक्त स्थान की जानकारी हेतु संपर्क करें।",
          "",
          "Wedding/4.jpeg",
          "आलमपुर चौराहा",
          "Wedding/4.jpeg",
          "पहले संपर्क करके बुकिंग करें",
          "कार्यक्रम एवं समारोह स्थल",
          "बुकिंग और आयोजन संबंधी जानकारी",
          "क्षमता की जानकारी के लिए संपर्क करें"
        ]
      ]
    },

    /* ================= TENT HOUSE ================= */

    {
      id: "Tent",
      name: "टेंट हाउस Tent",
      image: "Wedding/5.jpeg",

      detailFields: [
        { key: "tentItems", label: "उपलब्ध सामान", icon: "fa-tent" },
        { key: "arrangement", label: "व्यवस्था की सुविधा", icon: "fa-chair" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p809",
          "डेमो टेंट हाउस 01",
          "शादी एवं समारोहों के लिए टेंट, कुर्सी, मेज और अन्य आवश्यक सामान की व्यवस्था।",
          "",
          "Wedding/5.jpeg",
          "भमौरी खुर्द",
          "Wedding/5.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "टेंट, कुर्सी, मेज एवं शामियाना",
          "कार्यक्रम स्थल पर सामान लगाने की सुविधा",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p810",
          "डेमो टेंट हाउस 02",
          "छोटे-बड़े कार्यक्रमों के लिए टेंट और बैठने की व्यवस्था हेतु संपर्क करें।",
          "",
          "Wedding/5.jpeg",
          "दादों",
          "Wedding/5.jpeg",
          "पहले से बुकिंग आवश्यक",
          "शामियाना, कुर्सी एवं मेज",
          "शादी एवं अन्य समारोहों की व्यवस्था",
          "पहले से बुकिंग आवश्यक"
        ]
      ]
    },

    /* ================= HALWAI ================= */

    {
      id: "Halwai",
      name: "हलवाई Cook",
      image: "Wedding/6.jpeg",

      detailFields: [
        { key: "foodItems", label: "बनाए जाने वाले पकवान", icon: "fa-utensils" },
        { key: "cateringFacility", label: "खाना बनाने की व्यवस्था", icon: "fa-fire-burner" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p811",
          "डेमो हलवाई 01",
          "शादी-विवाह एवं अन्य समारोहों के लिए स्वादिष्ट भोजन, मिठाई और पकवान बनाने की सेवा।",
          "",
          "Wedding/6.jpeg",
          "भमौरी खुर्द",
          "Wedding/6.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "पूड़ी, सब्जी, मिठाई एवं अन्य पकवान",
          "कार्यक्रम स्थल पर खाना बनाने की व्यवस्था",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p812",
          "डेमो हलवाई 02",
          "शादी, भंडारा एवं पारिवारिक आयोजनों के लिए अनुभवी रसोइयों की सेवा हेतु संपर्क करें।",
          "",
          "Wedding/6.jpeg",
          "आलमपुर चौराहा",
          "Wedding/6.jpeg",
          "पहले से बुकिंग करें",
          "मिठाई, नाश्ता एवं मुख्य भोजन",
          "बड़ी संख्या में मेहमानों के लिए भोजन व्यवस्था",
          "पहले से बुकिंग करें"
        ]
      ]
    },

    /* ================= DJ ================= */

    {
      id: "DJ",
      name: "DJ साउंड सिस्टम",
      image: "Wedding/7.jpeg",

      detailFields: [
        { key: "soundServices", label: "उपलब्ध साउंड सेवाएँ", icon: "fa-music" },
        { key: "equipment", label: "उपकरण एवं व्यवस्था", icon: "fa-volume-high" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p813",
          "डेमो डीजे सेवा 01",
          "शादी, बारात एवं अन्य कार्यक्रमों के लिए डीजे और साउंड सिस्टम की सुविधा।",
          "",
          "Wedding/7.jpeg",
          "भमौरी खुर्द",
          "Wedding/7.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "डीजे म्यूजिक एवं साउंड सिस्टम",
          "स्पीकर, मिक्सर एवं म्यूजिक सेटअप",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p814",
          "डेमो डीजे सेवा 02",
          "बारात एवं समारोहों के लिए म्यूजिक, साउंड और डीजे सेटअप की व्यवस्था।",
          "",
          "Wedding/7.jpeg",
          "दादों",
          "Wedding/7.jpeg",
          "पहले संपर्क करके बुकिंग करें",
          "डीजे एवं म्यूजिक सिस्टम",
          "कार्यक्रम के अनुसार साउंड व्यवस्था",
          "पहले संपर्क करके बुकिंग करें"
        ]
      ]
    },

    /* ================= PHOTO / VIDEO ================= */

    {
      id: "Photo",
      name: "Photo वीडियो",
      image: "Wedding/8.jpeg",

      detailFields: [
        { key: "photoServices", label: "फोटोग्राफी सेवाएँ", icon: "fa-camera" },
        { key: "videoServices", label: "वीडियोग्राफी सेवाएँ", icon: "fa-video" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p815",
          "डेमो फोटोग्राफर 01",
          "शादी, सगाई एवं अन्य समारोहों के लिए फोटोग्राफी और वीडियोग्राफी की सुविधा।",
          "",
          "Wedding/8.jpeg",
          "भमौरी खुर्द",
          "Wedding/8.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "शादी एवं समारोह की फोटोग्राफी",
          "वीडियो शूट एवं यादगार पलों की रिकॉर्डिंग",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p816",
          "डेमो फोटो स्टूडियो 02",
          "विवाह एवं पारिवारिक कार्यक्रमों के लिए फोटो शूट और वीडियो रिकॉर्डिंग की सेवा।",
          "",
          "Wedding/8.jpeg",
          "आलमपुर चौराहा",
          "Wedding/8.jpeg",
          "पहले से समय तय करें",
          "फोटो शूट एवं एल्बम",
          "वीडियो रिकॉर्डिंग एवं एडिटिंग",
          "पहले से समय तय करें"
        ]
      ]
    },

    /* ================= JEWELLERY ================= */

    {
      id: "Jewellery",
      name: "Jewellery सोना-चाँदी",
      image: "Wedding/9.jpeg",

      detailFields: [
        { key: "jewelleryItems", label: "उपलब्ध आभूषण", icon: "fa-gem" },
        { key: "customWork", label: "बनवाने की सुविधा", icon: "fa-ring" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p817",
          "डेमो ज्वेलर्स 01",
          "शादी एवं अन्य अवसरों के लिए सोने-चाँदी के आभूषण और गहनों की जानकारी हेतु संपर्क करें।",
          "",
          "Wedding/9.jpeg",
          "भमौरी खुर्द",
          "Wedding/9.jpeg",
          "दुकान के समय की जानकारी लें",
          "सोने एवं चाँदी के आभूषण",
          "डिजाइन के अनुसार गहने बनवाने की जानकारी",
          "दुकान के समय की जानकारी लें"
        ],
        [
          "p818",
          "डेमो ज्वेलर्स 02",
          "विभिन्न डिजाइन के आभूषण एवं शादी के लिए गहनों की जानकारी प्राप्त करें।",
          "",
          "Wedding/9.jpeg",
          "आलमपुर चौराहा",
          "Wedding/9.jpeg",
          "उपलब्धता के अनुसार",
          "अंगूठी, हार, चूड़ी एवं अन्य आभूषण",
          "कस्टम डिजाइन की जानकारी",
          "उपलब्धता के अनुसार"
        ]
      ]
    },

    /* ================= SALON ================= */

    {
      id: "Salon",
      name: "Salon पार्लर (नाई)",
      image: "Wedding/10.jpeg",

      detailFields: [
        { key: "salonServices", label: "उपलब्ध सेवाएँ", icon: "fa-scissors" },
        { key: "groomingServices", label: "शादी की तैयारी", icon: "fa-user-tie" },
        { key: "shopTime", label: "दुकान का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p819",
          "डेमो सैलून 01",
          "शादी एवं अन्य समारोहों के लिए हेयरकट, शेविंग और ग्रूमिंग की सुविधा।",
          "",
          "Wedding/10.jpeg",
          "भमौरी खुर्द",
          "Wedding/10.jpeg",
          "दुकान के समय की जानकारी लें",
          "हेयरकट, शेविंग एवं हेयर स्टाइल",
          "दूल्हे की ग्रूमिंग एवं तैयारियाँ",
          "दुकान के समय की जानकारी लें"
        ],
        [
          "p820",
          "डेमो सैलून 02",
          "पुरुषों के लिए हेयरकट, शेविंग एवं शादी के अवसर पर विशेष तैयार होने की सुविधा।",
          "",
          "Wedding/10.jpeg",
          "दादों",
          "Wedding/10.jpeg",
          "पहले संपर्क करके समय तय करें",
          "हेयरकट एवं शेविंग",
          "शादी के लिए विशेष ग्रूमिंग",
          "पहले संपर्क करके समय तय करें"
        ]
      ]
    },

    /* ================= MEHNDI ================= */

    {
      id: "Mehndi",
      name: "Mehndi मेहंदी",
      image: "Wedding/11.jpeg",

      detailFields: [
        { key: "mehndiDesigns", label: "मेहंदी डिजाइन", icon: "fa-hand-sparkles" },
        { key: "mehndiServices", label: "उपलब्ध सेवाएँ", icon: "fa-paintbrush" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p821",
          "डेमो मेहंदी कलाकार 01",
          "शादी एवं त्योहारों के लिए दुल्हन और महिलाओं के हाथों-पैरों पर आकर्षक मेहंदी लगाने की सुविधा।",
          "",
          "Wedding/11.jpeg",
          "भमौरी खुर्द",
          "Wedding/11.jpeg",
          "पहले से बुकिंग करें",
          "ब्राइडल एवं पारंपरिक मेहंदी डिजाइन",
          "हाथों और पैरों पर मेहंदी",
          "पहले से बुकिंग करें"
        ],
        [
          "p822",
          "डेमो मेहंदी कलाकार 02",
          "विवाह, सगाई एवं अन्य शुभ अवसरों के लिए अलग-अलग मेहंदी डिजाइन बनवाने हेतु संपर्क करें।",
          "",
          "Wedding/11.jpeg",
          "आलमपुर चौराहा",
          "Wedding/11.jpeg",
          "कार्यक्रम के अनुसार उपलब्धता",
          "अरबी एवं पारंपरिक मेहंदी",
          "दुल्हन एवं परिवार की मेहंदी",
          "कार्यक्रम के अनुसार उपलब्धता"
        ]
      ]
    },

    /* ================= RENT CLOTHES ================= */

    {
      id: "Rent",
      name: "शादी के कपड़े Rent",
      image: "Wedding/12.jpeg",

      detailFields: [
        { key: "clothingItems", label: "उपलब्ध कपड़े", icon: "fa-shirt" },
        { key: "rentalServices", label: "किराये की सुविधा", icon: "fa-calendar" },
        { key: "availability", label: "उपलब्धता", icon: "fa-clock" }
      ],

      providers: [
        [
          "p823",
          "डेमो वेडिंग ड्रेस सेंटर 01",
          "शादी एवं समारोहों के लिए दूल्हा-दुल्हन के विशेष कपड़े किराये पर उपलब्ध कराने की सुविधा।",
          "",
          "Wedding/12.jpeg",
          "भमौरी खुर्द",
          "Wedding/12.jpeg",
          "कपड़ों की उपलब्धता के अनुसार",
          "शेरवानी, सूट एवं शादी के परिधान",
          "किराये पर कपड़े उपलब्ध",
          "कपड़ों की उपलब्धता के अनुसार"
        ],
        [
          "p824",
          "डेमो ड्रेस रेंटल सेंटर 02",
          "विभिन्न समारोहों के लिए आकर्षक शादी के कपड़े और पारंपरिक परिधान किराये पर लेने हेतु संपर्क करें।",
          "",
          "Wedding/12.jpeg",
          "दादों",
          "Wedding/12.jpeg",
          "पहले संपर्क करके बुकिंग करें",
          "लहंगा, साड़ी एवं अन्य परिधान",
          "कार्यक्रम के अनुसार किराये की सुविधा",
          "पहले संपर्क करके बुकिंग करें"
        ]
      ]
    },

    /* ================= PAGDI / SWORD ================= */

    {
      id: "Pagdi",
      name: "पगड़ी-तलवार Pagdi",
      image: "Wedding/13.jpeg",

      detailFields: [
        { key: "pagdiItems", label: "उपलब्ध सामान", icon: "fa-crown" },
        { key: "rentalFacility", label: "किराये की सुविधा", icon: "fa-box" },
        { key: "availability", label: "उपलब्धता", icon: "fa-clock" }
      ],

      providers: [
        [
          "p825",
          "डेमो पगड़ी सेंटर 01",
          "शादी एवं बारात के लिए दूल्हे और बारातियों की पगड़ी तथा पारंपरिक सामान की व्यवस्था।",
          "",
          "Wedding/13.jpeg",
          "भमौरी खुर्द",
          "Wedding/13.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "दूल्हे की पगड़ी एवं बारातियों की पगड़ी",
          "किराये एवं ऑर्डर की सुविधा",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p826",
          "डेमो पगड़ी एवं तलवार सेंटर 02",
          "शादी समारोह के लिए पारंपरिक पगड़ी और सजावटी तलवार की व्यवस्था हेतु संपर्क करें।",
          "",
          "Wedding/13.jpeg",
          "आलमपुर चौराहा",
          "Wedding/13.jpeg",
          "पहले से संपर्क करें",
          "पगड़ी एवं सजावटी तलवार",
          "कार्यक्रम के अनुसार सामान की व्यवस्था",
          "पहले से संपर्क करें"
        ]
      ]
    },

    /* ================= BAGGI / HORSE ================= */

    {
      id: "Baggi",
      name: "घोड़ा-बग्गी Baggi",
      image: "Wedding/14.jpeg",

      detailFields: [
        { key: "vehicleServices", label: "उपलब्ध सेवाएँ", icon: "fa-horse" },
        { key: "decoration", label: "सजावट की सुविधा", icon: "fa-wand-magic-sparkles" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p827",
          "डेमो घोड़ी सेवा 01",
          "शादी एवं बारात के लिए घोड़ी की व्यवस्था और पारंपरिक बारात सेवा हेतु संपर्क करें।",
          "",
          "Wedding/14.jpeg",
          "भमौरी खुर्द",
          "Wedding/14.jpeg",
          "पहले से बुकिंग करें",
          "बारात के लिए घोड़ी",
          "घोड़ी की सजावट एवं बारात व्यवस्था",
          "पहले से बुकिंग करें"
        ],
        [
          "p828",
          "डेमो बग्गी सेवा 02",
          "शादी समारोह में दूल्हे की सवारी के लिए सजी हुई बग्गी की व्यवस्था।",
          "",
          "Wedding/14.jpeg",
          "दादों",
          "Wedding/14.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "शादी की बग्गी",
          "सजावट सहित सवारी की व्यवस्था",
          "कार्यक्रम के अनुसार बुकिंग"
        ]
      ]
    },

    /* ================= DECORATION ================= */

    {
      id: "Decor",
      name: "फूल सजावट Decor",
      image: "Wedding/15.jpeg",

      detailFields: [
        { key: "decorationServices", label: "सजावट की सेवाएँ", icon: "fa-spa" },
        { key: "flowerItems", label: "उपलब्ध फूल एवं सामग्री", icon: "fa-leaf" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p829",
          "डेमो फूल सजावट 01",
          "शादी एवं समारोहों के लिए फूलों से स्टेज, प्रवेश द्वार और कार्यक्रम स्थल की सजावट।",
          "",
          "Wedding/15.jpeg",
          "भमौरी खुर्द",
          "Wedding/15.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "फूलों की सजावट एवं वरमाला स्टेज",
          "प्रवेश द्वार एवं मंडप सजावट",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p830",
          "डेमो डेकोरेशन सेवा 02",
          "विवाह एवं अन्य आयोजनों के लिए आकर्षक फूलों और सजावटी सामग्री से सजावट की सुविधा।",
          "",
          "Wedding/15.jpeg",
          "आलमपुर चौराहा",
          "Wedding/15.jpeg",
          "पहले से बुकिंग करें",
          "फूल एवं कृत्रिम सजावटी सामग्री",
          "मंच, मंडप एवं कार्यक्रम स्थल की सजावट",
          "पहले से बुकिंग करें"
        ]
      ]
    },

    /* ================= PATTAL / WATER / ICE ================= */

    {
      id: "Pattal-Pani-Barf",
      name: "पत्तल-पानी-बर्फ",
      image: "Wedding/16.jpeg",

      detailFields: [
        { key: "availableItems", label: "उपलब्ध सामान", icon: "fa-box" },
        { key: "supplyFacility", label: "सप्लाई की सुविधा", icon: "fa-truck" },
        { key: "availability", label: "उपलब्धता", icon: "fa-clock" }
      ],

      providers: [
        [
          "p831",
          "डेमो पत्तल सप्लायर 01",
          "शादी, भंडारा एवं अन्य कार्यक्रमों के लिए पत्तल, दोना और डिस्पोजेबल सामान की सुविधा।",
          "",
          "Wedding/16.jpeg",
          "भमौरी खुर्द",
          "Wedding/16.jpeg",
          "ऑर्डर के अनुसार उपलब्धता",
          "पत्तल, दोना एवं डिस्पोजेबल प्लेट",
          "कार्यक्रम के लिए सामान की सप्लाई",
          "ऑर्डर के अनुसार उपलब्धता"
        ],
        [
          "p832",
          "डेमो पानी-बर्फ सप्लायर 02",
          "शादी एवं समारोहों के लिए पीने के पानी और बर्फ की व्यवस्था हेतु संपर्क करें।",
          "",
          "Wedding/16.jpeg",
          "आलमपुर चौराहा",
          "Wedding/16.jpeg",
          "जरूरत के अनुसार उपलब्धता",
          "पानी एवं बर्फ",
          "कार्यक्रम स्थल पर सप्लाई की सुविधा",
          "जरूरत के अनुसार उपलब्धता"
        ]
      ]
    },

    /* ================= FURNITURE ================= */

    {
      id: "Furniture",
      name: "फर्नीचर व कुर्सी Furniture",
      image: "Wedding/17.jpeg",

      detailFields: [
        { key: "furnitureItems", label: "उपलब्ध सामान", icon: "fa-couch" },
        { key: "rentalFacility", label: "किराये की सुविधा", icon: "fa-chair" },
        { key: "delivery", label: "पहुँचाने की सुविधा", icon: "fa-truck" }
      ],

      providers: [
        [
          "p833",
          "डेमो फर्नीचर सेंटर 01",
          "शादी एवं समारोहों के लिए कुर्सी, मेज, सोफा और अन्य फर्नीचर की व्यवस्था।",
          "",
          "Wedding/17.jpeg",
          "भमौरी खुर्द",
          "Wedding/17.jpeg",
          "ऑर्डर के अनुसार उपलब्धता",
          "कुर्सी, मेज एवं सोफा",
          "किराये पर फर्नीचर उपलब्ध",
          "कार्यक्रम स्थल तक पहुँचाने की जानकारी लें"
        ],
        [
          "p834",
          "डेमो फर्नीचर सेंटर 02",
          "छोटे-बड़े कार्यक्रमों के लिए बैठने की व्यवस्था और अन्य फर्नीचर किराये पर उपलब्ध।",
          "",
          "Wedding/17.jpeg",
          "दादों",
          "Wedding/17.jpeg",
          "पहले से बुकिंग करें",
          "प्लास्टिक कुर्सी, मेज एवं अन्य फर्नीचर",
          "समारोह के लिए किराये की सुविधा",
          "पहले से बुकिंग करें"
        ]
      ]
    },

    /* ================= GENERATOR ================= */

    {
      id: "generator",
      name: "जनरेटर",
      image: "Wedding/18.jpeg",

      detailFields: [
        { key: "generatorCapacity", label: "जनरेटर की क्षमता", icon: "fa-bolt" },
        { key: "powerServices", label: "बिजली की सुविधा", icon: "fa-plug" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p835",
          "डेमो जनरेटर सेवा 01",
          "शादी एवं समारोहों में बिजली की आवश्यकता के लिए जनरेटर किराये पर उपलब्ध कराने की सुविधा।",
          "",
          "Wedding/18.jpeg",
          "भमौरी खुर्द",
          "Wedding/18.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "विभिन्न क्षमता के जनरेटर",
          "कार्यक्रम स्थल पर बिजली की व्यवस्था",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p836",
          "डेमो जनरेटर सेवा 02",
          "शादी, पार्टी एवं अन्य आयोजनों के लिए जनरेटर और बिजली बैकअप की व्यवस्था हेतु संपर्क करें।",
          "",
          "Wedding/18.jpeg",
          "आलमपुर चौराहा",
          "Wedding/18.jpeg",
          "पहले से बुकिंग करें",
          "जनरेटर किराये की सुविधा",
          "बिजली बैकअप एवं सप्लाई",
          "पहले से बुकिंग करें"
        ]
      ]
    },

    /* ================= FIREWORKS ================= */

    {
      id: "fireworks",
      name: "आतिशबाजी",
      image: "Wedding/19.jpeg",

      detailFields: [
        { key: "fireworksServices", label: "उपलब्ध सेवाएँ", icon: "fa-sparkles" },
        { key: "eventFacility", label: "कार्यक्रम की व्यवस्था", icon: "fa-calendar-check" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p837",
          "डेमो आतिशबाजी सेवा 01",
          "शादी एवं अन्य समारोहों के लिए अधिकृत और सुरक्षित आतिशबाजी व्यवस्था हेतु संपर्क करें।",
          "",
          "Wedding/19.jpeg",
          "भमौरी खुर्द",
          "Wedding/19.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "समारोह के लिए आतिशबाजी व्यवस्था",
          "कार्यक्रम स्थल के अनुसार सेवा",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p838",
          "डेमो आतिशबाजी सेवा 02",
          "विभिन्न समारोहों के लिए नियमानुसार आतिशबाजी सेवा की जानकारी प्राप्त करें।",
          "",
          "Wedding/19.jpeg",
          "दादों",
          "Wedding/19.jpeg",
          "पहले संपर्क करके जानकारी लें",
          "शादी एवं समारोह की आतिशबाजी",
          "नियमों के अनुसार कार्यक्रम व्यवस्था",
          "पहले संपर्क करके जानकारी लें"
        ]
      ]
    },

    /* ================= BAND PARTY ================= */

    {
      id: "band-party",
      name: "Band बैंड-बाजा",
      image: "Wedding/20.jpeg",

      detailFields: [
        { key: "bandServices", label: "उपलब्ध सेवाएँ", icon: "fa-music" },
        { key: "instruments", label: "वाद्य यंत्र", icon: "fa-drum" },
        { key: "bookingTime", label: "बुकिंग का समय", icon: "fa-clock" }
      ],

      providers: [
        [
          "p839",
          "डेमो बैंड पार्टी 01",
          "शादी एवं बारात के लिए बैंड-बाजा और पारंपरिक संगीत की व्यवस्था।",
          "",
          "Wedding/20.jpeg",
          "भमौरी खुर्द",
          "Wedding/20.jpeg",
          "कार्यक्रम के अनुसार बुकिंग",
          "बैंड-बाजा एवं बारात संगीत",
          "विभिन्न वाद्य यंत्रों के साथ प्रस्तुति",
          "कार्यक्रम के अनुसार बुकिंग"
        ],
        [
          "p840",
          "डेमो बैंड पार्टी 02",
          "विवाह, बारात एवं अन्य शुभ अवसरों के लिए बैंड पार्टी की सेवा हेतु संपर्क करें।",
          "",
          "Wedding/20.jpeg",
          "आलमपुर चौराहा",
          "Wedding/20.jpeg",
          "पहले से बुकिंग करें",
          "शादी का बैंड एवं संगीत",
          "बारात के लिए बैंड पार्टी",
          "पहले से बुकिंग करें"
        ]
      ]
    }

  ].map(sub => ({
    ...sub,

    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      description: p[2],

      phone: p[3] || "",

      image: p[4] || `imgs/${i % 3 + 1}.jpeg`,
      address: p[5] || "भमौरी खुर्द",

      detailImage:
        p[6] || p[4] || `imgs/${i % 3 + 1}.jpeg`,

      availability:
        p[7] || "उपलब्धता की जानकारी अभी नहीं दी गई है।",

      extraDetails: Object.fromEntries(
        (sub.detailFields || []).map((field, index) => [
          field.key,
          p[8 + index] || ""
        ])
      )
    }))
  }))
},





// add profile
{
  id: "my-profile",
  // name: "मेरी प्रोफाइल",
  icon: "fa-user",
  description: "अपनी प्रोफाइल और जानकारी",
  image: "Colorful About Us Village Services Poster (1).png",
  subcategories: []
},
    // Weather
{
  id: "weather",
  // name: "मौसम",
  icon: "fa-cloud-sun",
  description: "भमौरी खुर्द का लाइव मौसम और जानकारी",
  image: "Bright Weather Forecast Banner.png",
  subcategories: []
},

{
  id: "village-info",
  // name: "गाँव की जानकारी",
  icon: "fa-house",
  description: "गाँव और स्थानीय जानकारी",
  image: "Apna Gaon category img.jpeg",
  subcategories: []
}
  ],
  
  

  
  notifications: [
    {
      title: "अपना गाँव में आपका स्वागत है",
      message: "यह डेमो नोटिफिकेशन है। वास्तविक सूचनाएँ बाद में जोड़ी जाएँगी।",
      time: "डेमो"
    },
    {
      title: "स्थानीय सेवाओं की जानकारी",
      message: "गाँव से संबंधित सेवाओं और जानकारियों को यहाँ देखा जा सकता है।",
      time: "डेमो"
    }
  ]
};

// add more categories, subcategories, and providers as needed for the demo data




/* =========================================================
   2. HELPERS
========================================================= */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);

let currentCategory = null;
let currentSubcategory = null;
let currentProvider = null;

let screenHistory = [];
let currentScreen = "homeScreen";

let bannerIndex = 0;
let bannerInterval = null;

const DEMO_LABEL = `<span class="demo-label">DEMO</span>`;

function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(String(phone || "").trim());
}

function imageFallback(image) {
  image.onerror = null;
  image.style.display = "none";
  image.parentElement?.classList.add("image-fallback");
}

function showAlert(title, message, icon = "fa-circle-info") {
  const overlay = $("#alertOverlay");

  if (!overlay) {
    alert(`${title}\n\n${message}`);
    return;
  }

  $("#alertTitle").textContent = title;
  $("#alertMessage").textContent = message;
  $("#alertIcon").className = `fa-solid ${icon}`;

  overlay.classList.add("active");
}

function closeAlert() {
  $("#alertOverlay")?.classList.remove("active");
}


/* =========================================================
   3. DYNAMIC STYLES
========================================================= */

function addAppStyles() {
  if ($("#apnaGaonDynamicStyles")) return;

  const style = document.createElement("style");
  style.id = "apnaGaonDynamicStyles";

  style.textContent = `

    /* CATEGORY: ONLY IMAGE + HEADING */

    .category-card .category-info p,
    .category-card .category-icon,
    .category-card .category-arrow {
      display: none !important;
    }

    .category-card .category-info {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .category-card .category-info h3 {
      margin: 0;
    }


    /* COMPACT PERSON LIST */

    .provider-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .provider-card {
      display: flex !important;
      flex-direction: column !important;
      padding: 13px !important;
      gap: 10px !important;
      border-radius: 15px;
      overflow: hidden;
    }

    .provider-card-top {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      width: 100%;
      min-width: 0;
    }

    .provider-image {
      width: 64px !important;
      height: 64px !important;
      min-width: 64px !important;
      max-width: 64px !important;
      flex: 0 0 64px !important;
      border-radius: 12px !important;
      overflow: hidden;
      margin: 0 !important;
    }

    .provider-image img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover;
      display: block;
    }

    .provider-info {
      flex: 1;
      min-width: 0;
      width: auto !important;
      padding: 0 !important;
    }

    .provider-name-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      margin: 0 0 3px;
    }

    .provider-name-row h3 {
      font-size: 15px;
      line-height: 1.35;
      font-weight: 700;
      margin: 0;
      color: #244d3a;
    }

    .provider-category {
      font-size: 10px !important;
      font-weight: 700;
      letter-spacing: .45px;
      color: #24865b !important;
      text-transform: uppercase;
      margin: 2px 0 5px !important;
    }

    .provider-address {
      display: flex;
      align-items: flex-start;
      gap: 5px;
      font-size: 11px !important;
      line-height: 1.4;
      color: #777 !important;
      margin: 0 0 5px !important;
    }

    .provider-address i {
      color: #24865b;
      margin-top: 2px;
      font-size: 11px;
    }

    /* DESCRIPTION + READ MORE */

    .provider-description-wrap {
      display: flex;
      align-items: flex-start;
      gap: 5px;
      margin-top: 5px;
      min-width: 0;
    }

    .provider-description {
      flex: 1;
      min-width: 0;
      font-size: 12px !important;
      line-height: 1.5 !important;
      color: #555 !important;
      margin: 0 !important;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }

    .provider-description.expanded {
      display: block;
      overflow: visible;
    }

    .read-more-inline {
      flex: 0 0 auto;
      border: 0;
      background: transparent;
      color: #24865b;
      font-family: inherit;
      font-size: 10px;
      font-weight: 800;
      padding: 1px 0;
      margin: 0;
      cursor: pointer;
      white-space: nowrap;
    }

    .read-more-inline[hidden] {
      display: none !important;
    }

    /* CALL ME CENTER BUTTON */

    .provider-actions {
      display: flex !important;
      align-items: center;
      justify-content: center !important;
      width: 100%;
      margin: 2px 0 0 !important;
      padding-top: 9px;
      border-top: 1px solid rgba(36,134,91,.12);
    }

    .call-provider {
      display: inline-flex !important;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-width: 135px;
      padding: 10px 23px !important;
      border: 0;
      border-radius: 30px;
      background: #24865b;
      color: #fff !important;
      font-size: 13px !important;
      font-weight: 800 !important;
      letter-spacing: .5px;
      text-decoration: none !important;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(36,134,91,.17);
      transition: .2s ease;
    }

    .call-provider:hover {
      background: #176c47;
      transform: translateY(-1px);
    }

    .call-provider.unavailable {
      background: #edf2ee;
      color: #89948c !important;
      box-shadow: none;
      cursor: default;
    }

    .call-provider.unavailable:hover {
      transform: none;
    }

    /* PERSON DETAILS IMAGE */

    .provider-detail-image img {
      width: 100%;
      max-height: 240px;
      object-fit: cover;
    }

    .detail-call-button {
      margin: 18px auto 0;
      width: fit-content;
    }

    /* FLOATING REGISTRATION BUTTON */

    #floatingRegisterButton {
      position: fixed;
      right: max(20px, calc((100vw - 560px) / 2 + 20px));
      bottom: 24px;
      width: 58px;
      height: 58px;
      border: 0;
      border-radius: 50%;
      background: #24865b;
      color: #fff;
      font-size: 27px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 5px 18px rgba(0,0,0,.22);
      z-index: 900;
      cursor: pointer;
      transition: transform .25s ease, background .25s ease;
    }

    #floatingRegisterButton:hover {
      background: #176c47;
      transform: translateY(-3px);
    }

    #floatingRegisterButton:active {
      transform: scale(.93);
    }

    #floatingRegisterButton i {
      pointer-events: none;
    }

    body:has(#registrationScreen.active) #floatingRegisterButton {
      display: none;
    }

    @media (min-width: 600px) {
      #floatingRegisterButton {
        right: calc((100vw - 560px) / 2 + 20px);
      }
    }

    @media (max-width: 380px) {
      .provider-image {
        width: 56px !important;
        height: 56px !important;
        min-width: 56px !important;
        max-width: 56px !important;
        flex-basis: 56px !important;
      }

      .provider-name-row h3 {
        font-size: 14px;
      }

      .provider-card {
        padding: 11px !important;
      }
    }
  `;

  document.head.appendChild(style);
}


/* =========================================================
   4. FLOATING REGISTRATION BUTTON
========================================================= */

function createFloatingRegisterButton() {
  if ($("#floatingRegisterButton")) return;

  const button = document.createElement("button");

  button.id = "floatingRegisterButton";
  button.type = "button";
  button.setAttribute("aria-label", "Register Your Service");
  button.title = "Register Your Service";
  button.innerHTML = `<i class="fa-solid fa-plus"></i>`;

  button.addEventListener("click", () => {
    showScreen("registrationScreen");
  });

  document.body.appendChild(button);
}


/* =========================================================
   5. SCREEN NAVIGATION
========================================================= */

function showScreen(screenId, remember = true) {
  const target = document.getElementById(screenId);

  if (!target) return;

  if (remember && currentScreen !== screenId) {
    screenHistory.push(currentScreen);
  }

  $$(".app-screen").forEach(screen => {
    screen.classList.remove("active");
  });

  target.classList.add("active");
  currentScreen = screenId;

  closeMenu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function goBack() {
  const previous = screenHistory.pop();

  if (previous && document.getElementById(previous)) {
    showScreen(previous, false);
  } else {
    showScreen("homeScreen", false);
    screenHistory = [];
  }
}


/* =========================================================
   6. HAMBURGER MENU
========================================================= */

function openMenu() {
  $("#menuOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeMenu() {
  $("#menuOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

function bindMenu() {
  $("#openMenu")?.addEventListener("click", openMenu);
  $("#closeMenu")?.addEventListener("click", closeMenu);

  $("#menuOverlay")?.addEventListener("click", event => {
    if (event.target.id === "menuOverlay") closeMenu();
  });

  const menuLinks = {
    menuHome: "homeScreen",
    menuRegister: "registrationScreen",
    menuLocation: "locationScreen",
    menuAbout: "aboutScreen",
    menuPrivacy: "privacyScreen",
    menuTerms: "termsScreen",
    menuContact: "contactScreen"
  };

  Object.entries(menuLinks).forEach(([buttonId, screenId]) => {
    $(`#${buttonId}`)?.addEventListener("click", () => {
      showScreen(screenId);
    });
  });

  $("#menuShare")?.addEventListener("click", shareApp);
  $("#menuRate")?.addEventListener("click", rateApp);

  $("#profileRegister")?.addEventListener("click", () => {
    showScreen("registrationScreen");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
      closeAlert();
    }
  });
}


/* =========================================================
   7. HOME CATEGORY GRID
========================================================= */

function renderCategories(categories = villageData.categories) {
  const container = $("#categoryGrid");

  if (!container) return;

  if (!categories.length) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>कोई श्रेणी नहीं मिली</h3>
        <p>कृपया दूसरा नाम खोजें।</p>
      </div>
    `;
    return;
  }

  container.innerHTML = categories.map(category => `
    <div
      class="category-card"
      role="button"
      tabindex="0"
      data-category="${escapeHTML(category.id)}"
    >
      <div class="category-image">
        <img
          src="${escapeHTML(category.image)}"
          alt="${escapeHTML(category.name)}"
          onerror="imageFallback(this)"
        >
      </div>

      <div class="category-info">
        <h3>${escapeHTML(category.name)}</h3>
      </div>
    </div>
  `).join("");

  $$(".category-card", container).forEach(card => {
    const open = () => openCategory(card.dataset.category);

    card.addEventListener("click", open);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

/* =========================================================
   8. CATEGORY PAGE
========================================================= */

function openCategory(categoryId) {

  // Find Selected Category
  const category = villageData.categories.find(
    item => String(item.id).trim() === String(categoryId).trim()
  );

  if (!category) {
    console.error("Category not found:", categoryId);
    return;
  }

  currentCategory = category;
  currentSubcategory = null;

  const categoryName = category.name || categoryId;

  const subcategories = category.subcategories || [];
  const totalSubcategories = subcategories.length;

  /* =========================================
     CATEGORY TITLE
  ========================================= */

  const categoryTitle = document.getElementById("categoryTitle");

  if (categoryTitle) {
    categoryTitle.textContent = categoryName;
  }

  /* =========================================
     SUBCATEGORY TOTAL COUNT
  ========================================= */

  const subcategoryCount = document.getElementById("subcategoryCount");

  if (subcategoryCount) {
    subcategoryCount.textContent = `${totalSubcategories} Available उपलब्ध `;
  }

  /* =========================================
     CATEGORY BANNER
  ========================================= */

  const banner = document.getElementById("categoryBanner");

  if (banner) {

    banner.innerHTML = `
      <img
        class="category-banner-image"
        alt=""
        onerror="imageFallback(this)"
      >

      <div class="category-banner-content">
        <h2></h2>
      </div>
    `;

    const bannerImage = banner.querySelector("img");
    const bannerHeading = banner.querySelector("h2");

    if (bannerImage) {
      bannerImage.src = category.image || "";
      bannerImage.alt = categoryName;
    }

    if (bannerHeading) {
      bannerHeading.textContent = categoryName;
    }
  }

  /* =========================================
     CATEGORY SEARCH RESET
  ========================================= */

  const categorySearch = document.getElementById("categorySearch");

  if (categorySearch) {
    categorySearch.value = "";
  }

  /* =========================================
     RENDER SUBCATEGORIES
  ========================================= */

  renderSubcategories(subcategories);

  /* =========================================
     SHOW CATEGORY SCREEN
  ========================================= */

  showScreen("categoryScreen");
}


/* =========================================================
   RENDER SUBCATEGORIES
========================================================= */

function renderSubcategories(subcategories = []) {

  const container = document.getElementById("subcategoryGrid");

  if (!container) return;

  /* =========================================
     EMPTY STATE
  ========================================= */

  if (!subcategories.length) {

    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-folder-open"></i>
        <h3>अभी कोई उपश्रेणी उपलब्ध नहीं है</h3>
      </div>
    `;

    return;
  }

  /* =========================================
     SUBCATEGORY LIST
  ========================================= */

  container.innerHTML = `
    <div class="subcategory-list">

      ${subcategories.map(item => `

        <button
          class="subcategory-card"
          type="button"
          data-subcategory="${escapeHTML(String(item.id || ""))}"
        >

          <img
            src="${escapeHTML(item.image || "")}"
            alt="${escapeHTML(item.name || "")}"
            onerror="imageFallback(this)"
          >

          <span class="subcategory-name">
            ${escapeHTML(item.name || "अन्य")}
          </span>

        </button>

      `).join("")}

    </div>
  `;

  /* =========================================
     SUBCATEGORY CLICK EVENTS
  ========================================= */

  $$(".subcategory-card", container).forEach(card => {

    card.addEventListener("click", () => {

      const subcategoryId = card.dataset.subcategory;

      openSubcategory(subcategoryId);

    });

  });

}


/* =========================================================
   9. SUBCATEGORY PAGE
========================================================= */

function openSubcategory(subcategoryId) {

  if (!currentCategory) return;

  const subcategory = (currentCategory.subcategories || []).find(
    item => String(item.id).trim() === String(subcategoryId).trim()
  );

  if (!subcategory) return;

  // Set current subcategory
  currentSubcategory = subcategory;

  // Get providers safely
  const providers = Array.isArray(subcategory.providers)
    ? subcategory.providers
    : [];

  // Automatically calculate total providers
  const providerCount = $("#providerCount");

  if (providerCount) {
    providerCount.textContent = providers.length;
  }

  // Update banner without removing search/count elements
  const banner = $("#subcategoryBanner");

  if (banner) {

    // Create or reuse banner image
    let bannerImage = banner.querySelector(".subcategory-banner-image");

    if (!bannerImage) {

      bannerImage = document.createElement("img");
      bannerImage.className = "subcategory-banner-image";
      bannerImage.alt = "";

      bannerImage.onerror = function () {
        imageFallback(this);
      };

      banner.insertBefore(
        bannerImage,
        banner.firstChild
      );
    }

    // Create or reuse banner content
    let bannerContent = banner.querySelector(".category-banner-content");

    if (!bannerContent) {

      bannerContent = document.createElement("div");
      bannerContent.className = "category-banner-content";

      const heading = document.createElement("h2");

      bannerContent.appendChild(heading);

      const searchBox = banner.querySelector(".search-box");

      banner.insertBefore(
        bannerContent,
        searchBox || null
      );
    }

    // Set banner image
    bannerImage.src = subcategory.image || "";
    bannerImage.alt = subcategory.name || "";

    // Set banner title
    const heading = bannerContent.querySelector("h2");

    if (heading) {
      heading.textContent = subcategory.name || "";
    }
  }

  // Reset search
  const searchInput = $("#subcategorySearch");

  if (searchInput) {
    searchInput.value = "";
  }

  // Render provider list
  renderProviders(providers);

  // Show screen
  showScreen("subcategoryScreen");
}


/* =========================================================
   10. PERSON LIST
   Compact horizontal profile + centered Call Me
========================================================= */

function renderProviders(providers = []) {

  const container = $("#providerList");

  if (!container) return;

 if (!Array.isArray(providers) || !providers.length) {

  container.innerHTML = `
    <div class="empty-state add-info-card">

      <div class="empty-state-icon">
        <i class="fa-solid fa-users"></i>
      </div>

      <h3>अभी कोई जानकारी उपलब्ध नहीं है</h3>

      <p>
        यदि आप इस सेवा से जुड़े किसी दुकानदार, मिस्त्री
        या व्यक्ति को जानते हैं, तो उनकी जानकारी जोड़कर
        गाँव के लोगों की मदद करें।
      </p>

      <button
        type="button"
        class="add-info-btn"
        onclick="showScreen('registrationScreen')"
      >
       
       Add Info  जानकारी जोड़ें
      </button>

    </div>
  `;

  return;
}

  container.innerHTML = `
    <div class="provider-list">

      ${providers.map(provider => `
        <article
          class="provider-card"
          data-provider="${escapeHTML(String(provider.id || ""))}"
        >

          <div class="provider-card-top">

            <div class="provider-image">
              <img
                src="${escapeHTML(provider.image || "")}"
                alt="${escapeHTML(provider.name || "")}"
                onerror="imageFallback(this)"
              >
            </div>

            <div class="provider-info">

              <div class="provider-name-row">

                <h3>${escapeHTML(provider.name || "नाम उपलब्ध नहीं")}</h3>

                ${DEMO_LABEL}

              </div>

              <p class="provider-category">
                ${escapeHTML(currentCategory?.name || "")}
                ·
                ${escapeHTML(currentSubcategory?.name || "")}
              </p>

              <p class="provider-address">
                <i class="fa-solid fa-location-dot"></i>
                <span>
                  ${escapeHTML(provider.address || "पता उपलब्ध नहीं है।")}
                </span>
              </p>

              <div class="provider-description-wrap">

                <p class="provider-description">
                  ${escapeHTML(
                    provider.description ||
                    "इस सेवा की विस्तृत जानकारी जल्द उपलब्ध होगी।"
                  )}
                </p>

                <button
                  type="button"
                  class="read-more-inline"
                  hidden
                  aria-expanded="false"
                >
                  Read More
                </button>

              </div>

            </div>

          </div>

          <div class="provider-actions">

            ${
              isValidPhone(provider.phone)
                ? `
                  <a
                    class="call-provider"
                    href="tel:${escapeHTML(provider.phone)}"
                    aria-label="Call ${escapeHTML(provider.name || "Provider")}"
                  >
                    <i class="fa-solid fa-phone"></i>
                    CALL ME
                  </a>
                   <button
          class="provider-share-btn"
          onclick="shareProvider('${escapeHTML(provider.id)}')"
          aria-label="Share provider on WhatsApp"
          title="WhatsApp पर शेयर करें"
        >
          <i class="fa-brands fa-whatsapp"></i>
        </button>
                `
                : `
                  <span class="call-provider unavailable">
                    <i class="fa-solid fa-phone-slash"></i>
                    NUMBER UNAVAILABLE
                  </span>
                `
            }

          </div>

        </article>
      `).join("")}

    </div>
  `;

  // Description overflow check
  $$(".provider-card", container).forEach(card => {

    const description = $(".provider-description", card);
    const readMore = $(".read-more-inline", card);

    if (!description || !readMore) return;

    requestAnimationFrame(() => {

      const needsReadMore =
        description.scrollHeight > description.clientHeight + 2;

      readMore.hidden = !needsReadMore;

    });

    readMore.addEventListener("click", () => {

      const expanded = description.classList.toggle("expanded");

      readMore.textContent = expanded
        ? "Read Less"
        : "Read More";

      readMore.setAttribute(
        "aria-expanded",
        String(expanded)
      );

    });

  });

  // Open full provider details by clicking profile area
  $$(".provider-card-top", container).forEach(profileArea => {

    profileArea.style.cursor = "pointer";

    profileArea.addEventListener("click", event => {

      // Ignore clicks on Read More button
      if (event.target.closest(".read-more-inline")) return;

      const card = profileArea.closest(".provider-card");

      if (card) {
        openProvider(card.dataset.provider);
      }

    });

  });

}
/* =========================================================
   11. PERSON DETAILS — PREMIUM DESIGN
========================================================= */

function findProvider(providerId) {
  for (const category of villageData.categories) {
    for (const subcategory of category.subcategories) {
      const provider = subcategory.providers.find(
        item => item.id === providerId
      );

      if (provider) {
        return { provider, category, subcategory };
      }
    }
  }

  return null;
}

function openProvider(providerId) {
  const result = findProvider(providerId);

  if (!result) return;

  currentProvider = result.provider;

  const { provider, category, subcategory } = result;
  const container = $("#providerDetails");

  if (!container) return;

  // Dynamic details according to subcategory
  const extraDetailsHTML = (subcategory.detailFields || [])
    .map(field => {
      const value = provider.extraDetails?.[field.key];

      if (!value || !String(value).trim()) return "";

      return `
        <div class="detail-item">
          <div class="detail-icon">
            <i class="fa-solid ${escapeHTML(field.icon || "fa-circle-info")}"></i>
          </div>
          <div>
            <strong>${escapeHTML(field.label)}</strong>
            <p>${escapeHTML(value)}</p>
          </div>
        </div>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="provider-detail-page">

      <div class="provider-detail-top">

        <button class="provider-detail-back" onclick="showScreen('providerScreen')">
          <i class="fa-solid fa-arrow-left"></i>
        </button>

        <span>सेवा प्रदाता की जानकारी</span>

        <span class="provider-detail-top-icon">
          <i class="fa-solid fa-house-circle-check"></i>
        </span>

      </div>

      <div class="provider-detail-hero">

        <div class="provider-detail-image">
          <img
            src="${escapeHTML(provider.detailImage || provider.image || 'imgs/1.jpeg')}"
            alt="${escapeHTML(provider.name)}"
            onerror="this.onerror=null; this.src='${escapeHTML(provider.image || 'imgs/1.jpeg')}';"
          >
        </div>

        <div class="provider-detail-identity">

          <div class="provider-detail-badge">
            <i class="fa-solid fa-user-check"></i>
            स्थानीय सेवा प्रदाता
          </div>

          <h2>${escapeHTML(provider.name)}</h2>

          <p class="provider-detail-category">
            <i class="fa-solid fa-layer-group"></i>
            ${escapeHTML(category.name)}
            <span>/</span>
            ${escapeHTML(subcategory.name)}
          </p>

          ${DEMO_LABEL}

        </div>

      </div>

      <div class="provider-detail-divider"></div>

      <div class="provider-detail-section-title">
        <span>सेवा की जानकारी</span>
        <small>PROVIDER DETAILS</small>
      </div>

      <div class="provider-detail-info">

        <div class="detail-item">
          <div class="detail-icon">
            <i class="fa-solid fa-location-dot"></i>
          </div>
          <div>
            <strong>पता</strong>
            <p>${escapeHTML(provider.address || "पता उपलब्ध नहीं है।")}</p>
          </div>
        </div>

        <div class="detail-item">
          <div class="detail-icon">
            <i class="fa-solid fa-align-left"></i>
          </div>
          <div>
            <strong>सेवा का विवरण</strong>
            <p>${escapeHTML(provider.description || "विस्तृत जानकारी जल्द उपलब्ध होगी।")}</p>
          </div>
        </div>

        ${extraDetailsHTML}

        <div class="detail-item">
          <div class="detail-icon">
            <i class="fa-solid fa-clock"></i>
          </div>
          <div>
            <strong>उपलब्धता</strong>
            <p>${escapeHTML(provider.availability || "उपलब्धता की जानकारी अभी नहीं दी गई है।")}</p>
          </div>
        </div>

        ${
          isValidPhone(provider.phone)
            ? `
              <div class="detail-item">
                <div class="detail-icon">
                  <i class="fa-solid fa-phone"></i>
                </div>
                <div>
                  <strong>संपर्क नंबर</strong>
                  <p>${escapeHTML(provider.phone)}</p>
                </div>
              </div>

              <a
                href="tel:${escapeHTML(provider.phone)}"
                class="call-provider detail-call-button"
              >
                <i class="fa-solid fa-phone"></i>
                CALL ME
              </a>
            `
            : `
              <div class="detail-item">
                <div class="detail-icon">
                  <i class="fa-solid fa-phone-slash"></i>
                </div>
                <div>
                  <strong>संपर्क</strong>
                  <p>संपर्क नंबर उपलब्ध नहीं है।</p>
                </div>
              </div>
            `
        }

      </div>

      <div class="provider-detail-footer">
        <i class="fa-solid fa-leaf"></i>
        अपने गाँव की स्थानीय सेवाएँ — Apna Gaon
      </div>

    </div>
  `;

  showScreen("providerScreen");
}

/* =========================================================
   12. GLOBAL SEARCH — FINAL VERSION
   HINDI + ENGLISH
   CATEGORY + SUBCATEGORY + PROVIDER
========================================================= */


// NORMALIZE SEARCH
function normalizeSearch(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ");
}


// HINDI + ENGLISH SEARCH ALIASES
const searchAliases = {

  "rajmistri": ["राजमिस्त्री", "राज मिस्त्री"],
  "raj mistri": ["राजमिस्त्री", "राज मिस्त्री"],
  "raajmistri": ["राजमिस्त्री"],
  "mistri": ["मिस्त्री"],

  "naksha": ["नक्शा"],
  "naksa": ["नक्शा"],
  "naqsha": ["नक्शा"],

  "bijli": ["बिजली"],
  "bijli mistri": ["बिजली मिस्त्री", "इलेक्ट्रीशियन"],
  "electrician": ["बिजली मिस्त्री", "इलेक्ट्रीशियन"],

  "badhai": ["बढ़ई", "कारपेंटर"],
  "badhai mistri": ["बढ़ई", "कारपेंटर"],
  "carpenter": ["बढ़ई", "कारपेंटर"],

  "plumber": ["प्लम्बर", "नल मिस्त्री"],
  "painter": ["पेंटर", "रंगाई पुताई"],
  "tiles": ["टाइल्स", "टाइल्स मिस्त्री"],

  "kirana": ["किराना"],
  "dukan": ["दुकान"],
  "dukaan": ["दुकान"],
  "kirana dukan": ["किराना दुकान"],

  "ration": ["राशन"],
  "rashan": ["राशन"],

  "cement": ["सीमेंट"],
  "baloo": ["बालू"],
  "balu": ["बालू"],
  "sariya": ["सरिया"],
  "saria": ["सरिया"],
  "eent": ["ईंट"],
  "int": ["ईंट"],

  "kheti": ["खेती"],
  "krishi": ["कृषि"],
  "farmer": ["किसान"],
  "kisan": ["किसान"],

  "pani": ["पानी"],
  "tanki": ["टंकी"],
  "tank": ["टंकी"],

  "doodh": ["दूध"],
  "dudh": ["दूध"],
  "milk": ["दूध"],

  "sabji": ["सब्जी"],
  "sabzi": ["सब्जी"],
  "vegetable": ["सब्जी"],

  "kapde": ["कपड़े"],
  "kapda": ["कपड़ा"],
  "mobile": ["मोबाइल"],
  "computer": ["कंप्यूटर"],

  "repair": ["रिपेयर", "मरम्मत"],
  "marammat": ["मरम्मत"],

  // add more alisses as needed
  // PROVIDER NAMES
"aman": ["अमन"],
"atul": ["अतुल"],
"hariom": ["हरिओम", "हरि ओम"],
"hari om": ["हरिओम", "हरि ओम"],
"rahul": ["राहुल"],
"rohit": ["रोहित"],
"mohit": ["मोहित"],
"amit": ["अमित"],
"sumit": ["सुमित"],
"ankit": ["अंकित"],
"deepak": ["दीपक"],
"pradeep": ["प्रदीप"],
"sandeep": ["संदीप"],
"vikas": ["विकास"],
"akash": ["आकाश"],
"arun": ["अरुण"],
"varun": ["वरुण"],
"sonu": ["सोनू"],
"monu": ["मोनू"],
"ravi": ["रवि"],
"shivam": ["शिवम"],
"krishna": ["कृष्ण"],
"krishan": ["किशन"],
"pankaj": ["पंकज"],
"manoj": ["मनोज"],
"ajay": ["अजय"],
"vijay": ["विजय"],
"raj": ["राज"],
"rajkumar": ["राजकुमार"],
"dharmendra": ["धर्मेंद्र"],
"yogesh": ["योगेश"],
"bhola": ["भोला"],
"pushpendra": ["पुष्पेंद्र"],
"rajendra": ["राजेंद्र"],
// MORE PROVIDER NAME ALIASES

"abhishek": ["अभिषेक"],
"aditya": ["आदित्य"],
"ajit": ["अजीत"],
"ajeet": ["अजीत"],
"akshay": ["अक्षय"],
"alok": ["आलोक"],
"anil": ["अनिल"],
"anurag": ["अनुराग"],
"ashish": ["आशीष"],
"ashok": ["अशोक"],
"avinash": ["अविनाश"],
"bablu": ["बबलू"],
"balram": ["बलराम"],
"brijesh": ["बृजेश"],
"chandan": ["चंदन"],
"chintu": ["चिंटू"],
"devendra": ["देवेंद्र"],
"dhiraj": ["धीरज"],
"dinesh": ["दिनेश"],
"gaurav": ["गौरव"],
"gopal": ["गोपाल"],
"govind": ["गोविंद"],
"harendra": ["हरेंद्र"],
"harish": ["हरीश"],
"hemant": ["हेमंत"],
"himanshu": ["हिमांशु"],
"jatin": ["जतिन"],
"jitendra": ["जितेंद्र"],
"kailash": ["कैलाश"],
"kamal": ["कमल"],
"kapil": ["कपिल"],
"karan": ["करण"],
"kaushal": ["कौशल"],
"lalit": ["ललित"],
"lokesh": ["लोकेश"],
"mukesh": ["मुकेश"],
"narendra": ["नरेंद्र"],
"neeraj": ["नीरज"],
"nitin": ["नितिन"],
"pawan": ["पवन"],
"prashant": ["प्रशांत"],
"praveen": ["प्रवीण"],
"prem": ["प्रेम"],
"rahul": ["राहुल"],
"rakesh": ["राकेश"],
"ram": ["राम"],
"ramesh": ["रमेश"],
"ravindra": ["रविंद्र"],
"roshan": ["रोशन"],
"sachin": ["सचिन"],
"sanjay": ["संजय"],
"satish": ["सतीश"],
"shailendra": ["शैलेंद्र"],
"shankar": ["शंकर"],
"shubham": ["शुभम"],
"suraj": ["सूरज"],
"surendra": ["सुरेंद्र"],
"tarun": ["तरुण"],
"umesh": ["उमेश"],
"upendra": ["उपेंद्र"],
"vaibhav": ["वैभव"],
"vivek": ["विवेक"],
"yash": ["यश"],
"yashpal": ["यशपाल"],
"yuvraj": ["युवराज"],
"madhav": ["माधव"],
"madan": ["मदन"],
"mangal": ["मंगल"],
"munna": ["मुन्ना"],
"naresh": ["नरेश"],
"omprakash": ["ओमप्रकाश"],
"prakash": ["प्रकाश"],
"rinku": ["रिंकू"],
"sonu": ["सोनू"],
"tony": ["टोनी"],
"vishal": ["विशाल"],
"vishnu": ["विष्णु"],
"waris": ["वारिस"],
"zaid": ["जैद"],
"faizan": ["फैजान"],
"irfan": ["इरफान"],
"salman": ["सलमान"],
"sameer": ["समीर"],
"shahrukh": ["शाहरुख"],
"arif": ["आरिफ"],
"asif": ["आसिफ"],
"imran": ["इमरान"],
"nadeem": ["नदीम"],
"wasim": ["वसीम"],
// VILLAGE PEOPLE NAMES
"dharmveer": ["धर्मवीर"],
"jagdish": ["जगदीश"],
"jitesh": ["जितेश"],
"kuldeep": ["कुलदीप"],
"lucky": ["लक्की"],
"mahesh": ["महेश"],
"mukesh": ["मुकेश"],
"omveer": ["ओमवीर"],
"rinku": ["रिंकू"],
"rohitash": ["रोहिताश"],
"satendra": ["सत्येंद्र"],
"shyam": ["श्याम"],
"surajpal": ["सूरजपाल"],
"tejpal": ["तेजपाल"],
"virendra": ["वीरेंद्र"],
"viru": ["वीरू"],
"deepu": ["दीपू"],
"golu": ["गोलू"],
"pintu": ["पिंटू"],
"sonu": ["सोनू"],
"monu": ["मोनू"],
"bablu": ["बबलू"],
"bittu": ["बिट्टू"],
"chhotu": ["छोटू"],
"raju": ["राजू"],
"kallu": ["कलुआ"],
"pappu": ["पप्पू"],
"om": ["ओम"],
"omveer": ["ओमवीर"],
"bhupendra": ["भूपेंद्र"],
"mahendra": ["महेंद्र"],
"narayan": ["नारायण"],
"rampal": ["रामपाल"],
"roop singh": ["रूप सिंह"],
"mohan": ["मोहन"],
"sohan": ["सोहन"],
"madan": ["मदन"],
"brijmohan": ["बृजमोहन"],
"harendra": ["हरेंद्र"],
"devendra": ["देवेंद्र"],
"rajveer": ["राजवीर"],
"ajit": ["अजीत"],
"arvind": ["अरविंद"],
"sunil": ["सुनील"],
"anand": ["आनंद"],
"pardeep": ["प्रदीप"],
"pardeep singh": ["प्रदीप सिंह"],
// CONSTRUCTION SERVICES
"makan": ["मकान"],
"makaan": ["मकान"],
"construction": ["निर्माण"],
"mistri": ["मिस्त्री"],
"rajmistri": ["राजमिस्त्री"],
"raj mistri": ["राजमिस्त्री"],
"naksha": ["नक्शा"],
"design": ["डिजाइन"],
"thekedar": ["ठेकेदार"],
"contractor": ["ठेकेदार"],
"eent": ["ईंट"],
"int": ["ईंट"],
"brick": ["ईंट"],
"cement": ["सीमेंट"],
"balu": ["बालू"],
"bajri": ["बजरी"],
"sariya": ["सरिया"],
"lohar": ["लोहार"],
"welding": ["वेल्डिंग"],
"welder": ["वेल्डर"],
"shuttering": ["शटरिंग"],
"lenter": ["लिंटर"],
"lintel": ["लिंटर"],
"painter": ["पेंटर"],
"rangai": ["रंगाई"],
"putai": ["पुताई"],
"carpenter": ["बढ़ई", "कारपेंटर"],
"badhai": ["बढ़ई"],
"plumber": ["प्लम्बर"],
"nal": ["नल"],
"bijli": ["बिजली"],
"electrician": ["इलेक्ट्रीशियन"],
"tiles": ["टाइल्स"],
"tile mistri": ["टाइल्स मिस्त्री"],
"pani tanki": ["पानी की टंकी"],
"teen shed": ["टीन शेड"],
// AGRICULTURE SERVICES
"kisan": ["किसान"],
"farmer": ["किसान"],
"kheti": ["खेती"],
"krishi": ["कृषि"],
"tractor": ["ट्रैक्टर"],
"hal": ["हल"],
"beej": ["बीज"],
"khad": ["खाद"],
"urvarak": ["उर्वरक"],
"fertilizer": ["खाद", "उर्वरक"],
"spray": ["स्प्रे"],
"pesticide": ["कीटनाशक"],
"dawai": ["दवाई"],
"fasal": ["फसल"],
"gehun": ["गेहूँ"],
"gehu": ["गेहूँ"],
"chawal": ["चावल"],
"dhaan": ["धान"],
"makka": ["मक्का"],
"ganna": ["गन्ना"],
"sinchai": ["सिंचाई"],
"tubewell": ["ट्यूबवेल"],
"boring": ["बोरिंग"],
"harvester": ["हार्वेस्टर"],
"rotavator": ["रोटावेटर"],
"thresher": ["थ्रेशर"],
"pashu": ["पशु"],
"pashupalan": ["पशुपालन"],
"gai": ["गाय"],
"bhains": ["भैंस"],
"charah": ["चारा"],
// FOOD AND DAILY NEEDS
"kirana": ["किराना"],
"dukan": ["दुकान"],
"dukaan": ["दुकान"],
"parchoon": ["परचून"],
"pansari": ["पंसारी"],
"ration": ["राशन"],
"rashan": ["राशन"],
"aata": ["आटा"],
"atta": ["आटा"],
"dal": ["दाल"],
"chawal": ["चावल"],
"tel": ["तेल"],
"chini": ["चीनी"],
"namak": ["नमक"],
"masale": ["मसाले"],
"masala": ["मसाला"],
"doodh": ["दूध"],
"dudh": ["दूध"],
"milk": ["दूध"],
"dahi": ["दही"],
"paneer": ["पनीर"],
"mithai": ["मिठाई"],
"halwai": ["हलवाई"],
"cake": ["केक"],
"bakery": ["बेकरी"],
"bread": ["ब्रेड"],
"biscuit": ["बिस्कुट"],
"namkeen": ["नमकीन"],
"cold drink": ["कोल्ड ड्रिंक"],
"sabji": ["सब्जी"],
"sabzi": ["सब्जी"],
"fal": ["फल"],
"fruit": ["फल"],
// DAILY VILLAGE SERVICES
"mobile repair": ["मोबाइल रिपेयर"],
"mobile repairing": ["मोबाइल रिपेयर"],
"darji": ["दर्जी"],
"tailor": ["दर्जी"],
"nai": ["नाई"],
"barber": ["नाई"],
"salon": ["सैलून"],
"hair cutting": ["बाल कटिंग"],
"dhobi": ["धोबी"],
"laundry": ["कपड़े धुलाई"],
"photographer": ["फोटोग्राफर"],
"photo studio": ["फोटो स्टूडियो"],
"printing": ["प्रिंटिंग"],
"photocopy": ["फोटोकॉपी"],
"computer center": ["कंप्यूटर सेंटर"],
"online form": ["ऑनलाइन फॉर्म"],
"cyber cafe": ["साइबर कैफे"],
"tent house": ["टेंट हाउस"],
"decorator": ["डेकोरेटर"],
"dj": ["डीजे"],
"band": ["बैंड"],
"tempo": ["टेम्पो"],
"tractor trolley": ["ट्रैक्टर ट्रॉली"],
"water tanker": ["पानी टैंकर"],
"tanker": ["टैंकर"],
"ambulance": ["एम्बुलेंस"],
"mechanic": ["मैकेनिक"],
"bike repair": ["बाइक रिपेयर"],
"puncture": ["पंक्चर"],
"tyre": ["टायर"],
"battery": ["बैटरी"],
// ELECTRICITY, WATER & HOME SERVICES

"bijli wala": ["बिजली मिस्त्री", "इलेक्ट्रीशियन"],
"light": ["लाइट", "बिजली"],
"fan": ["पंखा"],
"cooler": ["कूलर"],
"ac": ["एसी"],
"wiring": ["वायरिंग"],
"wire": ["तार"],
"switch": ["स्विच"],
"board": ["बोर्ड"],
"motor": ["मोटर"],
"samarsibal": ["सबमर्सिबल"],
"submersible": ["सबमर्सिबल"],
"boring machine": ["बोरिंग मशीन"],
"water pump": ["पानी की मोटर"],
"tank safai": ["टंकी सफाई"],
"leakage": ["लीकेज"],
"pipe": ["पाइप"],
"pvc pipe": ["पीवीसी पाइप"],
"fitting": ["फिटिंग"],
"sanitary": ["सेनेटरी"],
"bathroom": ["बाथरूम"],
"toilet": ["शौचालय"],
"darwaja": ["दरवाजा"],
"khidki": ["खिड़की"],
"gate": ["गेट"],
"grill": ["ग्रिल"],
"almari": ["अलमारी"],
"furniture": ["फर्नीचर"],
"sofa": ["सोफा"],
"bed": ["बेड"],
"painting": ["पेंटिंग"],
// FARM MACHINERY

"tractor repair": ["ट्रैक्टर रिपेयर"],
"tractor mechanic": ["ट्रैक्टर मैकेनिक"],
"diesel": ["डीजल"],
"petrol": ["पेट्रोल"],
"engine": ["इंजन"],
"machine": ["मशीन"],
"krishi yantra": ["कृषि यंत्र"],
"agriculture": ["कृषि"],
"farming": ["खेती"],
"plough": ["हल"],
"cultivator": ["कल्टीवेटर"],
"sprayer": ["स्प्रे मशीन"],
"drill": ["सीड ड्रिल"],
"combine": ["कंबाइन"],
"bhoosa": ["भूसा"],
"bhusa": ["भूसा"],
"gobar": ["गोबर"],
"gobar khad": ["गोबर खाद"],
"pashu aahar": ["पशु आहार"],
"cattle feed": ["पशु आहार"],
"nasl": ["नस्ल"],
"pashu doctor": ["पशु चिकित्सक"],
"veterinary": ["पशु चिकित्सक"],
// SHOPS & FOOD

"general store": ["जनरल स्टोर"],
"grocery": ["किराना"],
"grocery shop": ["किराना दुकान"],
"medical store": ["मेडिकल स्टोर"],
"chemist": ["दवा दुकान"],
"dawai ki dukan": ["दवाई की दुकान"],
"fruit shop": ["फल की दुकान"],
"vegetable shop": ["सब्जी की दुकान"],
"tea shop": ["चाय की दुकान"],
"chai": ["चाय"],
"nashta": ["नाश्ता"],
"breakfast": ["नाश्ता"],
"restaurant": ["रेस्टोरेंट"],
"dhaba": ["ढाबा"],
"sweet shop": ["मिठाई की दुकान"],
"confectionery": ["कन्फेक्शनरी"],
"juice": ["जूस"],
"ice cream": ["आइसक्रीम"],
"egg": ["अंडा"],
"anda": ["अंडा"],
"chicken": ["चिकन"],
"meat": ["मांस"],
// OTHER VILLAGE SERVICES

"marriage": ["शादी"],
"shaadi": ["शादी"],
"wedding": ["विवाह"],
"birthday": ["जन्मदिन"],
"function": ["कार्यक्रम"],
"event": ["इवेंट"],
"decoration": ["सजावट"],
"lighting": ["लाइटिंग"],
"sound": ["साउंड"],
"speaker": ["स्पीकर"],
"music": ["संगीत"],
"video": ["वीडियो"],
"videography": ["वीडियोग्राफी"],
"editing": ["एडिटिंग"],
"recharge": ["रिचार्ज"],
"sim": ["सिम"],
"internet": ["इंटरनेट"],
"wifi": ["वाईफाई"],
"laptop": ["लैपटॉप"],
"printer": ["प्रिंटर"],
"scanner": ["स्कैनर"],
"aadhaar": ["आधार"],
"aadhar": ["आधार"],
"pan card": ["पैन कार्ड"],
"document": ["दस्तावेज"],
"form filling": ["फॉर्म भरना"],
"ticket booking": ["टिकट बुकिंग"],
// VILLAGE LOCATION SEARCH

"gaon": ["गाँव"],
"gram": ["ग्राम"],
"village": ["गाँव"],
"bhamori": ["भमौरी"],
"bhamori khurd": ["भमौरी खुर्द"],
"bhamori khurd gaon": ["भमौरी खुर्द"],
"alampur": ["आलमपुर"],
"atrauli": ["अतरौली"],
"aligarh": ["अलीगढ़"],
"up": ["उत्तर प्रदेश"],
"uttar pradesh": ["उत्तर प्रदेश"],
"nearby": ["आसपास"],
"near me": ["मेरे पास"],
"location": ["स्थान"],
"address": ["पता"],
"map": ["नक्शा"],
"rasta": ["रास्ता"],
"road": ["सड़क"],
// CATEGORY & SUBCATEGORY ALIASES

"makan nirman": ["मकान निर्माण"],
"makan banana": ["मकान निर्माण"],
"ghar banana": ["घर निर्माण"],
"ghar": ["घर"],
"nirman": ["निर्माण"],
"building": ["बिल्डिंग", "निर्माण"],

"krishi seva": ["कृषि सेवाएँ"],
"beej bhandar": ["बीज भंडार"],
"khad bhandar": ["खाद भंडार"],

"food": ["खाद्य सामग्री"],
"grocery shop": ["किराना दुकान"],
"cake bakery": ["केक एवं बेकरी"],
"bakery shop": ["बेकरी"],
"general store": ["जनरल स्टोर"],

"daily needs": ["रोजमर्रा की जरूरतें"],
"other services": ["अन्य सेवाएँ"],
"services": ["सेवाएँ"],
"seva": ["सेवा"],
"dukan": ["दुकान"],
"shop": ["दुकान"],
"business": ["व्यवसाय"],

// PROVIDER DETAILS

"available": ["उपलब्ध"],
"availability": ["उपलब्धता"],
"timing": ["समय"],
"shop timing": ["दुकान का समय"],
"opening time": ["खुलने का समय"],
"closing time": ["बंद होने का समय"],
"home delivery": ["होम डिलीवरी"],
"delivery": ["डिलीवरी"],
"order": ["ऑर्डर"],
"custom order": ["ऑर्डर की सुविधा"],
"material": ["सामग्री"],
"items": ["सामग्री"],
"price": ["कीमत"],
"rate": ["रेट", "दर"],
"contact": ["संपर्क"],
"phone": ["फोन"],
"mobile number": ["मोबाइल नंबर"],
"experience": ["अनुभव"],
"work": ["काम"],
"service": ["सेवा"],
"location": ["स्थान"],
"address": ["पता"],
/* ================= DAIRY & MILK ================= */

"dairy": ["डेयरी", "दूध", "दुग्ध"],
"milk": ["दूध", "दुग्ध"],
"doodh": ["दूध"],
"dudh": ["दूध"],
"taaza doodh": ["ताजा दूध", "ताज़ा दूध"],
"fresh milk": ["ताजा दूध", "दूध"],
"milk shop": ["दूध की दुकान", "डेयरी"],
"milk dairy": ["दूध डेयरी", "हरिओम डेयरी"],
"hariom": ["हरिओम", "हरि ओम", "हरिओम डेयरी"],
"hari om": ["हरिओम", "हरि ओम", "हरिओम डेयरी"],
"ahriom": ["हरिओम", "हरिओम डेयरी"],
"cow milk": ["गाय का दूध"],
"buffalo milk": ["भैंस का दूध"],
"gaay": ["गाय"],
"bhains": ["भैंस"],
"pashupalak": ["पशुपालक"],
"milk seller": ["दूध बेचने वाला", "दूध विक्रेता"],
"milk buyer": ["दूध खरीदने वाला"],
"milk selling": ["दूध बेचना"],
"milk buying": ["दूध खरीदना"],
"ghee": ["घी"],
"curd": ["दही"],
"dahi": ["दही"],
"paneer": ["पनीर"],
"butter": ["मक्खन"],
"mawa": ["मावा"],
/* =========================================
   DAIRY — डेयरी एवं दूध
========================================= */

"dairy": ["डेयरी", "दूध डेयरी"],
"daairy": ["डेयरी"],
"dairi": ["डेयरी"],
"milk": ["दूध"],
"milks": ["दूध"],
"doodh": ["दूध"],
"dudh": ["दूध"],
"dudh dairy": ["दूध डेयरी"],
"milk dairy": ["दूध डेयरी"],
"hariom": ["हरिओम", "हरि ओम", "हरिओम डेयरी"],
"hari om": ["हरिओम", "हरि ओम", "हरिओम डेयरी"],
"ahriom": ["हरिओम", "हरिओम डेयरी"],
"hariom dairy": ["हरिओम डेयरी"],
"hariram dairy": ["हरिराम डेयरी"],
"krishna dairy": ["कृष्णा डेयरी"],
"radha dairy": ["राधा डेयरी"],
"shyam dairy": ["श्याम डेयरी"],
"maa dairy": ["माँ डेयरी"],
"baba dairy": ["बाबा डेयरी"],
"amrit dairy": ["अमृत डेयरी"],
"ganesh dairy": ["गणेश डेयरी"],
"shiv dairy": ["शिव डेयरी"],
"kishan dairy": ["किशन डेयरी"],
"gopal dairy": ["गोपाल डेयरी"],
"ravi dairy": ["रवि डेयरी"],
"aman dairy": ["अमन डेयरी"],
"atul dairy": ["अतुल डेयरी"],
"sonu dairy": ["सोनू डेयरी"],
"monu dairy": ["मोनू डेयरी"],

/* दूध के प्रकार */

"cow milk": ["गाय का दूध"],
"buffalo milk": ["भैंस का दूध"],
"gaay ka doodh": ["गाय का दूध"],
"bhains ka doodh": ["भैंस का दूध"],
"desi milk": ["देसी दूध"],
"fresh milk": ["ताजा दूध", "ताज़ा दूध"],
"taaza doodh": ["ताजा दूध", "ताज़ा दूध"],
"pure milk": ["शुद्ध दूध"],
"khula doodh": ["खुला दूध"],

/* डेयरी उत्पाद */

"ghee": ["घी"],
"desi ghee": ["देसी घी"],
"dahi": ["दही"],
"curd": ["दही"],
"paneer": ["पनीर"],
"butter": ["मक्खन"],
"makhan": ["मक्खन"],
"cream": ["क्रीम"],
"malai": ["मलाई"],
"lassi": ["लस्सी"],
"chaach": ["छाछ"],
"chhach": ["छाछ"],
"chhachh": ["छाछ"],
"mawa": ["मावा"],
"khoya": ["खोया"],
"dairy": ["डेयरी", "दूध डेयरी"],
};


// SEARCH VARIANTS
function getSearchVariants(value) {

  const query = normalizeSearch(value);

  const variants = [query];

  Object.keys(searchAliases).forEach(key => {

    if (query === key || query.includes(key)) {

      searchAliases[key].forEach(alias => {
        variants.push(alias);
      });

    }

  });

  return [...new Set(variants)];
}


// SEARCH MATCH HELPER
function searchTextMatch(text, query) {

  const value = normalizeSearch(text);
  const search = normalizeSearch(query);

  if (!value || !search) return false;

  // Direct match
  if (value.includes(search)) return true;

  // English to Hindi match
  const variants = getSearchVariants(search);

  if (variants.some(word => value.includes(word))) {
    return true;
  }

  // Word by word match
  const words = search.split(/\s+/).filter(Boolean);

  return words.every(word => {

    const wordVariants = getSearchVariants(word);

    return wordVariants.some(variant =>
      value.includes(variant)
    );

  });
}


// CLOSE SEARCH RESULTS
function closeGlobalSearch(clearInput = false) {

  const resultBox = $("#globalSearchResults");
  const homeInput = $("#homeSearch");

  if (resultBox) {
    resultBox.classList.remove("show");
    resultBox.innerHTML = "";
  }

  if (clearInput && homeInput) {
    homeInput.value = "";
    renderCategories();
  }

}


// MAIN SEARCH
function bindSearch() {

  const homeInput = $("#homeSearch");
  const resultBox = $("#globalSearchResults");

  if (!homeInput || !resultBox) return;

  // Prevent duplicate listeners
  if (homeInput.dataset.searchBound === "true") return;

  homeInput.dataset.searchBound = "true";

  let searchResults = [];


  // HOME SEARCH INPUT
  homeInput.addEventListener("input", () => {

    const query = normalizeSearch(homeInput.value);

    searchResults = [];

    if (!query) {
      closeGlobalSearch();
      renderCategories();
      return;
    }

    const categories = villageData.categories || [];

    categories.forEach(category => {

      const categoryName =
        category.name || category.id || "Category";

      const categoryText = [
        category.name,
        category.id,
        category.description
      ].join(" ");

      // CATEGORY MATCH
      if (searchTextMatch(categoryText, query)) {

        searchResults.push({
          type: "category",
          title: categoryName,
          subtitle: category.description || "श्रेणी",
          category: category
        });

      }


      // SUBCATEGORY SEARCH
      (category.subcategories || []).forEach(subcategory => {

        const subcategoryName =
          subcategory.name || subcategory.id || "Subcategory";

        const subcategoryText = [
          subcategory.name,
          subcategory.id,
          subcategory.description
        ].join(" ");

        // SUBCATEGORY MATCH
        if (searchTextMatch(subcategoryText, query)) {

          searchResults.push({
            type: "subcategory",
            title: subcategoryName,
            subtitle: categoryName,
            category: category,
            subcategory: subcategory
          });

        }


        // PROVIDER SEARCH
        (subcategory.providers || []).forEach(provider => {

          const providerName =
            provider.name || provider.id || "Provider";

          const providerText = [
            provider.name,
            provider.id,
            provider.address,
            provider.description,
            provider.availability
          ].join(" ");

          if (searchTextMatch(providerText, query)) {

            searchResults.push({
              type: "provider",
              title: providerName,
              subtitle: `${subcategoryName} • ${categoryName}`,
              category: category,
              subcategory: subcategory,
              provider: provider
            });

          }

        });

      });

    });


    // EXACT NAME MATCH FIRST
    searchResults.sort((a, b) => {

      const aExact = normalizeSearch(a.title) === query ? 0 : 1;
      const bExact = normalizeSearch(b.title) === query ? 0 : 1;

      return aExact - bExact;

    });


    // NO RESULTS
    if (!searchResults.length) {

      resultBox.innerHTML = `
        <div class="search-no-result">
          <i class="fa-solid fa-magnifying-glass"></i>
          कोई परिणाम नहीं मिला। दूसरा नाम खोजें।
        </div>
      `;

      resultBox.classList.add("show");
      return;

    }


    // RENDER ALL RESULTS
    resultBox.innerHTML = `

      <div class="global-search-heading">
        <span>खोज परिणाम (${searchResults.length})</span>

        <button
          type="button"
          class="global-search-close"
          aria-label="Close search results"
          title="बंद करें"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="global-search-list">

        ${searchResults.map((item, index) => {

          const isProvider = item.type === "provider";
          const isSubcategory = item.type === "subcategory";

          const image = isProvider
            ? (
                item.provider.image ||
                item.provider.img ||
                item.provider.photo ||
                item.provider.profileImage ||
                ""
              )
            : isSubcategory
              ? (item.subcategory.image || item.subcategory.img || "")
              : (item.category.image || item.category.img || "");

          const icon = isProvider
            ? "fa-user"
            : isSubcategory
              ? "fa-layer-group"
              : "fa-folder";

          const typeLabel = isProvider
            ? "सेवा प्रदाता"
            : isSubcategory
              ? "उपश्रेणी"
              : "श्रेणी";

          return `

            <button
              type="button"
              class="global-search-item"
              data-search-index="${index}"
            >

              <span class="global-search-image">

                <i class="fa-solid ${icon} search-fallback-icon"></i>

                ${
                  image
                    ? `
                      <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(item.title)}"
                        onerror="this.style.display='none'"
                      >
                    `
                    : ""
                }

              </span>

              <span class="global-search-info">

                <strong>${escapeHTML(item.title)}</strong>

                <small>${escapeHTML(item.subtitle)}</small>

                <span class="global-search-type">${typeLabel}</span>

              </span>

              <i class="fa-solid fa-chevron-right search-arrow"></i>

            </button>

          `;

        }).join("")}

      </div>

    `;

    resultBox.classList.add("show");

  });


  // RESULT CLICK + CROSS BUTTON
  if (resultBox.dataset.clickBound !== "true") {

    resultBox.dataset.clickBound = "true";

    resultBox.addEventListener("click", event => {

      // CROSS BUTTON
      if (event.target.closest(".global-search-close")) {
        closeGlobalSearch();
        return;
      }

      const resultButton = event.target.closest(".global-search-item");

      if (!resultButton) return;

      const index = Number(resultButton.dataset.searchIndex);
      const item = searchResults[index];

      if (!item) return;

      closeGlobalSearch();

      homeInput.blur();

      // OPEN CATEGORY
      if (item.type === "category") {
        openCategory(item.category.id);
        return;
      }

      // OPEN SUBCATEGORY
      if (item.type === "subcategory") {
        openCategory(item.category.id);
        openSubcategory(item.subcategory.id);
        return;
      }

      // OPEN EXACT PROVIDER DETAIL
      if (item.type === "provider") {
        openCategory(item.category.id);
        openSubcategory(item.subcategory.id);
        openProvider(item.provider.id);
        return;
      }

    });

  }


  // OUTSIDE CLICK — HIDE RESULTS
  if (document.documentElement.dataset.searchOutsideBound !== "true") {

    document.documentElement.dataset.searchOutsideBound = "true";

    document.addEventListener("click", event => {

      const clickedInsideSearch = event.target.closest(
        ".home-search-box, #homeSearch, #globalSearchResults"
      );

      if (!clickedInsideSearch) {
        closeGlobalSearch();
      }

    });

  }


  // CATEGORY SEARCH
  $("#categorySearch")?.addEventListener("input", event => {

    if (!currentCategory) return;

    const query = normalizeSearch(event.target.value);

    const filtered = (currentCategory.subcategories || []).filter(item => {

      const text = [
        item.name,
        item.id,
        item.description
      ].join(" ");

      return searchTextMatch(text, query);

    });

    renderSubcategories(filtered);

  });


  // SUBCATEGORY SEARCH
  $("#subcategorySearch")?.addEventListener("input", event => {

    if (!currentSubcategory) return;

    const query = normalizeSearch(event.target.value);

    const filtered = (currentSubcategory.providers || []).filter(provider => {

      const text = [
        provider.name,
        provider.id,
        provider.address,
        provider.description,
        provider.availability
      ].join(" ");

      return searchTextMatch(text, query);

    });

    renderProviders(filtered);

  });

}





/* =========================================================
   13. VOICE SEARCH + LANGUAGE TOGGLE
========================================================= */

let searchVoiceLanguage = "hi-IN";

function bindVoiceSearch() {

  const languageButton = $("#searchLanguageToggle");

  // LANGUAGE TOGGLE
  if (languageButton && !languageButton.dataset.bound) {

    languageButton.dataset.bound = "true";

    languageButton.textContent = "EN";

    languageButton.addEventListener("click", () => {

      searchVoiceLanguage =
        searchVoiceLanguage === "hi-IN" ? "en-IN" : "hi-IN";

      languageButton.textContent =
        searchVoiceLanguage === "hi-IN" ? "EN" : "हिं";

      const homeInput = $("#homeSearch");

      if (homeInput) {
        homeInput.placeholder =
          searchVoiceLanguage === "hi-IN"
            ? "खोजें या बोलें..."
            : "Search or speak...";
      }

    });

  }


  // VOICE SEARCH
  $$(".voice-search").forEach(button => {

    if (button.dataset.bound === "true") return;

    button.dataset.bound = "true";

    button.addEventListener("click", () => {

      const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        showAlert(
          "Voice Search",
          "आपके ब्राउज़र में Voice Search उपलब्ध नहीं है। Chrome में प्रयास करें।",
          "fa-microphone-slash"
        );
        return;
      }

      const input = button.parentElement?.querySelector("input");

      if (!input) return;

      const recognition = new SpeechRecognition();

      recognition.lang = searchVoiceLanguage;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      button.classList.add("listening");

      recognition.onresult = event => {

        input.value = event.results[0][0].transcript;

        input.dispatchEvent(
          new Event("input", { bubbles: true })
        );

      };

      recognition.onerror = () => {
        showAlert(
          "Voice Search",
          "आवाज़ पहचानने में समस्या आई। माइक्रोफोन की अनुमति जाँचें।",
          "fa-microphone-slash"
        );
      };

      recognition.onend = () => {
        button.classList.remove("listening");
      };

      try {
        recognition.start();
      } catch (error) {
        button.classList.remove("listening");
      }

    });

  });

}

/* =========================================================
   14. BANNER SLIDER — AUTO SCROLL
========================================================= */

/* =========================================================
   14. BANNER SLIDER — AUTO SCROLL
========================================================= */


// RENDER BANNERS
function renderBanners() {

  const track = $("#bannerTrack");
  const indicators = $("#bannerIndicators");

  if (!track) return;

  const banners = villageData.banners || [];

  if (!banners.length) {
    track.innerHTML = "";
    if (indicators) indicators.innerHTML = "";
    return;
  }

  track.innerHTML = banners.map((banner, index) => `
    <div class="banner-slide ${index === 0 ? "active" : ""}">

      <img
        src="${escapeHTML(banner.image || "")}"
        alt="${escapeHTML(banner.title || "Village Banner")}"
        onerror="imageFallback(this)"
      >

      <div class="banner-slide-content">
        ${banner.title ? `<h2>${escapeHTML(banner.title)}</h2>` : ""}
        ${banner.subtitle ? `<p>${escapeHTML(banner.subtitle)}</p>` : ""}
      </div>

    </div>
  `).join("");


  // DOT INDICATORS
  if (indicators) {

    indicators.innerHTML = banners.map((_, index) => `
      <button
        type="button"
        class="banner-dot ${index === 0 ? "active" : ""}"
        data-slide="${index}"
        aria-label="Slide ${index + 1}"
      ></button>
    `).join("");

    indicators.addEventListener("click", event => {

      const dot = event.target.closest(".banner-dot");

      if (!dot) return;

      updateBanner(Number(dot.dataset.slide));
      startBannerAutoplay();

    });

  }

  bannerIndex = 0;

  updateBanner(0);
  startBannerAutoplay();

}


// UPDATE SLIDE
function updateBanner(index) {

  const track = $("#bannerTrack");
  const slides = $$(".banner-slide");
  const dots = $$(".banner-dot");

  if (!track || !slides.length) return;

  bannerIndex = (index + slides.length) % slides.length;

  track.style.transform = `translateX(-${bannerIndex * 100}%)`;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === bannerIndex);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === bannerIndex);
  });

}


// AUTO PLAY
function startBannerAutoplay() {

  clearInterval(bannerInterval);

  if ($$(".banner-slide").length <= 1) return;

  bannerInterval = setInterval(() => {
    updateBanner(bannerIndex + 1);
  }, 4500);

}


// TOUCH SWIPE
function bindBannerSwipe() {

  const track = $("#bannerTrack");

  if (!track || track.dataset.swipeBound === "true") return;

  track.dataset.swipeBound = "true";

  let startX = 0;

  track.addEventListener("touchstart", event => {
    startX = event.touches[0].clientX;
  }, { passive: true });


  track.addEventListener("touchend", event => {

    const endX = event.changedTouches[0].clientX;
    const difference = endX - startX;

    if (Math.abs(difference) > 45) {

      updateBanner(
        bannerIndex + (difference < 0 ? 1 : -1)
      );

      startBannerAutoplay();

    }

  }, { passive: true });

}


/* =========================================================
   15. REGISTRATION
========================================================= */

function populateRegistrationCategories() {
  const categorySelect = $("#registrationCategory");

  if (!categorySelect) return;

  categorySelect.innerHTML = `
    <option value="">श्रेणी चुनें</option>
    ${villageData.categories.map(category => `
      <option value="${escapeHTML(category.id)}">
        ${escapeHTML(category.name)}
      </option>
    `).join("")}
  `;

  categorySelect.addEventListener("change", () => {
    populateRegistrationSubcategories(categorySelect.value);
  });
}

function populateRegistrationSubcategories(categoryId) {
  const subcategorySelect = $("#registrationSubcategory");

  if (!subcategorySelect) return;

  const category = villageData.categories.find(
    item => item.id === categoryId
  );

  const subcategories = category?.subcategories || [];

  subcategorySelect.innerHTML = `
    <option value="">उपश्रेणी चुनें</option>
    ${subcategories.map(item => `
      <option value="${escapeHTML(item.id)}">
        ${escapeHTML(item.name)}
      </option>
    `).join("")}
  `;
}

function bindRegistration() {
  const form = $("#registrationForm");

  if (!form) return;

  const details = $("#registrationDetails");
  const counter = $("#detailsCounter");

  details?.addEventListener("input", () => {
    if (counter) {
      counter.textContent = `${details.value.length}/500`;
    }
  });

  $("#registrationPhoto")?.addEventListener("change", event => {
    const file = event.target.files?.[0];
    const preview = $("#photoPreview");

    if (!file || !preview) return;

    if (!file.type.startsWith("image/")) {
      showAlert(
        "गलत फाइल",
        "कृपया केवल फोटो चुनें।",
        "fa-image"
      );

      event.target.value = "";
      return;
    }

    if (preview.dataset.objectUrl) {
      URL.revokeObjectURL(preview.dataset.objectUrl);
    }

    const objectURL = URL.createObjectURL(file);

    preview.dataset.objectUrl = objectURL;

    preview.innerHTML = `
      <img src="${objectURL}" alt="Photo Preview">
    `;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#registrationName")?.value.trim();
    const address = $("#registrationAddress")?.value.trim();
    const phone = $("#registrationPhone")?.value.trim();
    const category = $("#registrationCategory")?.value;
    const subcategory = $("#registrationSubcategory")?.value;
    const description = $("#registrationDetails")?.value.trim();
    const photo = $("#registrationPhoto")?.files?.[0];

    if (!name || !address || !phone || !category || !subcategory) {
      showAlert(
        "जानकारी अधूरी है",
        "कृपया सभी जरूरी जानकारी भरें।",
        "fa-circle-exclamation"
      );
      return;
    }

    if (!isValidPhone(phone)) {
      showAlert(
        "मोबाइल नंबर गलत है",
        "कृपया 10 अंकों का सही भारतीय मोबाइल नंबर डालें।",
        "fa-phone"
      );
      return;
    }

    const savedEntries = JSON.parse(
      localStorage.getItem("apnaGaonRegistrations") || "[]"
    );

    savedEntries.push({
      id: Date.now(),
      name,
      address,
      phone,
      category,
      subcategory,
      description,
      photoName: photo?.name || "",
      submittedAt: new Date().toISOString()
    });

    localStorage.setItem(
      "apnaGaonRegistrations",
      JSON.stringify(savedEntries)
    );

    form.reset();

    if (counter) counter.textContent = "0/500";

    if ($("#photoPreview")) {
      $("#photoPreview").innerHTML = "";

      if ($("#photoPreview").dataset.objectUrl) {
        URL.revokeObjectURL($("#photoPreview").dataset.objectUrl);
      }

      delete $("#photoPreview").dataset.objectUrl;
    }

    populateRegistrationSubcategories("");

    showAlert(
      "जानकारी सेव हो गई",
      "आपकी जानकारी इस ब्राउज़र में स्थानीय रूप से सेव हुई है। अभी यह सर्वर पर जमा नहीं हुई है।",
      "fa-circle-check"
    );
  });
}


/* =========================================================
   16. NOTIFICATIONS
========================================================= */

function renderNotifications() {
  const container = $("#notificationContent");

  if (!container) return;

  container.innerHTML = `
    <div class="notification-list">
      ${villageData.notifications.map(notification => `
        <div class="notification-item">

          <div class="notification-icon">
            <i class="fa-solid fa-bell"></i>
          </div>

          <div class="notification-text">
            <span class="demo-label">DEMO</span>
            <h3>${escapeHTML(notification.title)}</h3>
            <p>${escapeHTML(notification.message)}</p>
            <small>${escapeHTML(notification.time)}</small>
          </div>

        </div>
      `).join("")}
    </div>
  `;
}

function bindNotifications() {
  $("#openNotifications")?.addEventListener("click", () => {
    renderNotifications();
    showScreen("notificationScreen");
  });
}


/* =========================================================
   17. LOCATION
========================================================= */

function initializeLocation() {
  const select = $("#locationSelect");

  if (select) {
    select.innerHTML = `
      <option value="भमौरी खुर्द">भमौरी खुर्द</option>
    `;
  }

  const savedLocation =
    localStorage.getItem("apnaGaonLocation") ||
    villageData.villageName;

  updateLocation(savedLocation);
}

function updateLocation(location) {
  if ($("#headerLocation")) {
    $("#headerLocation").textContent = location;
  }

  if ($("#locationSelect")) {
    $("#locationSelect").value = location;
  }
}

function bindLocation() {
  $("#openLocation")?.addEventListener("click", () => {
    showScreen("locationScreen");
  });

  $("#saveLocation")?.addEventListener("click", () => {
    const location = $("#locationSelect")?.value;

    if (!location) {
      showAlert(
        "स्थान चुनें",
        "कृपया अपना स्थान चुनें।",
        "fa-location-dot"
      );
      return;
    }

    localStorage.setItem("apnaGaonLocation", location);

    updateLocation(location);

    showAlert(
      "स्थान अपडेट हो गया",
      `आपका स्थान ${location} सेट हो गया है।`,
      "fa-circle-check"
    );

    showScreen("homeScreen");
  });
}


/* =========================================================
   18. PROFILE
========================================================= */

function renderProfile() {
  const container = $("#profileContent");

  if (!container) return;

  container.innerHTML = `
    <div class="profile-info">
      <div class="profile-avatar">
        <i class="fa-solid fa-user"></i>
      </div>

      <h2>अपना गाँव उपयोगकर्ता</h2>

      <p>
        अपनी सेवा को गाँव के डिजिटल प्लेटफॉर्म पर जोड़ने के लिए
        Register Your Service का उपयोग करें।
      </p>

      <span class="demo-label">DEMO PROFILE</span>
    </div>
  `;
}


/* =========================================================
   19. SHARE & RATE
========================================================= */

async function shareApp() {
  closeMenu();

  const shareData = {
    title: "अपना गाँव",
    text: "अपने गाँव की जानकारी और सेवाओं से जुड़ें।",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(
        `${shareData.title}\n${shareData.text}\n${shareData.url}`
      );

      showAlert(
        "लिंक कॉपी हो गया",
        "अब आप इस लिंक को अपने दोस्तों के साथ शेयर कर सकते हैं।",
        "fa-copy"
      );
    } else {
      showAlert(
        "Share उपलब्ध नहीं",
        "इस ब्राउज़र में शेयर सुविधा उपलब्ध नहीं है।",
        "fa-share-nodes"
      );
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      showAlert(
        "Share नहीं हो पाया",
        "कृपया दोबारा प्रयास करें।",
        "fa-circle-exclamation"
      );
    }
  }
}

function rateApp() {
  closeMenu();

  showAlert(
    "Rate Our App",
    "ऐप प्रकाशित होने के बाद यहाँ Google Play Store का रेटिंग लिंक जोड़ा जाएगा।",
    "fa-star"
  );
}


/* =========================================================
   20. NOTIFICATION PERMISSION
========================================================= */

function bindNotificationPermission() {
  const overlay = $("#notificationPermission");

  if (!overlay) return;

  const savedChoice = localStorage.getItem(
    "apnaGaonNotificationChoice"
  );

  if (!savedChoice) {
    setTimeout(() => {
      overlay.classList.add("active");
    }, 1800);
  }

  $("#laterNotifications")?.addEventListener("click", () => {
    localStorage.setItem(
      "apnaGaonNotificationChoice",
      "later"
    );

    overlay.classList.remove("active");
  });

  $("#allowNotifications")?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showAlert(
        "Notifications",
        "आपका ब्राउज़र Notifications सपोर्ट नहीं करता।",
        "fa-bell-slash"
      );

      overlay.classList.remove("active");
      return;
    }

    try {
      const permission = await Notification.requestPermission();

      localStorage.setItem(
        "apnaGaonNotificationChoice",
        permission
      );

      if (permission === "granted") {
        showAlert(
          "Permission Granted",
          "ब्राउज़र नोटिफिकेशन की अनुमति मिल गई है। वास्तविक Push Notifications के लिए सर्वर सेटअप जरूरी है।",
          "fa-bell"
        );
      } else {
        showAlert(
          "Permission Not Granted",
          "आप बाद में ब्राउज़र सेटिंग्स से अनुमति दे सकते हैं।",
          "fa-bell-slash"
        );
      }
    } catch (error) {
      showAlert(
        "कुछ समस्या हुई",
        "Notification permission नहीं मिल पाई।",
        "fa-circle-exclamation"
      );
    }

    overlay.classList.remove("active");
  });
}


/* =========================================================
   21. NAVIGATION & ALERT BUTTONS
========================================================= */

function bindNavigation() {
  $$(".back-button").forEach(button => {
    button.addEventListener("click", goBack);
  });

  $("#openRegistration")?.addEventListener("click", () => {
    showScreen("registrationScreen");
  });

  $("#closeAlert")?.addEventListener("click", closeAlert);

  $("#alertOverlay")?.addEventListener("click", event => {
    if (event.target.id === "alertOverlay") {
      closeAlert();
    }
  });
}


/* =========================================================
   22. SPLASH SCREEN
========================================================= */

function initializeSplash() {
  const splash = $("#splashScreen");

  if (!splash) return;

  setTimeout(() => {
    splash.classList.add("hide");

    setTimeout(() => {
      splash.style.display = "none";
    }, 600);
  }, 1300);
}


/* =========================================================
   23. INITIALIZE APP
========================================================= */

function initializeApp() {
  addAppStyles();
  createFloatingRegisterButton();

  renderCategories();
  renderBanners();
  bindBannerSwipe();

  bindMenu();
  bindNavigation();
  bindSearch();
  bindVoiceSearch();

  bindRegistration();
  populateRegistrationCategories();

  renderNotifications();
  renderProfile();



  bindNotifications();
  bindLocation();
  initializeLocation();

  bindNotificationPermission();

  initializeSplash();
}

document.addEventListener("DOMContentLoaded", initializeApp);

// updated form validatyion

/* =========================================================
   APNA GAON — FINAL JAVASCRIPT
   REGISTRATION + HOME STATUS TRACKER
   NO NOTIFICATIONS
========================================================= */

"use strict";

function initializeApnaGaonRegistration() {

  const form = document.getElementById("registrationForm");

  if (!form || form.dataset.initialized === "true") return;

  const el = {
    categoryDropdown: document.getElementById("categoryDropdown"),
    subcategoryDropdown: document.getElementById("subcategoryDropdown"),
    categoryTrigger: document.getElementById("categoryTrigger"),
    subcategoryTrigger: document.getElementById("subcategoryTrigger"),
    categorySelected: document.getElementById("categorySelected"),
    subcategorySelected: document.getElementById("subcategorySelected"),
    categoryHidden: document.getElementById("registrationCategory"),
    subcategoryHidden: document.getElementById("registrationSubcategory"),
    categoryList: document.getElementById("categoryList"),
    subcategoryList: document.getElementById("subcategoryList"),
    categorySearch: document.getElementById("categorySearch"),
    subcategorySearch: document.getElementById("subcategorySearch"),
    detailsInput: document.getElementById("registrationDetails"),
    detailsCounter: document.getElementById("detailsCounter"),
    photoInput: document.getElementById("registrationPhoto"),
    photoPreview: document.getElementById("photoPreview"),
    message: document.getElementById("registrationMessage"),
    nameInput: document.getElementById("registrationName"),
    addressInput: document.getElementById("registrationAddress"),
    phoneInput: document.getElementById("registrationPhone")
  };

  if (Object.values(el).some(item => !item)) {
    console.error("Apna Gaon: Required registration element missing.");
    return;
  }

  form.dataset.initialized = "true";
  form.noValidate = true;

  let selectedCategory = null;
  let selectedSubcategory = null;
  let photoURL = null;
  let redirectTimer = null;

  window.apnaGaonRegistrations =
    window.apnaGaonRegistrations || [];


  /* =====================================================
     1. CATEGORY DATA
  ===================================================== */

  function getCategories() {
    if (
      typeof villageData !== "undefined" &&
      Array.isArray(villageData.categories)
    ) {
      return villageData.categories;
    }

    return [];
  }

  function getItemName(item) {
    if (!item) return "";
    if (typeof item === "string") return item;

    return item.name || item.title || item.label || item.id || "";
  }


  /* =====================================================
     2. MESSAGES
  ===================================================== */

  function showMessage(text, type) {
    el.message.textContent = text;
    el.message.className = "show " + type;
  }

  function clearMessage() {
    el.message.textContent = "";
    el.message.className = "";
  }

  function showSuccessMessage(name) {
    el.message.replaceChildren();

    const first = document.createElement("span");
    first.textContent = "धन्यवाद ";

    const highlighted = document.createElement("strong");
    highlighted.className = "ag-highlight-name";
    highlighted.textContent = name;

    const last = document.createElement("span");
    last.textContent =
      " जी! आपकी जानकारी सफलतापूर्वक प्राप्त हो गई है।";

    el.message.append(first, highlighted, last);
    el.message.className = "show success";
  }


  /* =====================================================
     3. DROPDOWNS
  ===================================================== */

  function closeDropdowns() {
    [el.categoryDropdown, el.subcategoryDropdown].forEach(dropdown => {
      dropdown.classList.remove("open");

      dropdown.closest(".form-group")
        ?.classList.remove("dropdown-active");

      dropdown.querySelector(".custom-dropdown-trigger")
        ?.setAttribute("aria-expanded", "false");
    });
  }

  function openDropdown(dropdown) {
    closeDropdowns();

    dropdown.classList.add("open");

    dropdown.closest(".form-group")
      ?.classList.add("dropdown-active");

    dropdown.querySelector(".custom-dropdown-trigger")
      ?.setAttribute("aria-expanded", "true");

    dropdown.querySelector("input[type='search']")?.focus();
  }

  function renderOptions(list, items, query, selectedId, callback) {
    list.replaceChildren();

    const search = (query || "").trim().toLocaleLowerCase("hi");

    const filtered = items.filter(item =>
      getItemName(item).toLocaleLowerCase("hi").includes(search)
    );

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "custom-dropdown-empty";
      empty.textContent = "कोई नाम नहीं मिला";
      list.appendChild(empty);
      return;
    }

    filtered.forEach(item => {
      const option = document.createElement("button");

      option.type = "button";
      option.className = "custom-dropdown-option";

      if (String(item.id) === String(selectedId)) {
        option.classList.add("selected");
      }

      const title = document.createElement("span");
      title.textContent = getItemName(item);
      option.appendChild(title);

      if (String(item.id) === String(selectedId)) {
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-check";
        option.appendChild(icon);
      }

      option.addEventListener("click", () => callback(item));
      list.appendChild(option);
    });
  }


  /* =====================================================
     4. CATEGORY
  ===================================================== */

  function loadCategories() {
    renderOptions(
      el.categoryList,
      getCategories(),
      el.categorySearch.value,
      el.categoryHidden.value,
      selectCategory
    );
  }

  function selectCategory(category) {
    selectedCategory = category;
    selectedSubcategory = null;

    el.categoryHidden.value = category.id;
    el.categorySelected.textContent = getItemName(category);

    el.subcategoryHidden.value = "";
    el.subcategorySelected.textContent = "अपनी Subcategory चुनें";
    el.subcategorySearch.value = "";

    el.subcategoryDropdown.classList.remove("disabled");
    el.subcategoryTrigger.disabled = false;

    loadSubcategories();
    clearMessage();
    closeDropdowns();
  }


  /* =====================================================
     5. SUBCATEGORY
  ===================================================== */

  function loadSubcategories() {
    const subcategories = selectedCategory?.subcategories || [];

    renderOptions(
      el.subcategoryList,
      subcategories,
      el.subcategorySearch.value,
      el.subcategoryHidden.value,
      selectSubcategory
    );
  }

  function selectSubcategory(subcategory) {
    selectedSubcategory = subcategory;

    el.subcategoryHidden.value = subcategory.id;
    el.subcategorySelected.textContent = getItemName(subcategory);

    clearMessage();
    closeDropdowns();
  }


  /* =====================================================
     6. DROPDOWN EVENTS
  ===================================================== */

  el.categoryTrigger.addEventListener("click", event => {
    event.preventDefault();

    if (el.categoryDropdown.classList.contains("open")) {
      closeDropdowns();
    } else {
      openDropdown(el.categoryDropdown);
      loadCategories();
    }
  });

  el.subcategoryTrigger.addEventListener("click", event => {
    event.preventDefault();

    if (!selectedCategory) {
      showMessage("कृपया पहले Category चुनें।", "error");
      return;
    }

    if (el.subcategoryDropdown.classList.contains("open")) {
      closeDropdowns();
    } else {
      openDropdown(el.subcategoryDropdown);
      loadSubcategories();
    }
  });

  el.categorySearch.addEventListener("input", loadCategories);
  el.subcategorySearch.addEventListener("input", loadSubcategories);

  document.addEventListener("click", event => {
    if (
      !el.categoryDropdown.contains(event.target) &&
      !el.subcategoryDropdown.contains(event.target)
    ) {
      closeDropdowns();
    }
  });


  /* =====================================================
     7. INPUT VALIDATION
  ===================================================== */

  el.phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
    clearMessage();
  });

  [el.nameInput, el.addressInput, el.detailsInput].forEach(input => {
    input.addEventListener("input", clearMessage);
  });

  el.detailsInput.addEventListener("input", function () {
    el.detailsCounter.textContent = `${this.value.length}/500`;
  });


  /* =====================================================
     8. PHOTO PREVIEW
  ===================================================== */

  el.photoInput.addEventListener("change", function () {
    el.photoPreview.replaceChildren();

    if (photoURL) {
      URL.revokeObjectURL(photoURL);
      photoURL = null;
    }

    const file = this.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("कृपया सही फोटो चुनें।");
      this.value = "";
      return;
    }

    photoURL = URL.createObjectURL(file);

    const image = document.createElement("img");
    image.src = photoURL;
    image.alt = "Selected Photo Preview";

    el.photoPreview.appendChild(image);
    clearMessage();
  });


  /* =====================================================
     9. HOME SCREEN STATUS
  ===================================================== */

  function renderRegistrationStatus() {

    const homeScreen = document.getElementById("homeScreen");
    if (!homeScreen) return;

    let section = document.getElementById(
      "apnaGaonRegistrationStatus"
    );

    if (!section) {
      section = document.createElement("section");
      section.id = "apnaGaonRegistrationStatus";
      homeScreen.appendChild(section);
    }

    section.replaceChildren();

    const records = window.apnaGaonRegistrations || [];

    if (!records.length) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";

    /* HEADER */

    const header = document.createElement("div");
    header.className = "ag-status-header";

    const heading = document.createElement("h3");
    heading.textContent = "मेरी सबमिट की गई जानकारी";

    const count = document.createElement("span");
    count.className = "ag-status-count";
    count.textContent = String(records.length).padStart(2, "0");

    header.append(heading, count);
    section.appendChild(header);


    /* REGISTRATION ITEMS */

    [...records].reverse().forEach(record => {

      const item = document.createElement("div");
      item.className = "ag-status-item";

      const info = document.createElement("div");
      info.className = "ag-status-info";

      const name = document.createElement("div");
      name.className = "ag-status-name";
      name.textContent = record.name;

      const category = document.createElement("div");
      category.className = "ag-status-category";
      category.textContent =
        record.category + " · " + record.subcategory;

      const date = document.createElement("div");
      date.className = "ag-status-date";
      date.textContent = record.date;

      info.append(name, category, date);

      const status = document.createElement("span");
      status.className = "ag-status-pending";
      status.textContent = "जाँच बाकी";


      /* TRACKING */

      const tracker = document.createElement("div");
      tracker.className = "ag-status-tracker";

      const steps = [
        { label: "जमा", state: "completed" },
        { label: "जाँच", state: "active" },
        { label: "स्वीकृत", state: "pending" }
      ];

      steps.forEach((step, index) => {

        const stepElement = document.createElement("div");
        stepElement.className =
          "ag-tracker-step " + step.state;

        const dot = document.createElement("span");
        dot.className = "ag-tracker-dot";

        const label = document.createElement("span");
        label.className = "ag-tracker-label";
        label.textContent = step.label;

        stepElement.append(dot, label);
        tracker.appendChild(stepElement);

        if (index < steps.length - 1) {
          const connector = document.createElement("span");
          connector.className = "ag-tracker-connector";

          if (index === 0) {
            connector.classList.add("completed");
          }

          tracker.appendChild(connector);
        }

      });

      item.append(info, status, tracker);
      section.appendChild(item);

    });
  }


  /* =====================================================
     10. FORM SUBMISSION
     NO NOTIFICATION CREATED OR SENT
  ===================================================== */

  form.addEventListener("submit", function (event) {

    event.preventDefault();
    event.stopImmediatePropagation();

    if (redirectTimer) return;

    clearMessage();

    const name = el.nameInput.value.trim();
    const address = el.addressInput.value.trim();
    const phone = el.phoneInput.value.trim();
    const details = el.detailsInput.value.trim();

    if (name.length < 2) {
      showMessage("कृपया अपना पूरा नाम भरें।", "error");
      el.nameInput.focus();
      return;
    }

    if (!address) {
      showMessage("कृपया अपना पूरा पता भरें।", "error");
      el.addressInput.focus();
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      showMessage("कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।", "error");
      el.phoneInput.focus();
      return;
    }

    if (!selectedCategory || !el.categoryHidden.value) {
      showMessage("कृपया Category चुनें।", "error");
      el.categoryTrigger.focus();
      return;
    }

    if (!selectedSubcategory || !el.subcategoryHidden.value) {
      showMessage("कृपया Subcategory चुनें।", "error");
      el.subcategoryTrigger.focus();
      return;
    }

    if (details.length > 500) {
      showMessage("जानकारी 500 अक्षरों से अधिक नहीं होनी चाहिए।", "error");
      el.detailsInput.focus();
      return;
    }

    const record = {
      id: Date.now(),
      name,
      address,
      phone,
      category: getItemName(selectedCategory),
      subcategory: getItemName(selectedSubcategory),
      details,
      status: "Pending Review",
      date: new Date().toLocaleDateString("hi-IN"),
      time: new Date().toLocaleString("hi-IN")
    };

    /* ONLY HOME STATUS — NO NOTIFICATION */

    window.apnaGaonRegistrations.push(record);

    renderRegistrationStatus();

    showSuccessMessage(name);

    const submitButton = form.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    if (submitButton) submitButton.disabled = true;

    redirectTimer = setTimeout(() => {

      redirectTimer = null;

      form.reset();

      if (submitButton) submitButton.disabled = false;

      renderRegistrationStatus();

      if (typeof showScreen === "function") {
        showScreen("homeScreen");
      }

    }, 3000);

  }, true);


  /* =====================================================
     11. FORM RESET
  ===================================================== */

  form.addEventListener("reset", function () {

    if (redirectTimer) {
      clearTimeout(redirectTimer);
      redirectTimer = null;
    }

    selectedCategory = null;
    selectedSubcategory = null;

    el.categoryHidden.value = "";
    el.subcategoryHidden.value = "";

    el.categorySelected.textContent = "अपनी Category चुनें";
    el.subcategorySelected.textContent = "पहले Category चुनें";

    el.subcategoryDropdown.classList.add("disabled");
    el.subcategoryTrigger.disabled = true;

    el.categorySearch.value = "";
    el.subcategorySearch.value = "";

    el.detailsCounter.textContent = "0/500";

    el.photoPreview.replaceChildren();

    if (photoURL) {
      URL.revokeObjectURL(photoURL);
      photoURL = null;
    }

    clearMessage();
    closeDropdowns();
    loadCategories();

  });


  /* =====================================================
     12. INITIALIZE
  ===================================================== */

  loadCategories();

  el.subcategoryDropdown.classList.add("disabled");
  el.subcategoryTrigger.disabled = true;

  renderRegistrationStatus();

}


/* =========================================================
   DOM READY
========================================================= */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeApnaGaonRegistration,
    { once: true }
  );
} else {
  initializeApnaGaonRegistration();
}

// add new category screen 

/* =========================================================
   APNA GAON — PREMIUM VILLAGE DETAILS
   11 Sections | Responsive | Rounded Editorial Design
========================================================= */

(function () {
  "use strict";

  const villageDetails = [
    {
      id: "intro",
      number: "01",
      icon: "fa-house-flag",
      title: "हमारा गाँव",
      subtitle: "भमौरी खुर्द — एक परिचय",
      image: "Apna Gaon/enter.png",
      description: "अपनी मिट्टी, अपना गाँव और अपनी पहचान। भमौरी खुर्द से जुड़ी महत्वपूर्ण जानकारी और गाँव का परिचय।",
      facts: [
        ["गाँव का नाम", "भमौरी खुर्द"],
        ["पोस्ट", "आलमपुर"],
        ["तहसील", "अतरौली"],
        ["जिला", "अलीगढ़"],
        ["राज्य", "उत्तर प्रदेश"]
      ]
    },
    {
      id: "history",
      number: "02",
      icon: "fa-book-open",
      title: "गाँव का इतिहास",
      subtitle: "हमारी जड़ों की कहानी",
      image: "imgs/2.jpeg",
      description: "गाँव की स्थापना, पुराने परिवारों, ऐतिहासिक घटनाओं और पीढ़ियों से चली आ रही परंपराओं की जानकारी।"
    },
    {
      id: "people",
      number: "03",
      icon: "fa-people-group",
      title: "गाँव के प्रमुख व्यक्ति",
      subtitle: "गाँव की पहचान और गौरव",
      image: "imgs/3.jpeg",
      description: "गाँव के सम्मानित व्यक्तियों, समाजसेवियों, प्रतिभाशाली युवाओं और प्रेरणादायक लोगों का परिचय।"
    },
    {
      id: "panchayat",
      number: "04",
      icon: "fa-landmark",
      title: "ग्राम पंचायत",
      subtitle: "स्थानीय प्रतिनिधि एवं व्यवस्था",
      image: "Apna Gaon/panchayat.jpeg",
      description: "ग्राम पंचायत, स्थानीय प्रतिनिधियों और गाँव के विकास कार्यों से जुड़ी जानकारी।",
      facts: [
        ["वर्तमान प्रधान", "पुष्पेंद्र कुमार"],
        ["पूर्व प्रधान", "राजेंद्र सिंह"]
      ]
    },
    {
      id: "education",
      number: "05",
      icon: "fa-graduation-cap",
      title: "शिक्षा एवं विद्यालय",
      subtitle: "शिक्षा से आगे बढ़ता गाँव",
      image: "imgs/2.jpeg",
      description: "गाँव के स्कूल, कॉलेज, शिक्षण संस्थान और शिक्षा से जुड़ी महत्वपूर्ण जानकारियाँ।"
    },
    {
      id: "religion",
      number: "06",
      icon: "fa-place-of-worship",
      title: "मंदिर एवं धार्मिक स्थल",
      subtitle: "आस्था और परंपरा",
      image: "imgs/3.jpeg",
      description: "गाँव के मंदिरों, धार्मिक स्थलों और उनसे जुड़ी परंपराओं का परिचय।"
    },
    {
      id: "places",
      number: "07",
      icon: "fa-map-location-dot",
      title: "गाँव के प्रमुख स्थान",
      subtitle: "हमारे गाँव के खास ठिकाने",
      image: "imgs/1.jpeg",
      description: "गाँव के प्रमुख रास्ते, चौपाल, सार्वजनिक स्थान और अन्य महत्वपूर्ण जगहों की जानकारी।"
    },
    {
      id: "culture",
      number: "08",
      icon: "fa-hands-praying",
      title: "संस्कृति एवं परंपराएँ",
      subtitle: "हमारी विरासत, हमारी पहचान",
      image: "imgs/2.jpeg",
      description: "गाँव के त्योहार, रीति-रिवाज, सामाजिक परंपराएँ और सांस्कृतिक गतिविधियाँ।"
    },
    {
      id: "youth",
      number: "09",
      icon: "fa-futbol",
      title: "खेल एवं युवा",
      subtitle: "प्रतिभा और नई पहचान",
      image: "imgs/3.jpeg",
      description: "गाँव के खिलाड़ियों, युवाओं, खेल गतिविधियों और उनकी उपलब्धियों का परिचय।"
    },
    {
      id: "achievements",
      number: "10",
      icon: "fa-award",
      title: "उपलब्धियाँ एवं गौरव",
      subtitle: "गाँव की खास उपलब्धियाँ",
      image: "imgs/1.jpeg",
      description: "गाँव और यहाँ के लोगों द्वारा हासिल की गई उपलब्धियों और गौरवपूर्ण पलों की जानकारी।"
    },
    {
      id: "gallery",
      number: "11",
      icon: "fa-images",
      title: "फोटो गैलरी एवं यादें",
      subtitle: "तस्वीरों में हमारा गाँव",
      image: "imgs/2.jpeg",
      description: "गाँव की पुरानी और नई तस्वीरें, त्योहार, कार्यक्रम और यादगार पल।",
      gallery: [
        "Apna Gaon/2.jpeg",
        "Apna Gaon/3.jpeg",
        "Apna Gaon/4.jpeg",
        "Apna Gaon/5.jpeg",
         "Apna Gaon/6.jpeg",
        "Apna Gaon/puliya.jpeg",
        "Apna Gaon/mode.jpeg",
         "Apna Gaon/enter.png",
          "Apna Gaon/road.png",
          "Apna Gaon/morning.jpeg",
           "Apna Gaon/view.png",
          //  add more
           "Apna Gaon/water tanki.jpeg",
            "Apna Gaon/secondry.png",
             "Apna Gaon/primary.jpeg",
              "Apna Gaon/than.jpeg",
               "Apna Gaon/newgali.jpeg",
                "Apna Gaon/morning2.jpeg",
                 "Apna Gaon/me.jpeg",
                  "Apna Gaon/gali1.jpeg",
                  "Apna Gaon/gali2.png",
                  "Apna Gaon/gali3.jpeg",
                    "Apna Gaon/gali4.jpeg",
                      "Apna Gaon/children.png",







      ]
    }
  ];

  let villagePreviousScreen = "homeScreen";

  const villageEscape = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  /* =====================================================
     1. CREATE VILLAGE SCREEN
  ===================================================== */

  function createVillageScreen() {
    if (document.getElementById("villageDetailsScreen")) return;

    const screen = document.createElement("section");
    screen.className = "app-screen";
    screen.id = "villageDetailsScreen";

    screen.innerHTML = `
      <div class="village-details-page">

        <header class="village-details-header">
          <button type="button"
            class="village-back-button"
            id="villageDetailsBack"
            aria-label="वापस जाएँ">
            <i class="fa-solid fa-arrow-left"></i>
          </button>

          <div class="village-header-title">
            <span>APNA GAON</span>
            <h2>गाँव की पहचान</h2>
          </div>

          <div class="village-header-icon">
            <i class="fa-solid fa-house-flag"></i>
          </div>
        </header>

        <div class="village-hero">
          <img src="imgs/11.jpeg"
            alt="भमौरी खुर्द"
            onerror="this.style.display='none'">

          <div class="village-hero-overlay">
            <span>WELCOME TO OUR VILLAGE</span>
            <h1>भमौरी खुर्द</h1>
            <p>एक गाँव • एक पहचान • अनेक कहानियाँ</p>

            <div class="village-location-line">
              <i class="fa-solid fa-location-dot"></i>
              अलीगढ़, उत्तर प्रदेश
            </div>
          </div>
        </div>

        <section class="village-intro-block">
          <span class="village-eyebrow">OUR ROOTS · OUR IDENTITY</span>
          <h2>अपना गाँव,<br>अपनी पहचान।</h2>
          <p>
            गाँव की मिट्टी, लोगों का अपनापन और हमारी यादें —
            यही है हमारी सबसे बड़ी पहचान।
          </p>
        </section>

        <div class="village-facts-strip">
          <div>
            <span>पोस्ट</span>
            <strong>आलमपुर</strong>
          </div>
          <div>
            <span>तहसील</span>
            <strong>अतरौली</strong>
          </div>
          <div>
            <span>जिला</span>
            <strong>अलीगढ़</strong>
          </div>
        </div>

        <section class="village-explore-section">

          <div class="village-section-heading">
            <div>
              <span>EXPLORE OUR VILLAGE</span>
              <h2>गाँव को जानें</h2>
              <p>हमारे गाँव से जुड़ी हर खास जानकारी एक जगह।</p>
            </div>
            <div class="village-heading-icon">
              <i class="fa-solid fa-compass"></i>
            </div>
          </div>

          <div id="villageDetailGrid"
            class="village-detail-grid"></div>

        </section>

        <section id="villageArticle"
          class="village-article"
          hidden></section>

        <footer class="village-details-footer">
          <span>APNA GAON</span>
          <p>एक गाँव • एक पहचान • अनेक कहानियाँ</p>
          <small>भमौरी खुर्द, अलीगढ़</small>
        </footer>

      </div>
    `;

    document.body.appendChild(screen);

    document.getElementById("villageDetailsBack")
      .addEventListener("click", closeVillageDetails);

    renderVillageDetailCards();
  }

  /* =====================================================
     2. RENDER SECTION CARDS
  ===================================================== */

  function renderVillageDetailCards() {
    const grid = document.getElementById("villageDetailGrid");
    if (!grid) return;

    grid.innerHTML = villageDetails.map(item => `
      <button type="button"
        class="village-detail-card"
        data-village-detail="${item.id}">

        <div class="village-card-top">
          <div class="village-card-number">${item.number}</div>

          <div class="village-card-icon">
            <i class="fa-solid ${item.icon}"></i>
          </div>

          <div class="village-card-image">
            <img src="${item.image}"
              alt="${villageEscape(item.title)}"
              loading="lazy"
              onerror="this.style.visibility='hidden'">
          </div>
        </div>

        <div class="village-card-content">
          <span class="village-card-label">VILLAGE INFORMATION</span>
          <h3>${villageEscape(item.title)}</h3>
          <p>${villageEscape(item.description)}</p>

          <span class="village-card-link">
            पूरी जानकारी देखें
            <i class="fa-solid fa-arrow-right"></i>
          </span>
        </div>

      </button>
    `).join("");

    grid.querySelectorAll("[data-village-detail]").forEach(card => {
      card.addEventListener("click", () => {
        openVillageDetail(card.dataset.villageDetail);
      });
    });
  }

  /* =====================================================
     3. OPEN DETAIL PAGE
  ===================================================== */

  function openVillageDetail(detailId) {
    const item = villageDetails.find(entry => entry.id === detailId);
    if (!item) return;

    const article = document.getElementById("villageArticle");
    const grid = document.getElementById("villageDetailGrid");
    const heading = document.querySelector(".village-section-heading");

    if (!article || !grid) return;

    const factsHTML = item.facts?.length ? `
      <div class="village-article-facts">
        <h3>महत्वपूर्ण जानकारी</h3>

        ${item.facts.map(fact => `
          <div class="village-fact-row">
            <span>${villageEscape(fact[0])}</span>
            <strong>${villageEscape(fact[1])}</strong>
          </div>
        `).join("")}
      </div>
    ` : "";

    const galleryHTML = item.gallery?.length ? `
      <div class="village-gallery">
        <div class="village-gallery-heading">
          <span>PHOTO COLLECTION</span>
          <h3>गाँव की झलकियाँ</h3>
        </div>

        <div class="village-gallery-grid">
          ${item.gallery.map((src, index) => `
            <div class="village-gallery-item">
              <img src="${src}"
                alt="गाँव की तस्वीर ${index + 1}"
                loading="lazy"
                onerror="this.style.visibility='hidden'">
            </div>
          `).join("")}
        </div>
      </div>
    ` : "";

    article.innerHTML = `
      <button type="button"
        class="village-article-back"
        id="villageArticleBack">
        <i class="fa-solid fa-arrow-left"></i>
        सभी जानकारियाँ
      </button>

      <div class="village-article-cover">
        <img src="${item.image}"
          alt="${villageEscape(item.title)}">
        <div class="village-cover-overlay">
          <span>${item.number} / 11 · VILLAGE STORIES</span>
          <h2>${villageEscape(item.title)}</h2>
        </div>
      </div>

      <div class="village-article-body">

        <span class="village-eyebrow">
          BHAMORI KHURD · OUR VILLAGE
        </span>

        <h2>${villageEscape(item.title)}</h2>
        <p class="village-article-subtitle">
          ${villageEscape(item.subtitle)}
        </p>

        <div class="village-article-description">
          ${villageEscape(item.description)}
        </div>

        ${factsHTML}
        ${galleryHTML}

        <div class="village-article-note">
          <i class="fa-solid fa-circle-info"></i>
          <p>
            इस सेक्शन में गाँव से जुड़ी प्रमाणित जानकारी
            और वास्तविक तस्वीरें धीरे-धीरे जोड़ी जाएँगी।
          </p>
        </div>

      </div>
    `;

    grid.hidden = true;
    if (heading) heading.hidden = true;
    article.hidden = false;

    article.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    document.getElementById("villageArticleBack")
      .addEventListener("click", () => {
        article.hidden = true;
        grid.hidden = false;
        if (heading) heading.hidden = false;

        document.querySelector(".village-explore-section")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
      });
  }

  /* =====================================================
     4. CLOSE VILLAGE DETAILS
  ===================================================== */

  function closeVillageDetails() {
    const article = document.getElementById("villageArticle");
    const grid = document.getElementById("villageDetailGrid");
    const heading = document.querySelector(".village-section-heading");

    if (article) article.hidden = true;
    if (grid) grid.hidden = false;
    if (heading) heading.hidden = false;

    if (typeof goBack === "function") {
      goBack();
    } else {
      showScreen("homeScreen");
    }
  }

  /* =====================================================
     5. PREMIUM RESPONSIVE CSS
  ===================================================== */

  function addVillageDetailStyles() {
    if (document.getElementById("villageDetailsStyles")) return;

    const style = document.createElement("style");
    style.id = "villageDetailsStyles";

    style.textContent = `
      #villageDetailsScreen {
        background: #f8f1e7;
        color: #244d3a;
        overflow-x: hidden;
      }

      #villageDetailsScreen[hidden] {
        display: none !important;
      }

      .village-details-page {
        width: 100%;
        max-width: 1100px;
        margin: auto;
        padding-bottom: 45px;
      }

      /* HEADER */

      .village-details-header {
        min-height: 76px;
        padding: 12px 5%;
        display: flex;
        align-items: center;
        gap: 15px;
        background: #f8f1e7;
        position: sticky;
        top: 0;
        z-index: 30;
        border-bottom: 1px solid rgba(36,77,58,.10);
      }

      .village-back-button {
        width: 43px;
        height: 43px;
        border: 1px solid rgba(36,77,58,.18);
        border-radius: 50%;
        background: transparent;
        color: #244d3a;
        font-size: 16px;
        cursor: pointer;
        flex-shrink: 0;
      }

      .village-header-title {
        flex: 1;
      }

      .village-header-title span,
      .village-eyebrow,
      .village-section-heading span {
        display: block;
        font-size: 9px;
        letter-spacing: 2px;
        font-weight: 800;
        color: #b89456;
      }

      .village-header-title h2 {
        margin: 3px 0 0;
        font-size: 19px;
        font-weight: 800;
        color: #244d3a;
      }

      .village-header-icon {
        font-size: 24px;
        color: #b89456;
      }

      /* HERO */

      .village-hero {
        height: clamp(290px, 45vw, 470px);
        margin: 14px 4%;
        border-radius: 30px;
        position: relative;
        overflow: hidden;
        background: #244d3a;
      }

      .village-hero > img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: .78;
      }

      .village-hero-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 25px;
        color: #fff;
        background: linear-gradient(
          0deg,
          rgba(15,38,27,.82),
          rgba(15,38,27,.08)
        );
      }

      .village-hero-overlay > span {
        font-size: 10px;
        letter-spacing: 3px;
        color: #e2c48e;
        font-weight: 800;
      }

      .village-hero-overlay h1 {
        font-family: Georgia, serif;
        font-size: clamp(38px, 8vw, 76px);
        margin: 15px 0 8px;
        font-weight: 700;
      }

      .village-hero-overlay p {
        font-size: 13px;
        margin: 0;
        color: #f8f1e7;
      }

      .village-location-line {
        margin-top: 22px;
        font-size: 12px;
        color: #f1d9a8;
      }

      /* INTRO */

      .village-intro-block {
        padding: 55px 7% 35px;
        text-align: center;
      }

      .village-intro-block h2 {
        font-family: Georgia, serif;
        font-weight: 700;
        font-size: clamp(34px, 6vw, 55px);
        line-height: 1.12;
        margin: 15px 0;
        color: #244d3a;
      }

      .village-intro-block p {
        max-width: 550px;
        margin: auto;
        font-size: 14px;
        line-height: 1.9;
        color: #777064;
      }

      /* FACTS */

      .village-facts-strip {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        margin: 0 6%;
        border-top: 1px solid rgba(36,77,58,.18);
        border-bottom: 1px solid rgba(36,77,58,.18);
        padding: 22px 0;
      }

      .village-facts-strip > div {
        text-align: center;
        border-right: 1px solid rgba(36,77,58,.15);
      }

      .village-facts-strip > div:last-child {
        border: 0;
      }

      .village-facts-strip span {
        display: block;
        color: #9a8b75;
        font-size: 11px;
        margin-bottom: 7px;
      }

      .village-facts-strip strong {
        font-size: 13px;
        font-weight: 800;
        color: #244d3a;
      }

      /* SECTION HEADING */

      .village-section-heading {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 55px 6% 27px;
      }

      .village-section-heading h2 {
        margin: 8px 0 5px;
        font-family: Georgia, serif;
        font-size: 35px;
        font-weight: 700;
        color: #244d3a;
      }

      .village-section-heading p {
        font-size: 12px;
        color: #827b6f;
        margin: 0;
        line-height: 1.7;
      }

      .village-heading-icon {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: rgba(184,148,86,.14);
        color: #b89456;
        font-size: 22px;
        flex-shrink: 0;
      }

      /* EDITORIAL CARDS */

      .village-detail-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
        padding: 0 6%;
      }

      .village-detail-card {
        min-width: 0;
        width: 100%;
        padding: 0;
        overflow: hidden;
        border: 1px solid rgba(36,77,58,.10);
        border-radius: 23px;
        background: rgba(255,255,255,.40);
        text-align: left;
        color: #244d3a;
        cursor: pointer;
        transition: transform .3s ease, box-shadow .3s ease;
      }

      .village-detail-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 28px rgba(36,77,58,.10);
      }

      .village-card-top {
        min-height: 115px;
        padding: 15px 16px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
      }

      .village-card-number {
        width: 35px;
        height: 35px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        background: #244d3a;
        color: #f8f1e7;
        font-size: 11px;
        font-weight: 800;
      }

      .village-card-icon {
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        color: #9b783f;
        background: rgba(184,148,86,.15);
        font-size: 17px;
      }

      .village-card-image {
        width: 105px;
        height: 82px;
        border-radius: 19px;
        overflow: hidden;
        background: #e8dfd1;
        flex-shrink: 0;
      }

      .village-card-image img {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
        transition: transform .5s ease;
      }

      .village-detail-card:hover .village-card-image img {
        transform: scale(1.07);
      }

      .village-card-content {
        padding: 3px 18px 19px;
      }

      .village-card-label {
        display: block;
        color: #b89456;
        font-size: 8px;
        font-weight: 800;
        letter-spacing: 1.4px;
        margin-bottom: 8px;
      }

      .village-card-content h3 {
        font-size: 17px;
        font-weight: 800;
        line-height: 1.45;
        margin: 0 0 7px;
        color: #244d3a;
      }

      .village-card-content p {
        font-size: 11px;
        line-height: 1.8;
        color: #827b70;
        margin: 0;
        min-height: 40px;
      }

      .village-card-link {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        margin-top: 15px;
        font-size: 11px;
        font-weight: 800;
        color: #244d3a;
      }

      .village-card-link i {
        color: #b89456;
        transition: transform .3s ease;
      }

      .village-detail-card:hover .village-card-link i {
        transform: translateX(5px);
      }

      /* ARTICLE */

      .village-article {
        padding: 20px 6% 45px;
      }

      .village-article-back {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        border: 0;
        background: transparent;
        color: #244d3a;
        font-size: 13px;
        font-weight: 800;
        padding: 12px 0 20px;
        cursor: pointer;
      }

      .village-article-cover {
        height: clamp(220px, 38vw, 370px);
        position: relative;
        overflow: hidden;
        border-radius: 26px;
        background: #e7dfd1;
      }

      .village-article-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .village-cover-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding: 25px;
        color: white;
        background: linear-gradient(
          0deg,
          rgba(15,38,27,.80),
          transparent
        );
      }

      .village-cover-overlay span {
        font-size: 9px;
        letter-spacing: 2px;
        color: #e2c48e;
        font-weight: 800;
      }

      .village-cover-overlay h2 {
        font-family: Georgia, serif;
        font-size: clamp(28px, 5vw, 44px);
        font-weight: 700;
        margin: 8px 0 0;
      }

      .village-article-body {
        max-width: 750px;
        margin: auto;
        padding: 35px 0;
      }

      .village-article-body h2 {
        font-family: Georgia, serif;
        font-size: clamp(30px, 5vw, 44px);
        font-weight: 700;
        margin: 12px 0 5px;
        color: #244d3a;
      }

      .village-article-subtitle {
        color: #b89456;
        font-size: 13px;
        font-weight: 700;
      }

      .village-article-description {
        margin-top: 25px;
        padding: 22px;
        border-radius: 18px;
        background: rgba(255,255,255,.48);
        border-left: 3px solid #b89456;
        font-size: 14px;
        line-height: 2;
        color: #716e65;
      }

      .village-article-facts {
        margin-top: 35px;
      }

      .village-article-facts h3,
      .village-gallery-heading h3 {
        font-size: 21px;
        font-weight: 800;
        color: #244d3a;
        margin: 8px 0 17px;
      }

      .village-fact-row {
        display: flex;
        justify-content: space-between;
        gap: 15px;
        padding: 16px 4px;
        border-bottom: 1px solid rgba(36,77,58,.14);
        font-size: 13px;
      }

      .village-fact-row span {
        color: #948977;
      }

      .village-fact-row strong {
        text-align: right;
        color: #244d3a;
        font-weight: 800;
      }

      /* GALLERY */

      .village-gallery {
        margin-top: 40px;
      }

      .village-gallery-heading span {
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 2px;
        color: #b89456;
      }

      .village-gallery-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
      }

      .village-gallery-item {
        height: 145px;
        border-radius: 18px;
        overflow: hidden;
        background: #e7dfd1;
      }

      .village-gallery-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform .4s ease;
      }

      .village-gallery-item:hover img {
        transform: scale(1.07);
      }

      .village-article-note {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-top: 35px;
        padding: 17px;
        border-radius: 17px;
        background: rgba(184,148,86,.12);
        color: #92733e;
      }

      .village-article-note i {
        margin-top: 3px;
      }

      .village-article-note p {
        margin: 0;
        font-size: 11px;
        line-height: 1.8;
      }

      /* FOOTER */

      .village-details-footer {
        margin: 45px 4% 0;
        padding: 35px 15px;
        text-align: center;
        border-radius: 25px;
        background: #244d3a;
        color: #f8f1e7;
      }

      .village-details-footer > span {
        font-family: Georgia, serif;
        font-size: 23px;
        font-weight: 700;
        letter-spacing: 3px;
      }

      .village-details-footer p {
        font-size: 12px;
        color: #e0c99f;
      }

      .village-details-footer small {
        font-size: 10px;
        opacity: .75;
      }

      /* RESPONSIVE */

      @media(max-width:650px) {
        .village-detail-grid {
          grid-template-columns: 1fr;
          gap: 17px;
        }

        .village-card-top {
          min-height: 105px;
        }

        .village-card-image {
          width: 115px;
          height: 80px;
        }

        .village-card-content {
          padding-bottom: 18px;
        }

        .village-card-content p {
          min-height: 0;
        }

        .village-hero {
          border-radius: 23px;
          margin: 10px 3%;
        }

        .village-section-heading {
          padding-top: 40px;
        }

        .village-gallery-item {
          height: 100px;
          border-radius: 13px;
        }
      }

      @media(max-width:360px) {
        .village-card-image {
          width: 90px;
          height: 72px;
        }

        .village-card-content h3 {
          font-size: 15px;
        }

        .village-card-content p {
          font-size: 10px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* =====================================================
     6. CONNECT WITH EXISTING CATEGORY SYSTEM
  ===================================================== */

  const existingOpenCategory = window.openCategory;

  window.openCategory = function (categoryId) {
    if (categoryId === "village-info") {
      villagePreviousScreen = "homeScreen";

      createVillageScreen();
      addVillageDetailStyles();

      showScreen("villageDetailsScreen");
      return;
    }

    if (typeof existingOpenCategory === "function") {
      return existingOpenCategory.apply(this, arguments);
    }
  };

  /* =====================================================
     7. INITIALIZE
  ===================================================== */

  function initializeVillageDetails() {
    createVillageScreen();
    addVillageDetailStyles();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeVillageDetails,
      { once: true }
    );
  } else {
    initializeVillageDetails();
  }

})();

// my profile category

/* =====================================================
   APNA GAON — MY PROFILE
===================================================== */

(function () {
  "use strict";

  const profile = {
    name: "अमन कुमार",
    role: "Web Developer & Digital Creator",
    image: "me.png",
    village: "भमौरी खुर्द, अलीगढ़, उत्तर प्रदेश",

    message:
      "यह एक छोटा सा प्रयास है, अपने गाँव और अपनी पहचान को डिजिटल रूप में आप सभी तक पहुँचाने का।",

    portfolio:
      "https://student-amankumar.github.io/aman-digital-space/",

    linkedin:
      "https://www.linkedin.com/in/aman-kumar-462a21316/",

      github:
      "#"
  };

  function createProfileScreen() {

    if (document.getElementById("myProfileScreen")) return;

    const screen = document.createElement("section");
    screen.className = "app-screen";
    screen.id = "myProfileScreen";

    screen.innerHTML = `

      <div class="aman-mini-profile">

        <!-- HEADER -->

        <header class="aman-mini-header">

          <button type="button" id="myProfileBack">
            <i class="fa-solid fa-arrow-left"></i>
          </button>

          <h2>मेरी प्रोफाइल</h2>

          <i class="fa-solid fa-user"></i>

        </header>

        <!-- PROFILE -->

        <main class="aman-mini-content">

          <div class="aman-mini-photo">

            <img
              src="${profile.image}"
              alt="${profile.name}"
              onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">

            <div class="aman-mini-fallback">
              <i class="fa-solid fa-user"></i>
            </div>

          </div>

          <span class="aman-mini-label">
            A LITTLE INTRODUCTION
          </span>

          <h1>${profile.name}</h1>

          <h3>${profile.role}</h3>

          <p class="aman-mini-location">
            <i class="fa-solid fa-location-dot"></i>
            ${profile.village}
          </p>

          <div class="aman-mini-divider"></div>

          <p class="aman-mini-message">
            ${profile.message}
          </p>

          <!-- LINKS -->

          <div class="aman-mini-links">

            <a href="${profile.portfolio}"
               target="_blank"
               rel="noopener noreferrer">

              <i class="fa-solid fa-globe"></i>
              <span>My Portfolio</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>

            </a>

            <a href="${profile.linkedin}"
               target="_blank"
               rel="noopener noreferrer">

              <i class="fa-brands fa-linkedin-in"></i>
              <span>LinkedIn</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>

            </a>

             <a href="${profile.github}"
               target="_blank"
               rel="noopener noreferrer">

              <i class="fa-brands fa-github"></i>
              <span>Github</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>

            </a>

          </div>

          <div class="aman-mini-footer">
            <span>APNA GAON</span>
            <p>एक छोटा प्रयास • एक अपनी पहचान</p>
          </div>

        </main>

      </div>
    `;

    document.body.appendChild(screen);

    document.getElementById("myProfileBack")
      .addEventListener("click", goBack);
  }

  /* PROFILE CSS */

  function addProfileCSS() {

    if (document.getElementById("myProfileMiniCSS")) return;

    const style = document.createElement("style");
    style.id = "myProfileMiniCSS";

    style.textContent = `

      #myProfileScreen {
        background: #f8f1e7;
        color: #244d3a;
        overflow-x: hidden;
      }

      .aman-mini-profile {
        max-width: 650px;
        min-height: 100%;
        margin: auto;
      }

      .aman-mini-header {
        height: 62px;
        padding: 0 18px;
        display: flex;
        align-items: center;
        gap: 15px;
        border-bottom: 1px solid rgba(36,77,58,.12);
        position: sticky;
        top: 0;
        z-index: 10;
        background: #f8f1e7;
      }

      .aman-mini-header button {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid rgba(36,77,58,.2);
        background: transparent;
        color: #244d3a;
        cursor: pointer;
      }

      .aman-mini-header h2 {
        flex: 1;
        font-size: 17px;
        margin: 0;
        font-weight: 800;
      }

      .aman-mini-header > i {
        color: #b89456;
      }

      .aman-mini-content {
        padding: 45px 24px 30px;
        text-align: center;
      }

      .aman-mini-photo {
        width: 120px;
        height: 120px;
        margin: 0 auto 20px;
        padding: 4px;
        border: 1px solid #b89456;
        border-radius: 50%;
        position: relative;
      }

      .aman-mini-photo img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
        display: block;
      }

      .aman-mini-fallback {
        display: none;
        position: absolute;
        inset: 4px;
        border-radius: 50%;
        background: #244d3a;
        color: #f8f1e7;
        place-items: center;
        font-size: 35px;
      }

      .aman-mini-label {
        color: #b89456;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 3px;
      }

      .aman-mini-content h1 {
        font-family: Georgia, serif;
        font-size: 34px;
        margin: 10px 0 5px;
      }

      .aman-mini-content h3 {
        font-size: 13px;
        margin: 0;
        font-weight: 700;
      }

      .aman-mini-location {
        font-size: 11px;
        color: #96846a;
        margin-top: 12px;
      }

      .aman-mini-location i {
        color: #b89456;
        margin-right: 5px;
      }

      .aman-mini-divider {
        width: 45px;
        height: 1px;
        background: #b89456;
        margin: 25px auto;
      }

      .aman-mini-message {
        max-width: 390px;
        margin: 0 auto;
        color: #786f61;
        font-size: 13px;
        line-height: 1.9;
      }

      .aman-mini-links {
        max-width: 380px;
        margin: 27px auto 0;
        text-align: left;
      }

      .aman-mini-links a {
        display: flex;
        align-items: center;
        gap: 13px;
        padding: 15px 5px;
        text-decoration: none;
        color: #244d3a;
        border-bottom: 1px solid rgba(36,77,58,.13);
      }

      .aman-mini-links a > i:first-child {
        width: 35px;
        height: 35px;
        display: grid;
        place-items: center;
        background: rgba(184,148,86,.15);
        border-radius: 50%;
        color: #947746;
      }

      .aman-mini-links a span {
        flex: 1;
        font-size: 13px;
        font-weight: 800;
      }

      .aman-mini-links a > i:last-child {
        font-size: 11px;
        color: #b89456;
      }

      .aman-mini-footer {
        margin-top: 45px;
      }

      .aman-mini-footer span {
        font-size: 9px;
        letter-spacing: 3px;
        color: #b89456;
        font-weight: 800;
      }

      .aman-mini-footer p {
        font-size: 10px;
        color: #96846a;
        margin-top: 8px;
      }

      @media(max-width:480px) {
        .aman-mini-content {
          padding-top: 35px;
        }
      }

    `;

    document.head.appendChild(style);
  }

  /* CATEGORY CONNECTION */

  const previousOpenCategory = window.openCategory;

  window.openCategory = function (categoryId) {

    if (categoryId === "my-profile") {
      createProfileScreen();
      addProfileCSS();
      showScreen("myProfileScreen");
      return;
    }

    if (typeof previousOpenCategory === "function") {
      return previousOpenCategory.apply(this, arguments);
    }
  };

  addProfileCSS();

})();

// desktop me hide this project
document.addEventListener("DOMContentLoaded", function () {

  const shareBtn = document.getElementById("shareProjectBtn");

  if (!shareBtn) return;

  shareBtn.addEventListener("click", function () {

    const projectLink = window.location.href;

    const message = 
`🌿 *APNA GAON*

🏡 हमारे गाँव की अपनी डिजिटल दुनिया!

गाँव की सेवाएँ, सुविधाएँ और जरूरी जानकारी अब एक ही जगह पर।

✨ एक गाँव • एक पहचान • एक परिवार

🔗 *Explore :*
${projectLink}

💚 अपने गाँव के लोगों के साथ जरूर शेयर करें।`;

    const whatsappURL =
      "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

  });

});

// add new category weather

/* =====================================================
   APNA GAON — LIVE WEATHER
   BHAMORI KHURD, ALIGARH
===================================================== */

(function () {
  "use strict";

  const weatherLocation = {
    name: "भमौरी खुर्द",
    district: "अलीगढ़, उत्तर प्रदेश",
    latitude: 27.95,
    longitude: 78.08
  };

  let weatherClockTimer = null;
  let weatherRefreshTimer = null;

  /* WEATHER CONDITION */

  function getWeatherInfo(code) {

    if (code === 0) return ["fa-sun", "साफ आसमान"];
    if ([1, 2].includes(code)) return ["fa-cloud-sun", "हल्के बादल"];
    if (code === 3) return ["fa-cloud", "बादल छाए हुए"];
    if ([45, 48].includes(code)) return ["fa-smog", "कोहरा"];
    if ([51, 53, 55, 56, 57].includes(code)) return ["fa-cloud-rain", "बूंदाबांदी"];
    if ([61, 63, 65, 66, 67].includes(code)) return ["fa-cloud-showers-heavy", "बारिश"];
    if ([71, 73, 75, 77].includes(code)) return ["fa-snowflake", "बर्फबारी"];
    if ([80, 81, 82].includes(code)) return ["fa-cloud-showers-heavy", "तेज बारिश"];
    if ([95, 96, 99].includes(code)) return ["fa-cloud-bolt", "आंधी-तूफान"];

    return ["fa-cloud-sun", "मौसम की जानकारी"];
  }

  /* DATE AND TIME */

  function updateWeatherTime() {

    const now = new Date();

    const date = document.getElementById("agWeatherDate");
    const time = document.getElementById("agWeatherTime");

    if (date) {
      date.textContent = now.toLocaleDateString("hi-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }

    if (time) {
      time.textContent = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
    }
  }

  /* CREATE WEATHER SCREEN */

  function createWeatherScreen() {

    let screen = document.getElementById("weatherScreen");

    if (screen) {
      showScreen("weatherScreen");
      loadWeather();
      startWeatherClock();
      return;
    }

    screen = document.createElement("section");

    screen.id = "weatherScreen";
    screen.className = "app-screen";

    screen.innerHTML = `

      <div class="ag-weather">

        <!-- HEADER -->

        <header class="ag-weather-header">

          <button type="button" id="agWeatherBack">
            <i class="fa-solid fa-arrow-left"></i>
          </button>

          <div>
            <h2>मौसम</h2>
            <p>Live Weather Information</p>
          </div>

          <i class="fa-solid fa-cloud-sun header-weather-icon"></i>

        </header>


        <!-- LOCATION -->

        <div class="ag-weather-location">

          <div class="ag-location-icon">
            <i class="fa-solid fa-location-dot"></i>
          </div>

          <div>
            <strong>भमौरी खुर्द</strong>
            <span>अलीगढ़, उत्तर प्रदेश</span>
          </div>

          <span class="ag-live-badge">
            <span></span> LIVE
          </span>

        </div>


        <!-- DATE TIME -->

        <div class="ag-weather-datetime">

          <div>
            <i class="fa-regular fa-calendar"></i>
            <span id="agWeatherDate">लोड हो रहा है...</span>
          </div>

          <strong id="agWeatherTime">--:--:--</strong>

        </div>


        <!-- MAIN WEATHER -->

        <div class="ag-weather-hero">

          <div class="ag-weather-hero-top">

            <div>
              <span>आज का मौसम</span>
              <h3 id="agWeatherCondition">लोड हो रहा है...</h3>
            </div>

            <i id="agWeatherIcon" class="fa-solid fa-cloud-sun"></i>

          </div>

          <div class="ag-weather-temp">

            <strong id="agWeatherTemp">--°</strong>

            <div>
              <span>वर्तमान तापमान</span>
              <p>महसूस हो रहा है</p>
              <b id="agWeatherFeels">--°C</b>
            </div>

          </div>

          <div class="ag-weather-range">

            <span>
              <i class="fa-solid fa-arrow-up"></i>
              अधिकतम <b id="agWeatherMax">--°</b>
            </span>

            <span>
              <i class="fa-solid fa-arrow-down"></i>
              न्यूनतम <b id="agWeatherMin">--°</b>
            </span>

          </div>

        </div>


        <!-- DETAILS -->

        <div class="ag-weather-heading">
          <div>
            <h3>मौसम की जानकारी</h3>
            <p>आज के मौसम का पूरा विवरण</p>
          </div>
          <i class="fa-solid fa-chart-simple"></i>
        </div>


        <div class="ag-weather-details">

          <div class="ag-weather-detail">
            <i class="fa-solid fa-droplet"></i>
            <span>हवा में नमी</span>
            <strong id="agWeatherHumidity">--%</strong>
          </div>

          <div class="ag-weather-detail">
            <i class="fa-solid fa-wind"></i>
            <span>हवा की गति</span>
            <strong id="agWeatherWind">-- km/h</strong>
          </div>

          <div class="ag-weather-detail">
            <i class="fa-solid fa-cloud-rain"></i>
            <span>बारिश की संभावना</span>
            <strong id="agWeatherRain">--%</strong>
          </div>

          <div class="ag-weather-detail">
            <i class="fa-solid fa-compass"></i>
            <span>हवा की दिशा</span>
            <strong id="agWeatherDirection">--</strong>
          </div>

          <div class="ag-weather-detail">
            <i class="fa-solid fa-sun"></i>
            <span>सूर्योदय</span>
            <strong id="agWeatherSunrise">--:--</strong>
          </div>

          <div class="ag-weather-detail">
            <i class="fa-solid fa-moon"></i>
            <span>सूर्यास्त</span>
            <strong id="agWeatherSunset">--:--</strong>
          </div>

        </div>


        <!-- HOURLY -->

        <div class="ag-weather-heading">
          <div>
            <h3>घंटे के अनुसार मौसम</h3>
            <p>अगले 12 घंटों का पूर्वानुमान</p>
          </div>
          <i class="fa-regular fa-clock"></i>
        </div>

        <div class="ag-weather-hourly" id="agWeatherHourly">
          <p>मौसम लोड हो रहा है...</p>
        </div>


        <!-- WEEKLY -->

        <div class="ag-weather-heading">
          <div>
            <h3>7 दिनों का मौसम</h3>
            <p>आने वाले दिनों का पूर्वानुमान</p>
          </div>
          <i class="fa-solid fa-calendar-week"></i>
        </div>

        <div class="ag-weather-weekly" id="agWeatherWeekly">
          <p>मौसम लोड हो रहा है...</p>
        </div>


        <!-- REFRESH -->

        <button type="button" id="agWeatherRefresh">

          <i class="fa-solid fa-rotate"></i>
          मौसम अपडेट करें

        </button>

        <p class="ag-weather-updated" id="agWeatherUpdated">
          मौसम डेटा का इंतजार...
        </p>


        <!-- FOOTER -->

        <footer class="ag-weather-footer">

          <i class="fa-solid fa-cloud-sun"></i>

          <strong>APNA GAON</strong>

          <span>एक गाँव • एक पहचान • एक परिवार</span>

        </footer>

      </div>
    `;

    document.body.appendChild(screen);

    addWeatherCSS();

    document.getElementById("agWeatherBack")
      .addEventListener("click", function () {

        clearInterval(weatherClockTimer);
        weatherClockTimer = null;

        showScreen("homeScreen");

      });

    document.getElementById("agWeatherRefresh")
      .addEventListener("click", loadWeather);

    showScreen("weatherScreen");

    startWeatherClock();

    loadWeather();
  }


  /* CLOCK */

  function startWeatherClock() {

    clearInterval(weatherClockTimer);

    updateWeatherTime();

    weatherClockTimer = setInterval(updateWeatherTime, 1000);
  }


  /* LOAD LIVE WEATHER */

  async function loadWeather() {

    const updated = document.getElementById("agWeatherUpdated");

    if (updated) {
      updated.textContent = "मौसम अपडेट हो रहा है...";
    }

    try {

      const url =
        "https://api.open-meteo.com/v1/forecast?" +
        "latitude=" + weatherLocation.latitude +
        "&longitude=" + weatherLocation.longitude +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m" +
        "&hourly=temperature_2m,precipitation_probability,weather_code" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max" +
        "&timezone=Asia%2FKolkata&forecast_days=7";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather data unavailable");
      }

      const data = await response.json();

      displayWeather(data);

      if (updated) {
        updated.textContent =
          "आखिरी अपडेट: " +
          new Date().toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
          });
      }

    } catch (error) {

      console.error("Weather Error:", error);

      if (updated) {
        updated.textContent =
          "मौसम डेटा उपलब्ध नहीं है। इंटरनेट जाँचें और दोबारा प्रयास करें।";
      }

      const condition = document.getElementById("agWeatherCondition");

      if (condition) {
        condition.textContent = "डेटा लोड नहीं हुआ";
      }
    }
  }


  /* DISPLAY DATA */

  function displayWeather(data) {

    const current = data.current;
    const daily = data.daily;
    const hourly = data.hourly;

    const set = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    const info = getWeatherInfo(current.weather_code);

    set("agWeatherCondition", info[1]);
    set("agWeatherTemp", Math.round(current.temperature_2m) + "°");
    set("agWeatherFeels", Math.round(current.apparent_temperature) + "°C");

    set("agWeatherHumidity", current.relative_humidity_2m + "%");
    set("agWeatherWind", current.wind_speed_10m + " km/h");
    set("agWeatherDirection", current.wind_direction_10m + "°");

    set("agWeatherMax", Math.round(daily.temperature_2m_max[0]) + "°");
    set("agWeatherMin", Math.round(daily.temperature_2m_min[0]) + "°");

    set("agWeatherRain", (daily.precipitation_probability_max[0] ?? 0) + "%");

    set("agWeatherSunrise", formatWeatherTime(daily.sunrise[0]));
    set("agWeatherSunset", formatWeatherTime(daily.sunset[0]));

    const icon = document.getElementById("agWeatherIcon");

    if (icon) {
      icon.className = "fa-solid " + info[0];
    }

    renderHourly(hourly, current.time);
    renderWeekly(daily);
  }


  /* TIME FORMAT */

  function formatWeatherTime(value) {

    if (!value) return "--:--";

    return new Date(value).toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  }


  /* HOURLY FORECAST */

  function renderHourly(hourly, currentTime) {

    const container = document.getElementById("agWeatherHourly");

    if (!container) return;

    let start = hourly.time.findIndex(t => t >= currentTime);

    if (start < 0) start = 0;

    container.innerHTML = hourly.time.slice(start, start + 12)
      .map((time, index) => {

        const i = start + index;
        const info = getWeatherInfo(hourly.weather_code[i]);

        return `

          <div class="ag-hour-item">

            <span>${index === 0 ? "अभी" : formatWeatherTime(time)}</span>

            <i class="fa-solid ${info[0]}"></i>

            <strong>${Math.round(hourly.temperature_2m[i])}°</strong>

            <small>
              <i class="fa-solid fa-droplet"></i>
              ${hourly.precipitation_probability[i] ?? 0}%
            </small>

          </div>

        `;

      }).join("");
  }


  /* WEEKLY FORECAST */

  function renderWeekly(daily) {

    const container = document.getElementById("agWeatherWeekly");

    if (!container) return;

    container.innerHTML = daily.time.map((date, i) => {

      const info = getWeatherInfo(daily.weather_code[i]);

      const day = new Date(date + "T12:00:00")
        .toLocaleDateString("hi-IN", {
          weekday: "long",
          timeZone: "Asia/Kolkata"
        });

      return `

        <div class="ag-week-item">

          <strong>${i === 0 ? "आज" : day}</strong>

          <div class="ag-week-condition">

            <i class="fa-solid ${info[0]}"></i>

            <span>${info[1]}</span>

          </div>

          <div class="ag-week-temp">

            <b>${Math.round(daily.temperature_2m_max[i])}°</b>

            <span>${Math.round(daily.temperature_2m_min[i])}°</span>

          </div>

        </div>

      `;

    }).join("");
  }


  /* =====================================================
     WEATHER CSS
  ===================================================== */

  function addWeatherCSS() {

    if (document.getElementById("agWeatherCSS")) return;

    const style = document.createElement("style");

    style.id = "agWeatherCSS";

    style.textContent = `

      #weatherScreen {
        display: none;
        width: 100%;
        min-height: 100vh;
        background: #f8f1e7;
        color: #244d3a;
        overflow-x: hidden;
      }

      #weatherScreen.active {
        display: block !important;
      }

      .ag-weather {
        width: 100%;
        max-width: 650px;
        margin: auto;
        padding: 18px 16px 35px;
      }

      .ag-weather-header {
        display: flex;
        align-items: center;
        gap: 13px;
        margin-bottom: 23px;
      }

      .ag-weather-header button {
        width: 40px;
        height: 40px;
        border: 1px solid rgba(36,77,58,.2);
        border-radius: 50%;
        background: transparent;
        color: #244d3a;
        font-size: 15px;
      }

      .ag-weather-header h2 {
        font-size: 20px;
        margin: 0;
        font-weight: 800;
      }

      .ag-weather-header p {
        margin: 3px 0 0;
        color: #97856d;
        font-size: 11px;
      }

      .header-weather-icon {
        margin-left: auto;
        color: #b89456;
        font-size: 29px;
      }

      .ag-weather-location {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 15px;
        background: #244d3a;
        color: white;
        border-radius: 14px;
      }

      .ag-location-icon {
        font-size: 21px;
        color: #e2c17b;
      }

      .ag-weather-location > div:nth-child(2) {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .ag-weather-location strong {
        font-size: 14px;
      }

      .ag-weather-location span {
        font-size: 10px;
        color: #d6e2d5;
      }

      .ag-live-badge {
        margin-left: auto;
        font-size: 10px !important;
        color: #a8efbd !important;
        font-weight: 800;
      }

      .ag-live-badge span {
        display: inline-block;
        width: 7px;
        height: 7px;
        background: #72e69a;
        border-radius: 50%;
        margin-right: 4px;
      }

      .ag-weather-datetime {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 18px 2px;
      }

      .ag-weather-datetime div {
        display: flex;
        gap: 7px;
        align-items: center;
        font-size: 11px;
        color: #897a63;
      }

      .ag-weather-datetime strong {
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }

      .ag-weather-hero {
        padding: 22px;
        background: linear-gradient(135deg,#244d3a,#3c7050);
        color: white;
        border-radius: 19px;
        box-shadow: 0 10px 25px rgba(36,77,58,.15);
      }

      .ag-weather-hero-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .ag-weather-hero-top span {
        font-size: 11px;
        color: #d7e5d8;
      }

      .ag-weather-hero-top h3 {
        font-size: 17px;
        margin: 7px 0 0;
      }

      .ag-weather-hero-top > i {
        font-size: 43px;
        color: #f1d18b;
      }

      .ag-weather-temp {
        display: flex;
        align-items: center;
        gap: 17px;
        margin: 20px 0;
      }

      .ag-weather-temp > strong {
        font-size: 65px;
        font-weight: 500;
        line-height: 1;
      }

      .ag-weather-temp div span,
      .ag-weather-temp div p {
        font-size: 10px;
        color: #dce8dc;
      }

      .ag-weather-temp div p {
        margin: 6px 0;
      }

      .ag-weather-temp div b {
        font-size: 13px;
      }

      .ag-weather-range {
        display: flex;
        gap: 22px;
        border-top: 1px solid rgba(255,255,255,.2);
        padding-top: 14px;
        font-size: 11px;
        color: #e1e9df;
      }

      .ag-weather-range i {
        color: #e9ca83;
        margin-right: 4px;
      }

      .ag-weather-heading {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 27px 2px 14px;
      }

      .ag-weather-heading h3 {
        font-size: 15px;
        margin: 0;
      }

      .ag-weather-heading p {
        font-size: 10px;
        color: #97856d;
        margin: 5px 0 0;
      }

      .ag-weather-heading > i {
        color: #b89456;
        font-size: 20px;
      }

      .ag-weather-details {
        display: grid;
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 11px;
      }

      .ag-weather-detail {
        padding: 15px;
        min-height: 95px;
        display: flex;
        flex-direction: column;
        gap: 7px;
        background: #fffdf8;
        border: 1px solid rgba(184,148,86,.17);
        border-radius: 13px;
      }

      .ag-weather-detail i {
        color: #b89456;
        font-size: 18px;
      }

      .ag-weather-detail span {
        color: #97856d;
        font-size: 10px;
      }

      .ag-weather-detail strong {
        font-size: 15px;
      }

      .ag-weather-hourly {
        display: flex;
        gap: 9px;
        overflow-x: auto;
        padding-bottom: 9px;
        scrollbar-width: thin;
      }

      .ag-hour-item {
        min-width: 76px;
        padding: 13px 7px;
        border-radius: 12px;
        background: #fffdf8;
        border: 1px solid rgba(184,148,86,.15);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }

      .ag-hour-item span {
        font-size: 10px;
        color: #97856d;
      }

      .ag-hour-item > i {
        font-size: 21px;
        color: #b89456;
      }

      .ag-hour-item strong {
        font-size: 16px;
      }

      .ag-hour-item small {
        font-size: 10px;
        color: #62889b;
      }

      .ag-weather-weekly {
        background: #fffdf8;
        border-radius: 14px;
        padding: 3px 14px;
        border: 1px solid rgba(184,148,86,.15);
      }

      .ag-week-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 7px;
        padding: 15px 0;
        border-bottom: 1px solid #eee8dc;
      }

      .ag-week-item:last-child {
        border-bottom: 0;
      }

      .ag-week-item > strong {
        min-width: 55px;
        font-size: 11px;
      }

      .ag-week-condition {
        display: flex;
        align-items: center;
        gap: 7px;
        flex: 1;
        color: #897a63;
        font-size: 10px;
      }

      .ag-week-condition i {
        color: #b89456;
        font-size: 17px;
      }

      .ag-week-temp {
        display: flex;
        gap: 10px;
        font-size: 12px;
      }

      .ag-week-temp span {
        color: #a3917c;
      }

      #agWeatherRefresh {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 9px;
        width: 100%;
        padding: 13px;
        margin-top: 24px;
        border: 1px solid #244d3a;
        border-radius: 30px;
        background: transparent;
        color: #244d3a;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }

      .ag-weather-updated {
        text-align: center;
        font-size: 10px;
        color: #97856d;
        margin-top: 12px;
      }

      .ag-weather-footer {
        text-align: center;
        border-top: 1px solid rgba(184,148,86,.2);
        margin-top: 30px;
        padding-top: 22px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .ag-weather-footer i {
        color: #b89456;
        font-size: 25px;
      }

      .ag-weather-footer strong {
        font-size: 12px;
        letter-spacing: 2px;
      }

      .ag-weather-footer span {
        font-size: 10px;
        color: #97856d;
      }

      @media(max-width:380px) {

        .ag-weather {
          padding-left: 12px;
          padding-right: 12px;
        }

        .ag-weather-temp > strong {
          font-size: 55px;
        }

        .ag-week-condition span {
          max-width: 65px;
        }

      }

    `;

    document.head.appendChild(style);
  }


  /* =====================================================
     CATEGORY CONNECTION — SAME AS MY PROFILE
  ===================================================== */

  const previousOpenCategory = window.openCategory;

  window.openCategory = function (categoryId) {

    if (categoryId === "weather") {

      createWeatherScreen();

      return;
    }

    if (typeof previousOpenCategory === "function") {

      return previousOpenCategory.apply(this, arguments);

    }
  };

  addWeatherCSS();

})();

// share btn in provider
window.shareProvider = function (providerId) {

  const provider = villageData.categories
    .flatMap(category => category.subcategories || [])
    .flatMap(sub => sub.providers || [])
    .find(p => p.id === providerId);

  if (!provider || !isValidPhone(provider.phone)) return;

const message = [
  "*" + provider.name + "*",
"─".repeat(provider.name.length),

  "📍 स्थान: " + provider.address,
  "📞 संपर्क: " + provider.phone,
  "🌸" + provider.description,

  "",
  "🏡 अपने गाँव की ऐसी ही सभी स्थानीय सेवाएँ देखने के लिए Apna Gaon App डाउनलोड करें।",
  "",

  "📲 https://bhola-creator-portfolio.netlify.app/",

].join("\n");

window.open(
  "https://api.whatsapp.com/send?text=" + encodeURIComponent(message),
  "_blank"
);
};