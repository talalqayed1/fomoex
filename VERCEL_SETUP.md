# إعداد متغيرات البيئة في Vercel

## الخطوات المطلوبة:

### 1. الدخول إلى إعدادات المشروع
- اذهب إلى: https://vercel.com/dashboard
- اختر مشروع `fomoex`
- انقر على تبويب **Settings**
- اختر **Environment Variables** من القائمة الجانبية

### 2. إضافة المتغيرات التالية:

#### المتغير الأول:
- **Name:** `NEXT_PUBLIC_SUPABASE_URL`
- **Value:** `https://zyltqnuabswejiododeh.supabase.co`
- **Environment:** Production, Preview, Development

#### المتغير الثاني:
- **Name:** `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5bHRxbnVhYnN3ZWppb2RvZGVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxMzQwNDQsImV4cCI6MjA3MTcxMDA0NH0.NMNBKuUrEYFEd5u4FeLky-2oCpYE4MDkYBFa61Gyhjk`
- **Environment:** Production, Preview, Development

#### المتغير الثالث (للخادم فقط):
- **Name:** `SUPABASE_SERVICE_ROLE_KEY`
- **Value:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5bHRxbnVhYnN3ZWppb2RvZGVoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjEzNDA0NCwiZXhwIjoyMDcxNzEwMDQ0fQ.dh-QltGEOnOZmgJEh66_8SI-jwPJTuGFfC7gp-OptDw`
- **Environment:** Production, Preview, Development

### 3. إعادة النشر
بعد إضافة جميع المتغيرات:
- اذهب إلى تبويب **Deployments**
- انقر على النقاط الثلاث (...) بجانب آخر deployment
- اختر **Redeploy**
- أو ادفع commit جديد إلى GitHub

## ملاحظات مهمة:
- ✅ المتغيرات التي تبدأ بـ `NEXT_PUBLIC_` متاحة للواجهة الأمامية
- ⚠️ `SERVICE_ROLE_KEY` للخادم فقط ولا يُعرض في المتصفح
- 🔄 إعادة النشر مطلوبة لتفعيل المتغيرات الجديدة

## التحقق من النجاح:
بعد إعادة النشر، تأكد من أن الموقع يعمل على:
https://fomoex.vercel.app
