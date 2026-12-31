// BucketLexinn – gögnin á bak við síðuna (index.html og ar.html).
// Breyttu bara þessari skrá til að bæta við / klára hluti.
//
// Reitir:
//   id        stutt auðkenni, notað líka sem nafn á möppu í videos/  (t.d. "zakynthos")
//   titill    hvað á að gera
//   flokkur   "Ævintýri" | "Ferðalög" | "Áskorun" | "Upplifun" | "Lærdómur" | eitthvað nýtt
//   stada     "lokid" | "planad" | "draumur"
//   dags      dagsetning þegar klárað (YYYY-MM-DD, eða YYYY-MM ef dagurinn er óviss) eða áætluð dags.
//   til       síðasti dagur ef atriðið nær yfir fleiri daga, t.d. ferð (YYYY-MM-DD, valkvætt)
//   stadur    { nafn, lat, lng }   (valkvætt – birtist á kortinu)
//   video     "ekkert" | "tekid" | "klippt" | "birt"
//   instagram slóð á póstinn/reelið (valkvætt)
//   drive     slóð á hráefnismöppuna á Google Drive (valkvætt)
//   klipp     slóð á klippta útgáfu á Drive (valkvætt)
//   likes     fjöldi likes á Instagram-póstinum (valkvætt)
//   kostnadur áætlaður kostnaður í kr (valkvætt)
//   verd      verðflokkur 1–4, gróft mat frá Íslandi með flugi og gistingu (valkvætt):
//             1 = undir 100 þ. kr · 2 = 100–400 þ. · 3 = 400 þ.–1 m. · 4 = yfir 1 m.
//             Atriði sem er hluti af ferð í FERDIR fær verð atriðisins sjálfs; ferðin ber heildina.
//   tegund    "stemning" = video sem er ekki bucket list atriði (birtist bara í video-yfirlitinu)
//   glosur    stuttar athugasemdir
//   mynd      mynd sem bakgrunnur í „Ár í hnotskurn“, t.d. "videos/zakynthos/utgafa/cover.jpg" (valkvætt)
//             (er líka forsíðumynd myndbandsins á index.html)
//   saga      lengri texti sem birtist þegar atriðið er opnað (valkvætt)
//   textar    texti með einstökum myndum/myndböndum: { "media/x/1.jpg": "…" } (valkvætt)
//   myndband  slóð á myndband sem spilast á síðunni, t.d. "media/bahamas/reel.mp4" (valkvætt)
//   myndir    listi af myndum (og myndböndum, .mp4) sem birtast undir atriðinu, t.d. ["media/bahamas/1.jpg"] (valkvætt)
//
// Lesið úr Google Drive (VIDEO/Ferðir) og Instagram-niðurhali 20. des 2026.
// Allt staðfest af Alexander 20. des 2026.

