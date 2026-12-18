// Interactive pieces inside each style picture: x/y in % of the image, c = main colour.
window.STYLE_SPOTS = {};
const S = (id, list) => (window.STYLE_SPOTS[id] = list);

S("scandinavian", [
  { x: 52, y: 17, c: "#f4efe6", ar: ["ثريا ورقية كروية", "كرة من الورق الأبيض المضلّع، خفيفة جدًا، تنشر ضوءًا ناعمًا دافئًا بدون إبهار."], en: ["Paper globe pendant", "A ribbed white paper sphere, very light, spreading soft warm light with no glare."] },
  { x: 70, y: 59, c: "#b9b9b6", ar: ["كنبة قماش رمادي فاتح", "خطوط مستقيمة بسيطة، قماش منسوج ناعم، وأرجل خشبية رفيعة ترفعها عن الأرض فتبدو أخف."], en: ["Light-grey fabric sofa", "Simple straight lines, soft woven fabric and slim wooden legs that lift it so it looks lighter."] },
  { x: 47, y: 70, c: "#c9a27a", ar: ["طاولة خشب فاتح بأرجل مائلة", "خشب البلوط الفاتح بسطح بيضاوي وأرجل مخروطية مائلة، من أشهر علامات الإسكندنافي."], en: ["Pale wood table, tapered legs", "Light oak with an oval top and angled tapered legs, a classic Scandinavian signature."] },
  { x: 32, y: 66, c: "#ece4d6", ar: ["بطانية صوف محبوكة", "حبكة صوف سميكة بلون كريمي، تضيف دفئًا وملمسًا يدعو للاسترخاء (هوغا)."], en: ["Chunky knit throw", "Thick cream wool knit that adds warmth and touchable texture (hygge)."] },
  { x: 13, y: 80, c: "#d8c5a3", ar: ["كرسي خشب وفرو", "هيكل خشبي فاتح ومقعد من الحبال المنسوجة، مع فروة بيضاء ناعمة فوقه."], en: ["Wood lounge chair with sheepskin", "A pale wooden frame with a woven cord seat and a soft white sheepskin on top."] },
  { x: 84, y: 36, c: "#6d7f6a", ar: ["نباتات خضراء", "شجرة زيتون في سلة قش ونباتات متدلية على الرفوف: الطبيعة جزء أساسي من البيت الإسكندنافي."], en: ["Green plants", "An olive tree in a woven basket and trailing plants on shelves: nature is central to Scandinavian homes."] },
  { x: 90, y: 82, c: "#efe8dc", ar: ["بوف محبوك", "مقعد أرضي دائري من الحبك الكريمي، عملي وخفيف ويضيف ملمسًا دافئًا."], en: ["Knitted pouf", "A round cream knitted floor seat, practical, light and cosy."] }
]);

S("japandi", [
  { x: 52, y: 22, c: "#f1e6d2", ar: ["فانوس ورقي ياباني", "كرة كبيرة من ورق الأرز على هيكل رفيع، إضاءتها دافئة وهادئة كضوء الشموع."], en: ["Japanese paper lantern", "A large rice-paper sphere on a thin frame, with calm, warm candle-like light."] },
  { x: 7, y: 30, c: "#efe3cc", ar: ["باب شوجي", "باب منزلق من إطار خشبي وورق شفاف، يمرّر الضوء ويحافظ على الخصوصية."], en: ["Shoji screen", "A sliding door of a wooden grid and translucent paper that lets light through while keeping privacy."] },
  { x: 78, y: 30, c: "#a8845a", ar: ["فاصل شرائح خشبية", "شرائح خشب عمودية تفصل المساحات بدون أن تحجب الضوء أو الهواء."], en: ["Wooden slat partition", "Vertical wood slats that divide space without blocking light or air."] },
  { x: 40, y: 62, c: "#e3d6c2", ar: ["كنبة منخفضة على منصة", "جلسة قريبة من الأرض على قاعدة خشبية، بوسائد كتان بلون الشوفان ولمسة فحمية."], en: ["Low platform sofa", "Seating close to the floor on a wooden base, with oatmeal linen cushions and a charcoal accent."] },
  { x: 60, y: 78, c: "#4a3527", ar: ["طاولة خشب داكن منخفضة", "قطعة خشب سميكة بسيطة وقاعدة صندوقية، تعكس هدوء التصميم الياباني."], en: ["Low dark-wood table", "A thick simple slab on block legs, echoing the calm of Japanese design."] },
  { x: 42, y: 68, c: "#6b5d52", ar: ["فخار يدوي وغصن مزهر", "إناء فخاري بملمس خشن وغصن واحد بدل باقة كبيرة: الجمال في البساطة والنقص (وابي سابي)."], en: ["Handmade pottery and a branch", "A rough clay vase holding a single branch instead of a bouquet: beauty in simplicity and imperfection (wabi-sabi)."] },
  { x: 84, y: 40, c: "#7d8c3c", ar: ["شجرة قيقب صغيرة", "نبتة واحدة مختارة بعناية في أصيص حجري، تجلب الطبيعة بلا ازدحام."], en: ["Small maple tree", "A single, carefully chosen plant in a stone pot brings nature without clutter."] },
  { x: 55, y: 88, c: "#b48c58", ar: ["سجادة جوت", "ألياف طبيعية بلون القمح، ملمسها خشن ودافئ وتربط الغرفة بالطبيعة."], en: ["Jute rug", "Natural wheat-coloured fibres with a warm, rough texture that ties the room to nature."] }
]);

