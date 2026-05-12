// FIFA Card Game Data & Logic
const CGC_PLAYERS=[
  {name:"كيليان مبابي",pos:"ST",nat:"🇫🇷",rating:91,club:"ريال مدريد",stats:{PAC:97,SHO:90,PAS:81,DRI:92,DEF:37,PHY:76},hint:"أسرع لاعب في العالم",color:"#ffd700"},
  {name:"عثمان ديمبيلي",pos:"ST",nat:"🇫🇷",rating:90,club:"باريس سان جيرمان",stats:{PAC:91,SHO:88,PAS:83,DRI:93,DEF:50,PHY:69},hint:"ديمبيلي الغزال",color:"#ffd700"},
  {name:"محمد صلاح",pos:"RM",nat:"🇪🇬",rating:91,club:"ليفربول",stats:{PAC:89,SHO:88,PAS:86,DRI:90,DEF:45,PHY:76},hint:"فخر العرب",color:"#ffd700"},
  {name:"فينيسيوس جونيور",pos:"LW",nat:"🇧🇷",rating:89,club:"ريال مدريد",stats:{PAC:95,SHO:84,PAS:81,DRI:91,DEF:29,PHY:69},hint:"نجم الميرينغي",color:"#ffd700"},
  {name:"أليسون بيكر",pos:"GK",nat:"🇧🇷",rating:89,club:"ليفربول",stats:{DIV:86,HAN:85,KIC:86,REF:89,SPD:56,POS:90},hint:"حائط برلين البرازيلي",color:"#ffd700"},
  {name:"جانلويجي دوناروما",pos:"GK",nat:"🇮🇹",rating:89,club:"باريس سان جيرمان",stats:{DIV:90,HAN:83,KIC:70,REF:90,SPD:52,POS:87},hint:"حارس بي اس جي",color:"#ffd700"},
  {name:"تيبو كورتوا",pos:"GK",nat:"🇧🇪",rating:89,club:"ريال مدريد",stats:{DIV:85,HAN:89,KIC:76,REF:90,SPD:46,POS:88},hint:"الأخطبوط البلجيكي",color:"#ffd700"},
  {name:"رافينيا",pos:"LM",nat:"🇧🇷",rating:89,club:"برشلونة",stats:{PAC:91,SHO:84,PAS:85,DRI:87,DEF:53,PHY:75},hint:"جناح البارسا",color:"#ffd700"},
  {name:"أشرف حكيمي",pos:"RB",nat:"🇲🇦",rating:89,club:"باريس سان جيرمان",stats:{PAC:92,SHO:79,PAS:82,DRI:83,DEF:82,PHY:79},hint:"الأسد المغربي",color:"#ffd700"},
  {name:"مانويل نوير",pos:"GK",nat:"🇩🇪",rating:84,club:"بايرن ميونخ",stats:{DIV:81,HAN:81,KIC:90,REF:81,SPD:31,POS:86},hint:"جدار ميونخ",color:"#ffd700"},
  {name:"يان أوبلاك",pos:"GK",nat:"🇸🇮",rating:88,club:"أتلتيكو مدريد",stats:{DIV:85,HAN:90,KIC:78,REF:87,SPD:46,POS:86},hint:"حارس الأتلتي",color:"#ffd700"},
  {name:"جريجور كوبيل",pos:"GK",nat:"🇨🇭",rating:86,club:"دورتموند",stats:{DIV:87,HAN:83,KIC:64,REF:87,SPD:44,POS:86},hint:"حارس دورتموند",color:"#ffd700"},
  {name:"خفيتشا كفاراتسخيليا",pos:"LW",nat:"🇬🇪",rating:87,club:"نابولي",stats:{PAC:86,SHO:80,PAS:83,DRI:88,DEF:58,PHY:78},hint:"كفارادونا",color:"#ffd700"},
  {name:"فيديريكو فالفيردي",pos:"CM",nat:"🇺🇾",rating:89,club:"ريال مدريد",stats:{PAC:88,SHO:84,PAS:84,DRI:84,DEF:83,PHY:85},hint:"المحرك الأوروغوياني",color:"#ffd700"},
  {name:"فيكتور جيوكيريس",pos:"ST",nat:"🇸🇪",rating:87,club:"سبورتينغ لشبونة",stats:{PAC:90,SHO:86,PAS:73,DRI:81,DEF:36,PHY:91},hint:"الهداف السويدي",color:"#ffd700"},
  {name:"نيكو ويليامز",pos:"LM",nat:"🇪🇸",rating:86,club:"أتلتيك بلباو",stats:{PAC:93,SHO:76,PAS:80,DRI:87,DEF:36,PHY:66},hint:"جوهرة بلباو",color:"#ffd700"},
  {name:"فيرجيل فان دايك",pos:"CB",nat:"🇳🇱",rating:90,club:"ليفربول",stats:{PAC:73,SHO:60,PAS:72,DRI:72,DEF:90,PHY:87},hint:"الصخرة الهولندية",color:"#ffd700"},
  {name:"لامين يامال",pos:"RM",nat:"🇪🇸",rating:89,club:"برشلونة",stats:{PAC:85,SHO:81,PAS:86,DRI:90,DEF:23,PHY:53},hint:"موهبة برشلونة",color:"#ffd700"},
  {name:"فلوريان فيرتز",pos:"CAM",nat:"🇩🇪",rating:89,club:"ليفركوزن",stats:{PAC:80,SHO:82,PAS:88,DRI:90,DEF:54,PHY:67},hint:"ساحر ليفركوزن",color:"#ffd700"},
  {name:"مايك ماينان",pos:"GK",nat:"🇫🇷",rating:87,club:"ميلان",stats:{DIV:84,HAN:83,KIC:85,REF:88,SPD:64,POS:84},hint:"حارس الروسونيري",color:"#ffd700"},
  {name:"رافاييل لياو",pos:"LW",nat:"🇵🇹",rating:84,club:"ميلان",stats:{PAC:93,SHO:78,PAS:80,DRI:86,DEF:28,PHY:75},hint:"توربيدو ميلان",color:"#ffd700"},
  {name:"ألكسندر إيساك",pos:"ST",nat:"🇸🇪",rating:88,club:"نيوكاسل",stats:{PAC:83,SHO:89,PAS:73,DRI:85,DEF:39,PHY:76},hint:"زالاتان الجديد",color:"#ffd700"},
  {name:"نيكولو باريلا",pos:"CM",nat:"🇮🇹",rating:87,club:"إنتر ميلان",stats:{PAC:80,SHO:78,PAS:84,DRI:86,DEF:81,PHY:76},hint:"محرك الإنتر",color:"#ffd700"},
  {name:"بيدري",pos:"CM",nat:"🇪🇸",rating:89,club:"برشلونة",stats:{PAC:77,SHO:73,PAS:85,DRI:91,DEF:78,PHY:77},hint:"عازف البارسا",color:"#ffd700"},
  {name:"نونو مينديز",pos:"LB",nat:"🇵🇹",rating:86,club:"باريس سان جيرمان",stats:{PAC:95,SHO:65,PAS:76,DRI:82,DEF:80,PHY:77},hint:"ظهير بي اس جي",color:"#ffd700"},
  {name:"جمال موسيالا",pos:"CAM",nat:"🇩🇪",rating:88,club:"بايرن ميونخ",stats:{PAC:80,SHO:82,PAS:80,DRI:90,DEF:66,PHY:65},hint:"موهبة البافاري",color:"#ffd700"},
  {name:"إيدرسون",pos:"GK",nat:"🇧🇷",rating:85,club:"مانشستر سيتي",stats:{DIV:83,HAN:82,KIC:91,REF:83,SPD:64,POS:83},hint:"حارس السيتي",color:"#ffd700"},
  {name:"ليونيل ميسي",pos:"RW",nat:"🇦🇷",rating:86,club:"إنتر ميامي",stats:{PAC:78,SHO:85,PAS:85,DRI:90,DEF:33,PHY:64},hint:"البرغوث الأرجنتيني",color:"#ffd700"},
  {name:"تيو هيرنانديز",pos:"LB",nat:"🇫🇷",rating:84,club:"ميلان",stats:{PAC:90,SHO:76,PAS:78,DRI:83,DEF:79,PHY:83},hint:"قطار ميلان السريع",color:"#ffd700"},
  {name:"إيرلينغ هالاند",pos:"ST",nat:"🇳🇴",rating:90,club:"مانشستر سيتي",stats:{PAC:86,SHO:91,PAS:70,DRI:80,DEF:45,PHY:88},hint:"المدمر النرويجي",color:"#ffd700"},
  {name:"جود بيلينغهام",pos:"CAM",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",rating:90,club:"ريال مدريد",stats:{PAC:80,SHO:86,PAS:83,DRI:90,DEF:78,PHY:85},hint:"نجم إنجلترا",color:"#ffd700"},
  {name:"لويس أوبيندا",pos:"ST",nat:"🇧🇪",rating:83,club:"لايبزيغ",stats:{PAC:95,SHO:81,PAS:69,DRI:81,DEF:31,PHY:80},hint:"صاروخ لايبزيغ",color:"#ffd700"},
  {name:"لويس دياز",pos:"LM",nat:"🇨🇴",rating:85,club:"ليفربول",stats:{PAC:88,SHO:81,PAS:76,DRI:87,DEF:45,PHY:75},hint:"جناح الريدز",color:"#ffd700"},
  {name:"باولو ديبالا",pos:"CAM",nat:"🇦🇷",rating:86,club:"روما",stats:{PAC:80,SHO:85,PAS:84,DRI:87,DEF:41,PHY:64},hint:"الجوهرة الأرجنتينية",color:"#ffd700"},
  {name:"أوناي سيمون",pos:"GK",nat:"🇪🇸",rating:85,club:"أتلتيك بلباو",stats:{DIV:84,HAN:80,KIC:76,REF:85,SPD:49,POS:84},hint:"حارس الماتادور",color:"#ffd700"},
  {name:"ديزيريه دووي",pos:"RW",nat:"🇫🇷",rating:85,club:"باريس سان جيرمان",stats:{PAC:83,SHO:80,PAS:77,DRI:90,DEF:55,PHY:74},hint:"موهبة فرنسية",color:"#ffd700"},
  {name:"دافيد دي خيا",pos:"GK",nat:"🇪🇸",rating:85,club:"فيورنتينا",stats:{DIV:85,HAN:78,KIC:71,REF:87,SPD:46,POS:84},hint:"حارس المانيو السابق",color:"#ffd700"},
  {name:"لاوتارو مارتينيز",pos:"ST",nat:"🇦🇷",rating:88,club:"إنتر ميلان",stats:{PAC:81,SHO:88,PAS:75,DRI:84,DEF:51,PHY:83},hint:"التورو الأرجنتيني",color:"#ffd700"},
  {name:"هيونغ مين سون",pos:"LW",nat:"🇰🇷",rating:85,club:"توتنهام",stats:{PAC:84,SHO:84,PAS:81,DRI:83,DEF:42,PHY:73},hint:"الشمشون الكوري",color:"#ffd700"},
  {name:"مارك أندريه تير شتيغن",pos:"GK",nat:"🇩🇪",rating:86,club:"برشلونة",stats:{DIV:84,HAN:84,KIC:89,REF:85,SPD:47,POS:84},hint:"حارس البلوغرانا",color:"#ffd700"},
  {name:"إيميليانو مارتينيز",pos:"GK",nat:"🇦🇷",rating:85,club:"أستون فيلا",stats:{DIV:83,HAN:82,KIC:85,REF:85,SPD:56,POS:85},hint:"ديبو مارتينيز",color:"#ffd700"},
  {name:"أنطوان غريزمان",pos:"ST",nat:"🇫🇷",rating:85,club:"أتلتيكو مدريد",stats:{PAC:77,SHO:86,PAS:85,DRI:88,DEF:59,PHY:73},hint:"رجل الأتلتي",color:"#ffd700"},
  {name:"رياض محرز",pos:"RM",nat:"🇩🇿",rating:84,club:"الأهلي السعودي",stats:{PAC:78,SHO:80,PAS:81,DRI:88,DEF:39,PHY:63},hint:"ساحر العرب",color:"#ffd700"},
  {name:"ويليان باتشو",pos:"CB",nat:"🇪🇨",rating:86,club:"باريس سان جيرمان",stats:{PAC:80,SHO:34,PAS:62,DRI:62,DEF:86,PHY:86},hint:"مدافع الإكوادور",color:"#ffd700"},
  {name:"موسى ديابي",pos:"RM",nat:"🇫🇷",rating:84,club:"الاتحاد السعودي",stats:{PAC:95,SHO:75,PAS:77,DRI:87,DEF:44,PHY:54},hint:"جناح الاتحاد السريع",color:"#ffd700"},
  {name:"إينياكي ويليامز",pos:"RM",nat:"🇬🇭",rating:83,club:"أتلتيك بلباو",stats:{PAC:94,SHO:81,PAS:74,DRI:80,DEF:45,PHY:84},hint:"نجم غانا وبلباو",color:"#ffd700"},
  {name:"جوليان ألفاريز",pos:"ST",nat:"🇦🇷",rating:87,club:"أتلتيكو مدريد",stats:{PAC:85,SHO:87,PAS:81,DRI:87,DEF:57,PHY:79},hint:"العنكبوت الأرجنتيني",color:"#ffd700"},
  {name:"فيتينيا",pos:"CM",nat:"🇵🇹",rating:89,club:"باريس سان جيرمان",stats:{PAC:72,SHO:80,PAS:86,DRI:90,DEF:75,PHY:70},hint:"مايسترو باريس",color:"#ffd700"},
  {name:"كريستيان بوليسيتش",pos:"RW",nat:"🇺🇸",rating:84,club:"ميلان",stats:{PAC:88,SHO:82,PAS:80,DRI:86,DEF:46,PHY:65},hint:"كابتن أمريكا",color:"#ffd700"},
  {name:"تيجاني رايندرز",pos:"CM",nat:"🇳🇱",rating:86,club:"ميلان",stats:{PAC:79,SHO:79,PAS:82,DRI:85,DEF:77,PHY:77},hint:"نجم وسط ميلان",color:"#ffd700"},
  {name:"روبرت ليفاندوفسكي",pos:"ST",nat:"🇵🇱",rating:88,club:"برشلونة",stats:{PAC:74,SHO:89,PAS:79,DRI:85,DEF:44,PHY:84},hint:"القناص البولندي",color:"#ffd700"},
  {name:"كول بالمر",pos:"CAM",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",rating:87,club:"تشيلسي",stats:{PAC:75,SHO:83,PAS:87,DRI:87,DEF:50,PHY:65},hint:"نجم البلوز",color:"#ffd700"},
  {name:"أرماند لوريينت",pos:"LW",nat:"🇫🇷",rating:80,club:"ساسولو",stats:{PAC:91,SHO:77,PAS:74,DRI:83,DEF:36,PHY:57},hint:"جناح ساسولو",color:"#ffd700"},
  {name:"سالم الدوسري",pos:"LM",nat:"🇸🇦",rating:82,club:"الهلال السعودي",stats:{PAC:87,SHO:75,PAS:75,DRI:84,DEF:57,PHY:81},hint:"التورنيدو الهلالي",color:"#ffd700"},
  {name:"مالكوم",pos:"CAM",nat:"🇧🇷",rating:82,club:"الهلال السعودي",stats:{PAC:89,SHO:78,PAS:79,DRI:84,DEF:43,PHY:73},hint:"نجم الهلال البرازيلي",color:"#ffd700"},
  {name:"كوين كاستيلس",pos:"GK",nat:"🇧🇪",rating:82,club:"القادسية السعودي",stats:{DIV:82,HAN:79,KIC:74,REF:85,SPD:45,POS:83},hint:"حارس بلجيكي",color:"#ffd700"},
  {name:"ديوغو كوستا",pos:"GK",nat:"🇵🇹",rating:84,club:"بورتو",stats:{DIV:83,HAN:78,KIC:82,REF:86,SPD:35,POS:83},hint:"حارس البرتغال",color:"#ffd700"},
  {name:"ماتيا زاكايني",pos:"LM",nat:"🇮🇹",rating:84,club:"لاتسيو",stats:{PAC:87,SHO:78,PAS:77,DRI:87,DEF:57,PHY:66},hint:"جناح لاتسيو",color:"#ffd700"},
  {name:"فيديريكو كييزا",pos:"RM",nat:"🇮🇹",rating:81,club:"ليفربول",stats:{PAC:87,SHO:80,PAS:75,DRI:83,DEF:44,PHY:68},hint:"الجناح الإيطالي",color:"#ffd700"},
  {name:"جان إفرار كواسي",pos:"LM",nat:"🇨🇮",rating:80,club:"زيجيانغ",stats:{PAC:94,SHO:79,PAS:71,DRI:80,DEF:37,PHY:75},hint:"سرعة إيفوارية",color:"#ffd700"},
  {name:"باريش ألبير يلماز",pos:"LM",nat:"🇹🇷",rating:80,club:"غلطة سراي",stats:{PAC:93,SHO:77,PAS:72,DRI:79,DEF:69,PHY:90},hint:"الصاروخ التركي",color:"#ffd700"},
  {name:"تاكيفوسا كوبو",pos:"RW",nat:"🇯🇵",rating:82,club:"ريال سوسيداد",stats:{PAC:86,SHO:77,PAS:78,DRI:85,DEF:40,PHY:64},hint:"موهبة اليابان",color:"#ffd700"},
  {name:"برادلي باركولا",pos:"RW",nat:"🇫🇷",rating:84,club:"باريس سان جيرمان",stats:{PAC:90,SHO:77,PAS:78,DRI:84,DEF:39,PHY:66},hint:"جناح باريس الشاب",color:"#ffd700"},
  {name:"ياسين بونو",pos:"GK",nat:"🇲🇦",rating:82,club:"الهلال السعودي",stats:{DIV:81,HAN:82,KIC:76,REF:85,SPD:38,POS:82},hint:"العملاق المغربي",color:"#ffd700"},
  {name:"ماركينيوس",pos:"CB",nat:"🇧🇷",rating:87,club:"باريس سان جيرمان",stats:{PAC:78,SHO:56,PAS:75,DRI:74,DEF:89,PHY:80},hint:"قائد باريس",color:"#ffd700"},
  {name:"أديمولا لوكمان",pos:"ST",nat:"🇳🇬",rating:84,club:"أتالانتا",stats:{PAC:86,SHO:84,PAS:73,DRI:88,DEF:32,PHY:67},hint:"نجم نيجيريا",color:"#ffd700"},
  {name:"ساديو ماني",pos:"LM",nat:"🇸🇳",rating:83,club:"النصر السعودي",stats:{PAC:82,SHO:81,PAS:78,DRI:85,DEF:44,PHY:75},hint:"أسد التيرانجا",color:"#ffd700"},
  {name:"مايسون غرينوود",pos:"CAM",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",rating:82,club:"مارسيليا",stats:{PAC:83,SHO:83,PAS:77,DRI:83,DEF:37,PHY:63},hint:"موهبة إنجليزية",color:"#ffd700"},
  {name:"كريم أديمي",pos:"RM",nat:"🇩🇪",rating:81,club:"دورتموند",stats:{PAC:96,SHO:76,PAS:72,DRI:82,DEF:36,PHY:69},hint:"صاروخ دورتموند",color:"#ffd700"},
  {name:"محمد أمين عمورة",pos:"ST",nat:"🇩🇿",rating:80,club:"فولفسبورغ",stats:{PAC:90,SHO:81,PAS:71,DRI:86,DEF:47,PHY:61},hint:"المحارب الجزائري",color:"#ffd700"},
  {name:"بيتر غولاتشي",pos:"GK",nat:"🇭🇺",rating:85,club:"لايبزيغ",stats:{DIV:83,HAN:83,KIC:74,REF:84,SPD:43,POS:87},hint:"حارس لايبزيغ",color:"#ffd700"},
  {name:"جيورجي مامارداشفيلي",pos:"GK",nat:"🇬🇪",rating:84,club:"فالنسيا",stats:{DIV:84,HAN:81,KIC:72,REF:84,SPD:48,POS:84},hint:"عملاق جورجيا",color:"#ffd700"},
  {name:"عمر مرموش",pos:"ST",nat:"🇪🇬",rating:84,club:"آينتراخت فرانكفورت",stats:{PAC:89,SHO:85,PAS:76,DRI:86,DEF:34,PHY:71},hint:"الفرعون المصري الجديد",color:"#ffd700"},
  {name:"بريان مبيومو",pos:"RW",nat:"🇨🇲",rating:85,club:"برينتفورد",stats:{PAC:88,SHO:84,PAS:79,DRI:84,DEF:49,PHY:76},hint:"نجم الكاميرون",color:"#ffd700"},
  {name:"كريم بنزيما",pos:"ST",nat:"🇫🇷",rating:85,club:"الاتحاد السعودي",stats:{PAC:75,SHO:84,PAS:81,DRI:83,DEF:38,PHY:77},hint:"الحكومة",color:"#ffd700"},
  {name:"بيدرو غونسالفيس",pos:"CAM",nat:"🇵🇹",rating:83,club:"سبورتينغ لشبونة",stats:{PAC:77,SHO:82,PAS:83,DRI:84,DEF:63,PHY:68},hint:"نجم البرتغال",color:"#ffd700"},
  {name:"فيكتور أوسيمين",pos:"ST",nat:"🇳🇬",rating:87,club:"غلطة سراي",stats:{PAC:92,SHO:84,PAS:65,DRI:81,DEF:42,PHY:84},hint:"المهاجم النيجيري",color:"#ffd700"},
  {name:"كينغسلي كومان",pos:"LM",nat:"🇫🇷",rating:83,club:"بايرن ميونخ",stats:{PAC:87,SHO:75,PAS:79,DRI:87,DEF:30,PHY:61},hint:"جناح البافاري",color:"#ffd700"},
  {name:"بوكايو ساكا",pos:"RM",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",rating:88,club:"أرسنال",stats:{PAC:84,SHO:82,PAS:85,DRI:88,DEF:60,PHY:73},hint:"نجم الجانرز",color:"#ffd700"},
  {name:"داني أولمو",pos:"CAM",nat:"🇪🇸",rating:85,club:"برشلونة",stats:{PAC:73,SHO:79,PAS:83,DRI:87,DEF:50,PHY:56},hint:"ساحر برشلونة",color:"#ffd700"},
  {name:"فيل فودين",pos:"RW",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",rating:85,club:"مانشستر سيتي",stats:{PAC:81,SHO:81,PAS:82,DRI:89,DEF:57,PHY:61},hint:"الفتى الذهبي للسيتي",color:"#ffd700"},
  {name:"رودريغو",pos:"RW",nat:"🇧🇷",rating:85,club:"ريال مدريد",stats:{PAC:88,SHO:80,PAS:79,DRI:87,DEF:31,PHY:64},hint:"نجم الميرينغي",color:"#ffd700"},
  {name:"ألفونسو ديفيز",pos:"LB",nat:"🇨🇦",rating:84,club:"بايرن ميونخ",stats:{PAC:94,SHO:66,PAS:78,DRI:84,DEF:74,PHY:76},hint:"العداء الكندي",color:"#ffd700"},
  {name:"جول كوندي",pos:"CB",nat:"🇫🇷",rating:87,club:"برشلونة",stats:{PAC:84,SHO:47,PAS:74,DRI:79,DEF:86,PHY:84},hint:"صخرة برشلونة",color:"#ffd700"},
  {name:"ألكسندر باه",pos:"RB",nat:"🇩🇰",rating:78,club:"بنفيكا",stats:{PAC:90,SHO:65,PAS:72,DRI:73,DEF:73,PHY:81},hint:"ظهير بنفيكا",color:"#ffd700"},
  {name:"فرينكي دي يونغ",pos:"CM",nat:"🇳🇱",rating:87,club:"برشلونة",stats:{PAC:82,SHO:71,PAS:87,DRI:87,DEF:78,PHY:77},hint:"عقل برشلونة",color:"#ffd700"},
  {name:"لوكاس شيفالييه",pos:"GK",nat:"🇫🇷",rating:83,club:"ليل",stats:{DIV:84,HAN:79,KIC:73,REF:84,SPD:50,POS:80},hint:"حارس ليل",color:"#ffd700"},
  {name:"برونو فيرنانديز",pos:"CAM",nat:"🇵🇹",rating:87,club:"مانشستر يونايتد",stats:{PAC:67,SHO:87,PAS:89,DRI:83,DEF:65,PHY:75},hint:"كابتن اليونايتد",color:"#ffd700"},
  {name:"ماركوس يورينتي",pos:"RB",nat:"🇪🇸",rating:84,club:"أتلتيكو مدريد",stats:{PAC:90,SHO:78,PAS:81,DRI:81,DEF:78,PHY:82},hint:"محرك الأتلتي",color:"#ffd700"},
  {name:"تشافي سيمونز",pos:"CAM",nat:"🇳🇱",rating:84,club:"لايبزيغ",stats:{PAC:77,SHO:77,PAS:80,DRI:87,DEF:61,PHY:70},hint:"موهبة هولندا",color:"#ffd700"},
  {name:"دايزن مايدا",pos:"LW",nat:"🇯🇵",rating:79,club:"سيلتيك",stats:{PAC:92,SHO:79,PAS:70,DRI:76,DEF:65,PHY:79},hint:"سرعة يابانية",color:"#ffd700"},
  {name:"ماركو كارنيسيكي",pos:"GK",nat:"🇮🇹",rating:84,club:"أتالانتا",stats:{DIV:86,HAN:83,KIC:71,REF:86,SPD:30,POS:85},hint:"حارس أتالانتا",color:"#ffd700"},
  {name:"أليكس ريميرو",pos:"GK",nat:"🇪🇸",rating:83,club:"ريال سوسيداد",stats:{DIV:83,HAN:78,KIC:80,REF:84,SPD:45,POS:84},hint:"حارس سوسيداد",color:"#ffd700"},
  {name:"كاورو ميتوما",pos:"LM",nat:"🇯🇵",rating:82,club:"برايتون",stats:{PAC:87,SHO:73,PAS:76,DRI:86,DEF:57,PHY:64},hint:"مراوغ برايتون",color:"#ffd700"},
  {name:"غالينو",pos:"LM",nat:"🇧🇷",rating:81,club:"بورتو",stats:{PAC:93,SHO:75,PAS:71,DRI:83,DEF:45,PHY:69},hint:"جناح بورتو",color:"#ffd700"},
  {name:"ألكسندر نوبل",pos:"GK",nat:"🇩🇪",rating:81,club:"شتوتغارت",stats:{DIV:81,HAN:76,KIC:84,REF:82,SPD:48,POS:78},hint:"حارس شتوتغارت",color:"#ffd700"},
];

const CGC={score:0,qIdx:0,TOTAL:96,done:false,totalAns:0,correctAns:0,shownStats:0,shuffledQ:null};

function goCardGame(){
  currentMode='cardgame';
  CGC.score=0; CGC.qIdx=0; CGC.done=false; CGC.totalAns=0; CGC.correctAns=0; CGC.shownStats=0;
  CGC.shuffledQ=shuffle([...Array(CGC_PLAYERS.length).keys()]);
  go('cardgame'); cgLoadQ();
}

function cgGetP(){ return CGC_PLAYERS[CGC.shuffledQ[CGC.qIdx%CGC_PLAYERS.length]]; }

function cgLoadQ(){
  CGC.done=false; CGC.shownStats=0;
  const p=cgGetP();
  document.getElementById('cg-q-lbl').textContent=`بطاقة ${CGC.qIdx+1} من ${CGC.TOTAL}`;
  document.getElementById('cg-ans').value='';
  document.getElementById('cg-feedback').textContent='';
  document.getElementById('cg-result-summary').classList.remove('show');
  document.getElementById('cg-btn-next').style.display='none';
  document.getElementById('cg-hint-btn').disabled=false;
  document.getElementById('cg-hint-btn').textContent='👁️ اكشف إحصائية';
  cgRenderCard(p, false);
  setTimeout(()=>document.getElementById('cg-ans').focus(),100);
}

function cgRenderCard(p, revealed){
  const h=nameHash(p.name);
  const uid=(h%89999)+10000;
  const statKeys=Object.keys(p.stats);
  const shownKeys=statKeys.slice(0,CGC.shownStats);
  const wrap=document.getElementById('cg-card-wrap');
  const hidden=!revealed&&CGC.shownStats<6;
  wrap.innerHTML=`<div class="fifa-showcase-card" style="background:linear-gradient(145deg,${p.color}22,${p.color}08,#0f172a);">
    <div class="fc-shine"></div>
    <div style="display:flex;align-items:flex-start;justify-content:space-between;">
      <div>
        <div style="font-family:'Exo 2',sans-serif;font-size:40px;font-weight:900;color:${p.color};line-height:1;">${revealed?p.rating:'??'}</div>
        <div style="font-size:13px;font-weight:900;color:rgba(255,255,255,0.7);letter-spacing:2px;">${p.pos}</div>
      </div>
      <div style="font-size:32px;">${p.nat}</div>
    </div>
    <div class="fc-show-name" style="color:${revealed?p.color:'rgba(255,255,255,0.2)'};">${revealed?p.name:'??? ???'}</div>
    <div style="height:1px;background:rgba(255,255,255,0.08);margin:8px 0;"></div>
    <div class="fc-show-stats">
      ${statKeys.map((k,i)=>{
        const show=shownKeys.includes(k)||revealed;
        const v=p.stats[k];
        const col=v>=90?'#00e676':v>=80?'#ffd600':v>=70?'#60a5fa':v>=50?'#fb923c':'#f87171';
        return `<div class="fc-show-stat">
          <div class="fc-show-stat-v" style="color:${show?col:'rgba(255,255,255,0.15)'};">${show?v:'??'}</div>
          <div class="fc-show-stat-l" style="color:${show?'rgba(255,255,255,0.5)':'rgba(255,255,255,0.15)'};">${k}</div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

function cgRevealStat(){
  if(CGC.shownStats>=6) return;
  CGC.shownStats++;
  cgRenderCard(cgGetP(), false);
  if(CGC.shownStats>=6){
    document.getElementById('cg-hint-btn').disabled=true;
    document.getElementById('cg-hint-btn').textContent='كل الإحصائيات ظهرت';
  }
}

function cgCheck(){
  if(CGC.done) return;
  const inp=document.getElementById('cg-ans').value.trim();
  if(!inp) return;
  const p=cgGetP();
  const isCorrect=fuzzy(inp,[p.name,...p.name.split(' ')]);
  CGC.totalAns++;
  if(isCorrect){
    CGC.done=true; CGC.correctAns++;
    const pts=Math.max(10-CGC.shownStats*2,2);
    CGC.score+=pts;
    document.getElementById('cg-feedback').className='feedback-line fb-correct';
    document.getElementById('cg-feedback').textContent=`✅ ${p.name}! +${pts} نقطة`;
    playSound('goal');
    cgRenderCard(p, true);
    cgShowResult(p.name);
  } else {
    document.getElementById('cg-feedback').className='feedback-line fb-wrong';
    document.getElementById('cg-feedback').textContent='✗ حاول تاني!';
    playSound('wrong');
    document.getElementById('cg-ans').value='';
  }
}

function cgSkip(){
  CGC.totalAns++;
  CGC.done=true;
  const p=cgGetP();
  document.getElementById('cg-feedback').className='feedback-line fb-wrong';
  document.getElementById('cg-feedback').textContent=`كان ${p.name}`;
  cgRenderCard(p, true);
  cgShowResult(p.name);
}

function cgShowResult(name){
  document.getElementById('cg-rs-title').textContent=`كان: ${name}`;
  document.getElementById('cg-rs-score').textContent=CGC.score;
  const acc=CGC.totalAns>0?Math.round(CGC.correctAns/CGC.totalAns*100):0;
  document.getElementById('cg-rs-acc').textContent=acc+'%';
  document.getElementById('cg-result-summary').classList.add('show');
  const nb=document.getElementById('cg-btn-next');
  nb.style.display='block';
  nb.textContent=CGC.qIdx+1<CGC.TOTAL?'التالي ←':'النتيجة النهائية 🏆';
}

function cgNext(){
  CGC.qIdx++;
  if(CGC.qIdx>=CGC.TOTAL){
    go('result');
    const acc=CGC.totalAns>0?Math.round(CGC.correctAns/CGC.totalAns*100):0;
    document.getElementById('r-trophy').textContent='🎴';
    document.getElementById('r-winner').textContent=`${CGC.score} نقطة!`;
    document.getElementById('r-sub').textContent=`عرفت ${CGC.correctAns} من ${CGC.TOTAL} بطاقة`;
    document.getElementById('r-n1').textContent='نقاطك';
    document.getElementById('r-v1').textContent=CGC.score;
    document.getElementById('r-n2').textContent='دقتك';
    document.getElementById('r-v2').textContent=acc+'%';
    document.getElementById('r-stats-grid').style.display='none';
    document.getElementById('r-share-btn').style.display='flex';
    addToLB('cardgame','بطاقات',CGC.score,`عرفت ${CGC.correctAns}/${CGC.TOTAL}`);
  } else { cgLoadQ(); }
}



