// Rubrique « Historique » : la fibre optique racontée simplement.
// Chaque jalon : [année, icône, titre, texte]. Même ordre dans les 3 langues.
const HISTOIRE = {
  fr: [
    ["1841-1842", "💧", "La lumière suit l'eau", "Le Suisse Daniel Colladon, puis le Français Jacques Babinet, montrent qu'un jet d'eau éclairé « guide » la lumière : elle suit la courbe du jet au lieu d'aller tout droit. C'est déjà l'idée de la fibre : garder la lumière prisonnière à l'intérieur."],
    ["1854", "🎩", "Tyndall refait l'expérience", "À Londres, John Tyndall refait la démonstration devant le public. Le tour de magie devient une idée scientifique connue."],
    ["1880", "📞", "Bell parle avec la lumière", "Alexander Graham Bell transmet la voix sur un rayon de lumière, sur plus de 200 mètres, sans aucun fil. Mais la pluie et le brouillard coupent tout : il faudrait un « tuyau » pour protéger la lumière."],
    ["1930", "🔬", "Des images dans le verre", "Des fils de verre servent à transporter des images (c'est le début des endoscopes). Mais les fibres sont nues : la lumière fuit de l'une à l'autre et l'image reste floue."],
    ["1953-1956", "🧪", "La gaine change tout", "Abraham van Heel aux Pays-Bas, puis Harold Hopkins et Narinder Kapany au Royaume-Uni, entourent le cœur de verre d'une gaine d'un verre un peu différent. La lumière reste enfermée dans le cœur. Kapany invente aussi le nom « fibre optique »."],
    ["1960", "🔴", "Le laser arrive", "Theodore Maiman fait fonctionner le premier laser. Enfin une lumière très pure et bien dirigée, capable de porter de l'information."],
    ["1966", "💡", "L'idée qui lance tout", "Charles Kao et George Hockham expliquent qu'avec un verre ultra-pur, la lumière peut parcourir des kilomètres. Leur objectif : passer sous 20 dB de perte par kilomètre. À l'époque, le verre normal en perdait environ 1 000. Kao recevra le prix Nobel en 2009."],
    ["1970", "🏭", "Premier défi gagné", "Chez Corning (États-Unis), trois chercheurs fabriquent une fibre à 17 dB/km : l'objectif de Kao est atteint. La même année, un laser à semi-conducteur fonctionne à température ambiante : petit, durable, parfait pour les télécoms."],
    ["1977", "☎️", "Les premiers appels réels", "Des opérateurs américains font passer de vraies communications téléphoniques sur fibre, notamment à Long Beach (Californie) et à Chicago. La fibre sort des laboratoires."],
    ["1979-1980", "📉", "Presque le minimum possible", "Au Japon, on atteint 0,2 dB/km à 1550 nm : pratiquement la limite physique du verre. La fibre monomode devient la référence pour les longues distances, et les opérateurs posent leurs premières grandes liaisons."],
    ["1988", "🌊", "Traversée de l'Atlantique", "TAT-8, premier câble sous-marin transatlantique en fibre optique, relie l'Amérique et l'Europe et transporte des dizaines de milliers de communications à la fois."],
    ["Années 1980-1990", "🌈", "Amplifier et multiplier", "L'amplificateur à fibre dopée à l'erbium redonne de la force à la lumière sans la convertir en électricité. Le multiplexage en longueur d'onde (WDM) envoie plusieurs « couleurs » dans la même fibre. La capacité explose, juste à temps pour l'essor d'Internet."],
    ["1995-2004", "🌳", "Une fibre pour plusieurs foyers", "Les opérateurs inventent le PON : une seule fibre est partagée par plusieurs abonnés grâce à des coupleurs passifs, sans électronique sur le terrain. Normes successives : BPON (1998), GPON (2003) et EPON (2004). C'est le FTTH tel que vous le connaissez."],
    ["Années 2000", "🏠", "La fibre arrive à la maison", "Le Japon et la Corée du Sud lancent les premiers grands déploiements jusqu'au logement. Vers 2006, les fibres insensibles aux courbures (G.657) permettent enfin de tirer la fibre dans les immeubles, autour des angles."],
    ["2010-2016", "🚀", "Le 10 gigabits pour tous", "XG-PON (2010), NG-PON2 (2015) puis XGS-PON (2016) portent le débit à 10 Gbit/s, avec le même réseau de fibres et de coupleurs que le GPON."],
    ["Aujourd'hui", "🌍", "Et demain ?", "Le 50G-PON est normalisé (2021) et la fibre arrive chez l'abonné dans de nombreux pays, dont l'Algérie. En laboratoire, les records approchent le pétabit par seconde sur un seul câble. Et la fibre d'aujourd'hui sera encore utilisable demain : seules les extrémités changent."]
  ],
  en: [
    ["1841-1842", "💧", "Light follows water", "The Swiss Daniel Colladon, then the Frenchman Jacques Babinet, show that a lit water jet “guides” light: it follows the curve of the jet instead of going straight. This is already the idea of fiber: keep the light trapped inside."],
    ["1854", "🎩", "Tyndall repeats the trick", "In London, John Tyndall repeats the demonstration in front of an audience. A magic trick becomes a well-known scientific idea."],
    ["1880", "📞", "Bell talks with light", "Alexander Graham Bell sends his voice on a beam of light over more than 200 meters, with no wire at all. But rain and fog block everything: light needs a “pipe” to protect it."],
    ["1930", "🔬", "Images in glass", "Glass threads are used to carry pictures (the start of endoscopes). But the fibers are bare: light leaks from one to the next and the picture stays blurry."],
    ["1953-1956", "🧪", "The cladding changes everything", "Abraham van Heel in the Netherlands, then Harold Hopkins and Narinder Kapany in the UK, wrap the glass core in a slightly different glass. Light stays locked in the core. Kapany also coins the name “fiber optics”."],
    ["1960", "🔴", "The laser arrives", "Theodore Maiman runs the first laser. At last: very pure, well-aimed light that can carry information."],
    ["1966", "💡", "The idea that starts it all", "Charles Kao and George Hockham explain that with ultra-pure glass, light can travel for kilometers. Their target: under 20 dB of loss per kilometer. At the time, normal glass lost about 1,000. Kao will receive the Nobel Prize in 2009."],
    ["1970", "🏭", "First challenge won", "At Corning (USA), three researchers make a fiber at 17 dB/km: Kao's target is reached. The same year, a semiconductor laser works at room temperature: small, long-lived, perfect for telecoms."],
    ["1977", "☎️", "The first real calls", "American operators carry real telephone calls over fiber, notably in Long Beach (California) and Chicago. Fiber leaves the laboratory."],
    ["1979-1980", "📉", "Almost the lowest possible", "In Japan, 0.2 dB/km is reached at 1550 nm: practically the physical limit of glass. Single-mode fiber becomes the reference for long distances, and operators lay their first big links."],
    ["1988", "🌊", "Across the Atlantic", "TAT-8, the first transatlantic submarine fiber cable, links America and Europe and carries tens of thousands of calls at once."],
    ["1980s-1990s", "🌈", "Amplify and multiply", "The erbium-doped fiber amplifier boosts light without turning it into electricity. Wavelength multiplexing (WDM) sends several “colors” down the same fiber. Capacity explodes, just in time for the rise of the Internet."],
    ["1995-2004", "🌳", "One fiber for many homes", "Operators invent the PON: a single fiber is shared by several subscribers through passive splitters, with no electronics in the field. Successive standards: BPON (1998), GPON (2003) and EPON (2004). This is FTTH as you know it."],
    ["2000s", "🏠", "Fiber comes home", "Japan and South Korea launch the first big deployments right to the home. Around 2006, bend-insensitive fibers (G.657) finally let installers pull fiber inside buildings and around corners."],
    ["2010-2016", "🚀", "10 gigabits for everyone", "XG-PON (2010), NG-PON2 (2015) then XGS-PON (2016) raise the speed to 10 Gbit/s, over the same network of fibers and splitters as GPON."],
    ["Today", "🌍", "And tomorrow?", "50G-PON was standardized (2021) and fiber reaches subscribers in many countries, Algeria included. In laboratories, records approach a petabit per second on one cable. And today's fiber will still work tomorrow: only the equipment at the ends changes."]
  ],
  ar: [
    ["1841-1842", "💧", "الضوء يتبع الماء", "أثبت السويسري دانييل كولادون ثم الفرنسي جاك بابيني أن نافورة ماء مضاءة «تقود» الضوء: فهو يتبع انحناء الماء بدل أن يمضي مستقيماً. هذه هي فكرة الليف الضوئي: إبقاء الضوء محبوساً في الداخل."],
    ["1854", "🎩", "تيندال يعيد التجربة", "في لندن أعاد جون تيندال العرض أمام الجمهور، فتحولت الخدعة إلى فكرة علمية معروفة."],
    ["1880", "📞", "بيل يتكلم بالضوء", "أرسل ألكسندر غراهام بيل صوته على شعاع ضوئي لأكثر من 200 متر دون أي سلك. لكن المطر والضباب يقطعان كل شيء: فالضوء يحتاج إلى «أنبوب» يحميه."],
    ["1930", "🔬", "صور داخل الزجاج", "استُعملت خيوط زجاجية لنقل الصور (بداية المناظير الطبية). لكن الألياف كانت عارية: يتسرب الضوء من ليف إلى آخر فتبقى الصورة ضبابية."],
    ["1953-1956", "🧪", "الغلاف يغيّر كل شيء", "لفّ أبراهام فان هيل في هولندا ثم هارولد هوبكنز وناريندر كاباني في بريطانيا قلب الزجاج بغلاف من زجاج مختلف قليلاً، فبقي الضوء محبوساً في القلب. وكاباني هو من ابتكر تسمية «الألياف الضوئية»."],
    ["1960", "🔴", "ظهور الليزر", "شغّل ثيودور مايمان أول ليزر. أخيراً ضوء نقي وموجّه جيداً قادر على حمل المعلومات."],
    ["1966", "💡", "الفكرة التي أطلقت كل شيء", "شرح تشارلز كاو وجورج هوكهام أن الزجاج فائق النقاء يسمح للضوء بقطع كيلومترات. هدفهما: أقل من 20 ديسيبل فقداً لكل كيلومتر، بينما كان الزجاج العادي يفقد نحو 1000. ونال كاو جائزة نوبل سنة 2009."],
    ["1970", "🏭", "أول تحدٍّ يُكسب", "في شركة كورنينغ (الولايات المتحدة) صنع ثلاثة باحثين ليفاً بفقد 17 ديسيبل/كم: تحقق هدف كاو. وفي السنة نفسها اشتغل ليزر شبه موصل في درجة حرارة الغرفة: صغير وعمره طويل ومثالي للاتصالات."],
    ["1977", "☎️", "أول مكالمات حقيقية", "مرّرت شركات أمريكية مكالمات هاتفية حقيقية عبر الألياف، خاصة في لونغ بيتش (كاليفورنيا) وشيكاغو. وهكذا خرجت الألياف من المخابر."],
    ["1979-1980", "📉", "قرب الحد الأدنى الممكن", "بلغ الفقد في اليابان 0.2 ديسيبل/كم عند 1550 نانومتر: وهو تقريباً الحد الفيزيائي للزجاج. وأصبح الليف أحادي النمط المرجع للمسافات الطويلة، وبدأت الشركات تمدّ أولى الوصلات الكبرى."],
    ["1988", "🌊", "عبور الأطلسي", "ربط TAT-8، أول كابل بحري عابر للأطلسي بالألياف الضوئية، أمريكا بأوروبا، ونقل عشرات الآلاف من المكالمات في آن واحد."],
    ["الثمانينيات والتسعينيات", "🌈", "التضخيم والتكثير", "يقوّي مضخّم الليف المطعّم بالإربيوم الضوء دون تحويله إلى كهرباء. ويرسل تعدد الأطوال الموجية (WDM) عدة «ألوان» في الليف نفسه. فانفجرت السعة في الوقت المناسب لصعود الإنترنت."],
    ["1995-2004", "🌳", "ليف واحد لعدة بيوت", "ابتكر المشغلون شبكة PON: ليف واحد يتقاسمه عدة مشتركين بفضل مقسّمات خاملة دون إلكترونيات في الميدان. معايير متتالية: BPON (1998) وGPON (2003) وEPON (2004). هذا هو FTTH كما تعرفه."],
    ["الألفينيات", "🏠", "الليف يصل إلى البيت", "أطلقت اليابان وكوريا الجنوبية أولى عمليات النشر الكبرى حتى المسكن. وحوالي 2006 سمحت الألياف غير الحساسة للانحناء (G.657) أخيراً بمدّ الليف داخل العمارات وحول الزوايا."],
    ["2010-2016", "🚀", "10 جيغابت للجميع", "رفعت XG-PON (2010) وNG-PON2 (2015) ثم XGS-PON (2016) السرعة إلى 10 جيغابت/ث على شبكة الألياف والمقسّمات نفسها كما في GPON."],
    ["اليوم", "🌍", "وغداً؟", "اعتُمد معيار 50G-PON (2021) ويصل الليف إلى المشتركين في بلدان كثيرة منها الجزائر. وفي المخابر تقترب الأرقام القياسية من بيتابت في الثانية على كابل واحد. وليف اليوم سيبقى صالحاً غداً: لا تتغير سوى التجهيزات عند الطرفين."]
  ]
};
