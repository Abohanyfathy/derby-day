import re

text = """
نادي زد (ZED FC): 373168
الاتحاد السكندري (Al-Ittihad Alexandria): 35187
المقاولون العرب (Al Mokawloon): 498773
طلائع الجيش (Tala'ea El-Gaish): 43561
البنك الأهلي المصري (National Bank of Egypt): 266626
نادي مودرن سبورت (Modern Sport FC): 265830
نادي الجونة (El Gouna FC): 43565
بتروجيت (Petrojet): 43567                                      الاسماعيلي 42366                                                أبوقير للأسمدة (Abu Qair Semad): 276648
بترول أسيوط (Asyut Petroleum): 270807
القناة (Canal SC): 134190
نادي مسار (FC Masar): 933430
بروكسي (Proxy SC): 455466
السكة الحديد (El Seka EL Hadid): 404352
التررسانة (Tersana SC): 266949
مالية كفر الزيات (Malyet Kafr El Zayat): 187861
الانتاج الحربي 43562                                             اسوان 209028                                                    وي 395100                                                        المنصورة 187860                                                **Premier League:**

Arsenal - أرسنال - 42
Manchester City - مانشستر سيتي - 17
Manchester United - مانشستر يونايتد - 35
Liverpool - ليفربول - 44
Aston Villa - أستون فيلا - 40
Brighton - برايتون - 30
Bournemouth - بورنموث - 60
Chelsea - تشيلسي - 38
Brentford - برينتفورد - 50
Fulham - فولهام - 43
Everton - إيفرتون - 48
Sunderland - سندرلاند - 41
Crystal Palace - كريستال بالاس - 7
Newcastle United - نيوكاسل يونايتد - 39
Leeds United - ليدز يونايتد - 34
Nottingham Forest - نوتينغهام فورست - 14
West Ham United - وست هام يونايتد - 37
Tottenham Hotspur - توتنهام هوتسبور - 33
Burnley - بيرنلي - 6
Wolverhampton - وولفرهامبتون - 3

---

**Championship:**

Queens Park Rangers - كوينز بارك رينجرز - 1
Portsmouth - بورتسموث - 2
West Bromwich Albion - وست بروميتش ألبيون - 8
Birmingham City - بيرمنغهام سيتي - 9
Coventry City - كوفنتري سيتي - 11
Sheffield Wednesday - شيفيلد وينزداي - 12
Sheffield United - شيفيلد يونايتد - 15
Preston North End - بريستون نورث إند - 21
Watford - واتفورد - 24
Millwall - ميلووول - 25
Derby County - ديربي كاونتي - 27
Stoke City - ستوك سيتي - 29
Leicester City - ليستر سيتي - 31
Ipswich Town - إبسويتش تاون - 32
Middlesbrough - ميدلزبرة - 36
Charlton Athletic - تشارلتون أتلتيك - 47
Southampton - ساوثهامبتون - 45
Blackburn Rovers - بلاكبيرن روفرز - 46
Bristol City - بريستول سيتي - 58
Wrexham - ريكسهام - 64
Swansea City - سوانزي سيتي - 74
Oxford United - أوكسفورد يونايتد - 95
Hull City - هال سيتي - 96
Norwich City - نوريتش سيتي - 263                                          LaLiga 2025/26:
Barcelona - برشلونة - 2817
Real Madrid - ريال مدريد - 2829
Villarreal - فياريال - 2819
Atlético Madrid - أتلتيكو مدريد - 2836
Real Betis - ريال بيتيس - 2816
Celta Vigo - سيلتا فيغو - 2821
Getafe - خيتافي - 2859
Real Sociedad - ريال سوسيداد - 2824
Athletic Club - أتلتيك بيلباو - 2825
Osasuna - أوساسونا - 2820
Espanyol - إسبانيول - 2814
Girona - جيرونا - 24264
Valencia - فالنسيا - 2828
Elche - إلتشي - 2846
Mallorca - مايوركا - 2826
Rayo Vallecano - رايو فاييكانو - 2818
Sevilla - إشبيلية - 2833
Deportivo Alavés - ألافيس - 2885
Levante - ليفانتي - 2849
Real Oviedo - ريال أوفييدو - 2851                         **LaLiga 2 2025/26:**

Racing de Santander - راسينج سانتاندر - 2835
Almería - ألميريا - 2858
CD Castellón - كاستيون - 5067
Deportivo La Coruña - ديبورتيفو لاكورونيا - 2832
Las Palmas - لاس بالماس - 6577
Málaga - مالاجا - 2830
Burgos CF - بورغوس - 2854
Eibar - إيبار - 2839
FC Andorra - أندورا - 324871
Sporting Gijón - سبورتينغ خيخون - 2852
Córdoba - قرطبة - 2850
AD Ceuta - سيوتا - 2869
Albacete - ألباسيتي - 2848
Granada - غرناطة - 33779
Leganés - ليغانيس - 2845
Real Sociedad B - ريال سوسيداد بي - 24360
Real Valladolid - ريال بلد الوليد - 2831
Cádiz - قادش - 4488
Real Zaragoza - ريال سرقسطة - 2815
Mirandés - ميرانديس - 35092
Huesca - هويسكا - 24265
Cultural Leonesa - كولتورال ليونيسا - 2868                **🇩🇪 Bundesliga**

Bayern München - بايرن ميونخ - 2672
Borussia Dortmund - بوروسيا دورتموند - 2673
RB Leipzig - آر بي لايبزيغ - 36360
VfB Stuttgart - شتوتغارت - 2677
TSG Hoffenheim - هوفنهايم - 2569
Bayer Leverkusen - باير ليفركوزن - 2681
Eintracht Frankfurt - آينتراخت فرانكفورت - 2674
SC Freiburg - فرايبورغ - 2538
FC Augsburg - أوغسبورغ - 2600
1. FSV Mainz 05 - ماينز 05 - 2556
SV Werder Bremen - فيردر بريمن - 2534
1. FC Union Berlin - يونيون برلين - 2547
1. FC Köln - كولن - 2671
Borussia Mönchengladbach - مونشنغلادباخ - 2527
Hamburger SV - هامبورغ - 2676
FC St. Pauli - سانت باولي - 2526
VfL Wolfsburg - فولفسبورغ - 2524
1. FC Heidenheim - هايدنهايم - 5885             **🇩🇪 2. Bundesliga 2025/26**

FC Schalke 04 - شالكه - 2530
SC Paderborn 07 - بادربورن - 2561
Hannover 96 - هانوفر - 2541
SV 07 Elversberg - إلفيرسبرغ - 2598
Darmstadt 98 - دارمشتات - 2576
Hertha BSC - هيرتا برلين - 2528
1. FC Kaiserslautern - كايزرسلاوترن - 2675
Karlsruher SC - كارلسروه - 2553
1. FC Nürnberg - نورنبرغ - 2523
VfL Bochum 1848 - بوخوم - 2542
SG Dynamo Dresden - دينامو درسدن - 2595
Holstein Kiel - هولشتاين كيل - 2573
Arminia Bielefeld - بيليفيلد - 2540
Fortuna Düsseldorf - فورتونا دوسلدورف - 2588
1. FC Magdeburg - ماغديبورغ - 2591
Eintracht Braunschweig - براونشفايغ - 2557
SpVgg Greuther Fürth - غرويتر فورث - 2551
Preußen Münster - مونستر - 2590                      **🇮🇹 Serie A 2025/26**

Inter - إنتر ميلان - 2697
Milan - ميلان - 2692
Napoli - نابولي - 2714
Juventus - يوفنتوس - 2687
Como - كومو - 2704
Roma - روما - 2702
Atalanta - أتالانتا - 2686
Bologna - بولونيا - 2685
Lazio - لاتسيو - 2699
Sassuolo - ساسولو - 2793
Udinese - أودينيزي - 2695
Torino - تورينو - 2696
Genoa - جنوى - 2713
Parma - بارما - 2690
Fiorentina - فيورنتينا - 2693
Cagliari - كالياري - 2719
Cremonese - كريمونيزي - 2761
Lecce - ليتشي - 2689
Hellas Verona - هيلاس فيرونا - 2701
Pisa - بيزا - 2737                                             الصفحة ما وضحتش الـ standings كاملة، هدور على باقي الأندية.الـ ID بتاع Südtirol: **2760**

دلوقتي عندي كل الـ IDs، اتفضل:

**🇮🇹 Serie B 2025/26**

Venezia - فينيتسيا - 2688
Frosinone - فروسينوني - 2801
Monza - مونزا - 2729
Palermo - باليرمو - 2715
Catanzaro - كاتانزارو - 2796
Modena - مودينا - 2706
Juve Stabia - يوفي ستابيا - 5324
Avellino - أفيلينو - 2730
Cesena - تشيزينا - 2742
Mantova - مانتوفا - 2770
Carrarese - كارارزي - 2745
Sampdoria - سامبدوريا - 2711
Padova - بادوفا - 2741
Empoli - إمبولي - 2705
Südtirol - سودتيرول - 2760
Virtus Entella - فيرتوس إنتيلا - 43680
Bari - باري - 2712
Pescara - بيسكارا - 7935
Spezia - سبيتسيا - 2735
Reggiana - ريدجيانا - 24516                                             **🇫🇷 Ligue 1 2025/26**

Paris Saint-Germain - باريس سان جيرمان - 1644
RC Lens - لانس - 1648
Olympique Lyonnais - ليون - 1649
Lille - ليل - 1643
Stade Rennais - رين - 1658
Olympique de Marseille - مارسيليا - 1641
AS Monaco - موناكو - 1653
RC Strasbourg - ستراسبورغ - 1659
Lorient - لوريان - 1656
Toulouse - تولوز - 1681
Stade Brestois - بريست - 1715
Paris FC - باريس إف سي - 6070
Angers - أنجيه - 1684
Le Havre - لو هافر - 1662
Nice - نيس - 1661
Auxerre - أوكسير - 1646
Nantes - نانت - 1647
Metz - ميتز - 1651                                               
|---|---|---|
| تروا | Troyes | 1652 |
| لو مان | Le Mans | 1672 |
| سان إتيان | Saint-Étienne | 1678 |
| ريد ستار | Red Star FC | 52874 |
| ستاد دو ريمس | Stade de Reims | 1682 |
| رودز | Rodez AF | 6925 |
| أنسي | Annecy FC | 210894 |
| مونبيليه | Montpellier | 1642 |
| بو | Pau FC | 1685 |
| دونكيرك | USL Dunkerque | 6918 |
| غانغام | EA Guingamp | 1654 |
| غرونوبل | Grenoble Foot 38 | 1671 |
| بولون | US Boulogne | 1711 |
| كليرمون | Clermont Foot | 1680 |
| نانسي | Nancy | 1675 |
| لافال | Stade Lavallois | 1673 |
| باستيا | SC Bastia | 1655 |
| أميان | Amiens SC | 1676 |                                الدوري البرازيلي                                                الصفحة جابت الـ IDs مباشرةً من الـ standings! اتفضل:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| بالميراس | Palmeiras | 1963 |
| فلامنغو | Flamengo | 5981 |
| فلومينينسي | Fluminense | 1961 |
| ساو باولو | São Paulo | 1981 |
| أتلتيكو بارانانسى | Athletico | 1967 |
| باهيا | Bahia | 1955 |
| ريد بول براغانتينو | RB Bragantino | 1999 |
| كوريتيبا | Coritiba | 1982 |
| فيتوريا | Vitória | 1962 |
| بوتافوغو | Botafogo | 1958 |
| أتلتيكو مينيرو | Atlético-MG | 1977 |
| إنترناسيونال | Internacional | 1966 |
| فاسكو دا جاما | Vasco da Gama | 1974 |
| غريميو | Grêmio | 5926 |
| كروزيرو | Cruzeiro | 1954 |
| سانتوس | Santos | 1968 |
| كورينثيانز | Corinthians | 1957 |
| ميراسول | Mirassol | 21982 |
| ريمو | Remo | 2012 |
| شابيكوينسى | Chapecoense | 21845 |            الدوري البرازيل الدرجة التانية                               الصفحة دي ما جابتش الـ standings بالـ IDs زي الأولى. هجيب الفرق من Wikipedia.عندي أسماء الـ 20 فريق. دلوقتي بجيب الـ Sofascore IDs.لاحظت إن Ceará اتنين - الصح هو ID 2001 من الـ newcomers section في الصفحة الأولى. خليني أتحقق وأجيب باقي الفرق.عندي كل الـ IDs دلوقتي. اتفضل الجدول الكامل:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| أميريكا مينيرو | América Mineiro | 1973 |
| أتلتيك كلوب | Athletic Club | 342775 |
| أتلتيكو جوياني | Atlético Goianiense | 7314 |
| أفاي | Avaí | 7315 |
| بوتافوغو-SP | Botafogo-SP | 1979 |
| سياراً | Ceará | 2001 |
| CRB | CRB | 22032 |
| كريسيوما | Criciúma | 1984 |
| كويابا | Cuiabá | 49202 |
| فورتاليزا | Fortaleza | 2020 |
| جوياس | Goiás | 1960 |
| جوفينتودى | Juventude | 1980 |
| لوندرينا | Londrina | 2022 |
| ناوتيكو | Náutico | 2011 |
| نوفوريزونتينو | Novorizontino | 135514 |
| أوبيراريو | Operário-PR | 39634 |
| بونتى بريتا | Ponte Preta | 1969 |
| ساو بيرناردو | São Bernardo | 47504 |
| سبورت ريسيفى | Sport Recife | 1959 |
| فيلا نوفا | Vila Nova | 2021 |                         الدوري الارجنتيني                                                       الصفحة ما جابتش الـ standings. هجيب الفرق الـ 30 من Wikipedia.عندي الـ 30 فريق. دلوقتي بجيب الـ Sofascore IDs.عندي كل الـ IDs الـ 30 دلوقتي. اتفضل الجدول الكامل:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| ألدوسيفي | Aldosivi | 36836 |
| أرجنتينوس جونيورز | Argentinos Juniors | 3216 |
| أتلتيكو توكومان | Atlético Tucumán | 36833 |
| بانفيلد | Banfield | 3219 |
| باراكاس سنترال | Barracas Central | 65668 |
| بيلجرانو | Belgrano | 3203 |
| بوكا جونيورز | Boca Juniors | 3202 |
| سنترال كوردوبا | Central Córdoba (SdE) | 65676 |
| ديفنسا إي خوستيسيا | Defensa y Justicia | 36839 |
| ديبورتيفو ريستيرا | Deportivo Riestra | 189723 |
| إستوديانتيس لا بلاتا | Estudiantes (LP) | 3206 |
| إستوديانتيس ريو كوارتو | Estudiantes (RC) | 266694 |
| خيمناسيا لا بلاتا | Gimnasia y Esgrima (LP) | 3205 |
| خيمناسيا ميندوسا | Gimnasia y Esgrima (M) | 188441 |
| أوراكان | Huracán | 7629 |
| إنديبنديينتي | Independiente | 3209 |
| إنديبنديينتي ريفادافيا | Independiente Rivadavia | 36842 |
| إنستيتوتو كوردوبا | Instituto | 4937 |
| لانوس | Lanús | 3218 |
| نيويلز أولد بويز | Newell's Old Boys | 3212 |
| بلاتينسي | Platense | 36837 |
| راسينج كلوب | Racing Club | 3215 |
| ريفر بليت | River Plate | 3211 |
| روساريو سنترال | Rosario Central | 3217 |
| سان لورنثو | San Lorenzo | 3201 |
| سارمينتو | Sarmiento (J) | 42338 |
| تاييريس | Talleres (C) | 3210 |
| تيغري | Tigre | 7628 |
| أونيون سانتا في | Unión | 3204 |
| فيليث سارسفيلد | Vélez Sarsfield | 3208 |      الدوري اليوناني                                                   لقيت بعض الـ IDs من الصفحة (Olympiacos: 3245، AEL: 3265، AE Kifisia: 120224). دلوقتي بجيب باقي الـ 14 فريق.عندي كل الـ 14 فريق. اتفضل الجدول:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| أوليمبياكوس | Olympiacos FC | 3245 |
| باناثينايكوس | Panathinaikos FC | 3248 |
| PAOK | PAOK | 3251 |
| AEK أثينا | AEK Athens | 3250 |
| أريس ثيسالونيكي | Aris Thessaloniki | 3252 |
| أستيراس أكتور | Asteras Aktor | 6342 |
| أتروميتوس | Atromitos Athens | 5062 |
| OFI كريت | OFI Crete | 3241 |
| بانيتوليكوس | Panetolikos | 7004 |
| بانسيرايكوس | Panserraikos | 6347 |
| فولوس | NPS Volos | 267459 |
| ليفادياكوس | Levadiakos | 5063 |
| AEL نوفيبيت | AEL Novibet | 3265 |
| AE كيفيسيا | AE Kifisia | 120224 |                        الدوري الهولندي                                                    الصفحة جابت كل الـ IDs مباشرةً من الـ standings! اتفضل الجدول الكامل للـ 18 فريق:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| PSV أيندهوفن | PSV Eindhoven | 2952 |
| فينورد | Feyenoord | 2959 |
| NEC نيميخن | NEC Nijmegen | 2962 |
| توينتي | FC Twente | 2955 |
| أياكس | AFC Ajax | 2953 |
| AZ ألكمار | AZ Alkmaar | 2950 |
| يوتريخت | FC Utrecht | 2948 |
| هيرنفين | SC Heerenveen | 2964 |
| خرونينخن | FC Groningen | 2951 |
| سبارتا روتردام | Sparta Rotterdam | 2960 |
| خو أهيد إيجلز | Go Ahead Eagles | 2979 |
| فورتونا سيتارد | Fortuna Sittard | 2957 |
| PEC زفولي | PEC Zwolle | 2971 |
| تيلستار | SC Telstar | 2972 |
| فولندام | FC Volendam | 2968 |
| إكسيلسيور | Excelsior | 2967 |
| NAC بريدا | NAC Breda | 2947 |
| هيراكليس ألميلو | Heracles Almelo | 2977 |   الدوري المغربي                                                الصفحة جابت كل الـ IDs مباشرةً! اتفضل الجدول الكامل للـ 16 فريق:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| مولودية فاس | MAS de Fès | 55035 |
| الجيش الملكي | AS FAR Rabat | 24394 |
| الرجاء الرياضي | Raja Club Athletic | 41757 |
| الوداد الرياضي | Wydad Casablanca | 36268 |
| نهضة بركان | RS Berkane | 80395 |
| الدفاع الحسني الجديدي | Difaâ Hassani El-Jadidi | 55043 |
| كودم مكناس | CODM Meknès | 55025 |
| الفتح الرباطي | Fath Union Sport | 55027 |
| كوكب مراكش | KACM | 47696 |
| رنيسانس زمامرة | Renaissance Zemamra | 263373 |
| حسنية أكادير | Hassania d'Agadir | 55039 |
| اتحاد طنجة | Ittihad Tanger | 87180 |
| أولمبيك الداخلة | Olympique Dcheira | 204299 |
| اتحاد تواركة | Union Touarga Sport | 118834 |
| أولمبيك آسفي | Olympic Safi | 55037 |
| يعقوب المنصور | Union Sportive Yacoub El Mansour | 479104 |                                                الدوري البرتغالي                                                الصفحة جابت كل الـ IDs مباشرةً! اتفضل الجدول الكامل للـ 18 فريق:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| بورتو | FC Porto | 3002 |
| بنفيكا | Benfica | 3006 |
| سبورتينج | Sporting CP | 3001 |
| براغا | Sporting Braga | 2999 |
| فاماليكاو | Famalicão | 49531 |
| جيل فيسينتي | Gil Vicente | 3010 |
| فيتوريا SC | Vitória SC | 3009 |
| إستوريل | Estoril Praia | 4500 |
| موريرينسي | Moreirense | 3014 |
| ألفيركا | FC Alverca | 190328 |
| أروكا | FC Arouca | 25777 |
| ريو آفي | Rio Ave | 3036 |
| سانتا كلارا | Santa Clara | 3011 |
| ناسيونال | CD Nacional | 3013 |
| إستريلا أمادورا | CF Estrela Amadora | 3035 |
| كازا بيا | Casa Pia | 36365 |
| توندلا | Tondela | 38396 |
| AVS | AVS - Futebol SAD | 483088 |                   الدوري القطري                                                    الصفحة جابت كل الـ IDs مباشرةً! اتفضل الجدول الكامل للـ 12 فريق:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| السد | Al-Sadd | 39733 |
| الشمال | Al Shamal SC | 170366 |
| الريان | Al-Rayyan | 40660 |
| الغرافة | Al-Gharafa | 34312 |
| قطر SC | Qatar SC | 25914 |
| العربي | Al-Arabi SC | 44444 |
| الدحيل | Al Duhail | 44441 |
| الأهلي دوحة | Al-Ahli Doha | 44443 |
| الوكرة | Al-Wakrah | 44440 |
| السيلية | Al-Sailiya | 44439 |
| الشحانية | Al-Shahaniya | 170364 |
| أم صلال | Umm-Salal SC | 32490 |                    الدوري السعودي                                                  الصفحة جابت كل الـ IDs مباشرةً! اتفضل الجدول الكامل للـ 18 فريق:

| الاسم العربي | الاسم الإنجليزي | ID |
|---|---|---|
| النصر | Al-Nassr | 23400 |
| الهلال | Al-Hilal | 21895 |
| الأهلي | Al-Ahli | 34469 |
| القادسية | Al-Qadsiah | 56027 |
| التعاون | Al-Taawoun | 56021 |
| الاتحاد | Al-Ittihad | 34315 |
| الاتفاق | Al-Ettifaq | 34318 |
| نيوم | Neom SC | 530631 |
| الحزم | Al-Hazem | 168086 |
| الخليج | Al-Khaleej | 167228 |
| الفيحاء | Al-Fayha | 168094 |
| الشباب | Al-Shabab | 34313 |
| الفتح | Al-Fateh | 56023 |
| الخلود | Al-Kholood | 269199 |
| ضمك | Damac FC | 204126 |
| الرياض | Al-Riyadh | 168088 |
| الأخدود | Al-Okhdood | 336456 |
| النجمة | Al-Najma SC | 395831 |
"""

