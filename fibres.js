// Rubrique « Fibres ». Chaque fiche : [nom, résumé, [détails...]]. Même ordre dans les 3 langues.
const FIBRES = {
  fr: [
    ["Monomode (utilisées en FTTH)", [
      ["G.652.D", "La fibre standard du réseau extérieur", ["Usage : transport et distribution (NRO → SRO → PBO)", "Cœur ≈ 9 µm / gaine 125 µm", "Rayon de courbure de référence : 30 mm", "Atténuation typique : 0,35 dB/km à 1310 nm, 0,2 dB/km à 1550 nm"]],
      ["G.657.A1", "Monomode peu sensible aux courbures", ["Usage : distribution et immeubles", "Rayon de courbure minimal : 10 mm", "Compatible avec la G.652.D"]],
      ["G.657.A2", "Très bonne tenue aux courbures", ["Usage : branchement et intérieur (PBO → PTO)", "Rayon de courbure minimal : 7,5 mm", "Compatible avec la G.652.D"]],
      ["G.657.B3", "Pour les passages très serrés", ["Usage : câblage intérieur difficile, jarretières", "Rayon de courbure minimal : 5 mm"]]
    ]],
    ["Multimode (réseaux locaux, pas pour la liaison FTTH)", [
      ["OM1 / OM2", "Anciennes fibres multimodes", ["Cœur : 62,5 µm (OM1) ou 50 µm (OM2)", "Gaine du câble généralement orange", "Courtes distances"]],
      ["OM3 / OM4", "Multimodes optimisées laser (850 nm)", ["Cœur 50 µm", "10 Gbit/s jusqu'à 300 m (OM3) ou 400 m (OM4)", "Gaine généralement turquoise (OM4 parfois violette)", "Usage : centres de données, bâtiments"]],
      ["OM5", "Multimode large bande", ["Cœur 50 µm", "Plusieurs longueurs d'onde entre 850 et 950 nm", "Gaine généralement vert citron"]]
    ]],
    ["Câbles selon la pose", [
      ["Souterrain", "En conduite ou en chambre", ["Résistant à l'humidité", "Protection anti-rongeurs selon le site"]],
      ["Aérien", "Sur poteaux", ["Types courants : ADSS (tout diélectrique) ou en « 8 » avec porteur", "Résistant aux UV, au vent et à la traction"]],
      ["Façade et intérieur", "Raccordement des immeubles et logements", ["Gaine LSZH à l'intérieur (peu de fumée, sans halogène)", "Fibre G.657 recommandée"]]
    ]],
    ["Connecteurs", [
      ["SC/APC", "Le plus courant chez l'abonné en FTTH", ["Couleur verte", "Férule 2,5 mm polie à 8°", "Très faible réflexion", "Ne jamais accoupler avec un UPC"]],
      ["SC/UPC", "Face polie droite", ["Couleur bleue", "Férule 2,5 mm", "Fréquent sur les équipements et les anciens réseaux"]],
      ["LC", "Petit format", ["Férule 1,25 mm", "Fréquent sur les modules SFP des équipements", "Souvent en duplex"]],
      ["FC", "Fixation à vis", ["Férule 2,5 mm", "Bonne tenue aux vibrations", "Fréquent sur les appareils de mesure"]],
      ["ST", "Fixation à baïonnette", ["Férule 2,5 mm", "Surtout sur d'anciens réseaux multimodes"]]
    ]]
  ],
  en: [
    ["Single-mode (used in FTTH)", [
      ["G.652.D", "The standard outside plant fiber", ["Use: feeder and distribution (central office → cabinet → terminal)", "Core ≈ 9 µm / cladding 125 µm", "Reference bend radius: 30 mm", "Typical attenuation: 0.35 dB/km at 1310 nm, 0.2 dB/km at 1550 nm"]],
      ["G.657.A1", "Bend-insensitive single-mode", ["Use: distribution and buildings", "Minimum bend radius: 10 mm", "Compatible with G.652.D"]],
      ["G.657.A2", "Very good bend tolerance", ["Use: drop and indoor (terminal → wall outlet)", "Minimum bend radius: 7.5 mm", "Compatible with G.652.D"]],
      ["G.657.B3", "For very tight routes", ["Use: difficult indoor cabling, patch cords", "Minimum bend radius: 5 mm"]]
    ]],
    ["Multimode (local networks, not for the FTTH link)", [
      ["OM1 / OM2", "Older multimode fibers", ["Core: 62.5 µm (OM1) or 50 µm (OM2)", "Cable jacket usually orange", "Short distances"]],
      ["OM3 / OM4", "Laser-optimized multimode (850 nm)", ["50 µm core", "10 Gbit/s up to 300 m (OM3) or 400 m (OM4)", "Jacket usually aqua (OM4 sometimes violet)", "Use: data centers, buildings"]],
      ["OM5", "Wideband multimode", ["50 µm core", "Several wavelengths between 850 and 950 nm", "Jacket usually lime green"]]
    ]],
    ["Cables by installation type", [
      ["Underground", "In ducts or manholes", ["Moisture resistant", "Rodent protection depending on the site"]],
      ["Aerial", "On poles", ["Common types: ADSS (all-dielectric) or figure-8 with messenger", "Resists UV, wind and tension"]],
      ["Facade and indoor", "Connecting buildings and homes", ["LSZH jacket indoors (low smoke, zero halogen)", "G.657 fiber recommended"]]
    ]],
    ["Connectors", [
      ["SC/APC", "The most common at FTTH subscribers", ["Green", "2.5 mm ferrule polished at 8°", "Very low reflection", "Never mate with a UPC"]],
      ["SC/UPC", "Flat polished face", ["Blue", "2.5 mm ferrule", "Common on equipment and older networks"]],
      ["LC", "Small form factor", ["1.25 mm ferrule", "Common on equipment SFP modules", "Often duplex"]],
      ["FC", "Screw fastening", ["2.5 mm ferrule", "Good vibration resistance", "Common on test instruments"]],
      ["ST", "Bayonet fastening", ["2.5 mm ferrule", "Mostly on older multimode networks"]]
    ]]
  ],
  ar: [
    ["أحادية النمط (المستعملة في FTTH)", [
      ["G.652.D", "الليفة القياسية للشبكة الخارجية", ["الاستعمال: النقل والتوزيع (\u2066NRO\u00a0→\u00a0SRO\u00a0→\u00a0PBO\u2069)", "القلب حوالي 9 µm والغلاف 125 µm", "نصف قطر الانحناء المرجعي: 30 مم", "التوهين المعتاد: 0.35 dB/km عند 1310 nm و 0.2 dB/km عند 1550 nm"]],
      ["G.657.A1", "ليفة قليلة التأثر بالانحناء", ["الاستعمال: التوزيع والعمارات", "أدنى نصف قطر انحناء: 10 مم", "متوافقة مع G.652.D"]],
      ["G.657.A2", "تحمّل جيد جداً للانحناء", ["الاستعمال: توصيل المشترك وداخل المنزل (\u2066PBO\u00a0→\u00a0PTO\u2069)", "أدنى نصف قطر انحناء: 7.5 مم", "متوافقة مع G.652.D"]],
      ["G.657.B3", "للمسارات الضيقة جداً", ["الاستعمال: التمديد الداخلي الصعب وأسلاك التوصيل", "أدنى نصف قطر انحناء: 5 مم"]]
    ]],
    ["متعددة الأنماط (للشبكات المحلية، لا لوصلة FTTH)", [
      ["OM1 / OM2", "ألياف قديمة متعددة الأنماط", ["القلب: 62.5 µm (OM1) أو 50 µm (OM2)", "غلاف الكابل برتقالي عادةً", "للمسافات القصيرة"]],
      ["OM3 / OM4", "ألياف محسّنة لليزر (850 nm)", ["القلب 50 µm", "10 Gbit/s حتى 300 م (OM3) أو 400 م (OM4)", "الغلاف فيروزي عادةً (وأحياناً بنفسجي في OM4)", "الاستعمال: مراكز البيانات والمباني"]],
      ["OM5", "ليفة متعددة الأنماط واسعة النطاق", ["القلب 50 µm", "عدة أطوال موجية بين 850 و 950 nm", "الغلاف أخضر ليموني عادةً"]]
    ]],
    ["الكابلات حسب طريقة التمديد", [
      ["تحت الأرض", "داخل القنوات أو غرف التفتيش", ["مقاوم للرطوبة", "حماية من القوارض حسب الموقع"]],
      ["هوائي", "على الأعمدة", ["الأنواع الشائعة: ADSS (بدون معادن) أو شكل 8 مع حامل", "مقاوم للأشعة فوق البنفسجية والرياح والشد"]],
      ["الواجهات والداخل", "ربط العمارات والمساكن", ["غلاف LSZH في الداخل (دخان قليل وخالٍ من الهالوجين)", "يُنصح بليفة G.657"]]
    ]],
    ["الموصلات", [
      ["SC/APC", "الأكثر شيوعاً عند مشتركي FTTH", ["لونه أخضر", "حلقة 2.5 مم مصقولة بزاوية 8°", "انعكاس ضعيف جداً", "لا يوصل أبداً بموصل UPC"]],
      ["SC/UPC", "سطح مصقول مستوٍ", ["لونه أزرق", "حلقة 2.5 مم", "شائع في التجهيزات والشبكات القديمة"]],
      ["LC", "حجم صغير", ["حلقة 1.25 مم", "شائع في وحدات SFP بالتجهيزات", "غالباً مزدوج"]],
      ["FC", "تثبيت بالبرغي", ["حلقة 2.5 مم", "مقاومة جيدة للاهتزاز", "شائع في أجهزة القياس"]],
      ["ST", "تثبيت بنظام الحربة (Bayonet)", ["حلقة 2.5 مم", "خاصة في الشبكات متعددة الأنماط القديمة"]]
    ]]
  ]
};
