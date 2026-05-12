window.goSpeedGame = function(){
  currentMode='speed';
  go('setup');
  document.getElementById('setup-title').textContent='أسئلة السرعة ⚡';
  document.getElementById('setup-sub').textContent='اللي يجاوب أسرع يكسب!';
}
window.goImpossible = function(){
  currentMode='impossible';
  go('setup');
  document.getElementById('setup-title').textContent='المستحيل 💀';
  document.getElementById('setup-sub').textContent='أصعب أسئلة كرة القدم!';
}

// Full Speed Game & Impossible logic injected at runtime when screen created
// (startGame hook handles them)




// ═══════════════════════════════════════════════════════════════
// Full Speed + Impossible game implementations
// ═══════════════════════════════════════════════════════════════
const SPEED_QUESTIONS = [
  {q:"اخر لاعب لاتيني صنع هدف في نهائي دوري ابطال اوروبا",a:["فالفيردي","valverde"],hint:"ريال مدريد"},
  {q:"في موسم 2020 لاعب حقق الدوري الانجليزي و النمساوي في نفس الموسم فمن هو",a:["مينامينو","minamino"],hint:"ليفربول وسالزبورغ"},
  {q:"من اي نادي تعاقد ريال مدريد من روبينهو",a:["سانتوس","santos"],hint:"برازيلي"},
  {q:"من هو اخر لاعب فاز في جائزة أفضل لاعب في الدوري الانجليزي مع نادي مانشستر يونايتد",a:["فيديتش","vidic"],hint:"مدافع صربي"},
  {q:"في اي موسم لم يخسر اليوفي في اي مبارة بالدوري الإيطالي",a:["2011/2012","2011/12"],hint:"موسم تاريخي"},
  {q:"كريستيانو رونالدو ضد أي نادي سجل هدفه الأول بعد عودته الي مانشستر يونايتد",a:["نيوكاسل","newcastle"],hint:"2021"},
  {q:"من هو المنتخب الذي حقق أكثر شباك نظيفة في كأس العالم 2022",a:["المغرب","morocco"],hint:"منتخب عربي"},
  {q:"من هو اول نادي احترف فيه اللاعب بارك جي سونغ",a:["بي اس في ايندهوفن","psv","ايندهوفن"],hint:"نادي هولندي"},
  {q:"من قائد المنتخب النمساوي في يورو 2024",a:["سابيتزر","sabitzer"],hint:"لاعب دورتموند"},
  {q:"من هو اول لاعب سجل في كأس العالم 2014",a:["مارسيلو","marcelo"],hint:"هدف عكسي"},
  {q:"اللاعب الافريقي الوحيد الذي حقق الكرة الذهبية",a:["جورج ويا","george weah"],hint:"رئيس ليبيريا سابقاً"},
  {q:"اول لاعب عربي لعب لنادي بايرن ميونيخ",a:["مهدي بن عطية","benatia"],hint:"مغربي"},
  {q:"اذكر لاعب حقق الكرة الذهبية كلاعب و افضل مدرب كمدرب",a:["زين الدين زيدان","zidane"],hint:"فرنسي أسطوري"},
  {q:"اذكر لاعب كوري سبق و أن حقق الدوري الانجليزي",a:["بارك جي سونغ","park ji sung"],hint:"أسطورة مانشستر يونايتد"},
  {q:"امام اي نادي تلقي اكبر عدد من البطاقات الصفراء في مسيرته اللاعب لويس سواريز",a:["ريال مدريد","real madrid"],hint:"مباراة الكلاسيكو"},
  {q:"من هو النادي الوحيد الذي حقق اليورباليغ من دولة السويد",a:["غوتنبرغ","goteborg"],hint:"فريق سويدي"},
  {q:"من هو اخر منتخب غير أوربي أقصي المنتخب الانجليزي من كأس العالم",a:["البرازيل","brazil"],hint:"مونديال 2002"},
  {q:"ما هو اخر نهائي سوبر اوروبي لم يفز فيه بطل الأبطال أو اليورباليغ (النظام القديم)",a:["تشيلسي و بايرن 2013","2013"],hint:"مباراة ركلات الترجيح"},
  {q:"في مبارة باريس سان جيرمان و ليفربول في الابطال، لاعبان أضاعوا ركلات ترجيحية من ليفربول",a:["نونيز وجونز","داروين نونيز","كيرتس جونز"],hint:"نونيز وجونز"},
  {q:"ليونيل ميسي سجل 91 هدف ليصبح أكثر لاعب سجل اهداف في عام واحد، من هو الثاني؟",a:["جيرد مولر","muller"],hint:"أسطورة ألمانيا"},
  {q:"من هو النادي الذي انتصر علي تشيلسي اكبر خسارة في تاريخه في دوري ابطال اوروبا",a:["برشلونة","barcelona"],hint:"نادي إسباني"},
  {q:"من هو اول لاعب سجل هاتريك في اخر كاس عالم للأندية",a:["جمال موسيالا","musiala"],hint:"بايرن ميونخ"},
  {q:"ما هو اول نادي سجل معه اريين روبن في دوري ابطال اوروبا",a:["ايندهوفن","psv"],hint:"نادي هولندي"},
  {q:"من هو أكثر حارس حالي لديه اكبر عدد من الكلين شيت في تاريخ كاس العالم",a:["هوجو لوريس","lloris"],hint:"حارس فرنسا"},
  {q:"من هو النادي الذي لعب له قبل توتنهام اللاعب ايرك داير",a:["سبورتنج لشبونه","sporting"],hint:"نادي برتغالي"},
  {q:"من هو اخر مدرب انجليزي يدرب نادي مانشستر يونايتد",a:["مايكل كاريك","carrick"],hint:"مدرب مؤقت"},
  {q:"من هو أكثر لاعب اسباني يلعب حاليا تسجيلا للأهداف في تاريخ نادي برشلونة",a:["بيدرو","pedro"],hint:"نجم لاتسيو حالياً"},
  {q:"من هو اول نادي ايطالي حقق معه لقب الدوري الايطالي اللاعب باتريك فييرا",a:["اي سي ميلان","ac milan"],hint:"قبل اليوفي والإنتر"},
  {q:"ما هو أقل نادي سجل معه في مسيرته الاحترافية اللاعب تيري هنري",a:["يوفنتوس","juventus"],hint:"لعب فيه قبل أرسنال"},
  {q:"من هو اخر لاعب سجل هدف في نصف نهائي كأس العالم مع المنتخب الالماني",a:["شورلا","schurrle"],hint:"7-1 ضد البرازيل"},
  {q:"اخر لاعب يسجل هدف عكسي في نهائي كاس العالم",a:["مانذوكيتش","mandzukic"],hint:"ماريو 2018"},
  {q:"من هو اخر مدرب برازيلي يدرب منتخب اليابان",a:["زيكو","zico"],hint:"الأسطورة البرازيلية"},
  {q:"من هو أكثر لاعب افريقي تسجيلاً للأهداف في تاريخ دوري ابطال اوروبا",a:["محمد صلاح","salah"],hint:"فخر العرب"},
  {q:"ما هو اخر نادي ايطالي لعب له باجيو",a:["بريشيا","brescia"],hint:"نادي متواضع"},
  {q:"من هو الهداف التاريخي لمنتخب غانا",a:["اسامواه جيان","gyan"],hint:"مونديال 2010"},
  {q:"من هو اخر لاعب آسيوي دربه بيب جوارديولا",a:["عبد القادر خوسانوف","khusanov"],hint:"لاعب أوزبكي"},
  {q:"من هو أكثر لاعب اسباني حالي غير معتزل تسجيلا للأهداف في تاريخ نادي ريال مدريد",a:["سيرجيو راموس","ramos"],hint:"مدافع هداف"},
  {q:"من هو اخر لاعب يحقق هداف الدوري الالماني مع نادي بروسيا دورتموند",a:["اوباميانغ","aubameyang"],hint:"لاعب جابوني"},
  {q:"من اللاعبين الحاليين في باريس، من هو الهداف التاريخي للنادي (بينهم)؟",a:["ماركينيوس","marquinhos"],hint:"مدافع الفريق"},
  {q:"من أقصي المنتخب الاسباني في مونديال 2018",a:["روسيا","russia"],hint:"أصحاب الأرض"},
  {q:"من هو اخر لاعب يسجل هاتريك في نصف نهائي دوري ابطال اوروبا",a:["لوكاس مورا","moura"],hint:"توتنهام ضد أياكس"},
  {q:"من هو اخر لاعب يسجل هدف من ركلة حرة في يورو 2020",a:["دامسغارد","damsgaard"],hint:"لاعب دنماركي"},
  {q:"من هو اللاعب الذي فاز بجائزة أفضل لاعب في يورو 2020",a:["دوناروما","donnarumma"],hint:"حارس إيطاليا"},
  {q:"في الدوري الانجليزي 2024/2025 حصل حارسان على القفاز الذهبي: ديفيد رايا و من؟",a:["سيلس","sels"],hint:"نوتينغهام فورست"},
  {q:"ما هو النادي الذي انتقل له لويس سواريز بعد اتليتكو مدريد",a:["ناسيونال","nacional"],hint:"ناديه الأم بالأوروغواي"},
  {q:"من هو الكولومبي الوحيد الذي لعب لنادي ارسنال",a:["اوسبينا","ospina"],hint:"حارس مرمى"},
  {q:"امام اي منتخب سجل ماردونا اخر هدف له مع الارجنتين",a:["اليونان","greece"],hint:"مونديال 1994"},
  {q:"مع أي نادي انهي انزو ماريسكا مسيرته كلاعب",a:["هيلاس فيرونا","verona"],hint:"نادي إيطالي"},
  {q:"في ريمونتادا ليفربول، من اللاعب الذي اصيب ودخل مكانه فينالدوم ليسجل هدفين؟",a:["روبيرتسون","robertson"],hint:"ظهير ليفربول"},
  {q:"في يورو 2012 دور المجموعات، من كان صاحب المركز الأخير في مجموعة المانيا؟",a:["هولندا","netherlands"],hint:"نادي الطواحين"},
  {q:"من هو المنتخب الاوروبي الذي لم يسجل أي هدف في كأس العالم 2002",a:["فرنسا","france"],hint:"حامل اللقب حينها"},
  {q:"من هو اخر لاعب لاتيني سجل هدفين في نهائي دوري ابطال اوروبا",a:["ميليتو","milito"],hint:"إنتر 2010"},
  {q:"من هو ثاني أكثر لاعب سجل في نهائي دوري ابطال اوروبا",a:["جاريث بيل","bale"],hint:"أسطورة ريال مدريد"},
  {q:"ما هو اول رقم ارتداه دروغبا مع تشيلسي",a:["15"],hint:"قبل الرقم 11"},
  {q:"اذكر مدرب فاز بالأبطال مع ناديين مختلفين (باستثناء أنشيلوتي وغوارديولا)",a:["مورينيو","هيستفيلد"],hint:"الاستثنائي"},
  {q:"ما هو النادي الانجليزي الوحيد الذي لعب له تشوبو موتينغ",a:["ستوك سيتي","stoke"],hint:"قبل باريس والبايرن"},
  {q:"في نهائي ابطال اوروبا 2014 كان وسط الريال مكون من مودريتش ودي ماريا ومن؟",a:["خضيرة","khedira"],hint:"لاعب ألماني"},
  {q:"من اي نادي تم شراء بن وايت لأرسنال",a:["برايتون","brighton"],hint:"نادي إنجليزي"},
  {q:"ما هو أكثر لاعب لاتيني لعب مباريات تحت قيادة جوزيه مورينيو",a:["دي ماريا","di maria"],hint:"أرجنتيني"},
  {q:"من هو أكثر لاعب افريقي تسجيلاً للأهداف في كأس العالم 2002",a:["بابا ضيوف","papa diop"],hint:"السنغال 3 أهداف"},
  {q:"في كأس العالم 2010 من قائد المنتخب الهولندي",a:["فان برونكهورست","van bronckhorst"],hint:"صاحب هدف صاروخي"},
  {q:"من هو اخر لاعب يدخل كبديل في نهائي دوري ابطال اوروبا و يسجل هدف",a:["مايولو","mayulu"],hint:"موهبة شابة"},
  {q:"من هو اخر مدرب لـ رود فان نيستلروي",a:["بيليغريني","pellegrini"],hint:"في نادي مالقة"},
  {q:"من كان أطراف أخر نهائي لبطولة كأس القارات",a:["المانيا و تشيلي","2017"],hint:"عام 2017"},
  {q:"مع أي نادي حقق دوري ابطال اوروبا براين لاودروب",a:["اي سي ميلان","ac milan"],hint:"نادي إيطالي"},
  {q:"ما هو اول بطولة حققها مع المنتخب البرازيلي اللاعب نيمار",a:["كاس القارات","confederations cup"],hint:"عام 2013"},
  {q:"من هو اخر أرجنتيني لعب لنادي ارسنال",a:["ايمايلينو مارتنينيز","martinez"],hint:"الحارس الأسطوري"},
  {q:"ما هو أكثر نادي مثله من حيث المباريات اللاعب رادميل فالكاو",a:["موناكو","monaco"],hint:"الدوري الفرنسي"},
  {q:"من هو اغلي لاعب انضم الي انتي ميلان",a:["لوكاكو","lukaku"],hint:"مهاجم بلجيكي"},
  {q:"يورباليغ 2023، إشبيلية قابل مين في نصف نهائي؟",a:["يوفنتوس","juventus"],hint:"نادي إيطالي"},
  {q:"في نهائي ريال مدريد وأتلتيكو مدريد، من اللاعب الذي أضاع ركلة ترجيحية للريال؟",a:["لوكاس فاسكيز","vazquez"],hint:"لوكاس"},
  {q:"فرنسيان حققا كاس العالم وهما في بايرن ميونخ: ليزرازو و من؟",a:["توليسو","tolisso"],hint:"عام 2018"},
  {q:"من كان قائد مانشستر سيتي قبل فينسيت كومباني",a:["كارلوس تيفيز","tevez"],hint:"الأباتشي"},
  {q:"من هو اول لاعب يحقق الحذاء الذهبي بشكل متتالي مرتين",a:["تييري هنري","henry"],hint:"أسطورة أرسنال"},
  {q:"الحارس الوحيد الذي تلقى بطاقة حمراء في البريميرليغ 2024/2025",a:["إيميليانو مارتينيز","martinez"],hint:"أرجنتيني"},
  {q:"ضد أي منتخب سجل هونتيلار آخر أهدافه في كأس العالم؟",a:["المكسيك","mexico"],hint:"مونديال 2014"},
  {q:"من كان قائد نادي وست هام الموسم 2024/2025",a:["بوين","bowen"],hint:"جارود"},
  {q:"من سجل هدف فوز بلجيكا على البرتغال في يورو 2020؟",a:["ثورغان هازارد","hazard"],hint:"شقيق إيدين"},
  {q:"أمام أي منتخب تلقى زيدان أول بطاقة حمراء في المونديال؟",a:["السعودية","saudi arabia"],hint:"مونديال 98"},
  {q:"من حصل على جائزة رجل المباراة في نهائي الأبطال 2014؟",a:["دي ماريا","di maria"],hint:"أرجنتيني"},
  {q:"من سجل الهدف الثاني لبرشلونة في الريمونتادا ضد باريس؟",a:["كورزاوا","kurzawa"],hint:"هدف عكسي"},
  {q:"ضد أي منتخب سجل مايكون هدفه الشهير في كأس العالم؟",a:["كوريا الشمالية","north korea"],hint:"من زاوية مستحيلة"},
  {q:"آخر لاعب من أيندهوفن حقق هداف دوري أبطال أوروبا؟",a:["روماريو","romario"],hint:"أسطورة برازيلي"},
  {q:"من هو ثاني أكثر لاعب أرجنتيني تسجيلاً للأهداف في تاريخ برشلونة؟",a:["سافيولا","saviola"],hint:"الأرنب"},
  {q:"من سجل الهدف الأول في مباراة البرازيل وبلجيكا بمونديال 2018؟",a:["فرناندينيو","fernandinho"],hint:"هدف في مرماه"},
  {q:"من اللاعب الذي فاز بجائزة أفضل لاعب في البريميرليغ عام 2012؟",a:["فينسنت كومباني","kompany"],hint:"قائد السيتي"},
  {q:"من افتتح التسجيل في كأس العالم 2018؟",a:["يوري غازينسكي","gazinskiy"],hint:"لاعب روسيا"},
  {q:"من سجل الهدف القاتل للبرتغال ضد كرواتيا في يورو 2016؟",a:["ريكاردو كواريزما","quaresma"],hint:"صاحب العرضيات الشهيرة"},
  {q:"من هو أكثر لاعب إسباني حقق الدوري الإنجليزي؟",a:["إيمريك لابورت","laporte"],hint:"مع مانشستر سيتي"},
  {q:"من هو اللاعب الفرنسي الذي تسبب بضربة جزاء في نهائي مونديال قطر؟",a:["عثمان ديمبيلي","dembele"],hint:"لاعب باريس حالياً"},
  {q:"من هو أكثر لاعب سجل أهدافاً رأسية في تاريخ الدوري الإيطالي؟",a:["كريستيان فييري","vieri"],hint:"أسطورة إيطالي"},
  {q:"ما هو أول نادي أوروبي لعب له كارلوس تيفيز؟",a:["وست هام","west ham"],hint:"نادي إنجليزي"},
  {q:"من هو آخر لاعب سجل هدفاً في كأس العالم للمنتخب الإيطالي؟",a:["بالوتيلي","balotelli"],hint:"عام 2014"},
  {q:"من هم هدافو دوري أبطال أوروبا عام 2000؟",a:["راؤول","جارديل","ريفالدو"],hint:"3 لاعبين تشاركوا اللقب"},
  {q:"من أي نادي انتقل اللاعب دزيري دوي إلى باريس سان جيرمان؟",a:["رين","rennes"],hint:"نادي فرنسي"},
  {q:"أمام أي منتخب أصبح كلوزه الهداف التاريخي لكأس العالم؟",a:["منتخب البرازيل","brazil"],hint:"في الـ 7-1"},
  {q:"إلى أي نادي انتقل بيبي بعد خروجه من ريال مدريد؟",a:["بشكتاش","besiktas"],hint:"نادي تركي"},
  {q:"من هو آخر لاعب ألماني أصبح هداف الدوري الألماني؟",a:["فولكروغ","fullkrug"],hint:"مهاجم دورتموند"},
  {q:"من هو أغلى لاعب إسباني انتقل إلى نادي اسباني ؟",a:["داني أولمو","olmo"],hint:"إلى برشلونة 2024"},
  {q:"من هو أكثر منتخب أوروبي خسارة للمباريات في كأس العالم؟",a:["ألمانيا","germany"],hint:"الماكينات"},
  {q:"من هو آخر حارس حقق جائزة أفضل لاعب في أوروبا؟",a:["بوفون","buffon"],hint:"عام 2003"},
  {q:"من هو أول لاعب إسباني يحصل على جائزة الفتى الذهبي؟",a:["سيسك فابريغاس","fabregas"],hint:"مع أرسنال"},
  {q:"ما هو أكثر نادي سجل عليه نيمار في دوري أبطال أوروبا؟",a:["سلتيك","celtic"],hint:"نادي إسكتلندي"},
  {q:"من افتتح التسجيل في كاس العالم عام 2006؟",a:["فيليب لام","lahm"],hint:"ظهير ألماني أسطوري"},
  {q:"من هو أكثر لاعب لاتيني لعباً للمباريات تحت قيادة أليكس فيرغسون؟",a:["أندرسون","anderson"],hint:"لاعب برازيلي"},
  {q:"من هو الهداف التاريخي لمنتخب اليابان؟",a:["كاماموتو","kamamoto"],hint:"كونيشيجي"},
  {q:"المنتخب الوحيد الذي فاز بنهائي كأس العالم بقميص أحمر؟",a:["إنجلترا","england"],hint:"عام 1966"},
  {q:"أمام أي نادي سجل خافيير ماسكيرانو هدفه الوحيد مع برشلونة؟",a:["أوساسونا","osasuna"],hint:"نادي إسباني"},
  {q:"على حساب أي منتخب حقق الدنمارك لقب اليورو 1992؟",a:["ألمانيا","germany"],hint:"الماكينات"},
  {q:"ما هو أول رقم ارتداه كوتينيو مع نادي برشلونة؟",a:["14"],hint:"قبل الرقم 7"},
  {q:"أمام أي نادي سجل اوغويرو هدفه الوحيد مع برشلونة؟",a:["ريال مدريد","real madrid"],hint:"الكلاسيكو الأخير"},
  {q:"من هو اللاعب الذي خسر ثلاث نهائيات دوري أبطال أوروبا ضد برشلونة؟",a:["إيفرا","evra","patrice evra"],hint:"مدافع فرنسي"},
  {q:"أين كان يلعب خافيير زانيتي قبل إنتر ميلان؟",a:["بانفيلد","banfield","لانوس","lanus"],hint:"نادٍ أرجنتيني"},
  {q:"من اللاعبين الحاليين من هو أقدم لاعب أجنبي في أرسنال؟",a:["جابرييل مارتينيللي","martinelli","gabriel martinelli"],hint:"برازيلي"},
  {q:"من اللاعب الذي افتتح التسجيل في أمم إفريقيا الأخيرة؟",a:["إبراهيم دياز","ibrahim diaz"],hint:"لاعب مالي"},
  {q:"في مباراة الأوروغواي وإيطاليا في مونديال 2014 الشهيرة، أي لاعب طُرد في المباراة؟",a:["ماركيزيو","marchisio","كلاوديو ماركيزيو"],hint:"لاعب يوفنتوس"},
  {q:"أين يلعب تياغو سيلفا حالياً؟",a:["بورتو","porto"],hint:"البرتغال"},
  {q:"ما هو أكثر نادٍ سجل ضده كريستيانو رونالدو ركلات جزاء في دوري أبطال أوروبا؟",a:["يوفنتوس","juventus"],hint:"نادٍ إيطالي"},
  {q:"في تصنيف بالون دور 2024 من هو أعلى مدافع تصنيفاً؟",a:["كارفخال","carvajal","داني كارفخال"],hint:"ظهير أيمن ريال مدريد"},
  {q:"من هو أول نادٍ إنجليزي لعب له ميتروفيتش؟",a:["نيوكاسل","newcastle"],hint:"الشمال الإنجليزي"},
  {q:"من هو أكثر لاعب أجنبي من ريال مدريد شارك في مباريات الكلاسيكو؟",a:["بنزيما","benzema","كريم بنزيما"],hint:"فرنسي"},
  {q:"آخر لاعب أفريقي حصل على جائزة أفضل لاعب في أفريقيا مرتين على التوالي؟",a:["ساديو ماني","mane","sadio mane"],hint:"سنغالي"},
  {q:"من قاد نادي إيفرتون بعد أنشيلوتي؟",a:["بينيتيز","benitez","رافاييل بينيتيز"],hint:"إسباني"},
  {q:"من هو أكثر لاعب مكسيكي تسجيلاً للأهداف في تاريخ الدوري الإنجليزي؟",a:["خيمينيز","jimenez","راؤول خيمينيز"],hint:"نجم وولفز"},
  {q:"من هو النادي الإنجليزي الذي لعب له خوليو سيزار؟",a:["كيو بي ار","qpr","queens park rangers"],hint:"لندن"},
  {q:"في أي نسخة شارك المنتخب الآيسلندي في كأس العالم؟",a:["2018"],hint:"روسيا"},
  {q:"ضد أي نادٍ صنع ترينت ألكسندر-أرنولد أول تمريرة حاسمة في دوري الأبطال هذا الموسم؟",a:["بايرن ميونخ","bayern munich","بايرن"],hint:"ألماني"},
  {q:"أمام أي نادٍ صنع ميسي تمريرة حاسمة من ركلة جزاء لسواريز؟",a:["سيلتا فيغو","celta vigo","سيلتا"],hint:"نادٍ إسباني"},
  {q:"أكثر منتخب حصل على المركز الرابع في تاريخ كأس العالم؟",a:["الأوروغواي","uruguay"],hint:"أمريكا الجنوبية"},
  {q:"ضد أي نادٍ سجل دانييل ستوريدج آخر هدف له في دوري أبطال أوروبا؟",a:["باريس سان جيرمان","psg","باريس"],hint:"نادٍ فرنسي"},
  {q:"من كان مدرب أستون فيلا قبل أوناي إيمري؟",a:["ستيفن جيرارد","gerrard","steven gerrard"],hint:"أسطورة ليفربول"},
  {q:"ما هو النادي الذي واجه ديبورتيفو لاكورونيا في نصف نهائي دوري أبطال أوروبا؟",a:["بورتو","porto"],hint:"برتغالي"},
  {q:"أكثر منتخب حقق المركز الثالث في تاريخ كأس العالم؟",a:["ألمانيا","germany","المانيا"],hint:"الماكينات"},
  {q:"ليونيل ميسي آخر لاعب يحقق جائزة ذا بيست مرتين على التوالي، من حققها قبله مرتين على التوالي؟",a:["ليفاندوفسكي","lewandowski","روبرت ليفاندوفسكي"],hint:"بولندي"},
  {q:"ما جنسية حارس روما سفيلار؟",a:["صربية","صربي","serbian"],hint:"دولة البلقان"},
  {q:"في أي ملعب أُقيم نهائي السوبر الفرنسي الأخير؟",a:["استاد جابر","جابر","jaber"],hint:"قطر"},
  {q:"من هو آخر مهاجم إيطالي لعب في نادي أتلتيكو مدريد؟",a:["راسبادوري","raspadori","جياكومو راسبادوري"],hint:"لاعب نابولي"},
  {q:"وصيف الدوري الألماني موسم 23/24؟",a:["شتوتغارت","stuttgart"],hint:"نادٍ ألماني"},
  {q:"لاعبان هولنديان خط وسط لعبوا في ميلان ومانشستر سيتي: تيجاني ريندرز ومن؟",a:["نايجل دي يونغ","nigel de jong","دي يونغ"],hint:"هولندي"},
];

