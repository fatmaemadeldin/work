const PRODUCTS = [
  {
    id: 1,
    images: ["images/pole-1.jpg", "images/pole-2.jpg"],
    category: "starter",
    price: 24.99,
    en: { name: "NGT Quickfish 3.6M Elasticated Pole", short: "Flexible 3.6m pole — pre-elasticated and ready to fish.", usage: "For freshwater fishing — small to medium fish.", benefits: "3.6m length with high flexibility to absorb sudden pulls. Comes pre-elasticated with ready-to-use rig components and a disgorger." },
    ar: { name: "بوصة صيد مرنة NGT Quickfish 3.6 متر", short: "بوصة مرنة 3.6 متر — مجهزة وجاهزة للصيد فورًا.", usage: "لصيد المياه العذبة — أسماك صغيرة ومتوسطة.", benefits: "طول 3.6 متر ومرونة عالية لامتصاص الشد المفاجئ. تأتي مجهزة بمطاط ومكونات جاهزة." }
  },
  {
    id: 2,
    images: ["images/alarm-1.jpg", "images/alarm-2.jpg"],
    category: "accessories",
    price: 12.99,
    en: { name: "Angling Pursuits Bite Alarm with Indicators", short: "Never miss a bite — LED and audio alert.", usage: "Mounted on rod pods to alert you when a fish bites.", benefits: "An essential tool for static or carp fishing. Dual LED visual indicators plus an audio alarm with adjustable volume and tone." },
    ar: { name: "إنذار عض Angling Pursuits بمؤشرات", short: "مش هيفوتك عض تاني — تنبيه ضوئي وصوتي.", usage: "بيتركب على حامل البوص عشان ينبهك لما سمكة تعض.", benefits: "أداة أساسية في صيد الكارب. مؤشرات LED مزدوجة مع إنذار صوتي بمستوى صوت ونغمة قابلين للتعديل." }
  },
  {
    id: 3,
    images: ["images/rodcase-1.jpg", "images/rodcase-2.jpg"],
    category: "accessories",
    price: 19.99,
    en: { name: "NGT Carp Stalker Rod Case (8ft, 2pc)", short: "Durable, weather-resistant rod protection.", usage: "Used to store and protect 2-piece fishing rods.", benefits: "Made from durable, weather-resistant materials that protect your rod from breakage, scratches and harsh weather. Includes a convenient shoulder strap." },
    ar: { name: "جراب بوص NGT Carp Stalker (8 قدم)", short: "حماية قوية للبوص ضد الجو والكسر.", usage: "لتخزين وحماية البوص المكوّن من قطعتين.", benefits: "مصنوع من مواد متينة ومقاومة للجو تحمي البوص من الكسر والخدوش. به حزام كتف لسهولة الحمل." }
  },
  {
    id: 4,
    images: ["images/net-1.jpg", "images/net-2.jpg"],
    category: "accessories",
    price: 14.99,
    en: { name: "Fishing Landing Net", short: "Lightweight, tear-resistant landing net.", usage: "Used to safely scoop and lift the fish out of the water.", benefits: "Prevents the fish from dropping or snapping the line at the last second. Lightweight, wide mesh design that is tear-resistant." },
    ar: { name: "شبكة صيد (Landing Net)", short: "خفيفة ومقاومة للتمزق.", usage: "لرفع السمكة بأمان من الماء للشاطئ.", benefits: "بتمنع السمكة إنها تقع أو تقطع الخيط في اللحظة الأخيرة. خفيفة الوزن وشبكتها واسعة ومقاومة للتمزق." }
  },
  {
    id: 5,
    images: ["images/reel-1.jpg", "images/reel-2.jpg"],
    category: "starter",
    price: 29.99,
    en: { name: "Max 60 Carp Runner Reel & Bobbins", short: "Smooth ball-bearing reel, pre-spooled.", usage: "Attached to the rod to manage and retrieve the line smoothly.", benefits: "Smooth, powerful ball-bearing system pre-spooled with line. The included bobbins attach to the line to increase sensitivity." },
    ar: { name: "ماكينة صيد Max 60 Carp Runner", short: "ماكينة ناعمة ببلي وملفوفة بخيط جاهز.", usage: "بتتركب على البوص لإدارة الخيط وسحبه بسلاسة.", benefits: "نظام بلي ناعم وقوي، والخيط ملفوف عليها جاهز. مؤشرات Bobbin لزيادة الحساسية." }
  }
];