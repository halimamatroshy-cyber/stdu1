# EduSat AI - Smart School Network Radar

منصة ذكية لمراقبة شبكات المدارس وضمان استمرارية الإنترنت، مع محاكاة الذكاء الاصطناعي للتنبؤ بالأعطال، ومحاكاة التحويل إلى الاتصال الفضائي عند الانقطاع.

## التشغيل السريع (Bolt.new)
1. الصق كل الملفات في مشروع جديد.
2. شغّل: `npm install`
3. شغّل: `npm run dev`
4. سجّل الدخول بأي بريد وكلمة مرور (بيانات تجريبية) واختر الدور: مدير الوزارة / مسؤول المدرسة.

التطبيق يعمل مباشرة على بيانات تجريبية محلية (Mock Data) داخل `src/data/mockData.ts` — لا حاجة لإعداد Supabase لتجربته.

## ربط Supabase (اختياري للإنتاج)
1. أنشئ مشروع على supabase.com
2. نفّذ ملف `supabase/schema.sql` في SQL Editor
3. أضف في `.env`:
```
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```
4. استبدل استدعاءات `NetworkContext` باستعلامات Supabase الحقيقية (`supabase.from('schools').select()` إلخ).

## الصفحات
- `/` تسجيل الدخول (مدير الوزارة / مسؤول المدرسة)
- `/dashboard` لوحة التحكم الرئيسية + خريطة عُمان الحية
- `/school/:id` تفاصيل المدرسة + تنبؤ الذكاء الاصطناعي + زر تفعيل القمر الصناعي
- `/radar` مركز التحكم بالرادار الذكي
- `/reports` التقارير اليومية ونسب التوفر

## المكدس التقني
React + TypeScript + Vite, Tailwind CSS, مكونات بأسلوب shadcn/ui، Recharts، React-Leaflet، Supabase (اختياري).
