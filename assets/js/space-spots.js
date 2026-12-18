// Interactive pieces for commercial, exterior and landscape pictures (x/y in %).
window.SPACE_SPOTS = {};
const SS = (id, list) => (window.SPACE_SPOTS[id] = list);

SS("dental", [
  { x: 50, y: 72, c: "#c9cbcc", ar: ["كرسي أسنان بألوان هادئة", "كرسي أبيض ورمادي ناعم بدل الألوان الصارخة، شكله الانسيابي يقلل رهبة المريض."], en: ["Calm-coloured dental chair", "White and soft grey instead of loud colours; its flowing shape eases patient anxiety."] },
  { x: 50, y: 34, c: "#f2f2f0", ar: ["إضاءة العلاج فوق الكرسي", "ضوء قوي ومركّز للطبيب فقط، بينما تبقى إضاءة الغرفة ناعمة ومخفية."], en: ["Treatment light over the chair", "Strong focused light for the dentist only, while room lighting stays soft and hidden."] },
  { x: 20, y: 76, c: "#f4f3f0", ar: ["خزائن بلا مقابض", "أسطح بيضاء ناعمة بلا فواصل تخفي الأدوات وتسهّل التعقيم."], en: ["Handle-less cabinets", "Smooth seamless white surfaces hide instruments and make disinfection easy."] },
  { x: 35, y: 40, c: "#c9a27a", ar: ["جدار شرائح خشب فاتح", "لمسة خشب دافئة تكسر برودة العيادة وتجعلها أقرب للبيت."], en: ["Light oak slat wall", "A warm wood touch that breaks the clinical chill and feels more like home."] },
  { x: 84, y: 40, c: "#dfe9df", ar: ["نافذة كبيرة على الخضرة", "منظر الأشجار والضوء الطبيعي يهدّئ المريض أثناء العلاج."], en: ["Large window to greenery", "A view of trees and daylight calms patients during treatment."] },
  { x: 66, y: 40, c: "#1d1d1d", ar: ["شاشة للمريض", "يعرض عليها الطبيب صور الأشعة والخطة، أو محتوى يشتت انتباه المريض عن الخوف."], en: ["Patient screen", "Shows X-rays and the treatment plan, or calming content to distract from fear."] }
]);

SS("general", [
  { x: 50, y: 70, c: "#efe8e2", ar: ["جلسات انتظار مريحة ومتباعدة", "كنب ناعم بخطوط منحنية بدل كراسي الحديد المتلاصقة، فيشعر المريض كأنه في صالة ضيافة."], en: ["Comfortable, spaced waiting seats", "Soft curved sofas instead of rows of metal chairs, so patients feel like guests."] },
  { x: 48, y: 47, c: "#e9e5df", ar: ["جدار حجر بملمس وإضاءة مخفية", "ألواح حجر محفورة تفصلها شرائح خشبية، تُضاء من الأعلى فتعطي عمقًا وهدوءًا."], en: ["Textured stone wall with hidden light", "Carved stone panels divided by wood strips and lit from above for depth and calm."] },
  { x: 47, y: 25, c: "#c9a27a", ar: ["ثريات دائرية بإطار خشبي", "إضاءة ناعمة منتشرة بدل اللمبات البيضاء القاسية المعتادة في العيادات."], en: ["Round wood-rimmed pendants", "Soft diffused light instead of the harsh white tubes common in clinics."] },
  { x: 27, y: 55, c: "#6d7f6a", ar: ["نباتات وأشجار داخلية", "الخضرة تقلل التوتر وتكسر الطابع الطبي للمكان."], en: ["Indoor plants and trees", "Greenery lowers stress and softens the medical feel."] },
  { x: 30, y: 85, c: "#e3e1dc", ar: ["أرضية بورسلان كبيرة", "بلاطات كبيرة بفواصل قليلة، سهلة التنظيف والتعقيم يوميًا."], en: ["Large porcelain floor", "Big tiles with few joints, easy to clean and disinfect daily."] },
  { x: 86, y: 45, c: "#d6a59a", ar: ["لمسة لون وردي دافئ", "مقاعد بلون وردي ترابي تضيف دفئًا وهوية دون أن تكون صاخبة."], en: ["Warm blush accent", "Dusty-pink seats add warmth and identity without being loud."] }
]);

SS("clothing", [
  { x: 48, y: 78, c: "#d8392b", ar: ["طاولة عرض مركزية بلون الهوية", "طاولة حمراء بطبقات في منتصف المحل، أول ما يراه الزبون ويقوده للداخل."], en: ["Central display in brand colour", "A tiered red table in the middle of the store: the first thing customers see, drawing them in."] },
  { x: 50, y: 20, c: "#f6efe2", ar: ["حلقات إضاءة معلّقة", "دوائر ضوئية متكررة في سقف أسود، تعطي إحساسًا رياضيًا وتجذب النظر للعمق."], en: ["Suspended light rings", "Repeated rings of light on a black ceiling add sporty energy and pull the eye deeper."] },
  { x: 12, y: 50, c: "#a0744f", ar: ["ملابس معلّقة حسب الفئة", "كل جدار لفئة واحدة بترتيب الألوان، فيجد الزبون ما يريده بسرعة."], en: ["Garments grouped by category", "Each wall holds one category arranged by colour, so shoppers find things fast."] },
  { x: 85, y: 55, c: "#ffffff", ar: ["جدار أحذية مضاء", "رفوف رفيعة بإضاءة خلفية تجعل كل حذاء كأنه قطعة معروضة في متحف."], en: ["Lit shoe wall", "Slim backlit shelves make every shoe look like a museum piece."] },
  { x: 44, y: 46, c: "#5a5a58", ar: ["باب غرف القياس في العمق", "وضع غرف القياس في نهاية المحل يجعل الزبون يمر على كل المعروضات."], en: ["Fitting rooms at the back", "Placing fitting rooms at the far end makes shoppers pass every display."] },
  { x: 60, y: 92, c: "#6b6b69", ar: ["أرضية حجر رمادي داكن", "تتحمل الحركة الكثيفة وتبرز ألوان المنتجات."], en: ["Dark grey stone floor", "Handles heavy footfall and makes product colours stand out."] }
]);

SS("cafe", [
  { x: 49, y: 65, c: "#c6a15b", ar: ["طاولة عرض دائرية للقهوة", "مرطبانات القهوة على طبقات فوق قاعدة مضلّعة بحافة ذهبية، تغري الزبون من المدخل."], en: ["Round coffee display", "Tiered coffee jars on a fluted base with a gold rim tempt customers from the door."] },
  { x: 69, y: 50, c: "#b87333", ar: ["آلة التحميص خلف الزجاج", "يرى الزبون القهوة تُحمّص أمامه، فتصبح عملية التحميص جزءًا من التجربة والثقة."], en: ["Roaster behind glass", "Customers watch the coffee being roasted, making the process part of the experience and trust."] },
  { x: 17, y: 48, c: "#5b3a8c", ar: ["رفوف عرض بإضاءة خلفية", "رفوف بيضاء مضاءة داخل إطار خشبي منحني، تجعل المنتجات الملونة واضحة."], en: ["Backlit display shelves", "Lit white shelves in a curved wood frame make colourful products stand out."] },
  { x: 81, y: 50, c: "#7a5235", ar: ["أعمدة مكسوة بالخشب", "تكسية خشب الجوز تضيف دفئًا يناسب رائحة القهوة."], en: ["Wood-clad columns", "Walnut cladding adds warmth that suits the smell of coffee."] },
  { x: 40, y: 88, c: "#efefed", ar: ["أرضية رخام أبيض", "رخام بعروق رمادية يعكس الضوء ويعطي فخامة ونظافة."], en: ["White marble floor", "Grey-veined marble reflects light and feels clean and premium."] },
  { x: 30, y: 30, c: "#1d1d1d", ar: ["إضاءة مسارات في السقف", "سبوتات على مسار يمكن توجيهها نحو المنتجات عند تغيير الترتيب."], en: ["Ceiling track lights", "Adjustable spots on a track can be re-aimed whenever displays change."] }
]);

SS("sweets", [
  { x: 40, y: 13, c: "#1f6b3a", ar: ["شعار كبير على الجدار", "شعار المحل بألوانه الأخضر والبرتقالي في مكان واضح، يظهر في كل صورة يلتقطها الزبائن."], en: ["Large wall logo", "The brand logo in its green and orange, placed to appear in every customer photo."] },
  { x: 25, y: 70, c: "#1f6b3a", ar: ["كنبة دائرية بلون الهوية", "جلسة منحنية كبيرة بالأخضر تجمع العائلات والأصدقاء، وتكرر ألوان العلامة."], en: ["Curved sofa in brand colour", "A large green curved sofa gathers families and friends and repeats the brand colours."] },
  { x: 76, y: 80, c: "#e07a3f", ar: ["كرسي برتقالي كلمسة مكمّلة", "اللون الثاني في الهوية يظهر في كرسي ومخدات، فيبقى المكان مرحًا ومتناسقًا."], en: ["Orange accent chair", "The second brand colour appears in a chair and cushions, keeping it playful yet coordinated."] },
  { x: 68, y: 25, c: "#4caf50", ar: ["إضاءة على شكل حرف الشعار", "ثريات معلّقة بشكل حرف من اسم المحل، تفصيلة ذكية تجعل الهوية جزءًا من الديكور."], en: ["Pendants shaped like the logo letter", "Pendants shaped like a letter of the brand name: a clever detail that makes identity part of the decor."] },
  { x: 50, y: 60, c: "#f2f2f0", ar: ["طاولة رخام بحواف دائرية", "سطح رخامي سهل التنظيف من بقايا الآيس كريم، بحواف آمنة للأطفال."], en: ["Rounded marble table", "A marble top that wipes clean of ice cream drips, with child-safe rounded edges."] },
  { x: 30, y: 33, c: "#4f7a3a", ar: ["نباتات استوائية", "خضرة كثيفة تربط الداخل بالحديقة الظاهرة من النافذة."], en: ["Tropical plants", "Lush greenery links the inside with the garden seen through the window."] }
]);

SS("phones", [
  { x: 50, y: 25, c: "#ffffff", ar: ["خطوط إضاءة متقاطعة في سقف أسود", "خطوط LED مائلة تعطي إحساسًا تقنيًا حديثًا وتوجّه النظر نحو جدار المنتجات."], en: ["Crossing light lines on a black ceiling", "Angled LED lines feel high-tech and lead the eye to the product wall."] },
  { x: 50, y: 58, c: "#6b4a2e", ar: ["جدار إكسسوارات مرتب", "رفوف بإطار خشبي تعرض الإكسسوارات حسب النوع، بإضاءة توضح كل منتج."], en: ["Organised accessories wall", "Wood-framed shelves display accessories by type, lit so every product is clear."] },
  { x: 50, y: 76, c: "#f4f4f4", ar: ["كاونتر عرض زجاجي", "واجهة زجاجية تعرض الأجهزة بأمان وتعمل كمكان للبيع والدفع."], en: ["Glass display counter", "A glass counter shows devices securely and doubles as the sales point."] },
  { x: 4, y: 40, c: "#4f7a3a", ar: ["جدار نباتات خضراء", "حائط أخضر يكسر برودة التقنية ويصنع خلفية مميزة للتصوير."], en: ["Green plant wall", "A living-look wall softens the tech feel and makes a striking photo backdrop."] },
  { x: 12, y: 80, c: "#a9b6c4", ar: ["جلسة انتظار للصيانة", "كراسي مريحة وطاولة صغيرة لمن ينتظر إصلاح جهازه."], en: ["Repair waiting seats", "Comfortable chairs and a small table for customers waiting on repairs."] },
  { x: 80, y: 30, c: "#7a5235", ar: ["شرائح خشب عمودية", "تكسية خشبية دافئة توازن الأسود والأبيض وتضيف فخامة."], en: ["Vertical wood slats", "Warm wood cladding balances the black and white and adds class."] }
]);

SS("storefront", [
  { x: 45, y: 30, c: "#8d8a85", ar: ["لوحة الاسم البارزة", "حروف مجسّمة بيضاء على خلفية خرسانية، تُقرأ من بعيد ويضيئها الضوء ليلًا."], en: ["Raised name sign", "White 3D letters on a concrete-look panel, readable from afar and lit at night."] },
  { x: 8, y: 50, c: "#8a3b26", ar: ["إطار مائل بلون مميز", "إطار بلون نحاسي داكن ومائل يجعل الواجهة مختلفة عن كل المحلات المجاورة."], en: ["Angled feature frame", "A dark copper angled frame sets the front apart from every neighbouring shop."] },
  { x: 40, y: 80, c: "#1d1d1d", ar: ["زجاج يكشف الداخل", "واجهة زجاجية كاملة تُظهر المنتجات والإضاءة الداخلية للمارة."], en: ["Glass that reveals the interior", "Full glazing shows passers-by the products and interior lighting."] },
  { x: 53, y: 57, c: "#141414", ar: ["مظلة فوق المدخل", "بروز اللوحة يظلل المدخل ويحمي الزبائن من الشمس والمطر."], en: ["Canopy over the entrance", "The projecting sign shades the entrance and shelters customers from sun and rain."] },
  { x: 90, y: 42, c: "#f2f2f0", ar: ["شعار دائري", "شعار العلامة بجانب الاسم يرسخ الهوية في ذاكرة الزبون."], en: ["Round brand mark", "The logo beside the name fixes the brand in customers’ memory."] }
]);