S("classic", [
  { x: 51, y: 18, c: "#e8d9a8", ar: ["ثريا كريستال", "ثريا ضخمة متعددة الطبقات بأذرع ذهبية وقطرات كريستال تعكس الضوء في كل اتجاه."], en: ["Crystal chandelier", "A large multi-tier chandelier with gilded arms and crystal drops scattering light everywhere."] },
  { x: 12, y: 25, c: "#c9a24a", ar: ["مرآة بإطار مذهّب", "إطار منحوت بزخارف ملتفة مطلية بالذهب، يوضع عادة فوق المدفأة."], en: ["Gilded mirror", "A carved frame with scrolling ornament finished in gold, usually placed above the fireplace."] },
  { x: 14, y: 60, c: "#efe9df", ar: ["مدفأة رخام منحوت", "رخام أبيض بنقوش محفورة يحيط بالنار، وهي قلب الغرفة الكلاسيكية."], en: ["Carved marble fireplace", "White marble with carved relief around the fire: the heart of a classic room."] },
  { x: 52, y: 56, c: "#efe2c8", ar: ["كنبة منحوتة بقماش الدمشقي", "هيكل خشبي منحوت بأرجل منحنية (كابريول) وقماش دمشقي كريمي بنقوش زهرية."], en: ["Carved damask sofa", "A carved wooden frame on curved cabriole legs, upholstered in cream floral damask."] },
  { x: 88, y: 32, c: "#7a1f26", ar: ["ستائر حرير ثقيلة", "ستائر عنابية من الحرير بطيّات غنية وشراشيب ذهبية تتدلى حتى الأرض."], en: ["Heavy silk drapes", "Burgundy silk with deep folds and gold tassels falling to the floor."] },
  { x: 56, y: 40, c: "#b98d3d", ar: ["براويز وكرانيش مذهّبة", "قوالب جبسية على الجدران والسقف بخطوط ذهبية، تقسّم الجدار إلى لوحات أنيقة."], en: ["Gilded panels and cornices", "Plaster mouldings on walls and ceiling with gold lines, dividing the wall into elegant panels."] },
  { x: 53, y: 79, c: "#e6dccb", ar: ["طاولة رخام بأرجل منحنية", "سطح رخام فاتح على قاعدة خشبية منحوتة بزخارف ذهبية في الوسط."], en: ["Marble table, curved legs", "A light marble top on a carved wooden base with a gilded centre ornament."] },
  { x: 38, y: 90, c: "#7a1f26", ar: ["سجادة فارسية", "سجادة بنقوش زهرية دقيقة وإطار عنابي، تكمل الطابع التاريخي للمكان."], en: ["Persian rug", "A finely patterned floral rug with a burgundy border, completing the historic feel."] }
]);

S("industrial", [
  { x: 23, y: 9, c: "#2a2a2a", ar: ["مجاري تهوية وأنابيب مكشوفة", "بدل إخفائها خلف سقف معلّق، تُترك الأنابيب المعدنية السوداء ظاهرة كجزء من الديكور."], en: ["Exposed ducts and pipes", "Instead of hiding them behind a false ceiling, black metal pipes stay visible as part of the decor."] },
  { x: 72, y: 24, c: "#9a4b32", ar: ["جدار طوب أحمر", "طوب قديم ظاهر بلونه الطبيعي وفواصله، أشهر علامة للطراز الصناعي."], en: ["Red brick wall", "Old exposed brick in its natural colour and joints, the best-known industrial signature."] },
  { x: 52, y: 21, c: "#e7a445", ar: ["مصابيح إديسون مكشوفة", "لمبات بخيوط متوهجة معلّقة بأسلاك سوداء على ارتفاعات مختلفة، بدون أغطية."], en: ["Bare Edison bulbs", "Filament bulbs hanging on black cords at varied heights, with no shades."] },
  { x: 94, y: 35, c: "#1d1d1d", ar: ["نوافذ مصنع بإطار حديد", "نوافذ طويلة بإطارات حديدية سوداء رفيعة مقسّمة لمربعات، تدخل ضوءًا كثيرًا."], en: ["Steel factory windows", "Tall windows with thin black steel frames in a grid, letting in lots of light."] },
  { x: 62, y: 66, c: "#8a4a22", ar: ["كنبة جلد كونياك", "جلد بني دافئ يزداد جمالًا مع الاستعمال، بتصميم عريض ومريح."], en: ["Cognac leather sofa", "Warm brown leather that looks better with age, in a wide, comfortable shape."] },
  { x: 55, y: 82, c: "#6b4a2e", ar: ["طاولة خشب معاد تدويره وحديد", "سطح خشب قديم بعروق واضحة على هيكل حديد أسود ورف سفلي للتخزين."], en: ["Reclaimed wood and steel table", "An old, grainy wood top on a black steel frame with a lower shelf for storage."] },
  { x: 22, y: 40, c: "#2a2a2a", ar: ["رفوف حديد وخشب", "مكتبة مفتوحة بهيكل معدني وألواح خشب، تعرض الكتب والقطع القديمة."], en: ["Steel and wood shelving", "Open shelving with a metal frame and wooden boards, displaying books and vintage pieces."] },
  { x: 80, y: 46, c: "#2e2e2e", ar: ["أباجورة معدنية بذراع", "مصباح أرضي بذراع طويلة وغطاء معدني، مستوحى من مصابيح الورش القديمة."], en: ["Metal arm floor lamp", "A long-arm floor lamp with a metal shade, inspired by old workshop lights."] },
  { x: 30, y: 96, c: "#8d8a85", ar: ["أرضية خرسانة مصقولة", "خرسانة رمادية ناعمة ولامعة، قوية جدًا وسهلة التنظيف."], en: ["Polished concrete floor", "Smooth, glossy grey concrete, very tough and easy to clean."] }
]);

