// Banque de questions FTTH.
// Format : [question, [choix...], index de la bonne réponse (0 = premier), explication]
// L'application mélange les choix à l'affichage.
const BANQUES = {};
BANQUES.fr = {
  "Architecture": [
    ["Que signifie FTTH ?", ["Fiber To The Home", "Fiber To The Hub", "Fast Transfer To Home", "Fiber Terminal To Host"], 0, "FTTH : la fibre arrive jusqu'au logement de l'abonné."],
    ["Dans un réseau PON, quel équipement se trouve au central (NRO) ?", ["OLT", "ONT", "PTO", "PBO"], 0, "L'OLT (Optical Line Terminal) pilote l'arbre PON depuis le central."],
    ["Quel équipement est installé chez l'abonné ?", ["ONT / ONU", "OLT", "SRO", "ODF"], 0, "L'ONT convertit le signal optique en Ethernet, téléphone, etc."],
    ["Pourquoi le réseau est-il dit « passif » (PON) ?", ["Aucun équipement alimenté entre l'OLT et l'ONT", "Il ne transporte que la voix", "L'ONT n'a pas besoin d'électricité", "Il fonctionne sans fibre"], 0, "La distribution utilise des coupleurs optiques, sans alimentation électrique."],
    ["Quel est l'ordre correct du central vers l'abonné ?", ["NRO → SRO → PBO → PTO", "NRO → PBO → SRO → PTO", "SRO → NRO → PTO → PBO", "PTO → PBO → NRO → SRO"], 0, "Central (NRO), sous-répartiteur (SRO), boîtier de branchement (PBO), prise optique (PTO)."],
    ["Que désigne le PBO ?", ["Point de Branchement Optique", "Poste de Base Optique", "Puissance de Bruit Optique", "Panneau de Brassage OLT"], 0, "Le PBO est le dernier point de distribution avant le câble de branchement."],
    ["Quel élément divise le signal d'une fibre vers plusieurs abonnés ?", ["Coupleur optique (splitter)", "Switch Ethernet", "Amplificateur", "Cliveuse"], 0, "Le splitter répartit la puissance optique entre ses sorties."],
    ["Qu'est-ce qu'une architecture point à point (P2P) ?", ["Une fibre dédiée par abonné depuis le central", "Une fibre partagée par 64 abonnés", "Une liaison radio", "Un réseau en cuivre"], 0, "En P2P, chaque abonné dispose de sa propre fibre jusqu'au central."]
  ],
  "GPON / XGS-PON": [
    ["Quel est le débit descendant nominal du GPON ?", ["2,5 Gbit/s", "1 Gbit/s", "10 Gbit/s", "100 Mbit/s"], 0, "ITU-T G.984 : environ 2,488 Gbit/s descendant, partagé."],
    ["Quel est le débit montant nominal du GPON ?", ["1,25 Gbit/s", "2,5 Gbit/s", "10 Gbit/s", "155 Mbit/s"], 0, "Environ 1,244 Gbit/s montant."],
    ["Longueur d'onde descendante du GPON ?", ["1490 nm", "1310 nm", "850 nm", "1625 nm"], 0, "1490 nm en descendant, 1310 nm en montant."],
    ["Longueur d'onde montante du GPON ?", ["1310 nm", "1490 nm", "1550 nm", "850 nm"], 0, "L'ONT émet à 1310 nm."],
    ["Quels débits offre XGS-PON ?", ["10 Gbit/s symétriques", "10 descendant / 2,5 montant", "2,5 symétriques", "40 symétriques"], 0, "XGS-PON (ITU-T G.9807.1) : S pour symétrique."],
    ["Quelle méthode partage la voie montante entre les ONT ?", ["TDMA (partage temporel)", "CSMA/CD", "Une fibre par ONT", "FDMA radio"], 0, "L'OLT attribue à chaque ONT des intervalles de temps."],
    ["À quoi sert le « ranging » ?", ["Compenser les distances différentes des ONT", "Mesurer la couleur des fibres", "Nettoyer les connecteurs", "Augmenter la puissance du laser"], 0, "Il évite les collisions en voie montante en ajustant le délai de chaque ONT."],
    ["Comment le trafic descendant est-il diffusé en GPON ?", ["Reçu par tous les ONT, chacun filtre le sien", "Envoyé uniquement vers la fibre du destinataire", "Par onde radio", "Une longueur d'onde par abonné"], 0, "La diffusion est commune ; le chiffrement AES protège les données."]
  ],
  "Fibres et connectique": [
    ["Quelle norme de fibre monomode est la plus courante en transport ?", ["ITU-T G.652.D", "OM3", "OM1", "Cat 6A"], 0, "La G.652.D est la fibre monomode standard."],
    ["Quelle fibre résiste le mieux aux courbures, en intérieur ?", ["G.657.A", "G.652.B", "OM4", "OM2"], 0, "La G.657 est conçue pour les petits rayons de courbure."],
    ["Diamètre de la gaine optique (cladding) d'une fibre ?", ["125 µm", "9 µm", "250 µm", "900 µm"], 0, "Cœur monomode ≈ 9 µm, gaine 125 µm, revêtement 250 µm."],
    ["Couleur habituelle d'un connecteur SC/APC ?", ["Vert", "Bleu", "Beige", "Rouge"], 0, "APC = vert, UPC monomode = bleu."],
    ["Quelle est la particularité d'un connecteur APC ?", ["Férule polie avec un angle d'environ 8°", "Contact métallique", "Deux fibres obligatoires", "Aucune férule"], 0, "L'angle renvoie les réflexions dans la gaine."],
    ["Peut-on accoupler un connecteur APC avec un UPC ?", ["Non, forte perte et risque de dommage", "Oui, sans effet", "Oui, la perte diminue", "Oui, si les couleurs diffèrent"], 0, "Les géométries de férule sont incompatibles."],
    ["Code couleur TIA-598 : quelle est la fibre n°1 ?", ["Bleu", "Rouge", "Vert", "Blanc"], 0, "Bleu, orange, vert, marron... Attention : certains opérateurs utilisent un autre code."],
    ["Code couleur TIA-598 : quelle est la fibre n°2 ?", ["Orange", "Vert", "Marron", "Jaune"], 0, "L'ordre commence par bleu, orange, vert, marron."]
  ],
  "Installation et soudure": [
    ["Quel outil coupe la fibre proprement avant une soudure ?", ["Cliveuse", "Pince à dénuder", "Cutter", "Ciseaux à Kevlar"], 0, "La cliveuse produit une face plane et perpendiculaire."],
    ["Quel est l'ordre correct pour préparer une soudure ?", ["Dénuder, nettoyer, cliver, souder", "Cliver, dénuder, souder, nettoyer", "Souder, cliver, nettoyer, dénuder", "Nettoyer, souder, dénuder, cliver"], 0, "Après clivage, la fibre ne doit plus être essuyée ni touchée."],
    ["Quand faut-il enfiler le smoove (protecteur d'épissure) ?", ["Avant la soudure", "Après la mise en cassette", "Jamais", "Après le test OTDR"], 0, "Après la soudure, il n'est plus possible de l'enfiler."],
    ["Perte typique visée pour une bonne soudure par fusion ?", ["Inférieure ou égale à 0,1 dB", "Environ 1 dB", "Environ 3 dB", "10 dB"], 0, "La valeur exacte d'acceptation dépend du cahier des charges."],
    ["Avec quoi nettoie-t-on la fibre nue ?", ["Lingette non pelucheuse et alcool isopropylique", "Eau et chiffon", "Papier abrasif", "Air de la bouche"], 0, "Les poussières dégradent la soudure."],
    ["Que faire des chutes de fibre ?", ["Les mettre dans un récipient fermé dédié", "Les laisser au sol", "Les mettre dans la poche", "Les souffler hors de la table"], 0, "Les éclats de verre peuvent pénétrer la peau."],
    ["Pourquoi respecter le rayon de courbure minimal ?", ["Éviter pertes et casse", "Changer la longueur d'onde", "Augmenter le débit", "Réduire la longueur du câble"], 0, "Une courbure trop serrée laisse fuir la lumière et fragilise la fibre."],
    ["Consigne de sécurité laser sur le terrain ?", ["Ne jamais regarder dans une fibre ou un connecteur", "Regarder brièvement pour vérifier", "Utiliser une loupe sur fibre active", "Le risque n'existe que si la lumière est visible"], 0, "Le signal infrarouge est invisible mais peut être dangereux."]
  ],
  "Mesures et dépannage": [
    ["Quel appareil localise une coupure à distance ?", ["OTDR (réflectomètre)", "Multimètre", "Cliveuse", "Soudeuse"], 0, "L'OTDR analyse la lumière rétrodiffusée et réfléchie en fonction de la distance."],
    ["Que mesure un photomètre (power meter) ?", ["La puissance optique en dBm", "La tension en volts", "La longueur du câble seulement", "La température"], 0, "Il vérifie le niveau de signal reçu."],
    ["À quoi sert un VFL (crayon optique rouge) ?", ["Repérer cassures proches et identifier une fibre", "Mesurer précisément 20 km", "Souder la fibre", "Configurer l'ONT"], 0, "La lumière visible s'échappe aux défauts."],
    ["Sur une trace OTDR, un pic de réflexion indique souvent :", ["Un connecteur ou une cassure", "Une soudure parfaite", "Une fibre saine et continue", "Une panne électrique"], 0, "Un changement brutal d'indice crée une réflexion."],
    ["À quoi sert une bobine amorce avec l'OTDR ?", ["Voir le premier connecteur au-delà de la zone morte", "Augmenter le débit", "Alimenter l'appareil", "Protéger le câble de la pluie"], 0, "Elle permet de mesurer correctement le premier événement."],
    ["Pour tester une fibre en service, quelle longueur d'onde évite de gêner le trafic ?", ["1625 ou 1650 nm", "1490 nm", "1310 nm", "850 nm"], 0, "Ces longueurs d'onde sont hors bandes de trafic ; un filtrage adapté est nécessaire."],
    ["Voyant LOS rouge sur un ONT : que vérifier en premier ?", ["La continuité et la connexion optique", "Le mot de passe Wi-Fi", "Le câble HDMI", "Le DNS du PC"], 0, "LOS = Loss Of Signal : le signal optique n'arrive pas."],
    ["Premier réflexe avant de connecter une férule ?", ["L'inspecter au microscope et la nettoyer si besoin", "La toucher du doigt", "La poncer", "La chauffer"], 0, "Un connecteur sale est une cause fréquente de panne."]
  ],
  "Bilan optique": [
    ["Perte typique d'un coupleur 1:2 ?", ["Environ 3,5 dB", "Environ 0,1 dB", "Environ 10 dB", "Environ 17 dB"], 0, "Diviser la puissance par 2 coûte 3 dB, plus les pertes internes."],
    ["Perte typique d'un coupleur 1:8 ?", ["Environ 10,5 dB", "Environ 3,5 dB", "Environ 17 dB", "Environ 25 dB"], 0, "Théorie 9 dB, plus les pertes réelles."],
    ["Perte typique d'un coupleur 1:32 ?", ["Environ 17 dB", "Environ 7 dB", "Environ 10 dB", "Environ 32 dB"], 0, "Théorie 15 dB, plus les pertes réelles."],
    ["Budget optique maximal d'un GPON classe B+ ?", ["28 dB", "15 dB", "40 dB", "5 dB"], 0, "Classe B+ : 28 dB. Classe C+ : 32 dB."],
    ["Atténuation typique d'une fibre monomode à 1310 nm ?", ["Environ 0,35 dB/km", "Environ 3 dB/km", "Environ 10 dB/km", "Environ 0,001 dB/km"], 0, "À 1550 nm, elle est plus faible : environ 0,2 dB/km."],
    ["-3 dB correspond à une puissance :", ["Divisée environ par 2", "Divisée par 3", "Divisée par 10", "Multipliée par 2"], 0, "10·log10(0,5) ≈ -3 dB."],
    ["Émission à +3 dBm et pertes de 25 dB : puissance reçue ?", ["-22 dBm", "+28 dBm", "-28 dBm", "-25 dBm"], 0, "3 - 25 = -22 dBm."],
    ["Pourquoi garder une marge dans le bilan optique ?", ["Vieillissement et réparations futures", "Pour changer la couleur des fibres", "Pour réduire la tension", "Elle est inutile"], 0, "On prévoit souvent environ 3 dB de marge."]
  ]
};
