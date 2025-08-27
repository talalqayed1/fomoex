# نشر المشروع على Vercel

## إضافة متغيرات البيئة في Vercel

1. اذهب إلى [Vercel Dashboard](https://vercel.com/dashboard)
2. اختر مشروعك: `fomoex`
3. اذهب إلى **Settings** > **Environment Variables**
4. أضف المتغيرات التالية:

### متغيرات الواجهة الأمامية (Frontend)
\`\`\`
NEXT_PUBLIC_SUPABASE_URL = https://zyltnquabswejiododeh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5bHRxbnVhYnN3ZWppb2RvZGVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxMzQwNDQsImV4cCI6MjA3MTcxMDA0NH0.NMNBKuUrEYFEd5u4FeLky-2oCpYE4MDkYBFa61Gyhjk
\`\`\`

### متغيرات الخادم (Server-side Only)
\`\`\`
SUPABASE_SERVICE_ROLE_KEY = sb_secret_G2tpCcNK1xmw7uk2jHLHYw_XtBA_CH
\`\`\`

## خطوات النشر

1. أضف جميع المتغيرات أعلاه في إعدادات Vercel
2. اختر البيئات: **Production**, **Preview**, **Development**
3. احفظ التغييرات
4. قم بإعادة نشر المشروع (Redeploy)

## ملاحظات مهمة

⚠️ **تأكد من استخدام البادئة `NEXT_PUBLIC_` للمتغيرات التي تحتاجها الواجهة الأمامية**

⚠️ **لا تضع البادئة `NEXT_PUBLIC_` للمفاتيح السرية مثل `SERVICE_ROLE_KEY`**

## رابط المشروع
https://fomoex.vercel.app/