S("boho", [
  { x: 52, y: 13, c: "#c99a5b", ar: ["ثريا من القش المنسوج", "قبة من الخيزران المجدول يمر الضوء من فتحاتها فيرسم ظلالًا دافئة على الجدران."], en: ["Woven rattan pendant", "A braided rattan dome whose gaps let light through, casting warm patterns on the walls."] },
  { x: 44, y: 34, c: "#efe4d0", ar: ["معلّقة مكرميه", "قطعة جدارية من حبال قطنية معقودة يدويًا بأهداب طويلة، لمسة يدوية مميزة."], en: ["Macrame wall hanging", "Hand-knotted cotton cord with long fringes, a signature handmade touch."] },
  { x: 8, y: 50, c: "#c49a5c", ar: ["كرسي الطاووس من الخيزران", "ظهر دائري كبير منسوج كذيل الطاووس، قطعة جريئة تجذب النظر فورًا."], en: ["Rattan peacock chair", "A big round woven back like a peacock’s tail: a bold piece that draws the eye."] },
  { x: 67, y: 55, c: "#a4532f", ar: ["مخدات بنقوش وألوان دافئة", "قماش كليم وطين أفريقي بألوان التيراكوتا والخردلي والصدئي، كل مخدة مختلفة عن الأخرى."], en: ["Patterned warm cushions", "Kilim and mudcloth in terracotta, mustard and rust; no two cushions are alike."] },
  { x: 68, y: 34, c: "#b8874e", ar: ["أطباق قش على الجدار", "سلال وأطباق منسوجة يدويًا معلّقة كلوحات فنية بأحجام مختلفة."], en: ["Woven wall baskets", "Handwoven baskets and plates hung like art in different sizes."] },
  { x: 53, y: 76, c: "#7a5534", ar: ["طاولة خشب محفورة", "طاولة دائرية من خشب داكن بنقوش محفورة يدويًا، مستوحاة من الحِرف الشرقية والمغربية."], en: ["Carved wooden table", "A round dark-wood table with hand-carved patterns inspired by Eastern and Moroccan crafts."] },
  { x: 86, y: 85, c: "#8a4a26", ar: ["بوف جلد مغربي", "مقعد أرضي من الجلد المطرّز بخياطة يدوية، خفيف ويتنقل بسهولة."], en: ["Moroccan leather pouf", "A hand-stitched embroidered leather floor seat, light and easy to move."] },
  { x: 25, y: 90, c: "#a4532f", ar: ["سجاد بطبقات", "أكثر من سجادة بنقوش مختلفة فوق بعضها، فوضى مقصودة تعطي دفئًا وحكاية."], en: ["Layered rugs", "Several patterned rugs on top of each other: deliberate mix that adds warmth and story."] },
  { x: 80, y: 20, c: "#56623f", ar: ["نباتات معلّقة وكثيفة", "مونستيرا ونخيل ونباتات متدلية من السقف: البوهو يحب الخضرة في كل مكان."], en: ["Lush hanging plants", "Monstera, palms and trailing plants from the ceiling: boho loves greenery everywhere."] }
]);

