// Design styles guide: plain-language explanations for every visitor.
// work: a project id from projects.js when the picture is one of our own projects.
window.STYLE_GUIDE = [
  {
    id: "modern", ar: "المودرن", en: "Modern",
    tagAr: "نظيف، عملي، بلا زخرفة", tagEn: "Clean, practical, no ornament",
    aboutAr: "تخيّل بيتًا قال لكل شيء زائد: «شكرًا، لا نحتاجك». المودرن يعتمد على خطوط مستقيمة وأسطح ناعمة وأثاث بسيط الشكل، وكل قطعة فيه لها وظيفة واضحة. الجمال هنا يأتي من الترتيب والتوازن، لا من النقوش.",
    aboutEn: "Imagine a home that told everything extra: “thanks, we don’t need you.” Modern design uses straight lines, smooth surfaces and simply shaped furniture, and every piece has a clear job. The beauty comes from order and balance, not ornament.",
    signsAr: ["خطوط مستقيمة وزوايا واضحة", "ألوان محايدة مع لون واحد بارز", "إضاءة مخفية في السقف والجدران"],
    signsEn: ["Straight lines and crisp corners", "Neutral colours with one accent", "Hidden lighting in ceilings and walls"],
    palette: ["#f2f0ec", "#9a958d", "#3b3a38", "#7a5a3c"],
    suitsAr: "من يحب البيت المرتب السهل التنظيف، والعائلات العملية.", suitsEn: "People who love a tidy, easy-to-clean home, and practical families.",
    img: "assets/work/07/01.webp", work: 7
  },
  {
    id: "contemporary", ar: "المعاصر", en: "Contemporary",
    tagAr: "موضة اليوم بلمسة مشرقة", tagEn: "Today’s look, bright and airy",
    aboutAr: "المعاصر هو «ابن هذا الزمن»: يأخذ أحدث ما في عالم التصميم الآن. تراه غالبًا فاتحًا ومشرقًا، فيه رخام أبيض وخطوط إضاءة وقطع أثاث بانحناءات ناعمة. الفرق عن المودرن أن المودرن طراز ثابت، أما المعاصر فيتغيّر مع الموضة.",
    aboutEn: "Contemporary is “the child of now”: it follows what design looks like today. It is usually light and bright, with white marble, linear lights and softly curved furniture. Modern is a fixed style; contemporary changes with the times.",
    signsAr: ["رخام فاتح وأسطح لامعة", "خطوط إضاءة طويلة في السقف", "أثاث بانحناءات ناعمة"],
    signsEn: ["Light marble and glossy surfaces", "Long linear lights in the ceiling", "Softly curved furniture"],
    palette: ["#ffffff", "#e6e3de", "#b9b2a7", "#2e2e2e"],
    suitsAr: "من يحب المساحات المشرقة ويحب أن يواكب الجديد.", suitsEn: "Those who love bright spaces and keeping up with what’s new.",
    img: "assets/work/12/01.webp", work: 12
  },
  {
    id: "minimalism", ar: "المينيماليزم", en: "Minimalism",
    tagAr: "القليل يكفي", tagEn: "Less is enough",
    aboutAr: "المينيماليزم يشبه غرفة رتّبتها قبل ضيوف مهمين ثم أبقيتها هكذا دائمًا. قطع قليلة جدًا، مساحات فارغة مقصودة، وألوان هادئة. الفكرة أن العين ترتاح والعقل يهدأ عندما لا يكون هناك ازدحام.",
    aboutEn: "Minimalism is like a room you tidied for important guests and kept that way forever. Very few pieces, deliberate empty space and calm colours. The idea: your eyes rest and your mind calms down when nothing is crowded.",
    signsAr: ["مساحات فارغة مقصودة", "خزائن بلا مقابض تخفي كل شيء", "لون أو لونان فقط"],
    signsEn: ["Deliberate empty space", "Handle-less cabinets that hide everything", "Only one or two colours"],
    palette: ["#f4f1ec", "#ddd6cb", "#c2b49d", "#8c7a63"],
    suitsAr: "من يتعب من الفوضى ويحب الهدوء والبساطة.", suitsEn: "Anyone tired of clutter who loves calm and simplicity.",
    img: "assets/styles-guide/minimalism.webp"
  },
  {
    id: "quiet_luxury", ar: "المينيمال الفاخر", en: "Minimal luxury",
    tagAr: "فخامة هادئة لا تصرخ", tagEn: "Quiet luxury that never shouts",
    aboutAr: "هو المينيماليزم بعد أن لبس ملابس غالية: نفس البساطة، لكن بخامات فاخرة تشعر بها عندما تلمسها، مثل الخشب الداكن والحجر الطبيعي والقماش السميك. لا ذهب ولا لمعان، الفخامة هنا في جودة الخامة وفي الإضاءة الدافئة.",
    aboutEn: "It’s minimalism dressed in expensive clothes: the same simplicity, but with rich materials you feel when you touch them, like dark wood, natural stone and heavy fabric. No gold, no shine; the luxury is in material quality and warm light.",
    signsAr: ["خشب داكن وحجر طبيعي", "إضاءة دافئة مخفية تصنع الجو", "قطع قليلة لكن كل قطعة مميزة"],
    signsEn: ["Dark wood and natural stone", "Warm hidden light that sets the mood", "Few pieces, each one special"],
    palette: ["#e9e3da", "#a89a88", "#5b5048", "#2b2724"],
    suitsAr: "من يريد بيتًا راقيًا ومريحًا يدوم جماله سنوات.", suitsEn: "Those who want an elegant, comfortable home that stays beautiful for years.",
    img: "assets/work/30/01.webp", work: 30, tall: true
  },
  {
    id: "modern_luxury", ar: "المودرن الفاخر", en: "Modern luxury",
    tagAr: "رخام وذهب وحضور قوي", tagEn: "Marble, brass and presence",
    aboutAr: "إذا كان المينيمال الفاخر يهمس، فالمودرن الفاخر يتكلم بثقة. رخام بعروق واضحة، لمسات نحاسية أو ذهبية، ثريات لافتة وأقمشة مخملية. مناسب للمجالس وغرف الاستقبال التي تريد أن تترك انطباعًا من أول نظرة.",
    aboutEn: "If minimal luxury whispers, modern luxury speaks with confidence: bold-veined marble, brass or gold touches, statement chandeliers and velvet. Perfect for majlis and reception rooms meant to impress at first sight.",
    signsAr: ["رخام بعروق واضحة", "لمسات نحاسية أو ذهبية", "ثريات لافتة وأقمشة مخملية"],
    signsEn: ["Marble with bold veining", "Brass or gold accents", "Statement chandeliers and velvet"],
    palette: ["#efe8dd", "#b08a5b", "#4a3a2c", "#141414"],
    suitsAr: "من يستقبل ضيوفًا كثيرًا ويحب الانطباع القوي.", suitsEn: "Those who host often and love a strong first impression.",
    img: "assets/work/14/01.webp", work: 14
  },
  {
    id: "scandinavian", ar: "الإسكندنافي", en: "Scandinavian",
    tagAr: "دافئ، فاتح، ومريح", tagEn: "Light, warm and cosy",
    aboutAr: "جاء من دول الشمال الباردة مثل السويد والدنمارك، حيث الشمس قليلة، فصار الناس يحبون البيوت البيضاء المضيئة والخشب الفاتح والأقمشة الدافئة. هو بيت عملي ومريح تشعر فيه وكأنك ملتف ببطانية في يوم ماطر.",
    aboutEn: "It comes from cold northern countries like Sweden and Denmark, where sunlight is rare, so people love bright white homes, pale wood and cosy fabrics. Practical and comfortable, like being wrapped in a blanket on a rainy day.",
    signsAr: ["جدران بيضاء وخشب فاتح", "أقمشة صوفية ونباتات خضراء", "أثاث بسيط بأرجل خشبية رفيعة"],
    signsEn: ["White walls and pale wood", "Wool textiles and green plants", "Simple furniture on slim wooden legs"],
    palette: ["#ffffff", "#e8e4dc", "#c9b79a", "#6d7f6a"],
    suitsAr: "العائلات الشابة ومن يحب البيت الدافئ قليل التكلفة.", suitsEn: "Young families and anyone who wants a cosy, budget-friendly home.",
    img: "assets/styles-guide/scandinavian.webp"
  },
  {
    id: "japandi", ar: "الجابندي", en: "Japandi",
    tagAr: "اليابان + إسكندنافيا", tagEn: "Japan meets Scandinavia",
    aboutAr: "اسمه خليط من كلمتين: «جابان» (اليابان) و«سكاندي» (إسكندنافيا). أخذ من اليابان الهدوء والأثاث المنخفض القريب من الأرض، ومن إسكندنافيا الدفء والراحة. النتيجة غرفة تشبه مكانًا للتأمل.",
    aboutEn: "Its name mixes “Japan” and “Scandi”. From Japan it takes calm and low furniture close to the floor; from Scandinavia, warmth and comfort. The result feels like a place to meditate.",
    signsAr: ["أثاث منخفض قريب من الأرض", "خشب وفخار وكتان", "ألوان ترابية هادئة"],
    signsEn: ["Low furniture close to the floor", "Wood, ceramics and linen", "Calm earthy colours"],
    palette: ["#ece6dc", "#c8b9a2", "#7b6a58", "#2f2c29"],
    suitsAr: "من يبحث عن الهدوء والطبيعة داخل البيت.", suitsEn: "Anyone looking for calm and nature at home.",
    img: "assets/styles-guide/japandi.webp"
  },
  {
    id: "neoclassic", ar: "النيوكلاسيك", en: "Neoclassic",
    tagAr: "كلاسيكي بروح عصرية", tagEn: "Classic with a modern soul",
    aboutAr: "النيوكلاسيك هو «الكلاسيكي الجديد»: يحتفظ بأناقة القصور مثل الكرانيش والبراويز على الجدران، لكنه يخفف الزخرفة ويستعمل ألوانًا فاتحة وأثاثًا أبسط. فخم بدون أن يكون ثقيلًا.",
    aboutEn: "Neoclassic means “new classic”: it keeps palace elegance like cornices and wall panels, but tones down the ornament and uses light colours and simpler furniture. Grand without feeling heavy.",
    signsAr: ["براويز وكرانيش على الجدران", "ألوان كريمية وفاتحة", "ثريات أنيقة وأرضيات رخام"],
    signsEn: ["Wall panels and cornices", "Cream and light colours", "Elegant chandeliers and marble floors"],
    palette: ["#f6f1e8", "#e3d6c1", "#b9a27f", "#5c4a36"],
    suitsAr: "من يحب الأناقة الكلاسيكية لكن بلا مبالغة.", suitsEn: "Those who love classic elegance without excess.",
    img: "assets/work/26/01.webp", work: 26, tall: true
  },
  {
    id: "classic", ar: "الكلاسيكي", en: "Classic",
    tagAr: "قصور ونقوش وتاريخ", tagEn: "Palaces, carvings and history",
    aboutAr: "الكلاسيكي مستوحى من قصور أوروبا القديمة: نقوش محفورة، أثاث خشبي منحوت بأرجل منحنية، ستائر ثقيلة وثريات كريستال كبيرة. كل تفصيلة فيه تحكي قصة، وهو يحتاج مساحات واسعة ليظهر جماله.",
    aboutEn: "Classic is inspired by old European palaces: carved ornament, sculpted wooden furniture with curved legs, heavy drapes and big crystal chandeliers. Every detail tells a story, and it needs generous space to shine.",
    signsAr: ["نقوش وزخارف محفورة", "أثاث خشبي منحوت بأرجل منحنية", "ستائر ثقيلة وثريات كريستال"],
    signsEn: ["Carved ornament and mouldings", "Sculpted wood furniture with curved legs", "Heavy drapes and crystal chandeliers"],
    palette: ["#f3ead8", "#c9a96b", "#7a2e2a", "#3a2a1e"],
    suitsAr: "الفلل والقصور ومن يحب الفخامة التقليدية.", suitsEn: "Villas, palaces and lovers of traditional grandeur.",
    img: "assets/styles-guide/classic.webp"
  },
  {
    id: "industrial", ar: "الصناعي", en: "Industrial",
    tagAr: "روح المصنع القديم", tagEn: "The soul of an old factory",
    aboutAr: "تخيّل مصنعًا قديمًا تحوّل إلى بيت جميل. يترك الطوب والخرسانة ظاهرين بدل إخفائهما، ويستعمل الحديد الأسود والجلد والخشب القديم. الأنابيب والأسلاك جزء من الديكور. يناسب المقاهي والمكاتب كثيرًا.",
    aboutEn: "Imagine an old factory turned into a beautiful home. Brick and concrete stay exposed, with black steel, leather and reclaimed wood. Pipes and cables become part of the decor. Great for cafes and offices too.",
    signsAr: ["طوب أو خرسانة ظاهرة", "حديد أسود وجلد بني", "إضاءة بمصابيح مكشوفة"],
    signsEn: ["Exposed brick or concrete", "Black steel and brown leather", "Bare-bulb lighting"],
    palette: ["#d8d4ce", "#8d8a85", "#7b4a31", "#1d1d1d"],
    suitsAr: "الشباب، المقاهي، والمكاتب الإبداعية.", suitsEn: "Young people, cafes and creative offices.",
    img: "assets/styles-guide/industrial.webp"
  },
  {
    id: "boho", ar: "البوهيمي", en: "Boho",
    tagAr: "حر، ملوّن، ومليء بالحكايات", tagEn: "Free, colourful, full of stories",
    aboutAr: "البوهو مثل شخص مسافر جمع أشياء من كل بلد زاره: سجاد منقوش، سلال من القش، نباتات كثيرة، ومخدات بألوان دافئة. لا توجد قواعد صارمة، المهم أن يشعر المكان بالحياة والدفء.",
    aboutEn: "Boho is like a traveller who collected things from every country: patterned rugs, woven baskets, lots of plants and warm-coloured cushions. No strict rules; the space just has to feel alive and warm.",
    signsAr: ["سجاد ومخدات بنقوش وألوان دافئة", "قش وخيزران ومكرميه", "نباتات كثيرة"],
    signsEn: ["Patterned rugs and warm-coloured cushions", "Rattan, wicker and macrame", "Lots of plants"],
    palette: ["#f1e4d0", "#d39b6a", "#a4532f", "#56623f"],
    suitsAr: "أصحاب الروح الفنية ومن يحب الألوان والدفء.", suitsEn: "Artistic souls who love colour and warmth.",
    img: "assets/styles-guide/boho.webp"
  },
  {
    id: "midcentury", ar: "منتصف القرن", en: "Mid-century modern",
    tagAr: "أناقة الخمسينيات", tagEn: "1950s charm",
    aboutAr: "ظهر في خمسينيات وستينيات القرن الماضي، ويشبه أفلام تلك الفترة: أثاث خشبي بأرجل رفيعة مائلة، أشكال منحنية لطيفة، وألوان مثل الأخضر الزيتوني والبرتقالي والخردلي. عصري وقديم في الوقت نفسه.",
    aboutEn: "Born in the 1950s and 60s, it looks like films from that era: wooden furniture on slim angled legs, friendly curves, and colours like olive, orange and mustard. Retro and modern at the same time.",
    signsAr: ["أرجل خشبية رفيعة ومائلة", "خشب الجوز الدافئ", "لمسات أخضر زيتوني وخردلي وبرتقالي"],
    signsEn: ["Slim angled wooden legs", "Warm walnut wood", "Olive, mustard and orange accents"],
    palette: ["#efe6d6", "#c98a2e", "#6b7a3a", "#5a3822"],
    suitsAr: "من يحب الطابع الكلاسيكي المرح والمختلف.", suitsEn: "Those who love a playful, different retro feel.",
    img: "assets/styles-guide/midcentury.webp"
  },
  {
    id: "artdeco", ar: "الآرت ديكو", en: "Art Deco",
    tagAr: "بريق العشرينيات", tagEn: "Roaring-twenties glamour",
    aboutAr: "وُلد في عشرينيات القرن الماضي، زمن الحفلات والسينما الأولى. يعتمد على أشكال هندسية جريئة مثل المراوح والخطوط المتكررة، وعلى الذهب والمخمل والألوان الغنية كالأخضر الزمردي والأزرق الداكن.",
    aboutEn: "Born in the 1920s, the age of parties and early cinema. It uses bold geometric shapes like fans and repeated lines, with gold, velvet and rich colours such as emerald green and deep navy.",
    signsAr: ["أشكال هندسية جريئة ومتكررة", "ذهب ومخمل ومرايا", "ألوان غنية كالزمردي والكحلي"],
    signsEn: ["Bold repeated geometric shapes", "Gold, velvet and mirrors", "Rich colours like emerald and navy"],
    palette: ["#f2e8d5", "#c6a15b", "#1f4d43", "#16213a"],
    suitsAr: "من يحب الفخامة الجريئة والمختلفة.", suitsEn: "Lovers of bold, unusual glamour.",
    img: "assets/styles-guide/artdeco.webp"
  },
  {
    id: "mediterranean", ar: "المتوسطي", en: "Mediterranean",
    tagAr: "شمس البحر وبيوت الجير", tagEn: "Seaside sun and lime-washed walls",
    aboutAr: "مستوحى من بيوت الساحل في اليونان وإسبانيا وجنوب إيطاليا: جدران بيضاء بملمس يدوي، أقواس، خشب طبيعي، فخار، ولمسات أزرق أو تيراكوتا. بيت يشعرك بأنك في إجازة صيفية.",
    aboutEn: "Inspired by coastal homes in Greece, Spain and southern Italy: hand-textured white walls, arches, natural wood, pottery, and touches of blue or terracotta. A home that feels like a summer holiday.",
    signsAr: ["جدران بيضاء بملمس يدوي وأقواس", "خشب طبيعي وفخار وتيراكوتا", "لمسات زرقاء أو زيتونية"],
    signsEn: ["Hand-textured white walls and arches", "Natural wood, pottery and terracotta", "Blue or olive touches"],
    palette: ["#f7f3ec", "#d9c3a3", "#b4643f", "#2f5d8a"],
    suitsAr: "بيوت الصيف والشاليهات ومن يحب الطبيعة والضوء.", suitsEn: "Summer homes, chalets and lovers of light and nature.",
    img: "assets/styles-guide/mediterranean.webp"
  },
  {
    id: "arabic", ar: "العربي المعاصر", en: "Contemporary Arabic",
    tagAr: "تراثنا بلغة اليوم", tagEn: "Our heritage in today’s language",
    aboutAr: "يأخذ من بيوتنا القديمة أجمل ما فيها: الأقواس، المشربيات، النقوش الهندسية والجلسات العربية، ثم يقدّمها بخطوط بسيطة وألوان هادئة. تشعر بالأصالة والدفء، لكن المكان يبقى عصريًا ومريحًا.",
    aboutEn: "It takes the best of our traditional homes, such as arches, mashrabiya screens, geometric patterns and floor seating, and presents them with simple lines and calm colours. Authentic and warm, yet modern and comfortable.",
    signsAr: ["أقواس ومشربيات خشبية", "نقوش هندسية عربية", "جلسات عربية بألوان ترابية"],
    signsEn: ["Arches and wooden mashrabiya", "Arabic geometric patterns", "Floor seating in earthy colours"],
    palette: ["#f3ebde", "#d2b48c", "#8a5a3b", "#3e4a3d"],
    suitsAr: "المجالس وبيوت العائلة ومن يعتز بالهوية.", suitsEn: "Majlis rooms, family homes and anyone proud of their heritage.",
    img: "assets/styles-guide/arabic.webp"
  }
];