SS("psych", [
  { x: 28, y: 67, c: "#d9d0c2", ar: ["كرسيان بزاوية مريحة", "كرسيان متقابلان بميل خفيف بدل المواجهة المباشرة، فيشعر المراجع بالراحة ولا يحس أنه تحت المراقبة."], en: ["Two chairs at a gentle angle", "Chairs angled slightly rather than face to face, so the client relaxes and doesn’t feel watched."] },
  { x: 54, y: 66, c: "#8a5a3b", ar: ["طاولة جذع خشبي", "قطعة خشب طبيعي في المنتصف تحمل الماء والمناديل، وتضيف لمسة من الطبيعة."], en: ["Tree-trunk side table", "A natural wood piece in the middle for water and tissues, adding a touch of nature."] },
  { x: 54, y: 30, c: "#cbb79c", ar: ["ألواح قماش عازلة للصوت", "ألواح مغطاة بالقماش على الجدار تمتص الصوت، فلا يُسمع الحديث خارج الغرفة."], en: ["Fabric acoustic panels", "Fabric-covered wall panels absorb sound so conversations stay inside the room."] },
  { x: 32, y: 25, c: "#f0c27a", ar: ["مكتبة بإضاءة دافئة", "رفوف خشب بإضاءة مخفية وكتب ونباتات، تجعل الغرفة تشبه بيتًا لا عيادة."], en: ["Warmly lit bookshelf", "Wood shelves with hidden light, books and plants make it feel like home, not a clinic."] },
  { x: 76, y: 28, c: "#f4e6cf", ar: ["أباجورة بضوء خافت", "ضوء جانبي ناعم بدل إضاءة السقف القوية، يهدّئ الأعصاب."], en: ["Soft floor lamp", "Gentle side light instead of harsh overhead light calms the nerves."] },
  { x: 88, y: 40, c: "#efe8dc", ar: ["ستائر شفافة", "تدخل الضوء الطبيعي وتحجب الرؤية من الخارج للحفاظ على الخصوصية."], en: ["Sheer curtains", "Let daylight in while blocking views from outside for privacy."] }
]);

SS("pediatric", [
  { x: 32, y: 42, c: "#d9b98a", ar: ["ركن قراءة على شكل بيت", "بيت خشبي صغير بالكتب والألعاب يمنح الطفل مكانًا آمنًا ينشغل فيه بدل الخوف من الطبيب."], en: ["House-shaped reading nook", "A small wooden house with books and toys gives children a safe spot to focus on instead of fear."] },
  { x: 45, y: 13, c: "#ffffff", ar: ["ثريات على شكل غيوم", "إضاءة مرحة وناعمة تحوّل السقف إلى سماء وتخفف التوتر."], en: ["Cloud-shaped pendants", "Playful soft lighting turns the ceiling into a sky and eases tension."] },
  { x: 62, y: 63, c: "#f2d36b", ar: ["طاولة وكراسي بحجم الطفل", "أثاث على مقاس الأطفال بألوان باستيل هادئة للرسم واللعب أثناء الانتظار."], en: ["Child-sized table and chairs", "Furniture at a child’s scale in calm pastels for drawing and play while waiting."] },
  { x: 53, y: 52, c: "#f0a33a", ar: ["ركن لعب ناعم", "قطع إسفنجية بحواف دائرية للحركة الآمنة دون إصابات."], en: ["Soft play corner", "Rounded foam pieces let children move about safely."] },
  { x: 88, y: 70, c: "#d9b98a", ar: ["كاونتر استقبال منحني", "حواف دائرية بلا زوايا حادة، وشرائح خشب دافئة بإضاءة سفلية."], en: ["Curved reception desk", "Rounded edges with no sharp corners, warm wood slats and under-lighting."] },
  { x: 30, y: 85, c: "#e8a39a", ar: ["مقاعد بوف ملونة", "مقاعد منخفضة وخفيفة بالوردي والأزرق الهادئ يسهل على الأطفال تحريكها."], en: ["Colourful poufs", "Low, light seats in soft pink and blue that children can move themselves."] },
  { x: 10, y: 30, c: "#9cc48a", ar: ["واجهة زجاجية على الحديقة", "ضوء طبيعي ومنظر أخضر يجعلان الانتظار أهدأ."], en: ["Glass wall to the garden", "Daylight and a green view make waiting calmer."] }
]);

SS("physio", [
  { x: 25, y: 60, c: "#8f9a86", ar: ["أسرّة علاج قابلة للتعديل", "أسرّة كهربائية يتغير ارتفاعها وزاويتها حسب حالة المريض وراحة المعالج."], en: ["Adjustable treatment tables", "Electric tables that change height and angle for each patient and the therapist’s comfort."] },
  { x: 82, y: 62, c: "#c9a27a", ar: ["قضبان المشي المتوازية", "لتدريب المريض على المشي من جديد بأمان، مع مرآة أمامه ليرى حركته ويصححها."], en: ["Parallel walking bars", "For safe gait retraining, with a mirror ahead so patients can see and correct their movement."] },
  { x: 61, y: 38, c: "#d9b98a", ar: ["سلّم حائطي خشبي", "أداة بسيطة لتمارين الإطالة والتوازن، مثبتة على جدار بلون أخضر هادئ."], en: ["Wooden wall bars", "A simple tool for stretching and balance, fixed on a calm green wall."] },
  { x: 36, y: 40, c: "#5f7fa0", ar: ["تخزين مرتب للأدوات", "رفوف مضاءة للأثقال والأحزمة والكرات، فيبقى المكان منظمًا وآمنًا."], en: ["Tidy equipment storage", "Lit shelves for weights, bands and balls keep the space organised and safe."] },
  { x: 10, y: 25, c: "#dfe9df", ar: ["نوافذ كبيرة وضوء طبيعي", "الإضاءة الطبيعية والمنظر الأخضر يرفعان معنويات المريض أثناء التمارين الطويلة."], en: ["Big windows and daylight", "Daylight and greenery lift patients’ spirits during long sessions."] },
  { x: 50, y: 85, c: "#d8d4cc", ar: ["أرضية فينيل مانعة للانزلاق", "سطح ثابت وناعم يقلل خطر السقوط ويسهل تنظيفه."], en: ["Non-slip vinyl floor", "A stable, smooth surface that reduces fall risk and cleans easily."] }
]);

SS("education", [
  { x: 40, y: 15, c: "#8f9a86", ar: ["ألواح عازلة معلّقة", "ألواح لباد في السقف تمتص الصدى فيُسمع المعلم بوضوح دون رفع صوته."], en: ["Suspended acoustic panels", "Felt ceiling clouds absorb echo so the teacher is heard without raising their voice."] },
  { x: 60, y: 38, c: "#f4f4f2", ar: ["جدار كتابة وشاشة", "سطح كامل للكتابة بجانب شاشة كبيرة يجمع بين الشرح التقليدي والرقمي."], en: ["Writable wall and screen", "A full writing surface beside a big screen combines classic and digital teaching."] },
  { x: 77, y: 68, c: "#d9b98a", ar: ["طاولات جماعية متحركة", "طاولات بعجلات تُعاد ترتيبها بسرعة للعمل الجماعي أو المحاضرة."], en: ["Movable group tables", "Tables on wheels re-arrange quickly for group work or lectures."] },
  { x: 40, y: 70, c: "#4f8a86", ar: ["لون واحد مميز", "الأخضر المزرق في الكراسي والجدار يعطي هوية دون تشتيت الطلاب."], en: ["One accent colour", "Teal in the chairs and wall gives identity without distracting students."] },
  { x: 37, y: 33, c: "#c9a27a", ar: ["مكتبة وركن هادئ", "رفوف خشبية مضاءة للكتب والمراجع تشجع على القراءة."], en: ["Bookshelf corner", "Lit wooden shelves for books and references encourage reading."] },
  { x: 14, y: 58, c: "#4f6b66", ar: ["جلسة بجانب النافذة", "مقعد مريح على طول النافذة للدراسة الفردية والاستراحة."], en: ["Window bench", "A comfortable bench along the window for solo study and breaks."] }
]);

SS("salon", [
  { x: 37, y: 30, c: "#c6a15b", ar: ["مرايا مقوّسة بإطار مضيء", "إضاءة جانبية عمودية على مستوى الوجه تعطي لونًا حقيقيًا للبشرة والشعر بلا ظلال."], en: ["Arched mirrors with light strips", "Vertical light at face height shows true skin and hair colour without shadows."] },
  { x: 30, y: 72, c: "#e4b9b0", ar: ["كراسي مخملية وردية", "كراسي دوّارة بقاعدة ذهبية، مريحة للزبونة وجذابة في الصور."], en: ["Blush velvet chairs", "Swivel chairs on gold bases, comfortable and photogenic."] },
  { x: 8, y: 75, c: "#2f5a45", ar: ["كاونتر رخام أخضر", "سطح رخامي يقاوم المواد الكيميائية والماء، ويضيف فخامة بلون مميز."], en: ["Green marble counter", "Marble resists chemicals and water and adds luxury with a signature colour."] },
  { x: 79, y: 55, c: "#3a3a3a", ar: ["منطقة غسيل منفصلة", "أحواض الغسيل في ركن خاص بقوس مضاء، بعيدًا عن منطقة التصفيف."], en: ["Separate wash area", "Wash basins sit in their own lit arch, away from the styling stations."] },
  { x: 73, y: 17, c: "#f0e3c8", ar: ["ثريا زجاجية مميزة", "قطعة إضاءة واحدة لافتة تصنع نقطة جذب وتظهر في كل صورة."], en: ["Statement glass chandelier", "One eye-catching light creates a focal point that shows up in every photo."] },
  { x: 55, y: 85, c: "#e9e2d8", ar: ["أرضية تيرازو", "متينة وسهلة التنظيف من الشعر والصبغات، وتضيف حيوية بنقوشها."], en: ["Terrazzo floor", "Durable and easy to sweep of hair and dye, with a lively speckled pattern."] }
]);

SS("skincare", [
  { x: 40, y: 68, c: "#f1ebe1", ar: ["سرير علاج جلدي بلون كريمي", "سرير قابل للتعديل بجلد ناعم ومنشفة دافئة، يوحي بالنظافة والراحة."], en: ["Cream treatment bed", "An adjustable bed in soft leather with a warm towel, suggesting hygiene and comfort."] },
  { x: 20, y: 40, c: "#ffffff", ar: ["مصباح تكبير للفحص", "ضوء أبيض قوي مع عدسة لفحص البشرة بدقة، يُستخدم فقط وقت العلاج."], en: ["Magnifying exam lamp", "Strong white light with a lens for precise skin checks, used only during treatment."] },
  { x: 74, y: 30, c: "#e8c9a8", ar: ["مرآة مقوّسة بإضاءة خلفية", "تتيح للعميلة رؤية النتيجة بإضاءة ناعمة ومجاملة."], en: ["Backlit arched mirror", "Lets clients see results under soft, flattering light."] },
  { x: 60, y: 60, c: "#d8cbb8", ar: ["مغسلة ترافرتين", "حجر طبيعي دافئ بلمسات نحاسية يعطي إحساس السبا."], en: ["Travertine vanity", "Warm natural stone with brass touches gives a spa feeling."] },
  { x: 85, y: 75, c: "#efe9e0", ar: ["كرسي بوكليه منحني", "مقعد مريح للاستشارة قبل العلاج وبعده."], en: ["Curved bouclé chair", "A comfortable seat for consultations before and after treatment."] },
  { x: 55, y: 20, c: "#e9c5bc", ar: ["جدران وردية ورملية", "ألوان ناعمة دافئة تجعل البشرة تبدو صحية وتريح الأعصاب."], en: ["Blush and sand walls", "Soft warm tones make skin look healthy and calm the nerves."] }
]);