S("midcentury", [
  { x: 52, y: 14, c: "#c9a24a", ar: ["ثريا سبوتنيك", "كرة نحاسية تخرج منها أذرع رفيعة في كل الاتجاهات تنتهي بلمبات، مستوحاة من عصر الفضاء في الخمسينيات."], en: ["Sputnik chandelier", "A brass sphere with thin arms reaching in every direction, inspired by the 1950s space age."] },
  { x: 52, y: 56, c: "#d6a72a", ar: ["كنبة خردلية بأرجل مائلة", "قماش أصفر خردلي بأزرار على الظهر وأرجل خشبية رفيعة مائلة للخارج."], en: ["Mustard sofa on angled legs", "Mustard yellow fabric with a buttoned back on slim, outward-angled wooden legs."] },
  { x: 14, y: 72, c: "#2b2623", ar: ["كرسي استرخاء بخشب منحني", "خشب رقائقي منحني بلون الجوز مع جلد أسود ومسند قدمين، من أشهر قطع تلك الفترة."], en: ["Moulded plywood lounge chair", "Curved walnut plywood with black leather and an ottoman, an icon of the era."] },
  { x: 23, y: 60, c: "#7a4a26", ar: ["بوفيه خشب الجوز", "خزانة منخفضة طويلة بأدراج وأرجل مخروطية، عملية ونظيفة الخطوط."], en: ["Walnut sideboard", "A long low cabinet with drawers on tapered legs, practical and clean-lined."] },
  { x: 72, y: 32, c: "#b8913f", ar: ["أباجورة القوس", "مصباح أرضي بذراع مقوّسة طويلة ورأس نحاسي، يضيء فوق الجلسة بدون ثريا."], en: ["Arc floor lamp", "A floor lamp with a long curved arm and brass head, lighting the seating without a ceiling fixture."] },
  { x: 88, y: 66, c: "#6b7a3a", ar: ["كرسي أخضر زيتوني", "إطار خشبي مكشوف بخطوط بسيطة ومقعد بلون الزيتون، لون مميز لتلك الحقبة."], en: ["Olive green armchair", "An exposed wooden frame with simple lines and an olive seat, a signature colour of the era."] },
  { x: 55, y: 74, c: "#6a3f22", ar: ["طاولة جوز دائرية", "سطح دائري من الجوز على أرجل رفيعة مائلة، بسيط وخفيف الحضور."], en: ["Round walnut table", "A round walnut top on slim splayed legs, simple and light."] },
  { x: 70, y: 87, c: "#c98a2e", ar: ["سجادة بأشكال هندسية", "دوائر ومربعات بالبرتقالي والأخضر المزرق والكريمي، تعكس فن تلك الحقبة."], en: ["Geometric rug", "Circles and blocks in orange, teal and cream, echoing the art of the period."] },
  { x: 5, y: 28, c: "#7a4a26", ar: ["ساعة الشمس على الجدار", "ساعة بأشعة خشبية حولها، قطعة ديكور ريترو مرحة."], en: ["Sunburst wall clock", "A clock with wooden rays around it, a playful retro accent."] }
]);

S("modern", [
  { x: 64, y: 20, c: "#c9a24a", ar: ["ثريا حلقات معلّقة", "حلقات معدنية رفيعة متداخلة بكرة ضوء واحدة: قطعة فنية بخطوط بسيطة."], en: ["Floating ring pendant", "Thin interlocking metal rings around a single light: an artwork made of simple lines."] },
  { x: 40, y: 27, c: "#1d1d1d", ar: ["سبوتات مغناطيسية خطية", "مسارات إضاءة سوداء رفيعة في السقف، تضيء بدقة وتعطي إحساسًا تقنيًا نظيفًا."], en: ["Linear track lights", "Thin black lighting tracks in the ceiling, precise and clean."] },
  { x: 78, y: 37, c: "#5a3a22", ar: ["تكسية شرائح خشبية مع إضاءة", "شرائح خشب عمودية مع خط إضاءة مخفي، تضيف دفئًا للجدار الأبيض."], en: ["Wood slats with hidden light", "Vertical wood slats with a concealed light line add warmth to the white wall."] },
  { x: 33, y: 78, c: "#9a958d", ar: ["كنب زاوية رمادي", "جلسة طويلة بقماش رمادي بسيط ومخدات بلون زيتوني واحد كلون بارز."], en: ["Grey modular sofa", "A long sofa in plain grey fabric with olive cushions as the single accent colour."] },
  { x: 51, y: 77, c: "#7a5a3c", ar: ["طاولة خشب بحواف دائرية", "سطح جوز سميك بزوايا منحنية ناعمة، بلا زخرفة."], en: ["Rounded wood table", "A thick walnut top with softly rounded corners and no ornament."] },
  { x: 11, y: 22, c: "#f2f0ec", ar: ["خطوط إضاءة مخفية", "إضاءة LED تتبع حواف الجدران والسقف، فتصنع جوًا دافئًا بدون ثريات كثيرة."], en: ["Hidden light lines", "LED strips following wall and ceiling edges create warmth without many fixtures."] }
]);

