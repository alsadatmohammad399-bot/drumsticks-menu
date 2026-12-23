// Drumsticks Restaurant - Complete Menu Data
// Exact transcription from the official menu images

window.DRUMSTICKS_DATA = {
  brand: {
    nameAr: "درامستيكس",
    nameEn: "DRUMSTICKS",
    taglineAr: "سماش برجر • ناشفيل فرايد تشيكن • بيتزا • كريب",
    taglineEn: "Smash Burgers • Nashville Fried Chicken • Pizza • Crepes",
    hotline: "01001605960",
    whatsapp: "201001605960",
    currencyAr: "ج.م",
    currencyEn: "EGP",
    branches: [
      {
        id: "cairo",
        nameAr: "فرع القاهرة",
        nameEn: "Cairo Branch",
        addressAr: "مدينة الشروق - فاليو مول",
        addressEn: "El Shorouk City - Value Mall",
        hoursAr: "يومياً من 12:00 ظهراً حتى 2:00 صباحاً"
      },
      {
        id: "suez",
        nameAr: "فرع السويس",
        nameEn: "Suez Branch",
        addressAr: "السلام 1 - ش عمر بن الخطاب",
        addressEn: "El Salam 1 - Omar Ibn El Khattab St.",
        hoursAr: "يومياً من 12:00 ظهراً حتى 2:00 صباحاً"
      }
    ]
  },

  categories: [
    { id: "all", nameAr: "الكل", nameEn: "All", icon: "grid" },
    { id: "smash-burgers", nameAr: "ساندوتشات برجر", nameEn: "Burgers", icon: "flame" },
    { id: "fried-chicken", nameAr: "فرايد تشيكن", nameEn: "Fried Chicken", icon: "drumstick" },
    { id: "nashville", nameAr: "ناشفيل", nameEn: "Nashville", icon: "pepper" },
    { id: "strips", nameAr: "وجبات ستربس", nameEn: "Strips Meals", icon: "utensils" },
    { id: "pizza", nameAr: "بيتزا", nameEn: "Pizza", icon: "pizza" },
    { id: "crepe", nameAr: "كريب", nameEn: "Crepe", icon: "wrap" },
    { id: "loaded-fries", nameAr: "لودد فرايز", nameEn: "Loaded Fries", icon: "fries" },
    { id: "appetizers", nameAr: "مقبلات", nameEn: "Appetizers", icon: "sparkles" },
    { id: "waffle", nameAr: "وافل", nameEn: "Waffle", icon: "layers" },
    { id: "bulky", nameAr: "أوردرات ضخمة", nameEn: "Bulky Orders", icon: "crown" },
    { id: "beverages", nameAr: "مشروبات", nameEn: "Beverages", icon: "cup" }
  ],

  sandwichExtras: [
    { id: "ex-sauce", nameAr: "صوص", nameEn: "Sauce", price: 20 },
    { id: "ex-cheddar", nameAr: "شيدر", nameEn: "Cheddar", price: 30 },
    { id: "ex-cheese-slice", nameAr: "شريحة جبنة", nameEn: "Cheese Slice", price: 20 },
    { id: "ex-mozz-crown", nameAr: "هيد موتزاريلا", nameEn: "Mozzarella Crown", price: 30 },
    { id: "ex-jalapeno", nameAr: "هالبينو", nameEn: "Jalapeno", price: 15 },
    { id: "ex-bacon", nameAr: "بيف بيكون", nameEn: "Beef Bacon", price: 45 },
    { id: "ex-pepperoni", nameAr: "بيبروني", nameEn: "Pepperoni", price: 25 },
    { id: "ex-salami", nameAr: "سلامي", nameEn: "Salami", price: 30 },
    { id: "ex-turkey", nameAr: "تركي", nameEn: "Turkey", price: 35 },
    { id: "ex-mushroom", nameAr: "مشروم", nameEn: "Mushroom", price: 30 },
    { id: "ex-onion-rings", nameAr: "حلقات بصل", nameEn: "Onion Rings", price: 30 },
    { id: "ex-mozz-sticks", nameAr: "موتزاريلا ستيكس", nameEn: "Mozzarella Sticks", price: 40 },
    { id: "ex-doritos", nameAr: "دوريتوس", nameEn: "Doritos", price: 25 },
    { id: "ex-pineapple", nameAr: "أناناس", nameEn: "Pineapple", price: 50 },
    { id: "ex-cherry", nameAr: "كريز", nameEn: "Cherry", price: 40 },
    { id: "ex-honey", nameAr: "عسل", nameEn: "Honey", price: 30 },
    { id: "ex-bun", nameAr: "خبز", nameEn: "Bun", price: 20 },
    { id: "ex-half-bun", nameAr: "نص رغيف", nameEn: "Half Bun", price: 10 }
  ],

  pizzaAdds: [
    { id: "pa-cheese", nameAr: "جبن إضافي", nameEn: "Extra Cheese", prices: { S: 40, M: 60, L: 90 } },
    { id: "pa-meat", nameAr: "لحوم إضافية", nameEn: "Extra Meat", prices: { S: 60, M: 90, L: 120 } },
    { id: "pa-chicken", nameAr: "فراخ إضافية", nameEn: "Extra Chicken", prices: { S: 50, M: 85, L: 110 } },
    { id: "pa-cheesy-bites", nameAr: "حشو أطراف (تشيزي بايتس)", nameEn: "Cheesy Bites Crust", prices: { S: 45, M: 75, L: 95 } }
  ],

  items: [
    // ================= SMASH BURGER & CHARCOAL =================
    {
      id: "smash-burger",
      category: "smash-burgers",
      subGroup: "SMASH BURGER",
      nameAr: "سماش برجر",
      nameEn: "Smash Burger",
      descAr: "قطع برجر مشوية على الجريل بأطراف مقرمشة مع جبنة شيدر ذائبة وصوص درامستيكس الخاص.",
      descEn: "Crispy-edged smashed beef patties with melted cheddar cheese and signature Drumsticks sauce.",
      imageKey: "burger",
      popular: true,
      badgeAr: "الأكثر طلباً",
      badgeEn: "Best Seller",
      addonType: "sandwich",
      variants: [
        { labelAr: "سينجل", labelEn: "Single", price: 140 },
        { labelAr: "دبل", labelEn: "Double", price: 190 },
        { labelAr: "تربل", labelEn: "Triple", price: 240 },
        { labelAr: "كواترو", labelEn: "Quattro", price: 285 }
      ]
    },
    {
      id: "drumsticks-special-burger",
      category: "smash-burgers",
      subGroup: "DRUMSTICKS SPECIAL",
      nameAr: "درامستيكس سبيشال",
      nameEn: "Drumsticks Special",
      descAr: "الخلطة المميزة من درامستيكس بطبقات برجر غنية وصوص خاص وجبنة سايحة.",
      descEn: "Our signature stacked burger loaded with rich melted cheese and special house sauce.",
      imageKey: "burger",
      popular: true,
      badgeAr: "سبيشال",
      badgeEn: "Signature",
      addonType: "sandwich",
      variants: [
        { labelAr: "دبل", labelEn: "Double", price: 250 },
        { labelAr: "تربل", labelEn: "Triple", price: 300 },
        { labelAr: "كواترو", labelEn: "Quattro", price: 370 }
      ]
    },
    {
      id: "charcoal-burger",
      category: "smash-burgers",
      subGroup: "CHARCOAL",
      nameAr: "برجر مشوي على الفحم",
      nameEn: "Charcoal Burger",
      descAr: "قطعة برجر لحم صافي مشوية على الفحم بطعم التدخين الأصيل.",
      descEn: "Juicy flame-grilled beef patty cooked over real charcoal for authentic smoky flavor.",
      imageKey: "burger",
      popular: false,
      badgeAr: "على الفحم",
      badgeEn: "Charcoal",
      addonType: "sandwich",
      variants: [
        { labelAr: "سينجل", labelEn: "Single", price: 200 },
        { labelAr: "دبل", labelEn: "Double", price: 290 }
      ]
    },
    {
      id: "charcoal-chicken",
      category: "smash-burgers",
      subGroup: "CHARCOAL",
      nameAr: "تشيكن مشوي على الفحم",
      nameEn: "Charcoal Chicken",
      descAr: "صدور دجاج متبلة ومشوية على الفحم مع خضار طازج وصوص كريمي.",
      descEn: "Marinated grilled chicken breast over charcoal with crisp toppings and creamy sauce.",
      imageKey: "chicken",
      popular: false,
      badgeAr: "على الفحم",
      badgeEn: "Charcoal",
      addonType: "sandwich",
      variants: [
        { labelAr: "سينجل", labelEn: "Single", price: 180 },
        { labelAr: "دبل", labelEn: "Double", price: 260 }
      ]
    },

    // ================= FRIED CHICKEN =================
    {
      id: "fried-chicken-sandwich",
      category: "fried-chicken",
      subGroup: "FRIED CHICKEN",
      nameAr: "ساندوتش فرايد تشيكن",
      nameEn: "Fried Chicken Sandwich",
      descAr: "قطع دجاج مقلية ذهبية ومقرمشة بتتبيلة درامستيكس مع كولسلو ومخلل.",
      descEn: "Golden crispy fried chicken fillets with house seasoning, coleslaw and pickles.",
      imageKey: "chicken",
      popular: true,
      badgeAr: "مقرمش",
      badgeEn: "Crispy",
      addonType: "sandwich",
      variants: [
        { labelAr: "سينجل", labelEn: "Single", price: 170 },
        { labelAr: "دبل", labelEn: "Double", price: 250 },
        { labelAr: "تربل", labelEn: "Triple", price: 310 }
      ]
    },

    // ================= NASHVILLE =================
    {
      id: "classic-nashville",
      category: "nashville",
      subGroup: "NASHVILLE SANDWICH",
      nameAr: "كلاسيك ناشفيل",
      nameEn: "Classic Nashville",
      descAr: "فرايد تشيكن حار على طريقة ناشفيل الأمريكية مع صوص الكولسلو والخيار المخلل.",
      descEn: "Spicy Nashville-style hot fried chicken topped with cool coleslaw and pickles.",
      imageKey: "chicken",
      popular: true,
      spicy: true,
      badgeAr: "سبايسي 🔥",
      badgeEn: "Spicy 🔥",
      addonType: "sandwich",
      variants: [
        { labelAr: "سينجل", labelEn: "Single", price: 185 },
        { labelAr: "دبل", labelEn: "Double", price: 280 },
        { labelAr: "تربل", labelEn: "Triple", price: 340 }
      ]
    },
    {
      id: "honey-nashville",
      category: "nashville",
      subGroup: "NASHVILLE SANDWICH",
      nameAr: "هاني ناشفيل",
      nameEn: "Honey Nashville",
      descAr: "مزيج مثالي من حرارة ناشفيل مع لمسة العسل الطبيعي اللذيذة.",
      descEn: "The bold sweet-and-heat combo of crispy Nashville chicken glazed with golden honey.",
      imageKey: "chicken",
      popular: true,
      spicy: true,
      badgeAr: "سويت & هوت",
      badgeEn: "Sweet & Hot",
      addonType: "sandwich",
      variants: [
        { labelAr: "سينجل", labelEn: "Single", price: 205 },
        { labelAr: "دبل", labelEn: "Double", price: 300 },
        { labelAr: "تربل", labelEn: "Triple", price: 360 }
      ]
    },
    {
      id: "nashville-drumsticks",
      category: "nashville",
      subGroup: "NASHVILLE SANDWICH",
      nameAr: "ناشفيل درامستيكس",
      nameEn: "Nashville Drumsticks",
      descAr: "إصدار درامستيكس الفاخر من الناشفيل بطبقات مضاعفة من القرمشة والتتبيلة.",
      descEn: "Our flagship stacked Nashville hot chicken sandwich built for serious spice lovers.",
      imageKey: "chicken",
      popular: true,
      spicy: true,
      badgeAr: "جديد ومميز",
      badgeEn: "House Star",
      addonType: "sandwich",
      variants: [
        { labelAr: "دبل", labelEn: "Double", price: 270 },
        { labelAr: "تربل", labelEn: "Triple", price: 330 },
        { labelAr: "كواترو", labelEn: "Quattro", price: 410 }
      ]
    },
    {
      id: "nashville-meals",
      category: "nashville",
      subGroup: "NASHVILLE MEALS",
      nameAr: "وجبات ناشفيل",
      nameEn: "Nashville Meals",
      descAr: "قطع دجاج ناشفيل مقرمشة وحارة تقدم في وجبة متكاملة.",
      descEn: "Crispy spicy Nashville chicken pieces served as a satisfying combo meal.",
      imageKey: "chicken",
      popular: false,
      spicy: true,
      badgeAr: "وجبة",
      badgeEn: "Meal",
      addonType: "sandwich",
      variants: [
        { labelAr: "3 قطع", labelEn: "3 PCS", price: 240 },
        { labelAr: "5 قطع", labelEn: "5 PCS", price: 360 },
        { labelAr: "7 قطع", labelEn: "7 PCS", price: 430 }
      ]
    },

    // ================= STRIPS MEALS =================
    {
      id: "strips-meal-3",
      category: "strips",
      subGroup: "STRIPS MEALS",
      nameAr: "وجبة ستربس 3 قطع",
      nameEn: "Strips Meal (3 PCS)",
      descAr: "3 قطع تشيكن ستربس ذهبية مقرمشة تقدم مع الإضافات الكلاسيكية.",
      descEn: "3 golden crispy chicken strips served as a complete meal.",
      imageKey: "chicken",
      popular: false,
      addonType: "sandwich",
      variants: [{ labelAr: "3 قطع", labelEn: "3 PCS", price: 210 }]
    },
    {
      id: "strips-meal-5",
      category: "strips",
      subGroup: "STRIPS MEALS",
      nameAr: "وجبة ستربس 5 قطع",
      nameEn: "Strips Meal (5 PCS)",
      descAr: "5 قطع تشيكن ستربس مقرمشة بتتبيلة درامستيكس الخاصة.",
      descEn: "5 crispy seasoned chicken strips prepared fresh to order.",
      imageKey: "chicken",
      popular: true,
      badgeAr: "مناسب للمشاركة",
      badgeEn: "Popular Meal",
      addonType: "sandwich",
      variants: [{ labelAr: "5 قطع", labelEn: "5 PCS", price: 320 }]
    },
    {
      id: "strips-meal-7",
      category: "strips",
      subGroup: "STRIPS MEALS",
      nameAr: "وجبة ستربس 7 قطع",
      nameEn: "Strips Meal (7 PCS)",
      descAr: "7 قطع تشيكن ستربس مقرمشة مثالية للوجبات العائلية والأصدقاء.",
      descEn: "7 crispy chicken strips built for sharing or a hearty feast.",
      imageKey: "chicken",
      popular: false,
      addonType: "sandwich",
      variants: [{ labelAr: "7 قطع", labelEn: "7 PCS", price: 400 }]
    },

    // ================= LOADED FRIES =================
    {
      id: "cheddar-jalapeno-fries",
      category: "loaded-fries",
      nameAr: "تشييدر هالبينو فرايز",
      nameEn: "Cheddar Jalapeno Fries",
      descAr: "بطاطس ذهبية مغطاة بصوص الشيدر الدافئ وشرائح الهالبينو.",
      descEn: "Crispy fries smothered in warm melted cheddar sauce and sliced jalapenos.",
      imageKey: "fries",
      popular: false,
      spicy: true,
      addonType: "sandwich",
      variants: [{ labelAr: "وجبة", labelEn: "Regular", price: 110 }]
    },
    {
      id: "crunchy-fries",
      category: "loaded-fries",
      nameAr: "كرانشي فرايز",
      nameEn: "Crunchy Fries",
      descAr: "بطاطس مع قطع دجاج كرانشي مقرمشة وصوص شيدر وصوص خاص.",
      descEn: "Loaded fries topped with crispy chicken bites, melted cheddar and signature drizzle.",
      imageKey: "fries",
      popular: true,
      badgeAr: "مقرمش",
      badgeEn: "Best Seller",
      addonType: "sandwich",
      variants: [{ labelAr: "وجبة", labelEn: "Regular", price: 150 }]
    },
    {
      id: "nashville-fries",
      category: "loaded-fries",
      nameAr: "ناشفيل فرايز",
      nameEn: "Nashville Fries",
      descAr: "بطاطس غنية بقطع دجاج ناشفيل السبايسي مع صوص الشيدر والهالبينو.",
      descEn: "Loaded fries piled high with spicy Nashville chicken chunks, cheddar and fiery sauce.",
      imageKey: "fries",
      popular: true,
      spicy: true,
      badgeAr: "سبايسي 🔥",
      badgeEn: "Spicy 🔥",
      addonType: "sandwich",
      variants: [{ labelAr: "وجبة", labelEn: "Regular", price: 170 }]
    },
    {
      id: "smash-fries",
      category: "loaded-fries",
      nameAr: "سماش فرايز",
      nameEn: "Smash Fries",
      descAr: "بطاطس مع قطع سماش برجر مشوية وجبنة شيدر ذائبة وصوص البرجر الخاص.",
      descEn: "Fries topped with smashed beef crumbles, warm cheddar cheese and house burger sauce.",
      imageKey: "fries",
      popular: false,
      addonType: "sandwich",
      variants: [{ labelAr: "وجبة", labelEn: "Regular", price: 150 }]
    },

    // ================= APPETIZERS =================
    {
      id: "app-fries",
      category: "appetizers",
      nameAr: "بطاطس مقلية",
      nameEn: "Fries",
      descAr: "بطاطس ذهبية مقرمشة متبلة بعناية.",
      descEn: "Golden crispy seasoned french fries.",
      imageKey: "fries",
      addonType: "none",
      variants: [
        { labelAr: "وسط", labelEn: "Small", price: 35 },
        { labelAr: "كبير", labelEn: "Large", price: 60 }
      ]
    },
    {
      id: "app-frescas",
      category: "appetizers",
      nameAr: "فريسكاس",
      nameEn: "Frescas",
      descAr: "بطاطس فريسكاس مقرمشة بتتبيلة مميزة.",
      descEn: "Crispy seasoned lattice-cut fresca fries.",
      imageKey: "fries",
      addonType: "none",
      variants: [
        { labelAr: "وسط", labelEn: "Small", price: 50 },
        { labelAr: "كبير", labelEn: "Large", price: 80 }
      ]
    },
    {
      id: "app-mozz-sticks",
      category: "appetizers",
      nameAr: "أصابع موتزاريلا",
      nameEn: "Mozzarella Sticks",
      descAr: "أصابع جبنة موتزاريلا مقلية ومقرمشة بقلب سايح.",
      descEn: "Crispy breaded mozzarella cheese sticks served hot.",
      imageKey: "fries",
      popular: false,
      addonType: "none",
      variants: [
        { labelAr: "عادي", labelEn: "Regular", price: 80 },
        { labelAr: "كبير", labelEn: "Large", price: 120 }
      ]
    },
    {
      id: "app-onion-rings",
      category: "appetizers",
      nameAr: "حلقات بصل",
      nameEn: "Onion Rings",
      descAr: "حلقات بصل مقرمشة ولذيذة.",
      descEn: "Crunchy golden-fried onion rings.",
      imageKey: "fries",
      addonType: "none",
      variants: [
        { labelAr: "عادي", labelEn: "Regular", price: 70 },
        { labelAr: "كبير", labelEn: "Large", price: 100 }
      ]
    },
    {
      id: "app-multi-box",
      category: "appetizers",
      nameAr: "ملتي بوكس",
      nameEn: "Multi Box",
      descAr: "تشكيلة مقبلات مقرمشة متنوعة مثالية للمشاركة.",
      descEn: "Assorted crispy appetizer sampler box made for sharing.",
      imageKey: "fries",
      popular: true,
      badgeAr: "للمشاركة",
      badgeEn: "Shareable",
      addonType: "none",
      variants: [{ labelAr: "بوكس", labelEn: "Box", price: 150 }]
    },
    {
      id: "app-chicken-cup",
      category: "appetizers",
      nameAr: "تشيكن كب",
      nameEn: "Chicken Cup",
      descAr: "كوب قطع دجاج مقرمشة مع صوص.",
      descEn: "Cup filled with bite-sized crispy fried chicken pieces.",
      imageKey: "chicken",
      addonType: "none",
      variants: [{ labelAr: "كب", labelEn: "Cup", price: 100 }]
    },
    {
      id: "app-coleslaw",
      category: "appetizers",
      nameAr: "كولسلو",
      nameEn: "Coleslaw",
      descAr: "سلطة كولسلو كريمية طازجة.",
      descEn: "Fresh creamy classic coleslaw.",
      imageKey: "fries",
      addonType: "none",
      variants: [{ labelAr: "كب", labelEn: "Cup", price: 40 }]
    },
    {
      id: "app-cheddar-cup",
      category: "appetizers",
      nameAr: "كب شيدر",
      nameEn: "Cheddar Cup",
      descAr: "كوب صوص جبنة شيدر ساخن.",
      descEn: "Warm creamy melted cheddar cheese dipping cup.",
      imageKey: "fries",
      addonType: "none",
      variants: [{ labelAr: "كب", labelEn: "Cup", price: 40 }]
    },
    {
      id: "app-sauce-cup",
      category: "appetizers",
      nameAr: "كب صوص",
      nameEn: "Sauce Cup",
      descAr: "كوب صوص إضافي من اختيارك.",
      descEn: "Extra signature dipping sauce cup.",
      imageKey: "fries",
      addonType: "none",
      variants: [{ labelAr: "كب", labelEn: "Cup", price: 30 }]
    },
    {
      id: "app-jalapeno-cup",
      category: "appetizers",
      nameAr: "كب هالبينو",
      nameEn: "Jalapeno Cup",
      descAr: "شرائح هالبينو حارة.",
      descEn: "Sliced spicy pickled jalapenos.",
      imageKey: "fries",
      spicy: true,
      addonType: "none",
      variants: [{ labelAr: "كب", labelEn: "Cup", price: 25 }]
    },
    {
      id: "app-pickle-cup",
      category: "appetizers",
      nameAr: "كب خيار مخلل",
      nameEn: "Pickle Cup",
      descAr: "شرائح خيار مخلل مقرمش.",
      descEn: "Crunchy sliced dill pickles.",
      imageKey: "fries",
      addonType: "none",
      variants: [{ labelAr: "كب", labelEn: "Cup", price: 20 }]
    },

    // ================= WAFFLE =================
    {
      id: "waffle-smash-burger",
      category: "waffle",
      nameAr: "سماش برجر وافل",
      nameEn: "Smash Burger Waffle",
      descAr: "تجربة مختلفة تماماً: سماش برجر ساخن بين طبقتين وافل مقرمش.",
      descEn: "A bold savory twist: juicy smash burger sandwiched between golden crisp waffles.",
      imageKey: "burger",
      popular: true,
      badgeAr: "مبتكر",
      badgeEn: "Chef's Pick",
      addonType: "sandwich",
      variants: [{ labelAr: "وافل برجر", labelEn: "Regular", price: 250 }]
    },
    {
      id: "waffle-fried-chicken",
      category: "waffle",
      nameAr: "فرايد تشيكن وافل",
      nameEn: "Fried Chicken Waffle",
      descAr: "قطع فرايد تشيكن مقرمشة مع وافل ذهبي وصوص مميز.",
      descEn: "Crispy golden fried chicken paired with freshly pressed waffles.",
      imageKey: "chicken",
      addonType: "sandwich",
      variants: [{ labelAr: "وافل تشيكن", labelEn: "Regular", price: 235 }]
    },

    // ================= BULKY ORDERS =================
    {
      id: "bulky-pizza-cake",
      category: "bulky",
      nameAr: "بيتزا كيك",
      nameEn: "Pizza Cake",
      descAr: "طبقات متعددة من البيتزا والجبنة السايحة بحجم عائلي ضخم.",
      descEn: "Multi-layered towering pizza cake bursting with cheese and toppings.",
      imageKey: "pizza",
      popular: true,
      badgeAr: "حجم عائلي",
      badgeEn: "Party Size",
      addonType: "none",
      variants: [{ labelAr: "عائلي", labelEn: "Giant", price: 900 }]
    },
    {
      id: "bulky-pizza-burger",
      category: "bulky",
      nameAr: "بيتزا برجر",
      nameEn: "Pizza Burger",
      descAr: "ميكس خرافي بين البيتزا والبرجر الضخم للشلل والعائلات.",
      descEn: "The ultimate giant burger-meets-pizza hybrid made for sharing.",
      imageKey: "burger",
      addonType: "none",
      variants: [
        { labelAr: "حجم وسط", labelEn: "Medium", price: 650 },
        { labelAr: "حجم كبير", labelEn: "Large", price: 800 }
      ]
    },
    {
      id: "bulky-giant-fried-chicken",
      category: "bulky",
      nameAr: "جاينت فرايد تشيكن",
      nameEn: "Giant Fried Chicken",
      descAr: "ساندوتش فرايد تشيكن عملاق يكفي مجموعة كاملة.",
      descEn: "Massive crowd-sized crispy fried chicken burger feast.",
      imageKey: "chicken",
      popular: true,
      badgeAr: "تحدي درامستيكس",
      badgeEn: "Giant Feast",
      addonType: "none",
      variants: [{ labelAr: "عملاق", labelEn: "Giant", price: 1000 }]
    },
    {
      id: "bulky-giant-burger",
      category: "bulky",
      nameAr: "جاينت برجر",
      nameEn: "Giant Burger",
      descAr: "برجر عملاق مشبع للجمعات والحفلات والتحديات.",
      descEn: "Oversized party smash burger crafted to feed the whole table.",
      imageKey: "burger",
      addonType: "none",
      variants: [
        { labelAr: "حجم وسط", labelEn: "Medium", price: 750 },
        { labelAr: "حجم كبير", labelEn: "Large", price: 1000 }
      ]
    },

    // ================= BEVERAGES =================
    {
      id: "bev-water",
      category: "beverages",
      nameAr: "مياه معدنية",
      nameEn: "Water",
      descAr: "مياه معدنية باردة.",
      descEn: "Chilled bottled mineral water.",
      imageKey: "beverage-water",
      addonType: "none",
      variants: [{ labelAr: "زجاجة", labelEn: "Bottle", price: 15 }]
    },
    {
      id: "bev-vcola",
      category: "beverages",
      nameAr: "في كولا",
      nameEn: "V Cola",
      descAr: "مشروب غازي بارد ومنعش.",
      descEn: "Ice-cold refreshing V Cola.",
      imageKey: "beverage-cola",
      addonType: "none",
      variants: [{ labelAr: "كانز", labelEn: "Can", price: 25 }]
    },
    {
      id: "bev-mix-soda",
      category: "beverages",
      nameAr: "ميكس صودا",
      nameEn: "Mix Soda",
      descAr: "كوكتيل صودا بنكهات منعشة ومبتكرة.",
      descEn: "Refreshing specialty flavored soda mix.",
      imageKey: "beverage-soda",
      popular: false,
      addonType: "none",
      variants: [{ labelAr: "كوب كبير", labelEn: "Large", price: 95 }]
    },
    {
      id: "bev-milkshake",
      category: "beverages",
      nameAr: "ميلك شيك",
      nameEn: "Milkshake",
      descAr: "ميلك شيك كريمي غني ومنعش.",
      descEn: "Thick creamy handcrafted milkshake.",
      imageKey: "beverage-shake",
      popular: true,
      badgeAr: "منعش",
      badgeEn: "Creamy",
      addonType: "none",
      variants: [{ labelAr: "كوب", labelEn: "Cup", price: 150 }]
    },

    // ================= PIZZA (26 Items) =================
    { id: "pz-margherita", category: "pizza", nameAr: "مارجريتا", nameEn: "Margherita", descAr: "صلصة طماطم طازجة مع جبنة موتزاريلا غنية وأعشاب إيطالية.", descEn: "Classic tomato sauce, rich mozzarella cheese and Italian herbs.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 140 }, { labelAr: "M - وسط", labelEn: "M", price: 180 }, { labelAr: "L - كبير", labelEn: "L", price: 215 }] },
    { id: "pz-vegetables", category: "pizza", nameAr: "خضروات", nameEn: "Vegetables", descAr: "تشكيلة خضار طازج مع زيتون وموتزاريلا ذائبة.", descEn: "Fresh bell peppers, onions, olives, tomatoes and mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 160 }, { labelAr: "M - وسط", labelEn: "M", price: 195 }, { labelAr: "L - كبير", labelEn: "L", price: 235 }] },
    { id: "pz-mushroom", category: "pizza", nameAr: "مشروم", nameEn: "Mushroom", descAr: "شرائح مشروم طازج مع جبنة موتزاريلا وصلصة إيطالية.", descEn: "Fresh sliced mushrooms baked with melted mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 160 }, { labelAr: "M - وسط", labelEn: "M", price: 200 }, { labelAr: "L - كبير", labelEn: "L", price: 240 }] },
    { id: "pz-mix-cheese", category: "pizza", nameAr: "ميكس جبن", nameEn: "Mix Cheese", descAr: "خلطة أجبان فاخرة لمحبي الجبنة السايحة.", descEn: "A decadent blend of melted specialty cheeses.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 175 }, { labelAr: "M - وسط", labelEn: "M", price: 210 }, { labelAr: "L - كبير", labelEn: "L", price: 260 }] },
    { id: "pz-chicken", category: "pizza", nameAr: "فراخ", nameEn: "Chicken", descAr: "قطع دجاج متبلة مع خضار وجبنة موتزاريلا.", descEn: "Seasoned grilled chicken with vegetables and mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 180 }, { labelAr: "M - وسط", labelEn: "M", price: 220 }, { labelAr: "L - كبير", labelEn: "L", price: 270 }] },
    { id: "pz-fajita", category: "pizza", nameAr: "فاهيتا", nameEn: "Fajita", descAr: "دجاج فاهيتا متبل مع فلفل ألوان وبصل وزيتون.", descEn: "Spiced fajita chicken, colorful bell peppers, onions and cheese.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 190 }, { labelAr: "M - وسط", labelEn: "M", price: 235 }, { labelAr: "L - كبير", labelEn: "L", price: 280 }] },
    { id: "pz-bbq", category: "pizza", nameAr: "باربكيو", nameEn: "BBQ", descAr: "قطع دجاج مع صوص الباربكيو المدخن وموتزاريلا.", descEn: "Tender chicken glazed with smoky barbecue sauce and mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 190 }, { labelAr: "M - وسط", labelEn: "M", price: 235 }, { labelAr: "L - كبير", labelEn: "L", price: 280 }] },
    { id: "pz-ranch", category: "pizza", nameAr: "رانش", nameEn: "Ranch", descAr: "دجاج مشوي غني بصوص الرانش الكريمي وجبنة سايحة.", descEn: "Chicken pizza finished with creamy signature ranch drizzle.", imageKey: "pizza", popular: true, badgeAr: "الأكثر طلباً", badgeEn: "Popular", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 195 }, { labelAr: "M - وسط", labelEn: "M", price: 240 }, { labelAr: "L - كبير", labelEn: "L", price: 290 }] },
    { id: "pz-crunchy", category: "pizza", nameAr: "كرانشي", nameEn: "Crunchy", descAr: "قطع دجاج كرانشي مقرمشة فوق طبقة غنية من الموتزاريلا.", descEn: "Golden crunchy fried chicken pieces over bubbly mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 185 }, { labelAr: "M - وسط", labelEn: "M", price: 230 }, { labelAr: "L - كبير", labelEn: "L", price: 275 }] },
    { id: "pz-supreme", category: "pizza", nameAr: "سوبريم", nameEn: "Supreme", descAr: "توليفة غنية من اللحوم والخضار والزيتون والموتزاريلا.", descEn: "Classic loaded supreme with assorted meats, peppers and olives.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 200 }, { labelAr: "M - وسط", labelEn: "M", price: 250 }, { labelAr: "L - كبير", labelEn: "L", price: 300 }] },
    { id: "pz-chicken-pastrami", category: "pizza", nameAr: "فراخ بسطرمة", nameEn: "Chicken Pastrami", descAr: "مزيج شرقي رائع من الفراخ والبسطرمة والجبنة.", descEn: "Savory combination of seasoned chicken and cured pastrami.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 210 }, { labelAr: "M - وسط", labelEn: "M", price: 270 }, { labelAr: "L - كبير", labelEn: "L", price: 320 }] },
    { id: "pz-sheesh", category: "pizza", nameAr: "شيش", nameEn: "Sheesh", descAr: "قطع شيش طاووق مشوية بتتبيلة شرقية وموتزاريلا.", descEn: "Char-seasoned shish tawook chicken chunks and melted cheese.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 185 }, { labelAr: "M - وسط", labelEn: "M", price: 230 }, { labelAr: "L - كبير", labelEn: "L", price: 275 }] },
    { id: "pz-mix-chicken", category: "pizza", nameAr: "ميكس فراخ", nameEn: "Mix Chicken", descAr: "تشكيلة مميزة من أنواع الدجاج المتبل والمقرمش.", descEn: "Loaded mix of grilled, crispy and seasoned chicken toppings.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 200 }, { labelAr: "M - وسط", labelEn: "M", price: 250 }, { labelAr: "L - كبير", labelEn: "L", price: 300 }] },
    { id: "pz-minced-meat", category: "pizza", nameAr: "مفروم", nameEn: "Minced Meat", descAr: "لحم مفروم متبل مع فلفل وزيتون وموتزاريلا.", descEn: "Seasoned spiced minced beef with peppers and mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 210 }, { labelAr: "M - وسط", labelEn: "M", price: 260 }, { labelAr: "L - كبير", labelEn: "L", price: 320 }] },
    { id: "pz-sausage", category: "pizza", nameAr: "سجق بلدي", nameEn: "Sausage", descAr: "سجق بلدي طازج مع فلفل ألوان وطماطم وموتزاريلا.", descEn: "Authentic Egyptian oriental sausage with peppers and olives.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 200 }, { labelAr: "M - وسط", labelEn: "M", price: 250 }, { labelAr: "L - كبير", labelEn: "L", price: 300 }] },
    { id: "pz-pastrami", category: "pizza", nameAr: "بسطرمة", nameEn: "Pastrami", descAr: "شرائح بسطرمة شرقي غنية مع جبنة موتزاريلا.", descEn: "Rich cured pastrami slices baked with mozzarella cheese.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 185 }, { labelAr: "M - وسط", labelEn: "M", price: 225 }, { labelAr: "L - كبير", labelEn: "L", price: 275 }] },
    { id: "pz-hot-dog", category: "pizza", nameAr: "سوسيس", nameEn: "Hot Dog", descAr: "شرائح سوسيس مع جبنة موتزاريلا وصلصة بيتزا.", descEn: "Sliced hot dogs, mozzarella and tangy pizza sauce.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 180 }, { labelAr: "M - وسط", labelEn: "M", price: 220 }, { labelAr: "L - كبير", labelEn: "L", price: 270 }] },
    { id: "pz-pepperoni", category: "pizza", nameAr: "بيبروني", nameEn: "Pepperoni", descAr: "شرائح بيبروني فاخرة مقرمشة مع طبقة موتزاريلا غنية.", descEn: "Loaded beef pepperoni crisped over bubbly golden mozzarella.", imageKey: "pizza", popular: true, badgeAr: "كلاسيك", badgeEn: "Classic", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 195 }, { labelAr: "M - وسط", labelEn: "M", price: 230 }, { labelAr: "L - كبير", labelEn: "L", price: 285 }] },
    { id: "pz-smoked", category: "pizza", nameAr: "مدخن", nameEn: "Smoked", descAr: "تشكيلة لحوم مدخنة بطعم غني ومدخن.", descEn: "Savory assortment of smoked cold cuts and mozzarella.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 200 }, { labelAr: "M - وسط", labelEn: "M", price: 250 }, { labelAr: "L - كبير", labelEn: "L", price: 300 }] },
    { id: "pz-salami", category: "pizza", nameAr: "سلامي", nameEn: "Salami", descAr: "شرائح سلامي مع زيتون وموتزاريلا ذائبة.", descEn: "Flavorful beef salami slices with olives and cheese.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 180 }, { labelAr: "M - وسط", labelEn: "M", price: 220 }, { labelAr: "L - كبير", labelEn: "L", price: 270 }] },
    { id: "pz-steak", category: "pizza", nameAr: "ستيك", nameEn: "Steak", descAr: "قطع ستيك لحم طرية مشوية مع خضار وجبنة.", descEn: "Tender grilled steak strips with fresh peppers and cheese.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 220 }, { labelAr: "M - وسط", labelEn: "M", price: 270 }, { labelAr: "L - كبير", labelEn: "L", price: 330 }] },
    { id: "pz-mix-meat", category: "pizza", nameAr: "ميكس لحوم", nameEn: "Mix Meat", descAr: "تشكيلة سخية من اللحوم المشوية والشرقية لعشاق اللحوم.", descEn: "Hearty meat-lover blend of sausage, pastrami, salami and beef.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 220 }, { labelAr: "M - وسط", labelEn: "M", price: 275 }, { labelAr: "L - كبير", labelEn: "L", price: 335 }] },
    { id: "pz-mixato", category: "pizza", nameAr: "ميكساتو", nameEn: "Mixato", descAr: "توليفة درامستيكس الخاصة من المكونات الفاخرة والجبن.", descEn: "House-signature loaded mixato blend with rich toppings.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 200 }, { labelAr: "M - وسط", labelEn: "M", price: 250 }, { labelAr: "L - كبير", labelEn: "L", price: 300 }] },
    { id: "pz-formageo", category: "pizza", nameAr: "فورماجيو", nameEn: "Formageo", descAr: "بيتزا أجبان فاخرة رباعية بطعم كريمي استثنائي.", descEn: "Ultra-rich gourmet four-cheese blend baked to golden perfection.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 210 }, { labelAr: "M - وسط", labelEn: "M", price: 260 }, { labelAr: "L - كبير", labelEn: "L", price: 320 }] },
    { id: "pz-cheese-lava", category: "pizza", nameAr: "تشيز لافا", nameEn: "Cheese Lava", descAr: "بحر من الجبنة السايحة تتدفق فوق عجينة بيتزا درامستيكس.", descEn: "Volcanic layers of molten cheddar and mozzarella cheese.", imageKey: "pizza", popular: true, badgeAr: "تشيز لافا 🔥", badgeEn: "Cheese Lava", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 240 }, { labelAr: "M - وسط", labelEn: "M", price: 310 }, { labelAr: "L - كبير", labelEn: "L", price: 380 }] },
    { id: "pz-sea-ransh", category: "pizza", nameAr: "سي رانش", nameEn: "Sea Ransh", descAr: "مأكولات بحرية مع صوص الرانش الكريمي وجبنة موتزاريلا.", descEn: "Premium seafood medley topped with signature creamy ranch.", imageKey: "pizza", addonType: "pizza", variants: [{ labelAr: "S - صغير", labelEn: "S", price: 235 }, { labelAr: "M - وسط", labelEn: "M", price: 300 }, { labelAr: "L - كبير", labelEn: "L", price: 370 }] },

    // ================= CREPE (24 Items) =================
    { id: "cr-mozzarella", category: "crepe", nameAr: "موتزاريلا", nameEn: "Mozzarella", descAr: "كريب مقرمش محشو جبنة موتزاريلا سايحة.", descEn: "Crispy crepe stuffed with melted mozzarella cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 95 }] },
    { id: "cr-mix-cheese-plus", category: "crepe", nameAr: "ميكس تشيز بلس", nameEn: "Mix Cheese Plus", descAr: "تشكيلة أجبان مضاعفة داخل كريب ذهبي مقرمش.", descEn: "Extra generous blend of melted cheeses inside a crisp crepe.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 140 }] },
    { id: "cr-fries-mix-cheese", category: "crepe", nameAr: "بطاطس ميكس جبن", nameEn: "Fries Mix Cheese", descAr: "بطاطس مقرمشة مع ميكس أجبان ذائبة وصوص.", descEn: "Crispy golden fries with gooey melted cheese mix.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 120 }] },
    { id: "cr-chicken", category: "crepe", nameAr: "فراخ جرييل", nameEn: "Chicken", descAr: "قطع دجاج مشوية متبلة مع خضار وجبنة.", descEn: "Seasoned grilled chicken strips with veggies and cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 150 }] },
    { id: "cr-chicken-ranch", category: "crepe", nameAr: "تشيكن رانش", nameEn: "Chicken Ranch", descAr: "دجاج مشوي أو كرانشي مع صوص الرانش الغني.", descEn: "Tender chicken drenched in creamy signature ranch sauce.", imageKey: "crepe", popular: true, badgeAr: "الأكثر طلباً", badgeEn: "Popular", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 200 }] },
    { id: "cr-chicken-bbq", category: "crepe", nameAr: "تشيكن باربكيو", nameEn: "Chicken BBQ", descAr: "قطع دجاج مع صوص الباربكيو المدخن وجبنة.", descEn: "Grilled chicken glazed with smoky barbecue sauce.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 180 }] },
    { id: "cr-crunchy", category: "crepe", nameAr: "كرانشي", nameEn: "Crunchy", descAr: "تشيكن ستربس مقرمش مع جبنة ومخلل وصوص.", descEn: "Crispy fried chicken strips with melted cheese and sauce.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 170 }] },
    { id: "cr-super-crunchy", category: "crepe", nameAr: "سوبر كرانشي", nameEn: "Super Crunchy", descAr: "كمية مضاعفة من الكرانشي والجبنة السايحة والصوص.", descEn: "Double-loaded super crunchy chicken with extra cheese.", imageKey: "crepe", popular: true, badgeAr: "مقرمش", badgeEn: "Extra Crispy", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 195 }] },
    { id: "cr-fajita", category: "crepe", nameAr: "فاهيتا", nameEn: "Fajita", descAr: "شرائح دجاج فاهيتا مع فلفل ألوان وبصل وجبنة.", descEn: "Spiced fajita chicken with sautéed peppers and onions.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 180 }] },
    { id: "cr-sheesh", category: "crepe", nameAr: "شيش", nameEn: "Sheesh", descAr: "قطع شيش طاووق مشوية مع جبنة وصوص.", descEn: "Char-grilled shish tawook pieces wrapped with cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 170 }] },
    { id: "cr-mix-chicken", category: "crepe", nameAr: "ميكس فراخ", nameEn: "Mix Chicken", descAr: "خليط غني من أنواع الدجاج المتبل والمقرمش.", descEn: "Loaded combination of crispy and grilled chicken.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 195 }] },
    { id: "cr-doritos", category: "crepe", nameAr: "دوريتوس", nameEn: "Doritos", descAr: "كريب مقرمش بطبقة دوريتوس وجبنة شيدر وقطع دجاج.", descEn: "Crunchy Doritos chips layered with chicken and melted cheddar.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 195 }] },
    { id: "cr-cheetos", category: "crepe", nameAr: "شيتوس", nameEn: "Cheetos", descAr: "كريب غني بشيتوس مقرمش وصوص شيدر دافئ.", descEn: "Fiery crunchy Cheetos paired with chicken and cheese sauce.", imageKey: "crepe", spicy: true, addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 190 }] },
    { id: "cr-island", category: "crepe", nameAr: "أيلاند", nameEn: "Island", descAr: "نكهة مميزة مع صوص ثاوزند أيلاند ودجاج وجبنة.", descEn: "Savory crepe finished with signature island dressing.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 200 }] },
    { id: "cr-zinger", category: "crepe", nameAr: "زنجر", nameEn: "Zinger", descAr: "دجاج زنجر سبايسي مقرمش مع جبنة وصوص.", descEn: "Spicy zinger chicken fillet with melted cheese and sauce.", imageKey: "crepe", spicy: true, addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 180 }] },
    { id: "cr-supreme", category: "crepe", nameAr: "سوبريم", nameEn: "Supreme", descAr: "كريب سوبريم محشو ميكس لحوم وفراخ وجبن.", descEn: "Fully loaded supreme blend with savory fillings and cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 210 }] },
    { id: "cr-smash-burger", category: "crepe", nameAr: "سماش برجر", nameEn: "Smash Burger", descAr: "قطع سماش برجر مشوية مع جبنة شيدر وصوص برجر داخل الكريب.", descEn: "Juicy smash burger patties melted with cheddar inside a crepe.", imageKey: "crepe", popular: true, badgeAr: "تريند", badgeEn: "Trending", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 250 }] },
    { id: "cr-sausage", category: "crepe", nameAr: "سجق بلدي", nameEn: "Sausage", descAr: "سجق بلدي متبل مع فلفل وزيتون وموتزاريلا.", descEn: "Spiced oriental sausage with peppers and melted cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 180 }] },
    { id: "cr-hot-dog", category: "crepe", nameAr: "سوسيس", nameEn: "Hot Dog", descAr: "سوسيس مشوي مع جبنة وصوصات.", descEn: "Classic grilled hot dog crepe with melted cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 150 }] },
    { id: "cr-mexican", category: "crepe", nameAr: "مكسيكان", nameEn: "Mexican", descAr: "تتبيلة مكسيكية حارة مع خضار وهالبينو وجبنة.", descEn: "Zesty Mexican-spiced filling with jalapenos and cheese.", imageKey: "crepe", spicy: true, addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 170 }] },
    { id: "cr-mix-meat", category: "crepe", nameAr: "ميكس لحوم", nameEn: "Mix Meat", descAr: "تشكيلة لحوم شرقية مشوية ومميزة مع جبن.", descEn: "Savory mix of grilled meats loaded with cheese.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "كريب", labelEn: "Regular", price: 215 }] },
    { id: "cr-lkhpateta", category: "crepe", nameAr: "لخبطيطة", nameEn: "Lkhpateta", descAr: "الكريب الأشهر! ميكس ضخم من الفراخ واللحوم والجبن والصوصات.", descEn: "The iconic mega-mix crepe overflowing with meats, chicken and cheese.", imageKey: "crepe", popular: true, badgeAr: "ميجا 🔥", badgeEn: "Mega", addonType: "sandwich", variants: [{ labelAr: "عادي", labelEn: "Regular", price: 200 }, { labelAr: "سوبر", labelEn: "Super", price: 275 }] },
    { id: "cr-dynamite", category: "crepe", nameAr: "ديناميت", nameEn: "Dynamite", descAr: "نكهة متفجرة من الدجاج المقرمش وصوص الديناميت الحار.", descEn: "Explosive crispy chicken glazed with spicy dynamite sauce.", imageKey: "crepe", spicy: true, addonType: "sandwich", variants: [{ labelAr: "عادي", labelEn: "Regular", price: 210 }, { labelAr: "سوبر", labelEn: "Super", price: 270 }] },
    { id: "cr-cyclone", category: "crepe", nameAr: "سايكلون", nameEn: "Cyclone", descAr: "إعصار من الطعم الغني مع حشوة درامستيكس السبيشال.", descEn: "Signature specialty crepe packed with bold layers of flavor.", imageKey: "crepe", addonType: "sandwich", variants: [{ labelAr: "عادي", labelEn: "Regular", price: 200 }, { labelAr: "سوبر", labelEn: "Super", price: 280 }] }
  ]
};