SS("rehab", [
  { x: 93, y: 55, c: "#c9a27a", ar: ["درابزين خشبي متواصل", "مقابض على طول الممر يستند إليها المريض أثناء المشي، بلون خشب دافئ لا يوحي بالمستشفى."], en: ["Continuous wooden handrails", "Rails along the whole corridor for support, in warm wood that doesn’t feel like a hospital."] },
  { x: 70, y: 70, c: "#c79a6a", ar: ["ممر واسع جدًا", "عرض يسمح بمرور كرسيين متحركين معًا، مع أرضية خشبية مانعة للانزلاق."], en: ["Extra-wide corridor", "Wide enough for two wheelchairs to pass, with a non-slip wood-look floor."] },
  { x: 25, y: 70, c: "#d9d0c2", ar: ["كراسي بمساند يد", "تساعد المريض على الجلوس والنهوض بسهولة وأمان."], en: ["Armchairs with armrests", "Help patients sit down and stand up easily and safely."] },
  { x: 12, y: 30, c: "#7f9a5a", ar: ["نافذة على الحديقة", "الإطلالة الخضراء تدعم التعافي النفسي والجسدي."], en: ["Window to the garden", "A green view supports both mental and physical recovery."] },
  { x: 72, y: 15, c: "#f4e6cf", ar: ["إضاءة غير مباشرة", "ضوء مخفي على طول السقف بلا وهج، مريح للعين وللمرضى المستلقين."], en: ["Indirect lighting", "Hidden glare-free cove light, easy on the eyes for patients lying down."] },
  { x: 44, y: 35, c: "#d9b98a", ar: ["رفوف خشبية بإضاءة دافئة", "تفاصيل منزلية تجعل المركز أقرب للبيت منه للمستشفى."], en: ["Warmly lit wooden shelves", "Homely details make the centre feel more like home than hospital."] }
]);

SS("gym", [
  { x: 76, y: 25, c: "#f26a1b", ar: ["لون واحد قوي للطاقة", "شريط برتقالي جريء على الجدار والعمود يعطي حماسًا ويصبح هوية الصالة."], en: ["One bold energy colour", "A bold orange stripe on wall and column adds drive and becomes the gym’s identity."] },
  { x: 85, y: 62, c: "#2a2a2a", ar: ["منطقة أوزان حرة", "رفوف دمبلز مرتبة أمام جدار مرايا كامل لمراقبة وضعية الجسم."], en: ["Free-weights zone", "Ordered dumbbell racks before a full mirror wall to check form."] },
  { x: 55, y: 85, c: "#3a3a3a", ar: ["أرضية مطاط سوداء", "تمتص الصدمات والصوت وتحمي الأرضية من سقوط الأوزان."], en: ["Black rubber floor", "Absorbs impact and noise and protects the slab from dropped weights."] },
  { x: 20, y: 60, c: "#1d1d1d", ar: ["أجهزة الكارديو بجانب النوافذ", "المشي والجري أمام إطلالة خضراء يجعل التمرين أقل مللًا."], en: ["Cardio by the windows", "Running with a green view makes cardio less boring."] },
  { x: 45, y: 15, c: "#ffffff", ar: ["إضاءة خطية قوية", "خطوط LED طويلة توزع ضوءًا قويًا ومتساويًا بلا ظلال على الأجهزة."], en: ["Strong linear lighting", "Long LED lines give strong, even, shadow-free light over the machines."] },
  { x: 30, y: 5, c: "#4a4a4a", ar: ["سقف صناعي مكشوف", "مجاري التكييف السوداء الظاهرة تعطي طابعًا رياضيًا وتسهّل الصيانة."], en: ["Exposed industrial ceiling", "Visible black ducts give an athletic edge and ease maintenance."] }
]);

SS("training", [
  { x: 48, y: 40, c: "#f4f4f2", ar: ["شاشة عرض كبيرة وبروجكتر", "مكان العرض في صدر القاعة ويراه كل المتدربين بوضوح."], en: ["Large screen and projector", "The presentation wall faces the room so every trainee sees clearly."] },
  { x: 70, y: 65, c: "#d9b98a", ar: ["طاولات تدريب معيارية", "طاولات خشب بعجلات تُرتب على شكل U أو مجموعات حسب نوع الورشة."], en: ["Modular training tables", "Wood tables on wheels arranged in a U or groups to suit each workshop."] },
  { x: 70, y: 38, c: "#eef2f2", ar: ["لوح زجاجي للكتابة", "سطح كتابة أنيق يُمسح بسهولة ولا يترك آثارًا."], en: ["Glass writing board", "A sleek board that wipes clean without ghosting."] },
  { x: 88, y: 50, c: "#a0522d", ar: ["ركن قهوة بجدار طوب", "مكان استراحة داخل القاعة يشجع على التواصل بين المتدربين."], en: ["Coffee corner with brick wall", "An in-room break spot that encourages networking."] },
  { x: 72, y: 12, c: "#1d1d1d", ar: ["سقف أسود مع إضاءة مسارات", "يخفي التمديدات ويتيح توجيه الضوء حسب ترتيب القاعة."], en: ["Black ceiling with track lights", "Hides services and lets light be re-aimed for each layout."] },
  { x: 50, y: 82, c: "#b8a898", ar: ["أرضية خرسانة مصقولة", "متينة وسهلة التنظيف وتناسب الطابع الصناعي الحديث."], en: ["Polished concrete floor", "Durable, easy to clean and right for the industrial-modern look."] }
]);

SS("nursery", [
  { x: 33, y: 45, c: "#f1e6d2", ar: ["خيمة قراءة", "ركن صغير مغلق يمنح الطفل شعورًا بالأمان والهدوء."], en: ["Reading tent", "A small enclosed nook gives children a sense of safety and calm."] },
  { x: 55, y: 45, c: "#d9b98a", ar: ["رفوف مقوّسة بسلال", "ألعاب مرتبة في سلال على ارتفاع الطفل، ليتعلم الترتيب بنفسه."], en: ["Arched shelves with baskets", "Toys sorted in baskets at child height so kids learn to tidy up."] },
  { x: 72, y: 70, c: "#e8d4b5", ar: ["طاولات وكراسي صغيرة", "أثاث خشب بتولا بحواف دائرية وآمنة للرسم والأنشطة."], en: ["Small tables and chairs", "Birch furniture with safe rounded edges for drawing and activities."] },
  { x: 76, y: 50, c: "#e8b0a0", ar: ["ركن القيلولة", "فرشات ناعمة في بيت صغير هادئ بعيدًا عن منطقة اللعب."], en: ["Nap corner", "Soft mats in a calm little house away from the play area."] },
  { x: 40, y: 85, c: "#e9c7bd", ar: ["سجادة دائرية بألوان باستيل", "تحدد منطقة الجلوس الجماعي وتخفف الصوت."], en: ["Round pastel rug", "Marks the circle-time area and softens sound."] },
  { x: 15, y: 25, c: "#dfe9df", ar: ["نوافذ كبيرة", "ضوء طبيعي وفير يدعم نمو الأطفال ونشاطهم."], en: ["Big windows", "Plenty of daylight supports children’s growth and energy."] }
]);

SS("spa", [
  { x: 33, y: 45, c: "#c9a27a", ar: ["شلال ماء داخلي", "صوت الماء المتدفق على الحجر يغطي الضجيج ويهدئ الأعصاب فورًا."], en: ["Indoor water feature", "Water falling over stone masks noise and calms the nerves instantly."] },
  { x: 65, y: 65, c: "#7a5235", ar: ["سرير مساج خشبي", "سرير من خشب طبيعي بمفارش قطنية بيضاء، دافئ ومريح."], en: ["Wooden massage bed", "A natural wood bed with white cotton linen, warm and comfortable."] },
  { x: 60, y: 8, c: "#8a5a3b", ar: ["سقف من شرائح خشب الساج", "يدفّئ الغرفة ويمتص الصوت ويعطي إحساس المنتجع."], en: ["Teak slat ceiling", "Warms the room, absorbs sound and feels like a resort."] },
  { x: 68, y: 30, c: "#8d8679", ar: ["جدار حجر بإضاءة مخفية", "ضوء دافئ خافت يمسح سطح الحجر فيبرز ملمسه."], en: ["Stone wall with hidden light", "Dim warm light grazes the stone to bring out its texture."] },
  { x: 74, y: 48, c: "#9a9184", ar: ["حوض حجري دائري", "مغسلة من حجر طبيعي مع صنبور أسود مطفي، تفصيلة سبا فاخرة."], en: ["Round stone basin", "A natural stone basin with a matte black tap: a luxury spa detail."] },
  { x: 8, y: 70, c: "#f0c27a", ar: ["إضاءة شموع وفوانيس", "ضوء خافت جدًا ودافئ يجعل الجسم يسترخي."], en: ["Candle and lantern light", "Very dim warm light helps the body relax."] }
]);

SS("cars", [
  { x: 30, y: 58, c: "#3a3a3a", ar: ["السيارة هي البطل", "سيارة واحدة في مساحة مفتوحة بلا عوائق، يمكن للزبون أن يدور حولها ويراها من كل زاوية."], en: ["The car is the hero", "One car in open, uncluttered space so customers can walk around it from every angle."] },
  { x: 55, y: 80, c: "#2b2724", ar: ["أرضية رخام داكن لامع", "تعكس السيارة والإضاءة فتضاعف إحساس الفخامة واللمعان."], en: ["Glossy dark marble floor", "Reflects the car and lights, doubling the sense of luxury."] },
  { x: 8, y: 35, c: "#dfe9df", ar: ["واجهة زجاجية بارتفاعين", "تعرض السيارات للمارة في الشارع وتُدخل ضوء النهار."], en: ["Double-height glass facade", "Displays the cars to the street and floods the space with daylight."] },
  { x: 45, y: 50, c: "#9a5a35", ar: ["صالة عملاء جلدية", "جلسة مريحة للتفاوض وانتظار التسليم، في الخلفية بعيدًا عن الحركة."], en: ["Leather customer lounge", "Comfortable seating for negotiations and handovers, set back from the traffic."] },
  { x: 85, y: 62, c: "#2b2724", ar: ["كاونتر استقبال رخامي", "رخام داكن مع إضاءة سفلية وتفاصيل نحاسية تعكس قيمة العلامة."], en: ["Marble reception desk", "Dark marble with under-lighting and brass details reflecting the brand’s value."] },
  { x: 78, y: 20, c: "#5a3a26", ar: ["ألواح جوز بخطوط نحاسية", "تكسية خشب داكن دافئة تكسر برودة الزجاج والرخام."], en: ["Walnut panels with brass lines", "Warm dark wood cladding softens the glass and marble."] },
  { x: 43, y: 6, c: "#1d1d1d", ar: ["سبوتات موجّهة", "إضاءة مركزة تبرز خطوط هيكل السيارة ولمعانها."], en: ["Focused spotlights", "Targeted light brings out the car’s body lines and shine."] }
]);

SS("furniture", [
  { x: 20, y: 62, c: "#ece6dc", ar: ["العرض كغرفة كاملة", "الكنبة مع الطاولة والسجادة والإضاءة معًا، فيتخيل الزبون القطعة في بيته ويشتري المجموعة."], en: ["Displayed as a complete room", "Sofa, table, rug and lighting together, so customers picture it at home and buy the set."] },
  { x: 37, y: 72, c: "#d8cbb8", ar: ["طاولة ترافرتين", "قطعة حجر طبيعي مركزية تبرز ملمس المواد المعروضة."], en: ["Travertine coffee table", "A central natural stone piece that highlights material texture."] },
  { x: 85, y: 65, c: "#8a5a3b", ar: ["ركن سفرة منفصل", "كل مجموعة على سجادتها الخاصة كأنها غرفة مستقلة."], en: ["Separate dining vignette", "Each set sits on its own rug like an independent room."] },
  { x: 50, y: 85, c: "#c8bfb3", ar: ["ممر مشي واضح", "أرضية خرسانة مصقولة تحدد مسار الزبون بين الأجنحة دون ارتباك."], en: ["Clear walking path", "A polished concrete aisle guides customers between vignettes."] },
  { x: 60, y: 12, c: "#1d1d1d", ar: ["إضاءة مسارات دافئة", "سبوتات يمكن توجيهها لكل قطعة عند تغيير العرض."], en: ["Warm track lighting", "Spots that re-aim at each piece whenever displays change."] },
  { x: 26, y: 33, c: "#5a3a26", ar: ["جدران فاصلة بخلفيات مختلفة", "حوائط قصيرة بالخشب أو الحجر تصنع خلفية لكل جناح."], en: ["Partition walls as backdrops", "Short wood or stone walls create a backdrop for each vignette."] }
]);

