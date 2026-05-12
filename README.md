# ⚽ Derby Day — ديربي داي

> لعبة كرة القدم التفاعلية الأولى — تحدي أصحابك في 10+ أوضاع مختلفة!

![Derby Day](https://img.shields.io/badge/Derby%20Day-v13-00ff88?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48dGV4dCB5PSIuOWVtIiBmb250LXNpemU9IjkwIj7imr3vuI88L3RleHQ+PC9zdmc+&labelColor=020810)

## 🎮 أوضاع اللعب

| الوضع | الوصف |
|-------|-------|
| 🏟️ **ديربي داي** | أسئلة ترتيب — رتب أفضل 10 لاعبين/أندية |
| ⚽ **المسيرة** | اعرف اللاعب من أنديته |
| 🧠 **معزة تعرف** | اذكر أكبر عدد من الإجابات |
| 📋 **التشكيلة** | اعرف تشكيلة مباريات تاريخية |
| 🔬 **الكيمياء** | اذكر لاعب مشترك بين ناديين |
| 📊 **الإحصائيات** | خمن إحصائيات اللاعبين |
| 🌍 **الجنسية** | اعرف جنسية اللاعب |
| 🃏 **بطاقات FIFA** | تحدي بطاقات اللاعبين |
| 🔥 **تحت الضغط** | أسئلة سريعة بنظام الكومبو |
| ⚡ **أسئلة السرعة** | الأسرع يكسب! |
| 💀 **المستحيل** | أصعب أسئلة كرة القدم |
| 🎯 **سولو** | العب لوحدك ضد الوقت |

## 🚀 التشغيل

### محلياً
```bash
# افتح index.html مباشرة في المتصفح
# أو استخدم أي خادم محلي:

# Python
python -m http.server 8000

# Node.js
npx serve .

# VS Code
# استخدم Live Server Extension
```

### GitHub Pages
1. ارفع المشروع على GitHub
2. اذهب لـ **Settings → Pages**
3. اختر **Source: Deploy from a branch**
4. اختر **Branch: main** و **/ (root)**
5. اضغط **Save**

## 📁 هيكل المشروع

```
derby-day/
├── index.html                 # الصفحة الرئيسية
├── css/
│   └── styles.css             # جميع التنسيقات
├── js/
│   ├── core.js                # المحرك الأساسي والتنقل
│   ├── data/                  # ملفات البيانات
│   │   ├── logos.js           # شعارات الأندية والمنتخبات
│   │   ├── questions.js       # أسئلة ديربي داي
│   │   ├── career.js          # بيانات المسيرة
│   │   ├── maaza.js           # أسئلة معزة تعرف
│   │   ├── tashkila.js        # بيانات التشكيلات
│   │   ├── kimya.js           # بيانات الكيمياء
│   │   ├── nationality.js     # بيانات الجنسية
│   │   └── cards.js           # بيانات بطاقات FIFA
│   └── games/                 # منطق الأوضاع
│       ├── maaza.js           # منطق معزة تعرف
│       ├── tashkila.js        # منطق التشكيلة
│       ├── systems.js         # الصوت ولوحة المتصدرين
│       ├── kimya.js           # منطق الكيمياء
│       ├── stats.js           # منطق الإحصائيات
│       ├── pressure.js        # منطق تحت الضغط
│       ├── extended.js        # الميزات الإضافية والهوكس
│       └── speed_impossible.js # السرعة والمستحيل
├── README.md
├── LICENSE
└── .gitignore
```

## 🛠️ التقنيات

- **HTML5** — هيكل اللعبة
- **CSS3** — تصميم Premium مع تأثيرات بصرية متقدمة
- **Vanilla JavaScript** — بدون مكتبات خارجية
- **Web Audio API** — نظام الأصوات
- **LocalStorage** — حفظ التقدم والإنجازات

## 📊 الإحصائيات

- 🎯 **300+** لاعب في قاعدة البيانات
- 📝 **250+** سؤال متنوع
- ⚽ **35+** تشكيلة مباراة تاريخية
- 🏆 **12** وضع لعب مختلف

## 📄 الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE).
