# STACK HOUSE V3 FINAL — Cinematic Frontend

**Project status:** Complete frontend implementation for review; **no backend, no real payments, no real restaurant orders or confirmed locations.** Product prices and fees are example USD figures until verified business data and services are connected.

## تشغيل المشروع على Windows مع VS Code

1. فك ضغط `STACK_HOUSE_V3_FINAL.zip`.
2. افتح **مجلد `STACK_HOUSE_V3_FINAL` الداخلي** في VS Code (Open Folder).
3. افتح `index.html`، ثم اضغط **Open with Live Server**.
4. رح يفتح الموقع عادة على `http://127.0.0.1:5500/index.html`. استخدم روابط القائمة للتنقل.

**ما بدك Python أو PHP أو XAMPP أو MySQL.** الموقع HTML/CSS/Vanilla JS؛ يحتاج Live Server بدل `file://` بسبب ES Modules. يحتاج الإنترنت لتحميل Google Fonts وGSAP من CDN. **إذا GSAP مش متوفر، فيه Native Sticky Scroll fallback للبرغر ودخول المطعم** حتى ما تظل الحركة عند 00%.

## صفحات المشروع

- `index.html`: افتتاحية الشواية التفاعلية، قسم THE HOUSE STANDARD، قصة النار، Signature Burgers، **Burger Scroll Journey المحفوظ**، زيارة المطعم.
- `menu.html`: بحث وتصنيفات وقائمة منتجات.
- `product.html?id=double-cheese`: تفاصيل منتج، إضافات، كمية، وسلة.
- `cart.html`: السلة والإجماليات.
- `checkout.html`: ثلاث مراحل Delivery / Payment / Confirm، مع معاينة غير حقيقية.
- `story.html`: قصة بصور ومشاهد Fire & Cheese.
- `locations.html`: فيديوهَا دخول المطعم مع انتقال مقصود، ومعلومات مواقع غير مؤكدة بدون عناوين مختلقة.
- `success.html`: معاينة التأكيد، **لا تمثّل إرسال طلب حقيقي**.

## بنية الملفات

- `css/styles.css` — التنسيق الأساسي.
- `css/v2.css` — تصميم الأقسام والـResponsive.
- `css/v3.css` — الإصلاحات النهائية للواجهة، الكونتراست، الـCheckout والموبايل.
- `js/catalog.js` — بيانات المنتجات والأسعار التجريبية.
- `js/cart.js` — السلة وLocalStorage، **منطقها محفوظ دون تغييرات**.
- `js/checkout-validation.js` — تحقق حقول Delivery/Pickup قابل للاختبار مستقلًا.
- `js/app.js` — بناء الصفحات والتفاعل والأحداث.
- `js/motion.js` — تهيئة GSAP والبديل المستقل عند تعذر التحميل.
- `js/motion/scroll-driver.js` — واجهة موحدة لـScrollTrigger أو Native Sticky fallback.
- `js/motion/assembly.js` — Progress/Stepper وربط فيديو البرغر بالسكرول؛ Mobile يستعمل 21 إطارًا من الفيديو الحقيقي.
- `js/motion/walkthrough.js` — مشهدا المطعم وTransition وصور Mobile.
- `js/motion/video-scrubber.js` — تنسيق seek الفيديو.
- `assets/videos/burger-assembly-cinematic.mp4` — معالجة أصلية **بدون قص أو إزالة مكونات**؛ تعتيم ناعم للأطراف، 848×480 كما في المصدر.
- `assets/videos/burger-assembly-scrub.mp4` و`burger-assembly.mp4` — النسخ الأصلية محفوظة للرجوع.
- `assets/images/assembly-frames/` — 21 صورة لنسخة الموبايل قليلة التكلفة.
- `assets/videos/location-entrance.mp4` و`location-interior.mp4` — مشهدا الدخول والاستكشاف.

## أوامر فحص اختيارية

إذا Node.js موجود على جهازك:

```bash
node --test tests/*.test.mjs
node --check js/app.js
```

مراجعة الـBrowser الفعلية مهمة: جرّب Chrome/Edge مع الإنترنت، تمرير البرغر والرجوع عدة مرات، دخول المطعم، وقياسات Mobile. راجع `QA_REPORT.md` لمعرفة ما اختُبر فعلًا وما بقي بحاجة اختبار على الأجهزة.

## القيود المهمّة

- الفيديو الأصلي للبرغر 848×480، فلا توجد تفاصيل 4K حقيقية لرفعها. استخدمنا معالجة تحافظ على البنية، ولم ندمج نسخة GrabCut ذات الكادر المقصوص.
- الفيديوهان الخاصان بالمطعم مش لقطة واحدة متطابقة في المنظور؛ بينهما انتقال قصصي داكن متعمّد.
- Checkout معاينة واجهة فقط: لا توجد قاعدة بيانات أو بوابة دفع أو حفظ بيانات بطاقة؛ السلة لا تُحذف عند إكمال المعاينة.
- مفتاح السلة المحفوظ `stack-house-demo-cart-v1` لم يتغير، وبالتالي السلة من النسخ السابقة تظل قابلة للقراءة.


## New: Scroll-Controlled Fire-to-Stack Opening

The home page now opens with a full-screen 10-second Gemini cooking video, advanced only by scrolling (not autoplay). It shows fire, smash, cheese, assembly and final burger, with synchronized typography, a progress indicator, and a **Skip Intro** link. After the scroll opening, the user enters an original editorial **THE HOUSE STANDARD** section rather than seeing a repeated burger photo and headline. **The lower Burger Scroll Journey remains on the homepage exactly as requested**, with its own scrubber and five progress chapters; only the old separate full-screen Final Reveal section is removed because the opening film now has that reveal.

**No Python, PHP or Laravel required to preview:** open `index.html` with VS Code Live Server. See `CINEMATIC_INTRO_GUIDE.md` for details, responsive fallbacks, and how the motion is initialized.


## LAST REVISION — Lower Burger Assembly explicitly preserved

The user specifically requested that the **burger-assembly film below the landing intro MUST NOT be removed**. `#scroll-journey`, `data-assembly-video`, `js/motion/assembly.js`, the desktop MP4 and all 21 mobile storyboard frames are included and connected. The opening video and the lower burger-assembly sequence are **two distinct intentional sections**.

The repeated hero photograph/headline were replaced with an editorial chapter, and the old standalone `#final-reveal` block was removed; **neither change removes the lower burger assembly**. This is a frontend preview; no real order is submitted.