SS("cosmetics", [
  { x: 37, y: 72, c: "#e8b4a8", ar: ["جزيرة تجربة من التيرازو الوردي", "طاولة مركزية بمرايا دائرية مضيئة تشجع الزبونة على تجربة المنتجات بنفسها."], en: ["Pink terrazzo testing island", "A central table with lit round mirrors invites customers to try products themselves."] },
  { x: 40, y: 32, c: "#f4e6cf", ar: ["مرايا دائرية بإضاءة حلقية", "ضوء أمامي متساوٍ يظهر لون المكياج الحقيقي على الوجه."], en: ["Ring-lit round mirrors", "Even front light shows the true colour of makeup on the face."] },
  { x: 12, y: 35, c: "#f2d6d0", ar: ["رفوف بإضاءة خلفية", "المنتجات مصفوفة حسب اللون والفئة، والضوء من الخلف يجعل العبوات تلمع."], en: ["Backlit shelving", "Products lined up by colour and category, with backlight making bottles glow."] },
  { x: 55, y: 32, c: "#e8c9c0", ar: ["جدار أقواس", "أقواس متكررة بإضاءة داخلية تعطي أنوثة وتصبح خلفية مثالية للتصوير."], en: ["Arched niche wall", "Repeated lit arches feel feminine and make a perfect photo backdrop."] },
  { x: 56, y: 72, c: "#d9a0a0", ar: ["بوفات مخملية", "مقاعد صغيرة للجلوس أثناء التجربة دون أن تعيق الحركة."], en: ["Velvet stools", "Small seats for trying products without blocking movement."] },
  { x: 50, y: 92, c: "#f2efea", ar: ["أرضية بيضاء لامعة", "تعكس الضوء وتجعل المتجر أوسع وأنظف."], en: ["Glossy white floor", "Reflects light and makes the store feel larger and cleaner."] }
]);

SS("finishing", [
  { x: 60, y: 62, c: "#8a6a4a", ar: ["طاولة مود بورد مركزية", "يجلس العميل مع المصمم ويجمع العينات معًا ليرى كيف تتناسق الخامات قبل الشراء."], en: ["Central mood-board table", "Clients sit with the designer and combine samples to see how materials work together before buying."] },
  { x: 43, y: 40, c: "#c8c3b5", ar: ["لوحة ألوان الدهانات", "عينات ألوان كبيرة على الجدار، أوضح بكثير من الكتالوجات الصغيرة."], en: ["Paint colour wall", "Large swatches on the wall, far clearer than small fan decks."] },
  { x: 54, y: 40, c: "#2a2a2a", ar: ["لوح رخام بالحجم الكبير", "عرض الحجر بمقاس حقيقي يُظهر العروق كما ستبدو في المشروع."], en: ["Full-size marble slab", "Stone shown at real scale reveals the veining as it will look on site."] },
  { x: 85, y: 35, c: "#d9c9b0", ar: ["جدار عينات منظم", "ألواح الخشب والحجر والقشرة مرتبة حسب النوع بإضاءة خلفية."], en: ["Organised sample wall", "Wood, stone and veneer panels sorted by type with backlighting."] },
  { x: 15, y: 50, c: "#3a3a3a", ar: ["رفوف حديد أسود", "إطارات معدنية بسيطة لا تنافس العينات بل تبرزها."], en: ["Black steel racks", "Simple metal frames that frame rather than compete with the samples."] },
  { x: 45, y: 90, c: "#b8a898", ar: ["أرضية خرسانة مصقولة", "خلفية محايدة لا تشوّش على ألوان المواد المعروضة."], en: ["Polished concrete floor", "A neutral base that doesn’t distort the colours on display."] }
]);

SS("tiles", [
  { x: 18, y: 30, c: "#e9e2d8", ar: ["حمّام نموذجي مركّب", "البلاط مركب فعليًا على جدار وأرضية ودش، فيرى الزبون النتيجة النهائية لا قطعة منفردة."], en: ["Installed bathroom mock-up", "Tiles fitted on wall, floor and shower so customers see the finished result, not a lone piece."] },
  { x: 48, y: 42, c: "#8a8a8a", ar: ["مطبخ بباكسبلاش منقوش", "عرض البلاط المزخرف في مكانه الحقيقي خلف المجلى."], en: ["Kitchen with patterned backsplash", "Patterned tiles shown in their real place behind the sink."] },
  { x: 92, y: 40, c: "#d9d4cc", ar: ["ألواح عرض منزلقة", "رفوف تسحب لتعرض عشرات الأنواع في مساحة جدار صغيرة."], en: ["Sliding display panels", "Pull-out racks show dozens of tiles in a small wall area."] },
  { x: 70, y: 65, c: "#d8d2c8", ar: ["منصة عينات مائلة", "ألواح مائلة مضاءة من الأسفل يقارن عليها الزبون الأنواع جنبًا إلى جنب."], en: ["Angled sample plinth", "Under-lit angled panels let customers compare options side by side."] },
  { x: 40, y: 85, c: "#d6d0c6", ar: ["بورسلان بمقاس كبير", "الأرضية نفسها عينة تُظهر كيف تبدو البلاطات الكبيرة بفواصل قليلة."], en: ["Large-format porcelain floor", "The floor itself is a sample showing big tiles with few joints."] },
  { x: 58, y: 18, c: "#1d1d1d", ar: ["إضاءة محايدة", "سبوتات بلون أبيض محايد تُظهر لون البلاط الحقيقي دون اصفرار."], en: ["Neutral lighting", "Neutral-white spots show true tile colour without a yellow cast."] }
]);

SS("decor", [
  { x: 48, y: 72, c: "#c9a27a", ar: ["طاولات عرض بمستويات متدرجة", "مكعبات خشبية بارتفاعات مختلفة تجعل كل قطعة مرئية وتصنع تكوينًا جذابًا للعين."], en: ["Stepped display plinths", "Wooden cubes at varied heights keep every piece visible and form an eye-catching composition."] },
  { x: 55, y: 15, c: "#d9b98a", ar: ["ثريات راتان", "إضاءة دافئة منسوجة تناسب أسلوب البوهو وهي نفسها منتجات للبيع."], en: ["Rattan pendants", "Warm woven lights that suit the boho look and are products for sale too."] },
  { x: 35, y: 30, c: "#e9dccb", ar: ["رفوف مرتبة حسب اللون", "المزهريات والفخاريات مجمعة بدرجات متقاربة فتبدو المعروضات أكثر ترتيبًا وفخامة."], en: ["Shelves grouped by colour", "Vases and ceramics grouped in close tones look curated and premium."] },
  { x: 60, y: 80, c: "#d9c6a5", ar: ["سجادة جوت تحدد المنطقة", "تجمع الطاولات في جزيرة واحدة وتضيف ملمسًا طبيعيًا."], en: ["Jute rug defining the zone", "Groups the plinths into one island and adds natural texture."] },
  { x: 18, y: 62, c: "#efe8dc", ar: ["ركن جلوس كمثال", "كرسي ووسائد وبوف كأنها في بيت، فتلهم الزبون بطريقة التنسيق."], en: ["Styled seating corner", "A chair, cushions and pouf as if at home, inspiring customers how to style them."] },
  { x: 72, y: 45, c: "#5f7a4a", ar: ["نباتات في كل مكان", "الخضرة تربط القطع ببعضها وتعطي المتجر روحًا حية."], en: ["Plants everywhere", "Greenery ties the pieces together and gives the store life."] }
]);

SS("kitchens", [
  { x: 22, y: 68, c: "#7a756e", ar: ["مطبخ عرض كامل بجزيرة", "مطبخ رمادي مطفي بلا مقابض مركب بالكامل مع أجهزته، يلمسه الزبون ويفتح أدراجه."], en: ["Full display kitchen with island", "A handle-less matte grey kitchen fully fitted with appliances that customers can touch and open."] },
  { x: 48, y: 42, c: "#7a5235", ar: ["مطبخ خشبي بأسلوب مختلف", "عرض أكثر من طراز جنبًا إلى جنب يساعد الزبون على المقارنة والاختيار."], en: ["Warm wood kitchen in another style", "Several styles side by side help customers compare and choose."] },
  { x: 80, y: 38, c: "#2b3a4a", ar: ["طاولة تصميم مع شاشة", "يجلس العميل مع المصمم ويرى مخطط مطبخه ثلاثي الأبعاد على الشاشة."], en: ["Design table with screen", "Clients sit with the designer and see their kitchen plan in 3D on screen."] },
  { x: 92, y: 60, c: "#e9e2d8", ar: ["عينات أسطح وأبواب", "ألواح الرخام والكوارتز والخشب لاختيار الأسطح والواجهات بالملمس الحقيقي."], en: ["Worktop and door samples", "Marble, quartz and wood boards to choose surfaces by their real texture."] },
  { x: 25, y: 22, c: "#f4e6cf", ar: ["إضاءة مخفية فوق وتحت", "شرائح LED تحت الخزائن وعلى الرفوف تُظهر كيف تؤثر الإضاءة في المطبخ."], en: ["Hidden under-cabinet light", "LED strips under cabinets and shelves show how lighting transforms a kitchen."] },
  { x: 50, y: 88, c: "#c8bfb3", ar: ["أرضية لامعة وإضاءة متساوية", "تجعل الصالة مشرقة وتُظهر ألوان الخزائن بدقة."], en: ["Polished floor, even light", "Keeps the hall bright and shows cabinet colours accurately."] }
]);

SS("lighting", [
  { x: 74, y: 20, c: "#f4e6cf", ar: ["ثريات على ارتفاعات مختلفة", "تعليق القطع على مستويات متعددة يملأ الفراغ الرأسي ويعرض أكبر عدد دون ازدحام."], en: ["Chandeliers at varied heights", "Hanging pieces at several levels fills the vertical space and shows more without clutter."] },
  { x: 45, y: 12, c: "#c6a15b", ar: ["حلقات LED نحاسية", "قطعة رئيسية في المنتصف تجذب الزبون من المدخل."], en: ["Brass LED rings", "A centrepiece in the middle that draws customers in from the door."] },
  { x: 30, y: 3, c: "#1d1d1d", ar: ["سقف داكن بشبكة تعليق", "اللون الداكن يجعل كل مصباح يلمع، والشبكة تسمح بتغيير أماكن القطع بسهولة."], en: ["Dark ceiling with hanging grid", "Darkness makes every lamp glow; the grid lets pieces move easily."] },
  { x: 44, y: 72, c: "#2b2724", ar: ["منصة عرض رخامية للأباجورات", "قاعدة داكنة مع إضاءة سفلية تعرض المصابيح الصغيرة كمجموعة."], en: ["Marble plinth for table lamps", "A dark base with under-lighting shows small lamps as a collection."] },
  { x: 88, y: 45, c: "#c9a27a", ar: ["ركن اختبار ألوان الضوء", "يقارن فيه الزبون بين الأبيض الدافئ والمحايد والبارد قبل الشراء."], en: ["Light-colour test corner", "Customers compare warm, neutral and cool white before buying."] },
  { x: 15, y: 30, c: "#efe3cf", ar: ["أباجورات أرضية على الجانب", "القطع الأرضية على الأطراف حتى لا تعيق مسار المشي."], en: ["Floor lamps along the side", "Floor pieces sit at the edges so they don’t block the walkway."] }
]);

SS("supermarket", [
  { x: 77, y: 58, c: "#e07a3f", ar: ["قسم الخضار والفواكه", "صناديق خشبية بإضاءة قوية تُبرز طزاجة الألوان، وغالبًا تكون قرب المدخل لتعطي انطباعًا بالجودة."], en: ["Fresh produce section", "Wooden crates under strong light show off fresh colours, often near the entrance to signal quality."] },
  { x: 15, y: 18, c: "#a87a4f", ar: ["لافتات أقسام بأيقونات", "لوحات معلّقة برموز واضحة يفهمها الجميع من بعيد دون قراءة."], en: ["Icon section signs", "Hanging boards with clear symbols anyone can read from afar."] },
  { x: 22, y: 55, c: "#f2f2f0", ar: ["رفوف منخفضة نسبيًا", "تتيح رؤية المتجر كاملًا وتسهّل الوصول للمنتجات العليا."], en: ["Relatively low shelving", "Keeps the whole store visible and top products within reach."] },
  { x: 45, y: 75, c: "#cfcac3", ar: ["ممرات واسعة", "عرض يسمح بمرور عربتين معًا دون ازدحام."], en: ["Wide aisles", "Room for two trolleys to pass without congestion."] },
  { x: 65, y: 50, c: "#c9a27a", ar: ["صناديق الدفع في الخلفية", "مكانها في نهاية المسار يجعل الزبون يمر على أقسام أكثر."], en: ["Checkouts at the back", "Placed at the end of the route so shoppers pass more sections."] },
  { x: 75, y: 10, c: "#4f7a3a", ar: ["نباتات معلّقة وخشب في السقف", "تضيف دفئًا وإحساسًا بالطبيعة يناسب المنتجات الطازجة."], en: ["Hanging plants and wood ceiling", "Add warmth and a natural feel that suits fresh food."] }
]);

