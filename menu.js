/*
  Lappens Grill – menyn.
  Ändra priser och rätter här. Allt på sidan byggs från den här filen.

  Prisfält:
    brod  = Med bröd
    mos   = Direkt på mos / strips
    strips = Direkt på strips, bara när priset skiljer sig från mos
    meal  = Som meal
    pris  = Ett pris (tillbehör, dryck, tunnbröd)
  Hamburgare har tre storlekar: [90 g, 150 g, 200 g]
*/
window.MENY = [
  {
    id: "hamburgare", namn: "Hamburgare", storlekar: ["90 g", "150 g", "200 g"],
    ratter: [
      { namn: "Naturell burgare", brod: [48, 58, 64], mos: [79, 89, 96], meal: [91, 102, 109] },
      { namn: "Starburgare", info: "Dressing, sallad, lök, skivad gurka, ketchup och senap", brod: [67, 77, 83], mos: [98, 108, 112], strips: [98, 108, 113], meal: [111, 122, 128] },
      { namn: "Ostburgare", info: "Dressing, sallad, lök, skivad gurka, ost, ketchup och senap", brod: [73, 86, 91], mos: [107, 117, 122], meal: [121, 132, 137] },
      { namn: "Bacon- och ostburgare", info: "Dressing, sallad, lök, bacon, ost, ketchup och senap", brod: [94, 103, 109], mos: [124, 134, 139], meal: [139, 149, 154] },
      { namn: "Lappens special", info: "Mexidressing, sallad, lök och västkustsallad", brod: [94, 103, 109], mos: [124, 134, 139], meal: [139, 149, 154], tagg: "Husets" },
      { namn: "Mexiburgare", info: "Mexidressing, sallad, lök, jalapeños, ketchup och senap", brod: [71, 81, 87], mos: [102, 112, 117], strips: [112, 122, 134], meal: [117, 127, 137] },
      { namn: "Bearnaiseburgare", info: "Bearnaisesås, sallad, lök, tomat, ketchup och senap", brod: [68, 79, 85], mos: [99, 109, 115], meal: [114, 124, 132] },
      { namn: "Hawaiiburgare", info: "Dallassallad, sallad, lök, tomat, ost, ketchup och senap", brod: [80, 91, 94], mos: [111, 121, 124], strips: [111, 121, 126], meal: [126, 136, 141] },
    ]
  },
  {
    id: "korv", namn: "Korv",
    ratter: [
      { namn: "Kokt / grillad", brod: 23, mos: 68 },
      { namn: "Stekkorv", brod: 46, mos: 81 },
      { namn: "Bratwurst / chorizo / kabanoss", brod: 46, mos: 81 },
      { namn: "Halv special", info: "En kokt eller grillad i bröd med mos", brod: 52 },
      { namn: "Hel special", info: "Två kokta eller grillade i bröd med mos", brod: 67, tagg: "Klassiker" },
      { namn: "Stekkorv special", info: "I bröd med mos", brod: 72 },
      { namn: "Bratwurst / chorizo / kabanoss special", info: "I bröd med mos", brod: 72 },
      { namn: "French hot dog, kokt / grillad", info: "French-, vitlöks- eller chilidressing", brod: 31 },
      { namn: "French hot dog, stekkorv", info: "French-, vitlöks- eller chilidressing", brod: 51 },
      { namn: "French hot dog, bratwurst / chorizo / kabanoss", info: "French-, vitlöks- eller chilidressing", brod: 51 },
    ]
  },
  {
    id: "tunnbrod", namn: "Tunnbröd",
    ratter: [
      { namn: "Tunnbrödsrulle original", info: "Sallad, tomat, ost, senap och ketchup", pris: 56, tagg: "Klassiker" },
      { namn: "Kokt / grillad korv", info: "Sallad, tomat, senap och ketchup", pris: 79 },
      { namn: "Stekkorv", info: "Sallad, tomat, senap och ketchup", pris: 95 },
      { namn: "Bratwurst / chorizo / kabanoss", info: "Sallad, tomat, senap och ketchup", pris: 95 },
      { namn: "Hamburgare 90 g", pris: 96 },
      { namn: "Hamburgare 150 g", pris: 106 },
      { namn: "Hamburgare 200 g", pris: 111 },
      { namn: "Fiskburgare", info: "Remouladsås, sallad och tomat", pris: 89 },
      { namn: "Supersnitsare", info: "Dressing, sallad, tomat, ost, paprika, senap och ketchup", pris: 106 },
      { namn: "Lövbit", info: "Bearnaisesås eller persiljesmör, sallad, tomat och lök", pris: 111 },
    ]
  },
  {
    id: "ovrigt", namn: "Övriga rätter",
    ratter: [
      { namn: "Supersnitsare", info: "Dressing, sallad, ost, paprika, ketchup och senap", brod: 87, mos: 118, meal: 133 },
      { namn: "Crispy chickenburgare", info: "Dressing, sallad, lök och tomat", brod: 87, mos: 118, meal: 133 },
      { namn: "Fiskburgare", info: "Remouladsås, sallad och tomat", brod: 67, mos: 118, meal: 130 },
      { namn: "Fish and chips", info: "Remouladsås, sallad och tomat", mos: 111 },
      { namn: "Köttbullar 10 st", info: "Lingonsylt, sallad och tomat", mos: 96 },
      { namn: "Chicky bits 8 st", info: "Currydressing, curryketchup, sallad och tomat", mos: 109 },
      { namn: "Lövbit", info: "Bearnaisesås eller persiljesmör, sallad, tomat och lök", mos: 111 },
    ]
  },
  {
    id: "vego", namn: "Vegetariskt",
    ratter: [
      { namn: "Greenburger", info: "Dressing, sallad, lök, skivad gurka, senap och ketchup", brod: 95, mos: 101, meal: 113 },
      { namn: "Grillost", info: "Dressing, sallad, lök och tomat", brod: 70, mos: 100, meal: 115 },
      { namn: "Vegetarisk snitsare", info: "Dressing, sallad, tomat, ost, paprika, senap och ketchup", brod: 70, mos: 100, meal: 112 },
      { namn: "Ekologisk falafel", info: "Dressing, sallad, tomat och lök", mos: 101 },
      { namn: "Vegokorv", info: "Senap och ketchup", brod: 23, mos: 69 },
      { namn: "Vegobullar", info: "Lingonsylt, sallad och tomat", mos: 106 },
      { namn: "Tunnbrödsrulle: vegetarisk snitsare", info: "Dressing, sallad, tomat, ost, paprika, senap och ketchup", pris: 92 },
      { namn: "Tunnbrödsrulle: vegokorv", info: "Senap och ketchup", pris: 79 },
      { namn: "Tunnbrödsrulle: vegobullar", info: "Lingonsylt, sallad och tomat", pris: 95 },
      { namn: "Tunnbrödsrulle: greenburger", info: "Dressing, sallad, lök, skivad gurka, senap och ketchup", pris: 95 },
    ]
  },
  {
    id: "barn", namn: "Barnmeny",
    ratter: [
      { namn: "Mini meal", info: "Naturell burgare 90 g med bröd, strips och dryck", pris: 82 },
      { namn: "Naturell burgare", brod: 45, mos: 65 },
      { namn: "Kokt / grillad korv", info: "Sallad, tomat, ketchup och senap", mos: 51 },
      { namn: "Tunnbrödsrulle med kokt / grillad korv", info: "Sallad, tomat, senap och ketchup", pris: 67 },
      { namn: "Köttbullar 5 st", info: "Lingonsylt, sallad och tomat", mos: 70 },
      { namn: "Chicky bits", info: "Currydressing, curryketchup, sallad och tomat", mos: 79 },
    ]
  },
  {
    id: "tillbehor", namn: "Tillbehör", kompakt: true,
    ratter: [
      { namn: "Strips / mos, liten", pris: 30 },
      { namn: "Strips / mos, stor", pris: 40 },
      { namn: "Mozzarella sticks", pris: 23 },
      { namn: "Chili cheese", pris: 23 },
      { namn: "Lökringar 7 st", pris: 23 },
      { namn: "Dipp, flera smaker", pris: 12 },
      { namn: "Bacon", pris: 23 },
      { namn: "Skivad / Boston / majonnäsgurka", pris: 18 },
      { namn: "Dressing / mexidressing", pris: 18 },
      { namn: "Remouladsås", pris: 18 },
      { namn: "Bearnaisesås", pris: 19 },
      { namn: "Currydressing", pris: 23 },
      { namn: "Dallassallad", pris: 23 },
      { namn: "Räksallad, halv", pris: 36 },
      { namn: "Räksallad, hel", pris: 51 },
      { namn: "Västkustsallad, halv", pris: 41 },
      { namn: "Västkustsallad, hel", pris: 56 },
      { namn: "Lingonsylt", pris: 18 },
      { namn: "Rå / rostad lök", pris: 8 },
      { namn: "Skivad ost, per skiva", pris: 9 },
      { namn: "Smält ost", pris: 20 },
    ]
  },
  {
    id: "dricka", namn: "Dricka", kompakt: true,
    ratter: [
      { namn: "Flaska 50 cl", pris: 25 },
      { namn: "Burk 33 cl", pris: 20 },
      { namn: "Pucko", pris: 25 },
      { namn: "Mer 20 cl", pris: 15 },
    ]
  },
];