data = {}

# Parse lines like "نادي زد (ZED FC): 373168"
pattern1 = re.compile(r"([^\(]+?)\s*\(.*?\):\s*(\d+)")
for m in pattern1.finditer(text):
    ar_name = m.group(1).strip()
    team_id = m.group(2).strip()
    data[ar_name] = team_id

# Parse lines like "بتروجيت (Petrojet): 43567                                      الاسماعيلي 42366"
pattern1a = re.compile(r"([\u0600-\u06FF\s]+)\s+(\d+)")
for m in pattern1a.finditer(text):
    # This might match the whole line, let's just do a simple search for Arabic words followed by numbers
    pass

# A better approach: simply find any sequence of Arabic words (and maybe spaces/dashes), optionally an english name, then a number.
lines = text.split('\n')
for line in lines:
    line = line.strip()
    if not line or line.startswith('**') or line.startswith('---') or line.startswith('|---'):
        continue
    
    # Check for Markdown tables
    if line.startswith('|') and len(line.split('|')) >= 4:
        parts = line.split('|')
        ar_name = parts[1].strip()
        team_id = parts[3].strip()
        if team_id.isdigit():
            data[ar_name] = team_id
        continue

    # Format: English - Arabic - ID
    m = re.match(r"^[^\-]+?\s*-\s*(.+?)\s*-\s*(\d+)$", line)
    if m:
        ar_name = m.group(1).strip()
        team_id = m.group(2).strip()
        data[ar_name] = team_id
        continue
    
    # Format: Arabic (English): ID
    m = re.match(r"^([^\(]+?)\s*\(.*?\):\s*(\d+)", line)
    if m:
        ar_name = m.group(1).strip()
        team_id = m.group(2).strip()
        data[ar_name] = team_id
        continue
    
    # Inline matches like: بتروجيت (Petrojet): 43567                                      الاسماعيلي 42366
    # Let's use regex to find all Arabic string followed by number
    # This is tricky, let's just parse the exact strings:
    # "الاسماعيلي 42366" -> "الاسماعيلي", "42366"
    matches = re.findall(r"([\u0600-\u06FF\s]+)\s+(\d+)", line)
    for match in matches:
        ar_name = match[0].strip()
        team_id = match[1].strip()
        # Avoid overriding if already matched and we got a weird partial match
        if len(ar_name) > 1 and team_id.isdigit():
             data[ar_name] = team_id

logos_js = ""
kimya_js = ""
for name, tid in data.items():
    if not name or name == "ID" or name == "الاسم العربي": continue
    url = f"https://api.sofascore.app/api/v1/team/{tid}/image"
    logos_js += f'  "{name}":"{url}",\n'
    kimya_js += f'  {{name:"{name}", logo:"{url}"}},\n'

with open("scratch/parse_teams.js", "w", encoding="utf-8") as f:
    f.write("// LOGOS.JS APPEND:\n")
    f.write(logos_js)
    f.write("\n// KIMYA.JS APPEND:\n")
    f.write(kimya_js)
    
print("Saved to scratch/parse_teams.js")
