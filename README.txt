ليان — قالب موقع لصالون وسبا
================================

الملفات:
  index.html      الرئيسية
  services.html   الخدمات والأسعار
  service.html    صفحة خدمة واحدة (service.html?id=keratin)
  team.html       الفريق
  gallery.html    المعرض
  offers.html     العروض
  contact.html    التواصل + نموذج الحجز
  case-study.html دراسة الحالة (مش جزء من القالب اللي يتباع — امسحها قبل البيع)

أهم تعديل: رقم واتساب
  افتح assets/js/config.js وعدّل:
    whatsapp: "201000000000"   ← رقمك بصيغة دولية من غير + أو مسافات
    phone:    "+20 100 000 0000"
    email:    "hello@example.com"

باقي الإعدادات في نفس الملف: اللغة الافتراضية، الباليتة (rose / sage / lavender / noir)،
مواعيد العمل، مدة الموعد، وإظهار مبدّل الألوان (خليه false على موقع عميل حقيقي).

كل النصوص في content/ar.json و content/en.json — مش محتاج تلمس HTML.

الخطوط: Tajawal و Cormorant Garamond، مستضافة محليًا في assets/fonts (رخصة OFL).
الرسومات كلها SVG مرسومة بالكود في assets/js/art.js.

الموقع static بالكامل: ارفع الفولدر على أي استضافة، مفيش build ولا سيرفر.