S("contemporary", [
  { x: 52, y: 34, c: "#c9a24a", ar: ["ثريا حلقات LED", "حلقات مضيئة متداخلة بإطار ذهبي، شكل عصري يجمع الضوء والنحت."], en: ["LED ring chandelier", "Interlocking glowing rings in a gold frame: modern sculpture and light in one."] },
  { x: 86, y: 45, c: "#e6e3de", ar: ["جدار رخام بعروق رمادية", "رخام أبيض بعروق داكنة خلف التلفاز، يجعل الجدار نقطة الجذب."], en: ["Veined marble wall", "White marble with dark veins behind the TV turns the wall into the focal point."] },
  { x: 48, y: 13, c: "#1d1d1d", ar: ["خطوط إضاءة في السقف", "خطوط سوداء مضيئة ترسم أشكالًا هندسية في السقف بدل الثريات التقليدية."], en: ["Ceiling light lines", "Glowing black lines draw geometric shapes across the ceiling instead of classic fixtures."] },
  { x: 54, y: 82, c: "#b9b2a7", ar: ["طاولات رخام دائرية", "طاولات بأسطح رخام وحواف ذهبية بأشكال منحنية، أنيقة وحديثة."], en: ["Round marble tables", "Curved marble-topped tables with gold rims, elegant and current."] },
  { x: 24, y: 80, c: "#ece9e4", ar: ["كنبة بيضاء ناعمة", "قماش أبيض مريح بخطوط بسيطة، يعكس الضوء ويوسّع الإحساس بالمكان."], en: ["Soft white sofa", "Comfortable white fabric with simple lines that reflects light and opens up the room."] },
  { x: 5, y: 42, c: "#a8774a", ar: ["أعمدة مكسوة بشرائح خشب", "شرائح خشب منحنية بجانب الرخام الأبيض، تجمع الدفء مع الإشراق."], en: ["Wood-slat columns", "Curved wood slats beside white marble, mixing warmth with brightness."] }
]);

S("quiet_luxury", [
  { x: 33, y: 63, c: "#e9e3da", ar: ["كنبة دائرية من أسطوانات", "كنبة منحنية بقماش بوكليه فاتح، قاعدتها أسطوانات ناعمة: قطعة نحتية بدل كنبة عادية."], en: ["Curved cylinder sofa", "A curved sofa in light bouclé resting on soft cylinders: a sculptural piece, not just a sofa."] },
  { x: 67, y: 70, c: "#2b2724", ar: ["طاولات قهوة داكنة بطبقتين", "طاولتان دائريتان بارتفاعين مختلفين بلون الإسبريسو، تتباينان مع الكنبة الفاتحة."], en: ["Two-tier dark coffee tables", "Two round espresso tables at different heights, contrasting with the pale sofa."] },
  { x: 59, y: 47, c: "#f4efe6", ar: ["أباجورة نحتية", "مصباح أرضي بغطاء مائل كبير، ينشر ضوءًا ناعمًا ويعمل كقطعة فنية."], en: ["Sculptural floor lamp", "A floor lamp with a large tilted shade, giving soft light and doubling as art."] },
  { x: 33, y: 22, c: "#1d1d1d", ar: ["خط إضاءة مخفي في السقف", "شق رفيع في السقف بإضاءة مدمجة، يرسم الخطوط بهدوء بدون ثريات."], en: ["Recessed ceiling light line", "A thin recessed slot of light in the ceiling, drawing lines quietly without fixtures."] },
  { x: 47, y: 38, c: "#efebe4", ar: ["خزائن جدارية بلا مقابض", "ألواح ناعمة من الأرض للسقف تخفي التخزين بالكامل، مع خط ضوء عمودي على الحافة."], en: ["Handle-less wall cabinets", "Smooth floor-to-ceiling panels that fully hide storage, with a vertical light line at the edge."] },
  { x: 80, y: 45, c: "#d7d0c4", ar: ["ستائر كتان بطبقتين", "ستائر شفافة طويلة من السقف للأرض، تنعّم الضوء الطبيعي وتطيل الجدار."], en: ["Two-layer linen curtains", "Tall sheer curtains from ceiling to floor soften daylight and lengthen the wall."] },
  { x: 55, y: 85, c: "#a89a88", ar: ["سجادة عضوية الشكل", "سجادة بحواف منحنية حرة بملمس منسوج، تحدد الجلسة بنعومة."], en: ["Organic-shaped rug", "A free-form curved rug with woven texture, gently defining the seating."] }
]);

