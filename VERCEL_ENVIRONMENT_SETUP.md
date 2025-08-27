# دليل إعداد متغيرات البيئة في Vercel

## خطوات إضافة متغيرات البيئة:

### 1. الدخول إلى لوحة تحكم Vercel
- اذهب إلى: https://vercel.com/dashboard
- اختر مشروعك: **fomoex**

### 2. الوصول إلى إعدادات المشروع
- انقر على **Settings** في الشريط العلوي
- اختر **Environment Variables** من القائمة الجانبية

### 3. إضافة المتغيرات التالية:

#### المتغير الأول:
- **Name**: `NEXT_PUBLIC_SUPABASE_URL`
- **Value**: `https://zyltqnuabswejiododeh.supabase.co`
- **Environments**: ✅ Production ✅ Preview ✅ Development

#### المتغير الثاني:
- **Name**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value**: `sb_publishable_KOGtcLensOEEuzxi0V78fg_1Sdlqw5s`
- **Environments**: ✅ Production ✅ Preview ✅ Development

#### المتغير الثالث:
- **Name**: `SUPABASE_SERVICE_ROLE_KEY`
- **Value**: `sb_secret_G2tpCcNK1xmw7uk2jHLHYw_XtBA_CH5`
- **Environments**: ✅ Production ✅ Preview ✅ Development

### 4. حفظ المتغيرات
- انقر على **Add** لكل متغير
- تأكد من تحديد جميع البيئات الثلاث

### 5. إعادة النشر
- اذهب إلى تبويب **Deployments**
- انقر على **Redeploy** للنشر الأخير
- أو ادفع تغيير جديد إلى Git لتشغيل نشر تلقائي

## ملاحظات مهمة:

⚠️ **تصحيح URL**: لاحظت وجود مسافة في URL المقدم. الـ URL الصحيح هو:
`https://zyltqnuabswejiododeh.supabase.co` (بدون مسافات)

🔒 **الأمان**:
- `NEXT_PUBLIC_*` متغيرات عامة (يمكن الوصول إليها من المتصفح)
- `SUPABASE_SERVICE_ROLE_KEY` متغير سري (للخادم فقط)

✅ **التحقق من النجاح**:
بعد إعادة النشر، يجب أن يعمل الموقع بدون أخطاء اتصال بقاعدة البيانات.

## رابط المشروع:
https://fomoex.vercel.app
\`\`\`

```env file="" isHidden