const IMPOSSIBLE_QS = [
  {q:"الدون قبل إنتقاله إلى مان يونايتد (الفترة الثانية) لعب مباراة واحدة مع اليوفي ضد من",a:["اودينيزي","udinese"],hint:"نادي إيطالي"},
  {q:"من هو أكبر لاعب سجل هدف في نهائي كأس العالم",a:["نيلس ليدهولم","lidholm"],hint:"سويدي 1958"},
  {q:"في دوري أبطال أوروبا عام 2000 مجموعة بورتو ضمت سبراتا براغ وهيرتا برلين ومن أيضا",a:["برشلونة","barcelona"],hint:"نادي إسباني كبير"},
  {q:"من هو اللاعب الإنجليزي الوحيد الذي حصل على البالون دور مرتين",a:["كيفن كيغان","keegan"],hint:"1978 و 1979"},
  {q:"من هو اللاعب الذي حقق جائزة أفضل لاعب في كأس العالم عام 1978",a:["ماريو كيمبس","kempes"],hint:"أرجنتيني"},
  {q:"من هو آخر لاعب ألماني لعب في نادي أتليتكو مدريد",a:["شوستر","schuster"],hint:"برند شوستر"},
  {q:"مع أي نادي حقق هداف الدوري الإيطالي اللاعب مارسيلو أموروزو",a:["اودينيزي","udinese"],hint:"موسم 1999"},
  {q:"ما هو آخر نادي لعب له قبل الاعتزال اللاعب جون أوبي ميكيل",a:["الكويت","kuwait"],hint:"نادي خليجي"},
  {q:"ملعب لويس كازانوفا هو الاسم السابق لأي ملعب حالياً",a:["الماستايا","mestalla"],hint:"نادي فالنسيا"},
  {q:"من هو أول نادي إنجليزي لعب له اللاعب فيكتور جيوكيرس",a:["برايتون","brighton"],hint:"نجم لشبونة حالياً"},
  {q:"عندما شارك ميسي في أول مباراة له في كأس العالم 2006 دخل كبديل مكان من",a:["ماكسي رودريغيز","maxi rodriguez"],hint:"لاعب أرجنتيني"},
  {q:"من هو أكثر لاعب إسباني لعب تحت قيادة زين الدين زيدان",a:["فاسكيز","vazquez"],hint:"لوكاس"},
  {q:"على أي نادي سجل دي ماريا الهدف الوحيد من ركلة حرة في دوري الأبطال",a:["برشلونة","barcelona"],hint:"نادي إسباني"},
  {q:"من هو اللاعب الذي كان يلعب في إنتر ميلان وحقق اليورو مع اليونان 2004",a:["كاراغونيس","karagounis"],hint:"يوناني"},
  {q:"من هو أول مدرب يفوز بكأس العالم واليورو معاً",a:["هيلموت شون","helmut schon"],hint:"ألماني"},
  {q:"من هو آخر نادي واجهه ستيفن جيرارد قبل الاعتزال في دوري أبطال أوروبا",a:["بازل","basel"],hint:"سويسري"},
  {q:"من هو النادي الإسباني الوحيد الذي حقق معه كأس الملك اللاعب نيغريدو",a:["إشبيلية","sevilla"],hint:"الأندلس"},
  {q:"من هو أول لاعب إنجليزي يلعب في نادي بايرن ميونخ",a:["هارغريفز","hargreaves"],hint:"أوين"},
  {q:"من هو أول نادي كان وصيف أول نسخة لكأس العالم للأندية",a:["فاسكو دي جاما","vasco da gama"],hint:"برازيلي"},
  {q:"آخر نادي هزم ليفركوزن قبل بداية سلسلة اللاهزيمة موسم 2023/2024",a:["بوخوم","bochum"],hint:"ألماني"},
  {q:"من هو آخر مدرب يخسر نهائي دوري أبطال أوروبا مع نادي ريال مدريد",a:["بوشكوف","boskov"],hint:"1981"},
  {q:"من هو المنتخب الوحيد الذي لم يسجل أي هدف في كأس العالم 2006",a:["ترينيداد وتوباغو","trinidad and tobago"],hint:"من الكاريبي"},
  {q:"من هو اللاعب الوحيد الذي سجل هاتريك في كأس العالم 1998",a:["باتيستوتا","batistuta"],hint:"باتي غول"},
  {q:"الدوري الإسباني موسم 12/13 من هو أكثر مهاجم (إسباني) تسجيلاً للأهداف",a:["نيغريدو","negredo"],hint:"إشبيلية"},
  {q:"مهاجم أرجنتيني لعب بجانب باتيستوتا في روما 2001",a:["بارتيلت","bartelt"],hint:"أرجنتيني"},
  {q:"من سجل آخر هدف في تاريخ مواجهات البرازيل والأرجنتين في كأس العالم",a:["كلاوديو كانينجا","caniggia"],hint:"1990"},
  {q:"من هو المدرب الذي فاز بكأس الاتحاد الإنجليزي عام 2008",a:["هاري ريدناب","redknapp"],hint:"مع بورتسموث"},
  {q:"اذكر نادٍ هبط مع اليوفي عام 2005/2006",a:["ليتشي","ترافيزو","lecce","treviso"],hint:"بسبب الكالتشيو بولي"},
  {q:"في الدوري الأوروبي 2020 من أقصى سيلتيك من البطولة",a:["كوبنهاغن","copenhagen"],hint:"دنماركي"},
  {q:"من هو أول لاعب تشيكي فاز بالكرة الذهبية",a:["جوزيف ماسوبوست","masopust"],hint:"1962"},
  {q:"في نهائي كأس إنجلترا عام 1984 إيفرتون قابل من في النهائي",a:["واتفورد","watford"],hint:"نادي إنجليزي"},
  {q:"في الدوري الإيطالي عام 2002 من الفريق الذي احتل آخر الترتيب",a:["فينسيا","venezia"],hint:"مدينة الماء"},
  {q:"من هو الحارس الثالث لمنتخب إسبانيا يورو 2008",a:["بالوب","palop"],hint:"أندريس"},
  {q:"أين يلعب حالياً أرتورو فيدال",a:["كولو كولو","colo-colo"],hint:"نادي تشيلي"},
  {q:"من هو النادي الذي أقصى يوفنتوس من الدوري الأوروبي عام 2010",a:["فولهام","fulham"],hint:"إنجليزي"},
  {q:"من هو أكثر لاعب حصل على البطاقات الصفراء في تاريخ كأس العالم",a:["ماسكيرانو","mascherano"],hint:"أرجنتيني"},
  {q:"بجانب بورتو وبنفيكا ما هو النادي البرتغالي الثالث الذي دربه مورينيو",a:["أونياو ليريا","uniao de leiria"],hint:"قبل بورتو"},
  {q:"أكثر لاعب أفريقي فاز بالدوري الألماني تاريخياً",a:["كوفور","kuffour"],hint:"صامويل"},
  {q:"أكثر لاعب إسباني تسجيلاً للأهداف في الأبطال مع أتلتيكو",a:["ساؤول","saul"],hint:"ساؤول نيغويز"},
  {q:"من هو القائد الحالي لنادي هوفنهايم",a:["باومان","baumann"],hint:"أوليفر"},
  {q:"ما هو المنتخب الذي سجل أكبر عدد أهداف في نسخة واحدة من كأس العالم",a:["المجر","hungary"],hint:"1954"},
  {q:"المدرب الذي فاز بكوبا أمريكا مع تشيلي عام 2016",a:["بيتزي","pizzi"],hint:"خوان أنطونيو"},
  {q:"على أي نادي سجل أوليفيه جيرو هدف العقرب الشهير",a:["كريستال بالاس","crystal palace"],hint:"بالدوري الإنجليزي"},
  {q:"لاعب حقق الثلاثية مع برشلونة 2009 ولم يعتزل (غير ميسي وبوسكيتس وبيدرو)",a:["كاسيريس","caceres"],hint:"مارتن"},
  {q:"من كان هداف المنتخب النيجيري في مونديال 2018",a:["أحمد موسى","ahmed musa"],hint:"سجل هدفين"},
  {q:"من هو آخر مدرب إنجليزي فاز بدوري أبطال أوروبا",a:["جو فاغان","fagan"],hint:"ليفربول 1984"},
  {q:"من هو آخر نادي فاز بنهائي الدوري الأوروبي بنظام الذهاب والإياب",a:["شالكه","schalke"],hint:"1997"},
  {q:"من هو اللاعب الذي افتتح التسجيل في يورو 2012؟",a:["ليفاندوفسكي","lewandowski","روبرت ليفاندوفسكي"],hint:"بولندي"},
  {q:"أين يلعب حالياً ساؤول نيغويز؟",a:["فلامنغو","flamengo","فلامينغو"],hint:"نادٍ برازيلي"},
  {q:"من كان وصيف اليورباليغ 2006 عندما حققها إشبيلية أول مرة؟",a:["ميدلزبرو","middlesbrough"],hint:"نادٍ إنجليزي"},
  {q:"من كان مدرب ريال مدريد عندما خرجوا من دوري أبطال أوروبا 2006 أمام أرسنال؟",a:["خوان رامون لوبيز كارو","juan ramon lopez caro","لوبيز كارو"],hint:"إسباني"},
  {q:"من هو آخر لاعب يسجل في الكلاسيكو في وجود ليونيل ميسي؟",a:["أوسكار مينغيزا","oscar mingueza","مينغيزا"],hint:"مدافع برشلوني"},
  {q:"من كان قائد المنتخب البرتغالي في يورو 2008؟",a:["نونو جوميز","nuno gomes"],hint:"مهاجم برتغالي"},
  {q:"لاعبان أرجنتينيان لعبوا في تاريخ أرسنال: إيميليانو مارتينيز ومن؟",a:["نيلسون فيباس","nelson vivas","فيباس"],hint:"لاعب دفاعي"},
  {q:"من هو أكثر مدرب حقق الليغا الإسبانية؟",a:["ميغيل مونوز","miguel munoz","مونوز"],hint:"مدرب ريال مدريد الأسطوري"},
  {q:"ما هو آخر نادٍ له داني ألفيس؟",a:["بوماس","pumas","بوماس يونام"],hint:"مكسيكي"},
  {q:"ضد أي منتخب سجل مارادونا أول أهدافه في كأس العالم؟",a:["المجر","hungary"],hint:"مونديال 1982"},
  {q:"أمام أي منتخب سجل بيليه أول هدف له في كأس العالم؟",a:["ويلز","wales"],hint:"مونديال 1958"},
  {q:"من هو أول لاعب يحقق الحذاء الذهبي وهو يلعب في الدوري الإنجليزي؟",a:["إيان راش","ian rush","راش"],hint:"نجم ليفربول الويلزي"},
  {q:"من هو اللاعب من نادي أتلتيكو مدريد الذي تسبب في ركنية هدف العاشرة لريال مدريد في نهائي 2014؟",a:["دافيد فيا","david villa","فيا"],hint:"مهاجم إسباني"},
  {q:"ضد أي منتخب أصبح ميسي الهداف التاريخي للأرجنتين؟",a:["أمريكا","usa","الولايات المتحدة"],hint:"مباراة ودية"},
  {q:"روي هودجسون درب ناديين في إيطاليا: إنتر ميلان ومن؟",a:["أودينيزي","udinese"],hint:"نادٍ إيطالي"},
];