S("modern_luxury", [
  { x: 76, y: 40, c: "#141414", ar: ["جدار رخام أسود بعروق ذهبية", "رخام داكن بعروق فاتحة لامعة، تفصله خطوط نحاسية رفيعة: فخامة واضحة من أول نظرة."], en: ["Black marble with gold veins", "Dark marble with bright veins, divided by thin brass lines: luxury at first glance."] },
  { x: 60, y: 10, c: "#c6a15b", ar: ["ثريا كريستال دائرية", "حلقتان من الكريستال بإطار ذهبي على مستويين، تتلألأ فوق الجلسة."], en: ["Round crystal chandelier", "Two tiers of crystal rings in a gold frame, sparkling above the seating."] },
  { x: 20, y: 40, c: "#7a5235", ar: ["تكسية خشب بنقشة متعرجة", "ألواح خشب جوز مركبة بشكل مائل، مع خطوط نحاسية تفصل بين الأقسام."], en: ["Chevron wood panelling", "Walnut panels laid on the diagonal, with brass strips between sections."] },
  { x: 68, y: 70, c: "#6e6259", ar: ["كنبة مخمل منحنية", "قماش مخمل بلون الموكا بشكل منحني طويل وقاعدة نحاسية رفيعة."], en: ["Curved velvet sofa", "Mocha velvet in a long curve on a slim brass base."] },
  { x: 8, y: 82, c: "#33402c", ar: ["كراسي مخمل أخضر", "مقاعد دائرية بمخمل أخضر داكن، تضيف لونًا غنيًا يكسر الدرجات البنية."], en: ["Green velvet armchairs", "Round seats in deep green velvet add a rich colour against the browns."] },
  { x: 44, y: 83, c: "#d8cdbd", ar: ["سجادة دوائر محفورة", "سجادة بنقشة دوائر محفورة في نفس اللون، فخامة هادئة بالملمس."], en: ["Carved circle rug", "A tone-on-tone rug with carved circles: quiet luxury through texture."] },
  { x: 8, y: 22, c: "#f0c27a", ar: ["سقف بإضاءة مخفية", "سقف معلّق بحواف تشع ضوءًا دافئًا، يضاعف إحساس الارتفاع والفخامة."], en: ["Coved ceiling light", "A dropped ceiling with glowing edges that adds height and glamour."] }
]);

S("neoclassic", [
  { x: 32, y: 3, c: "#f6f1e8", ar: ["زخارف جبسية في السقف", "نقوش ملتفة وكرانيش ناعمة في السقف، لكن بلون واحد هادئ بدل الذهب."], en: ["Plaster ceiling ornament", "Scrolled ornament and soft cornices on the ceiling, in one calm colour instead of gold."] },
  { x: 20, y: 31, c: "#efe7d8", ar: ["خزائن ببراويز وزجاج", "أبواب ببراويز كلاسيكية وواجهات زجاجية مقسّمة، أناقة القصور بخطوط أبسط."], en: ["Panelled glass-front cabinets", "Classic framed doors and divided glass fronts: palace elegance with simpler lines."] },
  { x: 50, y: 38, c: "#ffffff", ar: ["ثريا كرات زجاجية", "عقد من كرات زجاجية بيضاء معلّق بأسلاك رفيعة، لمسة عصرية داخل إطار كلاسيكي."], en: ["Glass globe chandelier", "A string of white glass globes on thin rods, a modern touch in a classic setting."] },
  { x: 55, y: 68, c: "#d9cbb6", ar: ["جزيرة رخام بعروق دافئة", "قطعة رخام واحدة متصلة بعروق بيج ورمادية، تغطي الجزيرة من أعلاها إلى الأرض."], en: ["Waterfall marble island", "A single continuous slab with warm beige and grey veins, running down to the floor."] },
  { x: 36, y: 66, c: "#8a7560", ar: ["كراسي بار مخملية", "كراسي منحنية بقماش بلون الموكا وأرجل معدنية داكنة، مريحة وأنيقة."], en: ["Velvet bar stools", "Curved stools in mocha fabric on dark metal legs, comfortable and elegant."] },
  { x: 40, y: 92, c: "#e3d6c1", ar: ["أرضية رخام كبيرة", "بلاطات رخام كبيرة لامعة بعروق ناعمة، تعكس الضوء وتوسّع المكان."], en: ["Large marble floor", "Large glossy marble tiles with soft veining reflect light and widen the room."] }
]);

