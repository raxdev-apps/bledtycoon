/* BLED TYCOON – zgodba, liki, naloge in razlage. Besedila se urejajo samo tukaj. */
const LIKI = {
  toncka:{ime:'Babica Tončka',vloga:'nekdanja sladoledarka',koza:'#e8b994',lasje:'#dfe3e6',slog:'figa',majica:'#8e4a6b',ozadje:'#f6d9a8',ocala:1},
  bor:{ime:'Bor',vloga:'pletnar',koza:'#d99a72',lasje:'#6b4a2e',slog:'klobuk',majica:'#f4f4ef',ozadje:'#8fcfc4',brada:1},
  luna:{ime:'Luna',vloga:'kuharica, mojstrica burgerjev',koza:'#c98a63',lasje:'#2b2220',slog:'cop',majica:'#cf3d26',ozadje:'#ffd36b'},
  gros:{ime:'Viktor Gros',vloga:'direktor Gros Resorts',koza:'#ecc3a4',lasje:'#3a3d42',slog:'gladko',majica:'#20262e',ozadje:'#c9ced6',kravata:1},
  ana:{ime:'Ana',vloga:'vodja strežbe',koza:'#f0c9a8',lasje:'#7b3f26',slog:'figa',majica:'#27303c',ozadje:'#f3d3c4'},
  marjeta:{ime:'Marjeta',vloga:'čuvajka jezera',koza:'#c99068',lasje:'#c4c6c6',slog:'cop',majica:'#ff7a1a',ozadje:'#bfe3c4',ocala:1}
};
/* Moja pot: poklicna zgodba teče ob glavni; vsako službo predstavi nekdo, ki jo opravlja. v = služba, kamor vodi gumb */
const sl=(S,v)=>S.sluz?.[v]||{}, KARIERA = [
  { ime:'Pladenj in nasmeh', v:'natakar', nagrada:{denar:120,xp:80}, uvod:[
      ['ana','Ti si tisti s starim kolesom? Ana, vodja strežbe na terasi Grand hotela Terme.'],
      ['ana','Danes mi manjka natakar, gostov pa kot listja. Pridi na eno izmeno. Plačam takoj, napitnine so tvoje.']],
    cilji:[{t:'Postrezi 12 gostov na terasi',n:12,f:S=>sl(S,'natakar').g||0},{t:'Opravi izmeno z dvema zvezdicama',n:2,f:S=>sl(S,'natakar').zv||0}],
    konec:[['ana','Niti ene razlite kave. Kadar potrebuješ delo, veš, kje me najdeš.'],['ana','Luna iz BurgerBleda je spraševala po tebi. Njej povej, da sem te prva odkrila jaz.']] },
  { ime:'Vroča plošča', v:'kuhar', nagrada:{denar:200,xp:110}, uvod:[
      ['luna','Ana te hvali na vsa usta. Znaš poleg pladnja držati tudi lopatko?'],
      ['luna','V kuhinji ni časa za premišljevanje. Glej naročilo, zlagaj po vrsti in ne pusti, da gost odide lačen.']],
    cilji:[{t:'Pripravi 15 burgerjev',n:15,f:S=>sl(S,'kuhar').g||0},{t:'Opravi izmeno z dvema zvezdicama',n:2,f:S=>sl(S,'kuhar').zv||0}],
    konec:[['luna','To je bila prava gneča in ti si še cel. Zdaj veš, kaj voziš po Bledu v tisti torbi.']] },
  { ime:'Kar ostane za turisti', v:'cuvaj', nagrada:{denar:260,xp:130}, uvod:[
      ['marjeta','Marjeta, čuvajka jezera. Vsi hočejo fotografijo z otokom, plastenke pa ne vidi nihče.'],
      ['marjeta','Vzemi vrečo in pojdi z mano po promenadi. Ni najlepše delo, je pa najpomembnejše.']],
    cilji:[{t:'Poberi 24 kosov odpadkov',n:24,f:S=>sl(S,'cuvaj').g||0},{t:'Opravi izmeno z dvema zvezdicama',n:2,f:S=>sl(S,'cuvaj').zv||0}],
    konec:[['marjeta','Poglej to obalo. Zdaj jo boš vedno gledal drugače. Tudi Gros je danes obstal in molčal.']] },
  { ime:'Zgodbe za tujce', v:'vodnik', nagrada:{denar:360,xp:170}, uvod:[
      ['toncka','Avtobus izletnikov stoji na promenadi, vodnik pa je zbolel. Jaz imam slabe noge, ti pa dobro glavo.'],
      ['toncka','Hodi počasi, da ti kdo ne zaostane, in odgovarjaj po resnici. Izmišljene zgodbe pustiva drugim.']],
    cilji:[{t:'Vodi 8 turistov',n:8,f:S=>sl(S,'vodnik').g||0},{t:'Pravilno odgovori na 4 vprašanja',n:4,f:S=>S.sluz?.znanje||0}],
    konec:[['toncka','Ena gospa mi je rekla, da imam pametnega vnuka. Nisem je popravljala, saj ima prav.']] },
  { ime:'Dve vesli', v:'pletnar', nagrada:{denar:500,xp:220}, uvod:[
      ['bor','Dovolj dolgo te gledam z vode. Pletne ne zaupam vsakemu, tebi pa bi jo.'],
      ['bor','Stojiš na krmi, veslaš z obema rokama in poslušaš ritem. Kdor hiti brez ritma, se utrudi in stoji na mestu.']],
    cilji:[{t:'Prepelji 16 gostov na otok in nazaj',n:16,f:S=>sl(S,'pletnar').g||0}],
    konec:[['bor','Moj oče bi rekel, da veslaš kot domačin. Višje pohvale v naši hiši ni.']] },
  { ime:'Mojster Bleda', v:'', nagrada:{denar:2500,xp:600}, uvod:[
      ['ana','S Tončko, Luno, Marjeto in Borom smo se pogovarjali. O tebi, seveda.'],
      ['luna','Vse si poskusil. Zdaj izberi, v čem boš res dober. Bled potrebuje mojstre, ne le pridnih rok.']],
    cilji:[{t:'V treh službah postani vsaj pomočnik',n:3,f:S=>Sluzbe.VSE.filter(v=>Sluzbe.stopnja(v)>0).length},{t:'V eni službi dvakrat napreduj',n:2,f:S=>Math.max(...Sluzbe.VSE.map(v=>Sluzbe.stopnja(v)))},{t:'Eno veščino razvij do 5',n:5,f:S=>Math.max(...['kond','spret','prij','znan'].map(k=>Razvoj.nivo(k)))}],
    konec:[['ana','Od danes imaš mojstrsko majico. V garderobi te čaka, nosi jo s ponosom.'],['toncka','Vidiš meglo nad Stolom? Takšna je bila tudi tisto leto, ko je jezero zamrznilo do otoka. Nekoč ti povem vse.']] }
];
/* Prizori: v uvod in konec poglavja lahko poleg vrstic ['oseba','besedilo'] stoji odločitev {iz,n,v,m} ali funkcija S => vrstice.
   iz = ključ v S.izb, n = kratko ime, v = vprašanje, m = možnosti {k,t gumb,u kaj prinese,srce,den,o odgovor}. Kraj in ura prizora: pr */