const SPD = {
  p1:'',p2:'',scores:[0,0],qIdx:0,TOTAL:40,done:false,
  shuffledQ:null,currentQ:null
};

function buildAndStartSpeed(n1,n2, count){
  currentMode='speed';
  SPD.p1=n1;SPD.p2=n2;SPD.scores=[0,0];SPD.qIdx=0;SPD.done=false;
  SPD.TOTAL = count || SPEED_QUESTIONS.length;
  SPD.shuffledQ=shuffle([...Array(SPEED_QUESTIONS.length).keys()]).slice(0, SPD.TOTAL);
  let screen=document.getElementById('s-speedgame');
  if(!screen){screen=document.createElement('div');screen.className='screen';screen.id='s-speedgame';document.querySelector('.wrap').appendChild(screen);}
  screen.innerHTML=`
  <div style="display:flex;gap:8px;margin-bottom:0.6rem;">
    <button class="btn-back" style="margin-bottom:0;" onclick="confirmEndGame('speedgame')">🏠</button>
    <div style="flex:1;text-align:center;align-self:center;font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:3px;" id="spd-q-lbl">سؤال 1 من ${SPD.TOTAL}</div>
    <button class="btn-back" style="margin-bottom:0;border-color:rgba(255,45,85,0.3);color:rgba(255,100,100,0.6);" onclick="confirmEndGame('speedgame')">✕</button>
  </div>
  <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:0.75rem 1rem;margin-bottom:0.75rem;">
    <div style="text-align:center;"><div style="font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:2px;margin-bottom:3px;">${n1}</div><div style="font-family:'Exo 2',sans-serif;font-size:32px;font-weight:900;color:var(--green);" id="spd-v1">0</div></div>
    <div style="font-size:11px;color:rgba(255,255,255,0.1);">VS</div>
    <div style="text-align:center;"><div style="font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:2px;margin-bottom:3px;">${n2}</div><div style="font-family:'Exo 2',sans-serif;font-size:32px;font-weight:900;color:var(--red);" id="spd-v2">0</div></div>
  </div>
  <div class="q-card" style="text-align:center;">
    <div style="font-size:9px;color:var(--cyan);font-weight:700;letter-spacing:3px;margin-bottom:10px;" id="spd-status">أسرع واحد يجاوب يكسب!</div>
    <div style="font-size:15px;font-weight:900;color:#fff;line-height:1.6;min-height:48px;" id="spd-question">⚡</div>
    <button class="hint-btn" id="spd-reveal-btn" onclick="spdRevealAnswer()" style="display:none;margin:10px auto 0;width:auto;padding:6px 16px;">👁️ كشف الإجابة</button>
  </div>
  
  <!-- Simultaneous Inputs -->
  <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:1rem;">
    <!-- Player 1 Zone -->
    <div style="background:rgba(0,255,136,0.05);border:1px solid rgba(0,255,136,0.15);border-radius:14px;padding:10px;">
      <div style="font-size:10px;color:var(--green);font-weight:900;margin-bottom:6px;">${n1}</div>
      <div style="display:flex;gap:8px;">
        <input class="ans-input" id="spd-ans-0" type="text" placeholder="إجابتك..." style="flex:1;height:42px;" autocomplete="off" />
        <button class="btn-check" onclick="spdCheck(0)" style="width:50px;height:42px;border-radius:10px;">✓</button>
      </div>
    </div>
    <!-- Player 2 Zone -->
    <div style="background:rgba(255,45,85,0.05);border:1px solid rgba(255,45,85,0.15);border-radius:14px;padding:10px;">
      <div style="font-size:10px;color:var(--red);font-weight:900;margin-bottom:6px;">${n2}</div>
      <div style="display:flex;gap:8px;">
        <input class="ans-input" id="spd-ans-1" type="text" placeholder="إجابتك..." style="flex:1;height:42px;" autocomplete="off" />
        <button class="btn-check" onclick="spdCheck(1)" style="width:50px;height:42px;border-radius:10px;background:var(--red);">✓</button>
      </div>
    </div>
  </div>

  <button class="btn-start" id="spd-start-btn" onclick="spdStart()" style="margin-top:0px;">ابدأ السؤال ▶</button>
  <div class="feedback-line" id="spd-feedback" style="margin-bottom:10px;"></div>

  <div class="result-summary" id="spd-result-summary">
    <div class="rs-title" id="spd-rs-title">نتيجة</div>
    <div class="rs-scores">
      <div class="rs-box p1"><div class="rsn">${n1}</div><div class="rsv" id="spd-rs-v1">0</div></div>
      <div class="rs-box p2"><div class="rsn">${n2}</div><div class="rsv" id="spd-rs-v2">0</div></div>
    </div>
  </div>
  <button class="btn-next" id="spd-btn-next" onclick="spdNext()" style="display:none;margin-top:8px;">التالي ←</button>`;
  go('speedgame');spdLoadQ();
}

