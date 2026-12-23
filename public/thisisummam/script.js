(() => {
  if (window.__ummamStarted) return;
  window.__ummamStarted = true;

  const STR = {
    id: {
      hint: "Ketuk buku untuk melihat fakta unik",
      next: "Lihat Fakta Unik Selanjutnya",
      share: "Bagikan",
      shareFact: "Bagikan fakta ini",
      shareDone: "Gambar disimpan & caption disalin",
      shareError: "Gagal membuat gambar. Coba lagi.",
      preparing: "Menyiapkan fakta unik...",
      translating: "Menerjemahkan...",
      theme: "Ganti tema",
      lang: "Bahasa",
      error: "Fakta tidak dapat dimuat.",
      empty: "Tidak ada fakta yang ditemukan.",
      whoPrefix: "Siapa ",
      whatPrefix: "Apa Itu ",
      lookupSuffix: "?",
      history: "Riwayat",
      historyTitle: "Riwayat Fakta",
      historyBack: "Kembali",
      historyClear: "Hapus Semua",
      historyClearConfirm: "Yakin Hapus?",
      historySearch: "Cari fakta yang pernah dibaca...",
      historyEmpty: "Belum ada fakta yang dibaca. Ketuk buku untuk memulai!",
      historyNoMatch: "Tidak ada fakta yang cocok dengan pencarianmu.",
      historyRemoveItem: "Hapus dari riwayat",
      historyCountSuffix: "fakta sudah dibaca"
    },
    en: {
      hint: "Tap the book to discover a fun fact",
      next: "Discover the Next Fun Fact",
      share: "Share",
      shareFact: "Share this fact",
      shareDone: "Image saved & caption copied",
      shareError: "Could not create image. Try again.",
      preparing: "Preparing your next fun fact...",
      translating: "Translating...",
      theme: "Toggle theme",
      lang: "Language",
      error: "Facts could not be loaded.",
      empty: "No facts were found.",
      whoPrefix: "Who is ",
      whatPrefix: "What is ",
      lookupSuffix: "?",
      history: "History",
      historyTitle: "Fact History",
      historyBack: "Back",
      historyClear: "Clear All",
      historyClearConfirm: "Confirm Clear?",
      historySearch: "Search read facts...",
      historyEmpty: "No facts read yet. Tap the book to start!",
      historyNoMatch: "No facts match your search.",
      historyRemoveItem: "Remove from history",
      historyCountSuffix: "facts read"
    }
  };

  const KEY_THEME = "thisisummam.theme";
  const KEY_LANG = "thisisummam.lang";
  const KEY_BAG = "thisisummam.bag";
  const KEY_ID_CACHE = "thisisummam.id_cache";
  const KEY_HISTORY = "thisisummam.history";
  const MAX_HISTORY = 200;
  const OPEN_MS = 1150;
  const CLOSE_MS = 1150;
  const FALL_MS = 1320;
  const MAX_CACHE = 400;
  const SHARE_URL = "https://thisisummam.vercel.app/funfacts/";
  const FACT_ENTITIES = {"idAnimals":{"Aardvark":"Aardvark","Aardwolf":"Aardwolf","African Wild Dog":"Anjing Liar Afrika","Alligator":"Aligator","Alpaca":"Alpaka","American Badger":"Musang Amerika","Anaconda":"Anakonda","Andalusian Horse":"Kuda Andalusia","Ant":"Semut","Anteater":"Trenggiling","Antelope":"Antelop","Arctic Fox":"Rubah Arktik","Armadillo":"Armadillo","Atlantic Wolffish":"Ikan Serigala Atlantik","Australian Box Jellyfish":"Ubur-ubur Kotak Australia","Axolotl":"Axolotl","Aye-aye":"Aye-aye","Babirusa":"Babirusa","Baboon":"Babun","Badger":"Musang Badger","Bald Eagle":"Elang Botak","Barracuda":"Barakuda","Bat":"Kelelawar","Bat-Eared Fox":"Rubah Telinga Kelelawar","Beaver":"Berang-berang","Bee":"Lebah","Beluga Whale":"Paus Beluga","Binturong":"Binturong","Bison":"Bison","Black Bear":"Beruang Hitam","Black Mamba":"Mamba Hitam","Blanket Octopus":"Gurita Selimut","Blue Whale":"Paus Biru","Blue-Footed Booby":"Angsa Batu Kaki Biru","Blue-Tongued Skink":"Kadal Lidah Biru","Bonobo":"Bonobo","Buffalo":"Kerbau","Bumblebee Bat":"Kelelawar Lebah","Caiman":"Kaiman","Camel":"Unta","Cape Buffalo":"Kerbau Afrika","Capybara":"Kapibara","Caracal":"Karakal","Caribou":"Karibu","Cat":"Kucing","Cheetah":"Cheetah","Chimpanzee":"Simpanse","Chinchilla":"Chinchilla","Clouded Leopard":"Macan Dahan","Coati":"Koati","Cockroach":"Kecoak","Coconut Crab":"Kepiting Kelapa","Colossal Squid":"Cumi-cumi Kolosal","Common Cobra":"Kobra","Cougar":"Puma","Cow":"Sapi","Coyote":"Koyote","Crocodile":"Buaya","Crow":"Gagak","Degu":"Degu","Dementor Wasp":"Tawon Dementor","Dingo":"Dingo","Dog":"Anjing","Dolphin":"Lumba-lumba","Donkey":"Keledai","Duck":"Bebek","Dugong":"Dugong","Eagle":"Elang","Earthworm":"Cacing Tanah","Echidna":"Ekidna","Electric Eel":"Belut Listrik","Elephant":"Gajah","Elk":"Rusa Elk","Emu":"Emu","Fainting Goat":"Kambing Pingsan","Fennec Fox":"Rubah Fennec","Ferret":"Musang Ferret","Flamingo":"Flamingo","Flying Fish":"Ikan Terbang","Flying Snake":"Ular Terbang","Fossa":"Fossa","Fox":"Rubah","Frog":"Katak","Gazelle":"Gazel","Gecko":"Tokek","Gerenuk":"Gerenuk","Giant African Millipede":"Kaki Seribu Raksasa Afrika","Giant Anteater":"Pemakan Semut Raksasa","Giant Centipede":"Lipan Raksasa","Giant Forest Scorpion":"Kalajengking Hutan Raksasa","Giant Fossa":"Fossa Raksasa","Giant Hornet":"Lebah Raksasa Asia","Giant Panda":"Panda Raksasa","Giant Squid":"Cumi-cumi Raksasa","Giraffe":"Jerapah","Goat":"Kambing","Golden Retriever":"Golden Retriever","Goliath Beetle":"Kumbang Goliat","Gorilla":"Gorila","Great White Shark":"Hiu Putih Besar","Green Anaconda":"Anakonda Hijau","Greenland Shark":"Hiu Greenland","Grizzly Bear":"Beruang Grizzly","Groundhog":"Marmot Tanah","Guinea Pig":"Marmot","Hammer-Headed Bat":"Kelelawar Kepala Martil","Hammerhead Shark":"Hiu Martil","Hamster":"Hamster","Harpy Eagle":"Elang Harpy","Hedgehog":"Landak Mini","Helmeted Hornbill":"Rangkong Gading","Hercules Beetle":"Kumbang Herkules","Hippopotamus":"Kuda Nil","Honey Badger":"Musang Madu","Horned Lizard":"Kadal Bertanduk","Horse":"Kuda","Hummingbird":"Burung Kolibri","Humpback Whale":"Paus Bungkuk","Hyena":"Hiena","Iguana":"Iguana","Impala":"Impala","Jaguar":"Jaguar","Jellyfish":"Ubur-ubur","Kangaroo":"Kanguru","Killer Whale":"Paus Orca","King Cobra":"King Kobra","Koala":"Koala","Komodo Dragon":"Komodo","Lemur":"Lemur","Leopard":"Macan Tutul","Lion":"Singa","Lizard":"Kadal","Llama":"Llama","Lobster":"Lobster","Lynx":"Lynx","Manatee":"Manatee","Manta Ray":"Pari Manta","Meerkat":"Meerkat","Mongoose":"Garangan","Monkey":"Monyet","Moose":"Rusa Besar","Mosquito":"Nyamuk","Naked Mole-Rat":"Tikus Mondok Telanjang","Narwhal":"Narwhal","Octopus":"Gurita","Opossum":"Opossum","Orangutan":"Orangutan","Ostrich":"Burung Unta","Otter":"Berang-berang","Owl":"Burung Hantu","Peacock":"Merak","Pelican":"Burung Pelikan","Penguin":"Penguin","Pig":"Babi","Platypus":"Platipus","Pocket Gopher":"Tikus Kantung","Polar Bear":"Beruang Kutub","Porcupine":"Landak","Praying Mantis":"Belalang Sembah","Rabbit":"Kelinci","Raccoon":"Rakun","Rattlesnake":"Ular Derik","Red Fox":"Rubah Merah","Red Panda":"Panda Merah","Reindeer":"Rusa Kutub","Rhinoceros":"Badak","River Otter":"Berang-berang Sungai","Scorpion":"Kalajengking","Sea Horse":"Kuda Laut","Sea Lion":"Singa Laut","Sea Otter":"Berang-berang Laut","Seal":"Anjing Laut","Serval":"Serval","Shark":"Hiu","Sheep":"Domba","Shrimp":"Udang","Silky Anteater":"Pemakan Semut Sutra","Skunk":"Sigung","Sloth":"Kungkang","Snail":"Siput","Snake":"Ular","Snow Leopard":"Macan Tutul Salju","Sperm Whale":"Paus Sperma","Spider":"Laba-laba","Squid":"Cumi-cumi","Squirrel":"Tupai","Starfish":"Bintang Laut","Sun Bear":"Beruang Madu","Swan":"Angsa","Tapir":"Tapir","Tarsier":"Tarsius","Tasmanian Devil":"Tasmanian Devil","Termite":"Rayap","Tiger":"Harimau","Toad":"Kodok","Tortoise":"Kura-kura Darat","Toucan":"Burung Tukan","Turkey":"Kalkun","Turtle":"Penyu","Vampire Bat":"Kelelawar Vampir","Vulture":"Burung Hering","Walrus":"Walrus","Wasp":"Tawon","Weasel":"Cerpelai","Whale":"Paus","Whale Shark":"Hiu Paus","Wildebeest":"Wildebeest","Wolf":"Serigala","Wolverine":"Wolverine","Wombat":"Wombat","Zebra":"Zebra"},"ranges":[[0,7,"Aardvark"],[8,11,"African Wild Dog"],[12,18,"Andalusian Horse"],[19,20,"Giant Anteater"],[21,21,"Anteater"],[22,22,"Giant Anteater"],[23,23,"Silky Anteater"],[24,24,"Anteater"],[25,25,"Giant Anteater"],[26,26,"Anteater"],[27,32,"Armadillo"],[33,33,"Baboon"],[34,34,"Monkey"],[35,40,"Baboon"],[41,46,"Badger"],[47,50,"Bat"],[51,51,"Vampire Bat"],[52,53,"Bat"],[54,54,"Eagle"],[55,55,"Bat"],[56,56,"Mosquito"],[57,57,"Bat"],[58,60,"Beaver"],[61,61,"Grizzly Bear"],[62,65,"Beaver"],[66,69,"Black Bear"],[70,70,"Polar Bear"],[71,72,"Black Bear"],[73,81,"Bonobo"],[82,83,"Bison"],[84,85,"Buffalo"],[86,86,"Bison"],[87,88,"Buffalo"],[89,90,"Bison"],[91,97,"Camel"],[98,98,"Cape Buffalo"],[99,99,"Buffalo"],[100,100,"Cape Buffalo"],[101,101,"Buffalo"],[102,105,"Cape Buffalo"],[106,111,"Caracal"],[112,119,"Cat"],[120,126,"Cheetah"],[127,134,"Chimpanzee"],[135,141,"Chinchilla"],[142,147,"Coati"],[148,154,"Cougar"],[155,155,"Coyote"],[156,156,"Badger"],[157,157,"Coyote"],[158,158,"Chinchilla"],[159,163,"Degu"],[164,171,"Dingo"],[172,179,"Dog"],[180,180,"Wolf"],[181,181,"Dolphin"],[182,182,"Killer Whale"],[183,186,"Dolphin"],[187,194,"Echidna"],[195,198,"Elephant"],[199,201,"Elk"],[202,202,"Cow"],[203,207,"Elk"],[208,208,"Fossa"],[209,210,"Lemur"],[211,213,"Fossa"],[214,214,"Red Fox"],[215,219,"Fox"],[220,223,"Giraffe"],[224,224,"Cow"],[225,227,"Giraffe"],[228,235,"Gorilla"],[236,241,"Grizzly Bear"],[242,248,"Groundhog"],[249,254,"Hamster"],[255,260,"Hedgehog"],[261,268,"Hippopotamus"],[269,271,"Honey Badger"],[272,272,"Badger"],[273,273,"Honey Badger"],[274,274,"Donkey"],[275,280,"Horse"],[281,284,"Hyena"],[285,291,"Jaguar"],[292,299,"Kangaroo"],[300,304,"Killer Whale"],[305,305,"Whale"],[306,307,"Killer Whale"],[308,315,"Koala"],[316,319,"Lemur"],[320,321,"Aye-aye"],[322,323,"Lemur"],[324,325,"Leopard"],[326,326,"Cheetah"],[327,333,"Leopard"],[334,335,"Lion"],[336,336,"Jaguar"],[337,338,"Cat"],[339,339,"Lion"],[340,345,"Llama"],[346,348,"Alpaca"],[349,353,"Manatee"],[354,354,"Elephant"],[355,357,"Manatee"],[358,364,"Meerkat"],[365,366,"Mongoose"],[367,367,"Meerkat"],[368,372,"Mongoose"],[373,378,"Monkey"],[379,386,"Moose"],[387,392,"Horse"],[393,396,"Giraffe"],[397,398,"Cow"],[399,399,"Fox"],[400,402,"Opossum"],[403,403,"Kangaroo"],[404,406,"Opossum"],[407,414,"Orangutan"],[415,415,"Otter"],[416,416,"River Otter"],[417,417,"Sea Otter"],[418,418,"Otter"],[419,422,"Sea Otter"],[423,423,"Otter"],[424,427,"Giant Panda"],[428,435,"Pig"],[436,442,"Polar Bear"],[443,450,"Porcupine"],[451,451,"Monkey"],[452,457,"Dog"],[458,466,"Rabbit"],[467,474,"Raccoon"],[475,475,"Caribou"],[476,477,"Reindeer"],[478,478,"Moose"],[479,479,"Reindeer"],[480,480,"Caribou"],[481,486,"Rhinoceros"],[487,487,"Horse"],[488,488,"Seal"],[489,489,"Cow"],[490,490,"Seal"],[491,491,"Elephant"],[492,493,"Seal"],[494,502,"Sea Lion"],[503,508,"Serval"],[509,509,"Lion"],[510,513,"Skunk"],[514,515,"Owl"],[516,516,"Bee"],[517,517,"Skunk"],[518,519,"Sloth"],[520,520,"Elephant"],[521,525,"Sloth"],[526,532,"Snow Leopard"],[533,538,"Squirrel"],[539,547,"Tarsier"],[548,552,"Tasmanian Devil"],[553,559,"Tiger"],[560,567,"Walrus"],[568,572,"Killer Whale"],[573,573,"Whale"],[574,580,"Wildebeest"],[581,587,"Wolf"],[588,588,"Moose"],[589,589,"Wolf"],[590,596,"Wolverine"],[597,597,"Wombat"],[598,598,"Koala"],[599,603,"Wombat"],[604,604,"Kangaroo"],[605,608,"Wombat"],[609,611,"Zebra"],[612,624,"Aardvark"],[625,628,"Aardwolf"],[629,629,"Termite"],[630,636,"Aardwolf"],[637,639,"Alligator"],[640,640,"Crocodile"],[641,659,"Alligator"],[660,667,"Goat"],[668,668,"Killer Whale"],[669,683,"Arctic Fox"],[684,697,"Armadillo"],[698,702,"Giant Hornet"],[703,703,"Bee"],[704,704,"Giant Hornet"],[705,706,"Bee"],[707,707,"Wasp"],[708,709,"Giant Hornet"],[710,737,"Atlantic Wolffish"],[738,738,"Snake"],[739,755,"Axolotl"],[756,768,"Aye-aye"],[769,783,"Babirusa"],[784,797,"Baboon"],[798,810,"Bald Eagle"],[811,811,"Eagle"],[812,812,"Bald Eagle"],[813,813,"Turkey"],[814,814,"Bald Eagle"],[815,836,"Barracuda"],[837,842,"Jellyfish"],[843,848,"Shark"],[849,852,"Bat-Eared Fox"],[853,853,"Hyena"],[854,860,"Bat-Eared Fox"],[861,866,"Vulture"],[867,867,"Tortoise"],[868,874,"Vulture"],[875,892,"Beaver"],[893,900,"Beluga Whale"],[901,903,"Whale"],[904,910,"Beluga Whale"],[911,914,"Rabbit"],[915,917,"Red Fox"],[918,922,"Binturong"],[923,923,"Cat"],[924,933,"Binturong"],[934,944,"Bison"],[945,954,"Rhinoceros"],[955,955,"Rattlesnake"],[956,956,"Spider"],[957,957,"Horse"],[958,970,"Spider"],[971,979,"Blanket Octopus"],[980,992,"Frog"],[993,1010,"Blue-Footed Booby"],[1011,1018,"Jellyfish"],[1019,1028,"Blue-Tongued Skink"],[1029,1051,"Blue Whale"],[1052,1059,"Whale"],[1060,1060,"Beluga Whale"],[1061,1061,"Whale"],[1062,1062,"Killer Whale"],[1063,1064,"Whale"],[1065,1071,"Australian Box Jellyfish"],[1072,1072,"Jellyfish"],[1073,1074,"Turtle"],[1075,1079,"Australian Box Jellyfish"],[1080,1085,"Ant"],[1086,1089,"Shark"],[1090,1090,"Crocodile"],[1091,1099,"Shark"],[1100,1101,"Alligator"],[1102,1114,"Caiman"],[1115,1134,"Camel"],[1135,1135,"Capybara"],[1136,1136,"Guinea Pig"],[1137,1146,"Capybara"],[1147,1163,"Caracal"],[1164,1183,"Cheetah"],[1184,1198,"Coati"],[1199,1219,"Coconut Crab"],[1220,1222,"Squid"],[1223,1234,"Colossal Squid"],[1235,1235,"Lemur"],[1236,1239,"Bat"],[1240,1245,"Squirrel"],[1246,1248,"Eagle"],[1249,1254,"Cougar"],[1255,1255,"Cheetah"],[1256,1257,"Cougar"],[1258,1261,"Crocodile"],[1262,1263,"Alligator"],[1264,1279,"Crocodile"],[1280,1289,"Bee"],[1290,1293,"Dementor Wasp"],[1294,1295,"Cockroach"],[1296,1296,"Dementor Wasp"],[1297,1333,"Dolphin"],[1334,1343,"Ant"],[1344,1345,"Dugong"],[1346,1346,"Cow"],[1347,1360,"Dugong"],[1361,1374,"Octopus"],[1375,1388,"Earthworm"],[1389,1405,"Echidna"],[1406,1417,"Snake"],[1418,1429,"Electric Eel"],[1430,1452,"Elephant"],[1453,1467,"Penguin"],[1468,1468,"Killer Whale"],[1469,1469,"Penguin"],[1470,1473,"Fainting Goat"],[1474,1474,"Goat"],[1475,1475,"Fainting Goat"],[1476,1476,"Goat"],[1477,1481,"Fainting Goat"],[1482,1482,"Goat"],[1483,1486,"Fainting Goat"],[1487,1495,"Goat"],[1496,1511,"Flamingo"],[1512,1521,"Flying Fish"],[1522,1526,"Fox"],[1527,1527,"Bat"],[1528,1536,"Fox"],[1537,1539,"Flying Snake"],[1540,1540,"Snake"],[1541,1552,"Flying Snake"],[1553,1557,"Squirrel"],[1558,1568,"Fossa"],[1569,1569,"Cat"],[1570,1574,"Fossa"],[1575,1575,"Giant Fossa"],[1576,1577,"Fossa"],[1578,1579,"Jellyfish"],[1580,1588,"Shark"],[1589,1589,"Antelope"],[1590,1608,"Gerenuk"],[1609,1609,"Shark"],[1610,1610,"Elephant"],[1611,1622,"Shark"],[1623,1632,"Giant African Millipede"],[1633,1633,"Giant Anteater"],[1634,1634,"Anteater"],[1635,1644,"Giant Anteater"],[1645,1655,"Giant Centipede"],[1656,1671,"Pig"],[1672,1672,"Baboon"],[1673,1680,"Giant Forest Scorpion"],[1681,1692,"Spider"],[1693,1718,"Giant Panda"],[1719,1728,"Giant Squid"],[1729,1737,"Sperm Whale"],[1738,1751,"Giraffe"],[1752,1763,"Shark"],[1764,1775,"Goliath Beetle"],[1776,1784,"Spider"],[1785,1785,"Praying Mantis"],[1786,1786,"Spider"],[1787,1798,"Tiger"],[1799,1799,"Crocodile"],[1800,1801,"Pocket Gopher"],[1802,1803,"Hamster"],[1804,1808,"Pocket Gopher"],[1809,1809,"Snake"],[1810,1811,"Pocket Gopher"],[1812,1834,"Gorilla"],[1835,1835,"Great White Shark"],[1836,1836,"Shark"],[1837,1848,"Great White Shark"],[1849,1850,"Shark"],[1851,1851,"Killer Whale"],[1852,1857,"Great White Shark"],[1858,1861,"Greenland Shark"],[1862,1862,"Polar Bear"],[1863,1866,"Greenland Shark"],[1867,1880,"Green Anaconda"],[1881,1898,"Grizzly Bear"],[1899,1899,"Wolf"],[1900,1902,"Grizzly Bear"],[1903,1909,"Pelican"],[1910,1910,"Shark"],[1911,1912,"Pelican"],[1913,1913,"Shark"],[1914,1924,"Hammerhead Shark"],[1925,1933,"Hammer-Headed Bat"],[1934,1943,"Harpy Eagle"],[1944,1954,"Hedgehog"],[1955,1955,"Earthworm"],[1956,1965,"Hedgehog"],[1966,1978,"Helmeted Hornbill"],[1979,1988,"Hercules Beetle"],[1989,1996,"Hippopotamus"]],"extra":{"1991":["p","Pablo Escobar"],"2000":["a","Bumblebee Bat"],"2002":["a","Narwhal"],"2006":["a","Penguin"],"2013":["a","Ant"],"2026":["p","John F. Kennedy"],"2033":["a","Cat"],"2035":["p","William Shakespeare"],"2037":["p","Dwight D. Eisenhower"],"2038":["a","Crocodile"],"2043":["a","Lobster"],"2044":["a","Cat"],"2047":["a","Cat"],"2049":["a","Octopus"],"2050":["a","Flamingo"],"2056":["a","Bee"],"2061":["a","Armadillo"],"2067":["a","Crow"],"2070":["a","Bumblebee Bat"],"2072":["a","Porcupine"],"2074":["a","Gorilla"],"2081":["a","Grizzly Bear"],"2087":["a","Giant Anteater"],"2089":["a","Giant Panda"],"2097":["p","Stephen Hawking"],"2103":["p","Richard Thomas"],"2106":["a","Giant Panda"],"2112":["p","Nikola Tesla"],"2116":["p","Shakira"],"2123":["a","Elephant"],"2126":["a","Spider"],"2131":["p","Stephen Hawking"],"2144":["a","Scorpion"],"2152":["a","Horse"],"2154":["a","Ostrich"],"2157":["p","Elvis Presley"],"2158":["a","Jellyfish"],"2159":["a","Common Cobra"],"2163":["p","Abraham Lincoln"],"2169":["p","Charles Osborne"],"2171":["a","Snail"],"2182":["a","Goat"],"2183":["a","Penguin"],"2189":["p","Pablo Picasso"],"2193":["a","Shrimp"],"2198":["a","Shrimp"],"2208":["a","Spider"],"2209":["a","Dolphin"],"2210":["p","Thomas Jefferson"],"2216":["a","Elephant"],"2218":["a","Horse"],"2219":["p","Marie Curie"],"2224":["a","Fox"],"2225":["p","William Shakespeare"],"2229":["a","Wolf"],"2234":["a","Turtle"],"2257":["a","Cat"],"2269":["a","Tiger"],"2277":["a","Lion"],"2279":["a","Cow"],"2280":["p","Napoleon Bonaparte"],"2281":["a","Camel"],"2287":["a","Mosquito"],"2293":["a","Elephant"],"2294":["a","Camel"],"2296":["a","Giraffe"],"2298":["a","Cat"],"2303":["a","Bat"],"2307":["a","Starfish"],"2315":["a","Cat"],"2318":["a","Crocodile"],"2322":["a","Cow"],"2323":["a","Opossum"],"2326":["p","Ronald Reagan"],"2328":["a","Cat"],"2329":["p","Albert Einstein"],"2340":["a","Pig"],"2344":["a","Cow"],"2346":["p","William Shakespeare"],"2348":["a","Spider"],"2349":["a","Frog"],"2351":["a","Horse"],"2353":["p","Wolfgang Amadeus Mozart"],"2365":["a","Donkey"],"2374":["a","Jellyfish"],"2375":["p","Leonardo da Vinci"],"2377":["a","Alligator"],"2378":["a","Cow"],"2384":["a","Polar Bear"],"2385":["a","Crow"],"2388":["p","Michael Jordan"],"2389":["p","Michael Jordan"],"2390":["a","Owl"],"2392":["p","Leonardo da Vinci"],"2396":["a","Duck"],"2399":["a","Dog"],"2401":["a","Alligator"],"2405":["a","Shark"],"2412":["a","Wombat"],"2416":["a","Shark"],"2420":["p","Cleopatra"],"2422":["a","Lobster"],"2424":["a","Crocodile"],"2426":["a","Polar Bear"],"2432":["a","Bee"],"2433":["a","Owl"],"2437":["a","Koala"],"2440":["a","Sea Horse"],"2441":["a","Hedgehog"],"2443":["a","Sloth"],"2450":["a","Dolphin"],"2452":["a","Platypus"],"2457":["a","Elephant"],"2460":["a","Penguin"],"2463":["a","Jellyfish"],"2467":["a","Cat"],"2470":["a","Shrimp"],"2475":["a","Hippopotamus"],"2477":["a","Giant Panda"],"2481":["a","Sea Otter"],"2484":["a","Bee"],"2490":["a","Kangaroo"],"2494":["a","Crow"],"2496":["a","Rhinoceros"],"2498":["a","Hummingbird"],"2500":["a","Baboon"],"2502":["a","Bee"],"2506":["a","Giraffe"],"2508":["a","Starfish"],"2510":["a","Mosquito"],"2512":["a","Turtle"],"2514":["a","Camel"],"2516":["a","Leopard"],"2518":["a","Owl"],"2520":["a","Shark"],"2522":["a","Shrimp"],"2530":["a","Flamingo"],"2532":["a","Peacock"],"2534":["a","Spider"],"2536":["a","Eagle"],"2538":["a","Ant"],"2542":["a","Penguin"],"2544":["a","Cat"],"2548":["a","Whale"],"2554":["a","Bat"],"2556":["a","Wolf"],"2558":["a","Snail"],"2562":["a","Hummingbird"],"2564":["a","Horse"],"2568":["a","Cow"],"2570":["a","Cheetah"],"2574":["a","Alligator"],"2576":["a","Elephant"],"2580":["a","Lion"],"2582":["a","Arctic Fox"],"2586":["a","Polar Bear"],"2588":["a","Monkey"],"2590":["a","Hummingbird"],"2594":["a","Sea Horse"],"2596":["a","Sheep"],"2600":["a","Ant"],"2602":["a","Turtle"],"2604":["a","Bee"],"2606":["a","Otter"],"2612":["a","Dolphin"],"2614":["a","Sloth"],"2616":["a","Penguin"],"2618":["a","Donkey"],"2620":["a","Seal"],"2622":["a","Jaguar"],"2624":["a","Otter"],"2626":["a","Axolotl"],"2628":["a","Meerkat"],"2630":["a","Flamingo"],"2632":["a","Kangaroo"],"2634":["a","Peacock"],"2636":["a","Zebra"],"2640":["a","Giraffe"],"2642":["a","Penguin"],"2644":["a","Hippopotamus"],"2646":["a","Hummingbird"],"2648":["a","Crocodile"],"2650":["a","Chimpanzee"],"2652":["a","Alligator"],"2654":["a","Electric Eel"],"2656":["a","Lemur"],"2660":["a","Raccoon"],"2664":["a","Squirrel"],"2666":["a","Shrimp"],"2668":["a","Fox"],"2670":["a","Ant"],"2672":["a","Bat"],"2678":["a","Vampire Bat"],"2684":["a","Rabbit"],"2686":["a","Ant"],"2688":["a","Opossum"],"2692":["a","Armadillo"],"2696":["a","Skunk"],"2703":["a","Badger"],"2707":["a","Otter"],"2711":["a","Ferret"],"2715":["a","Weasel"],"2723":["a","Hedgehog"],"2731":["a","Chinchilla"],"2735":["a","Guinea Pig"],"2739":["a","Hamster"],"2743":["a","Capybara"],"2747":["a","Dog"],"2755":["a","Groundhog"],"2758":["a","Bee"],"2759":["a","Beaver"],"2762":["a","Monkey"],"2790":["a","Bee"],"2794":["a","Spider"],"2798":["a","Tiger"],"2802":["a","Elephant"],"2807":["a","Wolverine"],"2814":["a","Cat"],"2823":["a","Otter"],"2827":["a","Seal"],"2831":["a","Walrus"],"2835":["a","Manatee"],"2838":["a","Duck"],"2839":["a","Dugong"],"2842":["a","Narwhal"],"2846":["a","Beluga Whale"],"2849":["a","Lizard"],"2850":["a","Sperm Whale"],"2854":["a","Killer Whale"],"2857":["a","Donkey"],"2858":["a","Blue Whale"],"2862":["a","Whale"],"2866":["a","Humpback Whale"],"2870":["a","Whale"],"2873":["a","Bee"],"2874":["a","Whale"],"2876":["a","Bee"],"2877":["a","Whale"],"2881":["a","Whale"],"2883":["a","Goat"],"2885":["a","Whale"],"2889":["a","Whale"],"2892":["a","Swan"],"2893":["a","Dolphin"],"2901":["a","Whale"],"2905":["a","Dolphin"],"2909":["a","Dolphin"],"2913":["a","Dolphin"],"2917":["a","Dolphin"],"2921":["a","Dolphin"],"2925":["a","Dolphin"],"2929":["a","Dolphin"],"2933":["a","Dolphin"],"2937":["a","Dolphin"],"2941":["a","Dolphin"],"2945":["a","Dolphin"],"2949":["a","Dolphin"],"2960":["a","Crow"],"2962":["a","Blue Whale"],"2967":["a","Sperm Whale"],"2968":["a","Hippopotamus"],"2971":["a","Tiger"],"2975":["a","Jellyfish"],"2978":["a","Owl"],"2981":["a","Squirrel"],"2988":["a","Peacock"],"2991":["a","Flamingo"],"2994":["a","Leopard"],"2997":["a","Cat"],"3004":["a","Shark"],"3005":["p","Adolf Hitler"],"3011":["a","Pig"],"3020":["p","Albert Einstein"],"3021":["a","Penguin"],"3022":["a","Octopus"],"3030":["a","Vampire Bat"],"3032":["p","Vincent van Gogh"],"3038":["p","Albert Einstein"],"3042":["a","Elephant"],"3050":["p","Wolfgang Amadeus Mozart"],"3052":["p","Abraham Lincoln"],"3057":["p","Peter the Great"],"3072":["a","Cow"],"3073":["a","Squid"],"3078":["a","Dolphin"],"3080":["a","Killer Whale"],"3100":["p","Charlie Chaplin"],"3101":["p","John F. Kennedy"],"3104":["a","Turkey"],"3105":["a","Bee"],"3112":["p","Thomas Edison"],"3118":["a","Spider"],"3131":["a","Frog"],"3139":["p","Bill Gates"],"3143":["p","George Lucas"],"3151":["a","Lion"],"3154":["a","Cow"],"3157":["a","Goat"],"3161":["p","Michael Jackson"],"3164":["a","Hamster"],"3172":["a","Bat"],"3174":["p","Tiger Woods"],"3178":["p","Michelangelo"],"3182":["a","Polar Bear"],"3186":["p","Elvis Presley"],"3188":["p","Queen Elizabeth II"],"3195":["a","Dog"],"3202":["p","Abraham Lincoln"],"3211":["p","Theodore Roosevelt"],"3217":["p","Winston Churchill"],"3222":["a","Ostrich"],"3223":["a","Tiger"],"3231":["p","John Lennon"],"3236":["a","Monkey"],"3242":["a","Horse"],"3247":["a","Cow"],"3250":["a","Frog"],"3260":["a","Lion"],"3273":["a","Dog"],"3274":["p","Charles Osborne"],"3275":["p","Albert Einstein"],"3282":["a","Skunk"],"3286":["a","Rabbit"],"3293":["a","Rabbit"],"3302":["a","Turkey"],"3309":["a","Alligator"],"3311":["p","Thomas Edison"],"3324":["a","Monkey"],"3332":["p","Marilyn Monroe"],"3333":["p","Vincent van Gogh"],"3356":["p","Pierre Parrant"],"3371":["a","Horse"],"3375":["a","Grizzly Bear"],"3377":["a","Dog"],"3379":["a","Eagle"],"3380":["a","Elephant"],"3381":["a","Electric Eel"],"3386":["a","Octopus"],"3392":["a","Polar Bear"],"3394":["p","Benjamin Franklin"],"3398":["p","Wayne Gretzky"],"3401":["a","Crocodile"],"3408":["a","Camel"],"3411":["a","Camel"],"3415":["a","Iguana"],"3422":["p","Adolf Hitler"],"3440":["p","Ronald Reagan"],"3445":["a","Kangaroo"],"3451":["p","Buzz Aldrin"],"3460":["p","George Washington"],"3464":["p","Adolf Hitler"],"3480":["p","John D. Rockefeller"],"3484":["a","Whale"],"3501":["a","Cat"]}};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const body = document.body;
  const book = document.getElementById("book");
  const rig = document.getElementById("rig");
  const hint = document.getElementById("hint");
  const next = document.getElementById("next");
  const factEl = document.getElementById("fact");
  const sheet = document.getElementById("sheet");
  const live = document.getElementById("live");
  const themeBtn = document.getElementById("theme");
  const langGroup = document.querySelector(".lang");
  const hinge = document.getElementById("hinge");
  const cast = document.querySelector(".cast");
  const shareBtn = document.getElementById("share");
  const shareTextEl = document.getElementById("share-text");
  const shareNoteEl = document.getElementById("share-note");
  const googleBtn = document.getElementById("google-lookup");
  const googleBtnText = document.getElementById("google-lookup-text");
  const historyToggleBtn = document.getElementById("history-toggle");
  const historyToggleLabel = document.getElementById("history-toggle-label");
  const historyBadge = document.getElementById("history-badge");
  const historyView = document.getElementById("history-view");
  const historyTitleEl = document.getElementById("history-view-title");
  const historyCountEl = document.getElementById("history-count");
  const historyClearBtn = document.getElementById("history-clear");
  const historyClearText = document.getElementById("history-clear-text");
  const historyBackBtn = document.getElementById("history-back");
  const historyBackText = document.getElementById("history-back-text");
  const historySearchWrap = document.getElementById("history-search-wrap");
  const historySearchInput = document.getElementById("history-search");
  const historyListWrap = document.getElementById("history-list-wrap");

  if (!book || !rig || !hint || !next || !factEl || !sheet) return;

  const base = (document.currentScript && document.currentScript.src)
    ? document.currentScript.src.replace(/[^/]*$/, "")
    : new URL("thisisummam/", location.href).href;

  const clickSnd = audio(base + "click.mp3", 0.4);
  const openSnd = audio(base + "open.mp3", 0.55);
  const hoverSnd = audio(base + "hover.mp3", 0.45);

  const storedTheme = stored(KEY_THEME);
  const storedLang = stored(KEY_LANG);
  let lang = storedLang === "en" || storedLang === "id" ? storedLang : (root.lang === "en" ? "en" : "id");
  let theme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : (root.dataset.theme === "light" || root.classList.contains("light") ? "light" : "dark");

  // Tiap item: { en: string, id: string | null }
  let facts = [];
  let bag = null;
  let ready = false;
  let phase = "falling";
  let timer = 0;
  let token = 0;
  let currentIndex = -1;
  let currentText = "";
  let shareResetTimer = 0;
  let sharing = false;
  let renderSeq = 0;
  let idCache = readCache();
  let history = readHistory();
  let historyOpen = false;
  let historyConfirmClear = false;
  let historyConfirmTimer = 0;
  const inflight = new Map();

  applyTheme(theme, false);
  applyLang(lang, false);
  if (reduced) {
    phase = "closed";
    rig.classList.add("landed");
  } else {
    window.setTimeout(land, FALL_MS);
    rig.addEventListener("animationend", (event) => {
      if (event.target === rig && event.animationName === "drop") land();
    });
  }

  book.addEventListener("click", openBook);
  book.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBook();
    }
  });
  book.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || phase !== "closed" || reduced) return;
    rig.classList.add("is-hovered");
    play(hoverSnd);
  });

  book.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || phase !== "closed" || reduced) return;
    const rect = book.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rig.style.setProperty("--tilt-x", `${(18 - ny * 14).toFixed(2)}deg`);
    rig.style.setProperty("--tilt-y", `${(-22 + nx * 18).toFixed(2)}deg`);
  });

  book.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    clearHover();
  });
  next.addEventListener("click", closeBook);
  shareBtn?.addEventListener("click", shareFact);
  googleBtn?.addEventListener("click", () => {
    play(clickSnd);
  });
  let themeAnimating = false;

  themeBtn?.addEventListener("click", () => {
    if (themeAnimating) return;
    play(clickSnd);
    const nextTheme = theme === "dark" ? "light" : "dark";
    toggleThemeSmooth(nextTheme);
  });

  function toggleThemeSmooth(nextTheme) {
    if (nextTheme === theme || reduced || !themeBtn) {
      applyTheme(nextTheme, true);
      return;
    }

    const rect = themeBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const feather = Math.max(180, Math.round(endRadius * 0.24));

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-feather", `${feather}px`);
    root.style.setProperty("--theme-end", `${Math.ceil(endRadius + feather)}px`);

    const canViewTransition =
      typeof document.startViewTransition === "function" &&
      typeof CSS !== "undefined" &&
      typeof CSS.registerProperty === "function";

    if (canViewTransition) {
      themeAnimating = true;
      root.classList.add("is-theme-transitioning");

      const transition = document.startViewTransition(() => {
        applyTheme(nextTheme, true);
      });

      transition.finished.finally(() => {
        root.classList.remove("is-theme-transitioning");
        themeAnimating = false;
      });
      return;
    }

    // Fallback gelombang radial dua arah (putih ke light, hitam ke dark)
    themeAnimating = true;
    const baseSize = Math.max(rect.width, rect.height);
    const targetScale = ((endRadius * 2.25) / baseSize).toFixed(2);
    const wave = document.createElement("div");
    wave.className = "theme-wave";
    wave.setAttribute("aria-hidden", "true");
    wave.style.setProperty("--wave-size", `${baseSize}px`);
    wave.style.setProperty("--wave-scale", targetScale);
    wave.style.setProperty("--wave-rgb", nextTheme === "light" ? "238, 243, 250" : "0, 0, 0");
    document.body.appendChild(wave);

    void wave.offsetWidth;
    wave.classList.add("is-expanding");

    window.setTimeout(() => {
      applyTheme(nextTheme, true);
      wave.classList.add("is-fading");
    }, 340);

    window.setTimeout(() => {
      wave.remove();
      themeAnimating = false;
    }, 820);
  }
  langGroup?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button || button.dataset.lang === lang) return;
    play(clickSnd);
    applyLang(button.dataset.lang, true);
  });

  historyToggleBtn?.addEventListener("click", () => {
    play(clickSnd);
    openHistoryView();
  });
  historyBackBtn?.addEventListener("click", () => {
    play(clickSnd);
    closeHistoryView();
  });
  historyClearBtn?.addEventListener("click", () => {
    play(clickSnd);
    if (!historyConfirmClear) {
      historyConfirmClear = true;
      updateHistoryUi();
      window.clearTimeout(historyConfirmTimer);
      historyConfirmTimer = window.setTimeout(() => {
        historyConfirmClear = false;
        updateHistoryUi();
      }, 3500);
      return;
    }
    window.clearTimeout(historyConfirmTimer);
    historyConfirmClear = false;
    history = [];
    saveHistory();
    renderHistoryList();
    updateHistoryUi();
  });
  historySearchInput?.addEventListener("input", () => {
    renderHistoryList();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && historyOpen) {
      play(clickSnd);
      closeHistoryView();
    }
  });
  updateHistoryUi();

  loadFacts();

  function land() {
    if (phase !== "falling") return;
    phase = "closed";
    rig.classList.add("landed");
    cast?.classList.add("landed");
    if (ready) hint.classList.add("show");
  }

  function clearHover() {
    rig.classList.remove("is-hovered");
    rig.style.removeProperty("--tilt-x");
    rig.style.removeProperty("--tilt-y");
  }

  async function loadFacts() {
    try {
      const response = await fetch(base + "fact_dataset.csv");
      if (!response.ok) throw new Error(String(response.status));
      let text = await response.text();
      if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
      facts = parseFacts(text);
      root.dataset.facts = String(facts.length);
      if (!facts.length) throw new Error("empty");
      ready = true;
      if (phase === "closed") hint.classList.add("show");
      if (lang === "id") prefetchIndex(peekIndex());
    } catch (err) {
      ready = false;
      hint.textContent = err && err.message === "empty" ? STR[lang].empty : STR[lang].error;
      hint.classList.add("show");
      book.setAttribute("aria-disabled", "true");
    }
  }

  function openBook() {
    if (!ready || phase !== "closed") return;
    const idx = peekIndex();
    if (idx < 0 || !facts[idx]) return;
    currentIndex = idx;
    phase = "opening";

    // Tangkap transform aktif saat hover/float supaya transisi tidak melompat
    const rigTransform = window.getComputedStyle(rig).transform;
    const hingeTransform = hinge ? window.getComputedStyle(hinge).transform : "";

    if (!reduced) {
      rig.style.transition = "none";
      rig.style.transform = rigTransform;
      if (hinge && hingeTransform && hingeTransform !== "none") {
        hinge.style.transition = "none";
        hinge.style.transform = hingeTransform;
      }
    }

    rig.classList.add("is-locked");
    clearHover();
    renderFact(idx, lang);
    play(openSnd);

    const startOpen = () => {
      if (phase !== "opening") return;
      rig.style.transition = "";
      rig.style.transform = "";
      if (hinge) {
        hinge.style.transition = "";
        hinge.style.transform = "";
      }
      body.classList.add("is-open");
      book.setAttribute("aria-expanded", "true");
    };

    if (reduced) {
      startOpen();
    } else {
      void rig.offsetWidth;
      window.requestAnimationFrame(startOpen);
    }

    after(reduced ? 0 : OPEN_MS, () => {
      if (phase !== "opening") return;
      commit();
      phase = "open";
      body.classList.add("is-ready");
      if (lang === "id") prefetchIndex(peekIndex());
    });
  }

  function closeBook() {
    if (phase !== "open") return;
    phase = "closing";
    renderSeq++;
    resetShareBtn();
    play(clickSnd);
    body.classList.remove("is-ready");
    hint.textContent = STR[lang].preparing;
    hint.classList.add("show");
    body.classList.remove("is-open");
    book.setAttribute("aria-expanded", "false");
    after(reduced ? 0 : CLOSE_MS, () => {
      if (phase !== "closing") return;
      phase = "closed";
      currentIndex = -1;
      currentText = "";
      if (shareBtn) shareBtn.disabled = true;
      updateGoogleBtn(-1);
      rig.classList.remove("is-locked");
      factEl.textContent = "";
      factEl.classList.remove("is-translating");
      if (live) live.textContent = "";
      sheet.classList.remove("is-long");
      hint.textContent = STR[lang].hint;
      sheet.scrollTop = 0;
    });
  }

  async function renderFact(idx, targetLang) {
    const item = facts[idx];
    if (!item) return;
    const seq = ++renderSeq;

    if (targetLang === "en") {
      factEl.classList.remove("is-translating");
      currentText = item.en;
      if (shareBtn) shareBtn.disabled = false;
      updateGoogleBtn(idx);
      recordHistory(idx, item.en, item.id || idCache[idx] || null);
      present(item.en);
      if (live) live.textContent = item.en;
      return;
    }

    const immediate = item.id || idCache[idx];
    if (immediate) {
      factEl.classList.remove("is-translating");
      currentText = immediate;
      if (shareBtn) shareBtn.disabled = false;
      updateGoogleBtn(idx);
      recordHistory(idx, item.en, immediate);
      present(immediate);
      if (live) live.textContent = immediate;
      return;
    }

    factEl.classList.add("is-translating");
    currentText = "";
    if (shareBtn) shareBtn.disabled = true;
    updateGoogleBtn(idx);
    present(STR.id.translating);
    const translated = await translateFact(idx);
    if (seq !== renderSeq || lang !== "id") return;
    factEl.classList.remove("is-translating");
    currentText = translated;
    if (shareBtn) shareBtn.disabled = !translated;
    recordHistory(idx, item.en, translated || null);
    present(translated);
    if (live) live.textContent = translated;
  }

  function getFactEntity(idx) {
    if (!Number.isInteger(idx) || idx < 0) return null;
    const extra = FACT_ENTITIES.extra[String(idx)];
    if (extra) {
      const type = extra[0] === "p" ? "person" : "animal";
      const enName = extra[1];
      const name = (type === "animal" && lang === "id" && FACT_ENTITIES.idAnimals[enName])
        ? FACT_ENTITIES.idAnimals[enName]
        : enName;
      return { type, name, query: name };
    }
    const ranges = FACT_ENTITIES.ranges;
    let lo = 0;
    let hi = ranges.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const r = ranges[mid];
      if (idx < r[0]) hi = mid - 1;
      else if (idx > r[1]) lo = mid + 1;
      else {
        const enName = r[2];
        const name = (lang === "id" && FACT_ENTITIES.idAnimals[enName])
          ? FACT_ENTITIES.idAnimals[enName]
          : enName;
        return { type: "animal", name, query: name };
      }
    }
    return null;
  }

  function updateGoogleBtn(idx) {
    if (!googleBtn || !googleBtnText) return;
    const entity = getFactEntity(idx);
    if (!entity) {
      googleBtn.hidden = true;
      googleBtn.setAttribute("href", "#");
      googleBtnText.textContent = "";
      googleBtn.removeAttribute("aria-label");
      googleBtn.removeAttribute("title");
      return;
    }
    const copy = STR[lang];
    const prefix = entity.type === "person" ? copy.whoPrefix : copy.whatPrefix;
    const label = `${prefix}${entity.name}${copy.lookupSuffix}`;
    const url = `https://www.google.com/search?q=${encodeURIComponent(entity.query)}`;
    googleBtn.setAttribute("href", url);
    googleBtnText.textContent = label;
    googleBtn.setAttribute("aria-label", label);
    googleBtn.setAttribute("title", label);
    googleBtn.hidden = false;
  }

  function drawRoundedRect(ctx, x, y, w, h, radii) {
    const [tl, tr, br, bl] = radii;
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = text.split(/\r?\n/);
    const lines = [];

    for (const para of paragraphs) {
      const words = para.split(/\s+/).filter(Boolean);
      if (!words.length) {
        lines.push("");
        continue;
      }

      let current = "";
      for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
        } else {
          if (current) lines.push(current);
          current = word;
        }
      }
      if (current) lines.push(current);
    }

    return lines;
  }

  function drawOrb(ctx, cx, cy, radius, color) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    g.addColorStop(0, color);
    g.addColorStop(0.7, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  async function renderShareImage({ fact, theme: activeTheme }) {
    if (typeof document !== "undefined" && "fonts" in document) {
      try {
        await document.fonts.ready;
      } catch (err) {
        // Lanjut render dengan font fallback bila fonts API gagal.
      }
    }

    const width = 1080;
    const height = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable");

    const isLight = activeTheme === "light";

    // 1. Background ambient sesuai tema aktif website
    ctx.fillStyle = isLight ? "#eef3fa" : "#000000";
    ctx.fillRect(0, 0, width, height);

    const bgTopLeft = ctx.createRadialGradient(
      width * 0.12,
      -height * 0.08,
      0,
      width * 0.12,
      -height * 0.08,
      980
    );
    bgTopLeft.addColorStop(0, isLight ? "rgba(47, 116, 255, 0.22)" : "rgba(40, 110, 255, 0.28)");
    bgTopLeft.addColorStop(0.6, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bgTopLeft;
    ctx.fillRect(0, 0, width, height);

    const bgTopRight = ctx.createRadialGradient(width, 0, 0, width, 0, 820);
    bgTopRight.addColorStop(0, isLight ? "rgba(80, 140, 230, 0.16)" : "rgba(18, 60, 170, 0.24)");
    bgTopRight.addColorStop(0.55, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bgTopRight;
    ctx.fillRect(0, 0, width, height);

    const bgCenter = ctx.createRadialGradient(
      width * 0.52,
      height * 0.52,
      40,
      width * 0.52,
      height * 0.52,
      620
    );
    bgCenter.addColorStop(0, isLight ? "rgba(47, 116, 255, 0.14)" : "rgba(47, 116, 255, 0.22)");
    bgCenter.addColorStop(0.7, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = bgCenter;
    ctx.fillRect(0, 0, width, height);

    // Bokeh orbs halus di latar
    drawOrb(ctx, width * 0.12, height * 0.20, 190, isLight ? "rgba(120, 170, 255, 0.30)" : "rgba(120, 170, 255, 0.26)");
    drawOrb(ctx, width * 0.89, height * 0.14, 220, isLight ? "rgba(80, 140, 255, 0.24)" : "rgba(80, 140, 255, 0.24)");
    drawOrb(ctx, width * 0.86, height * 0.88, 210, isLight ? "rgba(110, 160, 255, 0.22)" : "rgba(110, 160, 255, 0.22)");

    // 2. Header brand tampilan website
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = isLight ? "#0d1526" : "#ffffff";
    ctx.font = '700 48px "Inter", ui-sans-serif, system-ui, sans-serif';
    ctx.fillText("thisisummam", 72, 64);

    ctx.fillStyle = isLight ? "#3d4d66" : "#c5ccd8";
    ctx.font = '500 26px "Inter", ui-sans-serif, system-ui, sans-serif';
    ctx.fillText("Random Fun Facts", 72, 124);

    // 3. Dimensi buku terbuka (tampilan 3D hardcover dari website)
    const bookTop = 248;
    const bookBottom = 1098;
    const bookH = bookBottom - bookTop; // 850
    const spineX = 324;
    const leftOuterX = 96;
    const leftTaper = 16; // perspektif sampul kiri yang terbuka ke belakang
    const rightBackEdgeX = 984;
    const pageX = spineX + 10;
    const pageTop = bookTop + 18;
    const pageRight = rightBackEdgeX - 42; // menyisakan tepi blok kertas & sampul belakang
    const pageBottom = bookBottom - 40;
    const pageW = pageRight - pageX;
    const pageH = pageBottom - pageTop;
    const edgeForeW = 26;
    const edgeBottomH = 22;

    // Bayangan jatuh berlapis di bawah buku (.cast)
    ctx.save();
    ctx.translate(width * 0.51, bookBottom + 36);
    ctx.scale(1, 0.14);
    const castGrad = ctx.createRadialGradient(0, 0, 40, 0, 0, 480);
    castGrad.addColorStop(0, isLight ? "rgba(18, 44, 96, 0.36)" : "rgba(2, 8, 26, 0.82)");
    castGrad.addColorStop(0.55, isLight ? "rgba(47, 116, 255, 0.18)" : "rgba(16, 48, 128, 0.38)");
    castGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = castGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 480, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Sampul depan terbuka di sebelah kiri (sisi dalam endpaper .cover-in)
    ctx.save();
    ctx.shadowColor = isLight ? "rgba(8, 22, 54, 0.28)" : "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 46;
    ctx.shadowOffsetX = -10;
    ctx.shadowOffsetY = 24;

    // Sisi papan tebal luar sampul kiri
    ctx.beginPath();
    ctx.moveTo(spineX + 4, bookTop);
    ctx.lineTo(leftOuterX - 8, bookTop + leftTaper + 2);
    ctx.quadraticCurveTo(leftOuterX - 16, bookTop + leftTaper + 6, leftOuterX - 16, bookTop + leftTaper + 18);
    ctx.lineTo(leftOuterX - 16, bookBottom - leftTaper - 8);
    ctx.quadraticCurveTo(leftOuterX - 16, bookBottom - leftTaper + 4, leftOuterX - 6, bookBottom - leftTaper + 10);
    ctx.lineTo(spineX + 4, bookBottom + 10);
    ctx.closePath();
    const leftBoardEdgeGrad = ctx.createLinearGradient(leftOuterX - 16, bookTop, leftOuterX + 20, bookBottom);
    leftBoardEdgeGrad.addColorStop(0, "#102854");
    leftBoardEdgeGrad.addColorStop(0.5, "#081632");
    leftBoardEdgeGrad.addColorStop(1, "#040b18");
    ctx.fillStyle = leftBoardEdgeGrad;
    ctx.fill();
    ctx.restore();

    // Permukaan dalam sampul kiri (.cover-in paste-down endpaper)
    const traceLeftCover = () => {
      ctx.beginPath();
      ctx.moveTo(spineX + 4, bookTop);
      ctx.lineTo(leftOuterX + 12, bookTop + leftTaper);
      ctx.quadraticCurveTo(leftOuterX, bookTop + leftTaper + 2, leftOuterX, bookTop + leftTaper + 16);
      ctx.lineTo(leftOuterX, bookBottom - leftTaper - 16);
      ctx.quadraticCurveTo(leftOuterX, bookBottom - leftTaper - 2, leftOuterX + 12, bookBottom - leftTaper);
      ctx.lineTo(spineX + 4, bookBottom);
      ctx.closePath();
    };

    ctx.save();
    traceLeftCover();
    const coverInGrad = ctx.createLinearGradient(leftOuterX, bookTop, spineX, bookBottom);
    coverInGrad.addColorStop(0, "#133364");
    coverInGrad.addColorStop(0.55, "#0b2046");
    coverInGrad.addColorStop(1, "#071226");
    ctx.fillStyle = coverInGrad;
    ctx.fill();

    // Tekstur garis diagonal tipis pada endpaper
    ctx.clip();
    ctx.strokeStyle = "rgba(142, 182, 255, 0.05)";
    ctx.lineWidth = 6;
    for (let d = -bookH; d < 400; d += 22) {
      ctx.beginPath();
      ctx.moveTo(leftOuterX + d, bookTop);
      ctx.lineTo(leftOuterX + d + bookH, bookBottom);
      ctx.stroke();
    }

    // Kilau biru lembut di sudut atas endpaper
    const endpaperGlow = ctx.createRadialGradient(
      leftOuterX + 75,
      bookTop + 170,
      10,
      leftOuterX + 75,
      bookTop + 170,
      240
    );
    endpaperGlow.addColorStop(0, "rgba(106, 162, 255, 0.24)");
    endpaperGlow.addColorStop(1, "rgba(106, 162, 255, 0)");
    ctx.fillStyle = endpaperGlow;
    ctx.fillRect(leftOuterX, bookTop, spineX - leftOuterX + 10, bookH);

    // Bayangan lipatan dalam dekat punggung buku
    const leftFoldShadow = ctx.createLinearGradient(spineX - 58, 0, spineX + 4, 0);
    leftFoldShadow.addColorStop(0, "rgba(0, 0, 0, 0)");
    leftFoldShadow.addColorStop(1, "rgba(2, 8, 22, 0.56)");
    ctx.fillStyle = leftFoldShadow;
    ctx.fillRect(spineX - 58, bookTop, 62, bookH);

    // Bingkai tipis foil biru muda di sisi dalam sampul (.cover-in::before)
    ctx.strokeStyle = "rgba(142, 182, 255, 0.24)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(spineX - 18, bookTop + 26);
    ctx.lineTo(leftOuterX + 24, bookTop + leftTaper + 24);
    ctx.lineTo(leftOuterX + 24, bookBottom - leftTaper - 24);
    ctx.lineTo(spineX - 18, bookBottom - 26);
    ctx.closePath();
    ctx.stroke();

    // Ornamen berlian halus di tengah sampul dalam (selaras dengan .gilt::after)
    const lxMid = (leftOuterX + spineX) / 2 - 4;
    const lyMid = (bookTop + bookBottom) / 2;
    ctx.save();
    ctx.translate(lxMid, lyMid);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = "rgba(205, 226, 255, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-14, -14, 28, 28);
    ctx.strokeStyle = "rgba(205, 226, 255, 0.14)";
    ctx.strokeRect(-8, -8, 16, 16);
    ctx.restore();
    ctx.restore();

    // Garis tepi bevel tipis sampul kiri
    ctx.save();
    traceLeftCover();
    ctx.strokeStyle = "rgba(150, 190, 255, 0.28)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // 5. Papan sampul belakang buku di sebelah kanan (.back)
    ctx.save();
    ctx.shadowColor = isLight ? "rgba(6, 16, 40, 0.30)" : "rgba(0, 0, 0, 0.70)";
    ctx.shadowBlur = 52;
    ctx.shadowOffsetX = 14;
    ctx.shadowOffsetY = 26;

    const backGrad = ctx.createLinearGradient(spineX, bookTop, rightBackEdgeX, bookBottom);
    backGrad.addColorStop(0, "#102854");
    backGrad.addColorStop(0.55, "#091834");
    backGrad.addColorStop(1, "#050d1e");
    drawRoundedRect(ctx, spineX - 4, bookTop, rightBackEdgeX - spineX + 4, bookH + 10, [4, 22, 22, 4]);
    ctx.fillStyle = backGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundedRect(ctx, spineX - 4, bookTop, rightBackEdgeX - spineX + 4, bookH + 10, [4, 22, 22, 4]);
    ctx.strokeStyle = "rgba(150, 190, 255, 0.32)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // 6. Ketebalan tumpukan kertas di sisi kanan & bawah (.edge-fore, .edge-bottom, .edge-top)
    // Tepi kanan blok halaman (edge-fore)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pageRight - 2, pageTop + 2);
    ctx.lineTo(pageRight + edgeForeW, pageTop + 10);
    ctx.lineTo(pageRight + edgeForeW, pageBottom + edgeBottomH - 6);
    ctx.lineTo(pageRight - 2, pageBottom);
    ctx.closePath();
    const edgeForeBase = ctx.createLinearGradient(pageRight, 0, pageRight + edgeForeW, 0);
    edgeForeBase.addColorStop(0, "#e9dcc6");
    edgeForeBase.addColorStop(0.5, "#f3eadb");
    edgeForeBase.addColorStop(1, "#c7b69b");
    ctx.fillStyle = edgeForeBase;
    ctx.fill();
    ctx.clip();

    // Garis-garis lembaran kertas vertikal
    for (let x = pageRight; x <= pageRight + edgeForeW; x += 2.6) {
      ctx.fillStyle = Math.round(x) % 2 === 0 ? "rgba(130, 108, 76, 0.24)" : "rgba(255, 252, 245, 0.48)";
      ctx.fillRect(x, pageTop, 1.1, pageH + edgeBottomH + 12);
    }
    const edgeForeShade = ctx.createLinearGradient(pageRight, 0, pageRight + edgeForeW, 0);
    edgeForeShade.addColorStop(0, "rgba(16, 36, 78, 0.20)");
    edgeForeShade.addColorStop(0.35, "rgba(16, 36, 78, 0)");
    edgeForeShade.addColorStop(1, "rgba(16, 36, 78, 0.26)");
    ctx.fillStyle = edgeForeShade;
    ctx.fillRect(pageRight - 2, pageTop, edgeForeW + 4, pageH + edgeBottomH + 14);
    ctx.restore();

    // Tepi bawah blok halaman (edge-bottom)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pageX, pageBottom);
    ctx.lineTo(pageRight, pageBottom);
    ctx.lineTo(pageRight + edgeForeW, pageBottom + edgeBottomH - 6);
    ctx.lineTo(pageX + 8, pageBottom + edgeBottomH - 6);
    ctx.closePath();
    const edgeBotBase = ctx.createLinearGradient(0, pageBottom, 0, pageBottom + edgeBottomH);
    edgeBotBase.addColorStop(0, "#ede2cf");
    edgeBotBase.addColorStop(0.65, "#dfd0b7");
    edgeBotBase.addColorStop(1, "#bfb096");
    ctx.fillStyle = edgeBotBase;
    ctx.fill();
    ctx.clip();

    // Garis-garis lembaran kertas horizontal
    for (let y = pageBottom + 2; y <= pageBottom + edgeBottomH; y += 2.6) {
      ctx.fillStyle = Math.round(y) % 2 === 0 ? "rgba(120, 96, 64, 0.26)" : "rgba(255, 252, 245, 0.44)";
      ctx.fillRect(pageX, y, pageW + edgeForeW + 8, 1.1);
    }
    const edgeBotSpineShade = ctx.createLinearGradient(pageX, 0, pageX + 70, 0);
    edgeBotSpineShade.addColorStop(0, "rgba(16, 36, 78, 0.34)");
    edgeBotSpineShade.addColorStop(1, "rgba(16, 36, 78, 0)");
    ctx.fillStyle = edgeBotSpineShade;
    ctx.fillRect(pageX, pageBottom, 72, edgeBottomH);
    ctx.restore();

    // Tepi tipis atas blok halaman (edge-top)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pageX, pageTop);
    ctx.lineTo(pageRight, pageTop);
    ctx.lineTo(pageRight + edgeForeW, pageTop + 10);
    ctx.lineTo(pageRight - 2, pageTop + 4);
    ctx.lineTo(pageX, pageTop - 6);
    ctx.closePath();
    ctx.fillStyle = "#e8dcc7";
    ctx.fill();
    ctx.restore();

    // 7. Pita pembatas buku biru royal (.pages::after)
    const ribbonW = 34;
    const ribbonX = pageX + pageW * 0.72;
    const ribbonTop = pageBottom - 2;
    const ribbonH = 86;
    ctx.save();
    ctx.shadowColor = "rgba(4, 14, 38, 0.55)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 8;
    ctx.beginPath();
    ctx.moveTo(ribbonX, ribbonTop);
    ctx.lineTo(ribbonX + ribbonW, ribbonTop);
    ctx.lineTo(ribbonX + ribbonW + 2, ribbonTop + ribbonH);
    ctx.lineTo(ribbonX + ribbonW / 2 + 1, ribbonTop + ribbonH - 18);
    ctx.lineTo(ribbonX + 2, ribbonTop + ribbonH);
    ctx.closePath();
    const ribbonGrad = ctx.createLinearGradient(ribbonX, ribbonTop, ribbonX, ribbonTop + ribbonH);
    ribbonGrad.addColorStop(0, "#153d88");
    ribbonGrad.addColorStop(0.28, "#2a6bff");
    ribbonGrad.addColorStop(1, "#1747c4");
    ctx.fillStyle = ribbonGrad;
    ctx.fill();
    ctx.restore();

    // Kilau halus pita pembatas
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ribbonX, ribbonTop);
    ctx.lineTo(ribbonX + ribbonW, ribbonTop);
    ctx.lineTo(ribbonX + ribbonW + 2, ribbonTop + ribbonH);
    ctx.lineTo(ribbonX + ribbonW / 2 + 1, ribbonTop + ribbonH - 18);
    ctx.lineTo(ribbonX + 2, ribbonTop + ribbonH);
    ctx.closePath();
    ctx.clip();
    const ribbonSheen = ctx.createLinearGradient(ribbonX, 0, ribbonX + ribbonW, 0);
    ribbonSheen.addColorStop(0, "rgba(255, 255, 255, 0.28)");
    ribbonSheen.addColorStop(0.45, "rgba(255, 255, 255, 0)");
    ribbonSheen.addColorStop(1, "rgba(0, 0, 0, 0.26)");
    ctx.fillStyle = ribbonSheen;
    ctx.fillRect(ribbonX, ribbonTop, ribbonW + 4, ribbonH);
    ctx.restore();

    // 8. Punggung buku melengkung di lipatan tengah (.spine)
    ctx.save();
    const spineStripX = spineX - 10;
    const spineStripW = 24;
    const spineGrad = ctx.createLinearGradient(spineStripX, 0, spineStripX + spineStripW, 0);
    spineGrad.addColorStop(0, "#050c1d");
    spineGrad.addColorStop(0.22, "#102c66");
    spineGrad.addColorStop(0.50, "#3a7cff");
    spineGrad.addColorStop(0.76, "#184492");
    spineGrad.addColorStop(1, "#040a18");
    ctx.fillStyle = spineGrad;
    ctx.fillRect(spineStripX, bookTop - 1, spineStripW, bookH + 11);

    // Bayangan tipis atas & bawah pada punggung buku
    const spineCapTop = ctx.createLinearGradient(0, bookTop, 0, bookTop + 42);
    spineCapTop.addColorStop(0, "rgba(0, 0, 0, 0.42)");
    spineCapTop.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = spineCapTop;
    ctx.fillRect(spineStripX, bookTop, spineStripW, 42);

    const spineCapBot = ctx.createLinearGradient(0, bookBottom - 36, 0, bookBottom + 10);
    spineCapBot.addColorStop(0, "rgba(0, 0, 0, 0)");
    spineCapBot.addColorStop(1, "rgba(0, 0, 0, 0.50)");
    ctx.fillStyle = spineCapBot;
    ctx.fillRect(spineStripX, bookBottom - 36, spineStripW, 46);
    ctx.restore();

    // 9. Lembar halaman aktif di sisi kanan (.sheet)
    ctx.save();
    drawRoundedRect(ctx, pageX, pageTop, pageW, pageH, [2, 12, 12, 2]);
    const paperGrad = ctx.createLinearGradient(pageX, pageTop, pageX, pageBottom);
    paperGrad.addColorStop(0, "#f7f1e6");
    paperGrad.addColorStop(1, "#ece0cc");
    ctx.fillStyle = paperGrad;
    ctx.fill();
    ctx.clip();

    // Tekstur garis horizontal super halus khas kertas
    ctx.fillStyle = "rgba(28, 36, 51, 0.018)";
    for (let y = pageTop; y < pageBottom; y += 6) {
      ctx.fillRect(pageX, y, pageW, 1);
    }

    // Bayangan lipatan dalam di sisi kiri kertas + kilau di bagian tengah-kiri
    const gutterGrad = ctx.createLinearGradient(pageX, 0, pageX + pageW, 0);
    gutterGrad.addColorStop(0, "rgba(16, 36, 78, 0.25)");
    gutterGrad.addColorStop(0.06, "rgba(16, 36, 78, 0.09)");
    gutterGrad.addColorStop(0.16, "rgba(255, 255, 255, 0.44)");
    gutterGrad.addColorStop(0.32, "rgba(255, 255, 255, 0)");
    gutterGrad.addColorStop(0.92, "rgba(16, 36, 78, 0.02)");
    gutterGrad.addColorStop(1, "rgba(16, 36, 78, 0.11)");
    ctx.fillStyle = gutterGrad;
    ctx.fillRect(pageX, pageTop, pageW, pageH);

    // Kilau tipis di bagian atas halaman
    const pageTopSheen = ctx.createLinearGradient(pageX, pageTop, pageX, pageTop + pageH * 0.24);
    pageTopSheen.addColorStop(0, "rgba(255, 255, 255, 0.58)");
    pageTopSheen.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = pageTopSheen;
    ctx.fillRect(pageX, pageTop, pageW, pageH * 0.24);

    // 10. Tanda kutip pembuka & teks fakta di dalam halaman buku
    // Ukuran font statis, rata tengah (horizontal & vertikal), memenuhi tinggi halaman penuh
    const padLeft = 52;
    const padRight = 44;
    const padTop = 44;
    const padBottom = 38;
    const maxTextWidth = pageW - padLeft - padRight;
    const fontSize = 30;
    const lineHeight = Math.round(fontSize * 1.44);

    ctx.font = `500 ${fontSize}px "Fraunces", "Iowan Old Style", Palatino, Georgia, serif`;
    const lines = wrapLines(ctx, fact, maxTextWidth);
    const textBlockH = lines.length * lineHeight;
    const quoteMarkH = 58;
    const totalContentH = quoteMarkH + textBlockH;
    const centerX = pageX + padLeft + maxTextWidth / 2;
    const startY = Math.max(
      pageTop + padTop,
      pageTop + (pageH - totalContentH) / 2
    );

    ctx.fillStyle = "rgba(20, 53, 122, 0.22)";
    ctx.font = '500 96px "Fraunces", "Iowan Old Style", Palatino, Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText("“", centerX, startY - 30);

    let textY = startY + quoteMarkH - 6;
    ctx.fillStyle = "#1c2433";
    ctx.font = `500 ${fontSize}px "Fraunces", "Iowan Old Style", Palatino, Georgia, serif`;
    for (const line of lines) {
      if (textY + lineHeight > pageBottom - padBottom) break;
      ctx.fillText(line, centerX, textY);
      textY += lineHeight;
    }
    ctx.restore();

    // Garis tepi super halus pada lembar halaman aktif
    ctx.save();
    drawRoundedRect(ctx, pageX, pageTop, pageW, pageH, [2, 12, 12, 2]);
    ctx.strokeStyle = "rgba(28, 36, 51, 0.10)";
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();

    // 11. Alamat situs halus di bagian bawah
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = isLight ? "rgba(21, 32, 51, 0.56)" : "rgba(197, 204, 216, 0.62)";
    ctx.font = '500 22px "Inter", ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(SHARE_URL, width / 2, height - 74);

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to encode PNG"));
      }, "image/png");
    });
  }

  async function shareFactCard(opts) {
    const caption =
      opts.lang === "id"
        ? `Temukan di ${SHARE_URL}`
        : `Find out on ${SHARE_URL}`;

    const blob = await renderShareImage(opts);
    const file = new File([blob], "thisisummam-funfacts.png", { type: "image/png" });

    // Prioritas: Native Share Sheet (membawa file gambar + caption langsung)
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      const canShareFile =
        typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
      if (canShareFile) {
        try {
          await navigator.share({
            files: [file],
            text: caption
          });
          return "shared";
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") {
            return "cancelled";
          }
          // Fallback ke download jika share gagal selain batal.
        }
      }
    }

    // Fallback desktop/browser tanpa Web Share Files: unduh PNG & salin caption
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "thisisummam-funfacts.png";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);

    await copyText(caption);
    return "downloaded";
  }

  function showShareNote(message, isDone) {
    if (shareNoteEl) {
      shareNoteEl.textContent = message;
      shareNoteEl.hidden = !message;
    }
    if (shareBtn) shareBtn.classList.toggle("is-done", Boolean(isDone));
    if (live && message) live.textContent = message;
  }

  async function shareFact() {
    if (!currentText || phase !== "open" || sharing) return;
    play(clickSnd);
    sharing = true;
    if (shareBtn) shareBtn.disabled = true;
    resetShareBtn();
    const copy = STR[lang];
    try {
      const result = await shareFactCard({
        fact: currentText,
        theme,
        lang
      });
      if (result === "downloaded") {
        showShareNote(copy.shareDone, true);
        shareResetTimer = window.setTimeout(resetShareBtn, 2600);
      }
    } catch (err) {
      showShareNote(copy.shareError, false);
      shareResetTimer = window.setTimeout(resetShareBtn, 2600);
    } finally {
      sharing = false;
      if (shareBtn && phase === "open" && currentText) shareBtn.disabled = false;
    }
  }

  function resetShareBtn() {
    window.clearTimeout(shareResetTimer);
    if (shareBtn) shareBtn.classList.remove("is-done");
    if (shareNoteEl) {
      shareNoteEl.textContent = "";
      shareNoteEl.hidden = true;
    }
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function present(text) {
    factEl.textContent = text;
    sheet.classList.toggle("is-long", text.length > 220);
    factEl.style.fontSize = "";
    sheet.scrollTop = 0;
  }

  function prefetchIndex(idx) {
    if (idx < 0 || !facts[idx]) return;
    if (facts[idx].id || idCache[idx] || inflight.has(idx)) return;
    translateFact(idx);
  }

  function translateFact(idx) {
    const item = facts[idx];
    if (!item) return Promise.resolve("");
    if (item.id) return Promise.resolve(item.id);
    if (idCache[idx]) return Promise.resolve(idCache[idx]);
    if (inflight.has(idx)) return inflight.get(idx);

    const job = fetchTranslation(item.en)
      .then((result) => {
        if (result && result !== item.en) {
          idCache[idx] = result;
          saveCache();
        }
        return result || item.en;
      })
      .catch(() => item.en)
      .finally(() => {
        inflight.delete(idx);
      });

    inflight.set(idx, job);
    return job;
  }

  async function fetchTranslation(text) {
    // Utama: Google Translate public endpoint
    try {
      const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=" + encodeURIComponent(text);
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const joined = data[0].map((part) => (part && part[0]) ? part[0] : "").join("").trim();
          if (joined) return joined;
        }
      }
    } catch (err) {}

    // Cadangan: MyMemory API
    try {
      const url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=en|id";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const out = data && data.responseData && data.responseData.translatedText;
        if (typeof out === "string" && out.trim()) return out.trim();
      }
    } catch (err) {}

    return text;
  }

  function peekIndex() {
    if (!facts.length) return -1;
    const b = ensureBag();
    return b.order[b.i];
  }

  function commit() {
    const b = ensureBag();
    const shown = b.order[b.i];
    b.i += 1;
    if (b.i >= facts.length) {
      b.order = shuffle(facts.length);
      if (b.order.length > 1 && b.order[0] === shown) {
        b.order[0] = b.order[1];
        b.order[1] = shown;
      }
      b.i = 0;
    }
    saveBag(b);
  }

  function ensureBag() {
    const fp = fingerprint(facts);
    if (bag && validBag(bag, fp)) return bag;
    const saved = readBag();
    bag = validBag(saved, fp) ? saved : { fp, order: shuffle(facts.length), i: 0 };
    return bag;
  }

  function validBag(b, fp) {
    if (!b || b.fp !== fp || !Array.isArray(b.order) || b.order.length !== facts.length) return false;
    if (!Number.isInteger(b.i) || b.i < 0 || b.i >= facts.length) return false;
    const seen = new Uint8Array(facts.length);
    for (let i = 0; i < b.order.length; i++) {
      const n = b.order[i];
      if (!Number.isInteger(n) || n < 0 || n >= facts.length || seen[n]) return false;
      seen[n] = 1;
    }
    return true;
  }

  function stored(key) {
    try { return localStorage.getItem(key); }
    catch (err) { return null; }
  }

  function readBag() {
    try { return JSON.parse(localStorage.getItem(KEY_BAG) || ""); }
    catch (err) { return null; }
  }

  function saveBag(b) {
    try { localStorage.setItem(KEY_BAG, JSON.stringify(b)); }
    catch (err) {}
  }

  function readCache() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY_ID_CACHE) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function saveCache() {
    try {
      const keys = Object.keys(idCache);
      if (keys.length > MAX_CACHE) {
        const drop = keys.length - MAX_CACHE;
        for (let i = 0; i < drop; i++) delete idCache[keys[i]];
      }
      localStorage.setItem(KEY_ID_CACHE, JSON.stringify(idCache));
    } catch (err) {}
  }

  function shuffle(size) {
    const order = new Array(size);
    for (let i = 0; i < size; i++) order[i] = i;
    for (let i = size - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const swap = order[i];
      order[i] = order[j];
      order[j] = swap;
    }
    return order;
  }

  function fingerprint(list) {
    const n = list.length;
    const first = list[0] ? list[0].en : "";
    const last = list[n - 1] ? list[n - 1].en : "";
    const sample = first.slice(0, 64) + "|" + last.slice(-64);
    let hash = n >>> 0;
    for (let i = 0; i < sample.length; i++) hash = (Math.imul(hash, 33) + sample.charCodeAt(i)) >>> 0;
    return n + ":" + hash;
  }

  function applyTheme(nextTheme, persist) {
    theme = nextTheme === "light" ? "light" : "dark";
    if (theme === "dark") {
      delete root.dataset.theme;
      root.classList.remove("light");
    } else {
      root.dataset.theme = "light";
      root.classList.add("light");
    }
    if (themeBtn) themeBtn.setAttribute("aria-label", STR[lang].theme);
    if (persist) {
      try { localStorage.setItem(KEY_THEME, theme); }
      catch (err) {}
    }
  }

  function applyLang(nextLang, persist) {
    lang = nextLang === "en" ? "en" : "id";
    root.lang = lang;
    const copy = STR[lang];
    if (langGroup) langGroup.setAttribute("aria-label", copy.lang);
    document.getElementById("lang-id")?.setAttribute("aria-pressed", lang === "id" ? "true" : "false");
    document.getElementById("lang-en")?.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    if (themeBtn) themeBtn.setAttribute("aria-label", copy.theme);
    book.setAttribute("aria-label", copy.hint);
    next.textContent = copy.next;
    if (shareBtn) {
      shareBtn.setAttribute("aria-label", copy.share);
      shareBtn.setAttribute("title", copy.share);
    }
    if (shareTextEl) shareTextEl.textContent = copy.shareFact;
    updateHistoryUi();
    if (historyOpen) renderHistoryList();
    if (phase === "closed" || phase === "falling") hint.textContent = ready || phase === "falling" ? copy.hint : hint.textContent;
    if (phase === "closing") hint.textContent = copy.preparing;
    if ((phase === "open" || phase === "opening") && currentIndex >= 0) {
      renderFact(currentIndex, lang);
    } else if (ready && lang === "id") {
      prefetchIndex(peekIndex());
    }
    if (persist) {
      try { localStorage.setItem(KEY_LANG, lang); }
      catch (err) {}
    }
  }

  function after(ms, fn) {
    const id = ++token;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (id === token) fn();
    }, ms);
  }

  function audio(src, volume) {
    try {
      const node = new Audio(src);
      node.preload = "auto";
      node.volume = volume;
      return node;
    } catch (err) {
      return null;
    }
  }

  function play(node) {
    if (!node) return;
    try {
      node.currentTime = 0;
      const pendingPlay = node.play();
      if (pendingPlay) pendingPlay.catch(() => {});
    } catch (err) {}
  }

  // Mendukung 1 kolom (en) maupun 2 kolom (en,id)
  function parseFacts(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (quoted) {
        if (char === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else quoted = false;
        } else field += char;
        continue;
      }
      if (char === '"') { quoted = true; continue; }
      if (char === ",") {
        if (rows.length === 0 || isHeader(row[0] || "")) {
          row.push(field);
          field = "";
          continue;
        }
        // Pertahankan koma dalam kalimat untuk CSV 1 kolom
        field += char;
        continue;
      }
      if (char === "\n" || char === "\r") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        row.push(field);
        field = "";
        const en = (row[0] || "").trim();
        const id = (row[1] || "").trim() || null;
        if (en) rows.push({ en, id });
        row = [];
        continue;
      }
      field += char;
    }
    if (field.trim() || row.length) {
      row.push(field);
      const en = (row[0] || "").trim();
      const id = (row[1] || "").trim() || null;
      if (en) rows.push({ en, id });
    }
    if (rows.length > 1 && isHeader(rows[0].en)) rows.shift();
    return rows;
  }

  function isHeader(value) {
    return /^(fact|facts|text|content|fun fact|description|kalimat|fakta|quote|title|en)$/i.test(value.trim());
  }

  function readHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY_HISTORY) || "[]");
      if (!Array.isArray(parsed)) return [];
      const seen = new Set();
      const out = [];
      for (const row of parsed) {
        if (!row || typeof row !== "object") continue;
        const en = typeof row.en === "string" ? row.en.trim() : "";
        if (!en) continue;
        const idx = Number.isInteger(row.idx) && row.idx >= 0 ? row.idx : -1;
        const dedupeKey = idx >= 0 ? "i:" + idx : "t:" + en;
        if (seen.has(dedupeKey)) continue;
        seen.add(dedupeKey);
        out.push({
          idx,
          en,
          id: typeof row.id === "string" && row.id.trim() ? row.id.trim() : null,
          ts: typeof row.ts === "number" && Number.isFinite(row.ts) ? row.ts : Date.now(),
        });
        if (out.length >= MAX_HISTORY) break;
      }
      return out;
    } catch (err) {
      return [];
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(KEY_HISTORY, JSON.stringify(history.slice(0, MAX_HISTORY)));
    } catch (err) {}
  }

  function recordHistory(idx, en, idText) {
    const cleanEn = typeof en === "string" ? en.trim() : "";
    if (!cleanEn) return;
    const cleanId = typeof idText === "string" && idText.trim() ? idText.trim() : null;
    const existing = history.find((item) => (idx >= 0 ? item.idx === idx : item.en === cleanEn));
    const entry = {
      idx,
      en: cleanEn,
      id: cleanId || (existing ? existing.id : null),
      ts: Date.now(),
    };
    history = [
      entry,
      ...history.filter((item) => !(idx >= 0 ? item.idx === idx : item.en === cleanEn)),
    ].slice(0, MAX_HISTORY);
    saveHistory();
    updateHistoryUi();
    if (historyOpen) renderHistoryList();
  }

  function openHistoryView() {
    if (!historyView) return;
    historyOpen = true;
    historyConfirmClear = false;
    historyView.hidden = false;
    updateHistoryUi();
    renderHistoryList();
  }

  function closeHistoryView() {
    if (!historyView) return;
    historyOpen = false;
    historyConfirmClear = false;
    window.clearTimeout(historyConfirmTimer);
    historyView.hidden = true;
    updateHistoryUi();
  }

  function updateHistoryUi() {
    const copy = STR[lang];
    const count = history.length;
    if (historyToggleBtn) {
      historyToggleBtn.setAttribute("aria-label", copy.historyTitle);
      historyToggleBtn.setAttribute("title", copy.historyTitle);
    }
    if (historyToggleLabel) historyToggleLabel.textContent = copy.history;
    if (historyBadge) {
      historyBadge.hidden = count === 0;
      historyBadge.textContent = count > 99 ? "99+" : String(count);
    }
    if (historyTitleEl) historyTitleEl.textContent = copy.historyTitle;
    if (historyCountEl) {
      historyCountEl.textContent =
        lang === "id"
          ? `${count} ${copy.historyCountSuffix}`
          : `${count} ${count === 1 ? "fact read" : copy.historyCountSuffix}`;
    }
    if (historyClearBtn) historyClearBtn.hidden = count === 0;
    if (historyClearText) {
      historyClearText.textContent = historyConfirmClear ? copy.historyClearConfirm : copy.historyClear;
    }
    if (historyClearBtn) {
      historyClearBtn.classList.toggle("is-confirm", historyConfirmClear);
    }
    if (historyBackText) historyBackText.textContent = copy.historyBack;
    if (historySearchWrap) historySearchWrap.hidden = count === 0;
    if (historySearchInput) {
      historySearchInput.placeholder = copy.historySearch;
      historySearchInput.setAttribute("aria-label", copy.historySearch);
    }
  }

  function formatHistoryTime(ts) {
    try {
      return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(ts));
    } catch (err) {
      return "";
    }
  }

  function renderHistoryList() {
    if (!historyListWrap) return;
    const copy = STR[lang];
    historyListWrap.innerHTML = "";

    if (!history.length) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      const msg = document.createElement("p");
      msg.textContent = copy.historyEmpty;
      empty.appendChild(msg);
      historyListWrap.appendChild(empty);
      return;
    }

    const q = (historySearchInput?.value || "").trim().toLowerCase();
    const filtered = history.filter((item) => {
      if (!q) return true;
      const idVal = item.id || idCache[item.idx] || "";
      return item.en.toLowerCase().includes(q) || idVal.toLowerCase().includes(q);
    });

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      const msg = document.createElement("p");
      msg.textContent = copy.historyNoMatch;
      empty.appendChild(msg);
      historyListWrap.appendChild(empty);
      return;
    }

    const list = document.createElement("ul");
    list.className = "history-list";

    for (const item of filtered) {
      const displayText = lang === "id" ? (item.id || idCache[item.idx] || item.en) : item.en;
      const li = document.createElement("li");
      li.className = "history-card";

      const p = document.createElement("p");
      p.className = "history-card-fact";
      p.textContent = displayText;
      li.appendChild(p);

      const meta = document.createElement("div");
      meta.className = "history-card-meta";

      const timeEl = document.createElement("time");
      timeEl.className = "history-card-time";
      timeEl.dateTime = new Date(item.ts).toISOString();
      timeEl.textContent = formatHistoryTime(item.ts);
      meta.appendChild(timeEl);

      const actions = document.createElement("div");
      actions.className = "history-card-actions";

      const entity = item.idx >= 0 ? getFactEntity(item.idx) : null;
      if (entity) {
        const a = document.createElement("a");
        a.className = "history-lookup-link";
        a.href = `https://www.google.com/search?q=${encodeURIComponent(entity.query)}`;
        const prefix = entity.type === "person" ? copy.whoPrefix : copy.whatPrefix;
        a.textContent = `${prefix}${entity.name}${copy.lookupSuffix}`;
        a.addEventListener("click", () => play(clickSnd));
        actions.appendChild(a);
      }

      const shareItemBtn = document.createElement("button");
      shareItemBtn.type = "button";
      shareItemBtn.className = "history-icon-btn";
      shareItemBtn.setAttribute("aria-label", copy.share);
      shareItemBtn.setAttribute("title", copy.share);
      shareItemBtn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`;
      shareItemBtn.addEventListener("click", async () => {
        play(clickSnd);
        shareItemBtn.disabled = true;
        try {
          const blob = await renderShareImage({ fact: displayText, theme });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `thisisummam-funfact-${item.idx >= 0 ? item.idx : Date.now()}.png`;
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          try {
            await navigator.clipboard?.writeText(`"${displayText}"

${SHARE_URL}`);
          } catch (err) {}
        } catch (err) {
          // Ignore render error
        } finally {
          shareItemBtn.disabled = false;
        }
      });
      actions.appendChild(shareItemBtn);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "history-icon-btn is-danger";
      removeBtn.setAttribute("aria-label", copy.historyRemoveItem);
      removeBtn.setAttribute("title", copy.historyRemoveItem);
      removeBtn.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
      removeBtn.addEventListener("click", () => {
        play(clickSnd);
        history = history.filter((row) => !(item.idx >= 0 ? row.idx === item.idx : row.en === item.en));
        saveHistory();
        updateHistoryUi();
        renderHistoryList();
      });
      actions.appendChild(removeBtn);

      meta.appendChild(actions);
      li.appendChild(meta);
      list.appendChild(li);
    }

    historyListWrap.appendChild(list);
  }
})();