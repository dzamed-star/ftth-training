// Rubrique « Matériel » : critères de choix. Fiche : [nom, résumé, [critères...]]. Même ordre dans les 3 langues.
const MATERIEL = {
  fr: [
    ["Équipements actifs : critères de choix", [
      ["OLT (au central)", "Cœur du réseau PON", ["Nombre de ports PON et évolutivité (châssis ou compact)", "Technologies : GPON, XGS-PON, coexistence des deux", "Classe optique des modules (B+, C+, N1...) adaptée au bilan", "Capacité et redondance des liaisons montantes", "Redondance alimentation et carte de contrôle", "Supervision, sécurité et mises à jour", "Consommation, température admise, encombrement"]],
      ["ONT / ONU (chez l'abonné)", "Terminal de l'abonné", ["Interopérabilité testée avec l'OLT (OMCI)", "Compatibilité GPON ou XGS-PON", "Ports Ethernet (1 / 2,5 / 10 GbE), téléphonie (POTS), TV", "Niveau et performances du Wi-Fi", "Gestion à distance", "Consommation, prix et garantie"]],
      ["Agrégation et BNG", "Entre l'OLT et le cœur de réseau", ["Débit total et marge de croissance", "Nombre de sessions abonnés supportées", "Redondance des équipements et des liens", "QoS, VLAN, IPv6"]],
      ["Alimentation et secours", "Énergie du site", ["Tension requise (souvent -48 V DC au central)", "Puissance totale avec réserve", "Autonomie des batteries", "Alarmes, mise à la terre et parafoudre", "Climatisation ou ventilation"]]
    ]],
    ["Équipements passifs : critères de choix", [
      ["Coupleurs (splitters)", "Divisent le signal optique", ["Ratio (1:2 à 1:64) selon le bilan et la densité", "Technologie PLC pour une répartition uniforme", "Perte d'insertion et uniformité", "Bande de longueurs d'onde (1260 à 1650 nm)", "Format : nu, boîtier ou module, avec ou sans connecteurs"]],
      ["Câbles", "Support de transmission", ["Type de fibre (G.652.D, G.657)", "Nombre de fibres avec réserve", "Mode de pose : conduite, aérien, façade, intérieur", "Traction maximale et rayon de courbure", "Protection : UV, eau, rongeurs, gaine LSZH à l'intérieur"]],
      ["ODF et armoires (SRO)", "Brassage et répartition", ["Capacité et extension possible", "Organisation des cordons et repérage", "Étanchéité (IP), résistance aux chocs (IK), serrure", "Mise à la terre si éléments métalliques"]],
      ["PBO et boîtes d'épissures", "Distribution près des abonnés", ["Nombre de sorties et de cassettes", "Étanchéité adaptée : chambre, poteau ou façade", "Facilité de réouverture et de raccordement", "Entrées de câbles compatibles avec les diamètres"]],
      ["Connecteurs, jarretières et PTO", "Raccordements démontables", ["Type et polissage (SC/APC fréquent en FTTH)", "Perte d'insertion faible et perte par réflexion élevée", "Fibre G.657 pour l'intérieur", "Cache de protection et durabilité"]]
    ]],
    ["Règle générale", [
      ["Avant d'acheter", "Vérifications communes", ["Conformité au cahier des charges de l'opérateur", "Normes et certificats d'essai du fabricant", "Compatibilité avec le matériel déjà installé", "Disponibilité des pièces, garantie et support", "Coût sur toute la durée de vie, pas seulement le prix d'achat"]]
    ]]
  ],
  en: [
    ["Active equipment: selection criteria", [
      ["OLT (central office)", "Heart of the PON", ["Number of PON ports and scalability (chassis or compact)", "Technologies: GPON, XGS-PON, coexistence of both", "Optical module class (B+, C+, N1...) matching the budget", "Uplink capacity and redundancy", "Redundant power and control card", "Monitoring, security and updates", "Power draw, temperature range, footprint"]],
      ["ONT / ONU (subscriber)", "Customer terminal", ["Tested interoperability with the OLT (OMCI)", "GPON or XGS-PON support", "Ethernet ports (1 / 2.5 / 10 GbE), telephony (POTS), TV", "Wi-Fi generation and performance", "Remote management", "Power draw, price and warranty"]],
      ["Aggregation and BNG", "Between the OLT and the core", ["Total throughput and growth margin", "Number of subscriber sessions supported", "Redundant devices and links", "QoS, VLAN, IPv6"]],
      ["Power and backup", "Site energy", ["Required voltage (often -48 V DC in central offices)", "Total power with spare", "Battery autonomy", "Alarms, grounding and surge protection", "Cooling or ventilation"]]
    ]],
    ["Passive equipment: selection criteria", [
      ["Splitters", "Divide the optical signal", ["Ratio (1:2 to 1:64) based on budget and density", "PLC technology for uniform splitting", "Insertion loss and uniformity", "Wavelength band (1260 to 1650 nm)", "Format: bare, box or module, with or without connectors"]],
      ["Cables", "Transmission medium", ["Fiber type (G.652.D, G.657)", "Fiber count with spare", "Installation: duct, aerial, facade, indoor", "Maximum tension and bend radius", "Protection: UV, water, rodents, LSZH jacket indoors"]],
      ["ODF and cabinets", "Patching and distribution", ["Capacity and possible extension", "Cord management and labeling", "Sealing (IP), impact resistance (IK), lock", "Grounding if there are metal parts"]],
      ["Terminals and splice closures", "Distribution near subscribers", ["Number of outputs and trays", "Sealing suited to manhole, pole or facade", "Easy to reopen and connect", "Cable entries matching diameters"]],
      ["Connectors, patch cords and outlets", "Detachable connections", ["Type and polish (SC/APC common in FTTH)", "Low insertion loss and high return loss", "G.657 fiber indoors", "Dust cap and durability"]]
    ]],
    ["General rule", [
      ["Before buying", "Common checks", ["Compliance with the operator's specifications", "Standards and maker's test certificates", "Compatibility with installed equipment", "Spare parts, warranty and support", "Lifetime cost, not only purchase price"]]
    ]]
  ],
  ar: [
    ["التجهيزات النشطة: معايير الاختيار", [
      ["OLT (في المقسم المركزي)", "قلب شبكة PON", ["عدد منافذ PON وقابلية التوسع (هيكل معياري أو مدمج)", "التقنيات: GPON و XGS-PON وتعايشهما", "صنف الوحدات البصرية (B+ و C+ و N1) المناسب للميزانية", "سعة الوصلات الصاعدة وتكرارها", "تكرار التغذية وبطاقة التحكم", "المراقبة والأمن والتحديثات", "استهلاك الطاقة ومجال الحرارة والحجم"]],
      ["ONT / ONU (عند المشترك)", "طرفية المشترك", ["توافق مُختبَر مع OLT (عبر OMCI)", "دعم GPON أو XGS-PON", "منافذ إيثرنت (1 / 2.5 / 10 GbE) والهاتف (POTS) والتلفاز", "جيل وأداء Wi-Fi", "الإدارة عن بُعد", "استهلاك الطاقة والسعر والضمان"]],
      ["التجميع و BNG", "بين OLT والشبكة الأساسية", ["التدفق الكلي وهامش النمو", "عدد جلسات المشتركين المدعومة", "تكرار الأجهزة والوصلات", "دعم QoS و VLAN و IPv6"]],
      ["التغذية والاحتياط", "طاقة الموقع", ["الجهد المطلوب (غالباً -48 V في المقسم)", "القدرة الكلية مع احتياطي", "استقلالية البطاريات", "الإنذارات والتأريض والحماية من الصواعق", "التكييف أو التهوية"]]
    ]],
    ["التجهيزات الخاملة: معايير الاختيار", [
      ["المقسّمات (Splitters)", "تقسّم الإشارة البصرية", ["النسبة (من 1:2 إلى 1:64) حسب الميزانية والكثافة", "تقنية PLC لتوزيع متجانس", "فقد الإدراج والتجانس", "نطاق الأطوال الموجية (1260 إلى 1650 nm)", "الشكل: عارٍ أو علبة أو وحدة، بموصلات أو بدونها"]],
      ["الكابلات", "وسط النقل", ["نوع الليفة (G.652.D أو G.657)", "عدد الألياف مع احتياطي", "طريقة التمديد: قنوات أو هوائي أو واجهة أو داخلي", "قوة الشد القصوى ونصف قطر الانحناء", "الحماية من الأشعة والماء والقوارض، وغلاف LSZH في الداخل"]],
      ["ODF وخزانات التوزيع", "التوصيل والتوزيع", ["السعة وإمكانية التوسعة", "تنظيم الأسلاك والتعريف", "الإحكام (IP) ومقاومة الصدمات (IK) والقفل", "التأريض عند وجود أجزاء معدنية"]],
      ["علب التفريع وعلب اللحام", "التوزيع قرب المشتركين", ["عدد المخارج والصواني", "إحكام مناسب للغرفة أو العمود أو الواجهة", "سهولة إعادة الفتح والتوصيل", "مداخل كابلات تناسب الأقطار"]],
      ["الموصلات وأسلاك التوصيل والمآخذ", "وصلات قابلة للفك", ["النوع والصقل (SC/APC شائع في FTTH)", "فقد إدراج ضعيف وفقد انعكاس مرتفع", "ليفة G.657 في الداخل", "غطاء الحماية والمتانة"]]
    ]],
    ["قاعدة عامة", [
      ["قبل الشراء", "تحققات مشتركة", ["المطابقة لدفتر شروط المتعامل", "المعايير وشهادات اختبار المصنّع", "التوافق مع العتاد المركّب", "توفر قطع الغيار والضمان والدعم", "التكلفة على طول العمر، لا سعر الشراء فقط"]]
    ]]
  ]
};