const izb=k=>Prizor.izb(k), KROG_BOR={get t(){return izb('bor')==='ljudje'?'Naredi 2 uslugi domačinom':'Prevozi krog okoli jezera'},get n(){return izb('bor')==='ljudje'?2:1},f:S=>izb('bor')==='ljudje'?Math.max(0,Object.values(S.lj||{}).reduce((a,l)=>a+(l.n||0),0)-(S.izb.borN||0)):S.krogi,get c(){return izb('bor')==='ljudje'?'ljudje':'krog'}};
/* Cilj: t besedilo, n količina, f(S) napredek, c kam vodi navigacija */
const stPoslov=S=>Object.keys(S.posli).length;
const POGLAVJA = [
  { ime:'Babičino kolo', nagrada:{denar:30,xp:60,vozilo:'skiro'}, pr:{uvod:['stojnica',9.6],konec:['stojnica',18.2]}, uvod:[
      ['toncka','Končno si doma! Štirideset let sem tu prodajala sladoled, zdaj pa je parcela prazna. Skupaj jo bova spet odprla.'],
      ['toncka','Vzemi moje staro kolo in 50 evrov. Luna v BurgerBledu te že čaka s prvo dostavo.']],
    cilji:[
      {t:'Dostavi burgerja v Festivalno dvorano',n:1,f:S=>S.dostav,c:'narocilo'},
      {t:'Kupi babičino parcelo za sladoled',n:1,f:S=>S.posli.sladoled?1:0,c:'posel:sladoled'},
      {t:'Poberi prvi zaslužek iz blagajne',n:1,f:S=>S.pobral?1:0,c:'posel:sladoled'},
      {t:'Pojej nekaj v enem od lokalov',n:1,f:S=>S.jedel?1:0,c:'lokal'}],
    konec:[['toncka','Stojnica spet diši po vaniliji! Manjka ji samo še ime. Izberi ga ti.'],
      {iz:'ime',n:'Ime stojnice',v:'Kako se bo imenovala stojnica?',m:[
        {k:'toncka',t:'Pri Tončki',u:'Tončka: +1 srce',srce:['toncka',1],o:[['toncka','Po meni? Joj, zdaj pa še jokam v sladoled. Hvala ti.']]},
        {k:'dedek',t:'Dedkova vanilija',u:'+80 ',den:80,o:[['toncka','Dedek bi si popravil klobuk in se delal, da mu je vseeno. Vzemi, to je bilo v njegovi blagajni.']]},
        {k:'sladki',t:'Sladki Bled',u:'Stojnica služi 10 % več',o:[['toncka','To si bodo zapomnili še v Avstraliji. Trgovsko žilico imaš.']]}]},
      ['toncka','Zaslužiš si nekaj hitrejšega od mojega kolesa, e-skiro je tvoj. In veš, dedek je po Bledu skril svoje razglednice. Rekel je, da bodo nekoč pomembne.'],['toncka','Če katero najdeš, mi jo pokaži. Na karti so označene z ovojnico.']] },
  { ime:'Novo ime na obali', nagrada:{denar:120,xp:100}, pr:{uvod:['promenada',10.6],konec:['promenada',18.4]}, uvod:[
      ['gros','Simpatična stojnica. Viktor Gros, Gros Resorts. Zapomni si to ime, kmalu bo na vsaki klopi tukaj.'],
      ['gros','Občini sem ponudil, da odkupim celotno promenado. Ograja, vstopnina, red.'],
      ['gros','Tebi pa ponujam tole: 200 evrov takoj, jaz dobim desetino tvoje stojnice. Odloči se zdaj.'],
      {iz:'gros',n:'Grosova ponudba',v:'Kaj odgovoriš Grosu?',m:[
        {k:'da',t:'Vzamem denar',u:'+200 , stojnica služi 10 % manj',den:200,o:[['gros','Pametno. Vsak ima svojo ceno, tvoja je bila celo ugodna.'],['luna','Upam, da veš, kaj delaš. Desetina se hitro spremeni v polovico.']]},
        {k:'ne',t:'Stojnica ni naprodaj',u:'Luna: +1 srce',srce:['luna',1],o:[['gros','Škoda. Naslednjič bo ponudba nižja.'],['luna','Si videl njegov obraz? Danes imaš pri meni limonado zastonj.']]}]},
      ['luna','Ne poslušaj ga. Dokler imamo domačini posle ob vodi, promenade ne more zapreti. Potrebujemo te.'],
      ['luna','Najprej pa v Mlino k Boru, naj te zapelje na otok. Zvonik se že tri noči blešči in nihče si ne upa pogledat.']],
    cilji:[
      {t:'Pozvoni na otoku',n:1,f:S=>S.otok?1:0,c:'otok'},
      {t:'Opravi 5 dostav',n:5,f:S=>S.dostav,c:'narocilo'},
      {t:'Najdi 2 dedkovi razglednici',n:2,f:S=>S.kartice.length,c:'kartica'},
      {t:'Doseži nivo 3',n:3,f:S=>S.nivo},
      {t:'Kupi drugi posel ob jezeru',n:2,f:stPoslov,c:'posel'}],
    konec:[['luna','Dva posla! Ljudje so začeli govoriti o tebi. Gros tudi, in to manj prijazno.'],
      {iz:'slavje',n:'Prvi uspeh',v:'Kako boš to proslavil?',m:[
        {k:'vsi',t:'Burger za vse prijatelje',u:'−40 , Luna in Tončka: +1 srce',den:-40,srce:['luna',1,'toncka',1],o:[['luna','Deset burgerjev, prosim! Tončka je pojedla dva. Tega ne pove nikomur.']]},
        {k:'sam',t:'Denar gre v naslednji posel',u:'+60 izkušenj',xp:60,o:[['luna','Trezna glava. Ampak enkrat mi boš dolžan večerjo.']]}]}] },
  { ime:'Hitrejši od govoric', nagrada:{denar:400,xp:160}, pr:{uvod:['mlino',8.4],konec:['mlino',19.2]}, uvod:[
      S=>S.otok?[['bor','Moj najbolj zvoneči potnik! Zdaj pa zares. Moja družina vozi pletne že več rodov, Gros pa hoče moj privez.']]:[['bor','Živjo, jaz sem Bor. Moja družina vozi pletne že več rodov. Gros hoče moj privez.']],
      ['bor','Vsi mu verjamejo, da domačini nismo dovolj hitri in urejeni. Kako jim pokaževa, da ni res?'],
      {iz:'bor',n:'Kako pomagaš Boru',v:'Kako pomagaš Boru?',m:[
        {k:'hitro',t:'S hitrostjo',u:'Cilj: krog okoli jezera',o:[['bor','Enkrat okoli jezera, da te vidi cela obala. S starim kolesom bo težko, poišči kaj hitrejšega.']]},
        {k:'ljudje',t:'Z dobrimi deli',u:'Cilj: 2 uslugi domačinom',srce:['bor',1],o:[['bor','Prav. Ustavi se pri ljudeh in vprašaj, kaj potrebujejo. Novica o tem gre okoli jezera hitreje kot ti.']]}]}],
    cilji:[
      {t:'Kupi e-skiro ali električno kolo',n:1,f:S=>S.vozila.skiro||S.vozila.ekolo?1:0,c:'trgovina'},
      KROG_BOR,
      {t:'Zaposli prvega delavca',n:1,f:S=>Object.values(S.posli).filter(p=>p.delavec).length,c:'posel'},
      {t:'Opravi 12 dostav',n:12,f:S=>S.dostav,c:'narocilo'}],
    konec:[S=>[['bor',izb('bor')==='ljudje'?'Cela obala govori, kako si pomagal. Privez ostane moj, hvala ti.':'Cel krog! Zdaj te pozna cela obala. Privez ostane moj, hvala ti.']],
      ['gros','Lep prizor. Imam predlog. Postani upravitelj moje promenade. Tristo evrov predujma, takoj.'],
      {iz:'sluzba',n:'Služba pri Grosu',v:'Sprejmeš Grosovo ponudbo?',m:[
        {k:'ne',t:'Ne, delam za Bled',u:'Bor: +1 srce',srce:['bor',1],o:[['bor','Tako se govori! Moj ded bi ti zdaj stisnil roko.'],['gros','Kakor želiš. Jaz imam čas.']]},
        {k:'dvojna',t:'Sprejmem in ga opazujem',u:'+300 , Bor: −1 srce',den:300,srce:['bor',-1],o:[['gros','Odlično. V ponedeljek dobiš ključe.'],['bor','Če ga res samo opazuješ, dobro. Če ne, pa vsaj povej.']]}]},
      ['bor','Še nekaj. Tončka pravi, da so na razglednicah čudne številke. Pokaži mi jih, ko jih bo več.']] },
  { ime:'Številke na razglednicah', nagrada:{denar:2500,xp:260}, pr:{uvod:['obala',9.2],konec:['obala',18.6]}, uvod:[
      S=>izb('sluzba')==='dvojna'?[['bor','In, kaj si izvedel pri Grosu? Da se boji starih papirjev? Potem poslušaj Tončko.']]:[],
      ['toncka','Poglej, na hrbtni strani vsake razglednice je številka. To so parcele! Dedek je nekaj zapisoval.'],
      ['bor','Če je to, kar mislim, je nekje pogodba iz leta, ko so domačini skupaj kupili obalo. Poišči jih še več. Ena je menda visoko na Osojnici.']],
    cilji:[
      {t:'Najdi 7 razglednic',n:7,f:S=>S.kartice.length,c:'kartica'},
      {t:'Povzpni se na Malo Osojnico',n:1,f:S=>S.kartice.includes('osojnica')?1:0,c:'kartica:osojnica'},
      {t:'Imej 4 posle',n:4,f:stPoslov,c:'posel'},
      {t:'En posel nadgradi na stopnjo 5',n:5,f:S=>Math.max(0,...Object.values(S.posli).map(p=>p.st)),c:'posel'}],
    konec:[['toncka','Podpisi! Celo moj je tu. Promenada je last nas vseh, a pogodba velja le, če domačini vodimo večino obale.'],S=>izb('gros')==='da'?[['toncka','In Grosova desetina v tvoji stojnici? Po tej pogodbi ne velja. Stojnica je spet samo tvoja.']]:[],['gros','Lepa zgodbica. Imam odvetnike in čas. Ti imaš stojnico s sladoledom.']] },
  { ime:'Bled ni naprodaj', nagrada:{denar:15000,xp:500}, pr:{uvod:['zaka',10.2],konec:['promenada',17.6]}, uvod:[
      ['luna','Gros kupuje vse, kar je naprodaj. Kar kupiš ti, ne more on. Tako preprosto je.'],
      ['bor','Glamping v Zaki, vlakec, sankališče. Zveni noro, ampak zdaj zmoreš.']],
    cilji:[
      {t:'Imej 7 poslov',n:7,f:stPoslov,c:'posel'},
      {t:'Opravi 50 dostav',n:50,f:S=>S.dostav,c:'narocilo'},
      {t:'Najdi 12 razglednic',n:12,f:S=>S.kartice.length,c:'kartica'},
      {t:'Osvoji srebro na krogu',n:2,f:S=>S.medalja||0,c:'krog'}],
    konec:[['gros','Dovolj. Prodajam, kar imam v Bledu. Zahtevam samo, da mi ni treba več jesti kremne rezine zraven tvojih plakatov.'],S=>izb('sluzba')==='dvojna'?[['gros','In predujem obdrži. Najdražji upravitelj, kar sem jih imel.']]:[],['toncka','Dedek bi bil ponosen. Manjka le še zadnji korak.']] },
  { ime:'Blejski tajkun', nagrada:{denar:250000,xp:1500}, pr:{uvod:['obala',9],konec:['stojnica',18.6]}, uvod:[
      ['toncka','Hotel ob jezeru, grajska terasa in vse razglednice. Potem bo Bled za vedno v domačih rokah.'],
      ['bor','Jaz pa stavim, da kroga pod zlatim časom ne zmoreš. Zavrti me na jezik, če imam prav.']],
    cilji:[
      {t:'Imej vseh 10 poslov',n:10,f:stPoslov,c:'posel'},
      {t:'Najdi vseh 16 razglednic',n:16,f:S=>S.kartice.length,c:'kartica'},
      {t:'Osvoji zlato na krogu',n:3,f:S=>S.medalja||0,c:'krog'},
      {t:'Doseži nivo 25',n:25,f:S=>S.nivo}],
    konec:[['toncka','Bled je ostal Bled. In vse se je začelo s starim kolesom.'],S=>izb('ime')==='toncka'?[['toncka','In s stojnico, ki nosi moje ime. Vsako jutro grem mimo in se delam, da je naključje.']]:[],['bor','Zlato, res. Od danes te na moji pletni vozim zastonj.'],['luna','In kaj zdaj, tajkun? Gros ima v treh hotelih še vedno prijatelje.']] },
  { ime:'Hoteli v domačih rokah', nagrada:{denar:3000000,xp:3000}, pr:{uvod:['promenada',10],konec:['promenada',19]}, uvod:[
      ['gros','Posle ob vodi si dobil. Hoteli pa so druga liga. Tam o vsem odločajo delničarji.'],
      ['luna','Delničarji poslušajo goste. Prinesi gostom dobro večerjo in govorili bodo o tebi, ne o njem.']],
    cilji:[
      {t:'Dostavi 6 pošiljk v hotele',n:6,f:S=>Object.values(S.hd||{}).reduce((a,b)=>a+b,0),c:'hotel'},
      {t:'Prevzemi prvi hotel',n:1,f:S=>Object.values(S.hoteli||{}).filter(h=>h.p>2).length,c:'hotel'},
      {t:'Prevzemi tri hotele',n:3,f:S=>Object.values(S.hoteli||{}).filter(h=>h.p>2).length,c:'hotel'}],
    konec:[['gros','Vse tri. Prav. Priznam poraz in rezerviram sobo s pogledom na otok.'],['toncka','Moj ata je v tem hotelu nosil kovčke. Zdaj je tvoj. Pridi na kremno rezino.']] }
];
/* Dedkove razglednice: zbirateljski predmeti s podatki o Bledu */
const RAZGLEDNICE = [
  {id:'zvonik',ime:'Zvonček želja',ik:'zvon',t:[46.36530,14.10690],b:'V cerkvi na otoku visi zvonček želja iz leta 1534. Kdor ga pozvoni, si lahko nekaj zaželi.'},
  {id:'grad',ime:'Blejski grad',ik:'grad',t:[46.37010,14.10040],b:'Grad je v listinah omenjen že na začetku 11. stoletja. Stoji na robu navpične skale nad jezerom.'},
  {id:'martin',ime:'Sveti Martin',ik:'cerkev',t:[46.37040,14.10440],b:'Današnja novogotska župnijska cerkev je bila dokončana leta 1905.'},
  {id:'kremna',ime:'Kremna rezina',ik:'torta',t:[46.36758,14.10861],b:'Blejsko kremno rezino v današnji obliki pečejo od leta 1953.'},
  {id:'sah',ime:'Šahovski Bled',ik:'krona',t:[46.37001,14.10799],b:'Leta 1931 je na velikem turnirju na Bledu zmagal Aleksander Aljehin. Leta 2002 je bila tukaj šahovska olimpijada.'},
  {id:'veslanje',ime:'Veslaška prvenstva',ik:'val',t:[46.36690,14.08480],b:'Jezero je gostilo svetovna prvenstva v veslanju v letih 1966, 1979, 1989 in 2011.'},
  {id:'zeleznica',ime:'Bohinjska proga',ik:'vlak',t:[46.36829,14.08229],b:'Postaja Bled Jezero leži na Bohinjski progi, ki so jo odprli leta 1906.'},
  {id:'vila',ime:'Vila v parku',ik:'hotel',t:[46.35930,14.09348],b:'Vila Bled je bila nekoč rezidenca predsednika Jugoslavije Josipa Broza Tita.'},
  {id:'pletna',ime:'Pletna',ik:'coln',t:[46.35965,14.09890],b:'Pletnar vesla stoje z dvema vesloma. Pletne so značilne prav za Blejsko jezero.'},
  {id:'osojnica',ime:'Mala Osojnica',ik:'gora',t:[46.35690,14.08220],b:'Z razgledišča na okoli 685 metrih je najbolj znan pogled na otok, grad in jezero hkrati.'},
  {id:'ojstrica',ime:'Ojstrica',ik:'gora',t:[46.35955,14.07860],b:'Vrh je visok 610 metrov, 135 metrov nad gladino jezera.'},
  {id:'straza',ime:'Straža',ik:'gora',t:[46.36010,14.10460],b:'Hrib sredi Bleda. Pozimi se po njem smuča, poleti pelje navzdol sankališče.'},
  {id:'jezero',ime:'Mere jezera',ik:'val',t:[46.36200,14.08190],b:'Jezero je dolgo do 2120 metrov in široko do 1380 metrov. Gladina je na 475 metrih.'},
  {id:'rikli',ime:'Arnold Rikli',ik:'sonce',t:[46.36935,14.10170],b:'Švicar Arnold Rikli je sredi 19. stoletja na Bledu začel zdraviti s soncem, zrakom in vodo ter kraj proslavil kot zdravilišče.'},
  {id:'zvonik52',ime:'Zvonik na otoku',ik:'cerkev',t:[46.36900,14.10700],b:'Zvonik na otoku je visok več kot 50 metrov. Do cerkve z južne strani vodi 99 stopnic.'},
  {id:'nastanek',ime:'Kako je nastalo jezero',ik:'led',t:[46.36790,14.09200],b:'Jezero je ledeniško-tektonskega nastanka. Napajajo ga izviri in potok Mišca, odteka pa Jezernica.'}
];
/* Dnevne naloge: vrednosti se merijo od začetka dneva */
const DNEVNE = [
  {id:'dostav',ik:'paket',t:n=>`Opravi ${n} dostave`,n:4,f:S=>S.dostav},
  {id:'nap',ik:'zvezda',t:n=>`Zasluži ${n}  napitnin`,n:20,f:S=>S.stat.nap},
  {id:'pes',ik:'pes',t:n=>`Prehodi ${n} m peš`,n:600,f:S=>S.stat.pes},
  {id:'voz',ik:'kolo',t:n=>`Prevozi ${n/1000} km`,n:6000,f:S=>S.stat.voz},
  {id:'blag',ik:'denar',t:n=>`Blagajno poberi ${n}-krat`,n:4,f:S=>S.stat.blag},
  {id:'krog',ik:'zastava',t:()=>'Prevozi krog okoli jezera',n:1,f:S=>S.krogi},
  {id:'jed',ik:'burger',t:n=>`Pojej ${n} obroka`,n:2,f:S=>S.stat.jed},
  {id:'foto',ik:'kamera',nivo:2,t:n=>`Posnemi ${n} fotografiji`,n:2,f:S=>S.stat.foto||0},
  {id:'poseb',ik:'zvezda',nivo:3,t:n=>`Opravi ${n} posebni nalogi`,n:2,f:S=>S.stat.poseb||0},
  {id:'vzpon',ik:'gora',t:n=>`Premagaj ${n} m vzpona`,n:120,f:S=>S.stat.vzpon}
];
const DAN_BONUS = [ // nedelja = 0
  {ime:'Nedeljski izlet',opis:'napitnine +50 %',nap:1.5},{ime:'Zagon tedna',opis:'izkušnje +50 %',xp:1.5},{ime:'Lačni torek',opis:'plačilo dostav +25 %',dost:1.25},
  {ime:'Sejemska sreda',opis:'posli +20 %',posli:1.2},{ime:'Športni četrtek',opis:'energija traja dlje',en:.6},{ime:'Petek ob jezeru',opis:'plačilo dostav +25 %',dost:1.25},{ime:'Vikend gneča',opis:'posli +30 %',posli:1.3}];