window.BUCKET = [
  // ───────── Lokið ─────────
  // Staðfest úr Instagram-niðurhali 20. des 2026 (✅ í pósti eða story).
  {
    id: "bahamas",
    mynd: "media/bahamas/cover.jpg",
    myndir: ["media/bahamas/2.jpg", "media/bahamas/11.jpg", "media/bahamas/9.jpg", "media/bahamas/5.jpg", "media/bahamas/15.jpg", "media/bahamas/6.jpg", "media/bahamas/16.jpg"],
    titill: "Ferð til Bahamas",
    flokkur: "Ferðalög",
    stada: "lokid",
    dags: "2024-12",
    stadur: { nafn: "Bahamas", lat: 25.04, lng: -77.35 },
    video: "birt",
    likes: 9,
    glosur: "„Sturluð ferð til Bahamas!“"
  },
  {
    id: "hakarlar",
    mynd: "media/hakarlar/cover.jpg",
    myndir: ["media/hakarlar/2.jpg", "media/hakarlar/6.jpg", "media/hakarlar/7.jpg", "media/hakarlar/4.jpg", "media/hakarlar/1.jpg"],
    titill: "Synda með hákörlum",
    flokkur: "Ævintýri",
    stada: "lokid",
    dags: "2024-12",
    stadur: { nafn: "Bahamas", lat: 24.20, lng: -76.46 },
    video: "birt",
    likes: 11
  },
  {
    id: "pig-beach",
    mynd: "media/pig-beach/cover.jpg",
    myndir: ["media/pig-beach/6.jpg", "media/pig-beach/1.jpg", "media/pig-beach/3.jpg", "media/pig-beach/5.jpg", "media/pig-beach/4.jpg"],
    titill: "Pig Beach",
    flokkur: "Upplifun",
    stada: "lokid",
    dags: "2024-12",
    stadur: { nafn: "Big Major Cay, Exuma", lat: 24.184, lng: -76.451 },
    video: "birt",
    likes: 11
  },
  {
    id: "fallhlifarstokk",
    mynd: "media/fallhlifarstokk/cover.jpg", myndir: ["media/fallhlifarstokk/1.jpg", "media/fallhlifarstokk/2.jpg"],
    titill: "Fallhlífarstökk",
    flokkur: "Ævintýri",
    stada: "lokid",
    dags: "2024-12-28",
    stadur: { nafn: "DeLand, Flórída", lat: 29.064, lng: -81.279 },
    video: "birt",
    glosur: "Frestaðist um einn dag vegna veðurs."
  },
  {
    id: "laugavegshlaupid",
    mynd: "media/laugavegshlaupid/cover.jpg",
    myndir: ["media/laugavegshlaupid/4.jpg", "media/laugavegshlaupid/9.jpg", "media/laugavegshlaupid/13.jpg", "media/laugavegshlaupid/17.jpg", "media/laugavegshlaupid/20.jpg", "media/laugavegshlaupid/30.jpg", "media/laugavegshlaupid/31.jpg", "media/laugavegshlaupid/1.jpg", "media/laugavegshlaupid/2.jpg", "media/laugavegshlaupid/3.jpg"],
    titill: "Laugavegshlaupið",
    flokkur: "Áskorun",
    stada: "lokid",
    dags: "2025-07-12",
    stadur: { nafn: "Landmannalaugar → Þórsmörk", lat: 63.99, lng: -19.06 },
    video: "birt",
    likes: 37,
    glosur: "55 km. „Vorum í stuði upp að svona kílómeter 40.“ Svo sprakk dekk á rútunni heim."
  },
  {
    id: "puffin-run",
    mynd: "media/puffin-run/cover.jpg", myndir: ["media/puffin-run/1.jpg", "media/puffin-run/2.jpg"],
    titill: "Puffin Run",
    flokkur: "Áskorun",
    stada: "lokid",
    dags: "2025-05-03",
    stadur: { nafn: "Vestmannaeyjar", lat: 63.44, lng: -20.27 },
    video: "birt",
    glosur: "Óopinber tími 2:00:34. Hluti af „Road to Laugavegur“."
  },
  {
    id: "skotvopnaleyfi",
    mynd: "media/skotvopnaleyfi/cover.jpg", myndir: ["media/skotvopnaleyfi/1.jpg", "media/skotvopnaleyfi/2.jpg", "media/skotvopnaleyfi/3.jpg"],
    titill: "Skotvopnaleyfi",
    flokkur: "Lærdómur",
    stada: "lokid",
    dags: "2025-09-22",
    video: "birt",
    glosur: "Bóklegt + leirdúfur („3/10 skífum“). Undanfari rjúpnaveiðinnar."
  },
  {
    id: "kofunarrettindi",
    mynd: "media/kofunarrettindi/cover.jpg",
    myndir: ["media/kofunarrettindi/1.jpg"],
    titill: "Köfunarréttindi (PADI Open Water)",
    flokkur: "Lærdómur",
    stada: "lokid",
    dags: "2026-05",
    stadur: { nafn: "Palau, Sardiníu", lat: 41.177, lng: 9.383 },
    video: "birt",
    likes: 38,
    glosur: "3 dagar, „ein tæp drukknun“. Póstað 4. júní 2026."
  },
  {
    id: "ganga-thorsmork",
    mynd: "media/ganga-thorsmork/cover.jpg", myndir: ["media/ganga-thorsmork/6.jpg", "media/ganga-thorsmork/8.jpg", "media/ganga-thorsmork/11.jpg", "media/ganga-thorsmork/13.jpg", "media/ganga-thorsmork/14.jpg", "media/ganga-thorsmork/16.jpg", "media/ganga-thorsmork/19.jpg"],
    titill: "Fimmvörðuháls",
    flokkur: "Áskorun",
    stada: "lokid",
    dags: "2026-07-04",
    stadur: { nafn: "Fimmvörðuháls", lat: 63.62, lng: -19.45 },
    video: "birt",
    glosur: "Gengið 4. júlí 2026, stories á Instagram."
  },

  // ───────── Stemnings-video (ekki á bucket listanum, bara í video-yfirlitinu) ─────────
  {
    id: "zakynthos",
    tegund: "stemning",
    titill: "Zakynthos",
    flokkur: "Ferðalög",
    stada: "lokid",
    dags: "2026-08-04",
    stadur: { nafn: "Zakynthos, Grikklandi", lat: 37.78, lng: 20.90 },
    video: "birt",
    glosur: "4.–13. ágúst, skemmtiköfun o.fl. Reel „Smá frá Zakynthos“ birt 4. okt."
  },
  {
    id: "rjupnaveidi",
    tegund: "stemning",
    titill: "Rjúpnaveiði",
    flokkur: "Upplifun",
    stada: "lokid",
    dags: "2026-11-19",
    stadur: { nafn: "Norðurland", lat: 65.68, lng: -18.09 },
    video: "tekid",
    glosur: "19.–21. nóvember fyrir norðan, ~23 GB. Klipping í gangi (rjupa-youtube-v2-prufa)."
  },

  // ───────── Á eftir ─────────
  { id: "snorkl-hahyrningar", mynd: "media/snorkl-hahyrningar/cover.jpg", myndband: "media/snorkl-hahyrningar/reel-full.mp4", myndir: ["media/snorkl-hahyrningar/1.jpg", "media/snorkl-hahyrningar/2.jpg", "media/snorkl-hahyrningar/3.jpg"], titill: "Snorkla með háhyrningum", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Skjervøy / Alta, Noregi", lat: 70.028, lng: 20.966 }, video: "birt",
    glosur: "1. tilraun 6.–9. nóv 2026 ❌: skítaveður og engir háhyrningar. Reel „Synda með Killer Whales❌“ birt 18. nóv. Tímabilið er nóv–jan. Reyni aftur síðar.", verd: 2 },
  { id: "hvitahakarl", titill: "Cage dive með hvítháfi", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Port Lincoln, Ástralíu", lat: -34.72, lng: 135.86 }, video: "ekkert", verd: 1 },
  { id: "japan", titill: "Fara til Japans", flokkur: "Ferðalög", stada: "draumur",
    stadur: { nafn: "Japan", lat: 35.68, lng: 139.65 }, video: "ekkert", verd: 3 },
  { id: "half-ironman", titill: "Hálfur Ironman", flokkur: "Áskorun", stada: "draumur", video: "ekkert",
    glosur: "1,9 km sund · 90 km hjól · 21,1 km hlaup", verd: 2 },
  { id: "ironman", titill: "Heill Ironman", flokkur: "Áskorun", stada: "draumur", video: "ekkert",
    glosur: "3,8 km sund · 180 km hjól · 42,2 km hlaup. Eftir hálfan.", verd: 3 },
  { id: "tomorrowland", titill: "Tomorrowland", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "Boom, Belgíu", lat: 51.09, lng: 4.38 }, video: "ekkert",
    glosur: "Í lok júlí. Miðar seljast upp hratt.", verd: 2 },
  { id: "hreindyr", titill: "Veiða hreindýr", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "Austurland", lat: 65.26, lng: -14.40 }, video: "ekkert",
    glosur: "Veiðileyfum er úthlutað með útdrætti, þarf að sækja um snemma.", verd: 2 },
  { id: "backflip-snjobretti", titill: "Backflip á snjóbretti", flokkur: "Áskorun", stada: "draumur", video: "ekkert", verd: 1 },
  { id: "astralia", titill: "Fara til Ástralíu", flokkur: "Ferðalög", stada: "draumur",
    stadur: { nafn: "Ástralía", lat: -33.87, lng: 151.21 }, video: "ekkert", verd: 4 },
  { id: "spartan", titill: "Mud/Spartan keppni", flokkur: "Áskorun", stada: "draumur", video: "ekkert", verd: 1 },
  { id: "hyrox", titill: "Hyrox", flokkur: "Áskorun", stada: "draumur", video: "ekkert", verd: 1 },
  { id: "bungee", titill: "Bungee jump", flokkur: "Ævintýri", stada: "draumur", video: "ekkert", verd: 1 },
  { id: "oktoberfest", titill: "Oktoberfest", flokkur: "Upplifun", stada: "planad", dags: "2027-09-23", til: "2027-09-27",
    stadur: { nafn: "München, Þýskalandi", lat: 48.13, lng: 11.55 }, video: "ekkert",
    glosur: "Fyrsta atriðið á planinu fyrir 2027.", verd: 2 },
  { id: "skida-eydimork", titill: "Skíða í eyðimörk", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Dúbaí", lat: 25.12, lng: 55.20 }, video: "ekkert",
    glosur: "Ski Dubai (innanhúss) eða sandbretti/sandskíði á sandöldum.", verd: 2 },
  { id: "kilimanjaro", titill: "Kilimanjaro", flokkur: "Áskorun", stada: "draumur",
    stadur: { nafn: "Tansaníu", lat: -3.07, lng: 37.35 }, video: "ekkert",
    glosur: "5.895 m, hæsta fjall Afríku. Algengast 6–8 dagar upp.", verd: 2 },
  { id: "silfra", titill: "Snorkla/kafa í Silfru", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Þingvellir", lat: 64.2559, lng: -21.1166 }, video: "ekkert", verd: 1 },
  { id: "paragliding", titill: "Svifvængjaflug (paragliding)", flokkur: "Ævintýri", stada: "draumur", video: "ekkert", verd: 1 },
  // ───────── Bætt við 28. des 2026 (listinn fyrir 2027 og áfram) ─────────
  { id: "rafting-heima", titill: "Flúðasigling í jökulá", flokkur: "Ævintýri", stada: "lokid", dags: "2023-07-15", video: "ekkert",
    stadur: { nafn: "Austari-Jökulsá, Skagafirði", lat: 65.43, lng: -19.30 },
    mynd: "media/rafting-heima/cover.jpg",
    myndir: ["media/rafting-heima/1.jpg", "media/rafting-heima/2.jpg", "media/rafting-heima/3.jpg", "media/rafting-heima/4.jpg", "media/rafting-heima/5.jpg"],
    glosur: "Erfiðasta leiðin hjá Viking Rafting. Næst í Nepal." },
  { id: "rafting-nepal", titill: "Flúðasigling í Nepal", flokkur: "Áskorun", stada: "draumur",
    stadur: { nafn: "Nepal", lat: 27.80, lng: 84.90 }, video: "ekkert", verd: 3,
    glosur: "Class IV–V. Búinn að gera þetta í jökulá heima, Nepal er næsta stig." },
  { id: "isklifur", titill: "Ísklifur á Vatnajökli", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Vatnajökull", lat: 64.02, lng: -16.97 }, video: "ekkert", verd: 1 },
  { id: "canyon-swing", titill: "Canyon swing", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Queenstown, Nýja-Sjálandi", lat: -45.03, lng: 168.66 }, video: "ekkert", verd: 1 },
  { id: "fallhlif-palm", titill: "Fallhlífarstökk yfir Palm Jumeirah", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Palm Jumeirah, Dúbaí", lat: 25.11, lng: 55.14 }, video: "ekkert", verd: 2,
    glosur: "Má sameina skíðum í eyðimörkinni." },
  { id: "volcano-boarding", titill: "Volcano boarding", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Cerro Negro, Níkaragva", lat: 12.51, lng: -86.70 }, video: "ekkert", verd: 3 },
  { id: "via-ferrata", titill: "Via Ferrata", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Dólómítar, Ítalíu", lat: 46.41, lng: 11.84 }, video: "ekkert", verd: 2 },
  { id: "wing-walking", titill: "Wing walking", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Bretlandi", lat: 51.77, lng: -1.95 }, video: "ekkert", verd: 2 },
  { id: "sandboarding", titill: "Sandboarding", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Huacachina, Perú", lat: -14.09, lng: -75.76 }, video: "ekkert", verd: 3 },
  { id: "hvalhafar", titill: "Synda með hvalháfum", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Ningaloo Reef, Ástralíu", lat: -22.70, lng: 113.67 }, video: "ekkert", verd: 1 },
  { id: "gorillur", titill: "Gorilla trekking", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Úganda", lat: -1.05, lng: 29.70 }, video: "ekkert", verd: 4 },
  { id: "montur", titill: "Kafa með möntum", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Raja Ampat, Indónesíu", lat: -0.50, lng: 130.50 }, video: "ekkert", verd: 4 },
  { id: "serengeti", titill: "Safari í Serengeti", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "Serengeti, Tansaníu", lat: -2.33, lng: 34.83 }, video: "ekkert", verd: 2 },
  { id: "mont-blanc", titill: "Ganga á Mont Blanc", flokkur: "Áskorun", stada: "draumur",
    stadur: { nafn: "Chamonix, Frakklandi", lat: 45.83, lng: 6.86 }, video: "ekkert", verd: 2,
    glosur: "4.808 m, hæsta fjall Alpanna. Tímabilið er júní–september." },
  { id: "loftbelgur", titill: "Loftbelgsflug yfir Kappadókíu", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "Kappadókía, Tyrklandi", lat: 38.64, lng: 34.83 }, video: "ekkert", verd: 2 },
  { id: "thurrbuningur", titill: "Þurrbúningsréttindi (Dry Suit)", flokkur: "Lærdómur", stada: "planad", dags: "2027-02-09",
    stadur: { nafn: "Dive.is, Þingvöllum", lat: 64.2559, lng: -21.1166 }, video: "ekkert", verd: 1,
    glosur: "Hjá Dive.is. Þarf til að kafa í Silfru." },
  { id: "advanced-open-water", titill: "Advanced Open Water (PADI)", flokkur: "Lærdómur", stada: "draumur", video: "ekkert", verd: 1,
    glosur: "Næsta stig eftir Open Water. Staður óákveðinn." }
];

// Ferðir: stórar ferðir sem sameina nokkur atriði. "atridi" eru id úr BUCKET, "lika" er annað sem er gert í ferðinni.
window.FERDIR = [
  { id: "ferd-astralia", titill: "Ástralía", lengd: "3–4 vikur", verd: 4,
    atridi: ["astralia", "hvitahakarl", "hvalhafar"],
    lika: ["Cage of Death með krókódílum", "Kóralrifið mikla og köfun", "Sydney og austurströndin"] },
  { id: "ferd-tansania", titill: "Tansanía", lengd: "2–3 vikur", verd: 4,
    atridi: ["kilimanjaro", "serengeti"],
    lika: ["Ngorongoro-gígurinn", "Zanzibar", "Köfun og snorkl"] },
  { id: "ferd-nz", titill: "Nýja-Sjáland", lengd: "2–3 vikur", verd: 4,
    atridi: ["bungee", "canyon-swing"],
    lika: ["Fallhlífarstökk", "Flúðasigling", "Fjallgöngur og náttúra"] },
  { id: "ferd-japan", titill: "Japan", lengd: "10–14 dagar", verd: 3,
    atridi: ["japan", "backflip-snjobretti"],
    lika: ["Fuji-fjall", "Heitir hverir", "Menning og matur"] }
];

// Löndin sem Alexander hefur komið til (ISO-kóði: nafn) og fylkin í Bandaríkjunum (nafn á ensku eins og í lond.json: nafn á síðunni).
// Kortin eru í data/lond.json (Natural Earth 1:50m, einfölduð; íslensk landaheiti úr CLDR).
window.LOND = {
  lond: { AUT: "Austurríki", BHS: "Bahamaeyjar", BEL: "Belgía", HRV: "Króatía", DNK: "Danmörk", FRA: "Frakkland", DEU: "Þýskaland",
    GRC: "Grikkland", ISL: "Ísland", ITA: "Ítalía", NOR: "Noregur", ESP: "Spánn", SWE: "Svíþjóð", GBR: "Bretland", USA: "Bandaríkin" },
  fylki: { "Massachusetts": "Massachusetts", "Connecticut": "Connecticut", "New Jersey": "New Jersey", "Illinois": "Illinois",
    "New Hampshire": "New Hampshire", "New York": "New York", "Florida": "Flórída", "North Carolina": "Norður-Karólína" }
};
