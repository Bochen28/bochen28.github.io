/* Orientacyjne ceny produktów (PLN) i typowa trwałość świeżych produktów.
   CENY: cena za 1 kg (produkty w gramach), za 1 l (w ml) albo za 1 sztukę (w szt.).
   TRWALOSC: ile dni po zakupie produkt zwykle nadaje się do jedzenia (tylko łatwo psujące się). */
const CENY = {
  bulka_hamburger: 1.4, bulka_tarta: 8, brioszka: 1.3, maslo_migdal: 90, orzechy_braz: 70, pekan: 110, makadamia: 140, kajmak: 19,
  mleko_prot: 11, mleko_zsiadle: 7, jogurt_pitny: 9, jogurt_kokosowy: 30, bialko_jaj: 19, serek_prot: 20, cheddar: 45, ser_plesniowy: 50,
  ser_kozi: 70, oscypek: 70, burrata: 68, mascarpone: 30, sok_warzywny: 6, sok_owoc: 5, fasola_sos: 9, sos_pom: 14, salsa: 27,
  papryka_przyprawa: 90, papryka_sloik: 22, chili: 0.7, cebula_prazona: 35, nachos: 28, chipsy: 35, chrupki: 30,
  kurczak_mielony: 24, mielone_wp: 20, prosciutto: 100, kebab: 40, makaron_straczkowy: 30, polenta: 10, kasza_orkiszowa: 15,
  baton_musli: 1.5, izolat: 150, kazeina: 120, bialko_roslinne: 100, goji: 80, wafelek: 1.8, sernik: 38,

  jogurt_prot: 3.5, skyr_pitny: 13.5, skyr: 20, serek_wiejski: 17, almette: 35, twarog: 16, mozzarella: 28, feta: 25, parmezan: 75,
  drozdzowka: 2.5, maslanka: 5, maslo_orz: 28, maslo: 34, kefir: 6.5, smietana: 14, jajka: 1.1, koncentrat: 17, passata: 8,
  zupa_pom: 14, zupa_gotowa: 15, sos_sloik: 16, sos_czosnkowy: 20, jogurt: 9, mleko_kokosowe: 14, mleko_roslinne: 6.5, napoj_prot: 18,
  pudding_prot: 4, mleko: 4.2, ser_topiony: 30, halloumi: 55, serek_homo: 13, ricotta: 24, ser_zolty: 32,

  kurczak_got: 35, nuggetsy: 30, udka: 14, kurczak_wedz: 40, szynka: 45, kurczak: 26, kotlet_sojowy: 4, burger: 6, wolowina: 48,
  schab: 22, indyk_mielony: 27, indyk: 36, losos_wedz: 95, losos: 75, paluszki_rybne: 30, dorsz: 40, makrela: 35, tunczyk: 6.5,
  tatar: 60, kabanosy: 60, parowki: 1.2, kielbasa: 30, boczek: 35, pasztet: 20, krewetki: 70, sledz: 25, sardynki: 4.5,

  platki_jaglane: 12, kasza_jaglana: 11, kasza_jeczmienna: 7.5, quinoa: 28, platki_snd: 15, platki_owsiane: 7, granola: 25,
  kasza_manna_got: 2.8, kasza_manna: 7, kasza_gryczana: 12, kuskus: 12, bulgur: 12, wafle_kuk: 0.35, wafle_ryz: 0.25, ryz: 7, maka: 3,
  makaron_ryz: 20, makaron: 8, pita: 1, chleb_tost: 0.3, pieczywo_chrupkie: 0.3, bajgle: 1.8, croissant: 1.7, chleb: 0.4, bulki: 0.8,
  chalka: 0.5, bagietka: 12, spod_pizza: 5, ciasto_franc: 18, tortilla: 1, grzanki: 30,

  gnocchi: 12, tortellini: 32, kluski: 14, placki_ziem: 17, frytki: 10, zupka_instant: 1.6, pizza: 10, lasagne: 30, bigos: 20,
  golabki: 22, salatka_gotowa: 32, sushi: 65, krokiety: 3, falafel: 40, nalesniki: 1.5, kopytka: 12, pierogi: 9, fasolka_bret: 18,

  bataty: 9, cukinia: 2.5, pieczarki: 16, kapusta: 5, kalafior: 10, warzywa_mroz: 11, jarmuz: 26, baklazan: 4.5, seler: 7, brokul: 12,
  surowka: 20, marchew: 0.3, ziemniaki: 3.5, czosnek: 0.2, buraczki: 9, ogorek_kiszony: 0.8, ogorek_konserw: 0.5, ogorek: 1,
  pomidory_susz: 32, pomidory_puszka: 7.5, pomidor: 1.4, papryka: 2, salata: 25, rukola: 45, szpinak: 32, kukurydza: 12, groszek: 10,
  fasolka_szp: 14, szparagi: 28, soczewica: 12, tofu: 28, fasola: 9, ciecierzyca: 9, awokado: 3.5, oliwki: 38, hummus: 30, pesto: 42,
  majonez: 20, ketchup: 14, por: 9, cebula: 0.35, szczypiorek: 60, rzodkiewka: 0.2,

  ziola: 120, natka: 80, sos_bbq: 23, sos_ostry: 40, ocet: 15, bulion: 2, sos_sojowy: 30, musztarda: 16, curry: 110, imbir: 25,
  cynamon: 120, cytryna: 1, kawa: 75,

  daktyle: 35, mango: 6, ananas: 8, arbuz: 5, sliwki: 0.3, brzoskwinie: 1.5, wisnie: 18, grejpfrut: 2.8, sok_pom: 6, pomarancza: 1.1,
  gruszka: 1.4, banan: 1, jablko: 0.7, owoce_mroz: 18, maliny: 48, borowki: 45, truskawki: 20, kiwi: 0.8, winogrona: 14, rodzynki: 22,

  cukier: 3.5, syrop: 50, krem_czek: 30, budyn: 1.5, dzem: 22, miod: 40, czekolada: 60, kakao: 60,
  orzeszki: 22, pistacje: 90, tahini: 48, sezam: 30, orzechy: 50, migdaly: 55, nerkowce: 55, mieszanka: 40, pestki_dyni: 40,
  slonecznik: 16, chia: 30, siemie: 14, kokos: 25, oliwa: 30, wpc: 95, gainer: 45, baton: 5, dynia: 5,

  stek: 120, kaczka: 45, watrobka: 10, zeberka: 22, jagniecina: 70, pstrag: 45, ryba_inna: 30, szprotki: 22, mule: 35, kalmary: 45,
  surimi: 25, platki_inne: 15, amarantus: 30, otreby: 10, pumpernikiel: 0.65, krakersy: 27, naan: 3,
  brukselka: 12, kalarepa: 2.5, pak_choi: 20, roszponka: 40, kielki: 45, edamame: 28, bob: 15, karczochy: 43, pasternak: 1.2,
  fenkul: 5, kimchi: 40, rabarbar: 8, kurki: 50, wloszczyzna: 7, kapary: 60, chrzan: 22, rzezucha: 100,
  granat: 4.5, porzeczki: 16, jezyny: 48, figi: 1.5, morele: 0.6, marakuja: 2, papaja: 20, agrest: 15, kaki: 2.5, pomelo: 8,
  mus_owoc: 25, woda_kokosowa: 15, mak: 30, konopie: 60, smalec: 17, lody: 18, galaretka: 4, ciastka: 25, chalwa: 40, zelki: 35,
  kisiel: 1.3, wanilia: 250, proszek: 30, sos_azjatycki: 55, miso: 75, herbata: 100, matcha: 900, kolagen: 200, carbo: 30,
  kreatyna: 120, tempeh: 50, seitan: 50, soja_granulat: 28, gyoza: 38, sajgonki: 30, pyzy: 14, rosol: 10, guacamole: 45,
  tzatziki: 25, ajvar: 27, popcorn: 30, gofry: 1.3
};

