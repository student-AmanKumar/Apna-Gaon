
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
    {
      id: "Construction मकान निर्माण",
      // name: "खेती-बाड़ी",
      icon: "fa-seedling",
      description: "खेती और कृषि से जुड़ी सेवाएँ",
      image:"Categories/Construction.jpeg",
      subcategories: [
        {
          id: "seeds",
          name: "Engineer \u00A0 नक्शा ",
          
          image: "Construction/1.jpeg",
          providers: [
            {
              id: "p101",
              name: "डेमो सेवा प्रदाता 01",
              image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
              address: "डेमो पता, भमौरी खुर्द",
              phone: "7247835971",
              description: "यह खेती-बाड़ी से संबंधित एक डेमो प्रोफाइल है। यहाँ बीज और खाद से जुड़ी जानकारी जोड़ी जा सकती है।",
              availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।"
            },
            {
              id: "p102",
              name: "डेमो सेवा प्रदाता 02",
              image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
              address: "डेमो पता, भमौरी खुर्द",
              phone: "7247835971",
              description: "यह एक अस्थायी डेमो प्रोफाइल है। इसमें वास्तविक सेवा और संपर्क की जानकारी बाद में जोड़ें।",
              availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।"
            }
          ]
        },
        {
          id: "farm-equipment",
          name: "Rajmistri \u00A0 राजमिस्त्री",
          image: "Construction/2.jpeg",
          providers: [
            {
              id: "p103",
              name: "डेमो उपकरण सेवा 01",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
              address: "डेमो पता, भमौरी खुर्द",
              phone: "7247835971",
              description: "कृषि उपकरणों से संबंधित डेमो जानकारी। वास्तविक उपकरणों और सेवाओं का विवरण यहाँ अपडेट करें।",
              availability: "डेमो जानकारी — पुष्टि आवश्यक।"
            }
          ]
        },


        {
          id: "tractor",
          name: "Bricks \u00A0 ईंट-ब्लॉक",
          image: "Construction/3.jpeg",
          providers: []
        },
        // add more subcategories as needed
        {
  id: "cement",
  name: "Cement \u00A0 बालू-सरिया",
  image: "Construction/4.jpeg",
  providers: [
    { id: "cem01", name: "सीमेंट विक्रेता 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "सीमेंट की बिक्री एवं निर्माण कार्य के लिए सीमेंट उपलब्ध कराने की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "cem02", name: "सीमेंट विक्रेता 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "विभिन्न निर्माण कार्यों के लिए सीमेंट संबंधी सेवाओं की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "cem03", name: "सीमेंट विक्रेता 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "सीमेंट एवं निर्माण सामग्री उपलब्ध कराने की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "cem04", name: "सीमेंट विक्रेता 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "स्थानीय निर्माण कार्यों के लिए सीमेंट की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "cem05", name: "सीमेंट विक्रेता 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "सीमेंट बिक्री से संबंधित डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "hardware",
  name: "Hardware \u00A0 हार्डवेयर-पेंट",
  image: "Construction/5.jpeg",
  providers: [
    { id: "har01", name: "हार्डवेयर विक्रेता 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "निर्माण एवं मरम्मत के लिए हार्डवेयर सामग्री की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "har02", name: "हार्डवेयर विक्रेता 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "कील, औजार एवं अन्य हार्डवेयर सामग्री की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "har03", name: "हार्डवेयर विक्रेता 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "घरेलू एवं निर्माण कार्यों के हार्डवेयर सामान की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "har04", name: "हार्डवेयर विक्रेता 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "हार्डवेयर और मरम्मत सामग्री उपलब्ध कराने की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "har05", name: "हार्डवेयर विक्रेता 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "स्थानीय हार्डवेयर सामग्री की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "tiles",
  name: "Tiles \u00A0 मिस्त्री",
  image: "Construction/6.jpeg",
  providers: [
    { id: "til01", name: "टाइल्स विक्रेता 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "फर्श एवं दीवारों के लिए टाइल्स की डेमो बिक्री सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "til02", name: "टाइल्स विक्रेता 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "घर एवं भवन निर्माण के लिए टाइल्स संबंधी डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "til03", name: "टाइल्स विक्रेता 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "विभिन्न प्रकार की टाइल्स उपलब्ध कराने की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "til04", name: "टाइल्स विक्रेता 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "टाइल्स बिक्री एवं चयन से संबंधित डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "til05", name: "टाइल्स विक्रेता 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "स्थानीय टाइल्स विक्रेता की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "water-tanker",
  name: "Water Tanker \u00A0 टैंकर",
  image: "Construction/7.jpeg",
  providers: [
    { id: "wat01", name: "पानी टैंकर सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "निर्माण एवं अन्य जरूरतों के लिए पानी के टैंकर की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wat02", name: "पानी टैंकर सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "पानी की आपूर्ति के लिए टैंकर सेवा की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wat03", name: "पानी टैंकर सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "स्थानीय क्षेत्र में पानी टैंकर उपलब्ध कराने की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wat04", name: "पानी टैंकर सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "7247835971", description: "निर्माण कार्यों के लिए पानी की डेमो आपूर्ति सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wat05", name: "पानी टैंकर सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "पानी टैंकर सेवा से संबंधित डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "linter",
  name: "Linter \u00A0 लिंटर मशीन",
  image: "Construction/8.jpeg",
  providers: [
    { id: "lin01", name: "लिंटर ठेकेदार 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "मकान एवं भवन के लिंटर कार्य से संबंधित डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lin02", name: "लिंटर ठेकेदार 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "छत निर्माण एवं लिंटर कार्य की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lin03", name: "लिंटर ठेकेदार 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "भवन निर्माण के लिंटर कार्य की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lin04", name: "लिंटर ठेकेदार 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "छत डालने एवं निर्माण कार्य की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lin05", name: "लिंटर ठेकेदार 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "लिंटर निर्माण से संबंधित डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "shuttering",
  name: "Shuttering \u00A0 शटरिंग",
  image: "Construction/9.jpeg",
  providers: [
    { id: "shu01", name: "शटरिंग सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "छत एवं कॉलम निर्माण के लिए शटरिंग की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "shu02", name: "शटरिंग सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "निर्माण कार्यों के लिए शटरिंग सामग्री की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "shu03", name: "शटरिंग सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्लैब एवं कॉलम शटरिंग की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "shu04", name: "शटरिंग सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "शटरिंग लगाने एवं हटाने की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "shu05", name: "शटरिंग सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय शटरिंग सेवा की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "electrician",
  name: "Electrician बिजली",
  image: "Construction/10.jpeg",
  providers: [
    { id: "ele01", name: "इलेक्ट्रीशियन सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "घर एवं दुकानों की बिजली वायरिंग और फिटिंग की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "ele02", name: "इलेक्ट्रीशियन सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "पंखे, लाइट, स्विच एवं बोर्ड की मरम्मत की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "ele03", name: "इलेक्ट्रीशियन सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "नई बिजली लाइन एवं घरेलू वायरिंग से संबंधित डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "ele04", name: "इलेक्ट्रीशियन सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "इन्वर्टर, मोटर एवं बिजली उपकरणों की मरम्मत की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "ele05", name: "इलेक्ट्रीशियन सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "घरेलू एवं व्यावसायिक बिजली संबंधी कार्यों की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},

{
  id: "plumber",
  name: "Plumber\u00A0  नल मिस्त्री",
  image: "Construction/11.jpeg",
  providers: [
    { id: "plu01", name: "प्लंबर 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "पानी की पाइपलाइन एवं नल की मरम्मत की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "plu02", name: "प्लंबर 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "बाथरूम एवं रसोई की पाइपलाइन से संबंधित डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "plu03", name: "प्लंबर 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "पाइप फिटिंग एवं पानी की लीकेज ठीक करने की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "plu04", name: "प्लंबर 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "नल, टंकी एवं पाइपलाइन की मरम्मत की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "plu05", name: "प्लंबर 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "घरेलू प्लंबिंग कार्यों की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "painter",
  name: "Painter \u00A0 पेंटर",
  image: "Construction/12.jpeg",
  providers: [
    { id: "pai01", name: "पेंटर 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "मकान की आंतरिक एवं बाहरी पेंटिंग की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pai02", name: "पेंटर 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "दीवारों पर रंगाई एवं पुताई से संबंधित डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pai03", name: "पेंटर 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "घर एवं दुकानों की पेंटिंग की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pai04", name: "पेंटर 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "पेंटिंग एवं रंगाई के कार्य की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pai05", name: "पेंटर 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय पेंटर की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "carpenter",
  name: "Carpenter \u00A0  बढ़ई",
  image: "Construction/13.jpeg",
  providers: [
    { id: "car01", name: "बढ़ई 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "दरवाजे, खिड़की एवं फर्नीचर बनाने की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "car02", name: "बढ़ई 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "लकड़ी के फर्नीचर की मरम्मत एवं निर्माण की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "car03", name: "बढ़ई 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "अलमारी एवं लकड़ी के अन्य सामान की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "car04", name: "बढ़ई 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "लकड़ी के दरवाजे एवं खिड़कियों का काम करने की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "car05", name: "बढ़ई 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय बढ़ई की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "labour",
  name: "Labour \u00A0 मजदूर",
  image: "Construction/14.jpeg",
  providers: [
    { id: "lab01", name: "मजदूर समूह 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "निर्माण एवं अन्य दैनिक कार्यों के लिए मजदूरों की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lab02", name: "मजदूर समूह 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "मकान निर्माण एवं श्रम कार्यों की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lab03", name: "मजदूर समूह 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "निर्माण स्थल पर श्रमिक उपलब्ध कराने की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lab04", name: "मजदूर समूह 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय मजदूरी एवं श्रम कार्य की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "lab05", name: "मजदूर समूह 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "दैनिक निर्माण कार्यों के लिए मजदूरों की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "glass-aluminium",
  name: "Glass & Aluminium",
  image: "Construction/15.jpeg",
  providers: [
    { id: "gla01", name: "ग्लास एवं एल्युमिनियम सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "दरवाजे, खिड़की एवं शीशे के काम की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "gla02", name: "ग्लास एवं एल्युमिनियम सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "एल्युमिनियम फ्रेम एवं ग्लास फिटिंग की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "gla03", name: "ग्लास एवं एल्युमिनियम सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "कांच एवं एल्युमिनियम से संबंधित निर्माण कार्य की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "gla04", name: "ग्लास एवं एल्युमिनियम सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "ग्लास एवं एल्युमिनियम की मरम्मत और फिटिंग की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "gla05", name: "ग्लास एवं एल्युमिनियम सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय ग्लास एवं एल्युमिनियम सेवा की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "pop-pvc",
  name: "POP & PVC \u00A0  सीलिंग",
  image: "Construction/16.jpeg",
  providers: [
    { id: "pop01", name: "पीओपी एवं पीवीसी सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "छत एवं दीवारों की पीओपी सजावट की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pop02", name: "पीओपी एवं पीवीसी सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "पीवीसी पैनल एवं सीलिंग लगाने की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pop03", name: "पीओपी एवं पीवीसी सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "घर की सजावट एवं सीलिंग डिजाइन की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pop04", name: "पीओपी एवं पीवीसी सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "पीओपी एवं पीवीसी फिटिंग से संबंधित डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "pop05", name: "पीओपी एवं पीवीसी सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय पीओपी एवं पीवीसी सेवा की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "welding",
  name: "Welding \u00A0  वेल्डिंग",
  image: "Construction/17.jpeg",
  providers: [
    { id: "wel01", name: "वेल्डिंग कारीगर 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "लोहे के गेट, ग्रिल एवं अन्य सामान की वेल्डिंग की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wel02", name: "वेल्डिंग कारीगर 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "लोहे के दरवाजे एवं रेलिंग बनाने की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wel03", name: "वेल्डिंग कारीगर 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "लोहे की मरम्मत एवं वेल्डिंग कार्य की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wel04", name: "वेल्डिंग कारीगर 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "गेट, ग्रिल एवं शेड निर्माण की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "wel05", name: "वेल्डिंग कारीगर 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय वेल्डिंग कारीगर की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "rcc-tank",
  name: "RCC Tank \u00A0 पानी टंकी",
  image: "Construction/18.jpeg",
  providers: [
    { id: "rcc01", name: "आरसीसी टैंक सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "पानी की टंकी के निर्माण से संबंधित डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "rcc02", name: "आरसीसी टैंक सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "आरसीसी टैंक निर्माण एवं मरम्मत की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "rcc03", name: "आरसीसी टैंक सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "छत एवं जमीन पर पानी की टंकी बनाने की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "rcc04", name: "आरसीसी टैंक सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "आरसीसी टैंक की ढलाई एवं निर्माण कार्य की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "rcc05", name: "आरसीसी टैंक सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय आरसीसी टैंक सेवा की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
},
{
  id: "tin-shed",
  name: "Tin Shed \u00A0 टीन शेड",
  image: "Construction/19.jpeg",
  providers: [
    { id: "tin01", name: "टीन शेड सेवा 01", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "घर एवं दुकानों के लिए टीन शेड लगाने की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "tin02", name: "टीन शेड सेवा 02", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "लोहे के फ्रेम एवं टीन शेड निर्माण की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "tin03", name: "टीन शेड सेवा 03", image: "imgs/3.jpeg", address: "भमौरी खुर्द", phone: "", description: "पशुशाला एवं अन्य स्थानों पर टीन शेड लगाने की डेमो जानकारी।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "tin04", name: "टीन शेड सेवा 04", image: "imgs/1.jpeg", address: "भमौरी खुर्द", phone: "", description: "टीन शेड की मरम्मत एवं निर्माण की डेमो सेवा।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" },
    { id: "tin05", name: "टीन शेड सेवा 05", image: "imgs/2.jpeg", address: "भमौरी खुर्द", phone: "", description: "स्थानीय टीन शेड सेवा की डेमो प्रोफाइल।", availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।" }
  ]
}
      ]
    },


    
    // 2nd Category: Education
    
    

  
{
  id: "Education शिक्षा",
  name: "",
  icon: "fa-graduation-cap",
  description: "शिक्षा और पढ़ाई से जुड़ी जानकारी",
  image: "Categories/education.png",

  subcategories: [

    {
      id: "Coaching ",
      name: "Coaching कोचिंग",
      image: "education/1.jpeg",
      providers: [
        {
          id: "p201",
          name: "Aman Yadav",
          image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
          address: "डेमो पता, भमौरी खुर्द",
          phone: "",
          description: "यह शिक्षा श्रेणी की डेमो प्रोफाइल है। विषय, कक्षा और पढ़ाने के अनुभव की जानकारी यहाँ जोड़ें।",
          availability: "डेमो जानकारी — पुष्टि आवश्यक।"
        },
        {
          id: "p202",
          name: "Ram",
          image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
          address: "डेमो पता, भमौरी खुर्द",
          phone: "",
          description: "यह अस्थायी शिक्षक प्रोफाइल है। वास्तविक नाम, विषय और संपर्क विवरण बाद में बदलें।",
          availability: "डेमो जानकारी — पुष्टि आवश्यक।"
        }
      ]
    },

    {
      id: "College",
      name: "College कॉलेज",
      image: "education/2.jpeg",
      providers: [
        {
          id: "p203",
          name: "डेमो कंप्यूटर प्रशिक्षक",
          image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=600&q=80",
          address: "डेमो पता, भमौरी खुर्द",
          phone: "",
          description: "कंप्यूटर शिक्षा से जुड़ी डेमो जानकारी। कोर्स और प्रशिक्षण का विवरण बाद में जोड़ें।",
          availability: "डेमो जानकारी — पुष्टि आवश्यक।"
        }
      ]
    },

    {
      id: "School",
      name: "School स्कूल",
      image: "education/3.jpeg",
      providers: []
    },

    {
      id: "Home Tutor",
      name: "Home Tutor शिक्षक",
      image: "education/4.jpeg",
      providers: []
    },

    {
      id: "Computer",
      name: "Computer कंप्यूटर",
      image: "education/5.jpeg",
      providers: []
    },

    {
      id: "Parlour",
      name: "Parlour पार्लर क्लास",
      image: "education/6.jpeg",
      providers: []
    },

    {
      id: "Dance & Music",
      name: "Dance & Music",
      image: "education/7.jpeg",
      providers: []
    },

    {
      id: "Drawing",
      name: "Drawing चित्रकला",
      image: "education/8.jpeg",
      providers: []
    },

    {
      id: "Hostel",
      name: "Hostel हॉस्टल",
      image: "education/9.jpeg",
      providers: []
    },

    {
      id: "Yoga & Gym",
      name: "Yoga & Gym जिम",
      image:"education/10.jpeg",
      providers: []
    },

    {
      id: "Sports",
      name: "Sports खेलकूद",
      image: "education/11.jpeg",
      providers: []
    },

    {
      id: "Driving",
      name: "Driving गाड़ी सीखें",
      image: "education/12.jpeg",
      providers: []
    },

    {
      id: "Books",
      name: "Books किताब-कॉपी",
      image: "education/13.jpeg",
      providers: []
    },

    
    {
      id: "library",
      name: "Library लाइब्रेरी",
      image: "education/14.jpeg",
      providers: []
    }


  ]
},


    {
  id: "health",
  name: "स्वास्थ्य",
  icon: "fa-heart-pulse",
  description: "स्वास्थ्य और देखभाल से जुड़ी सेवाएँ",
  image: "Categories/Hospital.jpeg",

  subcategories: [

    {
      id: "Medical",
      name: " Medical दवाई दुकान",
      image: "Doctor/1.jpeg",
      providers: [
        ["p301", "डेमो चिकित्सक 01", "चिकित्सा परामर्श से जुड़ी जानकारी।"],
        ["p302", "डेमो चिकित्सक 02", "सामान्य स्वास्थ्य परामर्श।"]
      ]
    },

    {
      id: "Genera",
      name: "सामान्य डॉक्टर General",
      image: "Doctor/2.jpeg",
      providers: [
        ["p303", "डेमो मेडिकल स्टोर 01", "दवाइयों और स्वास्थ्य उत्पादों की जानकारी।"],
        ["p304", "डेमो मेडिकल स्टोर 02", "मेडिकल सामग्री की उपलब्धता।"]
      ]
    },

    {
      id: "Eye",
      name: "आँख डॉक्टर Eye",
      image: "Doctor/3.jpeg",
      providers: [
        ["p305", "डेमो स्वास्थ्य सेवा 01", "सामान्य स्वास्थ्य देखभाल।"],
        ["p306", "डेमो स्वास्थ्य सेवा 02", "घरेलू स्वास्थ्य सहायता।"]
      ]
    },

    {
      id: "Dentis",
      name: "दाँत डॉक्टर Dentist",
      image: "Doctor/4.jpeg",
      providers: [
        ["p307", "डेमो नर्सिंग सेवा 01", "नर्सिंग और देखभाल संबंधी सेवाएँ।"],
        ["p308", "डेमो नर्सिंग सेवा 02", "मरीजों की देखभाल।"]
      ]
    },

    {
      id: "Lady",
      name: "महिला डॉक्टर Lady",
      image: "Doctor/5.jpeg",
      providers: [
        ["p309", "डेमो एम्बुलेंस सेवा 01", "आपातकालीन परिवहन की जानकारी।"],
        ["p310", "डेमो एम्बुलेंस सेवा 02", "मरीजों के परिवहन की सुविधा।"]
      ]
    },

    {
      id: "Child",
      name: "बच्चों के डॉक्टर Child",
      image: "Doctor/6.jpeg",
      providers: [
        ["p311", "डेमो पैथोलॉजी 01", "खून और अन्य जाँच की जानकारी।"],
        ["p312", "डेमो पैथोलॉजी 02", "लैब जाँच संबंधी सेवाएँ।"]
      ]
    },

    {
      id: "Vet",
      name: "पशु डॉक्टर Vet",
      image: "Doctor/7.jpeg",
      providers: [
        ["p313", "डेमो दंत चिकित्सक 01", "दाँतों की जाँच और देखभाल।"],
        ["p314", "डेमो दंत चिकित्सक 02", "दंत चिकित्सा संबंधी जानकारी।"]
      ]
    },

    {
      id: "Lab",
      name: "Lab खून जाँच",
      image: "Doctor/8.jpeg",
      providers: [
        ["p315", "डेमो नेत्र सेवा 01", "आँखों की जाँच संबंधी जानकारी।"],
        ["p316", "डेमो नेत्र सेवा 02", "नेत्र देखभाल सेवाएँ।"]
      ]
    },

    {
      id: "Desi",
      name: "देसी इलाज Desi",
      image: "Doctor/9.jpeg",
      providers: [
        ["p317", "डेमो फिजियोथेरेपी 01", "शारीरिक व्यायाम और पुनर्वास सेवाएँ।"],
        ["p318", "डेमो फिजियोथेरेपी 02", "शारीरिक गतिविधि और देखभाल।"]
      ]
    },

    {
      id: "Specialis",
      name: "Specialist डॉक्टर",
      image: "Doctor/10.jpeg",
      providers: [
        ["p319", "डेमो पशु चिकित्सक 01", "पशुओं के स्वास्थ्य और देखभाल की जानकारी।"],
        ["p320", "डेमो पशु चिकित्सक 02", "पशु चिकित्सा संबंधी सेवाएँ।"]
      ]
    },

    {
      id: "Hospital",
      name: "Hospital अस्पताल",
      image: "Doctor/11.jpeg",
      providers: [
        ["p321", "डेमो स्वास्थ्य कार्यकर्ता 01", "स्वास्थ्य जागरूकता और सहायता।"],
        ["p322", "डेमो स्वास्थ्य कार्यकर्ता 02", "सामुदायिक स्वास्थ्य संबंधी जानकारी।"]
      ]
    }

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।"
    }))
  }))
},

    
    // 6 Transport
    {
  id: "transport",
  name: "वाहन एवं परिवहन",
  icon: "fa-car",
  description: "आवागमन और वाहन सेवाएँ",
  image: "Categories/Transport.png",

  subcategories: [

    {
      id: "Bike",
      name: "Bike बाइक भाड़ा",
      image: "Transport/1.jpeg",
      providers: [
        ["p501", "डेमो ड्राइवर 01", "कार और अन्य वाहनों की ड्राइविंग सेवा।"],
        ["p502", "डेमो ड्राइवर 02", "निजी एवं पारिवारिक यात्रा के लिए ड्राइवर।"]
      ]
    },

    {
      id: "Auto",
      name: "Auto ई-रिक्शा",
      image: "Transport/2.jpeg",
      providers: [
        ["p503", "डेमो मैकेनिक 01", "वाहनों की मरम्मत और सर्विसिंग।"],
        ["p504", "डेमो मैकेनिक 02", "कार और बाइक रिपेयरिंग।"]
      ]
    },

    {
      id: "Car",
      name: "Car बोलेरो-कार",
      image: "Transport/3.jpeg",
      providers: [
        ["p505", "डेमो वाहन सेवा 01", "यात्रा के लिए वाहन किराये पर।"],
        ["p506", "डेमो वाहन सेवा 02", "स्थानीय और बाहरी यात्रा की सुविधा।"]
      ]
    },

    {
      id: "Picup",
      name: "Picup माल ढुलाई",
      image: "Transport/4.jpeg",
      providers: [
        ["p507", "डेमो कार सेवा 01", "कार बुकिंग और यात्रा सुविधा।"],
        ["p508", "डेमो कार सेवा 02", "स्थानीय एवं लंबी दूरी की यात्रा।"]
      ]
    },

    {
      id: "Tractor",
      name: "Tractor ट्रैक्टर",
      image: "Transport/5.jpeg",
      providers: [
        ["p509", "डेमो ट्रॉली सेवा 01", "मिट्टी, ईंट और निर्माण सामग्री ढुलाई।"],
        ["p510", "डेमो ट्रॉली सेवा 02", "कृषि एवं अन्य सामान की ढुलाई।"]
      ]
    },

    {
      id: "Daily",
      name: " सवारी गाड़ी Daily",
      image: "Transport/6.jpeg",
      providers: [
        ["p511", "डेमो ई-रिक्शा 01", "गाँव और आसपास आने-जाने की सुविधा।"],
        ["p512", "डेमो ई-रिक्शा 02", "स्थानीय सवारी सेवा।"]
      ]
    },

    {
      id: "JCB",
      name: "JCB जेसीबी",
      image: "Transport/7.jpeg",
      providers: [
        ["p513", "डेमो ऑटो सेवा 01", "स्थानीय आवागमन की सुविधा।"],
        ["p514", "डेमो ऑटो सेवा 02", "बाजार और आसपास की सवारी।"]
      ]
    },

    {
      id: "Dumper",
      name: "Dumper डंपर ट्रक",
      image: "Transport/8.jpeg",
      providers: [
        ["p515", "डेमो बाइक मैकेनिक 01", "मोटरसाइकिल की मरम्मत।"],
        ["p516", "डेमो बाइक मैकेनिक 02", "बाइक सर्विसिंग और रिपेयरिंग।"]
      ]
    },

    {
      id: "New Vehicle",
      name: "New Vehicle शोरूम",
      image: "Transport/9.jpeg",
      providers: [
        ["p517", "डेमो पंचर सेवा 01", "बाइक और कार के टायर की मरम्मत।"],
        ["p518", "डेमो पंचर सेवा 02", "टायर पंचर और हवा भरने की सुविधा।"]
      ]
    },

    {
      id: "Repair",
      name: "Repair रिपेयरिंग",
      image: "Transport/10.jpeg",
      providers: [
        ["p519", "डेमो लोडिंग सेवा 01", "सामान ढुलाई के लिए लोडिंग वाहन।"],
        ["p520", "डेमो लोडिंग सेवा 02", "घरेलू और व्यावसायिक सामान की ढुलाई।"]
      ]
    },

    {
      id: "bus-service",
      name: "Driver ड्राइवर",
      image: "Transport/11.jpeg",
      providers: [
        ["p521", "डेमो बस सेवा 01", "यात्रा और बस सुविधा की जानकारी।"],
        ["p522", "डेमो बस सेवा 02", "स्थानीय एवं बाहरी यात्रा।"]
      ]
    },

    

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
    }))
  }))
},

    // add more categories as needed

   /* =========================================================
   7. KISAN MANDI —  मंडी
========================================================= */

{
  id: "Kisan-mandi",
  name: "KIsan मंडी",
  icon: "fa-tractor",
  description: "किसानों और कृषि सेवाओं से जुड़ी जानकारी",
  image: "Categories/Kisan Mandi.png",

  subcategories: [

    {
      id: "Mand",
      name: "मंडी भाव Mandi",
      image: "Farmers/1.jpeg",
      providers: [
        ["p701", "डेमो ट्रैक्टर सेवा 01", "खेत की जुताई और कृषि कार्य।"],
        ["p702", "डेमो ट्रैक्टर सेवा 02", "ट्रैक्टर किराये पर उपलब्ध।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Nursery",
      name: "पौध नर्सरी Nursery",
      image: "Farmers/2.jpeg",
      providers: [
        ["p703", "डेमो हार्वेस्टर सेवा 01", "फसल कटाई की सुविधा।"],
        ["p704", "डेमो हार्वेस्टर सेवा 02", "गेहूँ और धान की कटाई।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Kisan",
      name: "खाद-बीज Kisaan",
      image: "Farmers/3.jpeg",
      providers: [
        ["p705", "डेमो कृषि उपकरण 01", "खेती के उपकरण और मशीनरी।"],
        ["p706", "डेमो कृषि उपकरण 02", "कृषि उपकरण किराये पर उपलब्ध।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Agri",
      name: "खेती मशीन Agri",
      image: "Farmers/4.jpeg",
      providers: [
        ["p707", "डेमो रोटावेटर सेवा 01", "खेत की मिट्टी तैयार करना।"],
        ["p708", "डेमो रोटावेटर सेवा 02", "रोटावेटर किराये पर उपलब्ध।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Buyer",
      name: "गल्ला व्यापारी Buyer",
      image: "Farmers/5.jpeg",
      providers: [
        ["p709", "डेमो बीज विक्रेता 01", "फसलों के बीज की जानकारी।"],
        ["p710", "डेमो बीज विक्रेता 02", "कृषि बीज उपलब्धता की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Advisor",
      name: "खेती सलाह Advisor",
      image: "Farmers/6.jpeg",
      providers: [
        ["p711", "डेमो खाद विक्रेता 01", "खाद और उर्वरक की जानकारी।"],
        ["p712", "डेमो खाद विक्रेता 02", "कृषि उर्वरक उपलब्धता।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Fruit",
      name: "फल-सब्ज़ी Fruit",
      image: "Farmers/7.jpeg",
      providers: [
        ["p713", "डेमो छिड़काव सेवा 01", "फसलों में दवा छिड़काव।"],
        ["p714", "डेमो छिड़काव सेवा 02", "स्प्रे मशीन से छिड़काव।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },

    {
      id: "Cold",
      name: "कोल्ड स्टोरेज Cold",
      image: "Farmers/8.jpeg",
      providers: [
        ["p715", "डेमो कृषि मजदूर 01", "खेतों में कृषि कार्य के लिए मजदूर।"],
        ["p716", "डेमो कृषि मजदूर 02", "बुवाई और कटाई में सहायता।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }

  ]
},

// new category 
/* =========================================================
   LEGAL — कानूनी सेवाएँ एवं वकील
========================================================= */

{
  id: "legal",
  name: "कानूनी सेवाएँ एवं वकील",
  icon: "fa-scale-balanced",
  description: "कानूनी सलाह और वकालत से जुड़ी सेवाएँ",
  image: "Categories/Property.png",

  subcategories: [

    {
      id: "Property",
      name: "Property प्रॉपर्टी डीलर",
      image: "Property/1.jpeg",
      providers: [
        ["p901", "डेमो अधिवक्ता 01", "सामान्य कानूनी परामर्श।"],
        ["p902", "डेमो अधिवक्ता 02", "कानूनी मामलों से जुड़ी जानकारी।"]
      ]
    },

    {
      id: "Leaders",
      name: "चुनाव व जनप्रतिनिधि Leaders",
      image: "Property/2.jpeg",
      providers: [
        ["p903", "डेमो सिविल वकील 01", "संपत्ति और नागरिक विवाद संबंधी मामले।"],
        ["p904", "डेमो सिविल वकील 02", "सिविल मामलों में कानूनी सहायता।"]
      ]
    },

    {
      id: "GST",
      name: "CA टैक्स-GST",
      image: "Property/3.jpeg",
      providers: [
        ["p905", "डेमो आपराधिक वकील 01", "आपराधिक मामलों से जुड़ी कानूनी सहायता।"],
        ["p906", "डेमो आपराधिक वकील 02", "आपराधिक कानून संबंधी परामर्श।"]
      ]
    },

    {
      id: "Insurance ",
      name: "Insurance बीमा",
      image: "Property/4.jpeg",
      providers: [
        ["p907", "डेमो भूमि वकील 01", "जमीन और संपत्ति विवाद संबंधी मामले।"],
        ["p908", "डेमो भूमि वकील 02", "संपत्ति से जुड़े कानूनी दस्तावेज।"]
      ]
    },

    {
      id: "Lawyer",
      name: "Lawyer वकील",
      image: "Property/5.jpeg",
      providers: [
        ["p909", "डेमो पारिवारिक वकील 01", "पारिवारिक विवाद संबंधी कानूनी सहायता।"],
        ["p910", "डेमो पारिवारिक वकील 02", "पारिवारिक कानून संबंधी परामर्श।"]
      ]
    },

    {
      id: "Loan",
      name: "Loan लोन (ऋण)",
      image: "Property/6.jpeg",
      providers: [
        ["p911", "डेमो दस्तावेज लेखक 01", "कानूनी दस्तावेज तैयार करने की जानकारी।"],
        ["p912", "डेमो दस्तावेज लेखक 02", "आवेदन और अनुबंध लेखन।"]
      ]
    },

    {
      id: "Patwari",
      name: "लेखपाल & Patwari",
      image: "Property/7.jpeg",
      providers: [
        ["p913", "डेमो नोटरी सेवा 01", "नोटरी और शपथ पत्र संबंधी जानकारी।"],
        ["p914", "डेमो नोटरी सेवा 02", "दस्तावेज सत्यापन संबंधी सेवाएँ।"]
      ]
    },

   

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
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

    {
      id: "Cake & Bakery",
      name: "Cake & Bakery",
      image: "Rasan Food/1.jpeg",
      providers: [
        ["p1001", "डेमो किराना स्टोर 01", "रोजमर्रा के घरेलू सामान और किराना।"],
        ["p1002", "डेमो किराना स्टोर 02", "घरेलू उपयोग की खाद्य सामग्री।"]
      ]
    },

    {
      id: "Hotel",
      name: "Hotel / ढाबा / टिफिन",
      image: "Rasan Food/2.jpeg",
      providers: [
        ["p1003", "डेमो राशन दुकान 01", "दाल, चावल, आटा और अन्य राशन।"],
        ["p1004", "डेमो राशन दुकान 02", "दैनिक उपयोग की राशन सामग्री।"]
      ]
    },

    {
      id: "Kirana",
      name: " Kirana किराना",
      image: "Rasan Food/3.jpeg",
      providers: [
        ["p1005", "डेमो आटा चक्की 01", "गेहूँ और अन्य अनाज की पिसाई।"],
        ["p1006", "डेमो आटा चक्की 02", "आटा पिसाई की सुविधा।"]
      ]
    },

    {
      id: "Milkman",
      name: "Milkman दूध",
      image: "Rasan Food/4.jpeg",
      providers: [
        ["p1007", "डेमो डेयरी 01", "दूध और दूध से बने उत्पाद।"],
        ["p1008", "डेमो डेयरी 02", "दही, घी और दूध की उपलब्धता।"]
      ]
    },

    {
      id: "Sweets",
      name: "मिठाई-समोसा Sweets",
      image: "Rasan Food/5.jpeg",
      providers: [
        ["p1009", "डेमो सब्जी विक्रेता 01", "ताजी सब्जियों की उपलब्धता।"],
        ["p1010", "डेमो फल विक्रेता 02", "मौसमी फल और सब्जियाँ।"]
      ]
    },

    {
      id: "Pani Puri",
      name: "चाट-टिक्की Pani Puri",
      image: "Rasan Food/6.jpeg",
      providers: [
        ["p1011", "डेमो मिठाई दुकान 01", "मिठाई और पारंपरिक पकवान।"],
        ["p1012", "डेमो मिठाई दुकान 02", "त्योहार और समारोह की मिठाइयाँ।"]
      ]
    },

    {
      id: "Juice",
      name: "Juice आइसक्रीम",
      image: "Rasan Food/7.jpeg",
      providers: [
        ["p1013", "डेमो बेकरी 01", "ब्रेड, बिस्कुट और बेकरी उत्पाद।"],
        ["p1014", "डेमो नमकीन दुकान 02", "नमकीन और नाश्ते की सामग्री।"]
      ]
    },

    {
      id: "Paan",
      name: "Paan पान की दुकान",
      image: "Rasan Food/8.jpeg",
      providers: [
        ["p1015", "डेमो खाद्य दुकान 01", "मांसाहारी खाद्य सामग्री की जानकारी।"],
        ["p1016", "डेमो खाद्य दुकान 02", "चिकन और अन्य खाद्य सामग्री।"]
      ]
    },

    

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
    }))
  }))
},
// new Electronics category
/* =========================================================
   ELECTRONICS — इलेक्ट्रॉनिक्स एवं इलेक्ट्रिकल सेवाएँ
========================================================= */

{
  id: "electronics",
  name: "Electronics",
  icon: "fa-plug",
  description: "इलेक्ट्रॉनिक सामान और मरम्मत से जुड़ी सेवाएँ",
  image: "Categories/Electronics.png",

  subcategories: [

    {
      id: "Mobile",
      name: "Mobile मोबाइल",
      image: "Electronics/1.jpeg",
      providers: [
        ["p1101", "डेमो इलेक्ट्रॉनिक्स दुकान 01", "इलेक्ट्रॉनिक सामान और घरेलू उपकरण।"],
        ["p1102", "डेमो इलेक्ट्रॉनिक्स दुकान 02", "टीवी, म्यूजिक सिस्टम और अन्य सामान।"]
      ]
    },

    {
      id: "TV-Fridge",
      name: "TV-Fridge दुकान",
      image: "Electronics/2.jpeg",
      providers: [
        ["p1103", "डेमो मोबाइल दुकान 01", "मोबाइल फोन और मोबाइल एक्सेसरीज़।"],
        ["p1104", "डेमो मोबाइल दुकान 02", "चार्जर, कवर और अन्य सामान।"]
      ]
    },

    {
      id: "AC-Fridge",
      name: "AC-Fridge रिपेयर",
      image: "Electronics/3.jpeg",
      providers: [
        ["p1105", "डेमो रिपेयर सेवा 01", "टीवी और इलेक्ट्रॉनिक उपकरणों की मरम्मत।"],
        ["p1106", "डेमो रिपेयर सेवा 02", "घरेलू इलेक्ट्रॉनिक सामान की मरम्मत।"]
      ]
    },

    {
      id: "electrical-shop",
      name: "इलेक्ट्रिकल दुकान",
      image: "Electronics/4.jpeg",
      providers: [
        ["p1107", "डेमो इलेक्ट्रिकल दुकान 01", "तार, स्विच और बिजली का सामान।"],
        ["p1108", "डेमो इलेक्ट्रिकल दुकान 02", "लाइट, पंखे और इलेक्ट्रिकल सामग्री।"]
      ]
    },

    {
      id: "appliance-repair",
      name: "घरेलू उपकरण मरम्मत",
      image: "Electronics/5.jpeg",
      providers: [
        ["p1109", "डेमो उपकरण मरम्मत 01", "कूलर, पंखे और वॉशिंग मशीन की मरम्मत।"],
        ["p1110", "डेमो उपकरण मरम्मत 02", "फ्रिज और अन्य घरेलू उपकरणों की मरम्मत।"]
      ]
    }

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
    }))
  }))
},

// new kpde jute fashion category
/* =========================================================
   FASHION — कपड़े, जूते एवं फैशन
========================================================= */

{
  id: "fashion",
  name: "कपड़े, जूते एवं फैशन",
  icon: "fa-shirt",
  description: "कपड़े, जूते और फैशन से जुड़ी दुकानें",
  image: "Categories/Fashion.png",

  subcategories: [

    {
      id: "Gents & Kids",
      name: "Gents & Kids कपड़े",
      image: "Clothes Fashion/1.jpeg",
      providers: [
        ["p1201", "डेमो कपड़ा दुकान 01", "पुरुषों, महिलाओं और बच्चों के कपड़े।"],
        ["p1202", "डेमो कपड़ा दुकान 02", "दैनिक उपयोग और फैशन के कपड़े।"]
      ]
    },

    {
      id: "Ladies",
      name: "Ladies साड़ी-सूट",
      image: "Clothes Fashion/2.jpeg",
      providers: [
        ["p1203", "डेमो मेंस वियर 01", "शर्ट, पैंट और अन्य परिधान।"],
        ["p1204", "डेमो मेंस वियर 02", "पुरुषों के फैशन कपड़े।"]
      ]
    },

    {
      id: "Footwear",
      name: "Footwear जूते-चप्पल",
      image: "Clothes Fashion/3.jpeg",
      providers: [
        ["p1205", "डेमो लेडीज वियर 01", "साड़ी, सूट और अन्य परिधान।"],
        ["p1206", "डेमो लेडीज वियर 02", "महिलाओं के फैशन कपड़े।"]
      ]
    },

    {
      id: "Cosmetic",
      name: "Cosmetic श्रृंगार",
      image: "Clothes Fashion/4.jpeg",
      providers: [
        ["p1207", "डेमो किड्स वियर 01", "बच्चों के कपड़े और ड्रेस।"],
        ["p1208", "डेमो किड्स वियर 02", "बच्चों के लिए रोजमर्रा के परिधान।"]
      ]
    },

    {
      id: "Iron",
      name: "Iron कपड़ा प्रेस",
      image: "Clothes Fashion/5.jpeg",
      providers: [
        ["p1209", "डेमो फुटवियर दुकान 01", "जूते, चप्पल और सैंडल।"],
        ["p1210", "डेमो फुटवियर दुकान 02", "पुरुषों और महिलाओं के फुटवियर।"]
      ]
    },

    {
      id: "Tailor",
      name: "Tailor दर्जी",
      image: "Clothes Fashion/6.jpeg",
      providers: [
        ["p1211", "डेमो दर्जी 01", "कपड़ों की सिलाई और फिटिंग।"],
        ["p1212", "डेमो दर्जी 02", "ब्लाउज, सूट और अन्य कपड़ों की सिलाई।"]
      ]
    },

    {
      id: "cosmetics",
      name: "कॉस्मेटिक्स एवं ब्यूटी",
      image: "Clothes Fashion/7.jpeg",
      providers: [
        ["p1213", "डेमो कॉस्मेटिक दुकान 01", "मेकअप और सौंदर्य उत्पाद।"],
        ["p1214", "डेमो कॉस्मेटिक दुकान 02", "ब्यूटी और पर्सनल केयर सामान।"]
      ]
    },

    {
      id: "fashion-accessories",
      name: "फैशन एवं एक्सेसरीज़",
      image: "Clothes Fashion/8.jpeg",
      providers: [
        ["p1215", "डेमो फैशन दुकान 01", "बैग, बेल्ट और फैशन एक्सेसरीज़।"],
        ["p1216", "डेमो फैशन दुकान 02", "घड़ी, चश्मे और अन्य सामान।"]
      ]
    }

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
    }))
  }))
},

// Other services category
/* =========================================================
   OTHER SERVICES — अन्य सेवाएँ
========================================================= */

{
  id: "other-services",
  name: "अन्य सेवाएँ Daily",
  icon: "fa-layer-group",
  description: "रोजमर्रा की अन्य उपयोगी सेवाओं से जुड़ी जानकारी",
  image: "Categories/Other Services.jpeg",

  subcategories: [

    {
      id: "CSC",
      name: "CSC फोटोकॉपी",
      image: "Other Services/1.jpeg",
      providers: [
        ["p1301", "डेमो फोटोस्टेट सेंटर 01", "फोटोस्टेट, प्रिंटिंग और स्कैनिंग।"],
        ["p1302", "डेमो फोटोस्टेट सेंटर 02", "दस्तावेजों की प्रिंटिंग और कॉपी।"]
      ]
    },

    {
      id: "Gift",
      name: "Gift गिफ्ट शॉप",
      image: "Other Services/2.jpeg",
      providers: [
        ["p1303", "डेमो साइबर कैफे 01", "ऑनलाइन फॉर्म और इंटरनेट सेवाएँ।"],
        ["p1304", "डेमो साइबर कैफे 02", "ऑनलाइन आवेदन और कंप्यूटर सेवाएँ।"]
      ]
    },

    {
      id: "Artists कलाकार",
      name: "Artists कलाकार",
      image: "Other Services/3.jpeg",
      providers: [
        ["p1305", "डेमो रिचार्ज सेंटर 01", "मोबाइल रिचार्ज और बिल भुगतान।"],
        ["p1306", "डेमो रिचार्ज सेंटर 02", "सभी नेटवर्क के रिचार्ज।"]
      ]
    },

    {
      id: "Sports",
      name: "Sports खेल सामान",
      image: "Other Services/4.jpeg",
      providers: [
        ["p1307", "डेमो इंटरनेट सेवा 01", "वाई-फाई और इंटरनेट कनेक्शन।"],
        ["p1308", "डेमो इंटरनेट सेवा 02", "इंटरनेट इंस्टॉलेशन और सहायता।"]
      ]
    },

    {
      id: "Kabadi",
      name: "Kabadi कबाड़ी",
      image: "Other Services/5.jpeg",
      providers: [
        ["p1309", "डेमो सीसीटीवी सेवा 01", "कैमरा इंस्टॉलेशन और मरम्मत।"],
        ["p1310", "डेमो सीसीटीवी सेवा 02", "सुरक्षा कैमरा और निगरानी सिस्टम।"]
      ]
    },

    {
      id: "Atta Chakki",
      name: "Atta Chakki चक्की",
      image: "Other Services/6.jpeg",
      providers: [
        ["p1311", "डेमो फोटोग्राफर 01", "फोटो और वीडियो शूटिंग।"],
        ["p1312", "डेमो फोटोग्राफर 02", "कार्यक्रमों की फोटोग्राफी।"]
      ]
    },

    {
      id: "Guest House",
      name: "Guest House",
      image: "Other Services/7.jpeg",
      providers: [
        ["p1313", "डेमो सफाई सेवा 01", "घर और परिसर की सफाई।"],
        ["p1314", "डेमो सफाई सेवा 02", "घरेलू एवं व्यावसायिक सफाई।"]
      ]
    },

    {
      id: "Banner",
      name: "Banner पोस्टर",
      image: "Other Services/8.jpeg",
      providers: [
        ["p1315", "डेमो लॉन्ड्री 01", "कपड़े धोने और प्रेस करने की सेवा।"],
        ["p1316", "डेमो लॉन्ड्री 02", "कपड़ों की धुलाई और इस्त्री।"]
      ]
    },

    {
      id: "News",
      name: "News अखबार",
      image: "Other Services/9.jpeg",
      providers: [
        ["p1317", "डेमो पेस्ट कंट्रोल 01", "दीमक और कीट नियंत्रण।"],
        ["p1318", "डेमो पेस्ट कंट्रोल 02", "घर और परिसर में कीट नियंत्रण।"]
      ]
    },

    {
      id: "Rajai",
      name: "गद्दा-रजाई Rajai",
      image: "Other Services/10.jpeg",
      providers: [
        ["p1319", "डेमो इवेंट सेवा 01", "छोटे कार्यक्रमों की व्यवस्था।"],
        ["p1320", "डेमो इवेंट सेवा 02", "कार्यक्रम प्रबंधन और आयोजन।"]
      ]
    },

    {
      id: "water-supply",
      name: "पानी की सप्लाई",
      image: "Other Services/11.jpeg",
      providers: [
        ["p1321", "डेमो वाटर सप्लाई 01", "पीने के पानी की सप्लाई।"],
        ["p1322", "डेमो वाटर सप्लाई 02", "पानी के कैन और टैंकर सेवा।"]
      ]
    }

  ].map(sub => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
    }))
  }))
},

/* =========================================================
   8. WEDDING — शादी एवं समारोह
========================================================= */

{
  id: "wedding",
  name: "शादी एवं समारोह",
  icon: "fa-champagne-glasses",
  description: "शादी और समारोह से जुड़ी सेवाएँ",
  image: "Categories/Wedding.jpeg",

  subcategories: [

    {
      id: "Pandit",
      name: " पंडित जी Pandit",
      image: "Wedding/1.jpeg",
      providers: [
        ["p801", "डेमो डीजे सेवा 01", "डीजे और साउंड सिस्टम की सेवाएँ।"],
        ["p802", "डेमो डीजे सेवा 02", "शादी और समारोह के लिए साउंड।"]
      ]
    },

    {
      id: "Card",
      name: "शादी कार्ड Card",
      image: "Wedding/2.jpeg",
      providers: [
        ["p803", "डेमो टेंट हाउस 01", "टेंट, कुर्सी और मेज की व्यवस्था।"],
        ["p804", "डेमो टेंट हाउस 02", "शादी और समारोह की सजावट।"]
      ]
    },

    {
      id: "Pooja",
      name: "पूजा सामान Pooja",
      image: "Wedding/3.jpeg",
      providers: [
        ["p805", "डेमो फोटोग्राफर 01", "शादी और समारोह की फोटोग्राफी।"],
        ["p806", "डेमो फोटोग्राफर 02", "वीडियोग्राफी और फोटो शूट।"]
      ]
    },

    {
      id: "Hall",
      name: " बारात घर Hall",
      image: "Wedding/4.jpeg",
      providers: [
        ["p807", "डेमो कैटरिंग 01", "शादी और समारोह के लिए भोजन व्यवस्था।"],
        ["p808", "डेमो कैटरिंग 02", "खाने-पीने की व्यवस्था।"]
      ]
    },

    {
      id: "Tent",
      name: "टेंट हाउस Tent",
      image: "Wedding/5.jpeg",
      providers: [
        ["p809", "डेमो हलवाई 01", "मिठाई और पकवान बनाने की सेवा।"],
        ["p810", "डेमो हलवाई 02", "शादी के भोजन और मिठाई की व्यवस्था।"]
      ]
    },

    {
      id: "Halwai",
      name: "हलवाई  Cook",
      image: "Wedding/6.jpeg",
      providers: [
        ["p811", "डेमो सजावट सेवा 01", "फूलों से शादी स्थल की सजावट।"],
        ["p812", "डेमो सजावट सेवा 02", "मंच और प्रवेश द्वार की सजावट।"]
      ]
    },

    {
      id: "DJ",
      name: "DJ साउंड सिस्टम",
      image: "Wedding/7.jpeg",
      providers: [
        ["p813", "डेमो मेकअप आर्टिस्ट 01", "दुल्हन के लिए मेकअप सेवा।"],
        ["p814", "डेमो मेकअप आर्टिस्ट 02", "ब्राइडल मेकअप और तैयारियाँ।"]
      ]
    },

    {
      id: "Photo",
      name: "Photo वीडियो",
      image: "Wedding/8.jpeg",
      providers: [
        ["p815", "डेमो मेकअप सेवा 01", "दूल्हे की ग्रूमिंग और मेकअप।"],
        ["p816", "डेमो मेकअप सेवा 02", "शादी के लिए तैयार होने की सेवा।"]
      ]
    },

    {
      id: "Jewellery",
      name: "Jewellery सोना-चाँदी",
      image: "Wedding/9.jpeg",
      providers: [
        ["p817", "डेमो कपड़ा विक्रेता 01", "दुल्हन और दूल्हे के कपड़े।"],
        ["p818", "डेमो कपड़ा विक्रेता 02", "शादी के परिधान की जानकारी।"]
      ]
    },

    {
      id: "Salon",
      name: "Salon पार्लर (नाई)",
      image: "Wedding/10.jpeg",
      providers: [
        ["p819", "डेमो घोड़ी सेवा 01", "बारात के लिए घोड़ी की व्यवस्था।"],
        ["p820", "डेमो बग्गी सेवा 02", "शादी के लिए बग्गी सेवा।"]
      ]
    },

    {
      id: "Mehndi",
      name: "Mehndi मेहंदी",
      image: "Wedding/11.jpeg",
      providers: [
        ["p821", "डेमो कार सेवा 01", "दूल्हा-दुल्हन के लिए कार।"],
        ["p822", "डेमो कार सेवा 02", "शादी समारोह के लिए वाहन।"]
      ]
    },

    {
      id: "Rent",
      name: "शादी के कपड़े Rent",
      image: "Wedding/12.jpeg",
      providers: [
        ["p823", "डेमो बैंड पार्टी 01", "बारात के लिए बैंड बाजा।"],
        ["p824", "डेमो बैंड पार्टी 02", "शादी और समारोह में संगीत।"]
      ]
    },

    {
      id: "Pagdi",
      name: "पगड़ी-तलवार Pagdi",
      image: "Wedding/13.jpeg",
      providers: [
        ["p825", "डेमो आतिशबाजी सेवा 01", "समारोह के लिए सुरक्षित आतिशबाजी व्यवस्था।"],
        ["p826", "डेमो आतिशबाजी सेवा 02", "कार्यक्रम की आतिशबाजी व्यवस्था।"]
      ]
    },

    {
      id: "Baggi",
      name: "घोड़ा-बग्गी Baggi",
      image: "Wedding/14.jpeg",
      providers: [
        ["p827", "डेमो कार्ड विक्रेता 01", "शादी के निमंत्रण कार्ड।"],
        ["p828", "डेमो कार्ड विक्रेता 02", "कार्ड डिजाइन और प्रिंटिंग।"]
      ]
    },

    {
      id: "Decor",
      name: "फूल सजावट Decor",
      image: "Wedding/15.jpeg",
      providers: [
        ["p829", "डेमो मेहंदी कलाकार 01", "दुल्हन और महिलाओं के लिए मेहंदी।"],
        ["p830", "डेमो मेहंदी कलाकार 02", "शादी और समारोह की मेहंदी।"]
      ]
    },

    {
      id: "Pattal-Pani-Barf",
      name: "पत्तल-पानी-बर्फ",
      image: "Wedding/16.jpeg",
      providers: [
        ["p831", "डेमो लाइटिंग सेवा 01", "स्टेज और लाइट की व्यवस्था।"],
        ["p832", "डेमो लाइटिंग सेवा 02", "सजावटी रोशनी और मंच व्यवस्था।"]
      ]
    },

    {
      id: "Furniture",
      name: "फर्नीचर व कुर्सी Furniture",
      image: "Wedding/17.jpeg",
      providers: [
        ["p833", "डेमो जनरेटर सेवा 01", "समारोह के लिए बिजली की व्यवस्था।"],
        ["p834", "डेमो जनरेटर सेवा 02", "जनरेटर किराये पर उपलब्ध।"]
      ]
    },

     {
      id: "generator",
      name: "जनरेटर",
      image: "Wedding/18.jpeg",
      providers: [
        ["p833", "डेमो जनरेटर सेवा 01", "समारोह के लिए बिजली की व्यवस्था।"],
        ["p834", "डेमो जनरेटर सेवा 02", "जनरेटर किराये पर उपलब्ध।"]
      ]
    },
{
      id: "fireworks",
      name: "आतिशबाजी",
      image: "Wedding/19.jpeg",
      providers: [
        ["p825", "डेमो आतिशबाजी सेवा 01", "समारोह के लिए सुरक्षित आतिशबाजी व्यवस्था।"],
        ["p826", "डेमो आतिशबाजी सेवा 02", "कार्यक्रम की आतिशबाजी व्यवस्था।"]
      ]
    },

    {
      id: "band-party",
      name: "Band बैंड-बाजा",
      image: "Wedding/20.jpeg",
      providers: [
        ["p825", "डेमो आतिशबाजी सेवा 01", "समारोह के लिए सुरक्षित आतिशबाजी व्यवस्था।"],
        ["p826", "डेमो आतिशबाजी सेवा 02", "कार्यक्रम की आतिशबाजी व्यवस्था।"]
      ]
    },


    // add more here 

  ].map((sub, index) => ({
    ...sub,
    providers: sub.providers.map((p, i) => ({
      id: p[0],
      name: p[1],
      image: `imgs/${i % 3 + 1}.jpeg`,
      address: "भमौरी खुर्द",
      phone: "",
      description: p[2],
      availability: "डेमो जानकारी — पुष्टि आवश्यक।"
    }))
  }))
},


/* =========================================================
   12. PUBLIC DIRECTORY — सार्वजनिक निर्देशिका
========================================================= */

{
  id: "public-directory",
  name: "सार्वजनिक निर्देशिका",
  icon: "fa-address-book",
  description: "गाँव के महत्वपूर्ण संपर्क और सार्वजनिक जानकारी",
  image: "imgs/1.jpeg",
  subcategories: [
    {
      id: "important-contacts",
      name: "महत्वपूर्ण संपर्क",
      image: "imgs/3.jpeg",
      providers: [
        ["p1201", "डेमो महत्वपूर्ण संपर्क 01", "महत्वपूर्ण सार्वजनिक संपर्क की जानकारी।"],
        ["p1202", "डेमो महत्वपूर्ण संपर्क 02", "स्थानीय सहायता संपर्कों की जानकारी।"],
        ["p1203", "डेमो महत्वपूर्ण संपर्क 03", "गाँव के जरूरी संपर्क।"],
        ["p1204", "डेमो महत्वपूर्ण संपर्क 04", "सार्वजनिक उपयोगी संपर्क जानकारी।"],
        ["p1205", "डेमो महत्वपूर्ण संपर्क 05", "महत्वपूर्ण संपर्क की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — वास्तविक संपर्क सत्यापित करें।"
      }))
    },
    {
      id: "community-members",
      name: "गाँव के प्रमुख व्यक्ति",
      image: "imgs/1.jpeg",
      providers: [
        ["p1206", "डेमो सामुदायिक सदस्य 01", "गाँव के सामुदायिक सदस्यों की जानकारी।"],
        ["p1207", "डेमो सामुदायिक सदस्य 02", "स्थानीय सामाजिक गतिविधियों की जानकारी।"],
        ["p1208", "डेमो सामुदायिक सदस्य 03", "समुदाय से जुड़े लोगों की जानकारी।"],
        ["p1209", "डेमो सामुदायिक सदस्य 04", "गाँव के प्रमुख व्यक्तियों की जानकारी।"],
        ["p1210", "डेमो सामुदायिक सदस्य 05", "सामुदायिक सदस्य की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — व्यक्ति की सहमति से विवरण जोड़ें।"
      }))
    },
    {
      id: "public-information",
      name: "सार्वजनिक जानकारी",
      image: "imgs/2.jpeg",
      providers: [
        ["p1211", "डेमो सार्वजनिक जानकारी 01", "गाँव से जुड़ी सार्वजनिक जानकारी।"],
        ["p1212", "डेमो सार्वजनिक जानकारी 02", "स्थानीय सुविधाओं और संसाधनों की जानकारी।"],
        ["p1213", "डेमो सार्वजनिक जानकारी 03", "गाँव की उपयोगी जानकारियाँ।"],
        ["p1214", "डेमो सार्वजनिक जानकारी 04", "सार्वजनिक सेवाओं से जुड़ी जानकारी।"],
        ["p1215", "डेमो सार्वजनिक जानकारी 05", "सार्वजनिक जानकारी की डेमो प्रोफाइल।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }
  ]
},

// add profile
{
  id: "my-profile",
  name: "मेरी प्रोफाइल",
  icon: "fa-user",
  description: "अपनी प्रोफाइल और जानकारी",
  image: "imgs/about.png",
  subcategories: []
},
    // Weather
{
  id: "weather",
  name: "मौसम",
  icon: "fa-cloud-sun",
  description: "भमौरी खुर्द का लाइव मौसम और जानकारी",
  image: "imgs/weather.png",
  subcategories: []
},

{
  id: "village-info",
  name: "गाँव की जानकारी",
  icon: "fa-house",
  description: "गाँव और स्थानीय जानकारी",
  image: "Categories/Apna Gaon.jpeg",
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
   11. PERSON DETAILS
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

  container.innerHTML = `
    <div class="provider-detail-image">
      <img
        src="${escapeHTML(provider.image)}"
        alt="${escapeHTML(provider.name)}"
        onerror="imageFallback(this)"
      >
    </div>

    <div class="provider-detail-content">

      <div class="provider-name-row">
        <h2>${escapeHTML(provider.name)}</h2>
        ${DEMO_LABEL}
      </div>

      <p class="provider-detail-category">
        ${escapeHTML(category.name)}
        / ${escapeHTML(subcategory.name)}
      </p>

      <div class="detail-item">
        <i class="fa-solid fa-location-dot"></i>
        <div>
          <strong>पता</strong>
          <p>${escapeHTML(provider.address || "पता उपलब्ध नहीं है।")}</p>
        </div>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-align-left"></i>
        <div>
          <strong>सेवा का विवरण</strong>
          <p>${escapeHTML(provider.description || "विस्तृत जानकारी जल्द उपलब्ध होगी।")}</p>
        </div>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-clock"></i>
        <div>
          <strong>उपलब्धता</strong>
          <p>${escapeHTML(provider.availability || "उपलब्धता की जानकारी अभी नहीं दी गई है।")}</p>
        </div>
      </div>

      ${
        isValidPhone(provider.phone)
          ? `
            <div class="detail-item">
              <i class="fa-solid fa-phone"></i>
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
              <i class="fa-solid fa-phone-slash"></i>
              <div>
                <strong>संपर्क</strong>
                <p>संपर्क नंबर उपलब्ध नहीं है।</p>
              </div>
            </div>
          `
      }

    </div>
  `;

  showScreen("providerScreen");
}


/* =========================================================
   12. SEARCH
========================================================= */

function bindSearch() {
  $("#homeSearch")?.addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();

    const filtered = villageData.categories.filter(category => {
      const subcategoryNames = category.subcategories
        .map(item => item.name)
        .join(" ");

      return (
        category.name.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query) ||
        subcategoryNames.toLowerCase().includes(query)
      );
    });

    renderCategories(filtered);
  });

  $("#categorySearch")?.addEventListener("input", event => {
    if (!currentCategory) return;

    const query = event.target.value.trim().toLowerCase();

    renderSubcategories(
      currentCategory.subcategories.filter(item =>
        item.name.toLowerCase().includes(query)
      )
    );
  });

  $("#subcategorySearch")?.addEventListener("input", event => {
    if (!currentSubcategory) return;

    const query = event.target.value.trim().toLowerCase();

    const filtered = currentSubcategory.providers.filter(provider =>
      provider.name.toLowerCase().includes(query) ||
      provider.address.toLowerCase().includes(query) ||
      provider.description.toLowerCase().includes(query)
    );

    renderProviders(filtered);
  });
}


/* =========================================================
   13. VOICE SEARCH
========================================================= */

function bindVoiceSearch() {
  $$(".voice-search").forEach(button => {
    button.addEventListener("click", () => {
      const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        showAlert(
          "Voice Search",
          "आपके ब्राउज़र में Voice Search सपोर्ट उपलब्ध नहीं है। कृपया Chrome में प्रयास करें।",
          "fa-microphone-slash"
        );
        return;
      }

      const input = button.parentElement?.querySelector("input");

      if (!input) return;

      const recognition = new SpeechRecognition();

      recognition.lang = "hi-IN";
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
   14. BANNER SLIDER
========================================================= */

function renderBanners() {
  const track = $("#bannerTrack");
  const indicators = $("#bannerIndicators");

  if (!track) return;

  track.innerHTML = villageData.banners.map((banner, index) => `
    <div class="banner-slide ${index === 0 ? "active" : ""}">
      <img
        src="${escapeHTML(banner.image)}"
        alt="${escapeHTML(banner.title)}"
        onerror="imageFallback(this)"
      >

      <div class="banner-slide-content">
        <h2>${escapeHTML(banner.title)}</h2>
        <p>${escapeHTML(banner.subtitle)}</p>
      </div>
    </div>
  `).join("");

  if (indicators) {
    indicators.innerHTML = villageData.banners.map((_, index) => `
      <button
        type="button"
        class="banner-dot ${index === 0 ? "active" : ""}"
        data-slide="${index}"
        aria-label="Slide ${index + 1}"
      ></button>
    `).join("");

    $$(".banner-dot", indicators).forEach(dot => {
      dot.addEventListener("click", () => {
        updateBanner(Number(dot.dataset.slide));
        startBannerAutoplay();
      });
    });
  }

  bannerIndex = 0;
  startBannerAutoplay();
}

function updateBanner(index) {
  const slides = $$(".banner-slide");
  const dots = $$(".banner-dot");

  if (!slides.length) return;

  bannerIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === bannerIndex);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === bannerIndex);
  });
}

function startBannerAutoplay() {
  clearInterval(bannerInterval);

  bannerInterval = setInterval(() => {
    updateBanner(bannerIndex + 1);
  }, 4500);
}

function bindBannerSwipe() {
  const track = $("#bannerTrack");

  if (!track) return;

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
