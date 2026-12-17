// Questionnaire content: styles, palettes, and prompt vocabulary for AI concepts.
window.BRIEF = {
  styles: [
    { id: "modern_luxury", ar: "مودرن فاخر", note: "رخام داكن، خشب، ونحاس", img: "assets/styles/modern_luxury.webp",
      prompt: "modern luxury interior, dark book-matched marble wall, walnut wood panels, brushed brass details, velvet upholstery, cove lighting" },
    { id: "contemporary_marble", ar: "معاصر بالرخام الأبيض", note: "فاتح، مشرق، وخطوط إضاءة", img: "assets/styles/contemporary_marble.webp",
      prompt: "contemporary interior, white calacatta marble, light oak wood, linear LED lighting, airy and bright" },
    { id: "minimal_warm", ar: "مينيمال دافئ", note: "بساطة، كتان، وخشب فاتح", img: "assets/styles/minimal_warm.webp",
      prompt: "warm minimalist interior, soft white plaster walls, light oak, linen fabrics, clean lines, natural daylight" },
    { id: "soft_neutral", ar: "هادئ بدرجات البيج", note: "منحنيات ناعمة وألوان ترابية", img: "assets/styles/soft_neutral.webp",
      prompt: "soft neutral interior, beige and greige tones, curved furniture, textured plaster, calm atmosphere" },
    { id: "warm_wood", ar: "خشبي دافئ", note: "شرائح خشب وإضاءة غير مباشرة", img: "assets/styles/warm_wood.webp",
      prompt: "warm modern interior, rich walnut wood slats, beige upholstery, warm indirect lighting" },
    { id: "neoclassic", ar: "نيوكلاسيك", note: "كرانيش، رخام، وأناقة كلاسيكية", img: "assets/styles/neoclassic.webp",
      prompt: "neoclassical interior, wall moldings and panels, cream lacquer, marble floor, elegant chandelier" },
    { id: "dark_moody", ar: "داكن وجريء", note: "أسطح غامقة وإضاءة درامية", img: "assets/styles/dark_moody.webp",
      prompt: "dark moody modern interior, charcoal matte surfaces, smoked glass, dramatic accent lighting" },
    { id: "bold_commercial", ar: "تجاري بهوية جريئة", note: "ألوان العلامة وواجهات عرض", img: "assets/styles/bold_commercial.webp",
      prompt: "bold branded commercial interior, signature brand colors, feature wall, display lighting, eye-catching" }
  ],
  palettes: [
    { id: "white_beige", ar: "أبيض وبيج", sw: ["#F5F1EA", "#E6DCCB", "#C9B79C", "#8C7A63"], prompt: "white and warm beige color palette" },
    { id: "grey_black", ar: "رمادي وأسود", sw: ["#F2F2F2", "#BDBDBD", "#5A5A5A", "#1A1A1A"], prompt: "monochrome grey and black color palette" },
    { id: "walnut_cream", ar: "جوزي وكريمي", sw: ["#F3EBDD", "#D8C3A5", "#8B5E3C", "#4A2F1E"], prompt: "cream and walnut wood color palette" },
    { id: "marble_gold", ar: "رخام أبيض وذهبي", sw: ["#FAFAF7", "#E4E1DA", "#A9A39A", "#C8A45D"], prompt: "white marble and champagne gold color palette" },
    { id: "olive_brass", ar: "زيتي ونحاسي", sw: ["#E9E6DA", "#8A8F6A", "#4E5B3A", "#B08D57"], prompt: "olive green and brushed brass color palette" },
    { id: "emerald_white", ar: "زمردي وأبيض", sw: ["#F7F7F5", "#D7DDD8", "#1F5C4A", "#0F3A2E"], prompt: "emerald green and white color palette" },
    { id: "navy_grey", ar: "كحلي ورمادي", sw: ["#EEF0F2", "#A7B0BA", "#3B4A5C", "#1D2733"], prompt: "navy blue and soft grey color palette" },
    { id: "terracotta_sand", ar: "تيراكوتا ورملي", sw: ["#F1E6D8", "#D9B99B", "#B5653F", "#7A3E26"], prompt: "terracotta and sand color palette" }
  ],
  spaceTypes: [
    ["فيلا", "luxury villa"], ["شقة", "apartment"], ["منزل مستقل", "family house"], ["محل تجاري", "retail store"],
    ["مطعم أو كافيه", "cafe restaurant"], ["عيادة أو مركز طبي", "medical clinic"], ["مكتب", "office"], ["أخرى", "space"]
  ],
  rooms: [
    ["الصالة والمعيشة", "living room"], ["المطبخ", "kitchen"], ["غرفة النوم الرئيسية", "master bedroom"],
    ["غرف الأطفال", "kids bedroom"], ["الحمامات", "bathroom"], ["المدخل والدرج", "entrance hall and staircase"],
    ["غرفة الضيوف", "guest majlis sitting room"], ["مساحة العرض والاستقبال", "reception and display area"], ["كامل المكان", "main space"]
  ],
  services: [
    ["consult", "استشارة", "نحدد معك الاتجاه ونجيب عن أسئلتك"],
    ["layout", "تقطيع وتوزيع الفراغات", "مخطط توزيع وأثاث للمساحة"],
    ["full_interior", "تصميم داخلي كامل", "تصميم شامل لكل الفراغات"],
    ["renders_only", "مشاهد ثلاثية الأبعاد فقط", "رندر واقعي لتصميم جاهز أو فكرة"],
    ["shop_drawings", "مخططات تنفيذية", "لوحات تنفيذ وتفاصيل للمقاول"],
    ["full_package", "الباقة الكاملة", "كل ما سبق مع المتابعة حتى التنفيذ"]
  ],
  scopes: [["interior", "تصميم داخلي"], ["exterior", "تصميم خارجي وواجهات"], ["landscape", "حدائق ولاندسكيب"]],
  stages: [
    "على المخطط، لم يبدأ البناء", "عظم (هيكل خرساني)", "تمديدات كهرباء وصحي", "قصارة",
    "بلاط وأرضيات", "تشطيب نهائي ودهان", "مسكون، ونريد تجديده"
  ],
  countries: ["فلسطين – الضفة الغربية", "الداخل الفلسطيني", "القدس", "غزة", "الأردن", "السعودية", "الإمارات", "قطر", "الكويت", "عُمان", "البحرين", "أخرى"]
};
