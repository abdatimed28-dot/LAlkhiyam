# الخيام - Alkhiyam

تطبيق تواصل اجتماعي. يبني GitHub ملف APK تلقائياً.

## الخطوات
1. أنشئ مستودعاً جديداً على GitHub (Public أو Private).
2. ارفع كل محتويات هذا المجلد إلى المستودع (بما فيها مجلد `.github`).
3. من تبويب Actions انتظر انتهاء "Build APK" (من 4 إلى 8 دقائق).
4. افتح تبويب Releases ثم "الخيام - أحدث إصدار" ونزّل `alkhiyam.apk` على هاتفك.
5. عند التثبيت اسمح بالتثبيت من مصادر غير معروفة لمتصفحك.

لتحديث التطبيق: عدّل `www/index.html` وارفعه، وسيُبنى APK جديد.

## بناء نسخة تجريبية من الفرع Sss

يوجد سير عمل مستقل باسم **Build APK - Sss preview**. يبني الملفات `index.html` و`app.js` و`app.css` المرفوعة في جذر الفرع إلى حزمة Android داخل `www/`، ثم يرفع ملف APK كتذكرة Artifact في GitHub Actions. هذا المسار التجريبي لا ينشر إصداراً على GitHub Releases ولا يغيّر `main`.

<!-- build trigger: tentative scene update -->