SS("restaurant", [
  { x: 15, y: 62, c: "#2f5a45", ar: ["بوث مخملي منحني", "جلسة نصف دائرية بالأخضر الداكن تعطي خصوصية للعائلات والمناسبات وتملأ الزوايا بذكاء."], en: ["Curved velvet booth", "A deep-green half-round booth gives families privacy and fills corners cleverly."] },
  { x: 29, y: 23, c: "#c6a15b", ar: ["ثريا نحاسية فوق كل طاولة", "إضاءة مركزة على الطبق تجعل الطعام شهيًا وتخلق جوًا حميميًا."], en: ["Brass pendant over every table", "Focused light on the plate makes food look appetising and the mood intimate."] },
  { x: 60, y: 10, c: "#7a5235", ar: ["سقف شرائح خشبية", "يمتص الضجيج فيستطيع الضيوف التحدث بهدوء حتى مع امتلاء المطعم."], en: ["Wood slat ceiling", "Absorbs noise so guests can talk quietly even when the room is full."] },
  { x: 18, y: 25, c: "#2b2724", ar: ["جدار رخام داكن", "خامة فاخرة تعكس الضوء الدافئ وتضيف عمقًا."], en: ["Dark marble wall", "A luxurious material that reflects warm light and adds depth."] },
  { x: 88, y: 72, c: "#a86a3f", ar: ["كراسي بلون الكراميل", "اللون الثاني في اللوحة يوازن الأخضر ويدفئ القاعة."], en: ["Caramel chairs", "The second palette colour balances the green and warms the room."] },
  { x: 40, y: 30, c: "#f0c27a", ar: ["كوة مقوّسة مضاءة", "تجويف بإضاءة خفية ولوحة فنية يصنع نقطة جذب في عمق المطعم."], en: ["Lit arched niche", "A softly lit niche with artwork creates a focal point deep in the room."] }
]);

SS("pharmacy", [
  { x: 72, y: 65, c: "#8fae8a", ar: ["كاونتر صيدلي واضح", "كاونتر أبيض بلمسة خضراء في مكان ظاهر من المدخل، فيعرف الزبون فورًا أين يتجه."], en: ["Clear pharmacist counter", "A white counter with a green touch, visible from the door so customers know where to go."] },
  { x: 18, y: 60, c: "#e9e2d8", ar: ["ركن استشارة خاص", "غرفة زجاجية صغيرة لقياس الضغط والاستشارات بخصوصية."], en: ["Private consultation corner", "A small glass room for blood-pressure checks and private advice."] },
  { x: 48, y: 47, c: "#f2f2f0", ar: ["رفوف مرتبة حسب الفئة", "العناية، الأطفال، الفيتامينات... كل فئة في مكانها بإضاءة خلفية ناعمة."], en: ["Shelves by category", "Skincare, baby, vitamins: each in its place with soft backlighting."] },
  { x: 47, y: 30, c: "#8fae8a", ar: ["أخضر هادئ كهوية", "اللون الأخضر يرتبط بالصحة ويهدئ الزبون."], en: ["Calm green identity", "Green is linked with health and puts customers at ease."] },
  { x: 77, y: 25, c: "#c9a27a", ar: ["لمسات خشب فاتح", "شرائح خشبية تكسر برودة الأبيض وتجعل الصيدلية أكثر دفئًا."], en: ["Light wood accents", "Wood slats soften the white and make the pharmacy warmer."] },
  { x: 48, y: 85, c: "#d6d2cc", ar: ["إضاءة نظيفة وأرضية فاتحة", "إضاءة قوية ومتساوية لقراءة العبوات بسهولة."], en: ["Clean light, pale floor", "Strong even lighting so labels are easy to read."] }
]);

SS("perfume", [
  { x: 40, y: 72, c: "#e9e2d8", ar: ["طاولة تجربة رخامية", "طاولة بيضاوية في المنتصف بإطار ذهبي، يجرّب عليها الزبون العطور كأنها مجوهرات."], en: ["Marble testing table", "An oval gold-rimmed table at the centre where scents are tried like jewellery."] },
  { x: 18, y: 35, c: "#c6a15b", ar: ["كوّات عرض مضاءة", "زجاجات العطر على رفوف بإضاءة خلفية دافئة فيلمع الزجاج والسائل."], en: ["Lit display niches", "Perfume bottles on warmly backlit shelves so glass and liquid glow."] },
  { x: 48, y: 12, c: "#f0e3c8", ar: ["ثريا زجاجية مضلعة", "قطعة آرت ديكو فاخرة تمنح المتجر هوية لا تُنسى."], en: ["Fluted glass chandelier", "An Art Deco statement piece that gives the boutique an unforgettable identity."] },
  { x: 77, y: 52, c: "#7a1f2b", ar: ["كاونتر تغليف الهدايا", "مكان مخصص لتغليف الهدايا يرفع قيمة الشراء ويجعل التجربة مميزة."], en: ["Gift-wrapping counter", "A dedicated wrapping counter lifts the purchase and makes it special."] },
  { x: 57, y: 80, c: "#6b1a26", ar: ["بوف مخملي عنابي", "مقعد فاخر للانتظار ولون عميق يكمل الذهبي والخشب الداكن."], en: ["Burgundy velvet pouf", "A plush seat in a deep tone that complements gold and dark wood."] },
  { x: 7, y: 15, c: "#3a2a20", ar: ["جدران جوز داكن", "الخلفية الداكنة تجعل الزجاجات المضاءة هي البطل."], en: ["Dark walnut walls", "A dark backdrop makes the lit bottles the heroes."] }
]);

SS("law", [
  { x: 25, y: 68, c: "#5a3a26", ar: ["مكتب جوز ضخم", "مكتب خشبي كلاسيكي ثقيل يوحي بالثبات والخبرة ويمنح الموكل ثقة فورية."], en: ["Massive walnut desk", "A heavy classic wooden desk signals stability and experience, earning instant client trust."] },
  { x: 18, y: 25, c: "#7a1f2b", ar: ["مكتبة كتب قانونية", "رفوف من الأرض للسقف بإضاءة دافئة، تعكس المعرفة والمرجعية."], en: ["Law library", "Floor-to-ceiling shelves with warm light reflect knowledge and authority."] },
  { x: 55, y: 30, c: "#2f4a3a", ar: ["تجليد جدران بالأخضر الداكن", "ألواح مع كرانيش بأسلوب نيوكلاسيك تعطي هيبة ورصانة."], en: ["Deep-green wall panelling", "Moulded neoclassic panels add dignity and gravitas."] },
  { x: 47, y: 72, c: "#2f3a30", ar: ["كراسي جلد للموكلين", "كرسيان مريحان أمام المكتب بمسامير نحاسية للجلسات الرسمية."], en: ["Leather client chairs", "Two comfortable studded chairs facing the desk for formal meetings."] },
  { x: 87, y: 58, c: "#6a4630", ar: ["طاولة اجتماعات صغيرة", "للجلسات الأقل رسمية ومراجعة الملفات مع الفريق."], en: ["Small meeting table", "For less formal sessions and reviewing files with the team."] },
  { x: 40, y: 88, c: "#8a2a2a", ar: ["سجادة عجمي", "تضيف دفئًا وتمتص الصوت للحفاظ على سرية الحديث."], en: ["Persian rug", "Adds warmth and absorbs sound to keep conversations confidential."] }
]);

SS("telecom", [
  { x: 70, y: 52, c: "#0f8a8a", ar: ["كاونترات خدمة مرقّمة", "كاونترات بيضاء بلمسة لون الشركة، متساوية ومنظمة لتسريع خدمة العملاء."], en: ["Numbered service counters", "White counters with a brand-colour touch, evenly laid out to speed up service."] },
  { x: 83, y: 33, c: "#2a6ad0", ar: ["شاشة أرقام الانتظار", "يرى العميل دوره بوضوح فيقل التوتر والازدحام عند الكاونتر."], en: ["Queue-number screen", "Customers see their turn clearly, reducing stress and crowding."] },
  { x: 55, y: 62, c: "#4f8a96", ar: ["مقاعد انتظار بلون الهوية", "صفوف مقاعد مريحة بين المدخل والكاونترات."], en: ["Brand-colour waiting seats", "Rows of comfortable seats between the entrance and counters."] },
  { x: 15, y: 65, c: "#f2f2f0", ar: ["طاولة عرض أجهزة", "يلمس العميل الهاتف ويجربه أثناء انتظاره، فتتحول فترة الانتظار إلى فرصة بيع."], en: ["Device display table", "Customers handle phones while they wait, turning waiting time into sales time."] },
  { x: 60, y: 15, c: "#c9a27a", ar: ["سقف خشب بحلقات إضاءة", "يكسر برودة الأبيض ويعطي المكان طابعًا عصريًا مميزًا."], en: ["Wood ceiling with light rings", "Softens the white and gives the space a distinctive modern feel."] },
  { x: 9, y: 25, c: "#0f8a8a", ar: ["أعمدة بلون العلامة", "تكرار اللون الفيروزي يثبت هوية الشركة في ذهن الزائر."], en: ["Brand-colour columns", "Repeating the teal fixes the company’s identity in visitors’ minds."] }
]);

SS("contracting", [
  { x: 42, y: 65, c: "#8a5a3b", ar: ["طاولة اجتماعات للمخططات", "طاولة خشب واسعة تُفرد عليها المخططات الكبيرة لمراجعتها مع العميل والمهندسين."], en: ["Plan-review meeting table", "A wide wood table where large drawings are spread out to review with clients and engineers."] },
  { x: 23, y: 33, c: "#f2f2f0", ar: ["جدار صور المشاريع المنجزة", "صور مؤطرة لمباني نفذتها الشركة، أقوى دليل على الخبرة أمام العميل."], en: ["Wall of completed projects", "Framed photos of buildings the company delivered: the strongest proof of experience."] },
  { x: 85, y: 55, c: "#e9e5df", ar: ["مجسم معماري على منصة", "يُظهر المشروع القادم بشكل ملموس ويجذب انتباه الزائر."], en: ["Architectural model on a plinth", "Shows the next project in tangible form and catches visitors’ attention."] },
  { x: 95, y: 40, c: "#f2f2f0", ar: ["أرشيف المخططات", "خزائن مخصصة للفات المخططات تحفظها مرتبة وسهلة الوصول."], en: ["Plan archive", "Dedicated storage for rolled drawings keeps them orderly and reachable."] },
  { x: 55, y: 5, c: "#b0a99f", ar: ["سقف خرسانة مكشوف", "طابع صناعي يعكس عالم البناء نفسه، مع تمديدات ظاهرة."], en: ["Exposed concrete ceiling", "An industrial look that reflects the world of construction, with visible services."] },
  { x: 48, y: 40, c: "#1d1d1d", ar: ["رفوف حديد وخشب", "تجمع ملفات المشاريع والعينات بطابع عملي متين."], en: ["Steel and wood shelving", "Holds project files and samples with a sturdy, practical look."] }
]);

SS("engineering", [
  { x: 15, y: 62, c: "#f2f2f0", ar: ["طاولة المجسمات والعينات", "مجسمات بيضاء وعينات خامات على طاولة خشب، يرى عليها العميل مشروعه بشكل ملموس."], en: ["Model and samples table", "White models and material samples on a wood table where clients see their project in 3D."] },
  { x: 32, y: 35, c: "#e9e5df", ar: ["جدار عرض الرسومات", "لوحة تثبيت كبيرة للمخططات والصور تسهّل النقاش الجماعي حول التصميم."], en: ["Pin-up drawing wall", "A large board for drawings and images makes group design reviews easy."] },
  { x: 72, y: 58, c: "#d9b98a", ar: ["محطات عمل طويلة", "مكاتب خشب فاتح متصلة بشاشات كبيرة، تتيح للفريق العمل والتعاون جنبًا إلى جنب."], en: ["Long workstations", "Connected light-oak desks with large monitors let the team work side by side."] },
  { x: 80, y: 37, c: "#1d1d1d", ar: ["مصابيح مكتب سوداء", "إضاءة عمل موجّهة لكل مهندس فوق الإضاءة العامة."], en: ["Black task lamps", "Directed task light for each designer on top of general lighting."] },
  { x: 90, y: 20, c: "#dfe9df", ar: ["نوافذ كبيرة على الطبيعة", "الضوء الطبيعي ضروري لقراءة ألوان الخامات بدقة."], en: ["Large windows to nature", "Daylight is essential for judging material colours accurately."] },
  { x: 10, y: 20, c: "#5f7a4a", ar: ["مكتبة مراجع ونباتات", "رفوف للكتب والكتالوجات مع خضرة تخفف ضغط العمل."], en: ["Reference library and plants", "Shelves for books and catalogues with greenery to ease work pressure."] }
]);

