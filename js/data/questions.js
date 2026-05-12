// Derby Day Ranking Questions Data
const QUESTIONS = [
  {
    title:"أكثر 10 لاعبين مشاركة في الدوري الإنجليزي الممتاز",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["جيمس ميلنر","james milner","ميلنر"], info:"657 مباراة"},
      {rank:2, names:["غاريث باري","gareth barry","باري"], info:"653 مباراة"},
      {rank:3, names:["ريان جيغز","ryan giggs","جيغز","giggs"], info:"632 مباراة"},
      {rank:4, names:["فرانك لامبارد","frank lampard","لامبارد"], info:"611 مباراة"},
      {rank:5, names:["ديفيد جيمس","david james"], info:"572 مباراة"},
      {rank:6, names:["غاري سبيد","gary speed","سبيد"], info:"535 مباراة"},
      {rank:7, names:["إيميل هيسكي","emile heskey","هيسكي"], info:"516 مباراة"},
      {rank:8, names:["مارك شوارزر","mark schwarzer","شوارزر"], info:"514 مباراة"},
      {rank:9, names:["جيمي كاراغر","jamie carragher","كاراغر"], info:"508 مباراة"},
      {rank:10,display:["ريو فرديناند","فيل نيفيل","ستيفن جيرارد"], names:["ريو فرديناند","rio ferdinand","فيل نيفيل","phil neville","ستيفن جيرارد","steven gerrard","جيرارد","فرديناند","نيفيل"], info:"504 مباريات"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في الدوري الإسباني",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["أندوني زوبيزاريتا","andoni zubizarreta","زوبيزاريتا"], info:"622 مباراة"},
      {rank:2, names:["خواكين سانشيز","joaquin sanchez","خواكين"], info:"622 مباراة"},
      {rank:3, names:["راؤول جونزاليس","raul gonzalez","راؤول"], info:"550 مباراة"},
      {rank:4, names:["إيزيبيو ساكريستان","eusebio sacristan"], info:"543 مباراة"},
      {rank:5, names:["فرانشيسكو بويو","francisco buyo"], info:"542 مباراة"},
      {rank:6, names:["مانويل سانشيز","manuel sanchez"], info:"523 مباراة"},
      {rank:7, names:["راؤول جارسيا","raul garcia"], info:"521 مباراة"},
      {rank:8, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"520 مباراة"},
      {rank:9, names:["إيكر كاسياس","iker casillas","كاسياس"], info:"510 مباراة"},
      {rank:10,names:["سيرجيو راموس","sergio ramos","راموس"], info:"508 مباراة"}
    ]
  },
  {
    title:"آخر 10 أندية فازت بدوري أبطال أوروبا لأول مرة",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["باريس سان جيرمان","psg","باريس"], info:"2025"},
      {rank:2, names:["مانشستر سيتي","manchester city","سيتي"], info:"2023"},
      {rank:3, names:["تشيلسي","chelsea","جلسي"], info:"2012"},
      {rank:4, names:["بوروسيا دورتموند","borussia dortmund","دورتموند","bvb"], info:"1997"},
      {rank:5, names:["مرسيليا","marseille","اولمبيك مرسيليا"], info:"1993"},
      {rank:6, names:["برشلونة","barcelona","بارسلونة","برسلونة","بارسا","barca"], info:"1992"},
      {rank:7, names:["النجم الأحمر بلغراد","red star belgrade","النجم الاحمر"], info:"1991"},
      {rank:8, names:["آيندهوفن","psv eindhoven","eindhoven","بي اس في"], info:"1988"},
      {rank:9, names:["بورتو","porto","fc porto"], info:"1987"},
      {rank:10,names:["ستيوا بوخارست","steaua bucharest","ستيوا"], info:"1986"}
    ]
  },
  {
    title:"أكبر 10 لاعبين سنًا سجلوا هدفًا في دوري الأبطال 25/26",
    hint:"رتب من الأكبر سنًا للأصغر",
    ranks:[
      {rank:1, names:["دافيد لويز","david luiz","لويز"], info:"38 سنة و7 شهور"},
      {rank:2, names:["روبرت ليفاندوفسكي","lewandowski","ليفاندوفسكي"], info:"37 سنة و6 شهور"},
      {rank:3, names:["إيفان بيريسيتش","ivan perisic","بيريسيتش","بيرسيتش","perisic"], info:"36 سنة و9 شهور"},
      {rank:4, names:["بيير إيميريك أوباميانغ","aubameyang","اوباميانغ","أوباميانج"], info:"36 سنة و5 شهور"},
      {rank:5, names:["أنطوان غريزمان","griezmann","غريزمان"], info:"34 سنة و11 شهر"},
      {rank:6, names:["حاتم العصامي","hatem ben arfa","العصامي"], info:"34 سنة و4 شهور"},
      {rank:7, names:["فيرجيل فان دايك","virgil van dijk","فان دايك","van dijk"], info:"34 سنة و3 شهور"},
      {rank:8, names:["عبدالله زهير","abdullah zahir"], info:"33 سنة و9 شهور و26 يوم"},
      {rank:9, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"33 سنة و9 شهور و3 أيام"},
      {rank:10,names:["داني كارفاخال","dani carvajal","كارفاخال","زابا كوستا","zaba costa"], info:"33 سنة و10 شهور"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلًا في تاريخ دوري الأبطال",
    hint:"رتب من الأكثر تسجيلًا للأقل",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","ronaldo","cr7"], info:"140 هدف"},
      {rank:2, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"129 هدف"},
      {rank:3, names:["روبرت ليفاندوفسكي","lewandowski","ليفاندوفسكي"], info:"109 أهداف"},
      {rank:4, names:["كريم بنزيما","karim benzema","بنزيما"], info:"90 هدف"},
      {rank:5, names:["راؤول جونزاليس","raul gonzalez","راؤول"], info:"71 هدف"},
      {rank:6, names:["كيليان مبابي","kylian mbappe","مبابي","mbappe"], info:"68 هدف"},
      {rank:7, display:["توماس مولر","إيرلينج هالاند"], names:["توماس مولر","thomas muller","مولر","هالاند","erling haaland","haaland","هارلاند"], info:"57 هدف"},
      {rank:8, names:["رود فان نيستلروي","van nistelrooy","فان نيستلروي","nistelrooy"], info:"56 هدف"},
      {rank:9, display:["تيري هنري","محمد صلاح","هاري كين"], names:["تيري هنري","thierry henry","هنري","henry","محمد صلاح","salah","صلاح","هاري كين","harry kane","كين"], info:"50 هدف"},
      {rank:10,names:["ألفريدو دي ستيفانو","alfredo di stefano","دي ستيفانو"], info:"49 هدف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ دوري الأبطال",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"183 مشاركة"},
      {rank:2, names:["إيكر كاسياس","iker casillas","كاسياس"], info:"177 مشاركة"},
      {rank:3, display:["توماس مولر","ليونيل ميسي"], names:["توماس مولر","thomas muller","مولر","ليونيل ميسي","messi","مسي","ميسي"], info:"163 مشاركة"},
      {rank:4, names:["مانويل نوير","manuel neuer","نوير"], info:"157 مشاركة"},
      {rank:5, names:["كريم بنزيما","benzema","بنزيما"], info:"152 مشاركة"},
      {rank:6, display:["توني كروس","تشافي هيرنانديز"], names:["توني كروس","toni kroos","كروس","تشافي","xavi","تشافي هيرنانديز"], info:"151 مشاركة"},
      {rank:7, names:["ريان جيغز","ryan giggs","جيغز"], info:"145 مشاركة"},
      {rank:8, display:["روبرت ليفاندوفسكي","سيرجيو راموس","لوكا مودريتش","راؤول جونزاليس"], names:["روبرت ليفاندوفسكي","lewandowski","ليفاندوفسكي","سيرجيو راموس","sergio ramos","راموس","لوكا مودريتش","luka modric","مودريتش","راؤول جونزاليس","raul","راؤول"], info:"142 مشاركة"},
      {rank:9, names:["باولو مالديني","paolo maldini","مالديني"], info:"135 مشاركة"},
      {rank:10,names:["أندريس إنييستا","andres iniesta","انييستا","إنييستا"], info:"130 مشاركة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ ريال مدريد",
    hint:"رتب من الأكثر مشاركة للأقل (جميع البطولات)",
    ranks:[
      {rank:1, names:["راؤول جونزاليس","raul gonzalez","راؤول"], info:"741 مباراة"},
      {rank:2, names:["إيكر كاسياس","iker casillas","كاسياس"], info:"725 مباراة"},
      {rank:3, names:["مانولو سانشيز","manolo sanchez"], info:"710 مباريات"},
      {rank:4, names:["سيرجيو راموس","sergio ramos","راموس"], info:"671 مباراة"},
      {rank:5, names:["كريم بنزيما","benzema","بنزيما"], info:"648 مباراة"},
      {rank:6, names:["كارلوس سانتيانا","carlos santillana","سانتيانا"], info:"645 مباراة"},
      {rank:7, names:["فرناندو هييرو","fernando hierro","هييرو","هيرو"], info:"601 مباراة"},
      {rank:8, names:["لوكا مودريتش","luka modric","مودريتش","modric"], info:"597 مباراة"},
      {rank:9, names:["باكو خينتو","paco gento","خينتو","جينتو"], info:"596 مباراة"},
      {rank:10,names:["خوسيه أنطونيو كاماتشو","camacho","كاماتشو"], info:"577 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ برشلونة",
    hint:"رتب من الأكثر مشاركة للأقل (جميع البطولات)",
    ranks:[
      {rank:1, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"778 مباراة"},
      {rank:2, names:["تشافي هيرنانديز","xavi hernandez","تشافي","xavi"], info:"767 مباراة"},
      {rank:3, names:["سيرجيو بوسكيتس","sergio busquets","بوسكيتس"], info:"722 مباراة"},
      {rank:4, names:["أندريس إنييستا","andres iniesta","انييستا","إنييستا"], info:"674 مباراة"},
      {rank:5, names:["جيرارد بيكيه","gerard pique","بيكيه","pique"], info:"616 مباراة"},
      {rank:6, names:["كارليس بويول","carles puyol","بويول","puyol"], info:"593 مباراة"},
      {rank:7, names:["ميغيلي","migueli"], info:"549 مباراة"},
      {rank:8, names:["فيكتور فالديز","victor valdes","فالديز","valdes"], info:"535 مباراة"},
      {rank:9, names:["جوردي ألبا","jordi alba","ألبا","alba"], info:"459 مباراة"},
      {rank:10,names:["كارليس ريكساتش","carles rexach","ريكساتش"], info:"449 مباراة"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ باريس سان جيرمان",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["نيمار","neymar"], info:"222 مليون يورو"},
      {rank:2, names:["كيليان مبابي","kylian mbappe","مبابي"], info:"180 مليون يورو"},
      {rank:3, names:["كولو مواني","kolo muani","مواني"], info:"95 مليون يورو"},
      {rank:4, names:["خفيتشا كفاراتسخيليا","khvicha kvaratskhelia","كفاراتسخيليا","كفارا"], info:"80 مليون يورو"},
      {rank:5, names:["أشرف حكيمي","achraf hakimi","حكيمي"], info:"68 مليون يورو"},
      {rank:6, names:["جواو نيفيز","joao neves","نيفيز"], info:"65.9 مليون يورو"},
      {rank:7, names:["غونسالو راموس","goncalo ramos","غونسالو"], info:"65 مليون يورو"},
      {rank:8, names:["إدينسون كافاني","edinson cavani","كافاني"], info:"64 مليون يورو"},
      {rank:9, display:["أنخيل دي ماريا","إليا زبارني"], names:["أنخيل دي ماريا","angel di maria","دي ماريا","إليا زبارني","ilia zbarni","زبارني"], info:"63 مليون يورو"},
      {rank:10,names:["مانويل أوغارتي","manuel ugarte","أوغارتي","ugarte"], info:"60 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ تشيلسي",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["إينزو فيرنانديز","enzo fernandez","فيرنانديز"], info:"121 مليون يورو"},
      {rank:2, names:["مويسيس كايسيدو","moises caicedo","كايسيدو"], info:"116 مليون يورو"},
      {rank:3, names:["روميلو لوكاكو","romelu lukaku","لوكاكو"], info:"113 مليون يورو"},
      {rank:4, names:["كاي هافيرتز","kai havertz","هافيرتز"], info:"100 مليون يورو"},
      {rank:5, names:["ويسلي فوفانا","wesley fofana","فوفانا"], info:"80.4 مليون يورو"},
      {rank:6, names:["كيبا أريزابالاغا","kepa arrizabalaga","كيبا"], info:"80 مليون يورو"},
      {rank:7, names:["ميخايلو مودريك","mykhailo mudryk","مودريك"], info:"70 مليون يورو"},
      {rank:8, names:["ألفارو موراتا","alvaro morata","موراتا"], info:"66 مليون يورو"},
      {rank:9, names:["مارك كوكوريلا","marc cucurella","كوكوريلا"], info:"65.3 مليون يورو"},
      {rank:10,names:["كريستيان بوليسيتش","christian pulisic","بوليسيتش"], info:"64 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات في تاريخ كرة القدم",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["نيمار","neymar"], info:"222 مليون يورو"},
      {rank:2, names:["كيليان مبابي","kylian mbappe","مبابي"], info:"180 مليون يورو"},
      {rank:3, names:["عثمان ديمبيلي","ousmane dembele","ديمبيلي"], info:"148 مليون يورو"},
      {rank:4, names:["ألكسندر إيساك","alexander isak","إيساك","isak"], info:"145 مليون يورو"},
      {rank:5, names:["فيليب كوتينيو","philippe coutinho","كوتينيو"], info:"135 مليون يورو"},
      {rank:6, names:["جواو فيليكس","joao felix","فيليكس"], info:"127.2 مليون يورو"},
      {rank:7, names:["جود بيلينجهام","jude bellingham","بيلينجهام"], info:"127 مليون يورو"},
      {rank:8, names:["فلوريان فيرتز","florian wirtz","فيرتز"], info:"125 مليون يورو"},
      {rank:9, names:["إينزو فيرنانديز","enzo fernandez","فيرنانديز"], info:"121 مليون يورو"},
      {rank:10,names:["إيدين هازارد","eden hazard","هازارد"], info:"120.8 مليون يورو"}
    ]
  },
  {
    title:"أعلى 10 منتخبات تصنيفًا في العالم حاليًا",
    hint:"رتب من الأعلى تصنيفًا للأدنى",
    ranks:[
      {rank:1, names:["إسبانيا","spain","اسبانيا"], info:"1877 نقطة"},
      {rank:2, names:["الأرجنتين","argentina","ارجنتين"], info:"1873 نقطة"},
      {rank:3, names:["فرنسا","france"], info:"1870 نقطة"},
      {rank:4, names:["إنجلترا","england","انجلترا"], info:"1834 نقطة"},
      {rank:5, names:["البرازيل","brazil","برازيل"], info:"1760 نقطة"},
      {rank:6, names:["البرتغال","portugal","برتغال"], info:"1760 نقطة"},
      {rank:7, names:["هولندا","netherlands","holland"], info:"1756 نقطة"},
      {rank:8, names:["المغرب","morocco","مغرب"], info:"1754 نقطة"},
      {rank:9, names:["بلجيكا","belgium"], info:"1730 نقطة"},
      {rank:10,names:["ألمانيا","germany","المانيا"], info:"1724 نقطة"}
    ]
  },
  {
    title:"أعلى 10 أندية قيمة تسويقية حاليًا",
    hint:"رتب من الأعلى قيمة للأدنى",
    ranks:[
      {rank:1, names:["ريال مدريد","real madrid","ريال"], info:"1.34 مليار يورو"},
      {rank:2, names:["مانشستر سيتي","manchester city","سيتي"], info:"1.31 مليار يورو"},
      {rank:3, names:["أرسنال","arsenal"], info:"1.23 مليار يورو"},
      {rank:4, names:["باريس سان جيرمان","psg","باريس"], info:"1.20 مليار يورو"},
      {rank:5, names:["برشلونة","barcelona","بارسا","barca"], info:"1.17 مليار يورو"},
      {rank:6, names:["تشيلسي","chelsea"], info:"1.16 مليار يورو"},
      {rank:7, names:["ليفربول","liverpool"], info:"1.02 مليار يورو"},
      {rank:8, names:["بايرن ميونخ","bayern munich","بايرن"], info:"965 مليون يورو"},
      {rank:9, names:["توتنهام هوتسبير","tottenham","توتنهام","spurs"], info:"802 مليون يورو"},
      {rank:10,names:["مانشستر يونايتد","manchester united","يونايتد"], info:"754 مليون يورو"}
    ]
  },
  {
    title:"أعلى 10 منتخبات قيمة تسويقية حاليًا",
    hint:"رتب من الأعلى قيمة للأدنى",
    ranks:[
      {rank:1, names:["إنجلترا","england","انجلترا"], info:"1.62 مليار يورو"},
      {rank:2, names:["فرنسا","france"], info:"1.41 مليار يورو"},
      {rank:3, names:["إسبانيا","spain","اسبانيا"], info:"1.31 مليار يورو"},
      {rank:4, names:["البرتغال","portugal","برتغال"], info:"864 مليون يورو"},
      {rank:5, names:["إيطاليا","italy","ايطاليا"], info:"857 مليون يورو"},
      {rank:6, names:["البرازيل","brazil","برازيل"], info:"853 مليون يورو"},
      {rank:7, names:["ألمانيا","germany","المانيا"], info:"776 مليون يورو"},
      {rank:8, names:["الأرجنتين","argentina"], info:"766 مليون يورو"},
      {rank:9, names:["هولندا","netherlands","holland"], info:"712 مليون يورو"},
      {rank:10,names:["بلجيكا","belgium"], info:"549 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ برشلونة",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["عثمان ديمبيلي","ousmane dembele","ديمبيلي"], info:"148 مليون يورو"},
      {rank:2, names:["فيليب كوتينيو","philippe coutinho","كوتينيو"], info:"135 مليون يورو"},
      {rank:3, names:["أنطوان جريزمان","antoine griezmann","جريزمان","غريزمان"], info:"120 مليون يورو"},
      {rank:4, names:["نيمار","neymar"], info:"88 مليون يورو"},
      {rank:5, names:["فرينكي دي يونج","frenkie de jong","دي يونج"], info:"86 مليون يورو"},
      {rank:6, names:["لويس سواريز","luis suarez","سواريز"], info:"81.7 مليون يورو"},
      {rank:7, names:["زلاتان إبراهيموفيتش","zlatan ibrahimovic","إبراهيموفيتش","ابراهيموفيتش"], info:"69.5 مليون يورو"},
      {rank:8, names:["ميراليم بيانيتش","miralem pjanic","بيانيتش"], info:"60 مليون يورو"},
      {rank:9, names:["رافينيا","raphinha"], info:"58 مليون يورو"},
      {rank:10,display:["داني أولمو","فيران توريس"], names:["داني أولمو","dani olmo","أولمو","فيران توريس","ferran torres","توريس"], info:"55 مليون يورو"}
    ]
  },
  {
    title:"أعلى 10 لاعبين قيمة سوقية حاليًا في برشلونة",
    hint:"رتب من الأعلى قيمة للأدنى",
    ranks:[
      {rank:1, names:["لامين يامال","lamine yamal","يامال"], info:"200 مليون يورو"},
      {rank:2, names:["بيدري","pedri"], info:"150 مليون يورو"},
      {rank:3, names:["فيرمين لوبيز","fermin lopez","فيرمين"], info:"100 مليون يورو"},
      {rank:4, display:["رافينيا","باو كوبارسي"], names:["رافينيا","raphinha","باو كوبارسي","pau cubarsi","كوبارسي"], info:"80 مليون يورو"},
      {rank:5, names:["جول كوندي","jules kounde","كوندي"], info:"65 مليون يورو"},
      {rank:6, names:["داني أولمو","dani olmo","أولمو"], info:"60 مليون يورو"},
      {rank:7, names:["أليخاندرو بالدي","alejandro balde","بالدي"], info:"55 مليون يورو"},
      {rank:8, names:["فيران توريس","ferran torres","توريس"], info:"50 مليون يورو"},
      {rank:9, names:["فرينكي دي يونج","frenkie de jong","دي يونج"], info:"45 مليون يورو"},
      {rank:10,display:["ماركوس راشفورد","خوان غارسيا"], names:["ماركوس راشفورد","marcus rashford","راشفورد","خوان غارسيا","juan garcia","غارسيا"], info:"40 مليون يورو"}
    ]
  },
  {
    title:"أعلى 10 عمليات بيع في تاريخ برشلونة",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["نيمار","neymar"], info:"222 مليون يورو"},
      {rank:2, names:["آرثر ميلو","arthur melo","آرثر"], info:"80.6 مليون يورو"},
      {rank:3, names:["لويس فيجو","luis figo","فيجو"], info:"60 مليون يورو"},
      {rank:4, names:["عثمان ديمبيلي","ousmane dembele","ديمبيلي"], info:"50 مليون يورو"},
      {rank:5, names:["أليكسيس سانشيز","alexis sanchez","سانشيز"], info:"42.5 مليون يورو"},
      {rank:6, names:["باولينيو","paulinho"], info:"42 مليون يورو"},
      {rank:7, names:["مالكوم","malcom"], info:"41.5 مليون يورو"},
      {rank:8, names:["ياسبر سيليسين","jasper cillessen","سيليسين"], info:"35 مليون يورو"},
      {rank:9, names:["سيسك فابريجاس","cesc fabregas","فابريجاس"], info:"33 مليون يورو"},
      {rank:10,names:["نيلسون سيميدو","nelson semedo","سيميدو"], info:"32 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ ريال مدريد",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["جود بيلينجهام","jude bellingham","بيلينجهام"], info:"127 مليون يورو"},
      {rank:2, names:["إيدين هازارد","eden hazard","هازارد"], info:"120.8 مليون يورو"},
      {rank:3, names:["جاريث بيل","gareth bale","بيل"], info:"101 مليون يورو"},
      {rank:4, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"94 مليون يورو"},
      {rank:5, names:["أوريلين تشواميني","aurelien tchouameni","تشواميني"], info:"80 مليون يورو"},
      {rank:6, names:["زين الدين زيدان","zinedine zidane","زيدان"], info:"77.5 مليون يورو"},
      {rank:7, names:["خاميس رودريغيز","james rodriguez","خاميس","james"], info:"75 مليون يورو"},
      {rank:8, names:["كاكا","kaka","ريكاردو كاكا"], info:"67 مليون يورو"},
      {rank:9, names:["لوكا يوفيتش","luka jovic","يوفيتش"], info:"63 مليون يورو"},
      {rank:10,names:["دين هويسين","dean huijsen","هويسين"], info:"62.5 مليون يورو"}
    ]
  },
  {
    title:"أعلى 10 عمليات بيع في تاريخ ريال مدريد",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"117 مليون يورو"},
      {rank:2, names:["أنخيل دي ماريا","angel di maria","دي ماريا"], info:"75 مليون يورو"},
      {rank:3, names:["كاسيميرو","casemiro"], info:"70.65 مليون يورو"},
      {rank:4, names:["ألفارو موراتا","alvaro morata","موراتا"], info:"66 مليون يورو"},
      {rank:5, names:["مسعود أوزيل","mesut ozil","أوزيل","اوزيل"], info:"47 مليون يورو"},
      {rank:6, names:["ماتيو كوفاسيتش","mateo kovacic","كوفاسيتش"], info:"45 مليون يورو"},
      {rank:7, display:["أشرف حكيمي","روبينيو"], names:["أشرف حكيمي","achraf hakimi","حكيمي","روبينيو","robinho"], info:"43 مليون يورو"},
      {rank:8, names:["رافاييل فاران","raphael varane","فاران"], info:"40 مليون يورو"},
      {rank:9, names:["غونزالو هيغواين","gonzalo higuain","هيغواين"], info:"39 مليون يورو"},
      {rank:10,names:["مارتن أوديغارد","martin odegaard","أوديغارد"], info:"35 مليون يورو"}
    ]
  },
  {
    title:"أعلى 10 لاعبين قيمة سوقية حاليًا في ريال مدريد",
    hint:"رتب من الأعلى قيمة للأدنى",
    ranks:[
      {rank:1, names:["كيليان مبابي","kylian mbappe","مبابي"], info:"200 مليون يورو"},
      {rank:2, names:["فينيسيوس جونيور","vinicius junior","فينيسيوس","vini jr"], info:"150 مليون يورو"},
      {rank:3, names:["جود بيلينجهام","jude bellingham","بيلينجهام"], info:"140 مليون يورو"},
      {rank:4, names:["فيديريكو فالفيردي","federico valverde","فالفيردي"], info:"120 مليون يورو"},
      {rank:5, names:["أردا غولر","arda guler","غولر"], info:"90 مليون يورو"},
      {rank:6, names:["أوريلين تشواميني","tchouameni","تشواميني"], info:"75 مليون يورو"},
      {rank:7, display:["ترينت ألكسندر-أرنولد","دين هويسين"], names:["ترينت ألكسندر-أرنولد","trent alexander-arnold","ترينت","deen huijsen","دين هويسين","هويسين"], info:"65 مليون يورو"},
      {rank:8, names:["ألفارو كاريراس","alvaro carreras","كاريراس"], info:"60 مليون يورو"},
      {rank:9, display:["رودريغو","إدواردو كامافينجا"], names:["رودريغو","rodrygo","كامافينجا","eduardo camavinga","camavinga"], info:"50 مليون يورو"},
      {rank:10,names:["فرانكو ماستانتونو","franco mastantuono","ماستانتونو"], info:"45 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ ليفربول",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["ألكسندر إيساك","alexander isak","إيساك","isak"], info:"145 مليون يورو"},
      {rank:2, names:["فلوريان فيرتز","florian wirtz","فيرتز"], info:"125 مليون يورو"},
      {rank:3, names:["هوغو إيكيتيكي","hugo ekitike","إيكيتيكي","ekitike"], info:"95 مليون يورو"},
      {rank:4, names:["داروين نونيز","darwin nunez","نونيز"], info:"85 مليون يورو"},
      {rank:5, names:["فيرجيل فان دايك","virgil van dijk","فان دايك"], info:"84.65 مليون يورو"},
      {rank:6, names:["أليسون بيكر","alisson becker","أليسون"], info:"72.5 مليون يورو"},
      {rank:7, names:["دومينيك سوبوسلاي","dominik szoboszlai","سوبوسلاي"], info:"70 مليون يورو"},
      {rank:8, names:["جيريمي جاكيه","jeremy frimpong","جاكيه","frimpong"], info:"63.6 مليون يورو"},
      {rank:9, names:["نابي كيتا","naby keita","كيتا"], info:"60 مليون يورو"},
      {rank:10,names:["لويس دياز","luis diaz","دياز"], info:"49 مليون يورو"}
    ]
  },
  {
    title:"آخر 10 فائزين بالكرة الذهبية (آخر مرة لكل لاعب)",
    hint:"رتب من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["عثمان ديمبيلي","ousmane dembele","ديمبيلي"], info:"2025"},
      {rank:2, names:["رودري","rodri"], info:"2024"},
      {rank:3, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"2023"},
      {rank:4, names:["كريم بنزيما","karim benzema","بنزيما"], info:"2022"},
      {rank:5, names:["لوكا مودريتش","luka modric","مودريتش"], info:"2018"},
      {rank:6, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"2017"},
      {rank:7, names:["كاكا","kaka","ريكاردو كاكا"], info:"2007"},
      {rank:8, names:["فابيو كانافارو","fabio cannavaro","كانافارو"], info:"2006"},
      {rank:9, names:["رونالدينيو","ronaldinho"], info:"2005"},
      {rank:10,names:["أندري شيفتشينكو","andriy shevchenko","شيفتشينكو"], info:"2004"}
    ]
  },
  {
    title:"أفضل 10 لاعبين في قائمة الكرة الذهبية 2025",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["عثمان ديمبيلي","ousmane dembele","ديمبيلي"], info:"PSG - فرنسا"},
      {rank:2, names:["لامين يامال","lamine yamal","يامال"], info:"برشلونة - إسبانيا"},
      {rank:3, names:["فيتينيا","vitinha"], info:"PSG - البرتغال"},
      {rank:4, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"ليفربول - مصر"},
      {rank:5, names:["رافينيا","raphinha"], info:"برشلونة - البرازيل"},
      {rank:6, names:["أشرف حكيمي","achraf hakimi","حكيمي"], info:"PSG - المغرب"},
      {rank:7, names:["كيليان مبابي","kylian mbappe","مبابي"], info:"ريال مدريد - فرنسا"},
      {rank:8, names:["كول بالمر","cole palmer","بالمر"], info:"تشيلسي - إنجلترا"},
      {rank:9, names:["جيانلويجي دوناروما","gianluigi donnarumma","دوناروما"], info:"PSG - إيطاليا"},
      {rank:10,names:["نونو مينديش","nuno mendes","مينديش"], info:"PSG - البرتغال"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلًا في تاريخ الدوري الإنجليزي",
    hint:"رتب من الأكثر تسجيلًا للأقل",
    ranks:[
      {rank:1, names:["آلان شيرر","alan shearer","شيرر"], info:"260 هدف"},
      {rank:2, names:["هاري كين","harry kane","كين"], info:"213 هدف"},
      {rank:3, names:["واين روني","wayne rooney","روني"], info:"208 أهداف"},
      {rank:4, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"191 هدف"},
      {rank:5, names:["أندي كول","andy cole","كول"], info:"187 هدف"},
      {rank:6, names:["سيرجيو أغويرو","sergio aguero","أغويرو"], info:"184 هدف"},
      {rank:7, names:["فرانك لامبارد","frank lampard","لامبارد"], info:"177 هدف"},
      {rank:8, names:["تيري هنري","thierry henry","هنري"], info:"175 هدف"},
      {rank:9, display:["روبي فاولر","جيرمين ديفو"], names:["روبي فاولر","robbie fowler","فاولر","جيرمين ديفو","jermain defoe","ديفو"], info:"163 هدف"},
      {rank:10,names:["مايكل أوين","michael owen","أوين"], info:"150 هدف"}
    ]
  },
  {
    title:"أكثر 10 أندية تعادلًا في تاريخ الدوري الإنجليزي",
    hint:"رتب من الأكثر تعادلًا للأقل",
    ranks:[
      {rank:1, names:["إيفرتون","everton"], info:"363 تعادل"},
      {rank:2, names:["أستون فيلا","aston villa","فيلا"], info:"326 تعادل"},
      {rank:3, names:["تشيلسي","chelsea"], info:"322 تعادل"},
      {rank:4, names:["ليفربول","liverpool"], info:"318 تعادل"},
      {rank:5, names:["أرسنال","arsenal"], info:"316 تعادل"},
      {rank:6, names:["توتنهام","tottenham","توتنهام هوتسبير"], info:"307 تعادل"},
      {rank:7, names:["نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"296 تعادل"},
      {rank:8, display:["مانشستر يونايتد","وست هام يونايتد"], names:["مانشستر يونايتد","manchester united","يونايتد","وست هام يونايتد","west ham united","وست هام"], info:"288 تعادل"},
      {rank:9, names:["ساوثهامبتون","southampton","ساوثهامبتن"], info:"254 تعادل"},
      {rank:10,names:["مانشستر سيتي","manchester city","سيتي"], info:"237 تعادل"}
    ]
  },
  {
    title:"أكثر 10 أندية خسارةً في تاريخ الدوري الإنجليزي",
    hint:"رتب من الأكثر خسارة للأقل",
    ranks:[
      {rank:1, names:["وست هام يونايتد","west ham united","وست هام"], info:"475 خسارة"},
      {rank:2, names:["إيفرتون","everton"], info:"471 خسارة"},
      {rank:3, display:["توتنهام هوتسبير","نيوكاسل يونايتد"], names:["توتنهام هوتسبير","tottenham","توتنهام","نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"432 خسارة"},
      {rank:4, names:["أستون فيلا","aston villa","فيلا"], info:"430 خسارة"},
      {rank:5, names:["ساوثهامبتون","southampton","ساوثهامبتن"], info:"426 خسارة"},
      {rank:6, names:["فولهام","fulham"], info:"314 خسارة"},
      {rank:7, names:["سندرلاند","sunderland"], info:"306 خسارة"},
      {rank:8, names:["مانشستر سيتي","manchester city","سيتي"], info:"301 خسارة"},
      {rank:9, names:["تشيلسي","chelsea"], info:"295 خسارة"},
      {rank:10,names:["ليستر سيتي","leicester city","ليستر"], info:"290 خسارة"}
    ]
  },
  {
    title:"أكثر 10 أندية فوزًا في تاريخ الدوري الإنجليزي",
    hint:"رتب من الأكثر فوزًا للأقل",
    ranks:[
      {rank:1, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"770 فوز"},
      {rank:2, names:["أرسنال","arsenal"], info:"714 فوز"},
      {rank:3, names:["ليفربول","liverpool"], info:"691 فوز"},
      {rank:4, names:["تشيلسي","chelsea"], info:"680 فوز"},
      {rank:5, names:["مانشستر سيتي","manchester city","سيتي"], info:"568 فوز"},
      {rank:6, names:["توتنهام هوتسبير","tottenham","توتنهام"], info:"558 فوز"},
      {rank:7, names:["إيفرتون","everton"], info:"463 فوز"},
      {rank:8, names:["نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"451 فوز"},
      {rank:9, names:["أستون فيلا","aston villa","فيلا"], info:"427 فوز"},
      {rank:10,names:["وست هام يونايتد","west ham united","وست هام"], info:"378 فوز"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلًا في تاريخ الدوري الأوروبي",
    hint:"رتب من الأكثر تسجيلًا للأقل",
    ranks:[
      {rank:1, names:["بيير إيميريك أوباميانغ","pierre-emerick aubameyang","aubameyang","اوباميانغ"], info:"34 هدف"},
      {rank:2, names:["كلاس يان هونتيلار","klaas jan huntelaar","هونتيلار"], info:"30 هدف"},
      {rank:3, names:["إدين دجيكو","edin dzeko","دجيكو"], info:"28 هدف"},
      {rank:4, display:["برونو فيرنانديز","روميلو لوكاكو"], names:["برونو فيرنانديز","bruno fernandes","فيرنانديز","روميلو لوكاكو","romelu lukaku","لوكاكو"], info:"27 هدف"},
      {rank:5, names:["ألكسندر لاكازيت","alexandre lacazette","لاكازيت"], info:"26 هدف"},
      {rank:6, names:["أليساندرو ألتوبيلي","Alessandro Altobelli","ألتوبيلي"], info:"25 هدف"},
      {rank:7, display:["كيفين غاميرو","مؤنس دبور"], names:["كيفين غاميرو","kevin gameiro","غاميرو","مؤنس دبور","mounas dahoue","دبور"], info:"24 هدف"},
      {rank:8, names:["ديميتريوس سالبيجيديس","dimitrios salpigidis","سالبيجيديس"], info:"23 هدف"},
      {rank:9, names:["كارل هاينز رومينيغه","karl heinz rummenigge","رومينيغه"], info:"22 هدف"},
      {rank:10,names:["أوسكار كاردوزو","oscar cardozo","كاردوزو"], info:"21 هدف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين دقائق لعب في تاريخ دوري الأبطال",
    hint:"رتب من الأكثر دقائق للأقل",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"15,938 دقيقة"},
      {rank:2, names:["إيكر كاسياس","iker casillas","كاسياس"], info:"15,907 دقيقة"},
      {rank:3, names:["مانويل نوير","manuel neuer","نوير"], info:"14,203 دقيقة"},
      {rank:4, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"13,577 دقيقة"},
      {rank:5, names:["سيرجيو راموس","sergio ramos","راموس"], info:"12,569 دقيقة"},
      {rank:6, names:["راؤول","raul gonzalez","راؤول جونزاليس"], info:"12,013 دقيقة"},
      {rank:7, names:["توني كروس","toni kroos","كروس"], info:"11,845 دقيقة"},
      {rank:8, names:["روبرت ليفاندوفسكي","lewandowski","ليفاندوفسكي"], info:"11,753 دقيقة"},
      {rank:9, names:["باولو مالديني","paolo maldini","مالديني"], info:"11,598 دقيقة"},
      {rank:10,names:["تشافي هيرنانديز","xavi hernandez","تشافي","xavi"], info:"11,338 دقيقة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين أسيستات في تاريخ دوري الأبطال",
    hint:"رتب من الأكثر أسيستات للأقل",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"50 أسيست"},
      {rank:2, names:["ريان جيغز","ryan giggs","جيغز"], info:"46 أسيست"},
      {rank:3, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"45 أسيست"},
      {rank:4, names:["أنخيل دي ماريا","angel di maria","دي ماريا"], info:"42 أسيست"},
      {rank:5, display:["ديفيد بيكهام","لويس فيجو"], names:["ديفيد بيكهام","david beckham","بيكهام","لويس فيجو","luis figo","فيجو"], info:"38 أسيست"},
      {rank:6, names:["نيمار","neymar"], info:"37 أسيست"},
      {rank:7, names:["توماس مولر","thomas muller","مولر"], info:"34 أسيست"},
      {rank:8, display:["راؤول","فينيسيوس جونيور"], names:["راؤول","raul gonzalez","راؤول جونزاليس","فينيسيوس جونيور","vinicius junior","فينيسيوس","vini jr"], info:"32 أسيست"},
      {rank:9, display:["توني كروس","تشافي"], names:["توني كروس","toni kroos","كروس","تشافي","xavi","تشافي هيرنانديز"], info:"31 أسيست"},
      {rank:10,display:["كريم بنزيما","زيدان","إنييستا","كيفين دي بروين"], names:["كريم بنزيما","benzema","بنزيما","زين الدين زيدان","zidane","زيدان","أندريس إنييستا","andres iniesta","انييستا","كيفين دي بروين","kevin de bruyne","دي بروين"], info:"30 أسيست"}
    ]
  },
  {
    title:"أكثر 10 أندية تسجيلًا في تاريخ الدوري الإنجليزي",
    hint:"رتب من الأكثر تسجيلًا للأقل",
    ranks:[
      {rank:1, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"2,400 هدف"},
      {rank:2, names:["أرسنال","arsenal"], info:"2,326 هدف"},
      {rank:3, names:["ليفربول","liverpool"], info:"2,318 هدف"},
      {rank:4, names:["تشيلسي","chelsea"], info:"2,205 هدف"},
      {rank:5, names:["توتنهام هوتسبير","tottenham","توتنهام"], info:"1,993 هدف"},
      {rank:6, names:["مانشستر سيتي","manchester city","سيتي"], info:"1,980 هدف"},
      {rank:7, names:["إيفرتون","everton"], info:"1,644 هدف"},
      {rank:8, names:["نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"1,642 هدف"},
      {rank:9, names:["أستون فيلا","aston villa","فيلا"], info:"1,492 هدف"},
      {rank:10,names:["وست هام يونايتد","west ham united","وست هام"], info:"1,419 هدف"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ إنتر ميلان",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["روميلو لوكاكو","romelu lukaku","لوكاكو"], info:"74 مليون يورو"},
      {rank:2, names:["كريستيان فييري","christian vieri","فييري"], info:"46.5 مليون يورو"},
      {rank:3, names:["جواو ماريو","joao mario"], info:"44.8 مليون يورو"},
      {rank:4, names:["أشرف حكيمي","achraf hakimi","حكيمي"], info:"43 مليون يورو"},
      {rank:5, names:["هيرنان كريسبو","hernan crespo","كريسبو"], info:"40 مليون يورو"},
      {rank:6, names:["راجدا ناينغولان","radja nainggolan","ناينغولان"], info:"38 مليون يورو"},
      {rank:7, names:["جيوفري كوندوغبيا","geoffrey kondogbia","كوندوغبيا"], info:"36 مليون يورو"},
      {rank:8, names:["ميلان شكرينيار","milan skriniar","شكرينيار"], info:"34 مليون يورو"},
      {rank:9, names:["نيكولو باريلا","nicolo barella","باريلا"], info:"32.5 مليون يورو"},
      {rank:10,display:["بنيامين بافارد","دافيد فراتيسي"], names:["بنيامين بافارد","benjamin pavard","بافارد","دافيد فراتيسي","davide frattesi","فراتيسي"], info:"31.4 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ ميلان",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["رافاييل لياو","rafael leao","لياو"], info:"49.5 مليون يورو"},
      {rank:2, names:["ليوناردو بونوتشي","leonardo bonucci","بونوتشي"], info:"42 مليون يورو"},
      {rank:3, names:["روي كوستا","rui costa"], info:"41.3 مليون يورو"},
      {rank:4, names:["لوكاس باكيتا","lucas paqueta","باكيتا"], info:"38.4 مليون يورو"},
      {rank:5, names:["أندريه سيلفا","andre silva"], info:"38 مليون يورو"},
      {rank:6, names:["ماتيا كالدارا","mattia caldara","كالدارا"], info:"37.7 مليون يورو"},
      {rank:7, names:["تشارلز دي كيتيليير","charles de ketelaere","دي كيتيليير"], info:"37.5 مليون يورو"},
      {rank:8, names:["كريستوفر نكونكو","christopher nkunku","نكونكو"], info:"37 مليون يورو"},
      {rank:9, names:["فليبو إنزاغي","filippo inzaghi","إنزاغي"], info:"36.2 مليون يورو"},
      {rank:10,names:["أردون جاشاري","ardon jashari","جاشاري"], info:"36 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ يوفنتوس",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"117 مليون يورو"},
      {rank:2, names:["غونزالو هيغواين","gonzalo higuain","هيغواين"], info:"90 مليون يورو"},
      {rank:3, names:["ماتايس دي ليخت","matthijs de ligt","دي ليخت"], info:"85.5 مليون يورو"},
      {rank:4, names:["دوشان فلاهوفيتش","dusan vlahovic","فلاهوفيتش"], info:"85.4 مليون يورو"},
      {rank:5, names:["آرثر ميلو","arthur melo","آرثر"], info:"80.6 مليون يورو"},
      {rank:6, names:["تيون كووبماينرز","teun koopmeiners","كووبماينرز"], info:"58.4 مليون يورو"},
      {rank:7, names:["جيانلويجي بوفون","gianluigi buffon","بوفون"], info:"52.9 مليون يورو"},
      {rank:8, names:["دوجلاس لويز","douglas luiz","دوجلاس"], info:"51.5 مليون يورو"},
      {rank:9, names:["بريمر","bremer","gleyson bremer"], info:"51.3 مليون يورو"},
      {rank:10,names:["بافال نيدفيد","pavel nedved","نيدفيد"], info:"45 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ مانشستر سيتي",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["جاك غريليش","jack grealish","غريليش"], info:"117.5 مليون يورو"},
      {rank:2, names:["جوسكو غفارديول","josko gvardiol","غفارديول"], info:"90 مليون يورو"},
      {rank:3, names:["كيفين دي بروين","kevin de bruyne","دي بروين"], info:"76 مليون يورو"},
      {rank:4, names:["عمر مرموش","omar marmoush","مرموش"], info:"75 مليون يورو"},
      {rank:5, names:["أنطوان سيمينيو","anto nee seminieo","سيمينيو","bernardo silva","برناردو سيلفا"], info:"72 مليون يورو"},
      {rank:6, names:["روبن دياز","ruben dias","دياز"], info:"71.6 مليون يورو"},
      {rank:7, names:["رودري","rodri"], info:"70 مليون يورو"},
      {rank:8, names:["رياض محرز","riyad mahrez","محرز"], info:"67.8 مليون يورو"},
      {rank:9, display:["جواو كانسيلو","إيميريك لابورت"], names:["جواو كانسيلو","joao cancelo","كانسيلو","إيميريك لابورت","aymeric laporte","لابورت"], info:"65 مليون يورو"},
      {rank:10,names:["رحيم ستيرلينغ","raheem sterling","ستيرلينغ"], info:"63.7 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ مانشستر يونايتد",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["بول بوغبا","paul pogba","بوغبا"], info:"105 مليون يورو"},
      {rank:2, names:["أنتوني","antony"], info:"95 مليون يورو"},
      {rank:3, names:["هاري ماغواير","harry maguire","ماغواير"], info:"87 مليون يورو"},
      {rank:4, names:["جادون سانشو","jadon sancho","سانشو"], info:"85 مليون يورو"},
      {rank:5, names:["روميلو لوكاكو","romelu lukaku","لوكاكو"], info:"84.7 مليون يورو"},
      {rank:6, names:["راسموس هويلوند","rasmus hojlund","هويلوند"], info:"77.8 مليون يورو"},
      {rank:7, names:["بنيامين سيسكو","benjamin sesko","سيسكو"], info:"76.5 مليون يورو"},
      {rank:8, display:["برايان مبيومو","أنخيل دي ماريا"], names:["برايان مبيومو","bryan mbeumo","مبيومو","أنخيل دي ماريا","angel di maria","دي ماريا"], info:"75 مليون يورو"},
      {rank:9, names:["ماتيوس كونيا","matheus cunha","كونيا"], info:"74.2 مليون يورو"},
      {rank:10,names:["كاسيميرو","casemiro"], info:"70.65 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ الدوري الإنجليزي",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["ألكسندر إيساك","alexander isak","إيساك","isak"], info:"145م — ليفربول"},
      {rank:2, names:["فلوريان فيرتز","florian wirtz","فيرتز"], info:"125م — ليفربول"},
      {rank:3, names:["إينزو فيرنانديز","enzo fernandez","فيرنانديز"], info:"121م — تشيلسي"},
      {rank:4, names:["جاك غريليش","jack grealish","غريليش"], info:"117.5م — سيتي"},
      {rank:5, names:["ديكلان رايس","declan rice","رايس"], info:"116.6م — أرسنال"},
      {rank:6, names:["مويسيس كايسيدو","moises caicedo","كايسيدو"], info:"116م — تشيلسي"},
      {rank:7, names:["روميلو لوكاكو","romelu lukaku","لوكاكو"], info:"113م — تشيلسي"},
      {rank:8, names:["بول بوغبا","paul pogba","بوغبا"], info:"105م — يونايتد"},
      {rank:9, names:["كاي هافيرتز","kai havertz","هافيرتز"], info:"100م — تشيلسي"},
      {rank:10,names:["هوغو إيكيتيكي","hugo ekitike","إيكيتيكي"], info:"95م — ليفربول"}
    ]
  },
  {
    title:"أغلى 10 صفقات شراء في تاريخ أرسنال",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["ديكلان رايس","declan rice","رايس"], info:"116.6 مليون يورو"},
      {rank:2, names:["نيكولاس بيبيه","nicolas pepe","بيبيه"], info:"80 مليون يورو"},
      {rank:3, names:["كاي هافيرتز","kai havertz","هافيرتز"], info:"75 مليون يورو"},
      {rank:4, names:["مارتن زوبيميندي","martin zubimendi","زوبيميندي"], info:"70 مليون يورو"},
      {rank:5, names:["إيبيريشي إيز","iheanacho eze","إيز","eze"], info:"69.3 مليون يورو"},
      {rank:6, names:["فيكتور جيوكيريس","viktor gyokeres","جيوكيريس"], info:"66.9 مليون يورو"},
      {rank:7, names:["بيير إيميريك أوباميانغ","pierre-emerick aubameyang","aubameyang","اوباميانغ"], info:"63.75 مليون يورو"},
      {rank:8, names:["بن وايت","ben white","وايت"], info:"58.5 مليون يورو"},
      {rank:9, names:["نوني مادويكي","noni madueke","مادويكي"], info:"56 مليون يورو"},
      {rank:10,names:["ألكسندر لاكازيت","alexandre lacazette","لاكازيت"], info:"53 مليون يورو"}
    ]
  },
  {
    title:"أكثر 10 أندية سجّل عليها ميسي في الدوري الإسباني",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["إشبيلية","sevilla","سيفيلية","sevill","اشبيلية"], info:"38 هدف"},
      {rank:2, names:["أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو"], info:"32 هدف"},
      {rank:3, names:["فالنسيا","valencia","val"], info:"31 هدف"},
      {rank:4, names:["أتلتيك بلباو","athletic bilbao","بلباو","athl","اتلتيك"], info:"29 هدف"},
      {rank:5, display:["ريال مدريد","ريال بيتيس"], names:["ريال مدريد","real madrid","ريال","ريال بيتيس","real betis","بيتيس","betis"], info:"26 هدف"},
      {rank:6, display:["إسبانيول","أوساسونا"], names:["إسبانيول","espanyol","اسبانيول","espany","أوساسونا","osasuna","اوساسونا","cao"], info:"25 هدف"},
      {rank:7, names:["ليفانتي","levante","lev"], info:"24 هدف"},
      {rank:8, names:["خيتافي","getafe","جيتافي"], info:"21 هدف"},
      {rank:9, display:["ديبورتيفو لاكورونيا","إيبار"], names:["ديبورتيفو","deportivo","لاكورونيا","depor","إيبار","eibar","ايبار"], info:"20 هدف"},
      {rank:10,display:["ريال سوسيداد","رايو فايكانو"], names:["ريال سوسيداد","real sociedad","سوسيداد","رايو","rayo vallecano","rayo","رايو فايكانو"], info:"18 هدف"}
    ]
  },
  {
    title:"أكثر 10 أندية لعب ضدها ميسي في الدوري الإسباني",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["ريال مدريد","real madrid","ريال","rmcf"], info:"47 مباراة"},
      {rank:2, display:["إشبيلية","أتلتيكو مدريد"], names:["إشبيلية","sevilla","سيفيلية","sevill","اشبيلية","أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو"], info:"43 مباراة"},
      {rank:3, names:["أتلتيك بلباو","athletic bilbao","بلباو","athl","اتلتيك"], info:"41 مباراة"},
      {rank:4, names:["فالنسيا","valencia","val"], info:"36 مباراة"},
      {rank:5, names:["إسبانيول","espanyol","اسبانيول","espany"], info:"35 مباراة"},
      {rank:6, names:["فياريال","villarreal","vil","بياريال","فييارريال"], info:"28 مباراة"},
      {rank:7, display:["خيتافي","ريال سوسيداد"], names:["خيتافي","getafe","جيتافي","ريال سوسيداد","real sociedad","سوسيداد"], info:"27 مباراة"},
      {rank:8, names:["ريال بيتيس","real betis","بيتيس","betis"], info:"24 مباراة"},
      {rank:9, names:["ليفانتي","levante","lev"], info:"23 مباراة"},
      {rank:10,names:["أوساسونا","osasuna","اوساسونا","cao"], info:"22 مباراة"}
    ]
  },
  {
    title:"أكثر 10 أندية فاز عليها ميسي في الدوري الإسباني",
    hint:"رتب من الأكثر انتصارات للأقل",
    ranks:[
      {rank:1, names:["إشبيلية","sevilla","سيفيلية","sevill","اشبيلية"], info:"31 فوز"},
      {rank:2, names:["أتلتيك بلباو","athletic bilbao","بلباو","athl","اتلتيك"], info:"28 فوز"},
      {rank:3, display:["أتلتيكو مدريد","إسبانيول"], names:["أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو","إسبانيول","espanyol","اسبانيول","espany"], info:"24 فوز"},
      {rank:4, names:["خيتافي","getafe","جيتافي"], info:"21 فوز"},
      {rank:5, display:["ريال مدريد","فياريال"], names:["ريال مدريد","real madrid","ريال","rmcf","فياريال","villarreal","vil","بياريال","فييارريال"], info:"20 فوز"},
      {rank:6, display:["فالنسيا","ليفانتي"], names:["فالنسيا","valencia","val","ليفانتي","levante","lev"], info:"19 فوز"},
      {rank:7, display:["ريال بيتيس","أوساسونا","ريال سوسيداد"], names:["ريال بيتيس","real betis","بيتيس","betis","أوساسونا","osasuna","اوساسونا","cao","ريال سوسيداد","real sociedad","سوسيداد"], info:"18 فوز"},
      {rank:8, names:["مالاغا","malaga","ملقا"], info:"15 فوز"},
      {rank:9, display:["ديبورتيفو لاكورونيا","ريال سرقسطة"], names:["ديبورتيفو","deportivo","لاكورونيا","depor","ريال سرقسطة","zaragoza","زاراغوزا","zarag","سرقسطة"], info:"13 فوز"},
      {rank:10,display:["سيلتا فيغو","غرناطة"], names:["سيلتا فيغو","celta vigo","سيلتا","celta","غرناطة","granada","غرناطه","gcf"], info:"12 فوز"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعب ضدهم ميسي في الدوري الإسباني",
    hint:"رتب من الأكثر مواجهة للأقل",
    ranks:[
      {rank:1, names:["سيرجيو راموس","sergio ramos","راموس"], info:"44 مباراة"},
      {rank:2, names:["دييغو غودين","diego godin","غودين","جودين"], info:"43 مباراة"},
      {rank:3, names:["كريم بنزيما","karim benzema","بنزيما"], info:"41 مباراة"},
      {rank:4, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"36 مباراة"},
      {rank:5, names:["خيسوس نافاس","jesus navas","نافاس"], info:"34 مباراة"},
      {rank:6, display:["مارسيلو","راؤول غارسيا"], names:["مارسيلو","marcelo","راؤول غارسيا","raul garcia","غارسيا"], info:"33 مباراة"},
      {rank:7, names:["كوكي","koke"], info:"30 مباراة"},
      {rank:8, display:["خوانفران توريس","غابي"], names:["خوانفران","juanfran torres","خوانفران توريس","غابي","gabi","gabriel fernandez"], info:"29 مباراة"},
      {rank:9, display:["أنطوان غريزمان","ماركيل سوسايتا","أريتز أدوريز"], names:["أنطوان غريزمان","antoine griezmann","غريزمان","griezmann","ماركيل سوسايتا","markel susaeta","سوسايتا","أريتز أدوريز","aritz aduriz","أدوريز"], info:"28 مباراة"},
      {rank:10,display:["تشابي ألونسو","غوركا إيرايزوز","فيليبي لويز","لوكا مودريتش","إيفر بانيغا"], names:["تشابي ألونسو","xabi alonso","ألونسو","غوركا إيرايزوز","gorka iraizoz","إيرايزوز","فيليبي لويز","filipe luis","فيليبي","لوكا مودريتش","luka modric","مودريتش","إيفر بانيغا","ever banega","بانيغا"], info:"27 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع ميسي في برشلونة",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["سيرجيو بوسكيتس","sergio busquets","بوسكيتس"], info:"651 مباراة"},
      {rank:2, names:["جيرارد بيكيه","gerard pique","بيكيه","pique"], info:"506 مباريات"},
      {rank:3, names:["أندريس إنييستا","andres iniesta","إنييستا","انييستا"], info:"489 مباراة"},
      {rank:4, names:["جوردي ألبا","jordi alba","ألبا","alba"], info:"421 مباراة"},
      {rank:5, names:["خافيير ماسكيرانو","javier mascherano","ماسكيرانو","mascherano"], info:"414 مباراة"},
      {rank:6, names:["تشافي هيرنانديز","xavi hernandez","تشافي","xavi"], info:"399 مباراة"},
      {rank:7, names:["فيكتور فالديز","victor valdes","فالديز","valdes"], info:"353 مباراة"},
      {rank:8, names:["داني ألفيس","dani alves","ألفيس","alves"], info:"349 مباراة"},
      {rank:9, names:["لويس سواريز","luis suarez","سواريز"], info:"325 مباراة"},
      {rank:10,names:["إيفان راكيتيتش","ivan rakitic","راكيتيتش","rakitic"], info:"277 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع ميسي في المنتخب الأرجنتيني",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["أنخيل دي ماريا","angel di maria","دي ماريا"], info:"113 مباراة"},
      {rank:2, names:["خافيير ماسكيرانو","javier mascherano","ماسكيرانو"], info:"111 مباراة"},
      {rank:3, names:["نيكولاس أوتاميندي","nicolas otamendi","أوتاميندي","otamendi"], info:"98 مباراة"},
      {rank:4, names:["سيرجيو أغويرو","sergio aguero","أغويرو","aguero"], info:"81 مباراة"},
      {rank:5, names:["سيرجيو روميرو","sergio romero","روميرو"], info:"76 مباراة"},
      {rank:6, names:["رودريغو دي بول","rodrigo de paul","دي بول","de paul"], info:"65 مباراة"},
      {rank:7, names:["غونزالو هيغواين","gonzalo higuain","هيغواين","هيجواين"], info:"61 مباراة"},
      {rank:8, display:["نيكولاس تاغليافيكو","فرناندو غاغو"], names:["نيكولاس تاغليافيكو","nicolas tagliafico","تاغليافيكو","فرناندو غاغو","fernando gago","غاغو"], info:"55 مباراة"},
      {rank:9, names:["لاوتارو مارتينيز","lautaro martinez","لاوتارو","martinez"], info:"53 مباراة"},
      {rank:10,names:["لياندرو باريديس","leandro paredes","باريديس","paredes"], info:"51 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع ميسي في باريس سان جيرمان",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, display:["ماركينوس","كيليان مبابي"], names:["ماركينوس","marquinhos","كيليان مبابي","kylian mbappe","مبابي"], info:"67 مباراة"},
      {rank:2, names:["دانيلو بيريرا","danilo pereira","دانيلو","danilo"], info:"61 مباراة"},
      {rank:3, display:["جانلويجي دوناروما","أشرف حكيمي"], names:["جانلويجي دوناروما","gianluigi donnarumma","دوناروما","أشرف حكيمي","achraf hakimi","حكيمي"], info:"59 مباراة"},
      {rank:4, display:["ماركو فيراتي","نونو مينديز"], names:["ماركو فيراتي","marco verratti","فيراتي","verratti","نونو مينديز","nuno mendes","مينديز","مينديش"], info:"57 مباراة"},
      {rank:5, names:["سيرجيو راموس","sergio ramos","راموس"], info:"46 مباراة"},
      {rank:6, names:["نيمار","neymar"], info:"45 مباراة"},
      {rank:7, names:["خوان بيرنات","juan bernat","بيرنات","bernat"], info:"42 مباراة"},
      {rank:8, names:["بريسنيل كيمبيمبي","presnel kimpembe","كيمبيمبي","kimpembe"], info:"41 مباراة"},
      {rank:9, names:["فيتينيا","vitinha"], info:"39 مباراة"},
      {rank:10,names:["فابيان رويز","fabian ruiz","فابيان","ruiz"], info:"29 مباراة"}
    ]
  },
  {
    title:"أكثر 10 مدربين قاد ميسي تحت إشرافهم",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["بيب غوارديولا","pep guardiola","غوارديولا","guardiola"], info:"219 مباراة"},
      {rank:2, names:["لويس إنريكي","luis enrique","إنريكي","enrique"], info:"158 مباراة"},
      {rank:3, names:["إرنستو فالفيردي","ernesto valverde","فالفيردي","valverde"], info:"124 مباراة"},
      {rank:4, names:["فرانك ريكارد","frank rijkaard","ريكارد","rijkaard"], info:"110 مباريات"},
      {rank:5, names:["جيراردو مارتينو","gerardo martino","مارتينو","tata martino"], info:"85 مباراة"},
      {rank:6, names:["خافيير ماسكيرانو","javier mascherano","ماسكيرانو"], info:"55 مباراة"},
      {rank:7, names:["رونالد كومان","ronald koeman","كومان","koeman"], info:"47 مباراة"},
      {rank:8, names:["كريستوف غالتييه","christophe galtier","غالتييه","galtier"], info:"41 مباراة"},
      {rank:9, names:["تيتو فيلانوفا","tito vilanova","فيلانوفا","vilanova"], info:"35 مباراة"},
      {rank:10,names:["ماوريسيو بوتشيتينو","mauricio pochettino","بوتشيتينو","pochettino"], info:"34 مباراة"}
    ]
  },
  {
    title:"أكثر 10 مدربين سجّل ميسي تحت إشرافهم (أندية فقط)",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["بيب غوارديولا","pep guardiola","غوارديولا","guardiola"], info:"211 هدف"},
      {rank:2, names:["لويس إنريكي","luis enrique","إنريكي","enrique"], info:"153 هدف"},
      {rank:3, names:["إرنستو فالفيردي","ernesto valverde","فالفيردي","valverde"], info:"112 هدف"},
      {rank:4, names:["جيراردو مارتينو","gerardo martino","مارتينو","tata martino"], info:"75 هدف"},
      {rank:5, names:["خافيير ماسكيرانو","javier mascherano","ماسكيرانو"], info:"48 هدف"},
      {rank:6, display:["فرانك ريكارد","تيتو فيلانوفا"], names:["فرانك ريكارد","frank rijkaard","ريكارد","rijkaard","تيتو فيلانوفا","tito vilanova","فيلانوفا","vilanova"], info:"42 هدف"},
      {rank:7, names:["رونالد كومان","ronald koeman","كومان","koeman"], info:"38 هدف"},
      {rank:8, names:["كريستوف غالتييه","christophe galtier","غالتييه","galtier"], info:"21 هدف"},
      {rank:9, names:["جوردي رورا","jordi roura","رورا","roura"], info:"18 هدف"},
      {rank:10,names:["كيكي سيتيين","quique setien","سيتيين","setien"], info:"15 هدف"}
    ]
  },
  {
    title:"أكثر 10 أندية سجّل عليها رونالدو في مسيرته",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["إشبيلية","sevilla","سيفيلية","sevill","اشبيلية"], info:"27 هدف"},
      {rank:2, names:["أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو"], info:"25 هدف"},
      {rank:3, names:["خيتافي","getafe","جيتافي"], info:"23 هدف"},
      {rank:4, display:["برشلونة","سيلتا فيغو"], names:["برشلونة","barcelona","بارسا","barca","سيلتا فيغو","celta vigo","سيلتا","celta"], info:"20 هدف"},
      {rank:5, display:["مالاغا","أتلتيك بلباو"], names:["مالاغا","malaga","ملقا","أتلتيك بلباو","athletic bilbao","بلباو","athl","اتلتيك"], info:"17 هدف"},
      {rank:6, display:["إسبانيول","فياريال","فالنسيا","ريال سوسيداد"], names:["إسبانيول","espanyol","اسبانيول","espany","فياريال","villarreal","vil","فالنسيا","valencia","val","ريال سوسيداد","real sociedad","سوسيداد"], info:"15 هدف"},
      {rank:7, display:["توتنهام","ليفانتي"], names:["توتنهام","tottenham","tot","ليفانتي","levante","lev"], info:"14 هدف"},
      {rank:8, names:["ديبورتيفو لاكورونيا","deportivo","لاكورونيا","depor","ديبورتيفو"], info:"13 هدف"},
      {rank:9, display:["أوساسونا","غرناطة","رايو فايكانو"], names:["أوساسونا","osasuna","اوساسونا","cao","غرناطة","granada","غرناطه","gcf","رايو","rayo vallecano","rayo","رايو فايكانو"], info:"12 هدف"},
      {rank:10,display:["روما","يوفنتوس","الوحدة"], names:["روما","roma","as roma","يوفنتوس","juventus","juve","الوحدة","al wehda","wehda"], info:"10 أهداف"}
    ]
  },
  {
    title:"أكثر 10 أندية لعب ضدها رونالدو في مسيرته",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو"], info:"37 مباراة"},
      {rank:2, names:["برشلونة","barcelona","بارسا","barca"], info:"34 مباراة"},
      {rank:3, display:["فالنسيا","توتنهام"], names:["فالنسيا","valencia","val","توتنهام","tottenham","tot"], info:"20 مباراة"},
      {rank:4, names:["مالاغا","malaga","ملقا"], info:"19 مباراة"},
      {rank:5, display:["إشبيلية","أتلتيك بلباو","أرسنال"], names:["إشبيلية","sevilla","سيفيلية","sevill","اشبيلية","أتلتيك بلباو","athletic bilbao","بلباو","athl","اتلتيك","أرسنال","arsenal","ارسنال"], info:"18 مباراة"},
      {rank:6, names:["إسبانيول","espanyol","اسبانيول","espany"], info:"16 مباراة"},
      {rank:7, display:["خيتافي","ليفانتي"], names:["خيتافي","getafe","جيتافي","ليفانتي","levante","lev"], info:"14 مباراة"},
      {rank:8, names:["سيلتا فيغو","celta vigo","سيلتا","celta"], info:"13 مباراة"},
      {rank:9, display:["أوساسونا","روما"], names:["أوساسونا","osasuna","اوساسونا","cao","روما","roma","as roma"], info:"12 مباراة"},
      {rank:10,display:["فياريال","ريال سوسيداد","غرناطة"], names:["فياريال","villarreal","vil","ريال سوسيداد","real sociedad","سوسيداد","غرناطة","granada","غرناطه","gcf"], info:"11 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع رونالدو في مانشستر يونايتد",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["ريو فيرديناند","rio ferdinand","فيرديناند","ferdinand"], info:"221 مباراة"},
      {rank:2, names:["جون أوشيه","john o'shea","أوشيه","اوشيه"], info:"215 مباراة"},
      {rank:3, names:["واين روني","wayne rooney","روني","rooney"], info:"206 مباريات"},
      {rank:4, names:["ريان جيغز","ryan giggs","جيغز","giggs"], info:"204 مباريات"},
      {rank:5, names:["بول سكولز","paul scholes","سكولز","scholes"], info:"183 مباراة"},
      {rank:6, names:["إدوين فان دير سار","edwin van der sar","فان دير سار","van der sar"], info:"167 مباراة"},
      {rank:7, names:["دارين فليتشر","darren fletcher","فليتشر","fletcher"], info:"155 مباراة"},
      {rank:8, names:["ويس براون","wes brown","براون"], info:"153 مباراة"},
      {rank:9, names:["ميكائيل سيلفيستر","mikael silvestre","سيلفيستر","silvestre"], info:"138 مباراة"},
      {rank:10,names:["غاري نيفيل","gary neville","نيفيل","neville"], info:"137 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع رونالدو في ريال مدريد",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["كريم بنزيما","karim benzema","بنزيما"], info:"342 مباراة"},
      {rank:2, names:["سيرجيو راموس","sergio ramos","راموس"], info:"339 مباراة"},
      {rank:3, names:["مارسيلو","marcelo"], info:"332 مباراة"},
      {rank:4, names:["بيبي","pepe"], info:"241 مباراة"},
      {rank:5, names:["إيكر كاسياس","iker casillas","كاسياس"], info:"228 مباراة"},
      {rank:6, names:["لوكا مودريتش","luka modric","مودريتش","modric"], info:"222 مباراة"},
      {rank:7, names:["تشابي ألونسو","xabi alonso","ألونسو","alonso"], info:"208 مباريات"},
      {rank:8, names:["ألفارو أربيلوا","alvaro arbeloa","أربيلوا","arbeloa"], info:"201 مباراة"},
      {rank:9, names:["رافاييل فاران","raphael varane","فاران","varane"], info:"199 مباراة"},
      {rank:10,names:["إيسكو","isco"], info:"188 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع رونالدو في يوفنتوس",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["رودريغو بنتانكور","rodrigo bentancur","بنتانكور","bentancur"], info:"111 مباراة"},
      {rank:2, names:["ليوناردو بونوتشي","leonardo bonucci","بونوتشي","bonucci"], info:"108 مباريات"},
      {rank:3, names:["أليكس ساندرو","alex sandro","ساندرو","sandro"], info:"106 مباريات"},
      {rank:4, names:["فويتشيك شتشيسني","wojciech szczesny","شتشيسني","szczesny"], info:"101 مباراة"},
      {rank:5, names:["فيديريكو بيرنارديسكي","federico bernardeschi","بيرنارديسكي"], info:"95 مباراة"},
      {rank:6, display:["خوان كوادرادو","باولو ديبالا"], names:["خوان كوادرادو","juan cuadrado","كوادرادو","cuadrado","باولو ديبالا","paulo dybala","ديبالا","dybala"], info:"94 مباراة"},
      {rank:7, names:["بليز ماتويدي","blaise matuidi","ماتويدي","matuidi"], info:"79 مباراة"},
      {rank:8, names:["ميراليم بيانيتش","miralem pjanic","بيانيتش","pjanic"], info:"77 مباراة"},
      {rank:9, names:["أدريان رابيو","adrien rabiot","رابيو","rabiot"], info:"70 مباراة"},
      {rank:10,names:["ماتايس دي ليخت","matthijs de ligt","دي ليخت","de ligt"], info:"68 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع رونالدو في مسيرته كلها",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["بيبي","pepe"], info:"348 مباراة"},
      {rank:2, names:["كريم بنزيما","karim benzema","بنزيما"], info:"342 مباراة"},
      {rank:3, names:["سيرجيو راموس","sergio ramos","راموس"], info:"339 مباراة"},
      {rank:4, names:["مارسيلو","marcelo"], info:"332 مباراة"},
      {rank:5, names:["رافاييل فاران","raphael varane","فاران","varane"], info:"231 مباراة"},
      {rank:6, names:["إيكر كاسياس","iker casillas","كاسياس"], info:"228 مباراة"},
      {rank:7, names:["لوكا مودريتش","luka modric","مودريتش","modric"], info:"222 مباراة"},
      {rank:8, names:["ريو فيرديناند","rio ferdinand","فيرديناند","ferdinand"], info:"221 مباراة"},
      {rank:9, names:["جون أوشيه","john o'shea","أوشيه","اوشيه"], info:"215 مباراة"},
      {rank:10,names:["تشابي ألونسو","xabi alonso","ألونسو","alonso"], info:"208 مباريات"}
    ]
  },
  {
    title:"أكثر 10 لاعبين لعبوا مع رونالدو في المنتخب البرتغالي",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["جواو موتينيو","joao moutinho","موتينيو","moutinho"], info:"110 مباريات"},
      {rank:2, names:["بيبي","pepe"], info:"107 مباريات"},
      {rank:3, names:["روي باتريسيو","rui patricio","باتريسيو","patricio"], info:"88 مباراة"},
      {rank:4, names:["برناردو سيلفا","bernardo silفا","برناردو","bernardo"], info:"82 مباراة"},
      {rank:5, names:["ناني","nani"], info:"76 مباراة"},
      {rank:6, names:["برونو ألفيس","bruno alves","ألفيس","alves"], info:"75 مباراة"},
      {rank:7, names:["ريكاردو كارفاليو","ricardo carvalho","كارفاليو","carvalho"], info:"70 مباراة"},
      {rank:8, names:["برونو فيرنانديز","bruno fernandes","فيرنانديز","fernandes"], info:"67 مباراة"},
      {rank:9, names:["راؤول ميريلس","raul meireles","ميريلس","meireles"], info:"58 مباراة"},
      {rank:10,display:["روبن دياز","ديكو"], names:["روبن دياز","ruben dias","دياز","ديكو","deco"], info:"57 مباراة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلاً في تاريخ كأس العالم",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["ميروسلاف كلوزه","miroslav klose","كلوزه","klose"], info:"16 هدف"},
      {rank:2, names:["رونالدو","ronaldo","رونالدو البرازيلي","r9","ronaldo nazario"], info:"15 هدف"},
      {rank:3, names:["جيرد مولر","gerd muller","مولر","muller"], info:"14 هدف"},
      {rank:4, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"13 هدف"},
      {rank:5, display:["كيليان مبابي","بيليه"], names:["كيليان مبابي","kylian mbappe","مبابي","بيليه","pele","pelé"], info:"12 هدف"},
      {rank:6, names:["يورغن كلينسمان","jurgen klinsmann","كلينسمان","klinsmann"], info:"11 هدف"},
      {rank:7, display:["توماس مولر","غرزيغورز لاتو","توفيلو كوبيلاس"], names:["توماس مولر","thomas muller","غرزيغورز لاتو","grzegorz lato","لاتو","lato","توفيلو كوبيلاس","teofilo cubillas","كوبيلاس","cubillas"], info:"10 أهداف"},
      {rank:8, display:["أوفه زيلر","كارل-هاينز رومينيغه","روبرتو باجيو","جيرزينيو","باولو روسي"], names:["أوفه زيلر","uwe seeler","زيلر","seeler","كارل-هاينز رومينيغه","karl heinz rummenigge","رومينيغه","رومينغيه","روبرتو باجيو","roberto baggio","باجيو","baggio","جيرزينيو","jairzinho","باولو روسي","paolo rossi","روسي"], info:"9 أهداف"},
      {rank:9, display:["كريستيانو رونالدو","دييغو مارادونا","رودي فولر","ريفالدو","نيمار"], names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7","دييغو مارادونا","diego maradona","مارادونا","رودي فولر","rudi voller","فولر","ريفالدو","rivaldo","نيمار","neymar"], info:"8 أهداف"},
      {rank:10,display:["لويس سواريز","هانس شايفر","جوني ريب","أندريه شارماخ"], names:["لويس سواريز","luis suarez","سواريز","هانس شايفر","hans schaefer","شايفر","جوني ريب","johnny rep","ريب","أندريه شارماخ","andrzej szarmach","شارماخ"], info:"7 أهداف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ كأس العالم",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"26 مباراة"},
      {rank:2, names:["لوثار ماتيوس","lothar matthaus","ماتيوس","matthaus"], info:"25 مباراة"},
      {rank:3, names:["ميروسلاف كلوزه","miroslav klose","كلوزه","klose"], info:"24 مباراة"},
      {rank:4, names:["باولو مالديني","paolo maldini","مالديني"], info:"23 مباراة"},
      {rank:5, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"22 مباراة"},
      {rank:6, display:["أوفه زيلر","دييغو مارادونا","فلاديسلاف زمودا"], names:["أوفه زيلر","uwe seeler","زيلر","دييغو مارادونا","diego maradona","مارادونا","فلاديسلاف زمودا","wladyslaw zmuda","زمودا"], info:"21 مباراة"},
      {rank:7, display:["غرزيغورز لاتو","فيليب لام","هوغو لوريس","باستيان شفاينشتايجر","خافيير ماسكيرانو","كافو"], names:["غرزيغورز لاتو","grzegorz lato","لاتو","فيليب لام","philipp lahm","لام","هوغو لوريس","hugo lloris","لوريس","باستيان شفاينشتايجر","bastian schweinsteiger","شفاينشتايجر","خافيير ماسكيرانو","javier mascherano","ماسكيرانو","كافو","cafu"], info:"20 مباراة"},
      {rank:8, display:["توماس مولر","مانويل نوير","رونالدو البرازيلي","لوكا مودريتش","أنطوان غريزمان","كارل-هاينز رومينيغه"], names:["توماس مولر","thomas muller","مانويل نوير","manuel neuer","نوير","رونالدو","ronaldo","r9","لوكا مودريتش","luka modric","مودريتش","أنطوان غريزمان","antoine griezmann","غريزمان","كارل-هاينز رومينيغه","karl heinz rummenigge","رومينيغه","رومينغيه"], info:"19 مباراة"},
      {rank:9, display:["أوليفيه جيرو","أنخيل دي ماريا","رافاييل فاران","فرانس بيكنباور"], names:["أوليفيه جيرو","olivier giroud","جيرو","أنخيل دي ماريا","angel di maria","دي ماريا","رافاييل فاران","raphael varane","فاران","فرانس بيكنباور","franz beckenbauer","بيكنباور"], info:"18 مباراة"},
      {rank:10,display:["يورغن كلينسمان","إيكر كاسياس","سيرجيو راموس","تييري هنري"], names:["يورغن كلينسمان","jurgen klinsmann","كلينسمان","إيكر كاسياس","iker casillas","كاسياس","سيرجيو راموس","sergio ramos","راموس","تييري هنري","thierry henry","هنري"], info:"17 مباراة"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري الإسباني موسم 23/24",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["ريال مدريد","real madrid","ريال"], info:"95 نقطة — البطل"},
      {rank:2, names:["برشلونة","barcelona","بارسا","barca"], info:"85 نقطة"},
      {rank:3, names:["جيرونا","girona"], info:"81 نقطة"},
      {rank:4, names:["أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو"], info:"76 نقطة"},
      {rank:5, names:["أتلتيك بلباو","athletic bilbao","بلباو","athl","اتلتيك"], info:"68 نقطة"},
      {rank:6, names:["ريال سوسيداد","real sociedad","سوسيداد"], info:"60 نقطة"},
      {rank:7, names:["ريال بيتيس","real betis","بيتيس","betis"], info:"57 نقطة"},
      {rank:8, names:["فياريال","villarreal","vil","بياريال"], info:"53 نقطة"},
      {rank:9, names:["فالنسيا","valencia","val"], info:"49 نقطة"},
      {rank:10,names:["ديبورتيفو ألافيس","deportivo alaves","ألافيس","alaves"], info:"46 نقطة"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري الإسباني موسم 17/18",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["برشلونة","barcelona","بارسا","barca"], info:"93 نقطة — البطل"},
      {rank:2, names:["أتلتيكو مدريد","atletico madrid","أتلتيكو","atleti","اتلتيكو"], info:"79 نقطة"},
      {rank:3, names:["ريال مدريد","real madrid","ريال"], info:"76 نقطة"},
      {rank:4, names:["فالنسيا","valencia","val"], info:"73 نقطة"},
      {rank:5, names:["فياريال","villarreal","vil","بياريال"], info:"61 نقطة"},
      {rank:6, names:["ريال بيتيس","real betis","بيتيس","betis"], info:"60 نقطة"},
      {rank:7, names:["إشبيلية","sevilla","سيفيلية","sevill","اشبيلية"], info:"58 نقطة"},
      {rank:8, names:["خيتافي","getafe","جيتافي"], info:"55 نقطة"},
      {rank:9, names:["إيبار","eibar","ايبار"], info:"51 نقطة"},
      {rank:10,names:["جيرونا","girona"], info:"51 نقطة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ الدوري الإيطالي",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["جانلويجي بوفون","gianluigi buffon","بوفون","buffon"], info:"658 مباراة"},
      {rank:2, names:["باولو مالديني","paolo maldini","مالديني"], info:"648 مباراة"},
      {rank:3, display:["خافيير زانيتي","فرانشيسكو توتي"], names:["خافيير زانيتي","javier zanetti","زانيتي","zanetti","فرانشيسكو توتي","francesco totti","توتي","totti"], info:"618 مباراة"},
      {rank:4, names:["جانلوكا باليوكا","gianluca pagliuca","باليوكا","pagliuca"], info:"596 مباراة"},
      {rank:5, names:["دينو زوف","dino zoff","زوف","zoff"], info:"567 مباراة"},
      {rank:6, names:["سمير هاندانوفيتش","samir handanovic","هاندانوفيتش","handanovic"], info:"566 مباراة"},
      {rank:7, names:["بييترو فييرجوود","pietro vierchowod","فييرجوود","vierchowod"], info:"563 مباراة"},
      {rank:8, names:["فابيو كوالياريلا","fabio quagliarella","كوالياريلا","quagliarella"], info:"556 مباراة"},
      {rank:9, names:["روبرتو مانشيني","roberto mancini","مانشيني","mancini"], info:"542 مباراة"},
      {rank:10,names:["سيلفيو بيولا","silvio piola","بيولا","piola"], info:"537 مباراة"}
    ]
  },
  {
    title:"أكثر 10 مدربين قاد محمد صلاح تحت إشرافهم",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["يورغن كلوب","jurgen klopp","كلوب","klopp"], info:"349 مباراة"},
      {rank:2, names:["أرني سلوت","arne slot","سلوت","slot"], info:"86 مباراة"},
      {rank:3, names:["مورات ياكين","murat yakin","ياكين","yakin"], info:"67 مباراة"},
      {rank:4, names:["لوتشانو سباليتي","luciano spalletti","سباليتي","spalletti"], info:"62 مباراة"},
      {rank:5, names:["محمد رضوان","mohamed radwan","رضوان"], info:"27 مباراة"},
      {rank:6, names:["فينتشينزو مونتيلا","vincenzo montella","مونتيلا","montella"], info:"26 مباراة"},
      {rank:7, names:["رودي غارسيا","rudi garcia","غارسيا","garcia"], info:"21 مباراة"},
      {rank:8, names:["جوزيه مورينيو","jose mourinho","مورينيو","mourinho"], info:"19 مباراة"},
      {rank:9, names:["هايكو فوغل","heiko vogel","فوغل","vogel"], info:"12 مباراة"},
      {rank:10,display:["إيفيكا تودوروف","حمزة الجمل"], names:["إيفيكا تودوروف","ivica todorovic","تودوروف","حمزة الجمل","hamza el gamal","الجمل"], info:"6 مباريات"}
    ]
  },
  {
    title:"أكثر 10 مدربين سجّل محمد صلاح تحت إشرافهم",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["يورغن كلوب","jurgen klopp","كلوب","klopp"], info:"211 هدف"},
      {rank:2, names:["أرني سلوت","arne slot","سلوت","slot"], info:"44 هدف"},
      {rank:3, names:["لوتشانو سباليتي","luciano spalletti","سباليتي","spalletti"], info:"28 هدف"},
      {rank:4, names:["مورات ياكين","murat yakin","ياكين","yakin"], info:"17 هدف"},
      {rank:5, names:["محمد رضوان","mohamed radwan","رضوان"], info:"10 أهداف"},
      {rank:6, names:["فينتشينزو مونتيلا","vincenzo montella","مونتيلا","montella"], info:"9 أهداف"},
      {rank:7, names:["رودي غارسيا","rudi garcia","غارسيا","garcia"], info:"6 أهداف"},
      {rank:8, names:["هايكو فوغل","heiko vogel","فوغل","vogel"], info:"3 أهداف"},
      {rank:9, display:["جوزيه مورينيو","إيفيكا تودوروف"], names:["جوزيه مورينيو","jose mourinho","مورينيو","mourinho","إيفيكا تودوروف","ivica todorovic","تودوروف"], info:"هدفان"},
      {rank:10,names:["حمزة الجمل","hamza el gamal","الجمل"], info:"هدف واحد"}
    ]
  },
  {
    title:"أكثر 10 أندية سجّل فيها محمد صلاح",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, display:["توتنهام","مانشستر يونايتد"], names:["توتنهام","tottenham","tot","مانشستر يونايتد","manchester united","يونايتد"], info:"16 هدف"},
      {rank:2, display:["مانشستر سيتي","وست هام"], names:["مانشستر سيتي","manchester city","سيتي","وست هام","west ham","west ham united","وست هام يونايتد"], info:"13 هدف"},
      {rank:3, names:["بورنموث","bournemouth","bou"], info:"12 هدف"},
      {rank:4, display:["برايتون","أرسنال","ساوثهامبتون"], names:["برايتون","brighton","bha","أرسنال","arsenal","ارسنال","ساوثهامبتون","southampton","sou"], info:"11 هدف"},
      {rank:5, display:["نيوكاسل","أستون فيلا"], names:["نيوكاسل","newcastle","new","أستون فيلا","aston villa","فيلا","avl"], info:"10 أهداف"},
      {rank:6, display:["وولفرهامبتون","كريستال بالاس","واتفورد","ليدز يونايتد"], names:["وولفرهامبتون","wolverhampton","wolves","كريستال بالاس","crystal palace","cry","واتفورد","watford","wat","ليدز يونايتد","leeds united","lee"], info:"9 أهداف"},
      {rank:7, display:["تشيلسي","إيفرتون"], names:["تشيلسي","chelsea","che","إيفرتون","everton","eve"], info:"8 أهداف"},
      {rank:8, names:["برينتفورد","brentford","bre"], info:"7 أهداف"},
      {rank:9, names:["بولونيا","bologna","bolo"], info:"6 أهداف"},
      {rank:10,display:["ليستر سيتي","بورتو"], names:["ليستر سيتي","leicester city","ليستر","lei","بورتو","porto","fc porto","fcp"], info:"5 أهداف"}
    ]
  },
  {
    title:"أكثر 10 هدافين في تاريخ منتخب مصر",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["حسام حسن","hossam hassan","حسام"], info:"68 هدف"},
      {rank:2, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"65 هدف"},
      {rank:3, names:["حسن الشاذلي","hassan el shazly","الشاذلي"], info:"42 هدف"},
      {rank:4, names:["محمد أبو تريكة","mohamed aboutrika","أبو تريكة","aboutrika"], info:"37 هدف"},
      {rank:5, names:["مجدي عبد الغني","magdi abd el ghani","مجدي","عبد الغني"], info:"34 هدف"},
      {rank:6, names:["أحمد حسن","ahmed hassan","احمد حسن"], info:"33 هدف"},
      {rank:7, names:["عمرو زكي","amr zaki","زكي"], info:"30 هدف"},
      {rank:8, names:["عماد متعب","emad moteab","متعب"], info:"29 هدف"},
      {rank:9, names:["جمال عبد الحميد","gamal abdel hamid","جمال"], info:"27 هدف"},
      {rank:10,names:["علي خليل","ali khalil","خليل"], info:"25 هدف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ منتخب مصر",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["أحمد حسن","ahmed hassan","احمد حسن"], info:"184 مباراة"},
      {rank:2, names:["حسام حسن","hossam hassan","حسام"], info:"176 مباراة"},
      {rank:3, names:["عصام الحضري","essam el hadary","الحضري","el hadary"], info:"159 مباراة"},
      {rank:4, names:["أحمد فتحي","ahmed fathy","فتحي"], info:"134 مباراة"},
      {rank:5, names:["إبراهيم حسن","ibrahim hassan","ابراهيم حسن"], info:"125 مباراة"},
      {rank:6, names:["هاني رمزي","hany ramzy","رمزي"], info:"124 مباراة"},
      {rank:7, names:["وائل جمعة","wael gomaa","جمعة","gomaa"], info:"117 مباراة"},
      {rank:8, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"113 مباراة"},
      {rank:9, display:["إسماعيل يوسف","عبد الظاهر السقا"], names:["إسماعيل يوسف","ismail youssef","يوسف","عبد الظاهر السقا","abdel zaher el saqqa","السقا"], info:"109 مباريات"},
      {rank:10,names:["أحمد شوبير","ahmed shobeir","شوبير","shobeir"], info:"107 مباريات"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ الدوري المصري",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["عبد الله السعيد","abdallah el said","السعيد"], info:"479 مباراة"},
      {rank:2, names:["أحمد شديد قناوي","ahmed shadid qanawi","قناوي","شديد"], info:"421 مباراة"},
      {rank:3, names:["أوسا","osa","محمد عبد المنصف","abo mansof"], info:"419 مباراة"},
      {rank:4, names:["عصام الحضري","essam el hadary","الحضري"], info:"407 مباراة"},
      {rank:5, names:["الهاني سليمان","elhany suleiman","الهاني"], info:"389 مباراة"},
      {rank:6, names:["نور السيد","nour el sayed","نور"], info:"375 مباراة"},
      {rank:7, names:["أحمد فتحي","ahmed fathy","فتحي"], info:"373 مباراة"},
      {rank:8, names:["محمد الشناوي","mohamed el shenawy","الشناوي","shenawy"], info:"352 مباراة"},
      {rank:9, names:["عمرو السولية","amr el soulia","السولية"], info:"350 مباراة"},
      {rank:10,names:["محمد بسام","mohamed bassam","بسام"], info:"336 مباراة"}
    ]
  },
  {
    title:"أكثر 10 هدافين في تاريخ الدوري المصري",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["حسام حسن","hossam hassan","حسام"], info:"144 هدف"},
      {rank:2, names:["عبد الله السعيد","abdallah el said","السعيد"], info:"133 هدف"},
      {rank:3, names:["أحمد علي","ahmed ali","احمد علي"], info:"89 هدف"},
      {rank:4, names:["محمد أبو تريكة","mohamed aboutrika","أبو تريكة","aboutrika"], info:"88 هدف"},
      {rank:5, names:["عبد الحليم علي","abdel halim ali","عبد الحليم"], info:"81 هدف"},
      {rank:6, names:["جمال عبد الحميد","gamal abdel hamid","جمال"], info:"79 هدف"},
      {rank:7, names:["جون أنطوي","john antwi","أنطوي","antwi"], info:"77 هدف"},
      {rank:8, names:["صلاح أمين","salah amin","صلاح أمين"], info:"76 هدف"},
      {rank:9, names:["عماد متعب","emad moteab","متعب"], info:"75 هدف"},
      {rank:10,names:["باسم مرسي","bassem morsy","مرسي","morsy"], info:"74 هدف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ الأهلي",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["حسام عاشور","hossam ashour","عاشور","ashour"], info:"501 مباراة"},
      {rank:2, names:["محمد هاني","mohamed hany","هاني"], info:"390 مباراة"},
      {rank:3, names:["وائل جمعة","wael gomaa","جمعة","gomaa"], info:"378 مباراة"},
      {rank:4, names:["عصام الحضري","essam el hadary","الحضري"], info:"359 مباراة"},
      {rank:5, names:["أحمد فتحي","ahmed fathy","فتحي"], info:"357 مباراة"},
      {rank:6, names:["محمد الشناوي","mohamed el shenawy","الشناوي","shenawy"], info:"350 مباراة"},
      {rank:7, names:["عمرو السولية","amr el soulia","السولية"], info:"342 مباراة"},
      {rank:8, names:["هادي خشبة","hady khashaba","خشبة","khashaba"], info:"339 مباراة"},
      {rank:9, names:["رامي ربيعة","ramy rabia","ربيعة","rabia"], info:"338 مباراة"},
      {rank:10,names:["عماد متعب","emad moteab","متعب"], info:"318 مباراة"}
    ]
  },
  {
    title:"أكثر 10 هدافين في تاريخ الأهلي",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, display:["عماد متعب","محمد أبو تريكة"], names:["عماد متعب","emad moteab","متعب","محمد أبو تريكة","mohamed aboutrika","أبو تريكة","aboutrika"], info:"124 هدف"},
      {rank:2, names:["حسام حسن","hossam hassan","حسام"], info:"103 أهداف"},
      {rank:3, names:["وليد سليمان","walid suleiman","وليد","سليمان"], info:"72 هدف"},
      {rank:4, names:["عبد الله السعيد","abdallah el said","السعيد"], info:"70 هدف"},
      {rank:5, names:["محمود الخطيب","mahmoud el khatib","الخطيب","bibo"], info:"67 هدف"},
      {rank:6, names:["أحمد بلال","ahmed bilal","بلال"], info:"66 هدف"},
      {rank:7, names:["حسين الشحات","hussein el shahat","الشحات","shahat"], info:"65 هدف"},
      {rank:8, names:["محمد شريف","mohamed sherif","شريف"], info:"61 هدف"},
      {rank:9, names:["محمد بركات","mohamed barakat","بركات","barakat"], info:"60 هدف"},
      {rank:10,names:["فلافيو","flavio"], info:"58 هدف"}
    ]
  },
  {
    title:"آخر 10 فائزين بدوري أبطال أفريقيا",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["بيراميدز","pyramids","الأهرام"], info:"2025 — مصر"},
      {rank:2, names:["الأهلي","al ahly","ahly","الاهلي"], info:"2024 — مصر"},
      {rank:3, names:["الوداد الرياضي","wydad","وداد","wydad casablanca"], info:"2022 — المغرب"},
      {rank:4, names:["الترجي التونسي","esperance","الترجي","ترجي","esperance de tunis"], info:"2019 — تونس"},
      {rank:5, names:["ماميلودي صن داونز","mamelodi sundowns","صن داونز","sundowns"], info:"2016 — جنوب أفريقيا"},
      {rank:6, names:["تي بي مازيمبي","tp mazembe","مازيمبي","mazembe"], info:"2015 — الكونغو"},
      {rank:7, names:["وفاق سطيف","es setif","سطيف","setif"], info:"2014 — الجزائر"},
      {rank:8, names:["النجم الساحلي","etoile du sahel","النجم","sahel"], info:"2007 — تونس"},
      {rank:9, names:["إنييمبا","enyimba","انييمبا"], info:"2004 — نيجيريا"},
      {rank:10,names:["الزمالك","zamalek","زمالك"], info:"2002 — مصر"}
    ]
  },
  {
    title:"أكثر 10 منتخبات مشاركة في تاريخ كأس العالم",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["البرازيل","brazil","برازيل"], info:"23 مشاركة"},
      {rank:2, names:["ألمانيا","germany","المانيا"], info:"21 مشاركة"},
      {rank:3, names:["الأرجنتين","argentina","ارجنتين"], info:"20 مشاركة"},
      {rank:4, display:["إسبانيا","المكسيك"], names:["إسبانيا","spain","اسبانيا","المكسيك","mexico"], info:"18 مشاركة"},
      {rank:5, display:["إنجلترا","فرنسا"], names:["إنجلترا","england","انجلترا","فرنسا","france"], info:"17 مشاركة"},
      {rank:6, names:["أوروغواي","uruguay"], info:"16 مشاركة"},
      {rank:7, names:["بلجيكا","belgium"], info:"15 مشاركة"},
      {rank:8, names:["سويسرا","switzerland"], info:"13 مشاركة"},
      {rank:9, display:["هولندا","الولايات المتحدة","كوريا الجنوبية"], names:["هولندا","netherlands","holland","الولايات المتحدة","united states","usa","كوريا الجنوبية","south korea","كوريا"], info:"12 مشاركة"},
      {rank:10,display:["البرتغال","باراجواي"], names:["البرتغال","portugal","برتغال","باراجواي","paraguay"], info:"10 مشاركات"}
    ]
  },
  {
    title:"أصغر 10 لاعبين تسجيلاً في تاريخ كأس العالم",
    hint:"رتب من الأصغر سناً للأكبر",
    ranks:[
      {rank:1, names:["بيليه","pele","pelé"], info:"17 سنة و7 أشهر و27 يوماً"},
      {rank:2, names:["مانويل روساس","manuel rosas","روساس"], info:"18 سنة و3 أشهر و2 أيام"},
      {rank:3, names:["غافي","gavi","جافي"], info:"18 سنة و3 أشهر و18 يوماً"},
      {rank:4, names:["مايكل أوين","michael owen","أوين","owen"], info:"18 سنة و6 أشهر و8 أيام"},
      {rank:5, names:["ميكلوس كوفاتش","miklos kovacs","كوفاتش","kovacs"], info:"18 سنة و6 أشهر و15 يوماً"},
      {rank:6, names:["دميتري سيتشيف","dmitri sychev","سيتشيف","sychev"], info:"18 سنة و7 أشهر و19 يوماً"},
      {rank:7, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"18 سنة و11 شهراً و23 يوماً"},
      {rank:8, names:["جوليان جرين","julian green","جرين","green"], info:"19 سنة و25 يوماً"},
      {rank:9, names:["ديفوك أوريغي","divock origi","أوريغي","origi"], info:"19 سنة و2 شهر و4 أيام"},
      {rank:10,names:["مارتن هوفمان","martin hofmann","هوفمان","hofmann"], info:"19 سنة و2 شهر و27 يوماً"}
    ]
  },
  {
    title:"أكبر 10 لاعبين سناً تسجيلاً في تاريخ كأس العالم",
    hint:"رتب من الأكبر سناً للأصغر",
    ranks:[
      {rank:1, names:["روجيه ميلا","roger milla","ميلا","milla"], info:"42 سنة وشهر و8 أيام"},
      {rank:2, names:["بيبي","pepe"], info:"39 سنة و9 أشهر و10 أيام"},
      {rank:3, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"37 سنة و9 أشهر و19 يوماً"},
      {rank:4, names:["غونار غرين","gunnar gren","غرين","gren"], info:"37 سنة و7 أشهر و24 يوماً"},
      {rank:5, names:["كواوتيموك بلانكو","cuauhtemoc blanco","بلانكو","blanco"], info:"37 سنة و5 أشهر"},
      {rank:6, names:["فيليبي بالوي","filipe baloue","بالوي"], info:"37 سنة و4 أشهر"},
      {rank:7, names:["أوبدوليو فاريلا","obdulio varela","فاريلا","varela"], info:"36 سنة و9 أشهر و6 أيام"},
      {rank:8, names:["مارتن باليرمو","martin palermo","باليرمو","palermo"], info:"36 سنة و7 أشهر و15 يوماً"},
      {rank:9, names:["غيورغيه هاجي","gheorghe hagi","هاجي","hagi"], info:"36 سنة و5 أشهر ويوم"},
      {rank:10,names:["أوليفيه جيرو","olivier giroud","جيرو","giroud"], info:"36 سنة وشهران و10 أيام"}
    ]
  },
  {
    title:"آخر 10 لاعبين سجّلوا في نهائي كأس العالم",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["كيليان مبابي","kylian mbappe","مبابي"], info:"نهائي 2022 — فرنسا"},
      {rank:2, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"نهائي 2022 — الأرجنتين"},
      {rank:3, names:["أنخيل دي ماريا","angel di maria","دي ماريا"], info:"نهائي 2022 — الأرجنتين"},
      {rank:4, names:["ماريو ماندجوكيتش","mario mandzukic","ماندجوكيتش","mandzukic"], info:"نهائي 2018 — كرواتيا"},
      {rank:5, names:["بول بوغبا","paul pogba","بوغبا","pogba"], info:"نهائي 2018 — فرنسا"},
      {rank:6, names:["أنطوان غريزمان","antoine griezmann","غريزمان","griezmann"], info:"نهائي 2018 — فرنسا"},
      {rank:7, names:["إيفان بيريشيتش","ivan perisic","بيريشيتش","بيرسيتش","perisic"], info:"نهائي 2018 — كرواتيا"},
      {rank:8, names:["ماريو غوتزه","mario gotze","غوتزه","gotze"], info:"نهائي 2014 — ألمانيا"},
      {rank:9, names:["أندريس إنييستا","andres iniesta","إنييستا","انييستا"], info:"نهائي 2010 — إسبانيا"},
      {rank:10,names:["ماركو ماتيراتزي","marco materazzi","ماتيراتزي","materazzi"], info:"نهائي 2006 — إيطاليا"}
    ]
  },
  {
    title:"آخر 10 لاعبين سجّلوا في كأس العالم 2022",
    hint:"من الأحدث هدف للأقدم",
    ranks:[
      {rank:1, names:["كيليان مبابي","kylian mbappe","مبابي"], info:"النهائي — الدقيقة 118"},
      {rank:2, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"النهائي — الدقيقة 108"},
      {rank:3, names:["أنخيل دي ماريا","angel di maria","دي ماريا"], info:"النهائي — الدقيقة 36"},
      {rank:4, names:["ميسلاف أورشيتش","mislav orsic","أورشيتش","orsic"], info:"المركز الثالث — الدقيقة 42"},
      {rank:5, names:["أشرف داري","achraf dari","داري","dari"], info:"المركز الثالث — الدقيقة 9"},
      {rank:6, names:["جوسكو غفارديول","josko gvardiol","غفارديول","gvardiol"], info:"المركز الثالث — الدقيقة 7"},
      {rank:7, names:["راندال كولو مواني","randal kolo muani","مواني","kolo muani"], info:"نصف النهائي — فرنسا vs المغرب"},
      {rank:8, names:["تيو هيرنانديز","theo hernandez","هيرنانديز","theo"], info:"نصف النهائي — فرنسا vs المغرب"},
      {rank:9, names:["خوليان ألفاريز","julian alvarez","ألفاريز","alvarez"], info:"نصف النهائي — الأرجنتين vs كرواتيا"},
      {rank:10,names:["هاري كين","harry kane","كين","kane"], info:"ربع النهائي — إنجلترا vs فرنسا"}
    ]
  },
  {
    title:"آخر 10 دول استضافت كأس العالم",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["قطر","qatar"], info:"2022"},
      {rank:2, names:["روسيا","russia"], info:"2018"},
      {rank:3, names:["البرازيل","brazil","برازيل"], info:"2014"},
      {rank:4, names:["جنوب أفريقيا","south africa","افريقيا"], info:"2010"},
      {rank:5, names:["ألمانيا","germany","المانيا"], info:"2006"},
      {rank:6, display:["كوريا الجنوبية","اليابان"], names:["كوريا الجنوبية","south korea","كوريا","اليابان","japan","يابان"], info:"2002 — استضافة مشتركة"},
      {rank:7, names:["فرنسا","france"], info:"1998"},
      {rank:8, names:["الولايات المتحدة","united states","usa","امريكا","أمريكا"], info:"1994"},
      {rank:9, names:["إيطاليا","italy","ايطاليا"], info:"1990"},
      {rank:10,names:["المكسيك","mexico","مكسيك"], info:"1986"}
    ]
  },
  {
    title:"آخر 10 مدن استضافت نهائي دوري أبطال أوروبا",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["بودابست","budapest","المجر","hungary"], info:"2026 — بوشكاش أرينا"},
      {rank:2, names:["ميونيخ","munich","ميونخ"], info:"2025 — أليانز أرينا"},
      {rank:3, names:["لندن","london","وينبلي","wembley"], info:"2024 — ويمبلي"},
      {rank:4, names:["إسطنبول","istanbul","اسطنبول"], info:"2023 — أتاتورك الأولمبي"},
      {rank:5, names:["باريس","paris","سان دوني","saint denis"], info:"2022 — ستاد دي فرانس"},
      {rank:6, names:["بورتو","porto"], info:"2021 — ملعب التنين"},
      {rank:7, names:["لشبونة","lisbon","لشبونه"], info:"2020 — ملعب النور"},
      {rank:8, names:["مدريد","madrid"], info:"2019 — واندا ميتروبوليتانو"},
      {rank:9, names:["كييف","kyiv","كيف"], info:"2018 — الملعب الأولمبي"},
      {rank:10,names:["كارديف","cardiff","ويلز","wales"], info:"2017 — ملعب الألفية"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في تاريخ بطولة اليورو",
    hint:"رتب من الأكثر مباريات للأقل",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"30 مباراة"},
      {rank:2, names:["بيبي","pepe"], info:"23 مباراة"},
      {rank:3, names:["مانويل نوير","manuel neuer","نوير"], info:"20 مباراة"},
      {rank:4, display:["جواو موتينيو","توني كروس"], names:["جواو موتينيو","joao moutinho","موتينيو","توني كروس","toni kroos","كروس"], info:"19 مباراة"},
      {rank:5, display:["ليوناردو بونوتشي","باستيان شفاينشتايجر","هاري كين"], names:["ليوناردو بونوتشي","leonardo bonucci","بونوتشي","باستيان شفاينشتايجر","bastian schweinsteiger","شفاينشتايجر","هاري كين","harry kane","كين"], info:"18 مباراة"},
      {rank:6, display:["ألفارو موراتا","أنطوان غريزمان","توماس مولر","جيورجيو كيليني","جانلويجي بوفون"], names:["ألفارو موراتا","alvaro morata","موراتا","أنطوان غريزمان","antoine griezmann","غريزمان","griezmann","توماس مولر","thomas muller","مولر","جيورجيو كيليني","giorgio chiellini","كيليني","جانلويجي بوفون","gianluigi buffon","بوفون"], info:"17 مباراة"},
      {rank:7, display:["ليليان تورام","أندريس إنييستا","لوكا مودريتش","سيسك فابريغاس","إدوين فان دير سار","كايل ووكر","جوردي ألبا","روي باتريسيو"], names:["ليليان تورام","lilian thuram","تورام","أندريس إنييستا","andres iniesta","إنييستا","انييستا","لوكا مودريتش","luka modric","مودريتش","سيسك فابريغاس","cesc fabregas","فابريغاس","fabregas","إدوين فان دير سار","edwin van der sar","فان دير سار","كايل ووكر","kyle walker","ووكر","جوردي ألبا","jordi alba","ألبا","روي باتريسيو","rui patricio","باتريسيو"], info:"16 مباراة"},
      {rank:8, display:["ناني","سيرجيو راموس","هوغو لوريس","أوليفيه جيرو","ديفيد سيلفا"], names:["ناني","nani","سيرجيو راموس","sergio ramos","راموس","هوغو لوريس","hugo lloris","لوريس","أوليفيه جيرو","olivier giroud","جيرو","ديفيد سيلفا","david silva","سيلفا"], info:"15 مباراة"},
      {rank:9, display:["ديكلان رايس","جون ستونز","نغولو كانتي","إيكر كاسياس","سيرجيو بوسكيتس","روميلو لوكاكو"], names:["ديكلان رايس","declan rice","رايس","جون ستونز","john stones","ستونز","نغولو كانتي","ngolo kante","كانتي","إيكر كاسياس","iker casillas","كاسياس","سيرجيو بوسكيتس","sergio busquets","بوسكيتس","روميلو لوكاكو","romelu lukaku","لوكاكو"], info:"14 مباراة"},
      {rank:10,display:["ميروسلاف كلوزه","روبرت ليفاندوفسكي","زلاتان إبراهيموفيتش","كيفين دي بروين","فرناندو توريس"], names:["ميروسلاف كلوزه","miroslav klose","كلوزه","روبرت ليفاندوفسكي","lewandowski","ليفاندوفسكي","زلاتان إبراهيموفيتش","zlatan ibrahimovic","إبراهيموفيتش","كيفين دي بروين","kevin de bruyne","دي بروين","فرناندو توريس","fernando torres","توريس"], info:"13 مباراة"}
    ]
  },
  {
    title:"آخر 10 فائزين ببطولة اليورو",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["إسبانيا","spain","اسبانيا"], info:"2024"},
      {rank:2, names:["إيطاليا","italy","ايطاليا"], info:"2020"},
      {rank:3, names:["البرتغال","portugal","برتغال"], info:"2016"},
      {rank:4, names:["اليونان","greece","يونان"], info:"2004"},
      {rank:5, names:["فرنسا","france"], info:"2000"},
      {rank:6, names:["ألمانيا","germany","المانيا"], info:"1996"},
      {rank:7, names:["الدنمارك","denmark","دنمارك"], info:"1992"},
      {rank:8, names:["هولندا","netherlands","holland"], info:"1988"},
      {rank:9, names:["تشيكوسلوفاكيا","czechoslovakia","تشيكيا","czech"], info:"1976"},
      {rank:10,names:["الاتحاد السوفيتي","soviet union","سوفيتي","روسيا","russia"], info:"1960"}
    ]
  },
  {
    title:"آخر 10 لاعبين سجّلوا في نهائي دوري أبطال أوروبا",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["سيني مايولو","seni maiolo","مايولو","maigo","seni"], info:"2025 — PSG"},
      {rank:2, names:["خفيتشا كفاراتسخيليا","khvicha kvaratskhelia","كفاراتسخيليا","كفارا"], info:"2025 — PSG"},
      {rank:3, names:["ديزيره دوي","desire doue","دوي","doue"], info:"2025 — PSG"},
      {rank:4, names:["أشرف حكيمي","achraf hakimi","حكيمي"], info:"2025 — PSG"},
      {rank:5, names:["داني كارفاخال","dani carvajal","كارفاخال"], info:"2024 — ريال مدريد"},
      {rank:6, names:["فينيسيوس جونيور","vinicius junior","فينيسيوس","vini jr"], info:"2024 — ريال مدريد"},
      {rank:7, names:["رودري","rodri"], info:"2023 — مانشستر سيتي"},
      {rank:8, names:["كاي هافيرتز","kai havertz","هافيرتز"], info:"2021 — تشيلسي"},
      {rank:9, names:["كينغسلي كومان","kingsley coman","كومان","coman"], info:"2020 — بايرن ميونخ"},
      {rank:10,names:["ديفوك أوريغي","divock origi","أوريغي","origi"], info:"2019 — ليفربول"}
    ]
  },
  {
    title:"آخر 10 فائزين بدوري أبطال أوروبا",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["باريس سان جيرمان","psg","باريس"], info:"2025"},
      {rank:2, names:["ريال مدريد","real madrid","ريال"], info:"2024"},
      {rank:3, names:["مانشستر سيتي","manchester city","سيتي"], info:"2023"},
      {rank:4, names:["تشيلسي","chelsea","جلسي"], info:"2021"},
      {rank:5, names:["بايرن ميونخ","bayern munich","بايرن"], info:"2020"},
      {rank:6, names:["ليفربول","liverpool"], info:"2019"},
      {rank:7, names:["برشلونة","barcelona","بارسا","barca"], info:"2015"},
      {rank:8, names:["إنتر ميلان","inter milan","إنتر","inter"], info:"2010"},
      {rank:9, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"2008"},
      {rank:10,names:["إيه سي ميلان","ac milan","ميلان","milan"], info:"2007"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري الإنجليزي موسم 2013/2014",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["مانشستر سيتي","manchester city","سيتي"], info:"86 نقطة — البطل"},
      {rank:2, names:["ليفربول","liverpool"], info:"84 نقطة"},
      {rank:3, names:["تشيلسي","chelsea","جلسي"], info:"82 نقطة"},
      {rank:4, names:["أرسنال","arsenal","ارسنال"], info:"79 نقطة"},
      {rank:5, names:["إيفرتون","everton"], info:"72 نقطة"},
      {rank:6, names:["توتنهام هوتسبير","tottenham","توتنهام"], info:"69 نقطة"},
      {rank:7, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"64 نقطة"},
      {rank:8, names:["ساوثهامبتون","southampton","ساوثهامبتن"], info:"56 نقطة"},
      {rank:9, names:["ستوك سيتي","stoke city","ستوك"], info:"50 نقطة"},
      {rank:10,names:["نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"49 نقطة"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري الإنجليزي موسم 2012/2013",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"89 نقطة — البطل"},
      {rank:2, names:["مانشستر سيتي","manchester city","سيتي"], info:"78 نقطة"},
      {rank:3, names:["تشيلسي","chelsea","جلسي"], info:"75 نقطة"},
      {rank:4, names:["أرسنال","arsenal","ارسنال"], info:"73 نقطة"},
      {rank:5, names:["توتنهام هوتسبير","tottenham","توتنهام"], info:"72 نقطة"},
      {rank:6, names:["إيفرتون","everton"], info:"63 نقطة"},
      {rank:7, names:["ليفربول","liverpool"], info:"61 نقطة"},
      {rank:8, names:["وست بروميتش ألبيون","west brom","west bromwich","وست بروم"], info:"49 نقطة"},
      {rank:9, display:["سوانزي سيتي","وست هام يونايتد"], names:["سوانزي سيتي","swansea city","سوانزي","وست هام يونايتد","west ham united","وست هام"], info:"46 نقطة"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري الإنجليزي موسم 2011/2012",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["مانشستر سيتي","manchester city","سيتي"], info:"89 نقطة — البطل بفارق الأهداف"},
      {rank:2, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"89 نقطة"},
      {rank:3, names:["أرسنال","arsenal","ارسنال"], info:"70 نقطة"},
      {rank:4, names:["توتنهام هوتسبير","tottenham","توتنهام"], info:"69 نقطة"},
      {rank:5, names:["نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"65 نقطة"},
      {rank:6, names:["تشيلسي","chelsea","جلسي"], info:"64 نقطة"},
      {rank:7, names:["إيفرتون","everton"], info:"56 نقطة"},
      {rank:8, display:["ليفربول","فولهام"], names:["ليفربول","liverpool","فولهام","fulham"], info:"52 نقطة"},
      {rank:9, names:["وست بروميتش ألبيون","west brom","west bromwich","وست بروم"], info:"47 نقطة"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري الإنجليزي موسم 2003/2004",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["أرسنال","arsenal","ارسنال"], info:"90 نقطة — البطل دون هزيمة"},
      {rank:2, names:["تشيلسي","chelsea","جلسي"], info:"79 نقطة"},
      {rank:3, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"75 نقطة"},
      {rank:4, names:["ليفربول","liverpool"], info:"60 نقطة"},
      {rank:5, display:["نيوكاسل يونايتد","أستون فيلا"], names:["نيوكاسل يونايتد","newcastle united","نيوكاسل","أستون فيلا","aston villa","فيلا"], info:"56 نقطة"},
      {rank:6, display:["تشارلتون أثلتيك","بولتون واندررز"], names:["تشارلتون","charlton athletic","تشارلتون أثلتيك","بولتون","bolton wanderers","بولتون واندررز"], info:"53 نقطة"},
      {rank:7, names:["فولهام","fulham"], info:"52 نقطة"},
      {rank:8, names:["برمنجهام سيتي","birmingham city","برمنجهام","بيرمنجهام"], info:"50 نقطة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلاً تحت قيادة بيب غوارديولا",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"211 هدف"},
      {rank:2, names:["إيرلينج هالاند","erling haaland","هالاند","haaland","هارلاند"], info:"154 هدف"},
      {rank:3, names:["سيرجيو أغويرو","sergio aguero","أغويرو","aguero"], info:"124 هدف"},
      {rank:4, names:["رحيم ستيرلينغ","raheem sterling","ستيرلينغ","sterling"], info:"120 هدف"},
      {rank:5, names:["فيل فودين","phil foden","فودين","foden"], info:"110 هدف"},
      {rank:6, names:["غابرييل خيسوس","gabriel jesus","خيسوس","jesus"], info:"95 هدف"},
      {rank:7, names:["كيفين دي بروين","kevin de bruyne","دي بروين","de bruyne"], info:"92 هدف"},
      {rank:8, names:["توماس مولر","thomas muller","مولر","muller"], info:"79 هدف"},
      {rank:9, names:["رياض محرز","riyad mahrez","محرز","mahrez"], info:"78 هدف"},
      {rank:10,names:["برناردو سيلفا","bernardo silva","برناردو","bernardo"], info:"76 هدف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة تحت قيادة بيب غوارديولا",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["برناردو سيلفا","bernardo silva","برناردو","bernardo"], info:"449 مشاركة"},
      {rank:2, names:["كيفين دي بروين","kevin de bruyne","دي بروين","de bruyne"], info:"381 مشاركة"},
      {rank:3, names:["إيدرسون","ederson"], info:"372 مشاركة"},
      {rank:4, names:["فيل فودين","phil foden","فودين","foden"], info:"360 مشاركة"},
      {rank:5, names:["إلكاي غوندوغان","ilkay gundogan","غوندوغان","gundogan","غوندغان"], info:"358 مشاركة"},
      {rank:6, names:["كايل ووكر","kyle walker","ووكر","walker"], info:"319 مشاركة"},
      {rank:7, names:["رودري","rodri"], info:"293 مشاركة"},
      {rank:8, display:["رحيم ستيرلينغ","جون ستونز"], names:["رحيم ستيرلينغ","raheem sterling","ستيرلينغ","sterling","جون ستونز","john stones","ستونز","stones"], info:"292 مشاركة"},
      {rank:9, names:["روبن دياز","ruben dias","دياز","dias"], info:"254 مشاركة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة تحت قيادة جوزيه مورينيو",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["ريكاردو كارفاليو","ricardo carvalho","كارفاليو","carvalho"], info:"293 مشاركة"},
      {rank:2, names:["جون تيري","john terry","تيري","terry"], info:"267 مشاركة"},
      {rank:3, names:["فرانك لامبارد","frank lampard","لامبارد","lampard"], info:"215 مشاركة"},
      {rank:4, names:["باولو فيريرا","paulo ferreira","فيريرا","ferreira"], info:"212 مشاركة"},
      {rank:5, names:["نيمانيا ماتيتش","nemanja matic","ماتيتش","matic"], info:"209 مشاركة"},
      {rank:6, names:["بيتر تشيك","petr cech","تشيك","cech"], info:"196 مشاركة"},
      {rank:7, names:["كريس سمولينج","chris smalling","سمولينج","smalling"], info:"188 مشاركة"},
      {rank:8, names:["ديدييه دروجبا","didier drogba","دروجبا","drogba"], info:"187 مشاركة"},
      {rank:9, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"164 مشاركة"},
      {rank:10,names:["مسعود أوزيل","mesut ozil","أوزيل","ozil","اوزيل"], info:"157 مشاركة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلاً تحت قيادة جوزيه مورينيو",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"168 هدف"},
      {rank:2, names:["كريم بنزيما","karim benzema","بنزيما","benzema"], info:"78 هدف"},
      {rank:3, names:["ديدييه دروجبا","didier drogba","دروجبا","drogba"], info:"73 هدف"},
      {rank:4, names:["فرانك لامبارد","frank lampard","لامبارد","lampard"], info:"71 هدف"},
      {rank:5, names:["زلاتان إبراهيموفيتش","zlatan ibrahimovic","إبراهيموفيتش","ابراهيموفيتش","ibrahimovic"], info:"58 هدف"},
      {rank:6, names:["غونزالو هيغواين","gonzalo higuain","هيغواين","هيجواين","higuain"], info:"57 هدف"},
      {rank:7, names:["ديرلي","derlei"], info:"56 هدف"},
      {rank:8, names:["روميلو لوكاكو","romelu lukaku","لوكاكو","lukaku"], info:"47 هدف"},
      {rank:9, names:["هاري كين","harry kane","كين","kane"], info:"45 هدف"},
      {rank:10,names:["بيني مكارثي","benni mccarthy","مكارثي","mccarthy"], info:"37 هدف"}
    ]
  },
  {
    title:"أكثر 10 أندية واجهها مورينيو كمدرب",
    hint:"رتب من الأكثر مواجهة للأقل",
    ranks:[
      {rank:1, names:["ليفربول","liverpool"], info:"31 مباراة"},
      {rank:2, names:["برشلونة","barcelona","بارسا","barca"], info:"27 مباراة"},
      {rank:3, names:["مانشستر يونايتد","manchester united","يونايتد"], info:"25 مباراة"},
      {rank:4, display:["أرسنال","مانشستر سيتي"], names:["أرسنال","arsenal","ارسنال","مانشستر سيتي","manchester city","سيتي"], info:"23 مباراة"},
      {rank:5, display:["توتنهام","إيفرتون","نيوكاسل يونايتد"], names:["توتنهام","tottenham","إيفرتون","everton","نيوكاسل يونايتد","newcastle united","نيوكاسل"], info:"22 مباراة"},
      {rank:6, names:["وست هام يونايتد","west ham united","وست هام"], info:"20 مباراة"},
      {rank:7, names:["ساوثهامبتون","southampton","ساوثهامبتن"], info:"17 مباراة"},
      {rank:8, display:["أستون فيلا","وست بروميتش","كريستال بالاس","تشيلسي"], names:["أستون فيلا","aston villa","فيلا","وست بروميتش","west brom","كريستال بالاس","crystal palace","تشيلسي","chelsea"], info:"15 مباراة"},
      {rank:9, display:["ميلان","يوفنتوس","لاتسيو","ليستر سيتي"], names:["ميلان","ac milan","milan","يوفنتوس","juventus","juve","لاتسيو","lazio","ليستر سيتي","leicester city","ليستر"], info:"13 مباراة"},
      {rank:10,display:["فولهام","فالنسيا","ستوك سيتي"], names:["فولهام","fulham","فالنسيا","valencia","ستوك سيتي","stoke city","ستوك"], info:"12 مباراة"}
    ]
  },
  {
    title:"أغلى 10 صفقات اشتراها مورينيو كمدرب",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["بول بوغبا","paul pogba","بوغبا","pogba"], info:"105 مليون يورو"},
      {rank:2, names:["روميلو لوكاكو","romelu lukaku","لوكاكو","lukaku"], info:"84.7 مليون يورو"},
      {rank:3, names:["فريد","fred"], info:"59 مليون يورو"},
      {rank:4, names:["نيمانيا ماتيتش","nemanja matic","ماتيتش","matic"], info:"44.7 مليون يورو"},
      {rank:5, names:["أندري شيفتشينكو","andriy shevchenko","شيفتشينكو","shevchenko"], info:"43.88 مليون يورو"},
      {rank:6, names:["هنريك مخيتاريان","henrikh mkhitaryan","مخيتاريان","mkhitaryan"], info:"42 مليون يورو"},
      {rank:7, names:["تامي أبراهام","tammy abraham","أبراهام","abraham","تامي"], info:"41 مليون يورو"},
      {rank:8, names:["ديدييه دروجبا","didier drogba","دروجبا","drogba"], info:"38.5 مليون يورو"},
      {rank:9, display:["مايكل إيسيان","دييغو كوستا","إريك بايلي"], names:["مايكل إيسيان","michael essien","إيسيان","essien","دييغو كوستا","diego costa","كوستا","إريك بايلي","eric bailly","بايلي","bailly"], info:"38 مليون يورو"},
      {rank:10,names:["ويليان","willian"], info:"35.5 مليون يورو"}
    ]
  },
  {
    title:"أغلى 10 صفقات اشتراها غوارديولا كمدرب",
    hint:"رتب من الأغلى للأرخص",
    ranks:[
      {rank:1, names:["جاك غريليش","jack grealish","غريليش","grealish"], info:"117.5 مليون يورو"},
      {rank:2, names:["جوسكو غفارديول","josko gvardiol","غفارديول","gvardiol"], info:"90 مليون يورو"},
      {rank:3, names:["عمر مرموش","omar marmoush","مرموش","marmoush"], info:"75 مليون يورو"},
      {rank:4, names:["أنطوان سيمينيو","anto nee seminieo","سيمينيو"], info:"72 مليون يورو"},
      {rank:5, names:["روبن دياز","ruben dias","دياز","dias"], info:"71.6 مليون يورو"},
      {rank:6, names:["رودري","rodri"], info:"70 مليون يورو"},
      {rank:7, names:["زلاتان إبراهيموفيتش","zlatan ibrahimovic","إبراهيموفيتش","ابراهيموفيتش"], info:"69.5 مليون يورو"},
      {rank:8, names:["رياض محرز","riyad mahrez","محرز","mahrez"], info:"67.8 مليون يورو"},
      {rank:9, display:["إيميريك لابورت","جواو كانسيلو"], names:["إيميريك لابورت","aymeric laporte","لابورت","laporte","جواو كانسيلو","joao cancelo","كانسيلو","cancelo"], info:"65 مليون يورو"},
      {rank:10,names:["ماتيوس نونيز","matheus nunes","نونيز","nunes"], info:"62 مليون يورو"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة تحت قيادة كارلو أنشيلوتي",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, names:["فيليبو إنزاغي","filippo inzaghi","إنزاغي","inzaghi"], info:"332 مشاركة"},
      {rank:2, names:["أندريا بيرلو","andrea pirlo","بيرلو","pirlo"], info:"327 مشاركة"},
      {rank:3, names:["كلارنس سيدورف","clarence seedorf","سيدورف","seedorf"], info:"325 مشاركة"},
      {rank:4, names:["جينارو غاتوزو","gennaro gattuso","غاتوزو","gattuso"], info:"323 مشاركة"},
      {rank:5, names:["لوكا مودريتش","luka modric","مودريتش","modric"], info:"276 مشاركة"},
      {rank:6, names:["كاكا","kaka","ريكاردو كاكا"], info:"270 مشاركة"},
      {rank:7, names:["ديدا","dida"], info:"267 مشاركة"},
      {rank:8, names:["باولو مالديني","paolo maldini","مالديني"], info:"252 مشاركة"},
      {rank:9, names:["ماسيمو أمبروزيني","massimo ambrosini","أمبروزيني","ambrosini"], info:"247 مشاركة"},
      {rank:10,names:["كاخا كالادزي","kakha kaladze","كالادزي","kaladze"], info:"244 مشاركة"}
    ]
  },
  {
    title:"أكثر 10 لاعبين تسجيلاً تحت قيادة كارلو أنشيلوتي",
    hint:"رتب من الأكثر أهدافاً للأقل",
    ranks:[
      {rank:1, names:["فيليبو إنزاغي","filippo inzaghi","إنزاغي","inzaghi"], info:"161 هدف"},
      {rank:2, names:["كريم بنزيما","karim benzema","بنزيما","benzema"], info:"121 هدف"},
      {rank:3, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"112 هدف"},
      {rank:4, names:["أندري شيفتشينكو","andriy shevchenko","شيفتشينكو","shevchenko"], info:"103 أهداف"},
      {rank:5, names:["كاكا","kaka","ريكاردو كاكا"], info:"95 هدف"},
      {rank:6, names:["فينيسيوس جونيور","vinicius junior","فينيسيوس","vini jr"], info:"92 هدف"},
      {rank:7, names:["رودريغو","rodrygo","rodrygo"], info:"61 هدف"},
      {rank:8, names:["روبرت ليفاندوفسكي","robert lewandowski","ليفاندوفسكي","lewandowski"], info:"54 هدف"},
      {rank:9, names:["ديدييه دروجبا","didier drogba","دروجبا","drogba"], info:"50 هدف"},
      {rank:10,names:["كلارنس سيدورف","clarence seedorf","سيدورف","seedorf"], info:"49 هدف"}
    ]
  },
  {
    title:"أكثر 10 لاعبين مشاركة في منتخب مصر تحت قيادة هيكتور كوبر",
    hint:"رتب من الأكثر مشاركة للأقل",
    ranks:[
      {rank:1, display:["محمد النني","عبد الله السعيد"], names:["محمد النني","mohamed elneny","النني","elneny","عبد الله السعيد","abdallah el said","السعيد"], info:"30 مباراة"},
      {rank:2, names:["أحمد حجازي","ahmed hegazy","حجازي","hegazy"], info:"29 مباراة"},
      {rank:3, names:["رمضان صبحي","ramadan sobhi","صبحي","sobhi"], info:"28 مباراة"},
      {rank:4, names:["تريزيجيه","trezeguet","ترزيجيه"], info:"27 مباراة"},
      {rank:5, names:["طارق حامد","tarek hamed","حامد","hamed"], info:"25 مباراة"},
      {rank:6, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"24 مباراة"},
      {rank:7, names:["علي جبر","ali gabr","جبر","gabr"], info:"23 مباراة"},
      {rank:8, display:["أحمد فتحي","كهربا"], names:["أحمد فتحي","ahmed fathy","فتحي","كهربا","kahraba","mahmoud kahraba"], info:"22 مباراة"},
      {rank:9, names:["محمد عبد الشافي","mohamed abdel shafi","عبد الشافي"], info:"21 مباراة"},
      {rank:10,names:["عمرو وردة","amr warda","وردة","warda"], info:"20 مباراة"}
    ]
  },
  {
    title:"ترتيب أول 10 أندية في الدوري المصري موسم 2017/2018",
    hint:"رتب من المركز الأول للعاشر",
    ranks:[
      {rank:1, names:["الأهلي","al ahly","ahly","الاهلي"], info:"88 نقطة — البطل"},
      {rank:2, names:["الإسماعيلي","ismaily","اسماعيلي"], info:"68 نقطة"},
      {rank:3, names:["المصري البورسعيدي","al masry","المصري","masry"], info:"63 نقطة"},
      {rank:4, names:["الزمالك","zamalek","زمالك"], info:"61 نقطة"},
      {rank:5, names:["سموحة","smouha"], info:"51 نقطة"},
      {rank:6, names:["إنبي","enppi","انبي"], info:"50 نقطة"},
      {rank:7, names:["الإنتاج الحربي","al entag al harby","الإنتاج","انتاج"], info:"47 نقطة"},
      {rank:8, names:["مصر للمقاصة","misr lel maqasa","المقاصة","maqasa"], info:"46 نقطة"},
      {rank:9, display:["الأسيوطي سبورت","المقاولون العرب"], names:["الأسيوطي","asyut petroleum","الأسيوطي سبورت","المقاولون العرب","al mokawloon","المقاولون","mokawloon"], info:"42 نقطة"}
    ]
  },
  {
    title:"آخر 10 فائزين بجائزة هداف الدوري الإنجليزي",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["محمد صلاح","mohamed salah","صلاح","salah"], info:"2025/2026 — 29 هدف"},
      {rank:2, names:["إيرلينج هالاند","erling haaland","هالاند","haaland","هارلاند"], info:"2024/2025 — 27 هدف"},
      {rank:3, names:["سون هيونج مين","son heung-min","سون","son"], info:"2021/2022 — 23 هدف"},
      {rank:4, names:["هاري كين","harry kane","كين","kane"], info:"2020/2021 — 23 هدف"},
      {rank:5, names:["جيمي فاردي","jamie vardy","فاردي","vardy"], info:"2019/2020 — 23 هدف"},
      {rank:6, display:["ساديو ماني","بيير أوباميانغ"], names:["ساديو ماني","sadio mane","ماني","mane","بيير أوباميانغ","pierre aubameyang","aubameyang","اوباميانغ"], info:"2018/2019 — 22 هدف"},
      {rank:7, names:["سيرجيو أغويرو","sergio aguero","أغويرو","aguero"], info:"2014/2015 — 26 هدف"},
      {rank:8, names:["لويس سواريز","luis suarez","سواريز","suarez"], info:"2013/2014 — 31 هدف"},
      {rank:9, names:["روبن فان بيرسي","robin van persie","فان بيرسي","van persie"], info:"2012/2013 — 26 هدف"},
      {rank:10,display:["ديميتار برباتوف","كارلوس تيفيز"], names:["ديميتار برباتوف","dimitar berbatov","برباتوف","berbatov","كارلوس تيفيز","carlos tevez","تيفيز","tevez"], info:"2010/2011 — 20 هدف"}
    ]
  },
  {
    title:"آخر 10 فائزين بجائزة هداف الدوري الإسباني",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["كيليان مبابي","kylian mbappe","مبابي","mbappe"], info:"2025/2026 — 23 هدف"},
      {rank:2, names:["أرتيم دوفبيك","artem dovbyk","دوفبيك","dovbyk"], info:"2023/2024 — 24 هدف"},
      {rank:3, names:["روبرت ليفاندوفسكي","robert lewandowski","ليفاندوفسكي","lewandowski"], info:"2022/2023 — 23 هدف"},
      {rank:4, names:["كريم بنزيما","karim benzema","بنزيما","benzema"], info:"2021/2022 — 27 هدف"},
      {rank:5, names:["ليونيل ميسي","lionel messi","مسي","messi"], info:"2020/2021 — 30 هدف"},
      {rank:6, names:["لويس سواريز","luis suarez","سواريز","suarez"], info:"2015/2016 — 40 هدف"},
      {rank:7, names:["كريستيانو رونالدو","cristiano ronaldo","رونالدو","cr7"], info:"2014/2015 — 48 هدف"},
      {rank:8, names:["دييغو فورلان","diego forlan","فورلان","forlan"], info:"2008/2009 — 32 هدف"},
      {rank:9, names:["داني غويزا","dani guiza","غويزا","guiza"], info:"2007/2008 — 27 هدف"},
      {rank:10,names:["رود فان نيستلروي","ruud van nistelrooy","فان نيستلروي","nistelrooy"], info:"2006/2007 — 25 هدف"}
    ]
  },
  {
    title:"آخر 10 مدربين لبرشلونة (بدون المؤقتين)",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["هانزي فليك","hansi flick","فليك","flick"], info:"2024 — حتى الآن"},
      {rank:2, names:["تشافي هيرنانديز","xavi hernandez","تشافي","xavi"], info:"2021 — 2024"},
      {rank:3, names:["رونالد كومان","ronald koeman","كومان","koeman"], info:"2020 — 2021"},
      {rank:4, names:["كيكي سيتيين","quique setien","سيتيين","setien"], info:"2020"},
      {rank:5, names:["إرنستو فالفيردي","ernesto valverde","فالفيردي","valverde"], info:"2017 — 2020"},
      {rank:6, names:["لويس إنريكي","luis enrique","إنريكي","enrique"], info:"2014 — 2017"},
      {rank:7, names:["جيراردو مارتينو","gerardo martino","مارتينو","tata martino"], info:"2013 — 2014"},
      {rank:8, names:["تيتو فيلانوفا","tito vilanova","فيلانوفا","vilanova"], info:"2012 — 2013"},
      {rank:9, names:["بيب غوارديولا","pep guardiola","غوارديولا","guardiola"], info:"2008 — 2012"},
      {rank:10,names:["فرانك ريكارد","frank rijkaard","ريكارد","rijkaard"], info:"2003 — 2008"}
    ]
  },
  {
    title:"آخر 10 مدربين لمانشستر يونايتد (بدون المؤقتين)",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["مايكل كاريك","michael carrick","كاريك","carrick"], info:"2025 — حتى الآن"},
      {rank:2, names:["روبن أموريم","ruben amorim","أموريم","amorim"], info:"2024 — 2025"},
      {rank:3, names:["إريك تين هاج","erik ten hag","تين هاج","ten hag"], info:"2022 — 2024"},
      {rank:4, names:["رالف رانجنيك","ralf rangnick","رانجنيك","rangnick"], info:"2021 — 2022"},
      {rank:5, names:["أولي غونار سولشاير","ole gunnar solskjaer","سولشاير","solskjaer"], info:"2018 — 2021"},
      {rank:6, names:["جوزيه مورينيو","jose mourinho","مورينيو","mourinho"], info:"2016 — 2018"},
      {rank:7, names:["لويس فان غال","louis van gaal","فان غال","van gaal"], info:"2014 — 2016"},
      {rank:8, names:["ديفيد مويس","david moyes","مويس","moyes"], info:"2013 — 2014"},
      {rank:9, names:["سير أليكس فيرغسون","sir alex ferguson","فيرغسون","ferguson"], info:"1986 — 2013"},
      {rank:10,names:["رون أتكينسون","ron atkinson","أتكينسون","atkinson"], info:"1981 — 1986"}
    ]
  },
  {
    title:"آخر 10 مدربين فازوا بكأس العالم",
    hint:"من الأحدث (1) للأقدم (10)",
    ranks:[
      {rank:1, names:["ليونيل سكالوني","lionel scaloni","سكالوني","scaloni"], info:"2022 — الأرجنتين"},
      {rank:2, names:["ديدييه ديشامب","didier deschamps","ديشامب","deschamps"], info:"2018 — فرنسا"},
      {rank:3, names:["يواخيم لوف","joachim low","لوف","low"], info:"2014 — ألمانيا"},
      {rank:4, names:["فيسنتي ديل بوسكي","vicente del bosque","ديل بوسكي","del bosque"], info:"2010 — إسبانيا"},
      {rank:5, names:["مارسيلو ليبي","marcello lippi","ليبي","lippi"], info:"2006 — إيطاليا"},
      {rank:6, names:["لويس فيليبي سكولاري","luiz felipe scolari","سكولاري","scolari","بيج فيل"], info:"2002 — البرازيل"},
      {rank:7, names:["إيمي جاكيه","aime jacquet","جاكيه","jacquet"], info:"1998 — فرنسا"},
      {rank:8, names:["كارلوس ألبرتو باريرا","carlos alberto parreira","باريرا","parreira"], info:"1994 — البرازيل"},
      {rank:9, names:["فرانز بيكنباور","franz beckenbauer","بيكنباور","beckenbauer"], info:"1990 — ألمانيا الغربية"},
      {rank:10,names:["كارلوس بيلاردو","carlos bilardo","بيلاردو","bilardo"], info:"1986 — الأرجنتين"}
    ]
  }
];