function spdGetQ(){return SPEED_QUESTIONS[SPD.shuffledQ[SPD.qIdx%SPEED_QUESTIONS.length]];}
function spdLoadQ(){
  SPD.done=false;
  const q=spdGetQ();SPD.currentQ=q;
  document.getElementById('spd-q-lbl').textContent='سؤال '+(SPD.qIdx+1)+' من '+SPD.TOTAL;
  document.getElementById('spd-question').textContent=q.q;
  document.getElementById('spd-reveal-btn').style.display='none';
  document.getElementById('spd-status').textContent='أسرع واحد يكتب يكسب!';
  document.getElementById('spd-start-btn').style.display='block';
  document.getElementById('spd-result-summary').classList.remove('show');
  document.getElementById('spd-btn-next').style.display='none';
  document.getElementById('spd-feedback').textContent='';
  document.getElementById('spd-ans-0').value='';
  document.getElementById('spd-ans-1').value='';
  document.getElementById('spd-ans-0').disabled=true;
  document.getElementById('spd-ans-1').disabled=true;
}

function spdStart(){
  document.getElementById('spd-start-btn').style.display='none';
  document.getElementById('spd-ans-0').disabled=false;
  document.getElementById('spd-ans-1').disabled=false;
  document.getElementById('spd-reveal-btn').style.display='block';
}
function spdRevealAnswer(){
  if(SPD.done)return;
  SPD.done=true;
  document.getElementById('spd-feedback').className='feedback-line fb-timeout';
  document.getElementById('spd-feedback').textContent='👁️ الإجابة هي: '+SPD.currentQ.a[0];
  spdShowResult();
}

