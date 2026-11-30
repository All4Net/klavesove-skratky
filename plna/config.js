// Nastavenia stránky. Otázky kvízu sú v questions.js.
window.APP_CONFIG = {
  // Adresa nasadeného Google Apps Script (viď apps-script/README.md).
  // Kým je prázdna, stránka beží v režime bez tabuľky: kvíz a praktický test
  // sa dajú cvičiť, ale nič sa nezapisuje a zámky sú vypnuté.
  RESULTS_URL: 'https://script.google.com/macros/s/AKfycbyAVwFNTKIpOg-ThTxk9vafwGNa8hBZWmKm7BsQT7so4yUy-HQMcByQc07E__y0SSni/exec',

  PASS_PERCENT: 100,     // kvíz je splnený pri tejto úspešnosti
  QUIZ_TOTAL: 20,        // počet otázok v jednom pokuse
  QUIZ_TIME: 180,        // limit kvízu v sekundách
  PRACTICAL_LIMIT: 480,  // praktický test: pod 8 min
  FINAL_LIMIT: 540       // záverečný test: pod 9 min
  // Počet pokusov na ostro (3) a PIN školiteľa sa nastavujú v Apps Scripte.
};
