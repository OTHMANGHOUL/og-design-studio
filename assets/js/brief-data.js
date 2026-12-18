// Questionnaire content: styles, palettes, and prompt vocabulary for AI concepts.
// Stored values stay in Arabic (the studio reads the sheet in Arabic); English is for display.
window.BRIEF = {
  styles: [
    { id: "modern_luxury", ar: "مودرن فاخر", note: "رخام داكن، خشب، ونحاس", en: "Modern luxury", noteEn: "Dark marble, wood and brass", img: "assets/styles/modern_luxury.webp",
      prompt: "modern luxury interior, dark book-matched marble wall, walnut wood panels, brushed brass details, velvet upholstery, cove lighting" },
    { id: "contemporary_marble", ar: "معاصر بالرخام الأبيض", note: "فاتح، مشرق، وخطوط إضاءة", en: "Contemporary white marble", noteEn: "Light, bright, linear lighting", img: "assets/styles/contemporary_marble.webp",
      prompt: "contemporary interior, white calacatta marble, light oak wood, linear LED lighting, airy and bright" },
    { id: "minimal_warm", ar: "مينيمال دافئ", note: "بساطة، كتان، وخشب فاتح", en: "Warm minimal", noteEn: "Simplicity, linen and light wood", img: "assets/styles/minimal_warm.webp",
      prompt: "warm minimalist interior, soft white plaster walls, light oak, linen fabrics, clean lines, natural daylight" },
    { id: "soft_neutral", ar: "هادئ بدرجات البيج", note: "منحنيات ناعمة وألوان ترابية", en: "Soft neutral", noteEn: "Soft curves and earthy tones", img: "assets/styles/soft_neutral.webp",
      prompt: "soft neutral interior, beige and greige tones, curved furniture, textured plaster, calm atmosphere" },
    { id: "warm_wood", ar: "خشبي دافئ", note: "شرائح خشب وإضاءة غير مباشرة", en: "Warm wood", noteEn: "Wood slats and indirect light", img: "assets/styles/warm_wood.webp",
      prompt: "warm modern interior, rich walnut wood slats, beige upholstery, warm indirect lighting" },
    { id: "neoclassic", ar: "نيوكلاسيك", note: "كرانيش، رخام، وأناقة كلاسيكية", en: "Neoclassic", noteEn: "Mouldings, marble, classic elegance", img: "assets/styles/neoclassic.webp",
      prompt: "neoclassical interior, wall moldings and panels, cream lacquer, marble floor, elegant chandelier" },
    { id: "dark_moody", ar: "داكن وجريء", note: "أسطح غامقة وإضاءة درامية", en: "Dark & bold", noteEn: "Dark surfaces, dramatic light", img: "assets/styles/dark_moody.webp",
      prompt: "dark moody modern interior, charcoal matte surfaces, smoked glass, dramatic accent lighting" },
    { id: "bold_commercial", ar: "تجاري بهوية جريئة", note: "ألوان العلامة وواجهات عرض", en: "Bold commercial", noteEn: "Brand colours and display walls", img: "assets/styles/bold_commercial.webp",
      prompt: "bold branded commercial interior, signature brand colors, feature wall, display lighting, eye-catching" }
  ],
  palettes: [
    { id: "white_beige", ar: "أبيض وبيج", en: "White & beige", sw: ["#F5F1EA", "#E6DCCB", "#C9B79C", "#8C7A63"], prompt: "white and warm beige color palette" },
    { id: "grey_black", ar: "رمادي وأسود", en: "Grey & black", sw: ["#F2F2F2", "#BDBDBD", "#5A5A5A", "#1A1A1A"], prompt: "monochrome grey and black color palette" },
    { id: "walnut_cream", ar: "جوزي وكريمي", en: "Walnut & cream", sw: ["#F3EBDD", "#D8C3A5", "#8B5E3C", "#4A2F1E"], prompt: "cream and walnut wood color palette" },
    { id: "marble_gold", ar: "رخام أبيض وذهبي", en: "White marble & gold", sw: ["#FAFAF7", "#E4E1DA", "#A9A39A", "#C8A45D"], prompt: "white marble and champagne gold color palette" },
    { id: "olive_brass", ar: "زيتي ونحاسي", en: "Olive & brass", sw: ["#E9E6DA", "#8A8F6A", "#4E5B3A", "#B08D57"], prompt: "olive green and brushed brass color palette" },
    { id: "emerald_white", ar: "زمردي وأبيض", en: "Emerald & white", sw: ["#F7F7F5", "#D7DDD8", "#1F5C4A", "#0F3A2E"], prompt: "emerald green and white color palette" },
    { id: "navy_grey", ar: "كحلي ورمادي", en: "Navy & grey", sw: ["#EEF0F2", "#A7B0BA", "#3B4A5C", "#1D2733"], prompt: "navy blue and soft grey color palette" },
    { id: "terracotta_sand", ar: "تيراكوتا ورملي", en: "Terracotta & sand", sw: ["#F1E6D8", "#D9B99B", "#B5653F", "#7A3E26"], prompt: "terracotta and sand color palette" }
  ],
  // [Arabic value, prompt term, English label]
  spaceTypes: [
    ["فيلا", "luxury villa", "Villa"], ["شقة", "apartment", "Apartment"], ["منزل مستقل", "family house", "Detached house"], ["محل تجاري", "retail store", "Shop"],
    ["مطعم أو كافيه", "cafe restaurant", "Restaurant or café"], ["عيادة أو مركز طبي", "medical clinic", "Clinic or medical centre"], ["مكتب", "office", "Office"], ["أخرى", "space", "Other"]
  ],
  rooms: [
    ["الصالة والمعيشة", "living room", "Living room"], ["المطبخ", "kitchen", "Kitchen"], ["غرفة النوم الرئيسية", "master bedroom", "Master bedroom"],
    ["غرف الأطفال", "kids bedroom", "Kids’ rooms"], ["الحمامات", "bathroom", "Bathrooms"], ["المدخل والدرج", "entrance hall and staircase", "Entrance & stairs"],
    ["غرفة الضيوف", "guest majlis sitting room", "Guest room (majlis)"], ["مساحة العرض والاستقبال", "reception and display area", "Reception & display area"], ["كامل المكان", "main space", "The whole place"]
  ],
  // [value, Arabic title, Arabic description, English title, English description]
  services: [
    ["consult", "استشارة", "نحدد معك الاتجاه ونجيب عن أسئلتك", "Consultation", "We set the direction and answer your questions"],
    ["layout", "تقطيع وتوزيع الفراغات", "مخطط توزيع وأثاث للمساحة", "Space planning", "A layout and furniture plan for the space"],
    ["full_interior", "تصميم داخلي كامل", "تصميم شامل لكل الفراغات", "Full interior design", "Complete design for every space"],
    ["renders_only", "مشاهد ثلاثية الأبعاد فقط", "رندر واقعي لتصميم جاهز أو فكرة", "3D renders only", "Realistic renders of a ready design or idea"],
    ["shop_drawings", "مخططات تنفيذية", "لوحات تنفيذ وتفاصيل للمقاول", "Shop drawings", "Construction drawings and details for the contractor"],
    ["full_package", "الباقة الكاملة", "كل ما سبق مع المتابعة حتى التنفيذ", "Full package", "All of the above, with follow-up through construction"]
  ],
  scopes: [["interior", "تصميم داخلي", "Interior design"], ["exterior", "تصميم خارجي وواجهات", "Exterior & facades"], ["landscape", "حدائق ولاندسكيب", "Gardens & landscape"]],
  stages: [
    ["على المخطط، لم يبدأ البناء", "On paper, not built yet"], ["عظم (هيكل خرساني)", "Shell (concrete structure)"], ["تمديدات كهرباء وصحي", "Electrical & plumbing"], ["قصارة", "Plastering"],
    ["بلاط وأرضيات", "Tiles & flooring"], ["تشطيب نهائي ودهان", "Final finishing & paint"], ["مسكون، ونريد تجديده", "Lived in, needs renovation"]
  ],
  countries: [["فلسطين – الضفة الغربية", "Palestine – West Bank"], ["الداخل الفلسطيني", "Palestine 48"], ["القدس", "Jerusalem"], ["غزة", "Gaza"], ["الأردن", "Jordan"], ["السعودية", "Saudi Arabia"], ["الإمارات", "UAE"], ["قطر", "Qatar"], ["الكويت", "Kuwait"], ["عُمان", "Oman"], ["البحرين", "Bahrain"], ["أخرى", "Other"]]
};
