# دليل إعداد متغيرات البيئة في Vercel

## خطوات إضافة متغيرات البيئة:

### 1. الدخول إلى لوحة تحكم Vercel
- اذهب إلى [vercel.com](https://vercel.com)
- سجل الدخول إلى حسابك
- اختر مشروع `fomoex`

### 2. الوصول إلى إعدادات المشروع
- انقر على تبويب **Settings**
- اختر **Environment Variables** من القائمة الجانبية

### 3. إضافة المتغيرات التالية:

#### المتغير الأول:
- **Name:** `NEXT_PUBLIC_SUPABASE_URL`
- **Value:** `https://zyltqnuabswejiododeh.supabase.co`
- **Environments:** Production, Preview, Development ✅

#### المتغير الثاني:
- **Name:** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value:** `sb_publishable_KOGtcLensOEEuzxi0V78fg_1Sdlqw5s`
- **Environments:** Production, Preview, Development ✅

#### المتغير الثالث:
- **Name:** `SUPABASE_SERVICE_ROLE_KEY`
- **Value:** `sb_secret_G2tpCcNK1xmw7uk2jHLHYw_XtBA_CH5`
- **Environments:** Production, Preview, Development ✅

### 4. إعادة النشر
بعد إضافة جميع المتغيرات:
- اذهب إلى تبويب **Deployments**
- انقر على **Redeploy** للنشر الأخير
- أو ادفع تغيير جديد إلى GitHub لتشغيل نشر تلقائي

## ⚠️ ملاحظات مهمة:

1. **تصحيح URL:** لاحظت وجود مسافة في URL المقدم. الـ URL الصحيح هو:
   `https://zyltqnuabswejiododeh.supabase.co` (بدون مسافة)

2. **أمان المتغيرات:**
   - `NEXT_PUBLIC_*` متغيرات عامة (آمنة للواجهة الأمامية)
   - `SUPABASE_SERVICE_ROLE_KEY` متغير سري (للخادم فقط)

3. **التحقق من النجاح:**
   - بعد إعادة النشر، تحقق من عمل الموقع
   - تأكد من عدم وجود أخطاء في Console

## 🔗 روابط مفيدة:
- [وثائق Vercel للمتغيرات](https://vercel.com/docs/concepts/projects/environment-variables)
- [وثائق Supabase مع Next.js](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
\`\`\`

```env file="" isHidden