SS("accounting", [
  { x: 85, y: 45, c: "#e9e5df", ar: ["غرفة اجتماعات زجاجية", "غرفة مغلقة للعملاء تحافظ على سرية الأرقام، بزجاج يبقي المكتب مفتوحًا ومضيئًا."], en: ["Glass meeting room", "An enclosed client room keeps numbers confidential while glass keeps the office bright."] },
  { x: 48, y: 42, c: "#8a8a88", ar: ["خزائن ملفات مغلقة", "أرشيف رمادي بأبواب يخفي الأوراق ويحميها، مع رفوف مفتوحة قليلة للزينة."], en: ["Closed file cabinets", "Grey cabinets hide and protect paperwork, with a few open shelves for display."] },
  { x: 25, y: 62, c: "#f2f2f0", ar: ["مكاتب بيضاء مرتبة", "مساحة عمل نظيفة بلا فوضى تساعد على التركيز وتعكس الدقة."], en: ["Tidy white desks", "A clutter-free workspace aids focus and reflects precision."] },
  { x: 35, y: 10, c: "#d9d6d0", ar: ["ألواح سقف عازلة", "تمتص الصوت لبيئة هادئة تناسب العمل الدقيق والمكالمات."], en: ["Acoustic ceiling baffles", "Absorb sound for a quiet environment suited to detailed work and calls."] },
  { x: 15, y: 30, c: "#dfe9df", ar: ["ضوء نهار مع ستائر", "ستائر رول تتحكم بالوهج على الشاشات."], en: ["Daylight with blinds", "Roller blinds control glare on screens."] },
  { x: 95, y: 80, c: "#c9a27a", ar: ["لمسات خشب ونباتات", "تكسر جدية المكتب وتجعله أكثر راحة."], en: ["Wood and plant touches", "Soften the formality and make the office more comfortable."] }
]);

SS("realestate", [
  { x: 45, y: 50, c: "#e9e2d8", ar: ["مجسم المشروع في المنتصف", "مجسم كبير بإضاءة سفلية يجعل المشتري يرى موقع شقته ومحيطها قبل البناء."], en: ["Project model at the centre", "A large lit scale model lets buyers see their unit and surroundings before construction."] },
  { x: 50, y: 33, c: "#2a4a6a", ar: ["شاشة عرض كبيرة", "تعرض الفيديوهات والجولات الافتراضية للشقق والمرافق."], en: ["Large display screen", "Shows videos and virtual tours of the units and amenities."] },
  { x: 25, y: 78, c: "#efe9e0", ar: ["صالة عملاء بكراسي بوكليه", "جلسة دائرية مريحة يتناقش فيها العميل مع العائلة قبل القرار."], en: ["Bouclé client lounge", "A comfortable circular seating area where clients discuss with family before deciding."] },
  { x: 82, y: 53, c: "#d8cbb8", ar: ["كاونتر استقبال ترافرتين", "حجر طبيعي دافئ يعكس جودة المشروع الذي يُباع."], en: ["Travertine reception desk", "Warm natural stone that reflects the quality of the project on sale."] },
  { x: 40, y: 12, c: "#c6a15b", ar: ["حلقات إضاءة نحاسية", "قطعة فاخرة فوق المجسم تجذب العين إليه مباشرة."], en: ["Brass light rings", "A luxurious piece above the model that draws the eye straight to it."] },
  { x: 88, y: 20, c: "#8a5a3b", ar: ["جدران خشب بلوط دافئ", "تكسية خشبية تعطي إحساس الرقي والهدوء."], en: ["Warm oak walls", "Wood cladding gives a refined, calm feel."] }
]);

SS("tech", [
  { x: 28, y: 40, c: "#e08a3a", ar: ["كبائن هاتف عازلة", "كبائن صغيرة للمكالمات والاجتماعات السريعة دون إزعاج الآخرين في المكتب المفتوح."], en: ["Acoustic phone booths", "Small pods for calls and quick meetings without disturbing the open office."] },
  { x: 45, y: 65, c: "#d9b98a", ar: ["ركن استراحة بكراسي بين باغ", "مساحة غير رسمية للعصف الذهني والراحة تشجع على الإبداع."], en: ["Beanbag lounge", "An informal area for brainstorming and rest that sparks creativity."] },
  { x: 60, y: 55, c: "#f2f2f0", ar: ["مكاتب قابلة لتعديل الارتفاع", "يعمل الموظف جالسًا أو واقفًا، أفضل للصحة والتركيز."], en: ["Height-adjustable desks", "Staff can sit or stand, better for health and focus."] },
  { x: 72, y: 45, c: "#c9a27a", ar: ["مطبخ صغير مع مقاعد بار", "نقطة لقاء يومية تقوّي التواصل بين الفريق."], en: ["Kitchenette with bar stools", "A daily meeting point that strengthens team bonds."] },
  { x: 60, y: 10, c: "#6f7a6a", ar: ["ألواح صوتية معلّقة", "تقلل الضوضاء في المساحة المفتوحة الكبيرة."], en: ["Hanging acoustic baffles", "Cut noise across the large open space."] },
  { x: 92, y: 40, c: "#4f7a3a", ar: ["نباتات كثيرة", "الخضرة تحسّن جودة الهواء والمزاج والإنتاجية."], en: ["Plenty of plants", "Greenery improves air quality, mood and productivity."] }
]);

SS("coworking", [
  { x: 50, y: 55, c: "#c9a27a", ar: ["طاولات مشتركة طويلة", "طاولة خشبية جماعية بمقابس كهرباء، تشجع على التعارف وتستوعب عددًا أكبر."], en: ["Long communal tables", "A shared wood table with power outlets encourages networking and seats more people."] },
  { x: 25, y: 45, c: "#3f5a40", ar: ["كبائن خاصة", "جلسات بجدران عالية للمكالمات أو العمل المركز بعيدًا عن الضجيج."], en: ["Private booths", "High-backed booths for calls or focused work away from the buzz."] },
  { x: 65, y: 38, c: "#e9e5df", ar: ["غرف اجتماعات زجاجية", "تُحجز بالساعة، والزجاج يبقيها مرئية ومضيئة."], en: ["Glass meeting rooms", "Bookable by the hour; glass keeps them visible and bright."] },
  { x: 85, y: 40, c: "#a0522d", ar: ["كوفي بار بجدار طوب", "قلب المكان الاجتماعي ومصدر دخل إضافي."], en: ["Coffee bar with brick wall", "The social heart of the space and an extra revenue stream."] },
  { x: 25, y: 70, c: "#2f6a7a", ar: ["ركن جلوس مريح", "كنب جلد وكراسي ملونة لمن يفضّل العمل بشكل غير رسمي."], en: ["Lounge corner", "Leather sofa and colourful chairs for those who prefer working informally."] },
  { x: 52, y: 18, c: "#4f7a3a", ar: ["حوض نباتات معلّق", "يضيف حياة للسقف الصناعي ويكسر قسوة الخرسانة."], en: ["Hanging planter", "Brings life to the industrial ceiling and softens the concrete."] }
]);

SS("villa_modern", [
  { x: 55, y: 18, c: "#8a5a3b", ar: ["سقف بارز مكسو بالخشب", "بروز عميق يظلل الواجهة الزجاجية من شمس الصيف ويخفض حرارة البيت، وتحته خشب دافئ بإضاءة مخفية."], en: ["Deep wood-clad overhang", "A deep cantilever shades the glazing from summer sun and cools the house, with warm wood and hidden light beneath."] },
  { x: 48, y: 32, c: "#7a5235", ar: ["ساتر شرائح خشبية", "يمنح خصوصية للغرف العلوية ويكسر استقامة الواجهة."], en: ["Timber slat screen", "Gives the upstairs rooms privacy and breaks up the facade."] },
  { x: 20, y: 40, c: "#e9e2d8", ar: ["حجر فاتح بملمس طبيعي", "كتل حجرية بألوان كريمية تناسب المناخ والبيئة المحلية."], en: ["Light textured stone", "Cream stone volumes suited to the local climate and setting."] },
  { x: 57, y: 68, c: "#7a5235", ar: ["باب مدخل محوري كبير", "باب خشبي طويل يصنع مدخلًا فخمًا واضحًا."], en: ["Large pivot front door", "A tall wooden door creates a clear, grand entrance."] },
  { x: 75, y: 60, c: "#6b7a4a", ar: ["أشجار زيتون", "شجرة محلية معمّرة تربط البيت بالمكان وتحتاج ماء قليلًا."], en: ["Olive trees", "A long-lived local tree that roots the house in its place and needs little water."] },
  { x: 15, y: 83, c: "#f0c27a", ar: ["إضاءة خطية مخفية", "شرائح ضوء تحت الأحواض والدرج تُبرز الكتل ليلًا وتؤمّن الخطوات."], en: ["Hidden linear lighting", "Light strips under planters and steps highlight the volumes at night and light the way."] }
]);

SS("villa_classic", [
  { x: 51, y: 6, c: "#efe6d6", ar: ["جملون بزخارف محفورة", "المثلث الكلاسيكي فوق المدخل بنقوش حجرية يتوّج الواجهة ويعطيها هيبة."], en: ["Carved pediment", "The classical triangle over the entrance, with stone carving, crowns the facade."] },
  { x: 35, y: 45, c: "#f2ebe0", ar: ["أعمدة كورنثية", "أعمدة بتيجان مزخرفة تؤطر المدخل وتعطي الارتفاع والفخامة."], en: ["Corinthian columns", "Columns with ornate capitals frame the entrance and add height and grandeur."] },
  { x: 52, y: 38, c: "#efe6d6", ar: ["بلكونة بدرابزين حجري", "درابزين بأعمدة صغيرة (بلستر) عنصر أساسي في الطراز الكلاسيكي."], en: ["Balustrade balcony", "Stone balusters are a signature of the classical style."] },
  { x: 23, y: 32, c: "#3a3a3a", ar: ["نوافذ مقوّسة بإطارات حجرية", "أقواس وكرانيش محفورة حول كل نافذة تؤكد التناظر."], en: ["Arched windows with stone surrounds", "Carved arches and cornices around every window reinforce the symmetry."] },
  { x: 52, y: 66, c: "#6b3a22", ar: ["باب خشبي مزدوج", "باب بحشوات كلاسيكية وفانوس معلّق، مدخل رسمي متناظر."], en: ["Double wooden door", "Panelled doors with a hanging lantern: a formal, symmetrical entrance."] },
  { x: 25, y: 88, c: "#3f6a3a", ar: ["حديقة بسياج مشذّب", "شجيرات مقصوصة وأشجار سرو على جانبي الممر تكمل التناظر."], en: ["Clipped hedge garden", "Trimmed hedges and cypresses either side of the path complete the symmetry."] }
]);

SS("villa_stone", [
  { x: 76, y: 32, c: "#7a5235", ar: ["مشربية خشبية حديثة", "ساتر بنقش هندسي يحمي الغرفة من الشمس والأنظار، ويعيد تقديم عنصر تراثي بروح معاصرة."], en: ["Modern wooden mashrabiya", "A geometric screen shades the room and keeps it private: heritage reinterpreted."] },
  { x: 54, y: 55, c: "#e9dcc4", ar: ["مدخل بقوس بسيط", "قوس حجري مع فانوس معلّق يربط البيت بالعمارة المحلية."], en: ["Simple arched entrance", "A stone arch with a hanging lantern links the house to local architecture."] },
  { x: 66, y: 15, c: "#e8d9bd", ar: ["حجر محلي بتشطيبات مختلفة", "دمج الحجر المطبّه والمسمسم والأملس يعطي الواجهة غنى وعمقًا."], en: ["Local stone in mixed finishes", "Combining tooled, rough and smooth stone gives the facade richness and depth."] },
  { x: 52, y: 25, c: "#3a3a3a", ar: ["نوافذ طولية ضيقة", "فتحات رفيعة تقلل الحرارة وتحافظ على الخصوصية كما في البيوت التقليدية."], en: ["Tall narrow windows", "Slim openings limit heat gain and keep privacy, as in traditional houses."] },
  { x: 15, y: 35, c: "#6b7a4a", ar: ["شجرة زيتون معمّرة", "رمز فلسطيني أصيل يمنح البيت هوية وظلًا."], en: ["Ancient olive tree", "An authentic Palestinian symbol that gives the house identity and shade."] },
  { x: 25, y: 82, c: "#e8d9bd", ar: ["سور حديقة حجري", "سور منخفض من نفس الحجر يحدد الحديقة ويكمل الواجهة."], en: ["Stone garden wall", "A low wall in the same stone defines the garden and completes the facade."] }
]);

