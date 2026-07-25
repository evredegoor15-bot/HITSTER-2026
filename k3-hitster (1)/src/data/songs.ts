export interface Song {
  id: string;
  title: string;
  artist: string;
  year: number;
  appleAlbumId?: string;
  appleTrackId?: string;
  previewUrl?: string; // Optioneel: directe link naar 30-sec fragment
  artworkUrl?: string; // Nieuw: Link naar albumhoes
}

export const K3_SONGS: Song[] = [
  {
    id: "1",
    title: "Heyah Mama",
    artist: "K3",
    year: 1999,
    appleAlbumId: "902116903",
    appleTrackId: "902116911",
    artworkUrl: "https://i.postimg.cc/yYbzLnCF/Parels-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b2/e0/56/b2e0561b-2409-37e6-b4f9-cf4fa2911af9/mzaf_9769504528168893221.plus.aac.p.m4a"
  },
  {
    id: "2",
    title: "Alle Kleuren",
    artist: "K3",
    year: 2000,
    appleAlbumId: "1829976753",
    appleTrackId: "1829977061",
    artworkUrl: "https://i.postimg.cc/7PJcx4F5/Alle-kleuren-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/27/df/d9/27dfd93c-b378-c1a4-d782-96cabe62f2e0/mzaf_12407815170348492072.plus.aac.p.m4a"
  },
  {
    id: "3",
    title: "Oma's aan de top",
    artist: "K3",
    year: 2000,
    appleAlbumId: "1829976753",
    appleTrackId: "1829977074",
    artworkUrl: "https://i.postimg.cc/7PJcx4F5/Alle-kleuren-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/76/e8/77/76e87734-0ced-0bfe-a622-ae25f1219719/mzaf_5632736485424798698.plus.aac.p.m4a"
  },
  {
    id: "4",
    title: "Tele-Romeo",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829977467",
    artworkUrl: "https://i.postimg.cc/TPRMwsr7/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d5/6b/a2/d56ba26b-f606-616c-bfe7-612d5a0afc8a/mzaf_5688758086391940892.plus.aac.p.m4a"
  },
  {
    id: "5",
    title: "Blub, ik ben een vis",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829978121",
    artworkUrl: "https://i.postimg.cc/TPRMwsr7/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/e6/15/c4e61551-6764-831f-9f9e-c3180180b10a/mzaf_5212713947212069412.plus.aac.p.m4a"
  },
  {
    id: "6",
    title: "Toveren",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829978122",
    artworkUrl: "https://i.postimg.cc/TPRMwsr7/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cc/94/56/cc9456c2-781d-71bf-55e8-cfd4155bf4cf/mzaf_4827305956067126516.plus.aac.p.m4a"
  },
  {
    id: "7",
    title: "Feest",
    artist: "K3",
    year: 2002,
    appleAlbumId: "1830060688",
    appleTrackId: "1830060691",
    artworkUrl: "https://i.postimg.cc/qq72vpRj/Verliefd-cover.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/08/06/54/080654b7-d7a0-9cd2-44da-81e7ff410e9b/mzaf_17354124185252730602.plus.aac.p.m4a"
  },
  {
    id: "8",
    title: "Oya lélé",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934028",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/91/b3/37/91b33755-fa3c-c6de-8f44-ec989830eaa7/mzaf_9847138731320062604.plus.aac.p.m4a"
  },
  {
    id: "9",
    title: "De 3 biggetjes",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934043",
    artworkUrl: "https://i.postimg.cc/1zvmZFgx/K3-biggetjes.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/51/11/2d/51112d7d-30bd-c266-8c36-b78714708950/mzaf_15859410871086882934.plus.aac.p.m4a"
  },
  {
    id: "10",
    title: "Liefdeskapitein",
    artist: "K3",
    year: 2004,
    appleAlbumId: "902174882",
    appleTrackId: "902177884",
    artworkUrl: "https://i.postimg.cc/fRx0cxv4/K3-de-wereld-rond.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e7/45/76/e74576b8-aae6-8d06-44de-5de17d48f81b/mzaf_10282456131810688202.plus.aac.p.m4a"
  },
  {
    id: "11",
    title: "Kuma He",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124682",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/8a/38/b2/8a38b2a7-915a-27a1-1efb-d2404cf603c8/mzaf_14358276811153750466.plus.aac.p.m4a"
  },
  {
    id: "12",
    title: "Ya Ya Yippee",
    artist: "K3",
    year: 2006,
    appleAlbumId: "902126050",
    appleTrackId: "902126110",
    artworkUrl: "https://i.postimg.cc/XJg7DFnP/Ya-Ya-Yippee-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/4e/37/76/4e3776b7-3ca9-38c6-acb0-7c45133e711e/mzaf_15064339175818106073.plus.aac.p.m4a"
  },
  {
    id: "13",
    title: "Kusjesdag",
    artist: "K3",
    year: 2007,
    appleAlbumId: "902177414",
    appleTrackId: "902177497",
    artworkUrl: "https://i.postimg.cc/BvMVYQd0/Kusjes-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/06/6a/5b/066a5b97-2d57-2958-2b61-517d920a4df2/mzaf_2642262976515957422.plus.aac.p.m4a"
  },
  {
    id: "14",
    title: "De revolutie",
    artist: "K3",
    year: 2008,
    appleAlbumId: "1829976357",
    appleTrackId: "1829976369",
    artworkUrl: "https://i.postimg.cc/htPDfhbm/K3-De-Revolutie.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5d/eb/76/5deb76df-4414-ecb5-201b-1c14ccaa60c4/mzaf_17110534135495388786.plus.aac.p.m4a"
  },
  {
    id: "15",
    title: "MaMaSé!",
    artist: "K3",
    year: 2009,
    appleAlbumId: "902031697",
    appleTrackId: "902031836",
    artworkUrl: "https://i.postimg.cc/GhdSCDdt/Mamase-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/cd/75/2e/cd752e3e-0a8f-6033-9009-5c77ffe20a4f/mzaf_5405084048076438612.plus.aac.p.m4a"
  },
  {
    id: "16",
    title: "Hallo K3",
    artist: "K3",
    year: 2010,
    appleAlbumId: "902119477",
    appleTrackId: "902119591",
    artworkUrl: "https://i.postimg.cc/hvcF632S/Eyo-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ba/b6/5d/bab65dfd-2f18-4dd0-1370-67cccace4642/mzaf_3337231324274043181.plus.aac.p.m4a"
  },
  {
    id: "17",
    title: "Alice in Wonderland",
    artist: "K3",
    year: 2011,
    appleAlbumId: "902116733",
    appleTrackId: "902116756",
    artworkUrl: "https://i.postimg.cc/5NQ5DNFy/Alice-in-wonderland.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e6/dc/ed/e6dcedfb-0e11-5be9-8ca7-f15cb7d902e6/mzaf_7617873672053074681.plus.aac.p.m4a"
  },
  {
    id: "18",
    title: "Eyo!",
    artist: "K3",
    year: 2011,
    appleAlbumId: "902119477",
    appleTrackId: "902119498",
    artworkUrl: "https://i.postimg.cc/hvcF632S/Eyo-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b1/50/a1/b150a144-a13c-fd9b-900d-57a9c54ac6c7/mzaf_15000259489043034725.plus.aac.p.m4a"
  },
  {
    id: "19",
    title: "Waar zijn die engeltjes",
    artist: "K3",
    year: 2012,
    appleAlbumId: "902120734",
    appleTrackId: "902120831",
    artworkUrl: "https://i.postimg.cc/Hk4MCJWT/Engeltjes-k3.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/f7/80/7c/f7807c85-b3de-273c-c0ae-de007c92f0e8/mzaf_17901984527705476969.plus.aac.p.m4a"
  },
  {
    id: "20",
    title: "Loko Le",
    artist: "K3",
    year: 2013,
    appleAlbumId: "901954957",
    appleTrackId: "901954983",
    artworkUrl: "https://i.postimg.cc/RVCq2vp0/Loko-le-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/7f/70/77/7f7077ef-a210-dc68-00e6-f7fc2f18d194/mzaf_5781477464238555748.plus.aac.p.m4a"
  },
  {
    id: "21",
    title: "Drums gaan boem",
    artist: "K3",
    year: 2014,
    appleAlbumId: "901954957",
    appleTrackId: "901955026",
    artworkUrl: "https://i.postimg.cc/RVCq2vp0/Loko-le-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f1/96/03/f1960341-0c7c-2369-2881-878df2917438/mzaf_16141970513018147342.plus.aac.p.m4a"
  },
  {
    id: "22",
    title: "10.000 luchtballonnen",
    artist: "K3",
    year: 2015,
    appleAlbumId: "1065524172",
    appleTrackId: "1065524289",
    artworkUrl: "https://i.postimg.cc/cLQjYNZR/10000luchtballonnen-album.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d3/ce/b7/d3ceb7fc-bd3d-2828-419f-d6d572eb83ff/mzaf_16455023974393237846.plus.aac.p.m4a"
  },
  {
    id: "23",
    title: "Leonardo",
    artist: "K3",
    year: 2000,
    appleAlbumId: "1829976753",
    appleTrackId: "1829977073",
    artworkUrl: "https://i.postimg.cc/7PJcx4F5/Alle-kleuren-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c9/03/5e/c9035e94-1517-b1de-8f40-12ccbfad5025/mzaf_8631830000107604503.plus.aac.p.m4a"
  },
  {
    id: "24",
    title: "Hippie Shake",
    artist: "K3",
    year: 2000,
    appleAlbumId: "1829976753",
    appleTrackId: "1829977070",
    artworkUrl: "https://i.postimg.cc/7PJcx4F5/Alle-kleuren-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9e/20/41/9e2041aa-ebaf-0fd9-45de-d51e358bfa46/mzaf_9047151032067740127.plus.aac.p.m4a"
  },
  {
    id: "25",
    title: "Yeke Yeke",
    artist: "K3",
    year: 1999,
    appleAlbumId: "902116903",
    appleTrackId: "902116905",
    artworkUrl: "https://i.postimg.cc/yYbzLnCF/Parels-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/38/19/d3/3819d397-99c4-27b9-60eb-1532d6f6a35c/mzaf_8585822415384820026.plus.aac.p.m4a"
  },
  {
    id: "26",
    title: "Papapa",
    artist: "K3",
    year: 2002,
    appleAlbumId: "1830060688",
    appleTrackId: "1830060694",
    artworkUrl: "https://i.postimg.cc/qq72vpRj/Verliefd-cover.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/38/5f/7a/385f7a17-e9ca-0135-53c7-fb6e5c410059/mzaf_7544467325511861489.plus.aac.p.m4a"
  },
  {
    id: "27",
    title: "Verliefd",
    artist: "K3",
    year: 2002,
    appleAlbumId: "1830060688",
    appleTrackId: "1830060706",
    artworkUrl: "https://i.postimg.cc/qq72vpRj/Verliefd-cover.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/60/02/af/6002af77-636e-af89-75fb-07397875d7f7/mzaf_13150314155920847247.plus.aac.p.m4a"
  },
  {
    id: "28",
    title: "Frans liedje",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934029",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/4c/25/48/4c254898-694b-7265-7f81-7d56b0ed985b/mzaf_16054511776605056983.plus.aac.p.m4a"
  },
  {
    id: "30",
    title: "Opa",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934031",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/3b/9f/39/3b9f3924-5bf4-ae2d-767f-a41bf507476e/mzaf_6813193518359143288.plus.aac.p.m4a"
  },
  {
    id: "31",
    title: "Hey hallo",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934033",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/18/c6/62/18c662f6-1978-3a4c-6a50-68de055e242c/mzaf_14500815396070583628.plus.aac.p.m4a"
  },
  {
    id: "32",
    title: "Borst vooruit",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124683",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/fa/0c/4d/fa0c4df7-2586-789a-55ee-9551a9b33ada/mzaf_3901261317699694329.plus.aac.p.m4a"
  },
  {
    id: "33",
    title: "Trouwen",
    artist: "K3",
    year: 2006,
    appleAlbumId: "902126050",
    appleTrackId: "902126126",
    artworkUrl: "https://i.postimg.cc/XJg7DFnP/Ya-Ya-Yippee-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/4a/55/32/4a5532e1-3949-79e8-138a-2444e92fbe68/mzaf_5293068833135855943.plus.aac.p.m4a"
  },
  {
    id: "34",
    title: "Dokter Dokter",
    artist: "K3",
    year: 2006,
    appleAlbumId: "902126050",
    appleTrackId: "902126113",
    artworkUrl: "https://i.postimg.cc/XJg7DFnP/Ya-Ya-Yippee-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/61/03/25/610325ae-5004-76e3-aa96-f1f6a3bf7d64/mzaf_1365506456662298250.plus.aac.p.m4a"
  },
  {
    id: "35",
    title: "Je hebt een vriend",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829977993",
    artworkUrl: "https://i.postimg.cc/TPRMwsr7/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/8f/4a/d78f4a3f-5068-b75b-534e-89e4d816ead7/mzaf_14675993984840266809.plus.aac.p.m4a"
  },
  {
    id: "36",
    title: "Mama's En Papa's",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829977468",
    artworkUrl: "https://i.postimg.cc/TPRMwsr7/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/01/5e/cb/015ecb43-01ec-8f6d-8bf7-196cca2aaaa3/mzaf_11523694774704019958.plus.aac.p.m4a"
  },
  {
    id: "37",
    title: "De politie",
    artist: "K3",
    year: 2009,
    appleAlbumId: "902031697",
    appleTrackId: "902031837",
    artworkUrl: "https://i.postimg.cc/GhdSCDdt/Mamase-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/89/da/f7/89daf763-c4e6-afba-9355-ec699e22542d/mzaf_13874161405201525571.plus.aac.p.m4a"
  },
  {
    id: "38",
    title: "Baby Come Back",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829977997",
    artworkUrl: "https://i.postimg.cc/TPRMwsr7/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/52/3e/5b/523e5b17-9550-c685-ea4a-12ebab15c9ac/mzaf_2936264442568559893.plus.aac.p.m4a"
  },
  {
    id: "39",
    title: "Parapluutje",
    artist: "K3",
    year: 2013,
    appleAlbumId: "902120734",
    appleTrackId: "902120834",
    artworkUrl: "https://i.postimg.cc/Hk4MCJWT/Engeltjes-k3.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/fe/65/d4/fe65d450-828b-e780-1cc3-b0fc30472324/mzaf_15673611425668516200.plus.aac.p.m4a"
  },
  {
    id: "40",
    title: "Zwaai Als Je Verliefd Bent",
    artist: "K3",
    year: 2012,
    appleAlbumId: "902120850",
    appleTrackId: "902120850",
    artworkUrl: "https://i.postimg.cc/Hk4MCJWT/Engeltjes-k3.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/df/97/90/df979064-f4e6-c71c-904f-790aa1a585bd/mzaf_17543291268295245063.plus.aac.p.m4a"
  },
  {
    id: "41",
    title: "K3 kan het",
    artist: "K3",
    year: 2014,
    appleAlbumId: "903077672",
    appleTrackId: "903077721",
    artworkUrl: "https://i.postimg.cc/8cNdqxxp/k3-kan-het.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/72/b3/fc/72b3fc5b-b899-8f3f-4b8a-f938ec4c710b/mzaf_16682231673913047035.plus.aac.p.m4a"
  },
  {
    id: "42",
    title: "Kusjessoldaten",
    artist: "K3",
    year: 2015,
    appleAlbumId: "1065524172",
    appleTrackId: "1065524416",
    artworkUrl: "https://i.postimg.cc/cLQjYNZR/10000luchtballonnen-album.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/cd/e5/b0/cde5b013-dc85-70b6-0568-ae5970018517/mzaf_4544054869885288457.plus.aac.p.m4a"
  },
  {
    id: "43",
    title: "Jodelee",
    artist: "K3",
    year: 2015,
    appleAlbumId: "1065524172",
    appleTrackId: "1065524421",
    artworkUrl: "https://i.postimg.cc/cLQjYNZR/10000luchtballonnen-album.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e5/bb/0c/e5bb0c96-d2c7-f19d-5dab-87bd4a5b3b4f/mzaf_7618577434101378068.plus.aac.p.m4a"
  },
  {
    id: "44",
    title: "Als het binnenregent",
    artist: "K3",
    year: 2015,
    appleAlbumId: "1065524172",
    appleTrackId: "1065524418",
    artworkUrl: "https://i.postimg.cc/cLQjYNZR/10000luchtballonnen-album.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/01/45/c5/0145c53c-503d-56fa-903e-0e7dc19a6d97/mzaf_11300200894801360975.plus.aac.p.m4a"
  },
  {
    id: "45",
    title: "Handjes draaien",
    artist: "K3",
    year: 2010,
    appleAlbumId: "902031697",
    appleTrackId: "902031838",
    artworkUrl: "https://i.postimg.cc/GhdSCDdt/Mamase-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/f6/c2/6e/f6c26e83-449e-9e6a-e5df-5b98a991ef8d/mzaf_12735028952539053522.plus.aac.p.m4a"
  },
  {
    id: "46",
    title: "I love you baby",
    artist: "K3",
    year: 1999,
    appleAlbumId: "902116903",
    appleTrackId: "902116977",
    artworkUrl: "https://i.postimg.cc/yYbzLnCF/Parels-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/9a/04/1b/9a041bab-9fce-1d6d-89e0-184db9a1651a/mzaf_488293131927178301.plus.aac.p.m4a"
  },
  {
    id: "47",
    title: "Wat ik wil",
    artist: "K3",
    year: 1998,
    appleAlbumId: "902116903",
    appleTrackId: "902116906",
    artworkUrl: "https://i.postimg.cc/yYbzLnCF/Parels-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/17/69/c2/1769c28b-04ca-7210-0b5b-c4374a26bdbd/mzaf_4235903011329805088.plus.aac.p.m4a"
  },
  {
    id: "48",
    title: "Parels",
    artist: "K3",
    year: 1999,
    appleAlbumId: "902116903",
    appleTrackId: "902116976",
    artworkUrl: "https://i.postimg.cc/yYbzLnCF/Parels-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/c9/66/4d/c9664df1-7940-a22e-a7e4-35ed20bb2f30/mzaf_18067577905479679368.plus.aac.p.m4a"
  },
  {
    id: "50",
    title: "Mr. de President",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934039",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/3b/d7/00/3bd7008b-3191-a82a-4f2e-79dc7394c047/mzaf_13879440069899600657.plus.aac.p.m4a"
  },
  {
    id: "51",
    title: "Amor",
    artist: "K3",
    year: 2003,
    appleAlbumId: "902123106",
    appleTrackId: "902123322",
    artworkUrl: "https://i.postimg.cc/1zvmZFgx/K3-biggetjes.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/72/90/f8/7290f802-73b5-3b55-2d54-c3601cbf5dde/mzaf_7469100218452022363.plus.aac.p.m4a"
  },
  {
    id: "52",
    title: "Prinses",
    artist: "K3",
    year: 2007,
    appleAlbumId: "902177414",
    appleTrackId: "902177508",
    artworkUrl: "https://i.postimg.cc/BvMVYQd0/Kusjes-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/af/cf/82/afcf8233-025f-56a6-206d-78f888cc65bd/mzaf_852329141891225615.plus.aac.p.m4a"
  },
  {
    id: "53",
    title: "Superhero",
    artist: "K3",
    year: 2004,
    appleAlbumId: "902174882",
    appleTrackId: "902178169",
    artworkUrl: "https://i.postimg.cc/fRx0cxv4/K3-de-wereld-rond.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e2/4b/74/e24b743c-76a5-1cda-a216-5336d1b7fd6c/mzaf_7119645462677278889.plus.aac.p.m4a"
  },
  {
    id: "54",
    title: "De wereld van K3",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934026",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/a1/94/67/a194675a-848a-006f-e718-df70b8583e2d/mzaf_2513037959142273831.plus.aac.p.m4a"
  },
  {
    id: "55",
    title: "Yippee Yippee",
    artist: "K3",
    year: 2000,
    appleAlbumId: "1829976753",
    appleTrackId: "1829977072",
    artworkUrl: "https://i.postimg.cc/7PJcx4F5/Alle-kleuren-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/78/54/d7785470-46bc-980e-3959-34241a2e6b44/mzaf_18012082448227440500.plus.aac.p.m4a"
  },
  {
    id: "56",
    title: "Zou Er Iemand Zijn Op Mars",
    artist: "K3",
    year: 2004,
    appleAlbumId: "902174882",
    appleTrackId: "902177892",
    artworkUrl: "https://i.postimg.cc/fRx0cxv4/K3-de-wereld-rond.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c2/70/3b/c2703b1d-efee-d358-6def-e35053b7b983/mzaf_7202280446351334707.plus.aac.p.m4a"
  },
  {
    id: "57",
    title: "Shakalaka",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124684",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/d9/ed/96/d9ed968d-967d-0077-a4ad-e8d527bcddb1/mzaf_7014313543869983591.plus.aac.p.m4a"
  },
  {
    id: "58",
    title: "Eerste Kus",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124688",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/f5/d8/41/f5d841f3-b3e8-cdf4-4dfe-5f2a145a6e3a/mzaf_6440549385663967603.plus.aac.p.m4a"
  },
  {
    id: "59",
    title: "Lawine",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124689",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/fa/9f/26/fa9f263d-8d90-3ec0-7bd2-23acce264be6/mzaf_16332157127277294778.plus.aac.p.m4a"
  },
  {
    id: "60",
    title: "Leukste Van Het Land",
    artist: "K3",
    year: 2009,
    appleAlbumId: "902031697",
    appleTrackId: "902031844",
    artworkUrl: "https://i.postimg.cc/GhdSCDdt/Mamase-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/29/6e/03/296e03d8-2e7e-973c-26b3-8aa7f83b6d44/mzaf_6035367913112321625.plus.aac.p.m4a"
  },
  {
    id: "61",
    title: "Lollypopland",
    artist: "K3",
    year: 2009,
    appleAlbumId: "902031697",
    appleTrackId: "902031845",
    artworkUrl: "https://i.postimg.cc/GhdSCDdt/Mamase-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d9/95/87/d9958707-ec90-831c-d217-244d04589449/mzaf_16372876047487050086.plus.aac.p.m4a"
  },
  {
    id: "62",
    title: "Ster",
    artist: "K3",
    year: 2009,
    appleAlbumId: "902031697",
    appleTrackId: "902031857",
    artworkUrl: "https://i.postimg.cc/GhdSCDdt/Mamase-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/e4/9d/1b/e49d1b99-c75f-63d5-8abb-7c303e6673b0/mzaf_2438210956692423830.plus.aac.p.m4a"
  },
  {
    id: "63",
    title: "Willem-Alexander",
    artist: "K3",
    year: 2011,
    appleAlbumId: "902119477",
    appleTrackId: "902119592",
    artworkUrl: "https://i.postimg.cc/hvcF632S/Eyo-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/ed/2b/5c/ed2b5c8e-5522-b648-86fe-b502cf3f38e7/mzaf_11489572162903824509.plus.aac.p.m4a"
  },
  {
    id: "64",
    title: "K3-Airlines",
    artist: "K3",
    year: 2011,
    appleAlbumId: "902119477",
    appleTrackId: "902119594",
    artworkUrl: "https://i.postimg.cc/hvcF632S/Eyo-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/15/73/08/15730837-e425-f4c9-e387-437772975733/mzaf_3125683483748915472.plus.aac.p.m4a"
  },
  {
    id: "65",
    title: "K3 Loves You",
    artist: "K3",
    year: 2015,
    appleAlbumId: "981105475",
    appleTrackId: "981105480",
    artworkUrl: "https://i.postimg.cc/CMPcfx8L/k3-loves-you.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/67/18/4f/67184f2a-3f64-aede-059c-c246725ccc7b/mzaf_13806624581249004121.plus.aac.p.m4a"
  },
  {
    id: "66",
    title: "Etiquetterap",
    artist: "K3",
    year: 2006,
    appleAlbumId: "1829976132",
    appleTrackId: "1829976340",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/cc/55/f5cc5568-5599-d8bf-a31c-d4f2db84dfa2/5051083227285_cover.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e6/48/a4/e648a4a7-ff9d-eae2-f3d5-c3c378c65685/mzaf_17178191373682483027.plus.aac.p.m4a"
  },
  {
    id: "67",
    title: "Meisje In De Spiegel",
    artist: "K3",
    year: 2006,
    appleAlbumId: "1829976132",
    appleTrackId: "1829976490",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f5/cc/55/f5cc5568-5599-d8bf-a31c-d4f2db84dfa2/5051083227285_cover.jpg/600x600bb.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c6/4e/3f/c64e3fdd-01d6-7d06-d9ee-0a7ad8805e88/mzaf_13357205675303587572.plus.aac.p.m4a"
  },
  {
    id: "68",
    title: "Bij Ons Thuis",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934030",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/bc/d9/a1/bcd9a121-c566-8167-bb28-a4f586cf958d/mzaf_3373154940689543115.plus.aac.p.m4a"
  },
  {
    id: "69",
    title: "Torenhoog",
    artist: "K3",
    year: 2003,
    appleAlbumId: "315934024",
    appleTrackId: "315934038",
    artworkUrl: "https://i.postimg.cc/2S3dMRVN/Oya-lele-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/b9/66/d5/b966d59f-71b5-eecf-972e-971b9ce2536a/mzaf_7014772492324502572.plus.aac.p.m4a"
  },
  {
    id: "70",
    title: "Zonnestraaltje",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124687",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/74/8d/f2/748df2ee-5000-1dab-910a-d4366eff98ec/mzaf_5281562449741465177.plus.aac.p.m4a"
  },
  {
    id: "71",
    title: "Antwoordapparaat",
    artist: "K3",
    year: 2005,
    appleAlbumId: "902124576",
    appleTrackId: "902124685",
    artworkUrl: "https://i.postimg.cc/X7JtTFVV/Kuma-He.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/5a/84/6f/5a846fc4-7505-8c47-b10d-e5fbc19fd141/mzaf_6805358918048196551.plus.aac.p.m4a"
  },
  {
    id: "72",
    title: "Ware Liefde",
    artist: "K3",
    year: 2007,
    appleAlbumId: "902177414",
    appleTrackId: "902177510",
    artworkUrl: "https://i.postimg.cc/BvMVYQd0/Kusjes-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/92/c4/c1/92c4c18f-52d3-5401-12eb-f8832420dd7e/mzaf_1647598906554160090.plus.aac.p.m4a"
  },
  {
    id: "73",
    title: "Ali Baba",
    artist: "K3",
    year: 2001,
    appleAlbumId: "1829977465",
    appleTrackId: "1829977474",
    artworkUrl: "https://i.postimg.cc/3wC466nN/teleromeo-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/7f/a8/fe7fa8bd-3079-2902-c7a2-b335c6d1e9ed/mzaf_10476721623341896926.plus.aac.p.m4a"
  },
  {
    id: "74",
    title: "Sms",
    artist: "K3",
    year: 2002,
    appleAlbumId: "1830060688",
    appleTrackId: "1830060697",
    artworkUrl: "https://i.postimg.cc/LsX5CXYT/Verliefd-cover.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c0/99/30/c0993083-21c5-4cca-c755-ee4539452030/mzaf_11438883691273904246.plus.aac.p.m4a"
  },
  {
    id: "75",
    title: "Eeuwig En Altijd",
    artist: "K3",
    year: 2002,
    appleAlbumId: "1830060688",
    appleTrackId: "1830061584",
    artworkUrl: "https://i.postimg.cc/LsX5CXYT/Verliefd-cover.webp",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/06/d9/68/06d96807-90e5-143f-1f9e-3e25dde166cc/mzaf_16712172231860692155.plus.aac.p.m4a"
  },
  {
    id: "76",
    title: "Vliegen Als Een Vogel",
    artist: "K3",
    year: 2007,
    appleAlbumId: "902177414",
    appleTrackId: "902177509",
    artworkUrl: "https://i.postimg.cc/SKyCykXr/Kusjes-cover.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/f2/4f/e1/f24fe136-f234-5a13-761c-7add3cd597cf/mzaf_16492375254654111983.plus.aac.p.m4a"
  },
  {
    id: "77",
    title: "Beroemd",
    artist: "K3",
    year: 2011,
    appleAlbumId: "902119477",
    appleTrackId: "902119595",
    artworkUrl: "https://i.postimg.cc/1XpDmtKY/Eyo-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/b2/cf/5d/b2cf5d94-5332-c253-1bdd-b7b32f280e8a/mzaf_18364030236232064414.plus.aac.p.m4a"
  },
  {
    id: "78",
    title: "Meiden Van De Brandweer",
    artist: "K3",
    year: 2011,
    appleAlbumId: "902119477",
    appleTrackId: "902119596",
    artworkUrl: "https://i.postimg.cc/1XpDmtKY/Eyo-k3.jpg",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/0d/02/bb/0d02bb97-1ec6-0342-b05c-509b7f1e1887/mzaf_17377553401442163176.plus.aac.p.m4a"
  }
];


