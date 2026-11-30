# الربط بين الموقع و Prolog

```
المتصفح (index.html + app.js)
      │  POST /api/recommend  (JSON)
      ▼
server.pl  ──► profile_from_dict/2  ──► top_careers/3 (rules.pl)
      ▲                                       │ بيقرأ الحقائق من knowledge_base.pl
      │  JSON: {careers:[...]}                ▼
المتصفح بيرسم الكروت  ◄───────────────  أفضل 3 وظايف
```

## الخطوات
1. **المستخدم يجاوب** على 5 أسئلة (اهتمامات، مهارات، مستوى، أسلوب شغل، أولويات). `app.js` بيجمعهم في كائن واحد.
2. **الإرسال**: `fetch('/api/recommend')` بيبعت JSON زي:
   ```json
   {"interests":["ui"],"skills":["javascript","git"],"level":2,"env":"team","priorities":["creative","growth"]}
   ```
3. **الاستقبال**: `server.pl` يقرأ الـ JSON بـ `http_read_json_dict/2` ويحوّله لـ term:
   `profile(Interests, Skills, Level, Env, Priorities)`.
4. **الاستنتاج**: `top_careers/3` في `rules.pl` بيحسب `score/4` لكل وظيفة في القاعدة:
   - 35% تطابق الاهتمامات
   - 30% تطابق المهارات المطلوبة
   - 15% تطابق الأولويات
   - 10% أسلوب الشغل
   - 10% مناسبة المستوى
   وبعدها يرتّب تنازلياً ويختار أول 3.
5. **قواعد الشرح**: لكل وظيفة بيتولّد `rules` (مثلاً `skill_ready`, `level_ok`) والواجهة بتترجمها لجمل عربي/إنجليزي.
6. **الروابط**: `job_links/3` يبني رابط بحث WUZZUF و We Work Remotely من `search_term/2`.
7. **الرد**: `reply_json_dict/1` يرجّع النتيجة، و `app.js` يعرضها في كروت.

## ليه الفصل ده؟
- المعرفة (`knowledge_base.pl`) منفصلة عن القواعد (`rules.pl`)، ودي أساس أي Knowledge Base System.
- الواجهة معندهاش أي منطق قرار، فأي تعديل على التوصية بيتم في Prolog بس.