S("artdeco", [
  { x: 50, y: 10, c: "#c6a15b", ar: ["ثريا زجاج مضلّع بطبقات", "أسطوانات زجاجية مضلّعة على طبقات متدرجة بإطار ذهبي، شكل هندسي يذكّر بناطحات السحاب."], en: ["Tiered fluted-glass chandelier", "Fluted glass cylinders in stepped tiers on a gold frame, geometric like a skyscraper."] },
  { x: 50, y: 36, c: "#c6a15b", ar: ["مرآة الشمس الذهبية", "مرآة دائرية تحيط بها أشعة ذهبية رفيعة، من أشهر رموز الآرت ديكو."], en: ["Gold sunburst mirror", "A round mirror ringed by thin gold rays, one of Art Deco’s best-known symbols."] },
  { x: 24, y: 25, c: "#c6a15b", ar: ["زخارف المروحة الذهبية", "خطوط ذهبية على شكل مروحة مفتوحة فوق جدار كحلي لامع، تكرار هندسي جريء."], en: ["Gold fan motifs", "Gold lines shaped like an open fan on glossy navy walls: bold geometric repetition."] },
  { x: 55, y: 62, c: "#1f4d43", ar: ["كنبة مخمل زمردي مضلّعة", "مخمل أخضر غني بخطوط عمودية محشوة (تضليع) وظهر منحني ناعم."], en: ["Channel-tufted emerald sofa", "Rich green velvet with vertical channel tufting and a softly curved back."] },
  { x: 16, y: 70, c: "#d9a59a", ar: ["كرسي الصدفة الوردي", "كرسي مخمل بلون وردي هادئ بظهر على شكل صدفة مضلّعة وأرجل ذهبية."], en: ["Pink shell armchair", "Blush velvet chair with a scalloped shell back on gold legs."] },
  { x: 52, y: 80, c: "#c6a15b", ar: ["طاولة رخام بقاعدة نحاسية", "سطح رخام أسود بعروق بيضاء على أسطوانة نحاسية لامعة."], en: ["Marble table on a brass drum", "A black veined marble top on a shiny brass cylinder."] },
  { x: 70, y: 93, c: "#16213a", ar: ["أرضية رخام شطرنجية", "بلاطات رخام أبيض وأسود بترتيب قطري، تعطي حركة وفخامة."], en: ["Checkered marble floor", "Black and white marble laid on the diagonal for movement and glamour."] },
  { x: 90, y: 68, c: "#141414", ar: ["كونسول أسود لامع", "خزانة لاكيه سوداء بزخارف ذهبية هندسية وأرجل نحاسية رفيعة."], en: ["Black lacquer console", "A glossy black cabinet with geometric gold inlays on slim brass legs."] },
  { x: 32, y: 34, c: "#f0c27a", ar: ["أباليك زجاجية طولية", "مصابيح جدارية أسطوانية من الزجاج المضلّع، ضوؤها دافئ كحفلات العشرينيات."], en: ["Fluted glass sconces", "Cylindrical fluted-glass wall lights with a warm 1920s party glow."] }
]);

S("mediterranean", [
  { x: 60, y: 5, c: "#5c3d24", ar: ["جسور خشبية مكشوفة", "عوارض خشب داكن قديم في السقف، تضيف دفئًا وطابعًا ريفيًا أصيلًا."], en: ["Exposed wooden beams", "Old dark timber beams across the ceiling add warmth and rustic character."] },
  { x: 51, y: 20, c: "#c99a5b", ar: ["ثريا قش منسوجة", "قبة كبيرة من الخيزران تنشر ضوءًا ذهبيًا وتنسجم مع الخشب والفخار."], en: ["Woven rattan pendant", "A large rattan dome giving golden light that matches the wood and clay."] },
  { x: 75, y: 30, c: "#f7f3ec", ar: ["قوس مفتوح على البحر", "فتحة مقوّسة واسعة بجدران جيرية بيضاء، تُدخل ضوء الشمس ومنظر الشاطئ."], en: ["Arch open to the sea", "A wide arched opening in white lime walls brings in sun and the seaside view."] },
  { x: 4, y: 28, c: "#2f5d8a", ar: ["بلاط سيراميك أزرق", "بلاطات مرسومة يدويًا بالأزرق والأبيض، من أشهر لمسات الطراز المتوسطي."], en: ["Blue ceramic tiles", "Hand-painted blue and white tiles, a classic Mediterranean touch."] },
  { x: 25, y: 60, c: "#f4efe6", ar: ["جلسة مبنية بالجص", "كنبة مبنية في الجدار ومغطاة بالجير الأبيض، بوسائد كتان مخططة بالأزرق."], en: ["Built-in plaster bench", "A bench built into the wall in white lime plaster, with blue striped linen cushions."] },
  { x: 56, y: 75, c: "#7a5a3c", ar: ["طاولة خشب ريفية", "خشب صلب سميك بملمس طبيعي وعلامات قدم واضحة."], en: ["Rustic wooden table", "Thick solid wood with natural texture and visible age."] },
  { x: 96, y: 66, c: "#b4643f", ar: ["جرار فخار وزيتون", "جرار تيراكوتا كبيرة بأغصان زيتون، تجلب روح الحقول المتوسطية للداخل."], en: ["Terracotta jars and olive", "Large terracotta jars with olive branches bring the Mediterranean countryside indoors."] },
  { x: 82, y: 62, c: "#a8844f", ar: ["كراسي خشب ومقاعد من القش", "كراسي خشبية بسيطة بمقاعد مجدولة من الحبال الطبيعية."], en: ["Rush-seat wooden chairs", "Simple wooden chairs with seats woven from natural rush."] },
  { x: 33, y: 96, c: "#b4643f", ar: ["أرضية تيراكوتا", "بلاط طيني أحمر دافئ، يبقى باردًا في الصيف ويزداد جمالًا مع الزمن."], en: ["Terracotta floor", "Warm red clay tiles that stay cool in summer and age beautifully."] }
]);

