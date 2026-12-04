# ENG. AHMED ABDOELKREEM — Portfolio

موقع Portfolio ثنائي اللغة ومتجاوب للمهندس أحمد عبد الكريم. بُني كواجهة ثابتة خفيفة، ويشمل سيرة ذاتية قابلة للتنزيل ومشروعات مهنية وبيانات ملف منظمة قابلة لإعادة الاستخدام.

## الروابط العامة

- الملف المهني: <https://a75m3d.github.io/Eng.AHMED/>
- السيرة الذاتية PDF: <https://a75m3d.github.io/Eng.AHMED/cv.pdf>
- بيانات الملف المهني: <https://a75m3d.github.io/Eng.AHMED/profile.json>
- سكربت بطاقة الملف القابلة للتضمين: <https://a75m3d.github.io/Eng.AHMED/embed/profile-card.js>

## تضمين بطاقة الملف في موقع آخر

```html
<div id="ahmed-profile-card"></div>
<script
  src="https://a75m3d.github.io/Eng.AHMED/embed/profile-card.js"
  data-target="#ahmed-profile-card"
  defer
></script>
```

تُعرض البطاقة داخل iframe مستقل عن أنماط الموقع المضيف، وتستخدم بيانات الملف والصورة وملف CV المنشورة في هذا المستودع. ولإضافة رابط فقط استخدم رابط الملف المهني أو رابط `cv.pdf` أعلاه.

## المعاينة والبناء

```bash
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
node scripts/build.mjs
```

ينسخ أمر البناء محتوى `site/` إلى `dist/`. سير عمل GitHub Pages يرفع مجلد `dist/` عند تحديث فرع `main`.