const VIDEZ = {
  oseba:[['Moški 1',0],['Moški 2',1],['Moški 3',2],['Moški 4',3],['Ženska 1',4],['Ženska 2',5],['Ženska 3',6],['Ženska 4',7]],
  fr:[['Kratka',10],['Zelo kratka',11],['Dolga',13],['Paž',14],['Čop',15],['Brez las',0]],
  dolge:[['Dolge',1],['Kratke',0]],
  majica:[['Sončna','#ffc93c'],['Jezerska','#1f8a80'],['Rdeča','#cf3d26'],['Bela','#f4f1e8'],['Nočna','#27303c'],['Sivka','#8b6fb5'],['Dres prvaka','#101418',{niz:14}],['Mojstrska','#0f5a55',{kar:6}]],
  glava:[['Čelada','celada:#cf3d26'],['Bela čelada','celada:#f3f3ee'],['Kapa','kapa:#1f8a80'],['Brez','brez'],['Zlata čelada','celada:#e2ac2c',{niz:3}],['Modra čelada','celada:#1f7fd0'],['Pletnarski klobuk','klobuk:#d9b36c',{niz:7}],['Krona tajkuna','krona',{pogl:6}],['Festivalski klobuk','klobuk:#cf3d26',{fest:3}],['Zimska kapa','kapa:#c8202a',{zim:1}],['Zakladniški klobuk','klobuk:#8a4fb0',{dar:1}]],
  koza:[['1','#f0c9a8'],['2','#e0ac86'],['3','#c08457'],['4','#8d5a3a'],['5','#5e3b28']],
  lasje:[['Rjavi','#4a3222'],['Črni','#1d1a1a'],['Svetli','#d2a75a'],['Rdeči','#a4472a'],['Sivi','#b9bec2']],
  avto:[['Jezerski','#1f8a80'],['Rdeč','#a51c1c'],['Bel','#e9eaea'],['Črn','#1b1e22'],['Moder','#1d3b69'],['Siv','#7f868c'],['Oranžen','#c77f2a']],
  kolo:[['Rdeče','#b8432c'],['Zeleno','#1f6f5c'],['Modro','#2a5f96'],['Belo','#ecebe4'],['Zlato kolo','#e2ac2c',{niz:21,zl:'kolo'}]]
};
const POMOC = [
  ['kolo','Prvi zavrtljaji','Levi krog te pelje, desni gumb je šprint. Na računalniku vzameš WASD ali puščice in Shift. Pogled obrneš s prstom ali miško. Ko se naveličaš krmariti, vklopi Samodejno in se delaj, da občuduješ grad.'],
  ['cilj','Kaj naj sploh počnem?','Vse je pod enim gumbom: Meni. Čisto na vrhu piše »Naredi zdaj« in to je tvoj kompas. Nove ploščice se odpirajo sproti, ko postajaš na Bledu vse bolj slaven.'],
  ['paket','Dostave','Izberi naročilo, prevzemi hrano in sledi rumeni črti. Hitrejši ko si, debelejša je napitnina. Zamudiš? Burger je mlačen, plačilo pa polovično. Kovanci ob poti so tvoji, vsaka točna dostava zapored pa doda 10 %, največ 100 %.'],
  ['kamera','Posebne naloge','Od 2. nivoja naprej. Ekspres je za hitre noge, krhka pošiljka za mirne živce, fotografija za umetnike. Pri izgubljenem kužku pa ni nobene puščice, samo tvoja ušesa in njegov lajež.'],
  ['motor','Vozila','Tapni merilnik hitrosti in zamenjaj vozilo: noge, kolo, e-skiro, e-kolo, od 8. nivoja motor, od 12. pa avto. Baterija se polni ob lokalih, noge pa s kremno rezino. Se ti mudi? Motor in avto lahko z diamanti odkleneš takoj. Vozimo po desni, tudi če ti pripada pol Bleda.'],
  ['avto','Taksi','Ko imaš avto, ti ob cesti začnejo mahati gostje. Pelji mirno in dobiš 20 % več. Če zaviraš kot v risanki, bo gost izstopil bolj bled od jezera.'],
  ['val','Čof!','Da, zapelješ se lahko tudi v jezero. Pletnar te potegne ven in postavi nazaj na cesto, sušenje pa stane do 100 . V ceno je vključeno članstvo v klubu mokrih kolesarjev.'],
  ['knjiga','Zgodba','Tvoja pot od prvega sladoleda do lastnika pol mesta. Vmes te čakajo filmski prizori, odločitve in gospod Gros, ki bi najraje kupil vse, kar stoji pri miru. Odločitve držijo do konca, prizore pa si lahko znova pogledaš v meniju pod Zgodba.'],
  ['coln','Otok','V Mlinem se ustavi pri Boru in stopi na pletno. Čaka te 99 stopnic, tapkaj in bodo hitreje mimo. Na vrhu pozvoni in si nekaj zaželi. Potem hitro poglej gor, kajti ta zvonik ne vrača samo želja.'],
  ['srceI','Ljudje','Tončka, Ana, Luna, Marjeta in Bor stojijo vsak na svojem koncu Bleda in vedo vse o vseh. Vsak te enkrat na dan prosi za uslugo. Več src pomeni boljše plačilo v njihovi službi, pet src pa spominek za tvoj dom.'],
  ['pladenj','Službe','Natakar, kuhar, pletnar, čuvaj jezera ali turistični vodnik. Izmene so kratke in nihče te ne vpraša po življenjepisu. Več ko delaš, višja sta naziv in plačilo. Če isto službo hkrati opravlja še kdo iz tvoje seje, vsak dobi 25 % več.'],
  ['trgovina','Posli','Pripelji se do parcele, jo kupi in turisti začnejo polniti blagajno. Pobiraš jo sam ali pa zaposliš delavca, ki obdrži 20 % in se nikoli ne pritožuje čez vreme. Zaslužek teče tudi, ko spiš: od 8 do 14 ur, s četrtino moči.'],
  ['denar','Blejski kovanci','Na Bledu se plačuje z blejskimi kovanci. V Trgovini je menjalnica: 1 RX je 10 kovancev, danes, jutri in ob polni luni. V kovance zamenjaš, kolikor hočeš, nazaj v RX pa 20 na dan, da banka ne ostane bosa.'],
  ['hotel','Hoteli','Štirje hoteli, vsak s tremi paketi delnic. Pred vsakim paketom gostom hotela dvakrat nekaj dostavi. Pri 51 % si šef: hotel lahko prenavljaš in pomembno kimaš v avli.'],
  ['kladivo','Obnova','Osem krajev čaka na malo ljubezni in kar nekaj denarja. Dela tečejo po pravi uri, tudi ko je igra zaprta, vsaka dostava pa ekipo malo požene. Lepši Bled pomeni več gostov v vseh tvojih poslih.'],
  ['koledar','Danes in ta teden','Vsak dan te čakajo tri nove naloge in bonus dneva. Zraven teče še tedenski cilj s tremi nagradami, enak za vse igralce. Nov pride v ponedeljek, da ima ponedeljek vsaj eno dobro stran. Če kak dan manjkaš, te niz lepo počaka.'],
  ['taca','Dogodki ob poti','Zelena ikona na mali karti pomeni, da te nekdo potrebuje. Lahko je turist, ki išče morje, lahko pa labod, ki je zaprl cesto. Ustavi se in pomagaj. Včasih dobiš zraven še najdbo za zbirko.'],
  ['pismo','Zbirke','Šestnajst dedkovih razglednic, dvanajst drobnih najdb, vsi okusi Bleda in osem pokalov. Vsaka polna zbirka prinese nagrado in za vedno 5 % višje napitnine. Ja, za enega od pokalov moraš res v jezero.'],
  ['diamant','Diamantki','Prvi te čaka na otoku, sedem se jih skriva po Bledu, deveti se vsak ponedeljek preseli drugam. Prijavi se z Googlom in najdeni se zapišejo na tvoj RX račun, ki velja v vseh igrah RAXDEV. Na račun gresta največ dva na dan in sedem na teden, ostali potrpežljivo počakajo v vrsti.'],
  ['krona','Zlate reči','Diamanti niso samo za gledanje. V Trgovini te čakajo zlato kolo z 10 % višjimi napitninami, zlata pletna, za katero gostje plačajo 25 % več, in vila ob jezeru za vse, ki jim babičina soba ne zadošča več. Kar kupiš z diamanti, je tvoje za vedno. Sijaj je vključen v ceno.'],
  ['darilo','Darila','Vsak dan se po Bledu skrije dvanajst novih daril. Pobereš jih kar med vožnjo. Kdor najde vsa, dobi zakladniški klobuk in pravico do zmagoslavnega pogleda.'],
  ['zastava','Dirke in izziv dneva','V izzivu dneva imajo vsi isto progo in isto vozilo, šteje samo čas. Skupinska dirka se začne vsakih deset minut, ob 20. uri je velika. Okoli jezera pa lahko kadarkoli loviš svojega duha. Ta se nikoli ne utrudi.'],
  ['gora','Sankanje na Straži','Od 2. nivoja. S sedežnico gor, s sankami dol. Zavora je tvoja prijateljica, ovinki pa bolj znanci. Ob dežju je zaprto, lastnik sankališča se vozi zastonj.'],
  ['smuci','Zima','Pozimi je Bled pod snegom. Na Straži smučaš: s sedežnico na vrh, nato med zastavicami v dolino. Jezero zmrzne redko. Ob obali pokaže zastava, ali je led varen: zelena od 10 cm naprej, rdeča pomeni prepoved. V resnici stopi na led samo, ko ga uradno odprejo.'],
  ['burger','Jedača in pijača','Šprint kuri energijo, lakota pa počasi pobira ostalo. Ustavi se v lokalu: kremna rezina napolni energijo do vrha, kosilo za nekaj minut zviša napitnine. Preizkusi vse z jedilnika in dobiš zbirko. To je edina dieta v igri.'],
  ['dom','Moj dom','Začneš v babičini sobi v Zagoricah. Doma se spočiješ, napolniš baterijo in nekaj minut dobivaš več izkušenj. V večjem domu delavci dlje služijo brez tebe, babica pa dobi nazaj svojo sobo.'],
  ['oseba','Videz','Postava, pričeska, hlače, majica, pokrivalo, barva kolesa in avta. Nekaj kosov si moraš zaslužiti, ostali so tvoji takoj. Preoblačiš se lahko, kolikor hočeš. Tončka bo tako ali tako imela pripombo.'],
  ['sonce','Vreme','Sonce polni stojnice, dež pa kavarne in hotele. V dežju so dostave plačane 30 % bolje, ker si edini, ki je šel ven. Napoved je v meniju pod Danes.'],
  ['luc','Festival','Zadnji konec tedna v mesecu, od petka do nedelje. Prižgi dvanajst svetilk ob obali, okoli 21. ure po uri v igri pa poglej v nebo. Posli takrat zaslužijo 50 % več, dostave 20 % več.'],
  ['krona','Casino','Vhod je na Cesti svobode, pod zlatim znakom. Avtomati, ruleta, žive mize in bar, vse samo z blejskimi kovanci. V pravi denar se nikoli ne spremenijo. Dolgoročno vedno zmaga hiša, zato je dnevna izguba omejena na četrtino denarja. Od 20. nivoja lahko hiša postaneš ti.'],
  ['lik','Igra v živo','Vijolične pike na karti so pravi igralci, do 100 naenkrat. Ustavi se ob nekom in izberi Skupaj: dirka, casino ali dejt s pletno, kremšnito ali tandemom. Klepeta ni, kremšnita pove dovolj. Prijatelja povabiš s povezavo v meniju pod Prijatelji.'],
  ['karta','Karta','Tapni malo karto in dobiš veliko. Potegni, približaj, tapni kraj in izberi »Nastavi cilj«. Če se vseeno izgubiš, je v nastavitvah gumb »Vrni me na cesto«. Nihče te ne bo sodil.']
];
