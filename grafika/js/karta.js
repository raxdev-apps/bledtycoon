/* BLED TYCOON – nastavitve zemljevida in vsebina igre.
   Geometrija (obala, ceste, stavbe, gozd) je v karta-osm.js. Točke tukaj so [širina, dolžina]. */
const KARTA = {
  izhodisce:[46.3640,14.0970], merilo:0.7, gladina:475,
  meje:[[46.3760,14.0740],[46.3520,14.1200]],
  otokVis:17,
  // imena in lege vrhov; višine terena prihajajo iz relief.js (LiDAR)
  hribi:[
    {ime:'Blejski grad',t:[46.3697,14.1006],vis:604,r:80,p:4,rob:28,sever:1.9},
    {ime:'Straža',t:[46.35996,14.10474],vis:646},{ime:'Velika Osojnica',t:[46.35710,14.07464],vis:756},{ime:'Mala Osojnica',t:[46.35756,14.08101],vis:687,r:190},
    {ime:'Ojstrica',t:[46.35963,14.07846],vis:610,r:120},{ime:'Višce',t:[46.36891,14.09091],vis:553},{ime:'Kozarca',t:[46.35483,14.09790],vis:558},{ime:'Dobra gora',t:[46.35433,14.10939],vis:620},
    {ime:'Kuhovnica',t:[46.36968,14.07486],vis:714},{ime:'Na Pečeh',t:[46.37108,14.10234],vis:579,r:70},{ime:'Homc',t:[46.35309,14.11321],vis:523},{ime:'Prdanca',t:[46.37449,14.08682],vis:554},
    {ime:'Bledec',t:[46.37297,14.10278],vis:541},{ime:'Gorička',t:[46.37283,14.09122],vis:553},{ime:'Špicova',t:[46.35739,14.09336],vis:504}
  ],
  start:[46.36770,14.10735]
};