function spdCheck(player){
  if(SPD.done)return;
  const inp=document.getElementById('spd-ans-'+player).value.trim();
  if(!inp)return;
  const q=SPD.currentQ;
  const ok=q.a.some(a=>fuzzy(inp,[a])||norm(inp)===norm(a));
  if(ok){
    SPD.done=true;
    SPD.scores[player]++;
    document.getElementById('spd-v1').textContent=SPD.scores[0];
    document.getElementById('spd-v2').textContent=SPD.scores[1];
    document.getElementById('spd-feedback').className='feedback-line fb-correct';
    document.getElementById('spd-feedback').textContent='✅ '+ (player===0?SPD.p1:SPD.p2) +' جاوب صح! الإجابة: '+q.a[0];
    playSound?.('goal');correctFlash?.();spdShowResult();
  } else {
    document.getElementById('spd-ans-'+player).style.border='1px solid var(--red)';
    setTimeout(()=>document.getElementById('spd-ans-'+player).style.border='',800);
    haptic?.('heavy');
  }
}


function spdShowResult(){
  document.getElementById('spd-ans-0').disabled=true;
  document.getElementById('spd-ans-1').disabled=true;
  document.getElementById('spd-reveal-btn').style.display='none';
  document.getElementById('spd-rs-v1').textContent=SPD.scores[0];
  document.getElementById('spd-rs-v2').textContent=SPD.scores[1];
  document.getElementById('spd-result-summary').classList.add('show');
  const nb=document.getElementById('spd-btn-next');
  nb.style.display='block';
  nb.textContent=SPD.qIdx+1<SPD.TOTAL?'السؤال التالي ←':'النتيجة النهائية 🏆';
}
function spdNext(){
  SPD.qIdx++;
  if(SPD.qIdx>=SPD.TOTAL){
    go('result');
    const s1=SPD.scores[0],s2=SPD.scores[1];
    document.getElementById('r-trophy').textContent='⚡';
    document.getElementById('r-winner').textContent=s1>s2?SPD.p1+' أسرع!':s2>s1?SPD.p2+' أسرع!':'تعادل!';
    document.getElementById('r-sub').textContent=SPD.p1+': '+s1+' — '+SPD.p2+': '+s2;
    document.getElementById('r-n1').textContent=SPD.p1;document.getElementById('r-v1').textContent=s1;
    document.getElementById('r-n2').textContent=SPD.p2;document.getElementById('r-v2').textContent=s2;
    document.getElementById('r-stats-grid').style.display='none';
    document.getElementById('r-share-btn').style.display='flex';
    addToLB('speedgame',SPD.p1+' vs '+SPD.p2,Math.max(s1,s2),s1+'-'+s2);
  }else{spdLoadQ();}
}

