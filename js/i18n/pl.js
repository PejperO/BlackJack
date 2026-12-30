/* Polskie teksty. *Gwiazdki* wyróżniają słowa w dymku. Formy bez rodzaju: nie wiemy, kto gra. */
export const pl = {
  ui: {
    title: 'BlackJack | PejperO',
    enter: 'dotknij, żeby wejść',
    presents: 'przedstawia',
    deal: 'ROZDAJ',
    dealLabel: 'Rozdaj za {bet}',
    chip: 'Dołóż {value}',
    clear: 'Stawka od nowa: {min}',
    sum: 'PODSUMUJ',
    sumLabel: 'Podsumuj grę',
    menu: 'MENU',
    menuLabel: 'Wróć do menu',
    more: 'GRAJ DALEJ',
    soundOn: 'Dźwięk włączony. Wycisz wszystko',
    soundOff: 'Dźwięk wyłączony. Włącz',
    musicOn: 'Muzyka włączona. Zostaw same efekty',
    musicOff: 'Muzyka wyłączona. Włącz',
    language: 'Switch to English',
    site: 'Strona autora: PejperO',
    odds: '{label}, {sub}, szansa na wygraną {percent}%',
    best: 'najlepszy ruch',
    bust: 'za dużo',
    busted: 'ZA DUŻO',
    stake: 'Stawka {bet}',
    next: 'DALEJ',
    skip: 'Pomiń samouczek',
    flip: 'Odkryj kartę {n}',
  },
  moves: {
    hit: ['HIT', 'dobierz'], stand: ['STAND', 'zostań'], double: ['DOUBLE', 'podwój'], split: ['SPLIT', 'rozdziel'],
    insure: ['KUPUJ', 'za {cost}'], decline: ['NIE', 'na żywioł'],
  },
  felt: { title: 'BLACKJACK', pays: 'płaci 3 do 2', stands: 'krupier dobiera do 17', cover: 'zwraca stawkę, gdy krupier ma BJ' },
  dealer: { insurance: 'Ubezpieczenie?', silence: '...' },
  banner: {
    natural: ['BLACK', 'JACK!'], win: ['WYGRANA!'], push: ['REMIS'], lose: ['KASYNO', 'GÓRĄ'], bust: ['ZA DUŻO!'],
    house: ['BLACKJACK', 'KRUPIERA'], double: ['PODWÓJNIE!'], houseBust: ['KRUPIER', 'ZA DUŻO!'], even: ['NA ZERO'],
    goal: ['21'], done: ['GOTOWE!'], cellar: ['WYSOKIE', 'STAWKI'],
  },
  menu: {
    wild: [['GRAJ NA ŻYWIOŁ'], 'czysta gra, zero litości'],
    school: [['SZKÓŁKA'], 'procenty i Bolec na karku'],
    lesson: [['CO TO WGL JEST BJ?', 'CO TO WGL BJ?', 'CO TO BJ?'], 'szybki kurs od zera'],
  },
  units: { point: ',', steps: ['M', 'MLD', 'BLN'] },
  cellar: {
    title: 'SKARBIEC', from: 'stawki od {min}', free: 'bez górnej granicy', all: 'WSZYSTKO', allLabel: 'Postaw wszystko: {sum}',
    // krupier nigdy nie mówi więcej niż jedno słowo
    hello: ['Nareszcie.', 'Siadaj.', 'Witaj.'], out: ['Precz.', 'Dość.', 'Żegnam.'],
    thrown: 'Nie starcza na stawkę. Lądujesz za drzwiami.',
  },
  voice: {
    hand: 'Twoje karty: {cards}, razem {sum}. Krupier pokazuje {up}.',
    split: 'Ręka {n} z {of}.',
    ask: 'Krupier pyta o ubezpieczenie.',
    win: 'Wygrana {net}.', lose: 'Przegrana {net}.', push: 'Remis.', house: 'Krupier: {cards}, razem {sum}.',
    balance: 'Masz {balance} monet.',
  },
  say: {
    hit: {
      free: [
        '*HIT*, tu się nie da przebić.', 'Dobieraj w ciemno, *HIT*. Za dużo nie będzie.', '{sum} to nie ręka, to zapowiedź. *HIT*.',
        'Zero ryzyka, zero wstydu: *HIT*.', 'Klikaj *HIT*. Nawet kot by kliknął.', '{sum}? Rośnij, maleństwo. *HIT*.',
        'Stanie na {sum} to wstyd na sali. *HIT*.', 'Darmowa karta! Bierz, póki dają. *HIT*.', '*HIT* i nie dyskutuj z matmą.', 'Mało. Dużo za mało. *HIT*.',
        'No, ja bym klikał *HIT*.', 'Do 21 daleko jak do wypłaty. *HIT*.', '{sum}? Tyle to ja mam zębów. *HIT*.', 'Tu nie ma czego psuć. *HIT*.',
        'Decyzja łatwiejsza niż obiad. *HIT*.', 'Krupier liczy, że odpuścisz. *HIT*.', 'Im więcej, tym lepiej. Na razie. *HIT*.',
        'Nie myśl, szkoda prądu. *HIT*.', '{sum} prosi o dokładkę. *HIT*.',
      ],
      stiff: [
        'Boli, ale *HIT*. On stoi za mocno.', 'Od patrzenia ładniejsza nie będzie. *HIT*.', 'Za dużo w {bust}%, a stanie i tak gorsze. *HIT*.',
        'Zaciśnij zęby i *HIT*.', 'Na jego {up} samo {sum} nie starczy. *HIT*.', 'Najgorsza ręka świata. *HIT* i kciuki.',
        'Strach radzi stać. Matma mówi *HIT*.', 'Oczy zamknij, palec na *HIT*.', 'Ja bym klikał *HIT*. Też się boję.',
        'On ma pewnie z 17 albo lepiej. Gonimy: *HIT*.', '{win}% to niewiele, ale lepiej się nie da. *HIT*.', '{sum}? Ohyda. *HIT*.',
        'Stanie tu to powolna przegrana. *HIT*.', 'On ma {up}. Grzecznie nie będzie. *HIT*.', 'Plaster zrywa się szybko. *HIT*.',
        'Dreszczyk wliczony w cenę. *HIT*.', '{sum} na {up} to nie pozycja, to prośba. *HIT*.', 'W {bust}% za dużo, reszta to nadzieja. *HIT*.',
        'Nie patrz tak na mnie. *HIT*.', 'Odwaga to *HIT* ze strachem w oczach.', 'Kot też zamknął oczy. *HIT*.', 'Czekanie nic nie da, jak w urzędzie. *HIT*.',
        'Gorszy tu jest tylko bufet. *HIT*.', 'Wóz albo przewóz. *HIT*.',
      ],
      twelve: [
        'Dwunastka to zmyłka. *HIT*, boli tylko dycha.', 'Za dużo tylko w {bust}%. *HIT*.', 'Kusi, żeby stać? Jeszcze nie. *HIT*.',
        'Na 12 przeciw {up} się dobiera. *HIT*.', 'Psują tylko 4 karty z 13. *HIT*.', '12 to jeszcze nie emerytura. *HIT*.',
      ],
      soft: [
        'As robi za poduszkę. *HIT* bez stresu.', 'Miękka ręka, twardy charakter: *HIT*.', 'As zmieni się w jedynkę, jakby co. *HIT*.',
        'Z asem się nie przebijesz. *HIT*.', 'Miękkie {sum} tylko udaje dobrą rękę. *HIT*.', 'Po to jest as, żeby próbować. *HIT*.',
        'Darmowa próba, as pilnuje. *HIT*.', 'As ma dwie twarze. Użyj obu. *HIT*.', '{sum} z asem to dopiero rozgrzewka. *HIT*.',
        'Siatka rozpięta, można skakać. *HIT*.', 'Najgorsze, co się stanie, to nic. *HIT*.',
      ],
      soft18: [
        '18 z asem kusi, ale na {up} to mało. *HIT*.', 'Wygląda nieźle, przegrywa częściej. *HIT*.', 'Mało kto to wie: tu się dobiera. *HIT*.',
        '18 to pułapka na grzecznych. *HIT*.', 'Na {up} osiemnastka wymięka. *HIT*.',
      ],
      fives: [
        'Piątki trzymaj razem. *HIT*.', 'Dwie piątki to po prostu 10. *HIT*.', 'Nie rozdzielaj piątek, to dobra dycha. *HIT*.',
        'Razem są warte więcej. Romantyczne. *HIT*.',
      ],
    },
    stand: {
      pat: [
        '*STAND*. Szału nie ma, ale nie kombinuj.', '{sum}. Udawaj, że tak miało być. *STAND*.', 'Dobierzesz i w {bust}% masz za dużo. *STAND*.',
        'Ręce przy sobie i *STAND*.', 'Dobieranie na {sum} to sport ekstremalny. *STAND*.', '*STAND*. Teraz jego problem.',
        'Od 17 w górę się stoi. *STAND* i koniec.', 'Ani dobre, ani złe. *STAND*.', '*STAND* i mina pokerzysty.', 'Nie ruszaj, bo się rozsypie. *STAND*.',
        '{sum} to takie „może być”. *STAND*.', 'Teraz tylko mina i kciuki. *STAND*.', 'Chciwość kosztuje. *STAND*.', 'Stoimy jak w kolejce. *STAND*.',
        'Lepsze {sum} w garści. *STAND*.', 'Reszta w rękach gościa bez twarzy. *STAND*.', 'W {bust}% nowa karta wszystko psuje. *STAND*.',
        'Kto dobiera na {sum}, ten sponsoruje. *STAND*.', 'Nie kuś losu, on ma dyżur. *STAND*.', 'Szału nie ma, wstydu też nie. *STAND*.',
        'Palce splecione, oddech równy. *STAND*.',
      ],
      strong: [
        '*STAND* i szeroki uśmiech.', '{sum}! Nie dotykaj, niech lśni. *STAND*.', 'Zostaw to, jest piękne. *STAND*.', 'Stój i wyglądaj groźnie. *STAND*.',
        '*STAND*. Ja już liczę twoje monety.', 'Tu się stoi i pachnie. *STAND*.', '{win}% na wygraną. *STAND*, oczywiście.',
        'Kto dobiera na {sum}, ten budzi kota. *STAND*.', 'Lepiej nie będzie. *STAND*.', 'Ręka jak z reklamy. *STAND*.',
        '{sum}! Krupier przełknął ślinę. *STAND*.', 'Zepsuć to może tylko ambicja. *STAND*.', '*STAND*. I udawaj, że to norma.',
        'Ładniejsze jest tylko 21. *STAND*.', 'Siedzisz na skarbie, więc siedź. *STAND*.', 'Dzieła się nie poprawia. *STAND*.',
      ],
      weak: [
        'Stój, *STAND*. Niech krupier się poci.', 'On ma {up}, czyli kłopoty. *STAND*.', 'Krupier ma tu za dużo w {house}%. *STAND* i popcorn.',
        'Słabe {sum}, ale jego {up} gorsze. *STAND*.', 'Nie przeszkadzaj mu przegrywać. *STAND*.', 'Nic nie rób. Serio, to jest ruch. *STAND*.',
        'Zaufaj jego pechowi. *STAND*.', 'On musi dobierać, ty nie. *STAND*.', 'Cierpliwości. *STAND* i patrz, jak się wykłada.',
        'Kusi *HIT*? Głęboki oddech i *STAND*.', 'No, ja bym stał. *STAND*.', 'Zostaw mu te wysokie karty. *STAND*.', 'Jego kolej się potknąć. *STAND*.',
        'Czasem wygrywa ten, kto siedzi. *STAND*.', 'Niech on ryzykuje, za to mu płacą. *STAND*.', 'Pęknie w {house}%. Czekamy. *STAND*.',
        'Herbata, kocyk, *STAND*. Wykończy się sam.', 'Wiem, że {sum} swędzi. Nie drap. *STAND*.', 'Leniwie i słusznie. *STAND*.',
        'Z {up} na stole to on ma problem. *STAND*.', 'To bomba, ale tyka u niego. *STAND*.', 'Cisza, spokój, {up} u krupiera. *STAND*.',
      ],
      soft: [
        'Miękkie {sum} jest już git. *STAND*.', 'Masz {sum}, starczy. *STAND*.', 'Nie psuj asa. *STAND*.', 'Taką rękę się oprawia w ramkę. *STAND*.',
        'As plus spokój to {sum}. *STAND*.', 'Zostaw, ładnie razem wyglądają. *STAND*.', 'Miękkie, ale dumne. *STAND*.', '{sum} z asem to już poziom. *STAND*.',
      ],
      tens: [
        'Dwudziestki się nie rozrywa. *STAND*.', 'SPLIT świeci, ale to pułapka. *STAND*.', 'Kto dzieli dychy, ten płacze. *STAND*.',
        '20! Łapy od SPLIT. *STAND*.', 'Dwie dychy to małżeństwo idealne. *STAND*.', '20 bije prawie wszystko. *STAND*.',
        'Rozdzielać 20? Kot właśnie prychnął. *STAND*.', 'Dwudziestka. Siedź i promieniej. *STAND*.', 'W filmach rozdzielają. W filmach. *STAND*.',
        'Chciwość ma tu swój guzik. Omijamy. *STAND*.', 'Z 20 się nie dyskutuje. *STAND*.',
      ],
    },
    double: {
      hard: [
        '*DOUBLE!* Takich okazji się nie przepuszcza.', 'Podwajaj, póki gorące. *DOUBLE!*', '{sum} na jego {up}? *DOUBLE*, bez gadania.',
        'Teraz! *DOUBLE!* Po to są monety.', 'Dziesiątek w talii jest najwięcej. *DOUBLE!*', 'Kasyno nie lubi tego guzika. *DOUBLE!*',
        'Jedna karta, podwójna kasa. *DOUBLE!*', 'Jak nie teraz, to kiedy? *DOUBLE!*', 'Matma aż klaszcze. *DOUBLE!*', 'Matma wysłała zaproszenie. *DOUBLE!*',
        'Gdyby miał twarz, toby zbladł. *DOUBLE!*', 'Złoty guzik nie świeci bez powodu. *DOUBLE!*', 'Stawka razy dwa, strach na pół. *DOUBLE!*',
        'To jest ten moment z filmów. *DOUBLE!*', '{sum} aż prosi o dychę. *DOUBLE!*',
      ],
      soft: [
        'As i słaby krupier? *DOUBLE!*', 'On ma {up}, ty asa. Dociśnij: *DOUBLE!*', 'Mało kto to zna: tu się podwaja. *DOUBLE!*',
        'Cichy sekret zawodowców: *DOUBLE!*', 'As trzyma drzwi, ty wchodzisz. *DOUBLE!*', 'On z {up} jest do ogrania. *DOUBLE!*',
      ],
      fives: [
        'Dwie piątki to 10, a 10 się podwaja. *DOUBLE!*', 'Żaden SPLIT. Piątki razem i *DOUBLE!*', 'Piątki w parze robią dychę. *DOUBLE!*',
        'SPLIT kusi, ale nie. Razem: *DOUBLE!*',
      ],
    },
    split: {
      aces: [
        'Dwa asy? *SPLIT!* Zawsze. Nawet przez sen.', 'Asy się rozdziela, choćby się paliło. *SPLIT!*', 'Para asów to dwa prezenty. *SPLIT!*',
        '12 z asów to marnotrawstwo. *SPLIT!*', 'Każdy as chce mieć własny dom. *SPLIT!*',
      ],
      eights: [
        '16 to dno, dwie ósemki to nadzieja. *SPLIT!*', 'Ósemki zawsze osobno. *SPLIT*.', 'Rozwód ósemek, bez alimentów. *SPLIT!*',
        'Najgorszą rękę da się naprawić. *SPLIT!*', 'Z jednej biedy dwie okazje. *SPLIT!*',
      ],
      other: [
        'Rozdziel je, razem tylko się męczą. *SPLIT*.', 'Dwie ręce, dwa razy więcej zabawy. *SPLIT!*', 'On ma {up}, więc dokładamy rękę. *SPLIT!*',
        'Para na takiego krupiera? *SPLIT!*', 'Para bez przyszłości. *SPLIT!*', 'Klonowanie rąk jest tu legalne. *SPLIT!*',
        'Im więcej rąk, tym lepiej. Spytaj ośmiornicę. *SPLIT!*',
      ],
    },
    // koronka stoi przy niższym procencie niż inny ruch, więc trzeba wyjaśnić dlaczego
    why: {
      paid: [
        '*{rival}* wygrywa częściej, ale *{best}* gra o dwie stawki.', 'Procent mniejszy, kasa większa. *{best}!*',
        'Szansa {win}%, za to stawka razy dwa. *{best}!*', 'Mniej procent, ale grasz o podwójne. *{best}!*', 'Nie procent się liczy, tylko zysk. *{best}!*',
        'Rzadziej, ale grubiej. *{best}!*', '*{rival}* bezpieczniej, *{best}* bogaciej.', '{win}% razy dwie stawki. Policz. *{best}!*',
      ],
      push: [
        'Wygranych mniej, ale remis też ratuje monety. *{best}*.', 'Procent to same wygrane. Dolicz remisy: *{best}*.',
        'Mniej wygranych, za to więcej remisów. *{best}*.', 'Remis to nie strata, więc *{best}*.', 'Mniejszy procent, mniejszy ból. *{best}*.',
        'Remis oddaje monety, a to też coś. *{best}*.', '{win}% to nie wszystko, są remisy. *{best}*.', 'Remis nie boli, więc liczę i jego. *{best}*.',
        'Procenty nie widzą remisów, ja tak. *{best}*.', '*{rival}* wygrywa częściej, *{best}* traci rzadziej.',
      ],
      risk: [
        '*{rival}* to dwa razy tyle do stracenia. *{best}*.', 'Dokładać monety, gdy on jest górą? Nie. *{best}*.', 'Kusi *{rival}*? Płacisz dwa razy. *{best}*.',
        'Dwie stawki na słabą rękę? *{best}*.', 'Procent ładny, rachunek brzydki. *{best}*.', '*{rival}* to drogi sposób na smutek. *{best}*.',
      ],
    },
    close: [
      'Rzut monetą. Tabela mówi *{best}*, to i ja.', 'W sumie wszystko jedno. Ja bym dał *{best}*.', 'Tu nawet zawodowcy się kłócą. *{best}*.',
      'Prawie po równo. Niech będzie *{best}*.', 'Pół na pół, z lekkim wiatrem na *{best}*.', 'Kot rzucił monetą. Wyszło *{best}*.',
      'Tu trudno o pomyłkę. *{best}*.', 'Różnica mniejsza niż napiwek. *{best}*.', 'Losowałbym, ale matma szepcze *{best}*.',
      'Oba ruchy prawie równe. *{best}* o włos.',
    ],
    doomed: [
      'Dobrego ruchu nie ma. Jest mniej zły: *{best}*.', 'Tego nie uratuje nawet kot. *{best}*.', 'Słabo to widzę. *{best}* boli najmniej.',
      'Kasyno już liczy monety. *{best}* i nadzieja.', 'Ciężko będzie. *{best}*.', 'Ładnie nie będzie. *{best}*.', 'Klimat jak w poniedziałek rano. *{best}*.',
      '{win}% to też szansa. *{best}*.', 'Cuda się zdarzają, czasem nawet tu. *{best}*.', 'Zagraj *{best}* i zrób niewinną minę.',
      'Stypa, ale z klasą. *{best}*.', 'Świece przygasły. To znak. *{best}*.', 'Tu się gra o honor. *{best}*.',
    ],
    oops: [
      '*Serio?!*', 'Ej, *nie to!*', 'Ała. *Ała.*', 'Mówiłem co innego...', 'Patrzę i *nie wierzę*.', 'O *nie nie nie*.', 'Odważnie. Głupio, ale *odważnie*.',
      'Kot zakrył oczy.', 'No dobra. *Twoje monety.*', 'I co, *lepiej ci?*', 'Matma właśnie *zemdlała*.', '*Przepraszam, co?*', 'Palec się *omsknął*, prawda?',
      'Cofnij! *A nie, nie da się.*', 'Zapiszę to *w teczce*.', 'A mogło być *tak pięknie*.', 'Dzwonki mi *opadły*.', 'Udam, że *tego nie było*.',
      'Krupier właśnie *zamówił deser*.',
    ],
    hmm: [
      'Hmm. *Ja bym tak nie grał.*', 'Może być, ale *mogło lepiej*.', 'Prawie. Tabela *kręci nosem*.', 'No... *niech ci będzie*.', 'Ujdzie. *W tłumie.*',
      'Nie najgorzej. *Nie najlepiej.*', 'Kot *uniósł jedno ucho*.', 'Tabela *westchnęła*.',
    ],
    good: {
      win: [
        'No i *tak się to robi*. Książkowo.', 'Statystyka się kłania. *Piękny ruch.*', 'Zagrane jak trzeba, *zapłacone jak trzeba*.', 'Matma 1, *kasyno 0*.',
        '*Czysta robota.* Aż miło popatrzeć.', 'I po co ja tu w ogóle *jestem?*', 'Tak trzymaj, a krupier *się rozpłacze*.',
        '*Brawo.* Nikomu nie powiem, że podpowiadałem.', 'Monety lubią *mądrych*.', 'Zasłużone. *Zapamiętaj ten układ.*',
        'Dobry ruch, dobry wynik. *Rzadki luksus.*', 'Elegancko. *Następna!*', '*Uuaa!* Gładko poszło.', 'Krupier udaje, że *nic się nie stało*.',
        'Tak wygląda *dobra decyzja*. Zrób jej zdjęcie.', 'I kto tu *rządzi?*', 'Kasyno notuje. *Nerwowo.*', 'Monety same *przyszły*. Grzeczne.',
        'Mózg plus karty. *Zestaw powiększony.*', 'To nie fart, to *tabelka*.', 'Ja tylko machałem. *To twoja robota.*', 'Ładnie. *Jak po sznurku.*',
        'Kot kiwnął głową. *Najwyższa ocena.*', 'Podręcznik by się *wzruszył*.', 'Jeden zero. *Rewanż od ręki?*',
      ],
      houseBust: [
        '*Krupier ma za dużo!* Cierpliwość popłaca.', 'Wyłożył się sam. *O to chodziło.*', 'Mówiłem, że się spoci. *I pękł!*',
        '*Za dużo!* Nie u ciebie, u niego.', 'O jedną kartę za daleko. *Dziękujemy!*', 'Krupier przesadził. *My liczymy monety.*',
        'Dobrał do *{his}*. Limit był 21.', 'Krupier: *{his}*. Regulamin: *21*.', 'Sam się załatwił, *a nam płaci*.',
        'I właśnie dlatego *on musi*, a ty możesz.', 'Zasada „dobieraj do 17” *mści się*.', 'Pękł jak *balon na odpuście*.', 'Nic nie mówi, ale *boli go*.',
        'Krupier się *przejadł*.', 'Miło, jak ktoś *przegrywa za nas*.',
      ],
      // wygrana z ręką, na której trzeba było wysiedzieć
      patience: [
        '{mine} i wygrana! *Cierpliwość 1, siła 0.*', 'Nic nie zrobić i wygrać. *Moje marzenie.*', 'Czekanie się *opłaciło*. Jak w kolejce.',
        'Krupier męczył się sam. *Nam to pasuje.*', 'Słaba ręka, *mocne nerwy*.', 'Wygrać z {mine}? *Na to trzeba spokoju.*',
      ],
      lose: [
        'Uuaa, nie pykło! Ale *statystyka mówi*, że było dobrze.', 'Pech, nie błąd. Zagrałbym *tak samo*.', 'Karty złośliwe, *ruch bez zarzutu*.',
        'Ręka przegrana, *charakter wygrany*.', 'Tak bywa. Na dłuższą metę *to się zwraca*.', 'Dobrze zagrane, *źle rozdane*.',
        'Nic nie zmieniaj. *To tylko wariancja.*', 'Ruch był dobry. *Talia ma humory.*', 'Boli, co? A i tak *było słusznie*.',
        'Matma ma rację, tylko *czasem się spóźnia*.', 'No była szansa. *Następnym razem.*', 'Zrobione dobrze, wyszło źle. *Jak ciasto w niedzielę.*',
        'Kasyno też czasem *ma dzień*.', 'Zły wynik, dobra głowa. *Trzymaj kurs.*', 'Procenty to nie *obietnice*.', 'Karty nie czytały *tabelki*.',
        'Przegrać też trzeba *umieć*. Umiesz.', 'Zrobiłbym to samo i *też płakał*.', 'Monety wyszły *na spacer*.', 'Nie ma winnych. *No, może krupier.*',
        'Tak przegrywają *zawodowcy*.', 'Jedna ręka *niczego nie znaczy*.', 'Statystyka prosi o *cierpliwość*.', 'Pech ma dziś *nadgodziny*.',
        'Zero pretensji do ciebie. *Do kart mam kilka.*', 'Kot się odwrócił. *Z szacunku.*',
      ],
      bust: [
        'Trzeba było dobrać i tyle. *Pech.*', 'Za dużo, ale *ruch był dobry*. Serio.', 'Zła karta, *dobra decyzja*.',
        'Stanie wyszłoby *jeszcze gorzej*. Wierz mi.', 'Akurat ta karta. *Akurat teraz.*', 'Karta jak *słoń w składzie porcelany*.',
        'Nie ta karta, *ale ten ruch*.', 'Ryzyko było znane. *Przyszło się przywitać.*', 'Pękło. *Najlepszym też pęka.*',
        'Stanie byłoby spokojniejsze. *I gorsze.*', 'O parę oczek za daleko. *Tabela i tak kiwa głową.*', 'Wyszło *{mine}*. Twarde lądowanie.',
        'Za dużo. *Jak na obiedzie u babci.*', 'Pech, i to *podręcznikowy*.',
      ],
    },
    // układy, o których się opowiada
    feat: {
      sevens: ['*7, 7, 7!* W automacie wyłyby syreny.', 'Trzy siódemki! *Zrób zrzut ekranu.*'],
      five: [
        '*{cards} kart* i dalej żyjesz! Szacun.', 'Zbierasz karty czy *grasz?* {cards} sztuk!', '{cards} kart w ręku. *Wachlarz gotowy.*',
        'Po kawałku, po kawałku i *wygrane!*',
      ],
      made: [
        '*Równe 21!* Krawiec nie uszyłby lepiej.', '21 z kawałków. *Puzzle ułożone.*', 'Co do oczka. *Zegarmistrz.*', '*21!* Nie blackjack, ale i tak klaszczę.',
        'Sam środek tarczy. *21.*',
      ],
    },
    // wynik o jedno oczko
    near: {
      win: ['O *jedno oczko!* Wystarczy.', '{mine} na {his}. *Na styk, ale nasze.*', 'Fotofinisz! *Wygrana o włos.*', 'Jedno oczko, *a cała stawka*.'],
      lose: [
        'O *jedno oczko*. Jedno!', '{his} na {mine}. *Centymetr od mety.*', 'Zabrakło *jednego*. Najgorszy gatunek przegranej.',
        'Jedno oczko różnicy. *Krupier udaje skromnego.*', 'Tak blisko, że *aż niegrzecznie*.',
      ],
      twenty: ['Miał *21* na twoje 20. Chamstwo.', '20 i przegrana? *Zgłoszę to kotu.*', 'Z 20 przegrywa się rzadko. *Właśnie dziś.*', 'Ręka piękna, *on bezczelny*.'],
    },
    slip: {
      win: [
        'Weszło, choć *{best}* było ciut lepsze.', 'Wygrana, ale *z małym grzeszkiem*.', 'Może być. Tabela wolała *{best}*.',
        'Szczęście przymknęło oko. *Ja nie.*', 'Weszło bokiem. Główne wejście to *{best}*.', 'Punkt za wynik, *pół za styl*.',
        'Nie czepiam się. *No dobra, trochę.*',
      ],
      lose: [
        'Mały błąd, mała lekcja: tu gra się *{best}*.', 'Blisko, ale lepsze było *{best}*.', 'Drobiazg, a kosztuje. *{best}* na przyszłość.',
        'Takie grosze zjadają portfel. *{best}*.', 'Do ideału zabrakło jednego słowa: *{best}*.', 'Pomyłka jak okruszek. Lepiej *{best}*.',
        'Tabela szeptała *{best}*. Cicho, przyznaję.',
      ],
    },
    blunder: {
      win: [
        'Udało się, ale to *czyste szczęście*. Nieładnie.', 'Wygrana jest, ale *ruch był zły*. Ja to widziałem.', 'Fart. *Goły, bezczelny fart.*',
        'Nie ucz się z tego. *Proszę.*', 'Kasyno liczy, że zagrasz tak *znowu*.', 'Źle, ale z efektem. *Nie mów nikomu.*', 'Głupi ma szczęście. *Bez urazy.*',
        'Monety twoje, *wstyd też*.', 'Czasem nawet to wchodzi. *Czasem.*', 'Los dał nagrodę *przez pomyłkę*.', 'Wygrana *na bezczela*.',
        'Tabela prosi, *żeby o tym zapomnieć*.', 'Raz na ruski rok. *Właśnie minął.*',
      ],
      lose: [
        'No i *zbambusione*. Było słuchać Bolca.', 'I po co to było? *Matma ostrzegała.*', 'Zdziwienie? *U mnie żadnego.*', 'Bolec mówił. *Bolec zawsze mówi.*',
        'Krupier dziękuje *za napiwek*.', 'To była lekcja. *Płatna.*', 'Tak się karmi kasyno. *Smacznego.*', 'Następnym razem *{best}*. Błagam.',
        'Nawet kot wiedział, że *{best}*.', 'Matma wysłała *fakturę*.', 'Tu pasowało *{best}*. Jak ulał.', 'Krupier chce *twój autograf*.',
        'Zapamiętaj ten ból. Leczy go *{best}*.', 'Bolec 1, *intuicja 0*.',
      ],
    },
    push: {
      good: [
        'Remis. *Nikt nie płacze*, gramy dalej.', 'Monety wracają *do domu*.', 'Tyle emocji i *nic*.', 'Oddał, co twoje. *Następna?*',
        'Remis. Kot nawet *nie drgnął*.', 'Remis. *Jak pogoda w listopadzie.*', 'Nikt nie wygrał, *nikt nie marudzi*.', 'Monety zrobiły kółko i *wróciły*.',
        'Po równo. *Nuda, ale tania.*', 'Remis to wygrana *dla leniwych*.', 'Zero do zera *po dogrywce*.', 'Darmowa rozrywka. *Dosłownie.*',
      ],
      high: [
        'Po *{mine}* na głowę. Co za uprzejmość.', '{mine} i tylko remis? *Skandal.*', 'Taka ręka i *nic z tego*. Zapamiętam mu to.',
        'On też miał {mine}. *Co za tupet.*',
      ],
      bad: ['Remis po takim ruchu? *Bierz i uciekaj.*', 'Uszło na sucho. *Tym razem.*', 'Remis z takim ruchem *to prezent*.', 'Monety wróciły *cudem*. Mówię poważnie.'],
    },
    natural: {
      win: [
        '*BLACKJACK!* Tego się nie uczy, to się ma.', 'As i dycha. *Poezja.*', 'Trzy do dwóch, *proszę państwa!*', '*BLACKJACK!* Kot wstał. To coś znaczy.',
        'Zero pracy, półtora zysku. *Szanuję.*', 'Rozdanie jak z bajki. *Uuaa!*', '*BLACKJACK!* Idę podzwonić dzwonkami.', '21 w dwóch kartach. *Elegancja.*',
        'Od razu 21. *To ja sobie usiądę.*', '*BLACKJACK!* Krupier szuka drobnych.', 'Trafia się raz na 21 rąk. *Serio, 21!*',
      ],
      push: [
        'Dwa blackjacki i remis. *Okrutne.*', 'On też miał. *Bezczelny.*', 'Blackjack na blackjacka. *Nie wierzę.*',
        'Taki układ i *zwrot kosztów*. Boli.',
      ],
      house: [
        'Blackjack krupiera. *Nic się nie dało zrobić.*', 'Miał to pod spodem *cały czas*.', 'Tu nie było ruchu. *Oddychaj.*',
        'Blackjack? U niego? *Przypadek. Chyba.*', 'Blackjack z pudełka. *Nikt nie zawinił.*', 'On raz na jakiś czas *też musi*.',
        'Szybko poszło. *Jak u dentysty.*', 'Krupier nawet *nie drgnął*.', 'Zabolało? Mnie też. *Dalej.*',
      ],
    },
    doubled: {
      win: [
        '*Podwójnie!* Widzisz, po co jest ten guzik?', 'DOUBLE wszedł *jak w masło*.', '*Dwa razy tyle!* Krupier sprawdza rachunek.',
        'Złoty guzik i *złote monety*.', 'Odwaga z matmą? *Najlepsza para.*', 'Krupier wypłaca *i wzdycha*.', '*Razy dwa!* Kot aż policzył.',
        'Takie ręce *robią wynik*.', 'Podwójnie znaczy *podwójnie*.',
      ],
      lose: [
        'DOUBLE nie wszedł, ale *było warto*.', 'Podwójny ból, *dobra decyzja*.', 'Raz boli, a *średnio zarabia*.', 'Razy dwa działa *w obie strony*.',
        'Nie weszło, ale *dalej bym podwajał*.', 'Jedna karta i taka? *No wiesz co.*', 'Dobry DOUBLE *też przegrywa*. Rzadziej.',
        'Podwójnie boli, *potrójnie uczy*.',
      ],
    },
    splitted: {
      win: [
        'Wszystkie ręce *twoje!*', 'Rozdzielone i *wygrane*. Klasa.', 'Klonowanie *popłaca*.', 'Krupier płaci *kilka razy*. Cudnie.',
        'Z jednej pary *taki urodzaj*.',
      ],
      lose: [
        'Split nie pomógł, *ale próba słuszna*.', 'Dwa razy nic. *Zdarza się.*', 'Rozwód się *nie udał*.', 'Plan był dobry. *Obsada zawiodła.*',
        'Rozdzielone, *a nieszczęście wspólne*.',
      ],
      mixed: [
        'Jedna weszła, jedna nie. *Życie.*', 'Raz tak, raz siak. *Klasyka splitu.*', 'Raz na wozie, *raz pod wozem*.', 'Jedna płaci *za drugą*.',
        'Remisik w rodzinie. *Zgoda musi być.*',
      ],
    },
    streak: {
      win: [
        'Seria {streak}! *Świece aż trzeszczą.*', '{streak} z rzędu. *Nie wstawaj od stołu.*', 'Passa {streak}! Krupier *luzuje kołnierzyk*.',
        '{streak} z rzędu. *Kot przestał spać.*', 'Passa {streak}. *Nie zmieniaj nawet krzesła.*', '*{streak}!* Krupier sprawdza, czy nie śni.',
        'Idzie jak burza. *{streak} i leci dalej.*', 'Passa {streak}. *Kto tu kogo uczy?*',
      ],
      lose: [
        'Seria w plecy. *To się odwróci. Kiedyś.*', 'Znowu nic. Zmniejsz stawkę, *nie ambicje*.', 'Talia się obraziła. *Pogłaszcz kota.*',
        'Karty *nie pamiętają*, że już {streak} w plecy.', 'Gorsza chwila. *Stawka w dół, głowa w górę.*', 'Seria jak z horroru. *Świece pasują.*',
        'Przerwa to też *dobry ruch*.', 'Tu nikt nie odrabia na siłę. *Spokojnie.*',
      ],
    },
    big: [
      '*+{net}!* Uuaa, stawiasz pizzę!', '*+{net}!* Krupier wyszedł zapalić.', '*+{net}!* Kot chce swój udział.', '*+{net}!* Kasyno wpisze to w koszty.',
      '*+{net}!* Krupier liczy dwa razy.', '*+{net}!* Kupuję większe dzwonki.',
    ],
    // po dłuższym siedzeniu, bez zatrzymywania gry
    session: {
      long: [
        '*{n} rąk!* A miało być pięć minut.', '{n} rąk za nami. *Kawa wystygła.*', 'To już {n}. *Kolejka ruszyła? Sprawdź.*',
        '*{n}* rąk. Krupier zna cię już po kliknięciu.',
      ],
      longer: [
        '*{n} rąk.* Woda, okno, rozprostować nogi.', '{n} rąk! *Kot przypomina o mruganiu.*', '{n}. Stół nie ucieknie, *obiad może*.',
        'Po {n} rękach *przerwa to dobry ruch*.',
      ],
    },
    bets: {
      max: [
        '*500?* Kasyno już parzy ci kawę.', 'Maks na stół. *Portfel przełknął ślinę.*', 'Grubo. *Portfel chudnie równie szybko.*',
        'Najwyższa stawka, *najwyższe tętno*.', 'Po 500 na raz? *Krupier lubi takich gości.*',
      ],
      min: ['Dyszka? *Z takim portfelem?*', 'Skromnie. *Krupier szykuje drobne.*', 'Mała stawka, *spokojny sen*.'],
    },
    insurance: {
      ask: [
        'Z zabezpieczeniem to *nie ma zabawy*.', 'Zabezpieczenie? *My tu gramy na żywioł.*', 'Kasyno samo proponuje. *To już podejrzane.*',
        'Bez zabezpieczenia jest *więcej emocji*.', 'Ma dychę w {ins}%, a opłaca się od 34%. *Odpuść.*', 'Jak kasyno chce pomóc, *łap się za portfel*.',
        'Składka zjada zysk. *Klasyka ubezpieczeń.*', 'Bezpiecznie to jest *w domu*.', 'Polisa za pół stawki? *Dziękujemy, postoimy.*',
        'To ubezpieczenie ubezpiecza *kasyno*.', 'Ładnie prosi, *brzydko liczy*.', 'Dycha w {ins}%, a poza tym *płacisz za strach*.', 'Nie. *Po prostu nie.*',
        'Kot się nie ubezpiecza, *a ma dziewięć żyć*.',
      ],
      took: [
        'Dobra, dobra. *Kask też założysz?*', 'Phi. *Bezpieczeństwo przede wszystkim.*', 'Romantyzm *właśnie umarł*.', 'Zapnij też *pasy*.',
        'Kasyno *dziękuje za składkę*.', 'No trudno. *Kocyk podać?*',
      ],
      declined: [
        '*I to rozumiem!*', 'Bez polisy. *Szanuję.*', 'Na żywioł! *Uuaa!*', 'I prawidłowo. *Polisa płacze w kącie.*', 'Odwaga z *uzasadnieniem*.',
        'Kasyno *liczyło na inną odpowiedź*.',
      ],
      saved: [
        'No proszę, *polisa zadziałała*. Nie przyzwyczajaj się.', 'Tym razem zabezpieczenie *się przydało*. Fart.',
        'Zepsuty zegar też *dwa razy dziennie ma rację*.', 'Raz na jakiś czas *nawet to wchodzi*.',
      ],
    },
    idle: [
      'Halo? *Karty stygną.*', 'Spokojnie, krupier ma *całą wieczność*.', 'Mogę zanucić, jak to *pomoże*.', 'Meeting się zaczął, *co?*',
      'Kot już śpi. *Ty nie musisz.*', 'Mrugnij dwa razy, jeśli *potrzebujesz pomocy*.', 'Świece się wypalają, *wiesz?*', 'Myślenie boli? *Przejdzie.*',
      'Kolejka ruszyła, *czy co?*', 'Krupier właśnie *postarzał się o rok*.', 'Jeśli to scroll, *to się obrażam*.', 'Twój przystanek? *Nie przegap.*',
      'Cisza. *Słychać, jak kot śni.*', 'Policzyłem świece. *Dwa razy.*', 'Dzwonki mi *rdzewieją*.', 'Kartom *zimno w plecy*.',
      'Ktoś coś mówi? *Kiwaj głową i graj.*',
    ],
    poke: [
      'Ej, *łapy!*', '*Łaskocze!*', 'Klikaj w przyciski, *nie we mnie*.', 'Za szturchanie *nie płacą*.', 'Mam ci oddać? *No.*',
      'Jeszcze raz i *podpowiadam źle*.', 'Bolec. Nie *guzik*. *Bolec.*', 'Dzwonki są *do ozdoby*.', 'I co, *fajnie ci?*', 'Nos jest *prawdziwy*. Zostaw.',
      'Nie jestem *automatem*. Reszty nie wydaję.', 'Dobra, *policzyłem to sobie*.', 'Szturchaj krupiera. *On nie zauważy.*',
      'Tak, jestem *miękki*. I co z tego?', 'Blond jest *naturalny*. Nie sprawdzaj.',
    ],
    sheet: {
      hint: ['Gubisz się? W rogu masz *ściągę*.', 'Nie zgaduj. *Ściąga* leży w prawym rogu.', 'Podpowiem: *kolorowa ikona* w rogu to ściąga.'],
      back: [
        'Większość kasyn pozwala na ściągę. *Serio.*', 'Ściąga? *Nic nie widziałem.*', 'Wkuj to, a *kasyno zapłacze*.', 'I co, *kto miał rację?*',
        'Kolorowe, co? *Własna robota.*', 'Szybki rzut oka i *od razu mądrzej*.', 'Na egzaminie by *wyrzucili*. Tu wolno.',
        'Kolory wchodzą łatwiej niż *hasło do wi-fi*.',
      ],
    },
    // środkowy palec: po ruchu, na który brak słów, i za ciągłe szturchanie
    finger: {
      move: [
        'Nie mam słów. *Mam palec.*', 'Strategię mam w palcu. *W tym.*', 'Za taki ruch należy się *tylko to*.', 'Tak, to dla ciebie. *Zapracowane.*',
        'Kasyno dziękuje, *a ja pozdrawiam*.', 'Chcesz rady? *Proszę bardzo.*', 'To nie przypadek. *To od serca.*', 'Cała strategia w *jednym geście*.',
        'Recenzja ruchu: *jeden palec na pięć*.', 'To nie wróżba. *To podsumowanie.*',
      ],
      poke: [
        'Szturchasz? *No to masz.*', 'Prosisz się. *I proszę bardzo.*', 'Oddaję. *Z nawiązką.*', 'Dzwonki się zepsuły. *Palec działa.*',
        'Ostrzegałem. *Palec nie ostrzega.*', 'Proszę. *Pamiątka z kasyna.*',
      ],
    },
    cat: [
      'Talia lubi cię *bardziej niż krupier*.', 'Nie rozpieszczaj jej. *Ona tu pracuje.*', 'Talia. Od talii kart. *Sam wymyśliłem.*',
      'Mruczy. *To na szczęście. Chyba.*', 'Kot tasuje, my gramy. *Uczciwy podział.*', 'Talia śpi *19 godzin*. Przez resztę tasuje.',
      'Ma swoją teczkę. *Same skreślone myszy.*', 'Głaskanie *nie zmienia szans*. Sprawdzałem.', 'Raz zasnęła na asie. *Nikt jej nie budził.*',
      'Kartami się dzieli. *Miską nigdy.*', 'Ogon w lewo znaczy *nic*. W prawo też.',
    ],
    dealer: [
      'On nie gada. *Nigdy nie gadał.*', 'Nie zaczepiaj go. *Serio.*', 'Nikt nie widział jego twarzy. *Nawet ja.*', 'Pracuje tu od zawsze. *Dosłownie.*',
      'Kiedyś mrugnął. *Do dziś się o tym mówi.*', 'Pod kapeluszem ma *drugi kapelusz*.', 'Nie je, nie pije, *nie odpisuje*.',
      'Dobiera do 17, bo *tak mu kazali*.', 'Zapytałem o imię. *Zgasła świeca.*', 'Napiwków nie bierze. *Krępujące.*', 'Na firmowym zdjęciu *go nie widać*.',
    ],
    candle: [
      'Ciemniej i od razu *ciekawiej*.', 'Oszczędzasz na świecach? *Szanuję.*', 'Zgaś wszystkie, a zobaczysz... *a nie, nic nie zobaczysz*.',
      'Romantycznie. *Tylko krupier się wierci.*', 'Zapal z powrotem, *bo nie widzę kart*.', 'Prąd? *Nie w tym zamku.*',
    ],
    welcome: {
      first: ['Siema, jestem *Bolec*. Klikaj *ROZDAJ*, a ja podpowiem.'],
      any: [
        'Postaw coś i *ROZDAJ*. Będę patrzył ci na ręce.', 'Znowu ty! Krupier się ucieszył. *Po swojemu.*', 'Stawka, *ROZDAJ*, reszta to matma.',
        'Bolec na posterunku. *Rozdawaj!*', 'Dziś uczymy się *wygrywać mądrze*.', 'Krzesło jeszcze ciepłe. *Siadaj.*', 'Kolejka? Autobus? Nuda? *Dobry adres.*',
        'Krzesło to samo, *szczęście nowe*.', 'Monety na stół, *smutki pod stół*.', 'Patrz na mnie, słuchaj tabeli. *Albo odwrotnie.*',
        'Zaczynamy grzecznie. *Potem się zobaczy.*', 'Kot przetasował. *Można siadać.*', 'Pięć minut? *To jakieś trzydzieści rąk.*',
      ],
      night: [
        'O tej porze grają *tylko najlepsi*.', 'Późno. *Karty to lubią.*', 'Cicho, *karty śpią*. Budzimy?', 'Sen jest dla tych, *co nie mają asa*.',
        'Jedna ręka i spać. *Jasne.*',
      ],
      work: [
        'W pracy, co? *Nic nie widziałem.*', 'Do spotkania zdążymy *trzy rozdania*.', 'Oficjalnie to *szkolenie z ryzyka*.',
        'Szef idzie? *Udawaj, że to Excel.*', 'Mikrofon wyciszony? *Ja mówię szeptem.*', 'Karta pracy, *karty do gry*. Prawie to samo.',
      ],
      resume: ['Twoja ręka czekała. *Ja też.*', 'Wracamy do *przerwanej ręki*.', 'Nikt nic nie ruszał. *Kot pilnował.*', 'Na czym stanęło? *Właśnie na tym.*'],
      graduate: ['No to teraz *na serio*. Klikaj *ROZDAJ*.', 'Teoria za nami. *Stawka i jazda!*', 'Dyplom wydrukuję później. *Teraz ROZDAJ.*'],
    },
    lesson: {
      goal: ['Siema, tu *Bolec!* Kto bliżej *21*, ten bierze monety.'],
      values: ['Ile warte są karty? *Dotknij i zobacz.*'],
      number: ['Zwykła karta: *tyle, ile na niej stoi*.'],
      face: ['Walet, dama, król: *każdy po 10*.'],
      ace: ['As: *1 albo 11*, co ci bardziej pasuje.'],
      hit: ['Masz *9*, czyli mało. *HIT* i dobierasz kartę.'],
      stand: ['*19!* Lepiej nie ruszać. *STAND*, czyli stoisz.'],
      dealer: ['Teraz on. Poniżej *17* musi dobierać, *zawsze*.'],
      won: ['Ponad 21 to *ZA DUŻO*. Wyleciał, monety *twoje!*'],
      danger: ['*16*, paskudna ręka. Dobierz i *zobacz, co grozi*.'],
      lost: ['*ZA DUŻO* i po stawce. Dlatego czasem *lepiej stać*.'],
      best: ['A teraz *najlepszy układ* w całej grze...'],
      natural: ['As i dycha na start: *BLACKJACK!* Płaci *3 do 2*.'],
      double: ['*DOUBLE* to stawka razy dwa i *jedna* karta.'],
      doubled: ['*21* bije 19. Podwójna stawka, *podwójny zysk!*'],
      split: ['Para? *SPLIT* robi z niej *dwie osobne ręce*.'],
      splitted: ['Dwie ręce, *dwie wygrane*. Kumasz bazę!'],
      finale: ['I to tyle, *umiesz w BJ!* Gdzie siadamy?'],
    },
    wild: {
      lose: [
        'Wpadam tylko powiedzieć: *zbambusione*.', 'Nie mogłem na to patrzeć. Tu się gra *{best}*.', 'Psst. Następnym razem *{best}*.',
        'Krupier postawi ci pomnik. *Z twoich monet.*', 'Ten ruch było słychać *zza kotary*.', 'Szkółka jest *piętro niżej*.', 'Matma płacze. *Ja prawie.*',
        'Przerywam przerwę: tu gra się *{best}*.', 'Miałem wolne. *Ale to trzeba skomentować.*', 'Kotara się *zatrzęsła*. To ja, ze śmiechu.',
        'Kasyno pyta o *twój grafik*.', 'Na żywioł, tak. *Ale bez przesady.*', 'Bardzo odważnie. *Bardzo drogo.*',
      ],
      win: [
        'Zły ruch, dobry wynik. *Nie przyzwyczajaj się.*', 'Szczęście ma dziś dyżur. *Rozum nie.*', 'Wygrało! *Ale mnie oczy bolą.*',
        'Tak się nie gra. *Gratulacje.*', 'Kasyno w szoku. *Ja też.*', 'Nie wiem, co to było, *ale zadziałało*.', 'Gdybym nie widział, *tobym nie uwierzył*.',
        'Karty dziś *przymykają oko*.', 'Źle zagrane i wypłacone. *Idę się położyć.*', 'Tabela prosi o *minutę ciszy*.',
        'Wynik jak marzenie, ruch *jak koszmar*.',
      ],
      longshot: [
        '{win}% szans i *weszło!* Uuaa!', 'To nie miało prawa się udać. *A jednak!*', 'Krupier przetarł oczy. *Tak myślę.*', 'Z takiej ręki? *No szacun.*',
        'Przy {win}% *wypada się zdziwić*.', 'Było {win}% szans. *Wystarczyło.*', 'Tabela mówiła „raczej nie”. *A tu proszę.*',
        'Kot otworzył *jedno oko*. To dużo.', 'Z niczego coś. *Krupier żąda powtórki.*', 'Prosto z dna *na szczyt*. Uuaa!',
      ],
      natural: [
        '*BLACKJACK!* Wpadłem tylko poklaskać.', 'Słyszałem okrzyk. *To był mój.*', '*BLACKJACK!* Dzwonki same zadzwoniły.', 'Wpadłem na oklaski. *Klap, klap.*',
        '21 od ręki. *Wracam za kotarę.*', 'Raz na 21 rąk. *Akurat musiałem to zobaczyć.*',
      ],
      streak: [
        '{streak} z rzędu! *Musiałem to zobaczyć.*', 'Co tu się *wyprawia?!* {streak} z rzędu!', '*{streak} z rzędu!* Kasyno gasi światło.',
        'Liczyłem zza kotary: *{streak}*. Szok.', '{streak} z rzędu? *Zostaw coś innym.*',
      ],
      slump: [
        '{streak} w plecy. *Trzymaj się tam.*', 'Talia dziś gryzie. *Mniejsza stawka?*', '{streak} w plecy. Karty *nie mają pamięci*.',
        'Przyniosłem *chusteczki*. I radę: stawka w dół.', 'Może kawa? *Stół nie ucieknie.*', 'Zła seria. *Przerwa też jest ruchem.*',
      ],
      big: [
        '*+{net}?!* Dla tego wyszedłem zza kotary.', '*+{net}!* Pożyczysz?', '*+{net}!* Krupier prosi o przerwę.', 'Słyszałem brzęk. *+{net}*, tak?',
        '*+{net}!* Mój sklepik już się cieszy.', '*+{net}!* Kot zamówił łososia.',
      ],
      allin: [
        'Wszystko na stół? *Muszę to zobaczyć.*', 'Cała kasa? *Szanuję i się boję.*', 'Wszystko? *Trzymam kciuki i dzwonki.*',
        'Va banque. *Nawet świece zamilkły.*', 'Całość na środek. *Ja nie patrzę.*', 'Cały majątek? *Aż wstrzymuję oddech.*',
      ],
    },
    ticket: {
      rescue: [
        'Pusto w kieszeni? *Bolec ma zdrapkę.*', 'Kasyno wygrało bitwę. *Drap, gramy dalej.*', 'Nie płacz. *Zdrap.*', 'Zero? *Zero to świetny początek.*',
        'Krupier bierze, *Bolec daje*.', 'Na dno też trzeba *umieć dojść*. Drap.',
      ],
      again: [
        'Drugi raz dziś? *Dostajesz mniej.*', 'Znowu pusto? Ta jest *mniejsza*. Jutro wraca duża.', 'Bolec też ma budżet. *Tniemy koszty.*',
        'Druga zdrapka jest *chudsza*. Taki budżet.', 'Rada gratis: *mniejsze stawki*. I zdrapka.',
      ],
      scraps: [
        'Zostały *drobne*. Graj po 10, jutro dam więcej.', 'Kasa na dziś *wydana*. Na małe stawki starczy.', 'Skarbonka pusta. *Ostatnie grosze* i gramy.',
        'To z mojej *świnki skarbonki*. Graj drobno.', 'Kieszenie wywrócone. *Masz, co było.*',
      ],
      reserve: [
        'Pusto? *To teraz zapasy.* Drap.', 'Portfel pusty, ale *masz zdrapki*.', 'Po to się je zbiera. *Drap!*', 'Na czarną godzinę? *Właśnie wybiła.*',
        'Zapasy jak u chomika. *Drap!*',
      ],
      stack: [
        'Kolejna zdrapka. *Masz już {n}.*', 'Zapas rośnie: *{n}*. Na czarną godzinę?', '*{n}* w kieszeni. Drap, kiedy chcesz.',
        'Dorzucam do stosiku. *Już {n}.*', 'Stosik: *{n}*. Nie psują się, spokojnie.', 'Kolekcjonerska żyłka? *Masz {n}.*',
      ],
      wait: [
        'Co *{n} rozdań* daję zdrapkę. Do tej *jeszcze {left}*.', 'Zdrapka zawsze wygrywa. *Jeszcze {left}* i drapiesz.',
        'Dostaniesz ją też, *gdy zbankrutujesz*. Nie polecam.', 'Za wytrwałość, nie za wygrane. *Jeszcze {left}.*', 'Bilet się drukuje. *Jeszcze {left}.*',
        'Cierpliwość popłaca *co {n} rozdań*. Zostało {left}.', 'Zwykle parę stów, *czasem parę tysięcy*. Jeszcze {left}.',
      ],
      bonus: [
        '*{n} rozdań!* Masz zdrapkę. *Stuknij w bilet.*', 'Za wytrwałość. *Stuknij w bilet i drap!*', 'Bilet od Bolca. Nie pytaj skąd, *drap*.',
        'Minęło *{n} rozdań*. Drukarka coś wypluła.', 'Bilet dla wytrwałych. *Stuknij i drap.*', '{n} rozdań, jedna zdrapka. *Uczciwy kurs.*',
        'Paznokieć gotowy? *Bilet czeka.*',
      ],
      done: [
        '*+{total}!* Tylko nie na ubezpieczenia.', '*+{total}!* Bierz, zanim się rozmyślę.', '*+{total}!* Wracamy do stołu.',
        '*+{total}!* Nie wydaj od razu. Albo wydaj.', '*+{total}!* Paznokieć wart złota.', '*+{total}!* Kot nic nie dostał. Obraził się.',
        '*+{total}!* Krupier udaje, że nie widzi.', '*+{total}!* Od Bolca, z miłością.',
      ],
    },
    visit: {
      first: ['To twoja *karta gościa*. Pieczątka za każdy dzień u nas.'],
      next: [
        'Nowy dzień, *nowa pieczątka*.', 'Miło, że wpadasz. *Podbijamy kartę.*', 'Obecność *odnotowana*. Należy się.',
        'Krupier wyciągnął pieczątkę. *Poważna sprawa.*', 'Stuk! *Kolejny dzień do kolekcji.*', 'Krzesło cię *poznało*. Pieczątka też.',
        'Za samo przyjście *należy się premia*.', 'Stali goście mają *lepiej*. Proszę.', 'Karta prosi o *kolejny stempel*.',
      ],
      back: [
        'Dawno cię nie było. *Pieczątki nie przepadły.*', 'O, kto wrócił! *Karta czekała.*', 'Kurz starty, karta gotowa. *Wchodź.*',
        'Już myślałem, że *masz życie*. Witaj!',
      ],
      last: [
        'Ostatnie pole. *Kasyno stawia.*', 'Siódma pieczątka! *Teraz będzie grubo.*', 'Ostatnia pieczątka. *Werble, proszę.*',
        'Siódmy dzień. *Nawet krupier wstał.*',
      ],
      done: [
        '*+{total}.* Jutro czeka *{next}*.', '*+{total}* na dobry start. Od jutra *{next}*.', 'Proszę, *+{total}*. Kolejny dzień to *{next}*.',
        '*+{total}* za obecność. Od jutra czeka *{next}*.', '*+{total}!* A kolejny dzień daje *{next}*.', 'Łap *+{total}*. Po północy będzie *{next}*.',
      ],
      full: ['*+{total}* i zdrapka! Karta pełna, *zaczynamy nową*.', '*+{total}* i zdrapka. *Karta do ramki!*', 'Komplet! *+{total}* i zdrapka ekstra.'],
    },
    menu: {
      first: ['Siema! Jestem *Bolec*. Na co masz *ochotę?*'],
      dark: ['Ciemno. *Idę po zapałki.*', 'Kto zgasił? *Dobra, szukam zapałek.*', 'Nic nie widzę. *Nie ruszaj się, zaraz wrócę.*'],
      light: ['Wracam! *Coś mnie ominęło?*', 'O, jaśniej. *Zapałek i tak nie było.*', 'Jest światło! *To na czym stanęło?*'],
      any: [
        'Siema! To na co masz *ochotę?*', 'O, znajoma twarz! *Co dziś gramy?*', 'Wchodź, wchodź. *Stół już nagrzany.*',
        'Krupier o ciebie pytał. *Znaczy, spojrzał.*', 'Scrollowanie poczeka. *Siadaj.*', 'Pięć minut? *Jasne. Wszyscy tak mówią.*',
        'Kot tasuje, świece płoną. *Gramy?*', 'Kolejka stoi? *My siedzimy.*', 'Karty gotowe, *krupier jak zwykle*.', 'Wybierz kafelek. *Ja wybiorę minę.*',
        'Internet poczeka. *As nie będzie.*', 'Jedna ręka? *Nikt nigdy nie zagrał jednej.*', 'Palec i tak się nudzi. *Zatrudnijmy go.*',
        'Czuję dziś *dobre karty*. Wczoraj też czułem.', 'Tu nie ma reklam. *Są tylko moje żarty.*', 'Wstęp wolny. *Z wyjściem trudniej.*', 'Nowa fryzura. *Ani słowa.*', 'Sześć talii w szuflerze. *Licz na szczęście, nie karty.*',
      ],
      night: [
        'Nie śpisz? *My też nie.*', 'O tej porze karty *szepczą*.', 'Po północy stół jest *najcichszy*.', 'Cały dom śpi, *a stół nie*.',
        'Nocna zmiana *melduje gotowość*.', 'Ciemno? *My mamy świece.*', 'Wyspać się można *jutro*.',
      ],
      morning: ['Dzień dobry! *Kawa, as i można żyć.*', 'O tej porze krupier *ziewa*. Po swojemu.', 'Autobus spóźniony? *Stół punktualny.*'],
      work: [
        'Meeting się dłuży? *Stół nie.*', 'Kamerka wyłączona? *To gramy.*', 'Kawa, karty, *kalendarz poczeka*.', 'Mail może poczekać *jedną rękę*.',
        'Kto wymyślił spotkanie *o spotkaniu?*', 'Status: *zaraz wracam*. Gramy!', 'Excel też ma tabelki. *Nasza płaci.*',
        'Przerwa na kawę? *Przerwa na karty.*', 'Prezentacja się ładuje? *My już gotowi.*',
      ],
      monday: ['Poniedziałek. *Tu przynajmniej rozdają.*', 'Strategii na poniedziałek brak. *Na karty jest.*', 'Tydzień zaczyna się *od asa*. Oby.'],
      friday: ['Piątek! *Krupier włożył ten sam strój.*', 'Weekend puka. *Otwieramy kartami.*', 'Piątek po pracy. *Najlepsze krzesło wolne.*'],
      weekend: ['Weekend! *Budzik niech się wstydzi.*', 'Sobota, niedziela, *stół się nie dzieli*.', 'Wolne? *Kot ma wolne cały tydzień.*'],
      // dni z kalendarza, nazwy zna occasion() w game/coach.js
      days: {
        newyear: ['Szczęśliwego *nowego rozdania!*', 'Postanowienie na ten rok? *Stać na 17.*'],
        valentine: ['Walentynki. *Kier dziś w cenie.*', 'Krupier dostał kartkę. *Dwójkę trefl.*'],
        blackjack: ['Dziś *Dzień Blackjacka!* Serio, jest taki.', 'W USA piszą dziś 3/2. *Tyle płaci blackjack!*'],
        fools: ['Dziś krupier dobiera do 30. *Prima aprilis.*', 'W szuflerze same asy. *Żartuję. Sześć uczciwych talii.*'],
        halloween: ['Krupier dziś *bez przebrania*.', 'Buu! *To tylko ja. I gość bez twarzy.*'],
        xmas: ['Wesołych! *Wolne krzesło dla gościa czeka.*', 'Uszka zjedzone? *To do stołu. Tego drugiego.*'],
        eve: ['Do północy zdążymy *parę rąk*.', 'Trzy, dwa, jeden... *rozdajemy!*'],
        friday13: ['Piątek 13. *Karty nie znają kalendarza.*', 'Piątek 13. *Ręka z 13 jest gorsza.*'],
        twentyone: ['Dziś *21*. Lepszej daty nie będzie.', '21. dzień miesiąca. *To znak. Albo kalendarz.*'],
      },
      won: ['Ostatnio *+{net}*. Krupier źle sypia.', 'Pamiętam to *+{net}*. Kasyno też.', '*+{net}* ostatnim razem. Dokładka?'],
      lost: ['Ostatnio *-{net}*. Karty już zapomniały.', 'Było *-{net}*. Dziś nowa talia.'],
      rich: [
        'Uuaa, *{balance}* monet! Pożyczysz?', 'Z taką kasą *krupier ci się kłania*.', '*{balance}?* Wezwę ochronę. Dla krupiera.',
        'Przy *{balance}* kasyno mówi „dzień dobry”.', '*{balance}* monet. A ja mam trzy dzwonki.',
      ],
      poor: [
        'Cienko z monetami. *Odegramy się.*', 'Kieszeń lekka, *serce mężne*.', 'Portfel na diecie. *Karty na deser.*', 'Monet mało, *miejsca dużo*. Siadaj.',
        'Spokojnie, *Bolec ma zdrapki*.',
      ],
      resume: [
        'Przerwana ręka *dalej leży na stole*.', 'Krupier czeka na *twój ruch*. Od dawna.', 'Karty leżą, jak leżały. *Twój ruch.*',
        'Na stole coś *stygnie*. Twoja ręka.',
      ],
      poke: [
        'Nie ja, *kafelki!*', '*Łaskocze!*', 'Wybierz coś, *zanim zasnę*.', 'Trzy kafelki. *Dasz radę.*', 'Ja jestem *od gadania*. Klika się kafelki.',
        'Jeszcze raz, *a zmienię ci język*.', 'Au! *To była ręka do kart.*', 'Nie macaj, *graj*.',
      ],
      english: ['Hej, wracamy do *polskiego*. Uff.'],
      badge: [
        'W teczce masz *nową odznakę*. Zajrzyj do rogu.', 'Coś ci wpadło *do teczki*. Lewy górny róg.', 'Teczka ci *spuchła*. Nowa odznaka!',
        'Coś błyszczy w teczce. *Sprawdź, nie kłamię.*',
      ],
      shop: [
        'Mam *sklepik*. Wejście w rogu, nic nie wciskam.', 'Monety palą w kieszeń? *Sklepik otwarty.*', 'Kotka chce *nowe futro*. Ja tylko przekazuję.',
        'W sklepiku jest coś *na twoją kieszeń*.', 'Mam coś *ładnego i niepotrzebnego*. W sklepiku.', 'W sklepiku promocja: *nic nie potaniało*.',
      ],
    },
    /** Sklepik. Kwestie o rzeczach mają te same klucze co półki w game/wardrobe.js. */
    shop: {
      first: ['Mój *sklepik!* Same ozdoby. Szans nie sprzedaję.'],
      hello: [
        'Przymierzanie *nic nie kosztuje*. Klikaj śmiało.', 'Co dziś zmieniamy? *Stół, karty, kotkę czy mnie?*',
        'Nic tu nie pomaga wygrywać. *Za to jak wygląda!*', 'Zapraszam! *Dotykać można, lizać nie.*',
      ],
      shelf: {
        cloth: ['Sukno to *połowa klimatu*. Druga połowa to ja.', 'Tu się zmienia *obrus*. Znaczy, sukno.'],
        back: ['Rewersy. *Pod spodem ta sama uczciwa talia.*', 'Tył karty. Przodu *nie poprawiam*, nie wolno.'],
        coat: ['Talia pozwala się przebrać. *Za drapanie.*', 'Garderoba kotki. *Tylko bez kąpieli.*'],
        suit: ['O, *wreszcie coś o mnie!*', 'Moja szafa. *Proszę nie wąchać.*'],
      },
      cloth: {
        emerald: ['Szmaragd. *Klasyka, na tym się zaczynało.*'],
        burgundy: ['Burgund. *Nie widać na nim wina.*'],
        leather: ['Siodło. *Western, tylko bez koni.*'],
        navy: ['Granat. *Poważny jak krawat na meetingu.*'],
        plum: ['Śliwka. *Kolor pieniędzy po zmroku.*'],
      },
      back: {
        velvet: ['Aksamit. *Miękki jak moje żarty.*'],
        navy: ['Atrament. *Podpisane i zatwierdzone.*'],
        paws: ['Łapki. *Kotka odcisnęła każdą osobiście.*'],
        harlequin: ['Arlekin. *Mój krój, moja krew.*'],
        stars: ['Niebo. *W gwiazdach stoi: dobierać do 17.*'],
      },
      coat: {
        ginger: ['Ruda. *Oryginał, nie do podrobienia.*'],
        black: ['Czarna. *Pecha przynosi tylko krupierowi.*'],
        patches: ['Łaciata. *Trzy kolory, zero litości.*'],
        siamese: ['Syjamka. *Patrzy, jakby znała twoje karty.*'],
        queen: ['Królowa. *Od dziś ona tu rządzi. Jak zawsze.*'],
      },
      suit: {
        classic: ['Ja, *wersja oryginalna*. Bestseller.'],
        forest: ['Leśnik. *Pasuje mi do sukna.*'],
        ember: ['Płomień. *Gorąco tu, czy to ja?*'],
        royal: ['Magnat. *Proszę mówić: panie prezesie.*'],
        domino: ['Domino. *Elegancja, której nie rozumiem.*'],
      },
      nudge: ['Pasuje. *To jak, pakować?*', 'Leży idealnie. *Złoty guzik na dole.*', 'Patrzeć można długo. *Kupić szybko.*'],
      short: ['Trochę brakuje. *Stół czeka.*', 'Na to trzeba jeszcze *pograć*.', 'Na kredyt nie daję. *Nawet sobie.*'],
      bought: [
        'Zapakowane! *Znaczy, już założone.*', 'Dobry gust. *Drogi, ale dobry.*', 'Interes życia. *Mojego.*', 'Sprzedane! *Reklamacji nie przyjmuję.*',
        'Monety poszły, *styl został*.', 'Czysty zysk. *Dla mnie i dla oczu.*',
      ],
      all: ['Cały sklepik *wykupiony!* Idę na urlop.'],
    },
    folder: {
      hello: [
        'Kasyno prowadzi teczkę na każdego. *Ta jest twoja.*', 'Wszystko zapisane. *Nawet to, co wolisz zapomnieć.*',
        'Stuknij w odznakę, *to powiem, za co jest*.', 'Liczby nie kłamią. *Ja czasem, dla efektu.*', 'Twoja historia. *Bez cenzury.*',
      ],
      fresh: ['Nowa odznaka! *Błyszczy, aż miło.*', 'Doszło coś nowego. *Patrz, gdzie iskrzy.*', 'Świeża odznaka! *Jeszcze ciepła.*'],
      empty: ['Pusto jak w portfelu po weekendzie. *Zagraj coś.*', 'Czysta kartoteka. *Zaraz to zmienimy.*', 'Biała kartka. *Zapiszmy ją kartami.*'],
      sure: ['Monety, odznaki, *wszystko zniknie*. Na pewno?'],
    },
    summary: {
      short: ['Mało rąk na ocenę, *ale styl już widać*.', 'Tylko tyle? *Dopiero się rozkręcałem.*', 'Za krótko, żeby cię *obgadać*.'],
      topWin: ['Bezbłędnie i z zyskiem. *Kasyno prosi o litość.*', 'Gra jak z książki, *monety jak z bajki*.', 'Nie mam się *do czego przyczepić*. Skandal.'],
      topLose: ['Gra perfekcyjna, karty podłe. *To pech, nie ty.*', 'Matma cię kocha. *Karty jeszcze nie.*', 'Zagrane na szóstkę, *karty na jedynkę*.'],
      goodWin: ['Dobra robota. Parę grzeszków, *ale kasa się zgadza*.', 'Solidnie. *Krupier zapamiętał twoją twarz.*', 'Głowa pracuje, *monety też*.'],
      goodLose: ['Grane z głową, *talia bez serca*.', 'Gra była niezła, *tylko karty nie*.', 'Wynik do kosza, *gra do pochwały*.'],
      midWin: ['Na plus, choć matma *kręci nosem*.', 'Zysk jest, *ale trochę z łaski kart*.', 'Wyszło. *Nie pytaj jak.*'],
      midLose: ['Trochę błędów, trochę pecha. *Szkółka zaprasza.*', 'Bywa. *Zerknij na czerwone ręce.*', 'Połowa dobrze. *Zgadnij, która.*'],
      badWin: ['Na plusie? Przy takiej grze? *Kup los na loterii.*', 'Szczęście odwaliło *całą robotę*.', 'Matma zemdlała, *portfel tańczy*.'],
      badLose: [
        'Kasyno nazwie *krzesło* twoim imieniem. Szkółka czeka.', 'Bolec to widział. *Bolec pomoże.* Szkółka!',
        'Krupier prosi, *żeby nic nie zmieniać*. To zły znak.',
      ],
      explain: {
        cost: ['*Cena błędów:* tyle średnio kosztują złe ruchy.', 'Każdy zły ruch ma cenę. *Tu jest rachunek.*'],
        luck: ['*Szczęście* i pech to reszta. Karty, nie ty.', 'Tego się *nie wyćwiczy*. To tylko karty.'],
        rest: ['Przy grze bez błędów wychodzi się tu *na zero*.', 'Liczy się ruch, *nie wynik*. Karty nie słuchają.', 'Stuknij w liczbę, *to ją wyjaśnię*.'],
      },
    },
    // premia za odznaki, które stół ogłasza hurtem
    premium: ['Kasyno płaci za medale. *+{total}!*', 'Za odznaki też są monety. *+{total}!*'],
  },
  summary: {
    title: 'PODSUMOWANIE',
    ranks: { S: 'MISTRZ STRATEGII', A: 'REKIN STOŁU', B: 'STARY WYJADACZ', C: 'KUMATY GRACZ', D: 'TURYSTA', E: 'CZYSTY BAMBUS', none: 'ŚWIEŻAK' },
    hands: 'rozdania', right: 'dobre ruchy', result: 'wynik', cost: 'cena błędów', luck: 'szczęście', bad: 'pech',
    you: 'TY', dealer: 'KRUPIER', all: 'wszystkie', wrong: 'z błędem', none: 'Ani jednego błędu. Szacun!',
    better: '{move} na {sum}, lepiej {best}', insurance: 'Ubezpieczenie się nie opłaca',
    scroll: 'przewiń',
  },
  /** Sklepik Bolca. Nazwy rzeczy mają te same klucze co półki w game/wardrobe.js. */
  shop: {
    title: 'Sklepik Bolca', openLabel: 'Sklepik Bolca: ozdoby za monety z gry', priceLabel: '{name}, {price} monet',
    kinds: { cloth: 'sukno', back: 'rewers kart', coat: 'futro kotki', suit: 'strój Bolca' },
    used: 'w użyciu', tried: 'na próbę', owned: 'kupione',
    buy: 'KUP ZA {price}', short: 'BRAKUJE {left}', keep: 'ZOSTAW {n} NA GRĘ',
    items: {
      cloth: { emerald: 'SZMARAGD', burgundy: 'BURGUND', leather: 'SIODŁO', navy: 'GRANAT', plum: 'ŚLIWKA' },
      back: { velvet: 'AKSAMIT', navy: 'ATRAMENT', paws: 'ŁAPKI', harlequin: 'ARLEKIN', stars: 'NIEBO' },
      coat: { ginger: 'RUDA', black: 'CZARNA', patches: 'ŁACIATA', siamese: 'SYJAMKA', queen: 'KRÓLOWA' },
      suit: { classic: 'KLASYK', forest: 'LEŚNIK', ember: 'PŁOMIEŃ', royal: 'MAGNAT', domino: 'DOMINO' },
    },
  },
  folder: {
    title: 'TWOJA TECZKA', openLabel: 'Twoja teczka: odznaki, liczby i zasady', lockedLabel: 'Jeszcze nie zdobyta',
    naturals: 'blackjacki', best: 'największy zysk', streak: 'najdłuższa passa', net: 'BILANS', since: 'gość od {day}',
    badges: 'ODZNAKI', earned: 'NOWA ODZNAKA', secret: ['???', 'Sekret. Tyle wolno powiedzieć.'],
    premium: 'Każda daje {sum} monet i o {extra}% większe zdrapki za rozdania. Teraz: +{now}%.',
    homework: 'DO POĆWICZENIA', spot: '{you} przeciw {up}:', drill: 'Dwa dobre ruchy w tej samej sytuacji skreślają pole z listy.',
    clean: 'Pusto. Żadnych błędów do poprawki!', unknown: 'Błędy z gry trafią tutaj, żeby było wiadomo, co ćwiczyć.',
    fair: 'CZY KASYNO OSZUKUJE?', was: 'było', due: 'powinno', mine: 'twoje BJ', house: 'BJ krupiera', broken: 'krupier: za dużo', landed: 'udane STAND',
    few: 'Policzymy po {n} rozdaniach, jeszcze {left}.', calm: 'Wszystko w normie. Różnice robi przypadek.', odd: 'Mocno odstaje, ale to nadal przypadek. Taki trafia się raz na sto teczek.',
    why: 'Karty przed każdym rozdaniem tasuje generator, którego przeglądarki używają do szyfrów.',
    rules: 'ZASADY STOŁU',
    table: [
      'Sześć talii, tasowanych przed każdym rozdaniem. Liczenie kart nic tu nie da.', 'Krupier dobiera do 17 i staje na każdym 17.', 'Blackjack płaci 3 do 2, a remis oddaje stawkę.',
      'DOUBLE na dowolnych dwóch kartach, także po SPLIT.', 'SPLIT najwyżej do czterech rąk. Rozdzielone asy dostają po jednej karcie.', 'Ubezpieczenie kosztuje pół stawki. Surrendera nie ma, bo jest dla słabych.',
    ],
    about: 'O GRZE',
    facts: [
      'Monety są na niby. Nie da się ich kupić ani wypłacić, a u Bolca wydaje się je tylko na ozdoby. Szans nie zmieniają.', 'Bez reklam, kont i ciasteczek. Gra niczego nie wysyła, a zapis leży tylko w tej przeglądarce.',
      'Zasady i szanse są jak w prawdziwym kasynie, więc na dłuższą metę zarabia stół. Dlatego gramy tu tylko dla zabawy.',
    ],
    contact: 'NAPISZ DO AUTORA', reset: 'ZACZNIJ OD ZERA', sure: 'SKASOWAĆ WSZYSTKO?', version: 'wersja {version}',
  },
  /** [nazwa, za co] */
  badges: {
    course: ['MATURA Z BJ', 'Cały samouczek, od zera do splitu.'],
    natural: ['BLACKJACK', 'As i dycha na start. Tego się nie uczy, to się ma.'],
    cat: ['DOBRA RĘKA', 'Kotka pogłaskana {n} razy. Mruczy na sam widok.'],
    buyer: ['PIERWSZY ZAKUP', 'Coś ładnego od Bolca. Reklamacji nie przyjmuje.'],
    scratch: ['ZŁOTY PYŁ', 'Zdrapanych zdrapek: {n}. Paznokieć odrośnie.'],
    bare: ['BEZ ZABEZPIECZENIA', 'Ubezpieczenie odrzucone {n} razy. Tak trzymać.'],
    streak: ['PASSA', '{n} wygranych z rzędu. Remis passy nie psuje.'],
    pair: ['DWIE PIECZENIE', 'SPLIT, po którym wygrały wszystkie ręce.'],
    double: ['RAZY DWA', '{n} rąk wygranych po DOUBLE. Odwaga prosto z tabelki.'],
    five: ['PEŁNA GARŚĆ', 'Wygrana ręka, w której jest co najmniej {n} kart.'],
    jack: ['CZARNY WALET', 'Blackjack z czarnym waletem. Ponoć stąd nazwa gry.'],
    miracle: ['CUD', 'Wygrana, na którą było mniej niż {n}% szans.'],
    book: ['KSIĄŻKOWO', '{n} dobrych ruchów z rzędu, bez jednego błędu.'],
    top: ['NAJWYŻSZA NOTA', 'Ocena S po {n} rozdaniach albo więcej, za jednym razem.'],
    flawless: ['BEZ PUDŁA', '{n} dobrych ruchów z rzędu. Bolec liczył dwa razy.'],
    finger: ['PALEC BOLCA', 'Za ruch, na który Bolcowi zabrakło słów.'],
    comeback: ['FENIKS', 'Od pustej kieszeni do {n} monet.'],
    quad: ['NA CZTERY RĘCE', 'SPLIT aż do {n} rąk naraz. Więcej nie wolno.'],
    guest: ['STAŁY GOŚĆ', 'Pełna karta: {n} dni z nami, nie muszą być z rzędu.'],
    regular: ['SETKA', '{n} rozdań. Krzesło zna już twój kształt.'],
    thousand: ['TYSIĄC I JEDNA RĘKA', '{n} rozdań. Jak w baśni, tylko z krupierem.'],
    rich: ['GRUBA RYBA', '{n} monet w portfelu. Krupier się kłania.'],
    collector: ['CAŁA SZAFA', 'Wykupiony cały sklepik. Bolec poleciał na urlop.'],
    cellar: ['SKARBIEC', 'Są drzwi, których nie ma. Nikomu ani słowa.'],
  },
  sheet: {
    title: 'ŚCIĄGA', openLabel: 'Ściąga: co kiedy zagrać', closeLabel: 'Schowaj ściągę i wróć do gry', back: 'WRACAM DO GRY',
    hard: 'SUMA', soft: 'Z ASEM', pair: 'PARA',
    cell: 'Masz {you}, krupier {up}: {move}', here: 'To twoja ręka na stole.', or: 'Nie da się podwoić? Wtedy {move}.',
    how: 'Wiersz to ty, kolumna to krupier.', strip: 'Nie da się podwoić? Graj kolor paska.',
    insurance: 'Ubezpieczenie? Nigdy.', never: 'Na dłuższą metę zawsze się traci.',
  },
  visit: { title: 'KARTA GOŚCIA', sub: 'jedna pieczątka dziennie' },
  ticket: { title: 'ZDRAPKA', rescue: 'na nowy start', bonus: 'za {n} rozdań', extra: 'większa o {extra}% za odznaki', hint: 'drap palcem', mouse: 'drap kursorem', auto: 'ZDRAP ZA MNIE', take: 'BIORĘ {total}', next: 'DRAP DALEJ', left: 'w zapasie jeszcze {n}', in: 'za {left}', wait: 'Rozdań do następnej zdrapki: {left}' },
};