/* Lokali: generična imena, dokler ni dogovora s pravimi ponudniki (Faza 1 poslovnega modela). */
const LOKALI = [
  { id:'burger', ime:'BurgerBled', naslov:'Cesta svobode 4a', nivo:1, t:[46.37103,14.10666], hisa:'254564065', vhod:[46.37106,14.10662], barva:0xc8371f,
    meni:[{ime:'Burger s sirom',cena:8,sit:60,en:20,boost:'hitrost',s:75,opis:'hitrejši 75 s'},{ime:'Limonada',cena:3,sit:8,en:45,opis:'energija'}] },
  { id:'slascicarna', ime:'Slaščičarna Kremna', nivo:3, t:[46.36758,14.10861], barva:0xe0a21c,
    meni:[{ime:'Kremna rezina',cena:5,sit:30,en:100,opis:'polna energija'},{ime:'Kava za na pot',cena:3,sit:0,en:60,opis:'energija'}] },
  { id:'restavracija', ime:'Restavracija Promenada', nivo:4, t:[46.36540,14.10740], barva:0x1f5f5b,
    meni:[{ime:'Dnevno kosilo',cena:14,sit:100,en:40,boost:'karizma',s:180,opis:'napitnine +50 %, 3 min'}] },
  { id:'gostilna', ime:'Gostilna v Mlinem', nivo:6, t:[46.35965,14.09880], barva:0x7a4a26,
    meni:[{ime:'Postrv z žara',cena:12,sit:90,en:40,boost:'karizma',s:150,opis:'napitnine +50 %'},{ime:'Juha dneva',cena:5,sit:40,en:10,opis:'poteši lakoto'}] }
];
const CILJI = [
  { id:'zaka', ime:'Kamp Zaka', v:'kampa Zaka', t:[46.36184,14.08156] },
  { id:'veslaci', ime:'Veslaški center', v:'veslaškega centra', t:[46.36690,14.08480] },
  { id:'postaja', ime:'Postaja Bled Jezero', v:'postaje Bled Jezero', t:[46.36829,14.08229] },
  { id:'kopalisce', ime:'Grajsko kopališče', v:'Grajskega kopališča', t:[46.36935,14.10170] },
  { id:'grad', ime:'Blejski grad', v:'Blejskega gradu', t:[46.37010,14.10040], dodatek:14 },
  { id:'martin', ime:'Cerkev sv. Martina', v:'cerkve sv. Martina', t:[46.37040,14.10440] },
  { id:'dvorana', ime:'Festivalna dvorana', v:'Festivalne dvorane', t:[46.37001,14.10799] },
  { id:'grand', ime:'Grand hotel Terme', v:'Grand hotela Terme', t:[46.36528,14.10705] },
  { id:'amora', ime:'Vila Amora', v:'Vile Amora', t:[46.36172,14.09918] },
  { id:'sodobni', ime:'Sodobni hotel', v:'Sodobnega hotela', t:[46.36748,14.10930] },
  { id:'vila', ime:'Vila v parku', v:'vile v parku', t:[46.35930,14.09348] },
  { id:'mlino', ime:'Mlino', v:'Mlinega', t:[46.35711,14.09999] },
  { id:'koritno', ime:'Ljubljanska cesta', v:'Ljubljanske ceste', t:[46.36961,14.11700] },
  { id:'zagorice', ime:'Zagorice', v:'Zagoric', t:[46.37408,14.10258] }
];
const POSLI = [ // nivo = kdaj se odklene
  { id:'sladoled', kraj:'sonce', ime:'Stojnica s sladoledom', ik:'sladoled', nivo:1, t:[46.36870,14.10740], cena:70,   prodaja:2,  vsak:5, blagajna:30,  barva:0xe8604c },
  { id:'kolesa', kraj:'sonce',   ime:'Izposoja koles',        ik:'kolo',     nivo:2, t:[46.36640,14.10780], cena:240,  prodaja:4,  vsak:6, blagajna:70,  barva:0x2f7fb8 },
  { id:'kava', kraj:'streha',     ime:'Kavni voziček',         ik:'kava',     nivo:3, t:[46.36930,14.10270], cena:700,  prodaja:6,  vsak:6, blagajna:120, barva:0x6b4226 },
  { id:'sup', kraj:'sonce',      ime:'Izposoja SUP-ov',       ik:'val',      nivo:5, t:[46.36225,14.08170], cena:2200, prodaja:12, vsak:7, blagajna:240, barva:0xf2a71b },
  { id:'pletna', kraj:'sonce',   ime:'Privez pletne',         ik:'coln',     nivo:7, t:[46.35995,14.09900], cena:7000, prodaja:24, vsak:9, blagajna:420, barva:0x1f6f5c },
  { id:'vlakec', kraj:'streha',   ime:'Turistični vlakec',     ik:'vlak',     nivo:9, t:[46.36740,14.10900], cena:22000, prodaja:44, vsak:10, blagajna:800, barva:0xb23a2c },
  { id:'glamping', kraj:'sonce', ime:'Glamping v Zaki',       ik:'sotor',    nivo:12, t:[46.36160,14.08010], cena:70000, prodaja:77, vsak:11, blagajna:1500, barva:0x5f8f4a },
  { id:'sanke', kraj:'sonce',    ime:'Poletno sankanje',      ik:'gora',     nivo:15, t:[46.36300,14.10520], cena:220000, prodaja:140, vsak:12, blagajna:2800, barva:0xd9822b },
  { id:'terasa', kraj:'streha',   ime:'Grajska terasa',        ik:'grad',     nivo:18, t:[46.37020,14.10030], cena:600000, prodaja:240, vsak:13, blagajna:5000, barva:0x7a2f3b },
  { id:'hotel', kraj:'streha',    ime:'Hotel ob jezeru',       ik:'hotel',    nivo:23, t:[46.36560,14.10790], cena:1600000, prodaja:475, vsak:15, blagajna:9500, barva:0x233f63 }
];
/* Kraji za obnovo: c = cena prve stopnje, m = minute prve stopnje, mod = velika stvar na četrti stopnji (js/obnova.js). */
const OBNOVE=[
  {id:'promenada',ime:'Promenada',ik:'luc',b:'#c8791f',nivo:2,c:60,m:1,znak:'Glasbeni paviljon',mod:'paviljon',t:[46.36640,14.10740]},
  {id:'park',ime:'Zdraviliški park',ik:'list',b:'#4f8a3a',nivo:3,c:200,m:1.5,znak:'Vodnjak',mod:'vodnjak',t:[46.36960,14.10640]},
  {id:'mlinoo',ime:'Obala v Mlinem',ik:'coln',b:'#2f7fb8',nivo:5,c:700,m:2,znak:'Čolnarna',mod:'colnarna',t:[46.35985,14.09890]},
  {id:'veslo',ime:'Veslaška promenada',ik:'val',b:'#1f8a80',nivo:7,c:2200,m:2.5,znak:'Razgledna ploščad',mod:'razgled',t:[46.36890,14.09900]},
  {id:'zakao',ime:'Obala v Zaki',ik:'sotor',b:'#7a8f2a',nivo:9,c:7000,m:3,znak:'Otroško igrišče',mod:'igrala',t:[46.36250,14.08220]},
  {id:'postajao',ime:'Postaja Bled Jezero',ik:'vlak',b:'#8e4a2a',nivo:11,c:20000,m:4,znak:'Postajna ura',mod:'ura',t:[46.36829,14.08229]},
  {id:'juzna',ime:'Južna obala',ik:'sonce',b:'#8a5fc0',nivo:14,c:60000,m:5,znak:'Cvetoča pergola',mod:'uta',t:[46.36010,14.09300]},
  {id:'grajska',ime:'Grajska pot',ik:'grad',b:'#7a2f3b',nivo:18,c:180000,m:5,znak:'Razgledni stolp',mod:'stolp',t:[46.37060,14.10130]} ];