// ── Impossible Game ──────────────────────────────────────────────
const IMP = {p1:'',p2:'',scores:[0,0],qIdx:0,TOTAL:30,done:false,shuffledQ:null,hintUsed:false};
function buildAndStartImpossible(n1,n2, count){
  currentMode='impossible';
  IMP.p1=n1;IMP.p2=n2;IMP.scores=[0,0];IMP.qIdx=0;IMP.done=false;
  IMP.TOTAL = count || IMPOSSIBLE_QS.length;
  IMP.shuffledQ=shuffle([...Array(IMPOSSIBLE_QS.length).keys()]).slice(0, IMP.TOTAL);
  let screen=document.getElementById('s-impossible');
  if(!screen){screen=document.createElement('div');screen.className='screen';screen.id='s-impossible';document.querySelector('.wrap').appendChild(screen);}
  screen.innerHTML=`
  <div style="display:flex;gap:8px;margin-bottom:0.6rem;">
    <button class="btn-back" style="margin-bottom:0;" onclick="confirmEndGame('impossible')">🏠</button>
    <div style="flex:1;text-align:center;align-self:center;font-size:9px;color:var(--red);letter-spacing:3px;font-weight:700;" id="imp-q-lbl">سؤال 1 من ${IMP.TOTAL}</div>
    <button class="btn-back" style="margin-bottom:0;border-color:rgba(255,45,85,0.3);color:rgba(255,100,100,0.6);" onclick="confirmEndGame('impossible')">✕</button>
  </div>
  <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:18px;padding:0.75rem 1rem;margin-bottom:0.75rem;">
    <div style="text-align:center;">
      <div style="font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:2px;margin-bottom:3px;">${n1}</div>
      <div style="font-family:'Exo 2',sans-serif;font-size:32px;font-weight:900;color:var(--green);" id="imp-v1">0</div>
    </div>
    <div style="font-size:11px;color:rgba(255,255,255,0.1);">VS</div>
    <div style="text-align:center;">
      <div style="font-size:9px;color:rgba(255,255,255,0.3);letter-spacing:2px;margin-bottom:3px;">${n2}</div>
      <div style="font-family:'Exo 2',sans-serif;font-size:32px;font-weight:900;color:var(--red);" id="imp-v2">0</div>
    </div>
  </div>
  <div class="q-card">
    <div style="font-size:9px;color:var(--red);font-weight:700;letter-spacing:3px;margin-bottom:8px;">سؤال مستحيل (الأسرع يكسب)</div>
    <div style="font-size:14px;font-weight:900;color:#fff;line-height:1.7;" id="imp-question"></div>
    <div style="font-size:11px;color:rgba(255,255,255,0);margin-top:8px;font-style:italic;transition:color 0.4s;" id="imp-hint"></div>
  </div>
  
  <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:1rem;">
    <!-- Player 1 Zone -->
    <div style="background:rgba(0,255,136,0.05);border:1px solid rgba(0,255,136,0.15);border-radius:14px;padding:10px;">
      <div style="font-size:10px;color:var(--green);font-weight:900;margin-bottom:6px;">${n1}</div>
      <div style="display:flex;gap:8px;">
        <input class="ans-input" id="imp-ans-0" type="text" placeholder="إجابتك..." style="flex:1;height:42px;" autocomplete="off" />
        <button class="btn-check" onclick="impCheck(0)" style="width:50px;height:42px;border-radius:10px;">✓</button>
      </div>
    </div>
    <!-- Player 2 Zone -->
    <div style="background:rgba(255,45,85,0.05);border:1px solid rgba(255,45,85,0.15);border-radius:14px;padding:10px;">
      <div style="font-size:10px;color:var(--red);font-weight:900;margin-bottom:6px;">${n2}</div>
      <div style="display:flex;gap:8px;">
        <input class="ans-input" id="imp-ans-1" type="text" placeholder="إجابتك..." style="flex:1;height:42px;" autocomplete="off" />
        <button class="btn-check" onclick="impCheck(1)" style="width:50px;height:42px;border-radius:10px;background:var(--red);">✓</button>
      </div>
    </div>
  </div>

  <div style="display:flex;gap:8px;margin-top:8px;">
    <button class="hint-btn" id="imp-hint-btn" onclick="impShowHint()">💡 تلميح (-1 نقطة)</button>
    <button class="skip-btn" style="flex:1;border-color:rgba(255,214,10,0.3);color:var(--gold);" onclick="impSkip()">تخطي ⏭</button>
  </div>
  <div class="feedback-line" id="imp-feedback"></div>
  <div class="result-summary" id="imp-result-summary">
    <div class="rs-title" id="imp-rs-title">كانت الإجابة</div>
    <div class="rs-scores">
      <div class="rs-box p1"><div class="rsn">${n1}</div><div class="rsv" id="imp-rs-v1">0</div></div>
      <div class="rs-box p2"><div class="rsn">${n2}</div><div class="rsv" id="imp-rs-v2">0</div></div>
    </div>
  </div>
  <button class="btn-next" id="imp-btn-next" onclick="impNext()" style="display:none;margin-top:8px;">التالي ←</button>`;
  go('impossible');impLoadQ();
}
function impGetQ(){return IMPOSSIBLE_QS[IMP.shuffledQ[IMP.qIdx%IMPOSSIBLE_QS.length]];}
function impLoadQ(){
  IMP.done=false;IMP.hintUsed=false;
  const q=impGetQ();
  document.getElementById('imp-q-lbl').textContent='سؤال '+(IMP.qIdx+1)+' من '+IMP.TOTAL;
  document.getElementById('imp-question').textContent=q.q;
  document.getElementById('imp-hint').textContent=q.hint;
  document.getElementById('imp-hint').style.color='rgba(255,255,255,0)';
  document.getElementById('imp-hint-btn').disabled=false;
  document.getElementById('imp-hint-btn').textContent='💡 تلميح (-1 نقطة)';
  document.getElementById('imp-ans-0').value='';
  document.getElementById('imp-ans-1').value='';
  document.getElementById('imp-ans-0').disabled=false;
  document.getElementById('imp-ans-1').disabled=false;
  document.getElementById('imp-feedback').textContent='';
  document.getElementById('imp-result-summary').classList.remove('show');
  document.getElementById('imp-btn-next').style.display='none';
}

