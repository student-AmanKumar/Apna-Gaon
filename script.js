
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
      image: "imgs/1.jpeg"
    },
    {
      // title: "गाँव की सेवाएँ",
      // subtitle: "स्थानीय सेवाओं की जानकारी एक ही जगह।",
      image: "imgs/2.jpeg"
    },
    {
      // title: "हमारा गाँव",
      // subtitle: "जुड़ें, जानें और आगे बढ़ें।",
      image: "imgs/3.jpeg"
    }
  ],

  categories: [
    {
      id: "Construction मकान निर्माण",
      // name: "खेती-बाड़ी",
      icon: "fa-seedling",
      description: "खेती और कृषि से जुड़ी सेवाएँ",
      image:"imgs/1.jpeg",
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
  image: "imgs/7.jpeg",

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
      image: "imgs/5.jpeg",
      subcategories: [
        {
          id: "doctors",
          name: "डॉक्टर एवं चिकित्सक",
          image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80",
          providers: [
            {
              id: "p301",
              name: "डेमो चिकित्सक 01",
              image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80",
              address: "डेमो पता, भमौरी खुर्द",
              phone: "",
              description: "यह केवल एक डेमो प्रोफाइल है। वास्तविक चिकित्सक और उनकी योग्यताओं की पुष्टि करके ही जानकारी प्रकाशित करें।",
              availability: "डेमो जानकारी — वास्तविक उपलब्धता की पुष्टि करें।"
            }
          ]
        },
        {
          id: "medical",
          name: "मेडिकल स्टोर",
          image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=500&q=80",
          providers: []
        },
        {
          id: "healthcare",
          name: "स्वास्थ्य सेवाएँ",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=500&q=80",
          providers: []
        }
      ]
    },

    {
      id: "shops",
      name: "दुकानें एवं बाजार",
      icon: "fa-shop",
      description: "दुकान और खरीदारी से जुड़ी जानकारी",
      image: "imgs/1.jpeg",
      subcategories: [
        {
          id: "grocery",
          name: "किराना स्टोर",
          image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80",
          providers: [
            {
              id: "p401",
              name: "डेमो किराना दुकान 01",
              image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
              address: "डेमो पता, भमौरी खुर्द",
              phone: "",
              description: "किराना स्टोर की डेमो प्रोफाइल। दुकान का वास्तविक नाम, सामान और समय बाद में अपडेट करें।",
              availability: "डेमो जानकारी — पुष्टि आवश्यक।"
            }
          ]
        },
        {
          id: "clothing",
          name: "कपड़ों की दुकान",
          image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=500&q=80",
          providers: []
        },
        {
          id: "electronics",
          name: "इलेक्ट्रॉनिक्स",
          image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=80",
          providers: []
        }
      ]
    },

    {
      id: "transport",
      name: "वाहन एवं परिवहन",
      icon: "fa-car",
      description: "आवागमन और वाहन सेवाएँ",
      image: "imgs/3.jpeg",
      subcategories: [
        {
          id: "drivers",
          name: "ड्राइवर",
          image: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=500&q=80",
          providers: [
            {
              id: "p501",
              name: "डेमो ड्राइवर 01",
              image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
              address: "डेमो पता, भमौरी खुर्द",
              phone: "",
              description: "वाहन एवं परिवहन श्रेणी की डेमो प्रोफाइल। वाहन और सेवा संबंधी जानकारी बाद में अपडेट करें।",
              availability: "डेमो जानकारी — पुष्टि आवश्यक।"
            }
          ]
        },
        {
          id: "mechanic",
          name: "मैकेनिक",
          image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=500&q=80",
          providers: []
        },
        {
          id: "vehicle-rental",
          name: "वाहन किराये पर",
          image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=500&q=80",
          providers: []
        }
      ]
    },

    // add more categories as needed

    /* =========================================================
   7. CONSTRUCTION — निर्माण एवं मरम्मत
========================================================= */

{
  id: "construction",
  name: "निर्माण एवं मरम्मत",
  icon: "fa-hammer",
  description: "मकान निर्माण और मरम्मत से जुड़ी सेवाएँ",
  image: "imgs/2.jpeg",
  subcategories: [
    {
      id: "mason",
      name: "राजमिस्त्री",
      image: "imgs/.jpeg",
      providers: [
        ["p701", "डेमो राजमिस्त्री 01", "मकान निर्माण, चिनाई और प्लास्टर का काम।"],
        ["p702", "डेमो राजमिस्त्री 02", "दीवार और मकान निर्माण सेवाएँ।"],
        ["p703", "डेमो राजमिस्त्री 03", "निर्माण कार्य से जुड़ी जानकारी।"],
        ["p704", "डेमो राजमिस्त्री 04", "मकान की मरम्मत और निर्माण।"],
        ["p705", "डेमो राजमिस्त्री 05", "राजमिस्त्री सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "plumber",
      name: "प्लंबर",
      image: "imgs/2.jpeg",
      providers: [
        ["p706", "डेमो प्लंबर 01", "पाइपलाइन और पानी की टंकी की मरम्मत।"],
        ["p707", "डेमो प्लंबर 02", "नल और पानी की लीकेज ठीक करना।"],
        ["p708", "डेमो प्लंबर 03", "प्लंबिंग और पाइप फिटिंग सेवाएँ।"],
        ["p709", "डेमो प्लंबर 04", "घरेलू पानी व्यवस्था की मरम्मत।"],
        ["p710", "डेमो प्लंबर 05", "प्लंबर सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "electrician",
      name: "इलेक्ट्रीशियन",
      image: "imgs/3.jpeg",
      providers: [
        ["p711", "डेमो इलेक्ट्रीशियन 01", "घरेलू वायरिंग और बिजली मरम्मत।"],
        ["p712", "डेमो इलेक्ट्रीशियन 02", "पंखे और लाइट फिटिंग सेवाएँ।"],
        ["p713", "डेमो इलेक्ट्रीशियन 03", "बिजली कनेक्शन और वायरिंग।"],
        ["p714", "डेमो इलेक्ट्रीशियन 04", "घरेलू इलेक्ट्रिकल मरम्मत।"],
        ["p715", "डेमो इलेक्ट्रीशियन 05", "इलेक्ट्रीशियन सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }
  ]
},

/* =========================================================
   8. WEDDING — शादी एवं समारोह
========================================================= */

{
  id: "wedding",
  name: "शादी एवं समारोह",
  icon: "fa-champagne-glasses",
  description: "शादी और समारोह से जुड़ी सेवाएँ",
  image: "imgs/6.jpeg",
  subcategories: [
    {
      id: "dj",
      name: "डीजे एवं साउंड",
      image: "imgs/2.jpeg",
      providers: [
        ["p801", "डेमो डीजे सेवा 01", "डीजे और साउंड सिस्टम की सेवाएँ।"],
        ["p802", "डेमो डीजे सेवा 02", "शादी और समारोह के लिए साउंड।"],
        ["p803", "डेमो डीजे सेवा 03", "कार्यक्रमों के लिए म्यूजिक सिस्टम।"],
        ["p804", "डेमो डीजे सेवा 04", "डीजे और लाइटिंग की जानकारी।"],
        ["p805", "डेमो डीजे सेवा 05", "डीजे सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "tent-house",
      name: "टेंट हाउस",
      image: "imgs/3.jpeg",
      providers: [
        ["p806", "डेमो टेंट हाउस 01", "टेंट, कुर्सी और मेज की व्यवस्था।"],
        ["p807", "डेमो टेंट हाउस 02", "शादी और समारोह की सजावट।"],
        ["p808", "डेमो टेंट हाउस 03", "कार्यक्रमों के लिए टेंट सेवाएँ।"],
        ["p809", "डेमो टेंट हाउस 04", "मंच और समारोह व्यवस्था।"],
        ["p810", "डेमो टेंट हाउस 05", "टेंट हाउस की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "photographer",
      name: "फोटोग्राफर एवं वीडियोग्राफर",
      image: "imgs/1.jpeg",
      providers: [
        ["p811", "डेमो फोटोग्राफर 01", "शादी और समारोह की फोटोग्राफी।"],
        ["p812", "डेमो फोटोग्राफर 02", "वीडियोग्राफी और फोटो शूट।"],
        ["p813", "डेमो फोटोग्राफर 03", "कार्यक्रमों की फोटो और वीडियो।"],
        ["p814", "डेमो फोटोग्राफर 04", "प्री-वेडिंग और इवेंट शूट।"],
        ["p815", "डेमो फोटोग्राफर 05", "फोटोग्राफी की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }
  ]
},

/* =========================================================
   9. DAILY NEEDS — दैनिक जरूरतें
========================================================= */

{
  id: "daily-needs",
  name: "दैनिक जरूरतें",
  icon: "fa-basket-shopping",
  description: "रोजमर्रा की जरूरतों से जुड़ी सेवाएँ",
  image: "imgs/2.jpeg",
  subcategories: [
    {
      id: "dairy",
      name: "दूध एवं डेयरी",
      image: "imgs/3.jpeg",
      providers: [
        ["p901", "डेमो डेयरी सेवा 01", "दूध और डेयरी उत्पादों की जानकारी।"],
        ["p902", "डेमो डेयरी सेवा 02", "दही, घी और दूध की उपलब्धता।"],
        ["p903", "डेमो डेयरी सेवा 03", "डेयरी उत्पादों की बिक्री।"],
        ["p904", "डेमो डेयरी सेवा 04", "दूध वितरण की जानकारी।"],
        ["p905", "डेमो डेयरी सेवा 05", "डेयरी सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "vegetables",
      name: "सब्जी एवं फल",
      image: "imgs/1.jpeg",
      providers: [
        ["p906", "डेमो सब्जी विक्रेता 01", "ताजी सब्जियों की बिक्री।"],
        ["p907", "डेमो फल विक्रेता 02", "मौसमी फलों की उपलब्धता।"],
        ["p908", "डेमो सब्जी विक्रेता 03", "घरेलू उपयोग की सब्जियाँ।"],
        ["p909", "डेमो फल विक्रेता 04", "फल और सब्जी की जानकारी।"],
        ["p910", "डेमो विक्रेता 05", "सब्जी और फल की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "sweets",
      name: "मिठाई एवं नाश्ता",
      image: "imgs/2.jpeg",
      providers: [
        ["p911", "डेमो मिठाई दुकान 01", "मिठाई और पारंपरिक पकवान।"],
        ["p912", "डेमो नाश्ता दुकान 02", "नाश्ता और नमकीन की जानकारी।"],
        ["p913", "डेमो मिठाई दुकान 03", "मिठाई और खाद्य सामग्री।"],
        ["p914", "डेमो नाश्ता दुकान 04", "स्थानीय नाश्ते की जानकारी।"],
        ["p915", "डेमो मिठाई दुकान 05", "मिठाई और नाश्ते की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }
  ]
},

/* =========================================================
   10. LOCAL BUSINESS — स्थानीय व्यवसाय
========================================================= */

{
  id: "local-business",
  name: "स्थानीय व्यवसाय",
  icon: "fa-store",
  description: "गाँव के स्थानीय व्यवसायों की जानकारी",
  image: "imgs/1.jpeg",
  subcategories: [
    {
      id: "small-business",
      name: "छोटे व्यवसाय",
      image: "imgs/1.jpeg",
      providers: [
        ["p1001", "डेमो व्यवसाय 01", "स्थानीय छोटे व्यवसाय की जानकारी।"],
        ["p1002", "डेमो व्यवसाय 02", "गाँव के व्यवसाय और सेवाएँ।"],
        ["p1003", "डेमो व्यवसाय 03", "स्थानीय व्यापार की जानकारी।"],
        ["p1004", "डेमो व्यवसाय 04", "छोटे व्यवसाय की जानकारी।"],
        ["p1005", "डेमो व्यवसाय 05", "स्थानीय व्यवसाय की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "self-employment",
      name: "स्वरोजगार",
      image: "imgs/2.jpeg",
      providers: [
        ["p1006", "डेमो स्वरोजगार सेवा 01", "स्वरोजगार और व्यक्तिगत सेवाओं की जानकारी।"],
        ["p1007", "डेमो स्वरोजगार सेवा 02", "स्थानीय काम और रोजगार संबंधी जानकारी।"],
        ["p1008", "डेमो स्वरोजगार सेवा 03", "स्वयं का व्यवसाय चलाने की जानकारी।"],
        ["p1009", "डेमो स्वरोजगार सेवा 04", "व्यक्तिगत सेवा व्यवसाय की जानकारी।"],
        ["p1010", "डेमो स्वरोजगार सेवा 05", "स्वरोजगार की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "home-business",
      name: "घरेलू व्यवसाय",
      image: "imgs/3.jpeg",
      providers: [
        ["p1011", "डेमो घरेलू व्यवसाय 01", "घर से संचालित व्यवसाय की जानकारी।"],
        ["p1012", "डेमो घरेलू व्यवसाय 02", "घरेलू उत्पाद और सेवाएँ।"],
        ["p1013", "डेमो घरेलू व्यवसाय 03", "घर पर तैयार उत्पादों की जानकारी।"],
        ["p1014", "डेमो घरेलू व्यवसाय 04", "घरेलू व्यवसाय की जानकारी।"],
        ["p1015", "डेमो घरेलू व्यवसाय 05", "घरेलू व्यवसाय की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }
  ]
},

/* =========================================================
   11. VILLAGE NEWS — समाचार एवं सूचनाएँ
========================================================= */

{
  id: "village-news",
  name: "समाचार एवं सूचनाएँ",
  icon: "fa-newspaper",
  description: "गाँव की खबरें और जरूरी सूचनाएँ",
  image: "imgs/1.jpeg",
  subcategories: [
    {
      id: "village-news-updates",
      name: "गाँव की खबरें",
      image: "imgs/2.jpeg",
      providers: [
        ["p1101", "डेमो समाचार अपडेट 01", "गाँव की स्थानीय खबरों की जानकारी।"],
        ["p1102", "डेमो समाचार अपडेट 02", "गाँव में होने वाली गतिविधियाँ।"],
        ["p1103", "डेमो समाचार अपडेट 03", "स्थानीय समाचार और घटनाएँ।"],
        ["p1104", "डेमो समाचार अपडेट 04", "गाँव से संबंधित खबरें।"],
        ["p1105", "डेमो समाचार अपडेट 05", "समाचार अपडेट की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "announcements",
      name: "घोषणाएँ एवं सूचनाएँ",
      image: "imgs/3.jpeg",
      providers: [
        ["p1106", "डेमो सूचना सेवा 01", "गाँव की घोषणाओं और जरूरी सूचनाओं की जानकारी।"],
        ["p1107", "डेमो सूचना सेवा 02", "कार्यक्रम और सार्वजनिक घोषणाएँ।"],
        ["p1108", "डेमो सूचना सेवा 03", "स्थानीय सूचना और अपडेट।"],
        ["p1109", "डेमो सूचना सेवा 04", "गाँव की जरूरी घोषणाएँ।"],
        ["p1110", "डेमो सूचना सेवा 05", "सूचना सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    },
    {
      id: "public-notices",
      name: "सार्वजनिक नोटिस",
      image: "imgs/1.jpeg",
      providers: [
        ["p1111", "डेमो नोटिस सेवा 01", "सार्वजनिक नोटिस और जरूरी सूचनाएँ।"],
        ["p1112", "डेमो नोटिस सेवा 02", "स्थानीय सार्वजनिक जानकारी।"],
        ["p1113", "डेमो नोटिस सेवा 03", "सार्वजनिक घोषणाओं की जानकारी।"],
        ["p1114", "डेमो नोटिस सेवा 04", "गाँव के नोटिस और अपडेट।"],
        ["p1115", "डेमो नोटिस सेवा 05", "नोटिस सेवा की जानकारी।"]
      ].map((p, i) => ({
        id: p[0], name: p[1], image: `imgs/${i % 3 + 1}.jpeg`,
        address: "भमौरी खुर्द", phone: "", description: p[2],
        availability: "डेमो जानकारी — पुष्टि आवश्यक।"
      }))
    }
  ]
},

/* =========================================================
   12. PUBLIC DIRECTORY — सार्वजनिक निर्देशिका
========================================================= */

{
  id: "public-directory",
  name: "सार्वजनिक निर्देशिका",
  icon: "fa-address-book",
  description: "गाँव के महत्वपूर्ण संपर्क और सार्वजनिक जानकारी",
  image: "imgs/2.jpeg",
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
    
    
    {
      id: "village-info",
      name: "गाँव की जानकारी",
      icon: "fa-house",
      description: "गाँव और स्थानीय जानकारी",
      image: "imgs/4.jpeg",
      subcategories: [
        {
          id: "public-services",
          name: "जन सुविधा",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=500&q=80",
          providers: []
        },
        {
          id: "events",
          name: "कार्यक्रम एवं आयोजन",
          image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=500&q=80",
          providers: []
        },
        {
          id: "important-places",
          name: "महत्वपूर्ण स्थान",
          image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=500&q=80",
          providers: []
        }
      ]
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