SS("apartments", [
  { x: 36, y: 40, c: "#3a3a3a", ar: ["سواتر ألمنيوم للمكيفات", "شرائح عمودية تخفي وحدات التكييف الخارجية، أكبر مشكلة تشوّه واجهات العمارات عندنا."], en: ["Aluminium screens for AC units", "Vertical louvres hide outdoor AC units, the biggest eyesore on local apartment facades."] },
  { x: 52, y: 22, c: "#dfe9df", ar: ["بلكونات زجاجية بإيقاع منتظم", "تكرار متناسق للشرفات يعطي المبنى نظامًا وأناقة."], en: ["Regular rhythm of glass balconies", "Consistently repeated balconies give the building order and elegance."] },
  { x: 53, y: 77, c: "#3a3a3a", ar: ["مظلة مدخل مضاءة", "مدخل مميز بسقف خشبي وإضاءة يعطي المبنى قيمة ويسهّل التعرف عليه ليلًا."], en: ["Lit entrance canopy", "A distinctive entrance with wood soffit and light adds value and is easy to find at night."] },
  { x: 27, y: 50, c: "#e9e2d8", ar: ["حجر فاتح وقصارة بيضاء", "دمج مادتين يقسم الكتلة ويخفف ثقل المبنى."], en: ["Light stone and white render", "Two materials break up the mass and lighten the building."] },
  { x: 50, y: 8, c: "#8a5a3b", ar: ["أسقف شرفات خشبية", "خشب دافئ بإضاءة سفلية تحت كل شرفة يجمّل الواجهة مساءً."], en: ["Wooden balcony soffits", "Warm wood with downlights under each balcony beautifies the facade at dusk."] },
  { x: 25, y: 90, c: "#5f7a4a", ar: ["رصيف مزروع", "أحواض وأشجار أمام المبنى تحسّن الانطباع الأول للسكان والزوار."], en: ["Landscaped sidewalk", "Planters and trees in front improve the first impression for residents and visitors."] }
]);

SS("restaurant_front", [
  { x: 40, y: 45, c: "#f0c27a", ar: ["واجهة زجاجية تكشف الداخل", "يرى المار الإضاءة الدافئة والجو داخل المطعم فيُغريه بالدخول."], en: ["Glazing that reveals the interior", "Passers-by see the warm glow and atmosphere inside and feel drawn in."] },
  { x: 45, y: 22, c: "#3a3a3a", ar: ["مظلة قماشية", "تحمي الجلسات الخارجية من الشمس والمطر وتوسّع مساحة المطعم للخارج."], en: ["Canvas awning", "Shelters outdoor seating from sun and rain and extends the restaurant outward."] },
  { x: 38, y: 72, c: "#d9c6a5", ar: ["جلسات خارجية", "طاولات بيسترو وكراسي راتان على الرصيف تجعل المكان حيًّا ومرئيًّا."], en: ["Outdoor seating", "Bistro tables and rattan chairs on the pavement make the place lively and visible."] },
  { x: 25, y: 25, c: "#f4d58a", ar: ["حبال إضاءة دافئة", "مصابيح صغيرة معلّقة تعطي جوًّا احتفاليًّا ودودًا في المساء."], en: ["Warm string lights", "Small hanging bulbs create a festive, welcoming mood at dusk."] },
  { x: 15, y: 78, c: "#6b7a4a", ar: ["أحواض زيتون ولافندر", "نباتات متوسطية في أحواض فخارية تفصل الجلسات عن الشارع."], en: ["Olive and lavender planters", "Mediterranean plants in terracotta pots separate seating from the street."] },
  { x: 62, y: 17, c: "#2a2a2a", ar: ["لوحة اسم واضحة", "مكان مخصص لاسم المطعم مضاء من الأعلى ليُرى ليلًا."], en: ["Clear name board", "A dedicated, top-lit spot for the restaurant name, visible at night."] }
]);

SS("office_building", [
  { x: 45, y: 40, c: "#8fa3b0", ar: ["واجهة زجاجية بكاسرات شمس", "زعانف ألمنيوم عمودية تقلل حرارة الشمس على الزجاج وتعطي المبنى إيقاعًا أنيقًا."], en: ["Glass curtain wall with fins", "Vertical aluminium fins cut solar heat on the glass and give the building an elegant rhythm."] },
  { x: 50, y: 60, c: "#a87a4f", ar: ["مظلة مدخل بارزة", "سقف خشبي ممتد يحدد المدخل الرئيسي ويحمي الداخلين."], en: ["Cantilevered entrance canopy", "An extended wood soffit marks the main entrance and shelters arrivals."] },
  { x: 65, y: 75, c: "#d9cdb5", ar: ["قاعدة حجرية", "الحجر في الطابق الأرضي يعطي المبنى ثباتًا ويتحمل الاستخدام اليومي."], en: ["Stone base", "Stone at ground level anchors the building and withstands daily wear."] },
  { x: 25, y: 92, c: "#4f6a6a", ar: ["أحواض ماء وساحة مزروعة", "ساحة أمامية بالماء والأشجار تخفف الحرارة وتعطي انطباعًا مرحّبًا."], en: ["Water pools and planted plaza", "A forecourt with water and trees cools the air and feels welcoming."] },
  { x: 47, y: 72, c: "#e9e5df", ar: ["مدخل زجاجي بارتفاعين", "شفافية المدخل تُظهر بهو الاستقبال وتسهّل على الزائر إيجاده."], en: ["Double-height glass lobby", "A transparent entrance reveals the lobby and is easy for visitors to find."] }
]);

SS("medical_front", [
  { x: 25, y: 45, c: "#d9d9d6", ar: ["مظلة إنزال مغطاة", "يتوقف السائق تحتها لإنزال المريض بأمان بعيدًا عن الشمس والمطر."], en: ["Covered drop-off canopy", "Drivers stop beneath it to drop patients off safely out of sun and rain."] },
  { x: 62, y: 70, c: "#b0b0b0", ar: ["منحدر بدرابزين", "منحدر خفيف بجانب الدرج لأصحاب الكراسي المتحركة وكبار السن."], en: ["Ramp with handrails", "A gentle ramp beside the steps for wheelchair users and the elderly."] },
  { x: 60, y: 54, c: "#4caf50", ar: ["علامة صليب أخضر واضحة", "رمز طبي مفهوم يرشد الزائر من بعيد دون الحاجة لنص."], en: ["Clear green cross", "A universal medical symbol that guides visitors from afar without words."] },
  { x: 50, y: 33, c: "#a8714a", ar: ["شريط خشبي أفقي", "لمسة دافئة تكسر بياض المبنى وتجعله أقل برودة من المستشفيات التقليدية."], en: ["Horizontal wood band", "A warm touch that breaks the white and feels less clinical than typical hospitals."] },
  { x: 52, y: 62, c: "#e9e5df", ar: ["أبواب زجاجية أوتوماتيكية", "دخول بلا لمس وبعرض واسع للأسرّة والكراسي."], en: ["Automatic glass doors", "Touch-free, wide entry for beds and wheelchairs."] },
  { x: 88, y: 70, c: "#6b7a4a", ar: ["تنسيق نباتي هادئ", "نباتات قليلة الصيانة تعطي إحساسًا بالراحة قبل الدخول."], en: ["Calm planting", "Low-maintenance plants that give a sense of calm before entering."] }
]);

SS("showroom_front", [
  { x: 50, y: 50, c: "#f0c27a", ar: ["واجهة زجاجية كاملة", "زجاج من الأرض للسقف يحوّل المعرض كله إلى فاترينة مضيئة في المساء."], en: ["Full-height glazing", "Floor-to-ceiling glass turns the whole showroom into a glowing window at night."] },
  { x: 12, y: 30, c: "#3a3a3a", ar: ["إطار حجري داكن", "إطار قوي يؤطّر الزجاج كلوحة ويعطي المبنى فخامة وحضورًا."], en: ["Dark stone frame", "A bold frame presents the glass like a picture and gives presence."] },
  { x: 50, y: 28, c: "#4a4a4a", ar: ["شريط الاسم", "مساحة مخصصة لاسم العلامة أعلى الواجهة، تُضاء ليلًا."], en: ["Name band", "A dedicated band for the brand name above the glazing, lit at night."] },
  { x: 40, y: 88, c: "#8a8a88", ar: ["ساحة أمامية مرصوفة", "مساحة نظيفة أمام المعرض لاستقبال الزوار وإبراز الواجهة."], en: ["Paved forecourt", "A clean apron that welcomes visitors and sets off the facade."] },
  { x: 25, y: 60, c: "#6b7a4a", ar: ["أشجار تزيينية", "أشجار قليلة تكسر صرامة الحجر والزجاج دون أن تحجب العرض."], en: ["Ornamental trees", "A few trees soften the stone and glass without blocking the display."] }
]);

SS("villa_garden", [
  { x: 85, y: 62, c: "#d9d4cc", ar: ["جلسة خارجية تحت برجولا", "كنب خارجي مريح تحت مظلة شرائح خشبية يحوّل الحديقة إلى غرفة معيشة ثانية."], en: ["Lounge under a pergola", "Outdoor sofas beneath a slatted pergola turn the garden into a second living room."] },
  { x: 40, y: 85, c: "#d9c6a5", ar: ["ممر بلاطات حجرية", "بلاطات كبيرة متباعدة على العشب تحمي العشب وتعطي مسارًا طبيعيًا."], en: ["Stone stepping pads", "Large spaced pads on the lawn protect the grass and form a natural path."] },
  { x: 15, y: 30, c: "#6b7a4a", ar: ["أشجار زيتون", "أشجار محلية معمّرة تعطي ظلًا وتتحمل الجفاف."], en: ["Olive trees", "Long-lived local trees that give shade and tolerate drought."] },
  { x: 42, y: 62, c: "#9a8ac0", ar: ["زراعة متدرجة", "لافندر وحشائش زينة وإكليل الجبل بطبقات، ألوان وروائح على مدار السنة وماء أقل."], en: ["Layered planting", "Lavender, grasses and rosemary in layers: colour and scent all year, with less water."] },
  { x: 15, y: 64, c: "#c9b89a", ar: ["سور حجري منخفض", "يحدد أحواض الزراعة ويعطي جلسة إضافية بحجر طبيعي."], en: ["Low stone wall", "Defines planting beds and doubles as natural stone seating."] },
  { x: 30, y: 75, c: "#5f8a3a", ar: ["مساحة عشب مفتوحة", "مساحة خضراء للعب الأطفال والجلسات العائلية."], en: ["Open lawn", "A green space for children’s play and family gatherings."] }
]);

SS("pool", [
  { x: 50, y: 65, c: "#4fa3a8", ar: ["مسبح بحافة لا نهائية", "الماء ينساب فوق الحافة البعيدة فيندمج مع المنظر الطبيعي خلفه."], en: ["Infinity-edge pool", "Water spills over the far edge, merging with the landscape beyond."] },
  { x: 50, y: 92, c: "#e3d6bd", ar: ["أرضية ترافرتين مانعة للانزلاق", "حجر فاتح لا يسخن كثيرًا تحت الشمس وآمن للأقدام المبللة."], en: ["Non-slip travertine deck", "Pale stone that stays cooler in the sun and is safe for wet feet."] },
  { x: 12, y: 57, c: "#f2efe8", ar: ["أسرّة تشمس", "صف من الأسرّة بوسائد بيضاء على جانب الشمس."], en: ["Sun loungers", "A row of loungers with white cushions on the sunny side."] },
  { x: 85, y: 40, c: "#8a5a3b", ar: ["برجولا خشبية بجلسة ظل", "ركن مظلل للجلوس والأكل بعيدًا عن حرارة الظهيرة."], en: ["Shaded timber pergola", "A shaded corner for lounging and eating away from midday heat."] },
  { x: 25, y: 20, c: "#3f5a30", ar: ["أشجار سرو ونخيل", "خط أخضر طويل يعطي خصوصية ويحجب الجيران."], en: ["Cypress and palms", "A tall green line that gives privacy from the neighbours."] }
]);

SS("front_yard", [
  { x: 18, y: 40, c: "#6b7a4a", ar: ["شجرة زيتون منحوتة", "شجرة واحدة مميزة وسط الحصى تصبح نقطة جذب ولوحة حية أمام البيت."], en: ["Sculptural olive tree", "One standout tree in gravel becomes the focal point and a living sculpture."] },
  { x: 48, y: 78, c: "#d9c6a5", ar: ["ممر حجري مضاء", "بلاطات حجرية كبيرة مع إضاءة أرضية تقود الضيف إلى الباب بأمان ليلًا."], en: ["Lit stone path", "Large stone pads with ground lights lead guests safely to the door at night."] },
  { x: 50, y: 50, c: "#6b3a22", ar: ["باب محوري كبير", "مدخل خشبي طويل يعطي انطباعًا أول فخمًا."], en: ["Large pivot door", "A tall wooden entrance makes a grand first impression."] },
  { x: 70, y: 72, c: "#2a2a2a", ar: ["أحواض مستطيلة بالحشائش", "أحواض معدنية بخطوط نظيفة وحشائش زينة قليلة الماء."], en: ["Rectangular grass planters", "Clean-lined metal planters with low-water ornamental grasses."] },
  { x: 33, y: 82, c: "#1d1d1d", ar: ["أعمدة إنارة منخفضة", "إضاءة خفيفة على مستوى المشي لا تبهر العين."], en: ["Low bollard lights", "Gentle walking-level light that doesn’t dazzle."] },
  { x: 88, y: 70, c: "#4a4a4a", ar: ["ممر سيارة منفصل", "فصل حركة السيارة عن ممر المشاة للأمان والترتيب."], en: ["Separate driveway", "Keeps cars apart from the footpath for safety and order."] }
]);

