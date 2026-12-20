// BucketLexinn – gögnin á bak við síðuna (index.html og ar.html).
// Breyttu bara þessari skrá til að bæta við / klára hluti.
//
// Reitir:
//   id        stutt auðkenni, notað líka sem nafn á möppu í videos/  (t.d. "zakynthos")
//   titill    hvað á að gera
//   flokkur   "Ævintýri" | "Ferðalög" | "Áskorun" | "Upplifun" | "Lærdómur" | eitthvað nýtt
//   stada     "lokid" | "planad" | "draumur"
//   dags      dagsetning þegar klárað (YYYY-MM-DD, eða YYYY-MM ef dagurinn er óviss) eða áætluð dags.
//   stadur    { nafn, lat, lng }   (valkvætt – birtist á kortinu)
//   video     "ekkert" | "tekid" | "klippt" | "birt"
//   instagram slóð á póstinn/reelið (valkvætt)
//   drive     slóð á hráefnismöppuna á Google Drive (valkvætt)
//   klipp     slóð á klippta útgáfu á Drive (valkvætt)
//   likes     fjöldi likes á Instagram-póstinum (valkvætt)
//   kostnadur áætlaður kostnaður í kr (valkvætt)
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
    myndband: "media/bahamas/reel.mp4",
    myndir: ["media/bahamas/1.jpg", "media/bahamas/2.jpg", "media/bahamas/3.jpg", "media/bahamas/7.jpg", "media/bahamas/8.jpg", "media/bahamas/9.jpg", "media/bahamas/5.jpg", "media/bahamas/6.jpg", "media/bahamas/11.jpg", "media/bahamas/12.jpg", "media/bahamas/15.jpg", "media/bahamas/17.jpg", "media/bahamas/18.jpg", "media/bahamas/16.jpg", "media/bahamas/4.mp4", "media/bahamas/10.mp4", "media/bahamas/13.mp4", "media/bahamas/14.mp4"],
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
    myndband: "media/hakarlar/reel.mp4",
    myndir: ["media/hakarlar/2.jpg", "media/hakarlar/6.jpg", "media/hakarlar/7.jpg", "media/hakarlar/8.jpg", "media/hakarlar/12.jpg", "media/hakarlar/4.jpg", "media/hakarlar/5.jpg", "media/hakarlar/1.jpg", "media/hakarlar/3.mp4", "media/hakarlar/10.mp4", "media/hakarlar/9.mp4", "media/hakarlar/11.mp4"],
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
    myndband: "media/pig-beach/reel.mp4",
    myndir: ["media/pig-beach/6.jpg", "media/pig-beach/1.jpg", "media/pig-beach/3.jpg", "media/pig-beach/5.jpg", "media/pig-beach/4.jpg", "media/pig-beach/2.mp4"],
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
    mynd: "media/fallhlifarstokk/cover.jpg", myndband: "media/fallhlifarstokk/reel.mp4", myndir: ["media/fallhlifarstokk/1.jpg", "media/fallhlifarstokk/2.jpg"],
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
    myndband: "media/laugavegshlaupid/reel.mp4",
    myndir: ["media/laugavegshlaupid/4.jpg", "media/laugavegshlaupid/5.jpg", "media/laugavegshlaupid/6.jpg", "media/laugavegshlaupid/7.mp4", "media/laugavegshlaupid/8.jpg", "media/laugavegshlaupid/9.jpg", "media/laugavegshlaupid/10.mp4", "media/laugavegshlaupid/11.mp4", "media/laugavegshlaupid/12.mp4", "media/laugavegshlaupid/13.jpg", "media/laugavegshlaupid/14.mp4", "media/laugavegshlaupid/15.mp4", "media/laugavegshlaupid/16.mp4", "media/laugavegshlaupid/17.jpg", "media/laugavegshlaupid/18.mp4", "media/laugavegshlaupid/19.mp4", "media/laugavegshlaupid/20.jpg", "media/laugavegshlaupid/21.jpg", "media/laugavegshlaupid/22.mp4", "media/laugavegshlaupid/23.mp4", "media/laugavegshlaupid/24.mp4", "media/laugavegshlaupid/25.mp4", "media/laugavegshlaupid/26.mp4", "media/laugavegshlaupid/27.mp4", "media/laugavegshlaupid/28.mp4", "media/laugavegshlaupid/29.mp4", "media/laugavegshlaupid/30.jpg", "media/laugavegshlaupid/31.jpg", "media/laugavegshlaupid/32.jpg", "media/laugavegshlaupid/33.mp4", "media/laugavegshlaupid/1.jpg", "media/laugavegshlaupid/2.jpg", "media/laugavegshlaupid/3.jpg"],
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
    mynd: "media/puffin-run/cover.jpg", myndband: "media/puffin-run/reel.mp4", myndir: ["media/puffin-run/1.jpg", "media/puffin-run/2.jpg", "media/puffin-run/3.mp4"],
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
    mynd: "media/skotvopnaleyfi/cover.jpg", myndband: "media/skotvopnaleyfi/reel.mp4", myndir: ["media/skotvopnaleyfi/1.jpg", "media/skotvopnaleyfi/2.jpg", "media/skotvopnaleyfi/3.jpg"],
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
    myndband: "media/kofunarrettindi/reel.mp4",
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
    mynd: "media/ganga-thorsmork/cover.jpg", myndband: "media/ganga-thorsmork/reel.mp4", myndir: ["media/ganga-thorsmork/4.jpg", "media/ganga-thorsmork/5.jpg", "media/ganga-thorsmork/6.jpg", "media/ganga-thorsmork/7.jpg", "media/ganga-thorsmork/8.jpg", "media/ganga-thorsmork/9.jpg", "media/ganga-thorsmork/10.jpg", "media/ganga-thorsmork/1.jpg", "media/ganga-thorsmork/11.jpg", "media/ganga-thorsmork/12.jpg", "media/ganga-thorsmork/13.jpg", "media/ganga-thorsmork/14.jpg", "media/ganga-thorsmork/15.jpg", "media/ganga-thorsmork/16.jpg", "media/ganga-thorsmork/17.jpg", "media/ganga-thorsmork/18.jpg", "media/ganga-thorsmork/19.jpg", "media/ganga-thorsmork/20.jpg", "media/ganga-thorsmork/21.mp4", "media/ganga-thorsmork/22.mp4", "media/ganga-thorsmork/23.mp4", "media/ganga-thorsmork/3.mp4"],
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
  { id: "snorkl-hahyrningar", mynd: "media/snorkl-hahyrningar/cover.jpg", myndband: "media/snorkl-hahyrningar/reel-full.mp4", myndir: ["media/snorkl-hahyrningar/1.jpg", "media/snorkl-hahyrningar/2.jpg", "media/snorkl-hahyrningar/3.jpg", "media/snorkl-hahyrningar/4.mp4"], titill: "Snorkla með háhyrningum", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Skjervøy, Noregi", lat: 70.028, lng: 20.966 }, video: "birt",
    glosur: "1. tilraun 6.–9. nóv 2026 ❌: skítaveður og engir háhyrningar. Reel „Synda með Killer Whales❌“ birt 18. nóv. Tímabilið er nóv–jan. Reyni aftur síðar." },
  { id: "hvitahakarl", titill: "Cage dive með hvítháfi", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Port Lincoln, Ástralíu", lat: -34.72, lng: 135.86 }, video: "ekkert",
    glosur: "Má sameina Ástralíuferðinni. Gansbaai í Suður-Afríku er hinn klassíski staðurinn." },
  { id: "japan", titill: "Fara til Japans", flokkur: "Ferðalög", stada: "draumur",
    stadur: { nafn: "Japan", lat: 35.68, lng: 139.65 }, video: "ekkert" },
  { id: "half-ironman", titill: "Hálfur Ironman", flokkur: "Áskorun", stada: "draumur", video: "ekkert",
    glosur: "1,9 km sund · 90 km hjól · 21,1 km hlaup" },
  { id: "ironman", titill: "Heill Ironman", flokkur: "Áskorun", stada: "draumur", video: "ekkert",
    glosur: "3,8 km sund · 180 km hjól · 42,2 km hlaup. Eftir hálfan." },
  { id: "tomorrowland", titill: "Tomorrowland", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "Boom, Belgíu", lat: 51.09, lng: 4.38 }, video: "ekkert",
    glosur: "Í lok júlí. Miðar seljast upp hratt." },
  { id: "hreindyr", titill: "Veiða hreindýr", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "Austurland", lat: 65.26, lng: -14.40 }, video: "ekkert",
    glosur: "Veiðileyfum er úthlutað með útdrætti, þarf að sækja um snemma." },
  { id: "backflip-snjobretti", titill: "Backflip á snjóbretti", flokkur: "Áskorun", stada: "draumur", video: "ekkert" },
  { id: "astralia", titill: "Fara til Ástralíu", flokkur: "Ferðalög", stada: "draumur",
    stadur: { nafn: "Ástralía", lat: -33.87, lng: 151.21 }, video: "ekkert" },
  { id: "spartan", titill: "Mud/Spartan keppni", flokkur: "Áskorun", stada: "draumur", video: "ekkert" },
  { id: "hyrox", titill: "Hyrox", flokkur: "Áskorun", stada: "draumur", video: "ekkert" },
  { id: "bungee", titill: "Bungee jump", flokkur: "Ævintýri", stada: "draumur", video: "ekkert" },
  { id: "oktoberfest", titill: "Oktoberfest", flokkur: "Upplifun", stada: "draumur",
    stadur: { nafn: "München, Þýskalandi", lat: 48.13, lng: 11.55 }, video: "ekkert",
    glosur: "Seinni hluta september til byrjun október." },
  { id: "skida-eydimork", titill: "Skíða í eyðimörk", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Dúbaí", lat: 25.12, lng: 55.20 }, video: "ekkert",
    glosur: "Ski Dubai (innanhúss) eða sandbretti/sandskíði á sandöldum." },
  { id: "kilimanjaro", titill: "Kilimanjaro", flokkur: "Áskorun", stada: "draumur",
    stadur: { nafn: "Tansaníu", lat: -3.07, lng: 37.35 }, video: "ekkert",
    glosur: "5.895 m, hæsta fjall Afríku. Algengast 6–8 dagar upp." },
  { id: "silfra", titill: "Snorkla/kafa í Silfru", flokkur: "Ævintýri", stada: "draumur",
    stadur: { nafn: "Þingvellir", lat: 64.2559, lng: -21.1166 }, video: "ekkert" },
  { id: "paragliding", titill: "Svifvængjaflug (paragliding)", flokkur: "Ævintýri", stada: "draumur", video: "ekkert" }
];