const TRWALOSC = {
  /* nabiał i jajka */
  mleko_zsiadle: 10, jogurt_pitny: 14, jogurt_kokosowy: 14, bialko_jaj: 10, serek_prot: 14, cheddar: 21, ser_plesniowy: 14,
  ser_kozi: 10, oscypek: 21, burrata: 4, mascarpone: 10, jogurt_prot: 14, skyr_pitny: 14, skyr: 14, serek_wiejski: 7,
  almette: 14, twarog: 7, mozzarella: 5, feta: 14, parmezan: 30, maslanka: 10, maslo: 30, kefir: 10, smietana: 10, jajka: 21,
  jogurt: 14, pudding_prot: 14, mleko: 6, serek_homo: 10, ricotta: 7, ser_zolty: 21, halloumi: 21, kasza_manna_got: 14,

  /* mięso i ryby */
  kurczak_mielony: 1, mielone_wp: 1, prosciutto: 7, kebab: 3, kurczak_got: 3, udka: 2, kurczak_wedz: 5, szynka: 5, kurczak: 2,
  burger: 3, wolowina: 2, schab: 3, indyk_mielony: 1, indyk: 2, losos_wedz: 7, losos: 2, makrela: 5, tatar: 1,
  kabanosy: 14, parowki: 7, kielbasa: 7, boczek: 7, sledz: 10, stek: 3, kaczka: 2, watrobka: 1, zeberka: 3,
  jagniecina: 3, pstrag: 2, ryba_inna: 2, mule: 2, kalmary: 2, surimi: 7,

  /* pieczywo i wypieki */
  bulka_hamburger: 5, brioszka: 5, drozdzowka: 2, pita: 5, chleb_tost: 7, bajgle: 5, croissant: 2, chleb: 3, bulki: 2,
  chalka: 3, bagietka: 1, sernik: 3,

  /* gotowe dania i sałatki z lodówki */
  kluski: 7, lasagne: 4, salatka_gotowa: 3, sushi: 1, krokiety: 5, falafel: 7, nalesniki: 5, kopytka: 7, pierogi: 5,
  hummus: 7, pyzy: 7, guacamole: 4, tzatziki: 5, surowka: 4,

  /* warzywa i świeże zioła */
  bataty: 14, cukinia: 7, pieczarki: 4, kapusta: 14, kalafior: 6, jarmuz: 5, baklazan: 7, seler: 14, brokul: 5, marchew: 21,
  ziemniaki: 30, ogorek: 6, pomidor: 6, papryka: 7, salata: 4, rukola: 4, szpinak: 4, szparagi: 3, awokado: 4,
  por: 10, cebula: 30, rzodkiewka: 5, dynia: 30, kalarepa: 14, pak_choi: 4, roszponka: 4, kielki: 3, bob: 3,
  pasternak: 21, fenkul: 7, rabarbar: 5, kurki: 2, wloszczyzna: 14, chili: 7, czosnek: 30, szczypiorek: 4, natka: 4, imbir: 21,
  rzezucha: 4,

  /* owoce */
  cytryna: 21, mango: 5, ananas: 5, arbuz: 7, sliwki: 5, brzoskwinie: 4, wisnie: 3, grejpfrut: 21, pomarancza: 14, gruszka: 7,
  banan: 5, jablko: 21, maliny: 2, borowki: 5, truskawki: 3, kiwi: 14, winogrona: 6, granat: 21, porzeczki: 4, jezyny: 3,
  figi: 3, morele: 4, marakuja: 7, papaja: 4, agrest: 5, kaki: 7, pomelo: 21
};