SS("courtyard", [
  { x: 35, y: 62, c: "#2a5aa0", ar: ["نافورة مبلطة صغيرة", "صوت الماء يبرّد الجو ويهدّئ، وبلاط مزخرف يعطي روحًا متوسطية."], en: ["Small tiled fountain", "Trickling water cools and calms; patterned tiles add Mediterranean soul."] },
  { x: 15, y: 40, c: "#e8c33a", ar: ["شجرة ليمون في أصيص", "شجرة مثمرة بفخار تعطي رائحة ولونًا وتصلح للمساحات الصغيرة."], en: ["Potted lemon tree", "A fruiting tree in terracotta adds scent and colour and suits small spaces."] },
  { x: 50, y: 20, c: "#d4246a", ar: ["جهنمية متسلقة", "زهور كثيفة على الجدار والبرجولا تعطي ظلًا ولونًا قويًا."], en: ["Climbing bougainvillea", "Dense blooms over wall and pergola give shade and bold colour."] },
  { x: 77, y: 72, c: "#3a3a3a", ar: ["طاولة بيسترو لشخصين", "ركن قهوة صغير في الظل يجعل الفناء مستخدمًا يوميًا."], en: ["Bistro table for two", "A small shaded coffee spot that makes the courtyard used every day."] },
  { x: 60, y: 90, c: "#b5653a", ar: ["أرضية تراكوتا", "بلاط فخاري دافئ يتحمل الماء ويناسب الطابع المتوسطي."], en: ["Terracotta floor", "Warm clay tiles that handle water and suit the Mediterranean look."] },
  { x: 25, y: 85, c: "#5f8a3a", ar: ["أعشاب في أصص", "ريحان ونعناع وإكليل الجبل للطبخ وللرائحة."], en: ["Herbs in pots", "Basil, mint and rosemary for cooking and fragrance."] }
]);

SS("restaurant_garden", [
  { x: 45, y: 12, c: "#8a5a3b", ar: ["برجولا خشبية بنباتات متسلقة", "سقف من الخشب والخضرة يعطي ظلًا نهارًا ويحوّل الحديقة إلى قاعة طعام مفتوحة."], en: ["Timber pergola with climbers", "A wood-and-green canopy gives shade by day and turns the garden into an open dining room."] },
  { x: 70, y: 18, c: "#f4d58a", ar: ["حبال إضاءة معلّقة", "إضاءة دافئة فوق الطاولات تصنع أجواء مسائية لا تُنسى."], en: ["Festoon string lights", "Warm light over the tables creates an unforgettable evening mood."] },
  { x: 77, y: 75, c: "#c9a27a", ar: ["كراسي راتان وطاولات خشب", "أثاث طبيعي يتحمل الأجواء الخارجية ويعطي طابع بوهو مريح."], en: ["Rattan chairs, wood tables", "Natural furniture that weathers outdoors and feels relaxed boho."] },
  { x: 45, y: 68, c: "#b5653a", ar: ["أحواض نباتات بين الطاولات", "تفصل المجموعات وتمنح كل طاولة خصوصية."], en: ["Planters between tables", "Separate the groups and give every table some privacy."] },
  { x: 69, y: 40, c: "#5a5a58", ar: ["مدفأة خارجية", "تطيل موسم الجلوس في الخارج إلى ليالي الخريف والشتاء."], en: ["Outdoor heater", "Extends the outdoor season into autumn and winter evenings."] },
  { x: 40, y: 88, c: "#b0a99f", ar: ["أرضية حجر وحصى", "حجر في الممرات وحصى تحت الطاولات، تصريف جيد للماء وطابع طبيعي."], en: ["Stone and gravel floor", "Stone on paths, gravel under tables: good drainage and a natural feel."] }
]);

SS("plaza", [
  { x: 70, y: 82, c: "#2a3a3a", ar: ["مجرى ماء طولي", "قناة ماء مضاءة تقود الزائر نحو المدخل وتلطف الجو."], en: ["Linear water feature", "A lit water channel leads visitors to the entrance and cools the air."] },
  { x: 25, y: 75, c: "#d9d0c0", ar: ["رصف حجري واسع", "حجر فاتح بمقاسات كبيرة يعطي ساحة نظيفة وراقية."], en: ["Wide stone paving", "Large pale stone slabs make a clean, refined forecourt."] },
  { x: 40, y: 63, c: "#b0a99f", ar: ["مقاعد خرسانية طويلة", "جلسات مدمجة مع الأحواض بلمسة خشبية للانتظار والاستراحة."], en: ["Long concrete benches", "Seating built into planters with a wood top for waiting and rest."] },
  { x: 30, y: 25, c: "#4f6a3a", ar: ["أشجار في أحواض مرتفعة", "صفوف أشجار تعطي ظلًا وتوجّه الحركة نحو المبنى."], en: ["Trees in raised planters", "Rows of trees give shade and guide movement to the building."] },
  { x: 15, y: 50, c: "#e8d9bd", ar: ["جدار حجري للاسم", "جدار مضاء بإضاءة أرضية مخصص لاسم الشركة."], en: ["Stone name wall", "An uplit wall reserved for the company name."] },
  { x: 72, y: 50, c: "#f0c27a", ar: ["مدخل زجاجي مضيء", "نقطة النهاية الواضحة لمسار الساحة."], en: ["Glowing glass entrance", "The clear end point of the plaza route."] }
]);

SS("hotel", [
  { x: 60, y: 85, c: "#3f8a8a", ar: ["مسبح بشكل حر", "حواف منحنية تبدو طبيعية كالبحيرة وتندمج مع النباتات حوله."], en: ["Free-form pool", "Curved edges look natural, like a lagoon, blending into the planting."] },
  { x: 26, y: 72, c: "#f0a040", ar: ["جلسة نار غائرة", "جلسة دائرية منخفضة حول موقد نار، مكان تجمع الضيوف في المساء."], en: ["Sunken fire-pit lounge", "A low circular seat around a fire, where guests gather at night."] },
  { x: 18, y: 15, c: "#3f6a30", ar: ["نخيل ونباتات استوائية", "طبقات خضراء كثيفة تعطي إحساس العطلة والخصوصية."], en: ["Palms and tropical planting", "Dense green layers create a holiday feel and privacy."] },
  { x: 80, y: 70, c: "#8a6a4a", ar: ["ممشى خشبي", "مسار خشبي بين الأشجار يربط الشاليهات بالمسبح."], en: ["Timber walkway", "A wooden path through greenery linking chalets to the pool."] },
  { x: 80, y: 40, c: "#f2efe8", ar: ["شاليهات متوسطية بيضاء", "جدران بيضاء وقرميد وبرجولات خشبية بطابع متوسطي دافئ."], en: ["White Mediterranean chalets", "White walls, terracotta tiles and timber pergolas in a warm Mediterranean style."] },
  { x: 90, y: 68, c: "#f4d58a", ar: ["فوانيس وإضاءة ممرات", "إضاءة منخفضة دافئة ترشد الضيوف ليلًا دون إزعاج."], en: ["Lanterns and path lights", "Low warm lighting guides guests at night without glare."] }
]);

SS("roof", [
  { x: 55, y: 20, c: "#3a3a3a", ar: ["برجولا حديد بشرائح خشب", "هيكل أسود بشرائح خشبية يعطي ظلًا جزئيًا ويحوّل السطح إلى غرفة خارجية."], en: ["Steel pergola with wood slats", "A black frame with timber slats gives dappled shade and makes the roof an outdoor room."] },
  { x: 72, y: 70, c: "#d9d4cc", ar: ["جلسة كنب خارجية", "كنب زاوية بقماش مقاوم للشمس والماء مع طاولة خشبية."], en: ["Outdoor sofa set", "A corner sofa in sun- and water-resistant fabric with a timber table."] },
  { x: 33, y: 63, c: "#4a4a4a", ar: ["مطبخ شواء خارجي", "كاونتر مدمج بشواية ومغسلة يغني عن النزول للمطبخ أثناء السهرات."], en: ["Outdoor barbecue kitchen", "A built-in grill and sink counter so no trips downstairs during gatherings."] },
  { x: 15, y: 40, c: "#6b7a4a", ar: ["أحواض خفيفة بأشجار زيتون", "أحواض بأوزان خفيفة تناسب حمل السقف وتعطي خضرة وخصوصية."], en: ["Lightweight olive planters", "Light planters suited to roof loads that add greenery and privacy."] },
  { x: 50, y: 90, c: "#a8835a", ar: ["أرضية بورسلان بمظهر خشب", "لا تتشقق ولا تحتاج صيانة الخشب الطبيعي تحت الشمس."], en: ["Wood-look porcelain deck", "Won’t crack or need the upkeep real timber does in the sun."] },
  { x: 60, y: 33, c: "#f4d58a", ar: ["حبال إضاءة دافئة", "إضاءة بسيطة تجعل السطح مكانًا للسهر مع إطلالة المدينة."], en: ["Warm string lights", "Simple lighting turns the roof into an evening spot with a city view."] }
]);

SS("balcony", [
  { x: 72, y: 60, c: "#c9a27a", ar: ["كرسي بيضة معلّق", "قطعة مريحة ومميزة تصنع ركن قراءة بدل كرسي عادي."], en: ["Hanging egg chair", "A comfy statement piece that creates a reading nook."] },
  { x: 33, y: 70, c: "#a8714a", ar: ["كراسي وطاولة قابلة للطي", "أثاث خشبي يُطوى بسهولة لتوفير المساحة في البلكونة الصغيرة."], en: ["Folding chairs and table", "Wooden furniture that folds away to save space on a small balcony."] },
  { x: 45, y: 45, c: "#5f8a3a", ar: ["أحواض معلّقة على الدرابزين", "زراعة عمودية لا تأخذ من أرضية البلكونة."], en: ["Railing planters", "Vertical planting that takes no floor space."] },
  { x: 85, y: 30, c: "#d9c6a5", ar: ["ساتر خيزران", "يمنح خصوصية من الجيران بملمس طبيعي دافئ."], en: ["Bamboo privacy screen", "Gives privacy from neighbours with a warm natural texture."] },
  { x: 50, y: 88, c: "#a8835a", ar: ["بلاطات خشبية بالتركيب السريع", "تُركّب فوق البلاط القديم بدون أعمال، وتغيّر شكل البلكونة فورًا."], en: ["Click-down deck tiles", "Laid over existing tiles with no building work, transforming the balcony instantly."] },
  { x: 58, y: 72, c: "#2a2a2a", ar: ["فوانيس", "إضاءة دافئة ناعمة للأمسيات بدون تمديدات كهربائية."], en: ["Lanterns", "Soft warm evening light with no wiring needed."] }
]);

SS("roof_garden", [
  { x: 58, y: 80, c: "#9a8468", ar: ["ممشى خشبي بين الأحواض", "مسار من ألواح الخشب يقطع المزروعات ويوزع الحمل على السقف."], en: ["Timber boardwalk", "A plank path through the planting that spreads the load on the roof."] },
  { x: 30, y: 72, c: "#8aa05a", ar: ["حشائش زينة وسيدوم", "نباتات قليلة الماء والجذور، مناسبة لعمق التربة القليل على الأسطح."], en: ["Ornamental grasses and sedum", "Low-water, shallow-rooted plants suited to thin roof soil."] },
  { x: 18, y: 85, c: "#a8835a", ar: ["مقعد خشبي منخفض", "جلسة هادئة بسيطة تندمج مع المزروعات."], en: ["Low wooden bench", "A simple quiet seat that blends with the planting."] },
  { x: 75, y: 63, c: "#b0a99f", ar: ["شجرة في حوض كبير", "شجرة صغيرة في حوض خرساني عميق فوق عمود إنشائي لتحمل وزنها."], en: ["Tree in a large planter", "A small tree in a deep concrete planter placed over a column to carry its weight."] },
  { x: 50, y: 45, c: "#b0b8c0", ar: ["إطلالة على المدينة", "السطح الأخضر يحوّل مساحة مهملة إلى حديقة بإطلالة ويعزل المبنى حراريًا."], en: ["City skyline view", "A green roof turns wasted space into a garden with a view and insulates the building."] }
]);