function impShowHint(){
  IMP.hintUsed=true;
  document.getElementById('imp-hint').style.color='var(--gold)';
  document.getElementById('imp-hint-btn').disabled=true;
  document.getElementById('imp-hint-btn').textContent='💡 ظهر التلميح';
}
function impCheck(player){
  if(IMP.done)return;
  const inp=document.getElementById('imp-ans-'+player).value.trim();
  if(!inp)return;
  const q=impGetQ();
  const ok=q.a.some(a=>fuzzy(inp,[a])||norm(inp)===norm(a));
  if(ok){
    IMP.done=true;const pts=IMP.hintUsed?1:2;
    IMP.scores[player]+=pts;
    document.getElementById('imp-v1').textContent=IMP.scores[0];
    document.getElementById('imp-v2').textContent=IMP.scores[1];
    document.getElementById('imp-feedback').className='feedback-line fb-correct';
    document.getElementById('imp-feedback').textContent='✅ ' + (player===0?IMP.p1:IMP.p2) + ' جاوب صح! الإجابة: '+q.a[0];
    playSound?.('goal');correctFlash?.();impShowResult();
  }else{
    document.getElementById('imp-ans-'+player).style.border='1px solid var(--red)';
    setTimeout(()=>document.getElementById('imp-ans-'+player).style.border='',800);
    haptic?.('heavy');
  }
}
function impSkip(){
  IMP.done=true;const q=impGetQ();
  document.getElementById('imp-feedback').textContent='الإجابة: '+q.a[0];
  document.getElementById('imp-hint').style.color='var(--gold)';
  impShowResult();
}
function impShowResult(){
  document.getElementById('imp-ans-0').disabled=true;
  document.getElementById('imp-ans-1').disabled=true;
  document.getElementById('imp-rs-title').textContent='الإجابة: '+impGetQ().a[0];
  document.getElementById('imp-rs-v1').textContent=IMP.scores[0];
  document.getElementById('imp-rs-v2').textContent=IMP.scores[1];
  document.getElementById('imp-result-summary').classList.add('show');
  const nb=document.getElementById('imp-btn-next');
  nb.style.display='block';
  nb.textContent=IMP.qIdx+1<IMP.TOTAL?'السؤال التالي ←':'النتيجة النهائية 🏆';
}
function impNext(){
  IMP.qIdx++;
  if(IMP.qIdx>=IMP.TOTAL){
    go('result');
    const s1=IMP.scores[0],s2=IMP.scores[1];
    document.getElementById('r-trophy').textContent='💀';
    document.getElementById('r-winner').textContent=s1>s2?IMP.p1+' يعرف المستحيل!':s2>s1?IMP.p2+' يعرف المستحيل!':'تعادل المستحيل!';
    document.getElementById('r-sub').textContent=IMP.p1+': '+s1+' — '+IMP.p2+': '+s2;
    document.getElementById('r-n1').textContent=IMP.p1;document.getElementById('r-v1').textContent=s1;
    document.getElementById('r-n2').textContent=IMP.p2;document.getElementById('r-v2').textContent=s2;
    document.getElementById('r-stats-grid').style.display='none';
    document.getElementById('r-share-btn').style.display='flex';
    addToLB('impossible',IMP.p1+' vs '+IMP.p2,Math.max(s1,s2),'مستحيل');
  }else{impLoadQ();}
}

