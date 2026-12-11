// Textes de l'interface. Les {mots} sont remplacés par des valeurs.
const TEXTES = {
  fr: {
    mode_sombre: "Mode sombre", mode_clair: "Mode clair",
    o_materiel: "Matériel",
    o_fibres: "Fibres",
    o_train: "Quiz", o_calc: "Calcul", o_progres: "Progrès", s_meilleur: "Meilleur score en examen", s_revoir: "À revoir", s_total: "Questions",
    slogan: "S'entraîner au déploiement de la fibre optique", session: "Nouvelle session", theme: "Thème", tous: "Tous",
    nombre: "Nombre de questions", toutes: "Toutes", train: "Entraînement", exam: "Examen chronométré (30 s / question)",
    erreurs: "Revoir mes erreurs", stats: "{total} questions · meilleur score en examen : {meilleur} % · {revoir} à revoir",
    calc: "Calculateur de bilan optique", km: "Distance (km)", soudures: "Soudures", connecteurs: "Connecteurs",
    c1: "Coupleur 1", c2: "Coupleur 2", aucun: "Aucun",
    note: "Valeurs indicatives : 0,35 dB/km, 0,1 dB/soudure, 0,5 dB/connecteur, marge 3 dB, budget B+ 28 dB. Suivez le cahier des charges de votre opérateur.",
    conforme: "Pertes : {pertes} dB · avec marge : {total} dB → ✔ conforme (réserve {reste} dB)",
    depassement: "Pertes : {pertes} dB · avec marge : {total} dB → ✘ dépassement de {reste} dB",
    progression: "Question {i} / {n} · {theme}", chrono: "⏱ {s} s", suivant: "Suivant", quitter: "Quitter",
    score: "Score : {bons} / {n} ({pct} %)", votre: "Votre réponse :", bonne: "Bonne réponse :", ecoule: "Temps écoulé",
    parfait: "Sans faute, bravo !", accueil: "Retour à l'accueil", pied: "Projet open source — licence MIT"
  },
  en: {
    mode_sombre: "Dark mode", mode_clair: "Light mode",
    o_materiel: "Gear",
    o_fibres: "Fibers",
    o_train: "Quiz", o_calc: "Calc", o_progres: "Progress", s_meilleur: "Best exam score", s_revoir: "To review", s_total: "Questions",
    slogan: "Practice fiber optic deployment", session: "New session", theme: "Topic", tous: "All",
    nombre: "Number of questions", toutes: "All", train: "Practice", exam: "Timed exam (30 s / question)",
    erreurs: "Review my mistakes", stats: "{total} questions · best exam score: {meilleur}% · {revoir} to review",
    calc: "Optical power budget calculator", km: "Distance (km)", soudures: "Splices", connecteurs: "Connectors",
    c1: "Splitter 1", c2: "Splitter 2", aucun: "None",
    note: "Indicative values: 0.35 dB/km, 0.1 dB/splice, 0.5 dB/connector, 3 dB margin, 28 dB B+ budget. Follow your operator's specifications.",
    conforme: "Loss: {pertes} dB · with margin: {total} dB → ✔ pass ({reste} dB spare)",
    depassement: "Loss: {pertes} dB · with margin: {total} dB → ✘ over budget by {reste} dB",
    progression: "Question {i} / {n} · {theme}", chrono: "⏱ {s} s", suivant: "Next", quitter: "Quit",
    score: "Score: {bons} / {n} ({pct}%)", votre: "Your answer:", bonne: "Correct answer:", ecoule: "Time is up",
    parfait: "Perfect score, well done!", accueil: "Back to home", pied: "Open source project — MIT license"
  },
  ar: {
    mode_sombre: "الوضع الداكن", mode_clair: "الوضع الفاتح",
    o_materiel: "العتاد",
    o_fibres: "الألياف",
    o_train: "التدريب", o_calc: "الحاسبة", o_progres: "التقدّم", s_meilleur: "أفضل نتيجة في الامتحان", s_revoir: "للمراجعة", s_total: "الأسئلة",
    slogan: "تدرّب على نشر شبكة الألياف البصرية", session: "جلسة جديدة", theme: "الموضوع", tous: "الكل",
    nombre: "عدد الأسئلة", toutes: "الكل", train: "تدريب", exam: "امتحان موقّت (30 ثانية لكل سؤال)",
    erreurs: "مراجعة أخطائي", stats: "عدد الأسئلة: {total} · أفضل نتيجة في الامتحان: {meilleur}% · للمراجعة: {revoir}",
    calc: "حاسبة الميزانية البصرية", km: "المسافة (كم)", soudures: "اللحامات", connecteurs: "الموصلات",
    c1: "المقسّم 1", c2: "المقسّم 2", aucun: "بدون",
    note: "قيم تقريبية: 0.35 dB لكل كم، 0.1 dB لكل لحام، 0.5 dB لكل موصل، هامش 3 dB، ميزانية الصنف B+ هي 28 dB. اتبع دفتر الشروط الخاص بالمتعامل.",
    conforme: "الفقد: {pertes} dB · مع الهامش: {total} dB ← ✔ مطابق (الاحتياطي {reste} dB)",
    depassement: "الفقد: {pertes} dB · مع الهامش: {total} dB ← ✘ تجاوز بمقدار {reste} dB",
    progression: "السؤال {i} من {n} · {theme}", chrono: "⏱ {s} ثانية", suivant: "التالي", quitter: "خروج",
    score: "النتيجة: {bons} من {n} ({pct}%)", votre: "إجابتك:", bonne: "الإجابة الصحيحة:", ecoule: "انتهى الوقت",
    parfait: "كل الإجابات صحيحة، أحسنت!", accueil: "العودة إلى الرئيسية", pied: "مشروع مفتوح المصدر — رخصة MIT"
  }
};