// Design tips by space. img: [projectId, imageIndex] from projects.js (our own work).
window.SPACE_TIPS = [
  { id: "living", ar: "غرفة المعيشة", en: "Living room", work: 30, tips: [
    { img: [30, 0], ar: ["اختر نقطة جذب واحدة", "اجعل للغرفة «بطلًا» واحدًا: كنبة مميزة أو جدار تلفاز أو نافذة كبيرة، ورتّب باقي القطع حوله بدل أن تتنافس الأشياء على انتباهك."], en: ["Pick one focal point", "Give the room one “hero”: a statement sofa, a TV wall or a big window, and arrange everything around it instead of letting objects compete."] },
    { img: [30, 7], ar: ["خبّئ الفوضى داخل الجدار", "جدار التلفاز يمكن أن يكون خزانة كاملة بأبواب ناعمة: الأسلاك والأجهزة والألعاب تختفي، ويبقى المشهد نظيفًا."], en: ["Hide clutter inside the wall", "A TV wall can be a full cabinet with flush doors: cables, devices and toys disappear, and the view stays clean."] },
    { img: [30, 9], ar: ["سجادة كبيرة وإضاءة على طبقات", "السجادة يجب أن تدخل تحت الأرجل الأمامية للكنب على الأقل. ونوّع الإضاءة: سقف عام، إضاءة مخفية دافئة، وأباجورة للقراءة."], en: ["A big rug and layered light", "The rug should reach at least under the sofa’s front legs. Mix lighting: general ceiling light, warm hidden strips and a reading lamp."] }
  ]},
  { id: "dining", ar: "السفرة", en: "Dining", work: 30, tips: [
    { img: [30, 3], ar: ["علّق الثريا على الارتفاع الصحيح", "اجعل أسفل الثريا أعلى من سطح الطاولة بحوالي 75 إلى 85 سم، حتى تضيء الطعام ولا تحجب وجوه الجالسين."], en: ["Hang the pendant at the right height", "Keep the bottom of the pendant about 75–85 cm above the tabletop, so it lights the food without blocking faces."] },
    { img: [30, 1], ar: ["اترك مسافة للكراسي", "اترك حوالي 90 سم على الأقل بين حافة الطاولة والجدار أو الأثاث، حتى يتحرك الجالس ويقوم بسهولة."], en: ["Leave room for the chairs", "Leave at least about 90 cm between the table edge and the wall or furniture so people can move and stand up easily."] },
    { img: [30, 4], ar: ["افصل بدون جدران", "إذا كانت السفرة مفتوحة على المعيشة، افصل بينهما بالسجاد أو الإضاءة أو تغيير السقف بدل بناء جدار يضيّق المكان."], en: ["Zone without walls", "If dining opens onto the living room, separate them with rugs, lighting or a ceiling change rather than a wall that shrinks the space."] }
  ]},
  { id: "kitchen", ar: "المطبخ", en: "Kitchen", work: 30, tips: [
    { img: [30, 12], ar: ["مثلث العمل", "الثلاجة والمجلى والموقد هي أكثر ثلاثة أماكن تتحرك بينها. اجعلها قريبة من بعض بدون أن تزدحم، فيصبح الطبخ أسرع وأقل تعبًا."], en: ["The work triangle", "Fridge, sink and hob are where you move most. Keep them close but not cramped, and cooking becomes faster and less tiring."] },
    { img: [30, 14], ar: ["إضاءة تحت الخزائن", "الإضاءة في السقف تصنع ظلّك على سطح العمل. شريط إضاءة تحت الخزائن العلوية يضيء مكان التقطيع مباشرة ويعطي المطبخ جمالًا."], en: ["Light under the cabinets", "Ceiling light casts your shadow on the worktop. A strip under the upper cabinets lights the chopping area directly and looks beautiful."] },
    { img: [30, 16], ar: ["ممر مريح حول الجزيرة", "اترك 100 إلى 120 سم حول الجزيرة أو بين صفّي الخزائن، حتى يعمل شخصان معًا وتفتح الأدراج بدون اصطدام."], en: ["A comfortable aisle", "Leave 100–120 cm around an island or between cabinet runs, so two people can work and drawers open without bumping."] }
  ]},
  { id: "bedroom", ar: "غرفة النوم", en: "Bedroom", work: 30, tips: [
    { img: [30, 2], ar: ["ألوان هادئة وإضاءة جانبية", "غرفة النوم مكان للراحة، فاختر ألوانًا هادئة، وضع إضاءة خافتة بجانب السرير بدل الاعتماد على ضوء السقف القوي."], en: ["Calm colours and bedside light", "The bedroom is for rest: choose calm colours and soft bedside lights instead of relying on a harsh ceiling light."] },
    { img: [30, 22], ar: ["ستائر تعتيم بطبقتين", "ستارة شفافة للنهار وستارة معتمة للنوم. الطبقتان تعطيان خصوصية وتتحكمان بالضوء في أي وقت."], en: ["Two-layer curtains", "A sheer curtain for daytime and a blackout one for sleep. The two layers give privacy and control light at any hour."] },
    { img: [30, 21], ar: ["زاوية صغيرة لك", "ركن تسريحة أو مكتب صغير بجانب النافذة يحوّل الغرفة إلى مساحة شخصية، بشرط أن يبقى بعيدًا عن مدخل الغرفة ومسار الحركة."], en: ["A small corner for you", "A vanity or small desk by the window turns the room into a personal space, as long as it stays clear of the door and walkway."] }
  ]},
  { id: "majlis", ar: "المجلس وغرفة الضيوف", en: "Majlis & reception", work: 30, tips: [
    { img: [30, 23], ar: ["سقف يصنع الانطباع الأول", "في غرف الاستقبال يستطيع السقف أن يكون قطعة فنية: تجويف دائري أو إضاءة مخفية فوق مركز الجلسة يجذب النظر من أول دخول."], en: ["A ceiling that makes the first impression", "In reception rooms the ceiling can be an artwork: a round recess or hidden light above the seating catches the eye on arrival."] },
    { img: [30, 24], ar: ["جلسة تشجّع الحديث", "رتّب الكنب بشكل متقابل أو على شكل حرف U، حتى يرى الضيوف بعضهم ويتحدثون بسهولة، ولا تجعل كل المقاعد تنظر إلى التلفاز."], en: ["Seating that invites talk", "Arrange sofas facing each other or in a U so guests can see each other and talk easily; don’t point every seat at the TV."] },
    { img: [30, 25], ar: ["نباتات ولمسات طبيعية", "شجرة داخلية أو نبتة كبيرة في الزاوية تكسر قسوة الخطوط وتضيف حياة، وتملأ الزوايا الفارغة بأناقة."], en: ["Plants and natural touches", "An indoor tree or a large plant in the corner softens hard lines, adds life and fills empty corners elegantly."] }
  ]},
  { id: "entry", ar: "المدخل والممرات", en: "Entrance & corridors", work: 30, tips: [
    { img: [30, 18], ar: ["مكان للأحذية والمفاتيح", "خزانة مدمجة بمقعد صغير عند المدخل تمنع تكدّس الأحذية والحقائب، وتجعل أول ما يراه الضيف مرتبًا."], en: ["A place for shoes and keys", "A built-in cabinet with a small bench at the door stops shoes and bags piling up, so the first thing guests see is tidy."] },
    { img: [30, 19], ar: ["خامة توجّه الخطوة", "تكسية الجدار بالخشب أو اختلاف الأرضية يرسم الطريق بشكل طبيعي ويقودك داخل البيت بدون لافتات."], en: ["Materials that guide your steps", "Wood cladding or a change in flooring naturally draws the path and leads you into the home without signs."] },
    { img: [30, 26], ar: ["نيش مضاء في نهاية الممر", "الممر الطويل يبدو أقصر وأجمل عندما ينتهي بنيش مضاء أو قطعة فنية، فتصبح نهايته وجهة بدل جدار فارغ."], en: ["A lit niche at the end", "A long corridor feels shorter and nicer when it ends in a lit niche or artwork; the end becomes a destination, not a blank wall."] }
  ]},
  { id: "bathroom", ar: "الحمّام", en: "Bathroom", work: 30, tips: [
    { img: [30, 27], ar: ["زجاج بدل الستارة", "فاصل الدش الزجاجي يجعل الحمّام يبدو أكبر ويسهل تنظيفه، والنيش داخل الجدار يحفظ الشامبو بدل الرفوف البارزة."], en: ["Glass instead of a curtain", "A glass shower screen makes the bathroom feel larger and is easy to clean; a wall niche holds bottles instead of protruding shelves."] },
    { img: [30, 29], ar: ["بلاط كبير وفواصل أقل", "كلما كبر حجم البلاط قلّت الفواصل بينه، فيبدو الحمّام أنظف وأفخم ويصبح تنظيفه أسهل."], en: ["Big tiles, fewer joints", "The bigger the tile, the fewer the grout lines, so the bathroom looks cleaner, more luxurious and is easier to clean."] },
    { img: [30, 32], ar: ["إضاءة دافئة حول المرآة", "الضوء القادم من خلف المرآة أو من جانبيها يضيء الوجه بلا ظلال، ويعطي الحمّام جو السبا بدل الضوء الأبيض القاسي."], en: ["Warm light around the mirror", "Light from behind or beside the mirror lights your face without shadows and gives a spa feel instead of harsh white light."] }
  ]},
  { id: "clinic", ar: "العيادات", en: "Clinics", work: 9, tips: [
    { img: [9, 1], ar: ["انتظار يهدّئ الأعصاب", "المريض يصل متوترًا، فاجعل غرفة الانتظار هادئة: ألوان فاتحة، مقاعد مريحة، نباتات، وإضاءة ناعمة بدل الإضاءة البيضاء الباردة."], en: ["A waiting room that calms nerves", "Patients arrive anxious, so keep waiting rooms calm: light colours, comfortable seats, plants and soft light instead of cold white."] },
    { img: [1, 0], ar: ["الاستقبال يحمل الهوية", "كاونتر الاستقبال أول ما يراه المريض، فضع عليه شعار العيادة وألوانها ليتذكرها الناس وتظهر محترفة."], en: ["Reception carries the identity", "The reception counter is the first thing patients see, so put the clinic’s logo and colours there to look professional and memorable."] },
    { img: [9, 0], ar: ["أسطح سهلة التعقيم", "استعمل أسطحًا ناعمة بلا فواصل كثيرة مثل البورسلان الكبير والسطوح الصلبة، لأن النظافة في العيادة أولوية قبل الجمال."], en: ["Surfaces that are easy to disinfect", "Use smooth surfaces with few joints, like large porcelain and solid surfaces, because hygiene comes before looks in a clinic."] }
  ]},
  { id: "shop", ar: "المحلات التجارية", en: "Shops", work: 28, tips: [
    { img: [19, 0], ar: ["أضئ المنتج لا السقف", "الإضاءة المركّزة على الرفوف وواجهات العرض تجعل المنتج نجم المكان وتدفع الزبون لأن يقترب ويلمس."], en: ["Light the product, not the ceiling", "Focused light on shelves and displays makes the product the star and invites customers to come closer and touch."] },
    { img: [28, 0], ar: ["مسار واضح داخل المحل", "اترك ممرًا واضحًا وضع طاولة عرض في المنتصف، فيتجول الزبون في كل المحل بدل أن يقف عند الباب."], en: ["A clear path through the shop", "Keep a clear aisle with a display table in the middle, so customers walk the whole shop instead of stopping at the door."] },
    { img: [28, 3], ar: ["الواجهة إعلانك المجاني", "الواجهة واللافتة تعمل 24 ساعة. اجعلها واضحة ومضاءة جيدًا ومتناسقة مع هوية المحل من الداخل."], en: ["The facade is your free advert", "The facade and sign work 24 hours a day. Make them clear, well lit and consistent with the brand inside."] }
  ]},
  { id: "cafe", ar: "المقاهي والمطاعم", en: "Cafes & restaurants", work: 20, tips: [
    { img: [20, 3], ar: ["نوّع أماكن الجلوس", "جلسات أرائك للمجموعات، طاولات صغيرة للأزواج، وكراسي بار لمن يريد قهوة سريعة: كل زبون يجد مكانه."], en: ["Mix the seating", "Sofas for groups, small tables for pairs and bar stools for a quick coffee: every customer finds their spot."] },
    { img: [22, 1], ar: ["كاونتر يبيع بنفسه", "اعرض المنتجات بوضوح خلف الكاونتر وأمامه مع إضاءة جيدة، فيشتري الزبون أكثر وهو ينتظر طلبه."], en: ["A counter that sells by itself", "Display products clearly behind and in front of the counter with good light, so customers buy more while they wait."] },
    { img: [20, 0], ar: ["ألوان الهوية في كل زاوية", "كرّر ألوان العلامة في الأثاث والجدران واللافتات، فيصبح المكان «قابلًا للتصوير» ويتذكره الزبائن وينشرونه."], en: ["Brand colours in every corner", "Repeat brand colours in furniture, walls and signage, and the place becomes photogenic, memorable and shared."] }
  ]}
];
