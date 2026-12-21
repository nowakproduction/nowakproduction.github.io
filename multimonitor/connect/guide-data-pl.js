/* MultiMonitor — connection guide, Polish content. Rendered by guide.js.
   App texts are quoted from apps/monitor/lib/l10n/app_pl.arb (MultiMonitor main, 19.12.2026).
   Camera menu names: Panasonic operating instructions; places not yet confirmed carry class "todo". */
(function () {
  'use strict';
  var P = function (t) { return '<span class="path">' + t + '</span>'; };
  var M = function (t) { return '<span class="msg">„' + t + '”</span>'; };
  var B = function (t) { return '<b>' + t + '</b>'; };

  var img = {
    empty: { src: 'app-cameras-empty.webp', alt: 'Ekran Kamery w MultiMonitorze bez kamer, z przyciskiem Dodaj kamerę', cap: 'Kamery: pusta lista' },
    found: { src: 'app-found-lumix.webp', alt: 'Sekcja Znalezione z aparatem LUMIX i przyciskiem Połącz', cap: 'Szukanie trwa, aparat jest w Znalezione' },
    confirm: { src: 'app-confirm-lumix.webp', card: true, w: 800, h: 358, alt: 'Karta Potwierdź na aparacie pod znalezionym aparatem LUMIX', cap: 'Aplikacja czeka na zgodę w aparacie' },
    live: { src: 'app-live-lumix.webp', alt: 'Podgląd z połączonego aparatu LUMIX na pełnym ekranie', cap: 'Połączono: podgląd' },
    manual: { src: 'app-manual-address.webp', alt: 'Ekran ręcznego wpisania adresu IP kamery', cap: 'Wpisz adres ręcznie' }
  };

  /* LUMIX menu paths (Polish operating instructions, e.g. DC-S5M2 DVQP2844 pages 0127/0130).
     "new": S5II/S5IIX/GH6/G9II manuals confirmed; GH7/S9/G97 assumed the same (todo).
     "old": S1/S1R/S1H/S5/GH5II/G100 — Panasonic's English help says [Remote Shooting & View];
     the Polish wording is unconfirmed (todo). */
  var MENU = {
    newGen: { item: 'Sterowanie za pomocą smartfonu', path: P('MENU › [Konfig.] › [WEJ./WYJ.] › [Wi-Fi] › [Funkcja Wi-Fi]') + ' › ' + P('[Nowe połączenie]') + ' › ' + P('[Sterowanie za pomocą smartfonu]') },
    oldGen: { item: 'Zdalne fotografowanie i podgląd', path: '<span class="todo">' + P('MENU › [Konfig.] › [Wi-Fi] › [Funkcja Wi-Fi]') + ' › ' + P('[Nowe połączenie]') + ' › ' + P('[Zdalne fotografowanie i podgląd]') + '</span>' }
  };
  var menuOf = function (m) { return MENU[m.menu === 'old' ? 'oldGen' : 'newGen']; };

  var lumixModels = [
    { id: 's5m2', name: 'LUMIX S5II', code: 'DC-S5M2', status: 'tested', menu: 'new' },
    { id: 's5m2x', name: 'LUMIX S5IIX', code: 'DC-S5M2X', status: 'tested', note: 'wifi-only', menu: 'new' },
    { id: 's5', name: 'LUMIX S5', code: 'DC-S5', status: 'tested', menu: 'old' },
    { id: 's1h', name: 'LUMIX S1H', code: 'DC-S1H', status: 'ok', menu: 'old' },
    { id: 's1r', name: 'LUMIX S1R / S1', code: 'DC-S1R / DC-S1', status: 'ok', menu: 'old' },
    { id: 's9', name: 'LUMIX S9', code: 'DC-S9', status: 'ok', menu: 'new', unsure: true },
    { id: 'gh7', name: 'LUMIX GH7', code: 'DC-GH7', status: 'ok', menu: 'new', unsure: true },
    { id: 'gh6', name: 'LUMIX GH6', code: 'DC-GH6', status: 'ok', menu: 'new' },
    { id: 'gh5m2', name: 'LUMIX GH5II', code: 'DC-GH5M2', status: 'ok', menu: 'old' },
    { id: 'g9m2', name: 'LUMIX G9II', code: 'DC-G9M2', status: 'ok', menu: 'new' },
    { id: 'g97', name: 'LUMIX G97', code: 'DC-G97', status: 'ok', menu: 'new', unsure: true },
    { id: 'g100', name: 'LUMIX G100 / G100D', code: 'DC-G100 / DC-G100D', status: 'ok', menu: 'old' },
    { id: 'bs1h', name: 'LUMIX BS1H', code: 'DC-BS1H', status: 'lan', ways: ['router'] },
    { id: 'bgh1', name: 'LUMIX BGH1', code: 'DC-BGH1', status: 'lan', ways: ['router'] },
    { id: 's1m2', name: 'LUMIX S1II', code: 'DC-S1M2', status: 'no', ways: [] }
  ];

  function lumixFaq() {
    return [
      { q: M('Nie znaleziono kamer'), a: [
        'Aplikacja nie dostała odpowiedzi od żadnego aparatu. Sprawdź, czy aparat czeka na połączenie ze smartfonem i czy iPhone jest w tej samej sieci: w sieci aparatu, na swoim hotspocie albo w Wi-Fi routera.',
        'Jeśli aparat na pewno czeka na połączenie, iOS mógł zablokować aplikacji sieć lokalną. Stuknij ' + B('Otwórz Ustawienia') + ' i włącz ' + B('Sieć lokalna') + ' dla MultiMonitora (albo: ' + P('Ustawienia › Prywatność i ochrona › Sieć lokalna') + '). Potem ' + B('Szukaj ponownie') + '.'
      ] },
      { q: M('Urządzenie nie jest w żadnej sieci Wi-Fi i nie udostępnia Personal Hotspot…'), a: [
        'iPhone nie jest połączony z żadnym Wi-Fi i nie ma włączonego hotspotu, więc aplikacja nie ma gdzie szukać. Połącz iPhone’a z siecią aparatu albo routera, albo włącz Hotspot osobisty.'
      ] },
      { q: 'Aparat jest na liście, ale wisi na ' + M('Potwierdź na aparacie'), a: [
        'LUMIX pyta na swoim ekranie, czy połączyć to urządzenie. Zatwierdź na aparacie. Aplikacja czeka na zgodę około 90 sekund, potem się wycofuje i kafel pokazuje ' + M('Offline') + '. Stuknij kafel, żeby spróbować jeszcze raz.',
        'Aparat pyta tylko za pierwszym razem. Przy kolejnych połączeniach z tym samym iPhone’em łączy się od razu.'
      ] },
      { q: M('Nie udało się połączyć z …'), a: [
        'Aparat przyjmuje jeden kontroler naraz. Zamknij LUMIX Sync i inne aplikacje do aparatów na wszystkich telefonach, a potem połącz jeszcze raz.',
        'Uwaga: ' + B('Rozłącz') + ' w LUMIX Sync wyłącza Wi-Fi aparatu. Wtedy włącz w aparacie ponownie [Funkcja Wi-Fi] › [Nowe połączenie].'
      ] },
      { q: 'Aparat nie widzi hotspotu iPhone’a', a: [
        'Trzymaj ekran ' + B('Hotspot osobisty') + ' otwarty, kiedy aparat szuka sieci. Bez podłączonych urządzeń iOS wyłącza hotspot po około półtorej minuty.',
        'Domyślnie zostaw ' + B('Maksymalizuj zgodność') + ' wyłączone: hotspot działa wtedy na 5 GHz i mieści obraz z kilku kamer. Jeśli aparat mimo to nie widzi sieci, włącz tę opcję (hotspot przejdzie na 2,4 GHz).'
      ] },
      { q: 'Aparat nie widzi sieci routera', a: [
        'Na 2,4 GHz ustaw w routerze kanał 11 lub niższy. Aparaty mogą nie widzieć kanałów 12 i 13. Jeśli router i aparat mają 5 GHz, wybierz 5 GHz: jest szybsze i mniej zatłoczone.'
      ] },
      { q: M('… obraz gubi klatki'), a: [
        'Wi-Fi nie nadąża za podglądem. Stuknij ' + B('Przełącz na podgląd niski') + ' albo przenieś kamery na 5 GHz. Jedna kamera potrzebuje około 6 Mbit/s; cztery kamery na 2,4 GHz to już granica.'
      ] },
      { q: M('Nie znaleziono … w tej sieci'), a: [
        'Zapisana kamera nie odpowiada w sieci, w której jest teraz iPhone. Włącz w aparacie zdalne fotografowanie w tej samej sieci albo stuknij ' + B('Szukaj kamer') + '. Aplikacja szuka dalej i połączy się, gdy aparat się pojawi.'
      ] },
      { q: M('Pod adresem … nie odpowiada żadna kamera'), a: [
        'Przy ręcznym adresie: gdy iPhone jest w sieci samego aparatu, adres LUMIX-a to zwykle ' + P('192.168.54.1') + '. W sieci routera adres sprawdzisz w routerze albo w informacjach o połączeniu w aparacie.'
      ] },
      { q: M('Wersja Free łączy jedną kamerę naraz'), a: [
        'W wersji Free połączona może być jedna kamera. Odblokuj Pro albo najpierw rozłącz drugą kamerę.'
      ] }
    ];
  }

  function lumixBuild(m, way) {
    var g = { top: [], facts: [], steps: [], faq: [] };

    if (m.status === 'no') {
      g.top.push({ kind: 'warn', html: B('Ten model na razie nie działa z MultiMonitorem.') + ' Aplikacja znajduje S1II w sieci, ale aparat nie udostępnia zdalnego sterowania, z którego korzysta MultiMonitor (nie obsługuje go też LUMIX Sync). Napisz do nas, jeśli chcesz dostać wiadomość, gdy to się zmieni.' });
      return g;
    }
    if (m.note === 'wifi-only') {
      g.top.push({ kind: 'info', html: 'S5IIX łączy się z MultiMonitorem ' + B('tylko przez Wi-Fi') + '. Połączenie kablem USB nie jest obsługiwane.' });
    }
    if (m.status === 'lan') {
      g.top.push({ kind: 'warn', html: '<span class="todo">' + m.name + ' nie ma Wi-Fi. Łączy się kablem LAN z routerem, a iPhone z Wi-Fi tego routera. Tego modelu nie sprawdzaliśmy jeszcze na sprzęcie.</span>' });
    }

    g.facts.push({ title: 'Wymagania', items: [
      'iPhone albo iPad z MultiMonitorem z App Store.',
      'Aparat z naładowaną baterią, włączony w trybie filmowania lub zdjęć.',
      '<span class="todo">Aktualny firmware aparatu (zalecany).</span>',
      way === 'direct' ? 'Nic więcej: iPhone łączy się prosto z siecią aparatu.' : (way === 'hotspot' ? 'iPhone z Hotspotem osobistym (dla kilku kamer).' : 'Router Wi-Fi, do którego podłączysz aparat i iPhone’a.'),
      'Jedna kamera w wersji Free; kilka kamer naraz w wersji Pro.'
    ] });
    g.facts.push({ title: 'Zanim zaczniesz', items: [
      'Zamknij LUMIX Sync i inne aplikacje do aparatów. Aparat ma naraz tylko jednego kontrolera.',
      way === 'direct' ? 'Gdy iPhone jest w sieci aparatu, nie ma internetu.' : 'Do kilku kamer wybieraj 5 GHz. Każda kamera potrzebuje około 6 Mbit/s.',
      'Ustawienia aparatu robisz raz. Przy następnych połączeniach aparat i aplikacja pamiętają się nawzajem.'
    ] });

    var S = g.steps;
    var cam = function (html, extra) { var s = { phase: 'camera', html: html }; for (var k in extra) s[k] = extra[k]; S.push(s); };
    var phone = function (html, extra) { var s = { phase: 'phone', html: html }; for (var k in extra) s[k] = extra[k]; S.push(s); };
    var app = function (html, extra) { var s = { phase: 'app', html: html }; for (var k in extra) s[k] = extra[k]; S.push(s); };

    if (way === 'hotspot') {
      phone('Otwórz ' + P('Ustawienia › Hotspot osobisty') + ' i włącz ' + B('Pozwól innym na dołączanie') + '. Zapamiętaj nazwę iPhone’a i hasło Wi-Fi z tego ekranu.', {
        sub: 'Zostaw ten ekran otwarty, dopóki aparat nie dołączy. Bez podłączonych urządzeń iOS wyłącza hotspot po około półtorej minuty.'
      });
    }
    if (way === 'router') {
      phone('Połącz iPhone’a z Wi-Fi routera: ' + P('Ustawienia › Wi-Fi') + '.');
    }

    if (m.status === 'lan') {
      cam('<span class="todo">Podłącz aparat kablem LAN do routera i włącz w nim zdalne sterowanie po sieci. Nazwy menu dla tego modelu uzupełnimy.</span>', { ph: [{ title: 'menu sieci LAN w ' + m.name }] });
    } else {
      var mn = menuOf(m);
      cam('Włącz aparat. Otwórz ' + mn.path + '.', {
        sub: (m.unsure ? '<span class="todo">Ścieżka jak w S5II i GH6; dla tego modelu jeszcze niepotwierdzona.</span> ' : '') + 'Szybciej: przycisk Fn, do którego przypisano [Wi-Fi].',
        ph: [{ title: 'ekran aparatu z pozycją [' + mn.item + ']' }]
      });
      if (way === 'direct') {
        cam('Aparat utworzy własną sieć Wi-Fi i pokaże na ekranie jej nazwę (SSID). Zostaw ten ekran otwarty.', {
          sub: 'W ustawieniach domyślnych sieć aparatu nie ma hasła. Jeśli masz włączone [Konfiguracja Wi-Fi] › [Hasło Wi-Fi], aparat pokaże też hasło i kod QR.',
          ph: [{ title: 'ekran aparatu z nazwą sieci (SSID)' }]
        });
      } else {
        cam('Na ekranie oczekiwania naciśnij ' + P('[DISP.]') + ', wybierz ' + P('[Przez sieć]') + ', potem ' + P('[Z listy]') + ' i ' + (way === 'hotspot' ? 'swój hotspot (nazwa iPhone’a)' : 'sieć routera') + '. Wpisz hasło Wi-Fi.', {
          sub: 'Aparat zapamięta sieć. Ukrytą sieć dodasz przez [Wprowadzanie manualne].',
          ph: [{ title: 'ekran aparatu: [Przez sieć] › [Z listy]' }]
        });
        cam('Poczekaj, aż aparat połączy się z siecią i pokaże, że czeka na smartfon.', { ph: [{ title: 'ekran aparatu: oczekiwanie na połączenie' }] });
      }
    }

    if (way === 'direct') {
      phone('Na iPhonie otwórz ' + P('Ustawienia › Wi-Fi') + ' i wybierz sieć o nazwie z ekranu aparatu. Jeśli aparat pokazał hasło, wpisz je.', {
        sub: 'Dopóki iPhone jest w sieci aparatu, nie ma internetu. To normalne.'
      });
    }

    app('Otwórz MultiMonitora. Na ekranie ' + B('Kamery') + ' stuknij ' + B('Dodaj kamerę') + '.', { shots: [img.empty] });
    app('W ' + B('Rodzaj kamery') + ' stuknij ' + B('Lumix') + '. Aplikacja od razu zaczyna szukać: na hotspocie, w Wi-Fi kamery i w sieci Wi-Fi.');
    app('Przy pierwszym szukaniu iOS zapyta o dostęp do sieci lokalnej. Stuknij ' + B('Pozwól') + '.', {
      sub: 'Aplikacja przypomina o tym kartą ' + M('Zezwól na dostęp do sieci lokalnej') + ' (widać ją na zrzucie niżej). Bez tej zgody nie zobaczy żadnego aparatu. Zmienisz ją później w ' + P('Ustawienia › Prywatność i ochrona › Sieć lokalna') + '.'
    });
    app('Aparat pojawi się w sekcji ' + B('Znalezione') + '. Stuknij ' + B('Połącz') + '.', { shots: [img.found] });

    cam('Za pierwszym razem aparat pokaże nazwę urządzenia, które chce się połączyć. Sprawdź, że to Twój iPhone, i wybierz ' + P('[Tak]') + '.', {
      sub: 'W aplikacji widać wtedy ' + M('Potwierdź na aparacie') + '. Masz na to około 90 sekund.',
      shots: [img.confirm],
      ph: [{ title: 'pytanie o połączenie na ekranie aparatu, przycisk [Tak]' }]
    });

    app('Gotowe. Po połączeniu aplikacja sama przechodzi do podglądu. Gdy podłączasz kilka kamer, stuknij ' + B('Podgląd siatki') + ' po dodaniu ostatniej.', { shots: [img.live] });
    if (way !== 'direct') {
      app('Kolejne kamery: powtórz kroki w aparacie dla każdej z nich (ta sama sieć), a w aplikacji ' + B('Dodaj kamerę › Lumix') + '.', {
        sub: 'Wersja Free łączy jedną kamerę naraz. Kilka kamer wymaga Pro.'
      });
    }
    app('Gdy aparat nie pojawia się na liście, możesz wpisać jego adres: na dole ekranu ' + B('Dodaj kamerę') + ' stuknij ' + B('Wpisz adres ręcznie') + ', wpisz ' + B('Adres IP kamery') + ' i stuknij ' + B('Znajdź kamerę') + '.', {
      sub: way === 'direct' ? 'W sieci aparatu LUMIX ma zwykle adres 192.168.54.1.' : 'Adres sprawdzisz w routerze albo w informacjach o połączeniu w aparacie.',
      shots: [img.manual]
    });

    g.faq = lumixFaq();
    return g;
  }

  function soonBuild(brandName) {
    return function () {
      return { top: [{ kind: 'info', html: 'Szczegółowy poradnik dla ' + brandName + ' przygotowujemy. Do tego czasu krótka instrukcja jest w aplikacji: ' + B('Dodaj kamerę › Jak się połączyć') + '.' }] };
    };
  }

  window.GUIDE = {
    lang: 'pl',
    imgBase: '../img/',
    ui: {
      pickModel: 'Wybierz model…',
      pickBrandFirst: 'Najpierw wybierz markę',
      placeholder: 'Miejsce na zdjęcie',
      faqTitle: 'Gdy coś nie działa',
      phases: {
        camera: { title: 'W aparacie', icon: 'camera' },
        phone: { title: 'Na iPhonie', icon: 'phone' },
        app: { title: 'W MultiMonitorze', icon: 'app' }
      },
      status: {
        tested: { kind: 'ok', label: 'Sprawdzony na sprzęcie' },
        ok: { kind: 'ok', label: 'Obsługiwany' },
        lan: { kind: 'warn', label: 'Kabel LAN' },
        no: { kind: 'no', label: 'Nieobsługiwany' }
      }
    },
    brands: [
      {
        id: 'lumix', name: 'Panasonic LUMIX',
        models: lumixModels,
        groups: [
          { label: 'Pełna klatka (seria S)', ids: ['s5m2', 's5m2x', 's5', 's1h', 's1r', 's9'] },
          { label: 'Mikro Cztery Trzecie (seria G)', ids: ['gh7', 'gh6', 'gh5m2', 'g9m2', 'g97', 'g100'] },
          { label: 'Kamery modułowe (box)', ids: ['bs1h', 'bgh1'] },
          { label: 'Nieobsługiwane', ids: ['s1m2'] }
        ],
        ways: {
          direct: { label: 'Wi-Fi aparatu', detail: 'Jedna kamera prosto do iPhone’a. W tym czasie bez internetu.' },
          hotspot: { label: 'Hotspot iPhone’a', tag: 'Wiele kamer', detail: 'iPhone włącza hotspot, aparaty łączą się z nim.' },
          router: { label: 'Wspólna sieć (router)', tag: 'Wiele kamer', detail: 'Aparat i iPhone w jednej sieci Wi-Fi.' }
        },
        build: lumixBuild
      },
      {
        id: 'sony', name: 'Sony',
        models: [
          { id: 'a1', name: 'Sony A1' }, { id: 'a1m2', name: 'Sony A1 II' }, { id: 'a7m4', name: 'Sony A7 IV' }, { id: 'a7m5', name: 'Sony A7 V' },
          { id: 'a7r', name: 'Sony A7R' }, { id: 'a7rm6', name: 'Sony A7R VI' }, { id: 'a7sm3', name: 'Sony A7S III' },
          { id: 'fx30', name: 'Sony FX30' }, { id: 'fx3', name: 'Sony FX3 / FX3A' }
        ],
        build: soonBuild('aparatów Sony')
      },
      {
        id: 'iphone', name: 'iPhone z Blackmagic Camera',
        models: [{ id: 'blackmagic', name: 'iPhone z aplikacją Blackmagic Camera' }],
        build: soonBuild('iPhone’a z Blackmagic Camera')
      }
    ]
  };
})();
