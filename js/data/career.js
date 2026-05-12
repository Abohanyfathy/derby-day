// Career Mode - Player Data & Logic
const CAREER_QUESTIONS=[
  {player:"كريستيانو رونالدو",names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7","ronaldo"],clubs:["سبورتينغ لشبونة","مانشستر يونايتد","ريال مدريد","يوفنتوس","مانشستر يونايتد","النصر السعودي"]},
  {player:"ليونيل ميسي",names:["ليونيل ميسي","lionel messi","مسي","messi"],clubs:["نيوويلز أولد بويز","برشلونة","باريس سان جيرمان","إنتر ميامي"]},
  {player:"محمد صلاح",names:["محمد صلاح","mohamed salah","صلاح","salah"],clubs:["المقاولون العرب","بازل","تشيلسي","فيورنتينا","روما","ليفربول"]},
  {player:"زلاتان إبراهيموفيتش",names:["زلاتان إبراهيموفيتش","zlatan ibrahimovic","إبراهيموفيتش","ابراهيموفيتش","zlatan"],clubs:["مالمو","أياكس","يوفنتوس","إنتر ميلان","برشلونة","ميلان","باريس سان جيرمان","مانشستر يونايتد","لوس أنجلوس جالاكسي","ميلان"]},
  {player:"كيليان مبابي",names:["كيليان مبابي","kylian mbappe","مبابي","mbappe"],clubs:["موناكو","باريس سان جيرمان","ريال مدريد"]},
  {player:"إيرلينج هالاند",names:["إيرلينج هالاند","erling haaland","هالاند","haaland","هارلاند"],clubs:["برينه","مولده","سالزبورج","دورتموند","مانشستر سيتي"]},
  {player:"نيمار",names:["نيمار","neymar"],clubs:["سانتوس","برشلونة","باريس سان جيرمان","الهلال السعودي","سانتوس"]},
  {player:"كريم بنزيما",names:["كريم بنزيما","karim benzema","بنزيما","benzema"],clubs:["ليون","ريال مدريد","الاتحاد السعودي","الهلال السعودي"]},
  {player:"روبرت ليفاندوفسكي",names:["روبرت ليفاندوفسكي","robert lewandowski","ليفاندوفسكي","lewandowski"],clubs:["زنيتشج بروشكوف","لخ بوزنان","دورتموند","بايرن ميونخ","برشلونة"]},
  {player:"لويس سواريز",names:["لويس سواريز","luis suarez","سواريز","suarez"],clubs:["ناسيونال","جرونينجن","أياكس","ليفربول","برشلونة","أتلتيكو مدريد","ناسيونال","جريميو","إنتر ميامي"]},
  {player:"رونالدو البرازيلي",names:["رونالدو البرازيلي","ronaldo nazario","رونالدو","r9","ronaldo"],clubs:["كروزيرو","أيندهوفن","برشلونة","إنتر ميلان","ريال مدريد","ميلان","كورينثيانز"]},
  {player:"رونالدينيو",names:["رونالدينيو","ronaldinho"],clubs:["جريميو","باريس سان جيرمان","برشلونة","ميلان","فلامنجو","أتلتيكو مينيرو","كيريتارو","فلومينينسي"]},
  {player:"زين الدين زيدان",names:["زين الدين زيدان","zinedine zidane","زيدان","zidane"],clubs:["كان","بوردو","يوفنتوس","ريال مدريد"]},
  {player:"تيري هنري",names:["تيري هنري","thierry henry","هنري","henry"],clubs:["موناكو","يوفنتوس","أرسنال","برشلونة","نيويورك ريد بولز","أرسنال","نيويورك ريد بولز"]},
  {player:"كاكا",names:["كاكا","kaka","ريكاردو كاكا"],clubs:["ساو باولو","ميلان","ريال مدريد","ميلان","أورلاندو سيتي","ساو باولو"]},
  {player:"ديفيد بيكهام",names:["ديفيد بيكهام","david beckham","بيكهام","beckham"],clubs:["مانشستر يونايتد","بريستون","ريال مدريد","لوس أنجلوس جالاكسي","ميلان","لوس أنجلوس جالاكسي","باريس سان جيرمان"]},
  {player:"جود بيلينجهام",names:["جود بيلينجهام","jude bellingham","بيلينجهام","bellingham"],clubs:["برمنجهام","دورتموند","ريال مدريد"]},
  {player:"هاري كين",names:["هاري كين","harry kane","كين","kane"],clubs:["توتنهام","ليتون","توتنهام","ميلوول","توتنهام","نوريتش","توتنهام","ليستر سيتي","توتنهام","بايرن ميونخ"]},
  {player:"سيرجيو راموس",names:["سيرجيو راموس","sergio ramos","راموس","ramos"],clubs:["إشبيلية","ريال مدريد","باريس سان جيرمان","إشبيلية","مونتيري"]},
  {player:"لوكا مودريتش",names:["لوكا مودريتش","luka modric","مودريتش","modric"],clubs:["دينامو زغرب","زرينسكي موستار","توتنهام","ريال مدريد","ميلان"]},
  {player:"توني كروس",names:["توني كروس","toni kroos","كروس","kroos"],clubs:["بايرن ميونخ","باير ليفركوزن","ريال مدريد"]},
  {player:"أنطوان جريزمان",names:["أنطوان جريزمان","antoine griezmann","جريزمان","غريزمان","griezmann"],clubs:["ريال سوسيداد","أتلتيكو مدريد","برشلونة","أتلتيكو مدريد"]},
  {player:"جاريث بيل",names:["جاريث بيل","gareth bale","بيل","bale"],clubs:["ساوثهامبتون","توتنهام","ريال مدريد","توتنهام","لوس أنجلوس إف سي"]},
  {player:"إيدين هازارد",names:["إيدين هازارد","eden hazard","هازارد","hazard"],clubs:["ليل","تشيلسي","ريال مدريد"]},
  {player:"ساديو ماني",names:["ساديو ماني","sadio mane","ماني","mane"],clubs:["ميتز","سالزبورج","ساوثهامبتون","ليفربول","بايرن ميونخ","النصر السعودي"]},
  {player:"رياض محرز",names:["رياض محرز","riyad mahrez","محرز","mahrez"],clubs:["لوهافر","ليستر سيتي","مانشستر سيتي","الأهلي السعودي"]},
  {player:"مسعود أوزيل",names:["مسعود أوزيل","mesut ozil","أوزيل","ozil"],clubs:["شالكه","فيردر بريمن","ريال مدريد","أرسنال","فنربخشة","باشاك شهير"]},
  {player:"روبن فان بيرسي",names:["روبن فان بيرسي","robin van persie","فان بيرسي","van persie"],clubs:["فينورد","أرسنال","مانشستر يونايتد","فنربخشة","فينورد"]},
  {player:"تشافي هيرنانديز",names:["تشافي هيرنانديز","xavi hernandez","تشافي","xavi"],clubs:["برشلونة","السد القطري"]},
  {player:"أندريس إنييستا",names:["أندريس إنييستا","andres iniesta","انييستا","iniesta"],clubs:["برشلونة","فيسيل كوبي","نادي الإمارات"]},
  {player:"ستيفن جيرارد",names:["ستيفن جيرارد","steven gerrard","جيرارد","gerrard"],clubs:["ليفربول","لوس أنجلوس جالاكسي"]},
  {player:"واين روني",names:["واين روني","wayne rooney","روني","rooney"],clubs:["إيفرتون","مانشستر يونايتد","إيفرتون","دي سي يونايتد","ديربي كاونتي"]},
  {player:"فرانك لامبارد",names:["فرانك لامبارد","frank lampard","لامبارد","lampard"],clubs:["وست هام","سوانزي","وست هام","تشيلسي","نيويورك سيتي","مانشستر سيتي","نيويورك سيتي"]},
  {player:"سيسك فابريجاس",names:["سيسك فابريجاس","cesc fabregas","فابريجاس","fabregas"],clubs:["أرسنال","برشلونة","تشيلسي","موناكو","كومو"]},
  {player:"أنخيل دي ماريا",names:["أنخيل دي ماريا","angel di maria","دي ماريا","di maria"],clubs:["روزاريو","بنفيكا","ريال مدريد","مانشستر يونايتد","باريس سان جيرمان","يوفنتوس","بنفيكا","روزاريو"]},
  {player:"ألكسيس سانشيز",names:["ألكسيس سانشيز","alexis sanchez","سانشيز","sanchez"],clubs:["أودينيزي","كولو كولو","أودينيزي","ريفر بليت","أودينيزي","برشلونة","أرسنال","مانشستر يونايتد","إنتر ميلان","مارسيليا","إنتر ميلان","أودينيزي","إشبيلية"]},
  {player:"آرين روبن",names:["آرين روبن","arjen robben","روبن","robben"],clubs:["جرونينجن","آيندهوفن","تشيلسي","ريال مدريد","بايرن ميونخ","جرونينجن"]},
  {player:"فرانك ريبري",names:["فرانك ريبري","franck ribery","ريبري","ribery"],clubs:["بولون","بريست","ميتز","غلطة سراي","مارسيليا","بايرن ميونخ","فيورنتينا","ساليرنيتانا"]},
  {player:"أندريا بيرلو",names:["أندريا بيرلو","andrea pirlo","بيرلو","pirlo"],clubs:["بريشيا","إنتر ميلان","ريجينا","إنتر ميلان","بريشيا","إنتر ميلان","ميلان","يوفنتوس","نيويورك سيتي"]},
  {player:"جانلويجي بوفون",names:["جانلويجي بوفون","gianluigi buffon","بوفون","buffon"],clubs:["بارما","يوفنتوس","باريس سان جيرمان","يوفنتوس","بارما"]},
  {player:"صامويل إيتو",names:["صامويل إيتو","samuel eto","إيتو","eto"],clubs:["ريال مدريد","مايوركا","برشلونة","إنتر ميلان","أنجي ماخاتشكالا","تشيلسي","إيفرتون","سامبدوريا"]},
  {player:"ديدييه دروجبا",names:["ديدييه دروجبا","didier drogba","دروجبا","drogba"],clubs:["لومان","جانجان","مارسيليا","تشيلسي","شانغهاي","جالطة سراي","تشيلسي","مونتريال"]},
  {player:"يايا توريه",names:["يايا توريه","yaya toure","توريه","toure"],clubs:["اسيك ميموزا","ميتالورغ دونيتسك","أولمبياكوس","موناكو","برشلونة","مانشستر سيتي","أولمبياكوس"]},
  {player:"أرتورو فيدال",names:["أرتورو فيدال","arturo vidal","فيدال","vidal"],clubs:["كولو كولو","ليفركوزن","يوفنتوس","بايرن ميونخ","برشلونة","إنتر ميلان","فلامينغو","كولو كولو"]},
  {player:"جيمس رودريجز",names:["جيمس رودريجز","james rodriguez","جيمس","james"],clubs:["بانفيلد","بورتو","موناكو","ريال مدريد","بايرن ميونخ","ريال مدريد","إيفرتون","الريان","أولمبياكوس"]},
  {player:"سيرجيو بوسكيتس",names:["سيرجيو بوسكيتس","sergio busquets","بوسكيتس","busquets"],clubs:["برشلونة","إنتر ميامي"]},
  {player:"جوردي ألبا",names:["جوردي ألبا","jordi alba","ألبا","alba"],clubs:["فالنسيا","برشلونة","إنتر ميامي"]},
  {player:"مارسيلو",names:["مارسيلو","marcelo"],clubs:["فلومينينسي","ريال مدريد","أولمبياكوس","فلومينينسي"]},
  {player:"داني ألفيش",names:["داني ألفيش","dani alves","ألفيش","alves"],clubs:["باهيا","إشبيلية","برشلونة","يوفنتوس","باريس سان جيرمان","ساو باولو","برشلونة"]},
  {player:"جورجيو كيليني",names:["جورجيو كيليني","giorgio chiellini","كيليني","chiellini"],clubs:["ليفورنو","فيورنتينا","يوفنتوس","لوس أنجلوس جالاكسي"]},
  {player:"ليوناردو بونوتشي",names:["ليوناردو بونوتشي","leonardo bonucci","بونوتشي","bonucci"],clubs:["إنتر","بيزا","جنوي","باري","يوفنتوس","ميلان","يوفنتوس","يونيون برلين","فنربخشة"]},
  {player:"ماتس هوملز",names:["ماتس هوملز","mats hummels","هوملز","hummels"],clubs:["بايرن ميونخ","دورتموند","بايرن ميونخ","دورتموند","بايرن ميونخ","دورتموند","روما"]},
  {player:"تيبو كورتوا",names:["تيبو كورتوا","thibaut courtois","كورتوا","courtois"],clubs:["جينك","تشيلسي","أتلتيكو مدريد","تشيلسي","ريال مدريد"]},
  {player:"مانويل نوير",names:["مانويل نوير","manuel neuer","نوير","neuer"],clubs:["شالكه","بايرن ميونخ"]},
  {player:"أليسون بيكر",names:["أليسون بيكر","alisson becker","أليسون","alisson"],clubs:["إنترناسيونال","روما","ليفربول"]},
  {player:"فيرجيل فان دايك",names:["فيرجيل فان دايك","virgil van dijk","فان دايك","van dijk"],clubs:["جرونينجن","سلتيك","ساوثهامبتون","ليفربول"]},
  {player:"جانلويجي دوناروما",names:["جانلويجي دوناروما","gianluigi donnarumma","دوناروما","donnarumma"],clubs:["ميلان","باريس سان جيرمان","مانشستر سيتي"]},
  {player:"يان أوبلاك",names:["يان أوبلاك","jan oblak","أوبلاك","oblak"],clubs:["أولمبيا لوبليانا","بنفيكا","بيرا مار","بنفيكا","ليريا","بنفيكا","ريو آفي","بنفيكا","أتلتيكو مدريد"]},
  {player:"إيمليانو مارتينيز",names:["إيمليانو مارتينيز","emiliano martinez","مارتينيز","martinez","ديبو"],clubs:["إنديبندينتي","أرسنال","أكسفورد","أرسنال","شيفيلد","أرسنال","روذرهام","أرسنال","وولفرهامبتون","أرسنال","خيتافي","أرسنال","ريدينج","أرسنال","أستون فيلا"]},
  {player:"روبن لوفتوس شيك",names:["روبن لوفتوس شيك","ruben loftus-cheek","لوفتوس شيك","loftus cheek"],clubs:["تشيلسي","كريستال بالاس","تشيلسي","فولهام","ميلان"]},
  {player:"كريستيان بوليسيتش",names:["كريستيان بوليسيتش","christian pulisic","بوليسيتش","pulisic"],clubs:["دورتموند","تشيلسي","ميلان"]},
  {player:"أوليفيه جيرو",names:["أوليفيه جيرو","olivier giroud","جيرو","giroud"],clubs:["جرونوبل","تور","مونبلييه","أرسنال","تشيلسي","ميلان","لوس أنجلوس إف سي","ليل"]},
  {player:"جواو فيليكس",names:["جواو فيليكس","joao felix","فيليكس","felix"],clubs:["بنفيكا","أتلتيكو مدريد","تشيلسي","برشلونة","تشيلسي"]},
  {player:"كريستيان إريكسن",names:["كريستيان إريكسن","christian eriksen","إريكسن","eriksen"],clubs:["أياكس","توتنهام","إنتر ميلان","برينتفورد","مانشستر يونايتد","فولفسبورغ"]},
  {player:"دوشان تاديتش",names:["دوشان تاديتش","dusan tadic","تاديتش","tadic"],clubs:["فويفودينا","جرونينجن","تفينتي","ساوثهامبتون","أياكس","فنربخشة","الوحدة الإماراتي"]},
  {player:"حكيم زياش",names:["حكيم زياش","hakim ziyech","زياش","ziyech"],clubs:["هيرينفين","تفينتي","أياكس","تشيلسي","جالاتا سراي","الدحيل القطري","الوداد المغربي"]},
  {player:"سفيان أمرابط",names:["سفيان أمرابط","sofyan amrabat","أمرابط","amrabat"],clubs:["أوتريخت","فينورد","كلوب بروج","هيلاس فيرونا","فيورنتينا","مانشستر يونايتد","فيورنتينا","فنربخشة","ريال بيتيس"]},
  {player:"ياسين بونو",names:["ياسين بونو","yassine bounou","بونو","bounou","بونو"],clubs:["الوداد","أتلتيكو مدريد","سرقسطة","جيرونا","إشبيلية","الهلال السعودي"]},
  {player:"ألكسندر ميتروفيتش",names:["ألكسندر ميتروفيتش","aleksandar mitrovic","ميتروفيتش","mitrovic"],clubs:["بارتيزان","أندرلخت","نيوكاسل","فولهام","الهلال السعودي","الريان القطري"]},
  {player:"إيفان راكيتيتش",names:["إيفان راكيتيتش","ivan rakitic","راكيتيتش","rakitic"],clubs:["بازل","شالكه","إشبيلية","برشلونة","إشبيلية","الشباب السعودي","هايدوك سبليت"]},
  {player:"بيير إيميريك أوباميانغ",names:["بيير إيميريك أوباميانغ","pierre aubameyang","أوباميانغ","aubameyang","اوباميانغ"],clubs:["ميلان","ليل","موناكو","ميلان","سانت إيتيان","دورتموند","أرسنال","برشلونة","تشيلسي","مارسيليا","القادسية السعودي","مارسيليا"]},
  {player:"مالكوم",names:["مالكوم","malcom"],clubs:["كورينثيانز","بوردو","برشلونة","زينيت","الهلال السعودي"]},
  {player:"روبن نيفيز",names:["روبن نيفيز","ruben neves","نيفيز","neves"],clubs:["بورتو","وولفرهامبتون","الهلال السعودي"]},
  {player:"داني أولمو",names:["داني أولمو","dani olmo","أولمو","olmo"],clubs:["دينامو زغرب","لايبزيج","برشلونة"]},
  {player:"فيران توريس",names:["فيران توريس","ferran torres","توريس","torres"],clubs:["فالنسيا","مانشستر سيتي","برشلونة"]},
  {player:"عثمان ديمبيلي",names:["عثمان ديمبيلي","ousmane dembele","ديمبيلي","dembele"],clubs:["رين","دورتموند","برشلونة","باريس سان جيرمان"]},
  {player:"بيدري",names:["بيدري","pedri"],clubs:["لاس بالماس","برشلونة"]},
  {player:"فرينكي دي يونج",names:["فرينكي دي يونج","frenkie de jong","دي يونج","de jong"],clubs:["فيلم تو إي","أياكس","برشلونة"]},
  {player:"جوليان براندت",names:["جوليان براندت","julian brandt","براندت","brandt"],clubs:["ليفركوزن","دورتموند"]},
  {player:"مارك أندريه تير شتيجن",names:["مارك أندريه تير شتيجن","marc-andre ter stegen","تير شتيجن","ter stegen"],clubs:["بوروسيا مونشنغلادباخ","برشلونة","جيرونا"]},
  {player:"أشرف حكيمي",names:["أشرف حكيمي","achraf hakimi","حكيمي","hakimi"],clubs:["ريال مدريد","دورتموند","إنتر ميلان","باريس سان جيرمان"]},
  {player:"أنتونيو روديجر",names:["أنتونيو روديجر","antonio rudiger","روديجر","rudiger"],clubs:["شتوتجارت","روما","تشيلسي","ريال مدريد"]},
  {player:"دافيد ألابا",names:["دافيد ألابا","david alaba","ألابا","alaba"],clubs:["بايرن ميونخ","هوفنهايم","بايرن ميونخ","ريال مدريد"]},
  {player:"تيمو فيرنر",names:["تيمو فيرنر","timo werner","فيرنر","werner"],clubs:["شتوتجارت","لايبزيج","تشيلسي","لايبزيج","توتنهام","لايبزيج"]},
  {player:"ليون غوريتسكا",names:["ليون غوريتسكا","leon goretzka","غوريتسكا","goretzka"],clubs:["بوخوم","شالكه","بايرن ميونخ"]},
  {player:"إلكاي جوندوجان",names:["إلكاي جوندوجان","ilkay gundogan","جوندوجان","gundogan"],clubs:["نورنبيرغ","دورتموند","مانشستر سيتي","برشلونة","مانشستر سيتي","غلطة سراي"]},
  {player:"ليروي ساني",names:["ليروي ساني","leroy sane","ساني","sane"],clubs:["شالكه","مانشستر سيتي","بايرن ميونخ","غلطة سراي"]},
  {player:"ماركو رويس",names:["ماركو رويس","marco reus","رويس","reus"],clubs:["روت فايس آهلن","مونشنغلادباخ","دورتموند","لوس أنجلوس جالاكسي"]},
  {player:"داني كارفاخال",names:["داني كارفاخال","dani carvajal","كارفاخال","carvajal"],clubs:["ريال مدريد","ليفركوزن","ريال مدريد"]},
  {player:"رافاييل فاران",names:["رافاييل فاران","raphael varane","فاران","varane"],clubs:["لانس","ريال مدريد","مانشستر يونايتد","كومو"]},
  {player:"كاسيميرو",names:["كاسيميرو","casemiro"],clubs:["ساو باولو","ريال مدريد","بورتو","ريال مدريد","مانشستر يونايتد"]},
  {player:"تياجو سيلفا",names:["تياجو سيلفا","thiago silva","سيلفا","thiago"],clubs:["جوفينتودي","بورتو","دينامو موسكو","فلومينينسي","ميلان","باريس سان جيرمان","تشيلسي","فلومينينسي","بورتو"]},
  {player:"ألفونسو ديفيز",names:["ألفونسو ديفيز","alphonso davies","ديفيز","davies"],clubs:["فانكوفر وايت كابس","بايرن ميونخ"]},
  {player:"جوشوا كيميش",names:["جوشوا كيميش","joshua kimmich","كيميش","kimmich"],clubs:["لايبزيج","بايرن ميونخ"]},
  {player:"كاي هافيرتز",names:["كاي هافيرتز","kai havertz","هافيرتز","havertz"],clubs:["باير ليفركوزن","تشيلسي","أرسنال"]},
  {player:"برناردو سيلفا",names:["برناردو سيلفا","bernardo silva","برناردو","bernardo"],clubs:["بنفيكا","موناكو","مانشستر سيتي"]},
  {player:"برونو فيرنانديز",names:["برونو فيرنانديز","bruno fernandes","فيرنانديز","fernandes"],clubs:["نوفارا","أودينيزي","سامبدوريا","سبورتينغ لشبونة","مانشستر يونايتد"]},
  {player:"روبن دياز",names:["روبن دياز","ruben dias","دياز","dias"],clubs:["بنفيكا","مانشستر سيتي"]},
  {player:"فيديريكو فالفيردي",names:["فيديريكو فالفيردي","federico valverde","فالفيردي","valverde"],clubs:["بينارول","ريال مدريد","ديبورتيفو لاكورونيا","ريال مدريد"]},
  {player:"فينيسيوس جونيور",names:["فينيسيوس جونيور","vinicius junior","فينيسيوس","vini jr","vinicius"],clubs:["فلامنجو","ريال مدريد"]},
  {player:"رودريغو",names:["رودريغو","rodrygo"],clubs:["سانتوس","ريال مدريد"]},
  {player:"ديكلان رايس",names:["ديكلان رايس","declan rice","رايس","rice"],clubs:["وست هام","أرسنال"]},
  {player:"مارتن أوديجارد",names:["مارتن أوديجارد","martin odegaard","أوديجارد","odegaard"],clubs:["سترومسجودست","ريال مدريد","هيرنفين","فيتيسه","ريال سوسيداد","أرسنال"]},
  {player:"باولو ديبالا",names:["باولو ديبالا","paulo dybala","ديبالا","dybala"],clubs:["باليرمو","يوفنتوس","روما"]},
  {player:"لاوتارو مارتينيز",names:["لاوتارو مارتينيز","lautaro martinez","لاوتارو","lautaro"],clubs:["راسينج كلوب","إنتر ميلان"]},
  {player:"روميلو لوكاكو",names:["روميلو لوكاكو","romelu lukaku","لوكاكو","lukaku"],clubs:["أندرلخت","تشيلسي","وست بروميتش","إيفرتون","مانشستر يونايتد","إنتر ميلان","تشيلسي","إنتر ميلان","روما","نابولي"]},
  {player:"فيكتور أوسيمين",names:["فيكتور أوسيمين","victor osimhen","أوسيمين","osimhen"],clubs:["فولفسبورج","شارلروا","ليل","نابولي","جالاتا سراي"]},
  {player:"خفيشا كفاراتسخيليا",names:["خفيشا كفاراتسخيليا","khvicha kvaratskhelia","كفاراتسخيليا","كفارا","kvaratskhelia"],clubs:["دينامو تبليسي","روبن كازان","دينامو باتومي","نابولي","باريس سان جيرمان"]},
  {player:"هيونغ مين سون",names:["هيونغ مين سون","heung-min son","سون","son"],clubs:["هامبورغ","باير ليفركوزن","توتنهام","لوس أنجلوس"]},
  {player:"نيكولو باريلا",names:["نيكولو باريلا","nicolo barella","باريلا","barella"],clubs:["كالياري","كومو","كالياري","إنتر ميلان"]},
  {player:"رافاييل لياو",names:["رافاييل لياو","rafael leao","لياو","leao"],clubs:["سبورتينغ لشبونة","ليل","ميلان"]},
  {player:"ثيو هيرنانديز",names:["ثيو هيرنانديز","theo hernandez","هيرنانديز","theo"],clubs:["أتلتيكو مدريد","ألافيس","ريال مدريد","ريال سوسيداد","ميلان","الهلال السعودي"]},
  {player:"جواو كانسيلو",names:["جواو كانسيلو","joao cancelo","كانسيلو","cancelo"],clubs:["بنفيكا","فالنسيا","إنتر ميلان","يوفنتوس","مانشستر سيتي","بايرن ميونخ","برشلونة","الهلال السعودي"]},
  {player:"إينزو فيرنانديز",names:["إينزو فيرنانديز","enzo fernandez","فيرنانديز","enzo"],clubs:["ريفر بليت","ديفينسا خوستيكا","بنفيكا","تشيلسي"]},
  {player:"جوليان ألفاريز",names:["جوليان ألفاريز","julian alvarez","ألفاريز","alvarez"],clubs:["ريفر بليت","مانشستر سيتي","أتلتيكو مدريد"]},
  {player:"داروين نونيز",names:["داروين نونيز","darwin nunez","نونيز","nunez"],clubs:["بينارول","ألميريا","بنفيكا","ليفربول","الهلال السعودي"]},
  {player:"فيديريكو كييزا",names:["فيديريكو كييزا","federico chiesa","كييزا","chiesa"],clubs:["فيورنتينا","يوفنتوس","فيورنتينا","يوفنتوس","ليفربول"]},
  {player:"دوسان فلاهوفيتش",names:["دوسان فلاهوفيتش","dusan vlahovic","فلاهوفيتش","vlahovic"],clubs:["بارتيزان","فيورنتينا","يوفنتوس"]},
  {player:"سيرج جنابري",names:["سيرج جنابري","serge gnabry","جنابري","gnabry"],clubs:["أرسنال","ويست بروميتش","بريمن","هوفنهايم","بايرن ميونخ"]},
  {player:"لويس دياز",names:["لويس دياز","luis diaz","دياز","diaz"],clubs:["جونيور بارانكويلا","بورتو","ليفربول","بايرن ميونيخ"]},
  {player:"دومينيك سوبوسلاي",names:["دومينيك سوبوسلاي","dominik szoboszlai","سوبوسلاي","szoboszlai"],clubs:["ريد بول سالزبورج","لايبزيج","ليفربول"]},
  {player:"محمد أبو تريكة",names:["محمد أبو تريكة","mohamed aboutrika","أبو تريكة","aboutrika"],clubs:["الترسانة","الأهلي المصري","بني ياس الإماراتي","الأهلي المصري"]},
  {player:"دينيس بيركامب",names:["دينيس بيركامب","dennis bergkamp","بيركامب","bergkamp"],clubs:["أياكس","إنتر ميلان","أرسنال"]},
  {player:"ماركو أسينسيو",names:["ماركو أسينسيو","marco asensio","أسينسيو","asensio"],clubs:["مايوركا","ريال مدريد","إسبانيول","ريال مدريد","باريس سان جيرمان","أستون فيلا","فنربخشة"]},
  {player:"كونور غالاغير",names:["كونور غالاغير","conor gallagher","غالاغير","gallagher"],clubs:["تشيلسي","تشارلتون","سوانزي","وست بروميتش","كريستال بالاس","تشيلسي","أتلتيكو مدريد","توتنهام"]},
  {player:"مويسيس كايسيدو",names:["مويسيس كايسيدو","moises caicedo","كايسيدو","caicedo"],clubs:["إنديبندينتي ديل فال","برايتون","بيرتشوت","برايتون","تشيلسي"]},
  {player:"إيدين دجيكو",names:["إيدين دجيكو","edin dzeko","دجيكو","dzeko"],clubs:["جيلييزنيتشار","فولفسبورج","مانشستر سيتي","روما","إنتر ميلان","فنربخشة","فيورنتينا"]},
  {player:"ألكسندر لاكازيت",names:["ألكسندر لاكازيت","alexandre lacazette","لاكازيت","lacazette"],clubs:["ليون","أرسنال","ليون","نيوم"]},
  {player:"ألان سانت ماكسيمين",names:["ألان سانت ماكسيمين","allan saint-maximin","سانت ماكسيمين","saint maximin"],clubs:["سانت إيتيان","موناكو","هانوفر","نيس","نيوكاسل","الأهلي السعودي","فنربخشة","كلوب امريكا","لانس"]},
  {player:"كاسبر شمايكل",names:["كاسبر شمايكل","kasper schmeichel","شمايكل","schmeichel"],clubs:["مانشستر سيتي","بوري","كارديف سيتي","نوتس كاونتي","ليدز","ليستر سيتي","نيس","أندرلخت","سلتيك"]},
  {player:"جايمي فاردي",names:["جايمي فاردي","jamie vardy","فاردي","vardy"],clubs:["ستوكسبريدج","هال فيكس تاون","فليتوود","ليستر سيتي","كريمونزي"]},
  {player:"إيفان بيريستش",names:["إيفان بيريستش","ivan perisic","بيريستش","perisic"],clubs:["سوشو","كلوب بروج","دورتموند","فولفسبورج","إنتر ميلان","بايرن ميونخ","إنتر ميلان","توتنهام","هايدوك سبليت","أيندهوفن"]},
  {player:"أليساندرو باستوني",names:["أليساندرو باستوني","alessandro bastoni","باستوني","bastoni"],clubs:["أتالانتا","إنتر ميلان","بارما","إنتر ميلان"]},
  {player:"ويليام ساليبا",names:["ويليام ساليبا","william saliba","ساليبا","saliba"],clubs:["سانت إيتيان","أرسنال","نيس","أرسنال","مارسيليا","أرسنال"]},
  {player:"جرانيت تشاكا",names:["جرانيت تشاكا","granit xhaka","تشاكا","xhaka"],clubs:["بازل","مونشنغلادباخ","أرسنال","باير ليفركوزن","سندرلاند"]},
  {player:"ميكي فان دي فين",names:["ميكي فان دي فين","micky van de ven","فان دي فين","van de ven"],clubs:["فولندام","فولفسبورج","توتنهام"]},
  {player:"سيرجي ميلينكوفيتش سافيتش",names:["سيرجي ميلينكوفيتش سافيتش","sergej milinkovic-savic","ميلينكوفيتش","milinkovic"],clubs:["فويفودينا","جينك","لاتسيو","الهلال السعودي"]},
  {player:"فيكتور بونيفاس",names:["فيكتور بونيفاس","victor boniface","بونيفاس","boniface"],clubs:["ريال بامارشي","بودو جليمت","يونيون سانت جيلواز","باير ليفركوزن","بريمن"]},
  {player:"أليخاندرو جريمالدو",names:["أليخاندرو جريمالدو","alejandro grimaldo","جريمالدو","grimaldo"],clubs:["برشلونة","بنفيكا","باير ليفركوزن"]},
  {player:"جيمس ماديسون",names:["جيمس ماديسون","james maddison","ماديسون","maddison"],clubs:["كوفنتري","نورويتش","أبردين","نورويتش","ليستر سيتي","توتنهام"]},
  {player:"أليكسيس ماك أليستر",names:["أليكسيس ماك أليستر","alexis mac allister","ماك أليستر","mac allister"],clubs:["أرجنتينوس","برايتون","أرجنتينوس","بوكا جونيورز","برايتون","ليفربول"]},
  {player:"نيكولاس أوتاميندي",names:["نيكولاس أوتاميندي","nicolas otamendi","أوتاميندي","otamendi"],clubs:["فيليز سارسفيلد","بورتو","فالنسيا","مانشستر سيتي","بنفيكا"]},
  {player:"جوردان هيندرسون",names:["جوردان هيندرسون","jordan henderson","هيندرسون","henderson"],clubs:["سندرلاند","كوفنتري","سندرلاند","ليفربول","الاتفاق السعودي","أياكس","برينتفورد"]},
  {player:"جورجينيو",names:["جورجينيو","jorginho"],clubs:["هيلاس فيرونا","نابولي","تشيلسي","أرسنال","فلامينغو"]},
  {player:"نيكلاس سولي",names:["نيكلاس سولي","niklas sule","سولي","sule"],clubs:["هوفنهايم","بايرن ميونخ","دورتموند"]},
  {player:"كايل ووكر",names:["كايل ووكر","kyle walker","ووكر","walker"],clubs:["شيفيلد يونايتد","نورثامبتون","شيفيلد يونايتد","توتنهام","كوينز بارك","توتنهام","أستون فيلا","توتنهام","مانشستر سيتي","ميلان","مانشستر سيتي","بيرنلي"]},
  {player:"ألفارو موراتا",names:["ألفارو موراتا","alvaro morata","موراتا","morata"],clubs:["ريال مدريد","يوفنتوس","ريال مدريد","تشيلسي","أتلتيكو مدريد","تشيلسي","أتلتيكو مدريد","يوفنتوس","أتلتيكو مدريد","ميلان","غلطة سراي","ميلان","كومو"]},
  {player:"باولو جازانيجا",names:["باولو جازانيجا","paulo gazzaniga","جازانيجا","gazzaniga"],clubs:["جيلينجهام","ساوثهامبتون","رايو فاليكانو","ساوثهامبتون","توتنهام","إلتشي","توتنهام","فولهام","جيرونا"]},
  {player:"لياندرو باريديس",names:["لياندرو باريديس","leandro paredes","باريديس","paredes"],clubs:["بوكا جونيورز","كييفو","بوكا جونيورز","روما","زينيت","باريس سان جيرمان","يوفنتوس","روما","بوكا جونيورز"]},
  {player:"كريستوفر نكونكو",names:["كريستوفر نكونكو","christopher nkunku","نكونكو","nkunku"],clubs:["باريس سان جيرمان","لايبزيج","تشيلسي","ميلان"]},
  {player:"إدواردو كامافينجا",names:["إدواردو كامافينجا","eduardo camavinga","كامافينجا","camavinga"],clubs:["رين","ريال مدريد"]},
  {player:"أوريلين تشواميني",names:["أوريلين تشواميني","aurelien tchouameni","تشواميني","tchouameni"],clubs:["بوردو","موناكو","ريال مدريد"]},
  {player:"فيرلاند ميندي",names:["فيرلاند ميندي","ferland mendy","ميندي","mendy"],clubs:["لوهافر","ليون","ريال مدريد"]},
  {player:"أوتافيو",names:["أوتافيو","otavio"],clubs:["إنترناسيونال","بورتو","فيتوريا غيماريش","بورتو","النصر السعودي"]},
  {player:"مارسيلو بروزوفيتش",names:["مارسيلو بروزوفيتش","marcelo brozovic","بروزوفيتش","brozovic"],clubs:["لوكوموتيفا","دينامو زغرب","إنتر ميلان","النصر السعودي"]},
  {player:"إيميريك لابورت",names:["إيميريك لابورت","aymeric laporte","لابورت","laporte"],clubs:["باسكونيا","أتلتيك بيلباو","مانشستر سيتي","النصر السعودي","أتلتيك بيلباو"]}
];

// ══════════════════════════════════════════════
// Career Game State
// ══════════════════════════════════════════════
const CG={
  p1:'',p2:'',
  scores:[0,0],
  qScores:[0,0],
  qIdx:0,
  clubIdx:1,
  currentPlayer:0,
  done:false,
  shuffledQ:[],
  triedPlayers:[false,false],
  TOTAL_Q:10
};

function getCareerPts(revealed){ return 1; }

function getCareerQ(){return CAREER_QUESTIONS[CG.shuffledQ[CG.qIdx]];}

function startCareerGame(n1,n2){
  CG.p1=n1;CG.p2=n2;
  CG.scores=[0,0];CG.qIdx=0;CG.currentPlayer=0;
  const idxs=shuffle([...Array(CAREER_QUESTIONS.length).keys()]);
  CG.shuffledQ=idxs.slice(0,CG.TOTAL_Q);
  document.getElementById('c-sc-n1').textContent=n1;
  document.getElementById('c-sc-n2').textContent=n2;
  document.getElementById('c-rs-n1').textContent=n1;
  document.getElementById('c-rs-n2').textContent=n2;
  document.getElementById('c-p1-lbl').textContent=n1;
  document.getElementById('c-p2-lbl').textContent=n2;
  document.getElementById('r-n1').textContent=n1;
  document.getElementById('r-n2').textContent=n2;
  go('career');
  loadCareerQ();
}

function loadCareerQ(){
  CG.clubIdx=1;
  CG.done=false;
  CG.qScores=[0,0];
  CG.triedPlayers=[false,false];
  const q=getCareerQ();
  document.getElementById('c-q-lbl').textContent=`تحدي ${CG.qIdx+1} من ${CG.TOTAL_Q}`;
  document.getElementById('c-sc-v1').textContent=CG.scores[0];
  document.getElementById('c-sc-v2').textContent=CG.scores[1];
  document.getElementById('c-ans-p1').value='';
  document.getElementById('c-ans-p2').value='';
  document.getElementById('c-ans-p1').disabled=false;
  document.getElementById('c-ans-p2').disabled=false;
  document.getElementById('c-feedback').textContent='';
  document.getElementById('c-result-summary').classList.remove('show');
  document.getElementById('c-btn-next').style.display='none';
  document.getElementById('c-input-zone').style.display='block';
  document.getElementById('c-answer-reveal').style.display='none';
  document.getElementById('c-answer-reveal').classList.remove('show');
  document.getElementById('c-reveal-btn').disabled=q.clubs.length<=1;
  document.getElementById('c-points-val').textContent='1';
  renderCareerClubs(false);
  updateCareerTurnUI();
}

function renderCareerClubs(revealed){
  const q=getCareerQ();
  const container=document.getElementById('clubs-path');
  container.innerHTML='';
  for(let i=0;i<CG.clubIdx;i++){
    if(i>0){const s=document.createElement('span');s.className='club-sep';s.textContent='←';container.appendChild(s);}
    const c=document.createElement('div');
    c.className='club-chip'+(i===CG.clubIdx-1&&!revealed?' new':'');
    c.textContent=q.clubs[i];
    container.appendChild(c);
  }
  if(!revealed){
    if(CG.clubIdx>0){const s=document.createElement('span');s.className='club-sep';s.textContent='←';container.appendChild(s);}
    const qc=document.createElement('div');qc.className='club-chip question';qc.textContent='?';container.appendChild(qc);
  } else {
    // show all remaining in red
    for(let i=CG.clubIdx;i<q.clubs.length;i++){
      const s=document.createElement('span');s.className='club-sep';s.textContent='←';container.appendChild(s);
      const c=document.createElement('div');c.className='club-chip revealed-ans';c.textContent=q.clubs[i];container.appendChild(c);
    }
  }
}

function updateCareerPts(){
  const pts=getCareerPts(CG.clubIdx);
  document.getElementById('c-points-val').textContent=pts;
  const badge=document.getElementById('c-points-badge');
  badge.className='career-pts-badge';
  if(pts>=8){}
  else if(pts>=4)badge.classList.add('pts-mid');
  else badge.classList.add('pts-low');
}

function updateCareerTurnUI(){
  // Both play simultaneously — just show neutral bar
  const bar=document.getElementById('c-turn-bar');
  bar.className='turn-bar t1';
  document.getElementById('c-turn-label').textContent='الاتنين يكتبوا في نفس الوقت ⚡';
}

function revealNextClub(){
  if(CG.done)return;
  const q=getCareerQ();
  if(CG.clubIdx>=q.clubs.length){return;}
  CG.clubIdx++;
  CG.triedPlayers=[false,false];
  renderCareerClubs(false);
  updateCareerPts();
  document.getElementById('c-reveal-btn').disabled=CG.clubIdx>=q.clubs.length;
  document.getElementById('c-feedback').textContent='';
  document.getElementById('c-ans-p1').value='';
  document.getElementById('c-ans-p2').value='';
  document.getElementById('c-ans-p1').disabled=false;
  document.getElementById('c-ans-p2').disabled=false;
}

function submitCareerAnswer(p){
  if(CG.done)return;
  const inputEl=document.getElementById(p===0?'c-ans-p1':'c-ans-p2');
  const inp=inputEl.value.trim();
  if(!inp){showCareerFb('اكتب الاسم أولًا!','wrong');return;}
  if(CG.triedPlayers[p]){showCareerFb('خليت صاحبك يجاوب!','wrong');return;}
  const q=getCareerQ();
  if(fuzzy(inp,q.names)){
    CG.scores[p]+=1;CG.qScores[p]+=1;
    document.getElementById('c-sc-v1').textContent=CG.scores[0];
    document.getElementById('c-sc-v2').textContent=CG.scores[1];
    const name=p===0?CG.p1:CG.p2;
    showCareerFb(`🔥 ${name} صح! ${q.player} — +1 نقطة`,'correct');
    inputEl.disabled=true;
    setTimeout(()=>endCareerQ(false),700);
  } else {
    CG.triedPlayers[p]=true;
    inputEl.disabled=true;
    inputEl.value='';
    const name=p===0?CG.p1:CG.p2;
    showCareerFb(`${name}: غلط! ❌`,'wrong');
    // if both tried wrong → reveal next club or end
    if(CG.triedPlayers[0]&&CG.triedPlayers[1]){
      if(CG.clubIdx<q.clubs.length){
        setTimeout(()=>{
          CG.clubIdx++;
          CG.triedPlayers=[false,false];
          renderCareerClubs(false);
          updateCareerPts();
          document.getElementById('c-reveal-btn').disabled=CG.clubIdx>=q.clubs.length;
          document.getElementById('c-feedback').textContent='';
          document.getElementById('c-ans-p1').value='';
          document.getElementById('c-ans-p2').value='';
          document.getElementById('c-ans-p1').disabled=false;
          document.getElementById('c-ans-p2').disabled=false;
        },800);
      } else {
        setTimeout(()=>endCareerQ(true),800);
      }
    }
  }
}

function skipCareerQuestion(){
  if(CG.done)return;
  endCareerQ(true);
}

function showCareerFb(msg,type){
  const fb=document.getElementById('c-feedback');
  fb.textContent=msg;fb.className='feedback-line fb-'+type;
}

function endCareerQ(noWinner){
  CG.done=true;
  const q=getCareerQ();
  document.getElementById('c-input-zone').style.display='none';
  if(noWinner){
    CG.clubIdx=q.clubs.length;
    renderCareerClubs(true);
    const rev=document.getElementById('c-answer-reveal');
    rev.textContent=`كان اللاعب: ${q.player}`;
    rev.style.display='block';
    setTimeout(()=>rev.classList.add('show'),50);
  } else {
    renderCareerClubs(false);
  }
  document.getElementById('c-rs-player').textContent=q.player;
  document.getElementById('c-rs-v1').textContent=CG.qScores[0];
  document.getElementById('c-rs-v2').textContent=CG.qScores[1];
  document.getElementById('c-result-summary').classList.add('show');
  const nb=document.getElementById('c-btn-next');
  nb.style.display='block';
  nb.textContent=CG.qIdx<CG.TOTAL_Q-1?`التحدي التالي ←`:'النتيجة النهائية 🏆';
}

function nextCareerQ(){
  CG.qIdx++;
  if(CG.qIdx<CG.TOTAL_Q){loadCareerQ();}
  else{showCareerFinal();}
}

function showCareerFinal(){
  go('result');
  const s1=CG.scores[0],s2=CG.scores[1];
  document.getElementById('r-v1').textContent=s1;
  document.getElementById('r-v2').textContent=s2;
  const trophy=document.getElementById('r-trophy');
  const winner=document.getElementById('r-winner');
  const sub=document.getElementById('r-sub');
  if(s1>s2){trophy.textContent='🏆';winner.textContent=CG.p1+' يفوز!';sub.textContent=`بفارق ${s1-s2} نقطة — كنج!`;}
  else if(s2>s1){trophy.textContent='🏆';winner.textContent=CG.p2+' يفوز!';sub.textContent=`بفارق ${s2-s1} نقطة — كنج!`;}
  else{trophy.textContent='🤝';winner.textContent='تعادل!';sub.textContent='الاتنين محترفين!';}
  setTimeout(()=>{
    const cols=['#00c853','#ffd600','#ff1744','#fff','#2979ff'];
    for(let i=0;i<70;i++){
      const el=document.createElement('div');el.className='confetti-p';
      el.style.cssText=`left:${Math.random()*100}vw;background:${cols[i%cols.length]};width:${5+Math.random()*9}px;height:${5+Math.random()*9}px;animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()}s;`;
      document.body.appendChild(el);setTimeout(()=>el.remove(),4000);
    }
  },300);
}


// ══════════════════════════════════════════════
// 🧠 ماذا تعرف — MAAZA TA3RAF
// ══════════════════════════════════════════════