S("arabic", [
  { x: 12, y: 25, c: "#8a5a3b", ar: ["مشربية خشبية", "حاجز من الخشب المخرّم بنقش هندسي عربي، يمرّر الضوء والهواء ويحفظ الخصوصية."], en: ["Wooden mashrabiya", "A pierced wooden screen with Arabic geometric lattice that lets light and air through while keeping privacy."] },
  { x: 46, y: 32, c: "#d9c4a5", ar: ["جدار حجر بنقش النجمة", "لوح حجري فاتح محفور بنجوم هندسية إسلامية، مع إضاءة مخفية تبرز الظلال."], en: ["Star-pattern stone wall", "A pale stone panel carved with Islamic geometric stars, with hidden light bringing out the shadows."] },
  { x: 55, y: 13, c: "#b98d3d", ar: ["فانوس نحاس مخرّم", "فانوس نحاسي بثقوب مزخرفة يرسم نقوشًا من الضوء على الجدران والسقف."], en: ["Pierced brass lantern", "A brass lantern with decorative cut-outs that casts patterns of light on walls and ceiling."] },
  { x: 74, y: 28, c: "#f0d9b0", ar: ["نيش بقوس مدبّب", "تجويف في الجدار على شكل قوس عربي مضاء من الداخل، تُعرض فيه الدلة والفناجين."], en: ["Pointed-arch niche", "A wall recess shaped like an Arabic arch, lit from within, displaying the coffee pot and cups."] },
  { x: 71, y: 44, c: "#b98d3d", ar: ["دلة القهوة العربية", "دلة نحاسية بمنقارها المميز، رمز الضيافة والكرم في المجلس."], en: ["Arabic coffee dallah", "A brass coffee pot with its distinctive spout, the symbol of hospitality in the majlis."] },
  { x: 40, y: 64, c: "#d2b48c", ar: ["جلسة عربية على شكل L", "كنب منخفض متصل بقماش كتان رملي ومساند أسطوانية (مراكي) بشراشيب."], en: ["L-shaped majlis seating", "Low continuous seating in sand linen with cylindrical bolsters and tassels."] },
  { x: 58, y: 77, c: "#c6a15b", ar: ["طاولة صينية نحاسية", "طاولة دائرية من النحاس المنقوش يدويًا، تقدَّم عليها القهوة والتمر."], en: ["Brass tray table", "A round hand-engraved brass table where coffee and dates are served."] },
  { x: 82, y: 54, c: "#3e4a3d", ar: ["مخدات بنقوش وزيتوني", "مخدات بنقوش هندسية ترابية مع لون زيتوني يربط المكان بالطبيعة."], en: ["Patterned and olive cushions", "Earthy geometric cushions with olive accents that tie the room to nature."] },
  { x: 35, y: 90, c: "#8a3b2a", ar: ["سجادة منسوجة يدويًا", "سجادة بنقوش تقليدية وألوان ترابية دافئة، تكمل روح المجلس."], en: ["Hand-woven rug", "A rug with traditional patterns in warm earthy tones, completing the majlis feel."] }
]);

S("minimalism", [
  { x: 48, y: 10, c: "#f4e6cf", ar: ["خط إضاءة مدفون في السقف", "شق ضوئي رفيع واحد بدل الثريات، يضيء المكان بهدوء ويختفي عند إطفائه."], en: ["Recessed ceiling light line", "One thin slot of light instead of fixtures; it lights the room quietly and disappears when off."] },
  { x: 7, y: 30, c: "#efe7da", ar: ["خزائن بلا مقابض", "ألواح ناعمة من الأرض للسقف بلون الجدار، تخفي كل الأغراض فلا يبقى شيء ظاهر."], en: ["Handle-less cabinets", "Smooth floor-to-ceiling panels in the wall colour hide everything, so nothing is on show."] },
  { x: 72, y: 58, c: "#eee6da", ar: ["كنبة بوكليه منخفضة", "كنبة طويلة منحنية بقماش البوكليه الناعم بلون الأوف وايت، قطعة واحدة تكفي."], en: ["Low bouclé sofa", "A long, softly curved sofa in off-white bouclé: one piece is enough."] },
  { x: 55, y: 75, c: "#d8c3a3", ar: ["طاولة كتلة من الترافرتين", "حجر طبيعي بمسام دقيقة على شكل كتلة بسيطة، بلا أرجل ولا زخرفة."], en: ["Travertine block table", "Natural stone with fine pores, shaped as a plain block with no legs or ornament."] },
  { x: 57, y: 50, c: "#c8ab88", ar: ["مزهرية واحدة بغصن جاف", "قطعة فخار واحدة بشكل نحتي بدل مجموعة إكسسوارات: القليل يلفت النظر أكثر."], en: ["One vase, one branch", "A single sculptural ceramic piece instead of many accessories: less draws more attention."] },
  { x: 86, y: 35, c: "#f2ebe0", ar: ["ستارة شفافة طويلة", "قماش خفيف من السقف للأرض يليّن ضوء الشمس ويترك الجدار نظيفًا."], en: ["Tall sheer curtain", "Light fabric from ceiling to floor softens sunlight and keeps the wall clean."] },
  { x: 25, y: 85, c: "#d6b98f", ar: ["مساحة فارغة مقصودة", "الأرض الواسعة الخالية جزء من التصميم: تمنح العين راحة والمكان هدوءًا."], en: ["Deliberate empty space", "The wide, empty floor is part of the design, giving the eye rest and the room calm."] }
]);