/* Mesta ob obali, kjer pozimi stoji zastava za drsanje. */
const DRSAJ=[['Grajsko kopališče',[46.3690,14.1025]],['Mlino',[46.3601,14.0989]],['Zaka',[46.3623,14.0823]]];
/* Hoteli: tri pakete po 17 % kupiš posebej, pri 51 % je hotel tvoj. Id je hkrati cilj dostave; c = cena paketa, d = dobiček na minuto pri 100 %. */
const HOTELI = [
  { id:'vila', ime:'Vila v parku', nivo:10, c:60000, d:1100 },
  { id:'amora', ime:'Vila Amora', nivo:13, c:150000, d:2400 },
  { id:'sodobni', ime:'Sodobni hotel', nivo:17, c:400000, d:5200 },
  { id:'grand', ime:'Grand hotel Terme', nivo:24, c:2500000, d:26000 }
];
/* Blejski casino: vstopi lahko vsak polnoletni, od 20. nivoja ga lahko odkupiš; d = dobiček na minuto */
const KAZINO={nivo:20,c:1800000,d:6500};
const PRENOVE=[['Sobe',.6,'+30 %'],['Wellness',1,'+30 %'],['Restavracija',1.6,'+30 %']];
const PLETNE=[[46.35990,14.09880],[46.36520,14.10680],[46.36800,14.10760],[46.36230,14.08230]];
const KMALU = [
  { ime:'Smučišče Straža', t:[46.35996,14.10474], y:128, opis:'Poleti sankanje, pozimi smučanje' }, { ime:'Blejski otok', t:[46.36234,14.09000], y:58 },
  { ime:'Grand hotel', t:[46.36565,14.10745], y:34 }, { ime:'Sodobni hotel', t:[46.36748,14.10930], y:38 }
];
/* Krog okoli jezera: kontrolne točke po vrsti (start = cilj). */
const KROG = [[46.36770,14.10735],[46.36930,14.10270],[46.36760,14.09200],[46.36690,14.08480],[46.36225,14.08200],[46.35960,14.08750],[46.35960,14.09330],[46.35995,14.09890],[46.36300,14.10360],[46.36520,14.10680]];

/* Vreme vpliva na posel: poslom pod soncem škodi dež, poslom pod streho koristi. */
const VREME={ jasno:{ime:'Sončno',ik:'sonce',sonce:1.25,streha:.95,dost:1,opis:'stojnice na prostem imajo več obiska'}, 'oblačno':{ime:'Oblačno',ik:'oblak',sonce:1,streha:1.05,dost:1,opis:'običajen obisk'}, 'dež':{ime:'Dež',ik:'dez',sonce:.55,streha:1.5,dost:1.3,opis:'dostave so plačane 30 % bolje, gostje iščejo streho'} };
/* Razgledišča za fotografske naloge; na = kaj mora biti v kadru */
const FOTO=[
  {id:'f_prom',ime:'Promenada',v:'s promenade',na:'grad',t:[46.36640,14.10740]}, {id:'f_mlino',ime:'Obala v Mlinem',v:'iz Mlinega',na:'otok',t:[46.35985,14.09890]},
  {id:'f_zaka',ime:'Obala v Zaki',v:'iz Zake',na:'otok',t:[46.36250,14.08220]}, {id:'f_vesl',ime:'Veslaška promenada',v:'z Veslaške promenade',na:'otok',t:[46.36890,14.09900]},
  {id:'f_jug',ime:'Južna obala',v:'z južne obale',na:'grad',t:[46.36010,14.09300]}, {id:'f_zdrav',ime:'Zdraviliški park',v:'iz Zdraviliškega parka',na:'martin',t:[46.36960,14.10640]} ];
const VRSTE={ navadna:{ime:'Dostava',ik:'paket'}, hitra:{ime:'Ekspres',ik:'strela',nivo:2,opis:'kratek rok, visoko plačilo'}, foto:{ime:'Fotografija',ik:'kamera',nivo:2,opis:'pripelji se do razgleda in ujemi motiv'}, krhko:{ime:'Krhka pošiljka',ik:'torta',nivo:3,opis:'brez ostrega zaviranja, trave in trkov'}, kuza:{ime:'Izgubljen kuža',ik:'taca',nivo:3,opis:'sledi laježu, puščice ni'}, vec:{ime:'Obhod',ik:'zastava',nivo:4,opis:'tri stranke zapored'}, taksi:{ime:'Taksi',ik:'avto',nivo:12,opis:'pelji gosta mirno do cilja'} };
