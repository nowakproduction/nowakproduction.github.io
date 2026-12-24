/* MultiMonitor — connection guide, English content. Rendered by guide.js.
   App texts are quoted from apps/monitor/lib/l10n/app_en.arb and CameraKit camera_ui (MultiMonitor main, 19.12.2026).
   Camera menu names are quoted from each model's official operating instructions / Help Guide (links on the page).
   Places that are not confirmed yet carry class "todo". */
(function () {
  'use strict';
  var P = function (t) { return '<span class="path">' + t + '</span>'; };
  var M = function (t) { return '<span class="msg">“' + t + '”</span>'; };
  var B = function (t) { return '<b>' + t + '</b>'; };
  var T = function (t) { return '<span class="todo">' + t + '</span>'; };
  var A = function (href, t) { return '<a href="' + href + '" target="_blank" rel="noopener">' + t + '</a>'; };
  var chain = function (items) { return P(items.join(' › ')); };

  var img = {
    empty: { src: 'app-cameras-empty.webp', alt: 'MultiMonitor Cameras screen on first start: tips, an empty camera list with Add camera, and Lights with Add light', cap: 'Cameras: first start' },
    localNet: { src: 'app-local-network.webp', card: true, w: 800, h: 279, alt: 'Allow Local Network access card in MultiMonitor', cap: 'The app’s Local Network reminder' },
    foundLumix: { src: 'app-found-lumix.webp', card: true, w: 800, h: 180, alt: 'Found section with a LUMIX DC-S5M2 and a Connect button', cap: 'The camera is in Found' },
    confirmLumix: { src: 'app-confirm-lumix.webp', card: true, w: 800, h: 312, alt: 'Confirm on the camera card under the LUMIX camera', cap: 'The app waits for the camera' },
    liveLumix: { src: 'app-live-lumix.webp', alt: 'Live view from a connected LUMIX camera', cap: 'Connected: live view' },
    manual: { src: 'app-manual-address.webp', alt: 'Enter the address manually screen with the Camera IP address field', cap: 'Enter the address manually' },
    termsSony: { src: 'app-terms-sony.webp', alt: 'Sony cameras notice with Cancel and Agree buttons', cap: 'First time only: Sony notice' },
    foundSony: { src: 'app-found-sony.webp', alt: 'Add camera screen with a Sony ILME-FX30 in Found', cap: 'The camera is in Found' },
    accessSony: { src: 'app-access-sony.webp', alt: 'Access to the camera form with User name and Password fields', cap: 'Access data from the camera' },
    confirmSony: { src: 'app-confirm-sony.webp', card: true, w: 800, h: 349, alt: 'Confirm on the camera card under the Sony camera', cap: 'Pairing: confirm on the camera' },
    liveSony: { src: 'app-live-sony.webp', alt: 'Live view from a connected Sony camera', cap: 'Connected: live view' },
    foundIphone: { src: 'app-found-iphone.webp', card: true, w: 800, h: 412, alt: 'Blackmagic Camera hint and an iPhone 15 Pro in Found', cap: 'The iPhone is in Found' }
  };

  function stepper(g) {
    var add = function (phase) { return function (html, extra) { var s = { phase: phase, html: html }; for (var k in extra) s[k] = extra[k]; g.steps.push(s); }; };
    return { cam: add('camera'), phone: add('phone'), app: add('app') };
  }

  /* ---------- Shared phone steps ---------- */
  function phoneNetwork(st, way, camName) {
    if (way === 'hotspot') {
      st.phone('Open ' + P('Settings › Personal Hotspot') + ' and turn on ' + B('Allow Others to Join') + '. Note the iPhone’s name and the Wi-Fi password on that screen.', {
        sub: 'Keep this screen open until the camera has joined. With nothing connected, iOS turns the hotspot off after about a minute and a half.'
      });
    }
    if (way === 'router') {
      st.phone('Join the iPhone to the router’s Wi-Fi: ' + P('Settings › Wi-Fi') + '.');
    }
  }
  var localNetworkStep = function (st) {
    st.app('The first time, iOS asks about the local network. Tap ' + B('Allow') + '.', {
      sub: 'The app reminds you with the ' + M('Allow Local Network access') + ' card. Without this permission it cannot see any camera. You can change it later in ' + P('Settings › Privacy & Security › Local Network') + '.',
      shots: [img.localNet]
    });
  };
  function commonFaq(brand) {
    return [
      { q: M('No cameras found'), a: [
        'Nothing answered. Check that the ' + brand + ' is waiting for the connection and that the iPhone is on the same network: the camera’s own Wi-Fi, your hotspot or the router’s Wi-Fi.',
        'If the camera is surely waiting, iOS may be blocking the local network. Tap ' + B('Open Settings') + ' and turn on ' + B('Local Network') + ' for MultiMonitor (or ' + P('Settings › Privacy & Security › Local Network') + '). Then tap ' + B('Search again') + '.'
      ] },
      { q: M('This device is not on any Wi-Fi and shares no Personal Hotspot, so there is nowhere to look.'), a: [
        'Join the iPhone to the camera’s or the router’s Wi-Fi, or turn on Personal Hotspot.'
      ] },
      { q: 'The camera does not see the iPhone’s hotspot', a: [
        'Keep the ' + B('Personal Hotspot') + ' screen open while the camera searches. With nothing connected iOS turns the hotspot off after about a minute and a half.',
        'Leave ' + B('Maximize Compatibility') + ' off by default: the hotspot then runs on 5 GHz and carries several cameras. If the camera still cannot see it, turn the option on (the hotspot moves to 2.4 GHz).'
      ] },
      { q: 'The camera does not see the router’s network', a: [
        'On 2.4 GHz set the router to channel 11 or lower; cameras may not see channels 12 and 13. If both the router and the camera do 5 GHz, use 5 GHz: it is faster and less crowded.'
      ] },
      { q: M('…: the picture is losing frames'), a: [
        'The Wi-Fi cannot keep up with the live view. Tap ' + B('Switch to low preview') + ' or move the cameras to 5 GHz. One camera needs about 6 Mbit/s; four cameras on 2.4 GHz is the limit.'
      ] },
      { q: M('… not found on this network.'), a: [
        'The saved camera does not answer on the network the iPhone is on now. Start the camera’s remote connection on the same network, or tap ' + B('Search for cameras') + '. The app keeps searching and connects when the camera appears.'
      ] },
      { q: M('The Free version connects one camera at a time'), a: [
        'Unlock Pro, or disconnect the other camera first.'
      ] }
    ];
  }

  /* ---------- Panasonic LUMIX ----------
     Paths copied from the English operating instructions of each model (links in "src"). */
  var PANA = 'https://eww.pavc.panasonic.co.jp/dscoi/';
  var lumixModels = [
    { id: 's5m2', name: 'LUMIX S5II', code: 'DC-S5M2', status: 'tested', root: 'Wi-Fi', item: 'Control With Smartphone', pw: { off: true, onFrom: '3.2' }, eu: '3.2', band: '3.1',
      src: { t: 'Operating Instructions DVQP2839 (firmware up to 3.7)', u: PANA + 'DC-S5M2/html/DC-S5M2_DVQP2839_eng/0127.html' } },
    { id: 's5m2x', name: 'LUMIX S5IIX', code: 'DC-S5M2X', status: 'tested', root: 'LAN / Wi-Fi', item: 'Control With Smartphone', pw: { off: true, onFrom: '2.2' }, eu: '2.2', band: '2.1', wifiOnly: true,
      src: { t: 'Operating Instructions DVQP2992 (firmware up to 2.7)', u: PANA + 'DC-S5M2X/html/DC-S5M2X_DVQP2992_eng/index.html' } },
    { id: 's5', name: 'LUMIX S5', code: 'DC-S5', status: 'tested', root: 'Wi-Fi', item: 'Remote Shooting & View', pw: { off: true },
      src: { t: 'Operating Instructions DVQP2200 (firmware up to 2.3)', u: PANA + 'DC-S5/E_/DC-S5_DVQP2200ZE_full_eng.pdf' } },
    { id: 's1h', name: 'LUMIX S1H', code: 'DC-S1H', status: 'ok', root: 'Wi-Fi', item: 'Remote Shooting & View', pw: { off: true },
      src: { t: 'Operating Instructions DVQP2024 (firmware up to 2.4)', u: PANA + 'DC-S1H/E_/DC-S1H_DVQP2024ZE_full_eng.pdf' } },
    { id: 's1r', name: 'LUMIX S1R / S1', code: 'DC-S1R / DC-S1', status: 'ok', root: 'Wi-Fi', item: 'Remote Shooting & View', pw: { off: true },
      src: { t: 'S1R Operating Instructions DVQP1848', u: PANA + 'DC-S1R/E_/DC-S1R_DVQP1848ZG_full_web_eng.pdf' },
      src2: { t: 'S1 Operating Instructions DVQP1872', u: PANA + 'DC-S1/E_/DC-S1_DVQP1872ZG_full_web_eng.pdf' } },
    { id: 's9', name: 'LUMIX S9', code: 'DC-S9', status: 'ok', root: 'Wi-Fi', item: 'Control With Smartphone', pw: { off: false, onFrom: '1.3' }, eu: '1.3', band: true,
      src: { t: 'Operating Instructions DVQP3138 (firmware up to 2.1)', u: PANA + 'DC-S9/html/DC-S9_DVQP3138_eng/index.html' } },
    { id: 'gh7', name: 'LUMIX GH7', code: 'DC-GH7', status: 'ok', root: 'LAN / Wi-Fi', item: 'Control With Smartphone', pw: { off: false, onFrom: '1.3' }, eu: '1.3', band: true,
      src: { t: 'Operating Instructions DVQP3109 (firmware up to 1.7)', u: PANA + 'DC-GH7/html/DC-GH7_DVQP3109_eng/0141.html' } },
    { id: 'gh6', name: 'LUMIX GH6', code: 'DC-GH6', status: 'ok', root: 'Wi-Fi', item: 'Control With Smartphone', pw: { off: true },
      src: { t: 'Operating Instructions DVQP2441 (firmware up to 3.0)', u: PANA + 'DC-GH6/html/DC-GH6_DVQP2441_eng/index.html' } },
    { id: 'gh5m2', name: 'LUMIX GH5II', code: 'DC-GH5M2', status: 'ok', root: 'LAN / Wi-Fi', item: 'Control With Smartphone', pw: { off: true, onFrom: '1.4' },
      rootNote: 'On firmware 1.0 this menu is called [Wi-Fi] instead of [LAN / Wi-Fi].',
      src: { t: 'Operating Instructions DVQP2461 (firmware up to 1.5)', u: PANA + 'DC-GH5M2/html/DC-GH5M2_DVQP2461_eng/0121.html' } },
    { id: 'g9m2', name: 'LUMIX G9II', code: 'DC-G9M2', status: 'ok', root: 'Wi-Fi', item: 'Control With Smartphone', pw: { off: true, onFrom: '2.3' }, eu: '2.3', band: '2.2',
      src: { t: 'Operating Instructions DVQP3010 (firmware up to 2.6)', u: PANA + 'DC-G9M2/html/DC-G9M2_DVQP3010_eng/0132.html' } },
    { id: 'g97', name: 'LUMIX G97', code: 'DC-G97', status: 'ok', root: 'Wi-Fi', inout: false, menuKey: 'MENU', item: 'Remote Shooting & View', pw: { off: false }, noVia: true, ways: ['direct'],
      src: { t: 'Operating Instructions DVQP3210', u: PANA + 'DC-G97/P_PP_E_GW_GC_GN/DC-G97_DVQP3210_full_eng.pdf' } },
    { id: 'g100', name: 'LUMIX G100', code: 'DC-G100', status: 'ok', root: 'Wi-Fi', inout: false, item: 'Remote Shooting & View', pw: { off: true },
      src: { t: 'Operating Instructions DVQP2173 (firmware 1.1)', u: 'https://help.na.panasonic.com/wp-content/uploads/2023/02/DCG100_DVQP2173ZA_ENG.pdf' } },
    { id: 'g100d', name: 'LUMIX G100D', code: 'DC-G100D', status: 'ok', root: 'Wi-Fi', inout: false, item: 'Remote Shooting & View', pw: { off: false, onFrom: '1.1' },
      src: { t: 'Operating Instructions DVQP3089', u: PANA + 'DC-G100D/EG_EB/DC-G100D_DVQP3089_full_eng.pdf' } },
    { id: 'bs1h', name: 'LUMIX BS1H', code: 'DC-BS1H', status: 'ok', box: true, root: 'LAN / Wi-Fi', fn: 'LAN / Wi-Fi Function', item: 'Control With Smartphone', pick: 'Wi-Fi', key: 'Fn1', pw: { off: true },
      src: { t: 'Operating Instructions DVQP2566 (firmware 1.2)', u: PANA + 'DC-BS1H/PP_E_GC_GW_GD/DC-BS1H_DVQP2566_eng/index.htm' } },
    { id: 'bgh1', name: 'LUMIX BGH1', code: 'DC-BGH1', status: 'ok', box: true, root: 'LAN / Wi-Fi', fn: 'LAN / Wi-Fi Function', item: 'Control With Smartphone', pick: 'Wi-Fi', key: 'Fn1', pw: { off: true },
      src: { t: 'Operating Instructions DVQP2279 (firmware up to 2.5)', u: PANA + 'DC-BGH1/E/DC-BGH1_DVQP2279_eng/index.htm' } },
    { id: 's1m2', name: 'LUMIX S1II', code: 'DC-S1M2', status: 'no', ways: [] }
  ];

  function lumixPath(m, withNew) {
    var a = [(m.menuKey || 'MENU/SET'), '[Setup]'];
    if (m.inout !== false) a.push('[IN/OUT]');
    a.push('[' + m.root + ']', '[' + (m.fn || 'Wi-Fi Function') + ']');
    if (withNew !== false) a.push('[New Connection]');
    a.push('[' + m.item + ']');
    if (m.pick) a.push('[' + m.pick + ']');
    return chain(a);
  }
  function lumixSetup(m) { return '[' + m.root + '] › [' + (m.root === 'LAN / Wi-Fi' ? 'LAN / Wi-Fi Setup' : 'Wi-Fi Setup') + ']'; }

  function lumixFaq(m) {
    var f = commonFaq('LUMIX');
    f.splice(2, 0,
      { q: 'The camera is listed but stays on ' + M('Confirm on the camera'), a: [
        'The LUMIX asks on its screen whether to connect this device. Accept it on the camera. The app waits about 90 seconds, then gives up and the tile shows ' + M('Offline') + '. Tap the tile to try again.',
        'The camera only asks the first time. Later the same iPhone connects straight away.'
      ] },
      { q: M('Could not connect to …'), a: [
        'The camera takes one controller at a time. Close LUMIX Sync and other camera apps on every phone, then connect again.',
        'Note: disconnecting in LUMIX Sync turns the camera’s Wi-Fi off. Then start ' + P('[' + (m.fn || 'Wi-Fi Function') + '] › [New Connection]') + ' on the camera again.'
      ] },
      { q: M('No camera answered at …'), a: [
        'With a manual address: when the iPhone is on the camera’s own network, a LUMIX is usually at ' + P('192.168.54.1') + '. On a router, look the address up in the router’s list of connected devices.'
      ] }
    );
    return f;
  }

  function lumixBuild(m, way) {
    var g = { top: [], facts: [], steps: [], faq: [] };
    if (m.status === 'no') {
      g.top.push({ kind: 'warn', html: B('The S1II is not supported yet. We are working on it.') + ' The app already finds this camera on the network, but it cannot control it or show its picture yet. The connection steps will appear here once it works.' });
      return g;
    }
    if (m.wifiOnly) g.top.push({ kind: 'info', html: 'The S5IIX connects to MultiMonitor ' + B('over Wi-Fi only') + '. A USB cable connection is not supported.' });

    if (m.box && way === 'router') {
      g.top.push({ kind: 'info', html: 'LAN cable instead of Wi-Fi: first set ' + P('[LAN / Wi-Fi Setup] › [IP Address Setting (LAN)] › [DHCP Client]') + ' (the factory setting is [DHCP Server]) and switch the camera off and on. Plug it into the router, then in the first camera step end with ' + P('[LAN]') + ' instead of [Wi-Fi] and skip choosing a network. ' + T('Not tested with MultiMonitor yet.') });
    }

    var key = m.key || 'DISP.';
    var fw = [];
    if (m.pw.onFrom) fw.push('From firmware ' + m.pw.onFrom + ' the camera’s own Wi-Fi always has a password.');
    if (m.eu) fw.push('European models on firmware ' + m.eu + ' or later skip [New Connection]: ' + lumixPath(m, false) + '. ' + T('The manual lists this change under the European models only.'));
    if (m.band) fw.push((m.band === true ? '' : 'From firmware ' + m.band + ': ') + '5 GHz for the direct connection in ' + P(lumixSetup(m) + ' › [Wi-Fi Frequency Bands]') + '.');
    if (m.rootNote) fw.push(m.rootNote);

    g.facts.push({ title: 'Requirements', items: [
      'An iPhone or iPad with MultiMonitor from the App Store.',
      m.box ? 'The camera, switched on, and an external monitor (HDMI or SDI) to see its menu.' : 'The camera with a charged battery, switched on.',
      way === 'direct' ? 'Nothing else: the iPhone joins the camera’s own Wi-Fi.' : (way === 'hotspot' ? 'An iPhone with Personal Hotspot (for several cameras).' : 'A Wi-Fi router for the camera and the iPhone.'),
      'One camera in the Free version; several at once with Pro.'
    ].concat(fw) });
    g.facts.push({ title: 'Before you start', items: [
      'Close LUMIX Sync and other camera apps. The camera takes one controller at a time.',
      way === 'direct' ? 'While the iPhone is on the camera’s Wi-Fi it has no internet.' : 'For several cameras use 5 GHz. Each camera needs about 6 Mbit/s.',
      'You set up the camera once. Next time the camera and the app remember each other.',
      'Menu names come from the ' + A(m.src.u, m.src.t) + (m.src2 ? ' and the ' + A(m.src2.u, m.src2.t) : '') + '.'
    ] });

    var st = stepper(g);
    phoneNetwork(st, way);

    st.cam('Switch the camera on and open ' + lumixPath(m) + '.', {
      sub: (m.box ? 'This camera has no screen: show its menu on an external monitor over HDMI or SDI. ' : '') + 'Faster: a Fn button assigned to [Wi-Fi].'
    });
    if (way === 'direct') {
      st.cam('The camera starts its own Wi-Fi and shows its name (SSID). Keep this screen open.', {
        sub: m.pw.off
          ? 'By default the camera’s network has no password. If ' + P(lumixSetup(m) + ' › [Wi-Fi Password]') + ' is [ON]' + (m.pw.onFrom ? ' (always, from firmware ' + m.pw.onFrom + ')' : '') + ', the camera also shows a password and a QR code.'
          : 'The camera also shows a password and a QR code. You will type that password on the iPhone.'
      });
    } else {
      st.cam('On the waiting screen press ' + P('[' + key + ']') + ', choose ' + P('[Via Network]') + ', then ' + P('[From List]') + ' and ' + (way === 'hotspot' ? 'your hotspot (the iPhone’s name)' : 'the router’s network') + '. Enter the Wi-Fi password.', {
        sub: 'The camera remembers the network. A hidden network goes in through [Manual Input]. To change it later press [' + key + '] again.'
      });
      st.cam('Wait until the camera has joined the network and shows that it is waiting for the smartphone.');
    }

    if (way === 'direct') {
      st.phone('On the iPhone open ' + P('Settings › Wi-Fi') + ' and choose the network named on the camera. Type the password if the camera shows one.', {
        sub: 'While the iPhone is on the camera’s network it has no internet. That is normal.'
      });
    }

    st.app('Open MultiMonitor. On ' + B('Cameras') + ' tap ' + B('Add camera') + '.', { shots: [img.empty] });
    st.app('Under ' + B('Camera type') + ' tap ' + B('Lumix') + '. The app starts searching right away: on the hotspot, on the camera’s Wi-Fi and on the Wi-Fi network.');
    localNetworkStep(st);
    st.app('The camera shows up under ' + B('Found') + '. Tap ' + B('Connect') + '.', { shots: [img.foundLumix] });

    st.cam('The first time, the camera shows the name of the device that wants to connect. Check that it is your iPhone and select ' + P('[Yes]') + '.', {
      sub: 'Meanwhile the app shows ' + M('Confirm on the camera') + '. You have about 90 seconds.',
      shots: [img.confirmLumix]
    });

    st.app('Done. Once connected the app opens the live view. With several cameras tap ' + B('Grid preview') + ' after adding the last one.', { shots: [img.liveLumix] });
    if (way !== 'direct') {
      st.app('More cameras: repeat the camera steps for each one (same network), then ' + B('Add camera › Lumix') + ' in the app.', { sub: 'The Free version connects one camera at a time. Several cameras need Pro.' });
    }
    st.app('If the camera does not show up, enter its address: on ' + B('Add camera') + ' tap ' + B('Enter the address manually') + ', fill in ' + B('Camera IP address') + ' and tap ' + B('Find camera') + '.', {
      sub: way === 'direct' ? 'On the camera’s own network a LUMIX is usually at 192.168.54.1.' : 'Look the address up in the router’s list of connected devices.',
      shots: [img.manual]
    });

    g.faq = lumixFaq(m);
    return g;
  }

  /* ---------- Sony ----------
     Paths copied from the Help Guides on helpguide.sony.net (identical wording on every model below).
     Two ways in, picked with the "access" switch: 'password' = [Access Authen.] on (factory setting),
     'pairing' = [Access Authen.] off. Models with auth 'always' have no switch and no [Pairing] in the menu.
     Pairing only on the first connection, forgotten after [Initialize]: Remote Shoot Function page and
     support.d-imaging.sony.co.jp/app/imagingedge/en/instruction/4_1_connection.php ("How to pair").
     lan: 'none' = no remote control over a LAN cable (helpguide.sony.net/promobile/mc/v1/en/contents/supported_camera.html). */
  var SONY = 'https://helpguide.sony.net/ilc/';
  var sonyModels = [
    { id: 'a1', name: 'Sony α1', code: 'ILCE-1', status: 'ok', guide: '2420', auth: 'toggle', noPairing: true, lan: 'builtin',
      fwNote: 'Older firmware shows [PC Remote Function] instead of [Remote Shoot Function]. Update to the latest firmware first.' },
    { id: 'a1m2', name: 'Sony α1 II', code: 'ILCE-1M2', status: 'ok', guide: '2440', auth: 'toggle', noPairing: true, lan: 'builtin' },
    { id: 'a7m4', lan: 'none', name: 'Sony α7 IV', code: 'ILCE-7M4', status: 'ok', guide: '2110', auth: 'toggle', fw: '2.00' },
    { id: 'a7m5', lan: 'none', name: 'Sony α7 V', code: 'ILCE-7M5', status: 'ok', guide: '2540', auth: 'always' },
    { id: 'a7rm5', lan: 'none', name: 'Sony α7R V', code: 'ILCE-7RM5', status: 'ok', guide: '2230', auth: 'toggle', fw: '2.00' },
    { id: 'a7rm6', lan: 'none', name: 'Sony α7R VI', code: 'ILCE-7RM6', status: 'ok', guide: '2620', auth: 'always' },
    { id: 'a7sm3', lan: 'none', name: 'Sony α7S III', code: 'ILCE-7SM3', status: 'ok', guide: '2410', auth: 'toggle',
      fwNote: 'Older firmware shows [PC Remote Function] instead of [Remote Shoot Function]. Update to the latest firmware first.' },
    { id: 'fx30', name: 'Sony FX30', code: 'ILME-FX30', status: 'ok', guide: '2220', auth: 'toggle', fw: '3.00', fwAuth: '2.00' },
    { id: 'fx3', name: 'Sony FX3', code: 'ILME-FX3', status: 'ok', guide: '2210', auth: 'toggle', fw: '4.00', fwAuth: '3.00' },
    { id: 'fx3a', name: 'Sony FX3A', code: 'ILME-FX3A', status: 'ok', guide: '2510', auth: 'toggle' }
  ];
  var NET = 'MENU › (Network)';

  var AUTH_INFO = chain([NET, '[Network Option]', '[Access Authen. Info]']);
  var AUTH_SWITCH = [NET, '[Network Option]', '[Access Authen. Settings]', '[Access Authen.]'];
  var PAIRING = chain([NET, '[Cnct./Remote Sht.]', '[Remote Shoot Function]', '[Pairing]']);

  function sonyFaq(m, way, pairing) {
    var f = commonFaq('camera');
    var again = [
      'Check that the camera is on the same network as the iPhone and that ' + P('[Remote Shoot Function] › [Remote Shooting]') + ' is still [On]. Disconnect the camera from Creators’ App and other camera apps.'
    ];
    if (pairing) again.push('Still nothing? Open ' + PAIRING + ' again, stay on that screen and tap ' + B('Connect') + ' in the app. The camera forgets its paired devices after ' + P('[Setting Reset] › [Initialize]') + '.');
    else again.push('After ' + P('[Setting Reset] › [Initialize]') + ' or ' + P('[Reset Network Set.]') + ' set up the network again and check the user name and password in ' + P('[Access Authen. Info]') + ': they may have changed.');
    var own = [{ q: 'It worked before, and now the camera does not connect', a: again }];
    if (pairing) {
      own.push(
        { q: M('Open pairing on the camera'), a: [
          'The camera refused this device because its pairing screen was not open. Open ' + PAIRING + ' and stay there: the app connects by itself. Then select ' + P('[OK]') + ' on the camera.'
        ] },
        { q: 'The app stays on ' + M('Confirm on the camera'), a: [
          'The camera waits for you: select ' + P('[OK]') + ' on its screen. After about a minute without an answer the app gives up; tap ' + B('Connect') + ' to try again.'
        ] },
        { q: 'Do I have to pair every time?', a: [
          'No, only the first time. Every iPhone, iPad and Mac is paired separately, and you pair again after deleting and reinstalling the app or after ' + P('[Initialize]') + ' on the camera.'
        ] }
      );
    }
    own.push(
      { q: M('… needs its access data'), a: [
        'Access authentication is on in the camera. Enter the ' + B('User name') + ' and ' + B('Password') + ' from ' + AUTH_INFO + '.'
      ] }
    );
    if (!pairing) {
      own.push(
        { q: M('…: user name or password refused'), a: [
          'Compare them with [Access Authen. Info] again, including upper and lower case. If you generated a new password on the camera, the old one no longer works.'
        ] },
        { q: M('…: the key does not match the saved fingerprint'), a: [
          'Another device may answer at this address, or the camera’s key changed (for example after a reset). Compare the fingerprint in the app with ' + P('[Access Authen. Info]') + ' on the camera before you trust it.'
        ] }
      );
    }
    if (m.auth === 'toggle') {
      own.push({ q: 'I turned [Access Authen.] on or off', a: [
        'The app still remembers the old way in. Remove the camera from the list in the app, add it again and follow the steps for the new setting.'
      ] });
    }
    own.push({ q: M('Could not connect to …'), a: [
      'The camera takes one remote client at a time. Close Imaging Edge, Creators’ App, Monitor & Control and other camera apps, then connect again. Check that ' + P('[Remote Shooting]') + ' is still [On].'
    ] });
    f.splice.apply(f, [2, 0].concat(own));
    return f;
  }

  function sonyBuild(m, way, access) {
    var g = { top: [], facts: [], steps: [], faq: [] };
    var hg = SONY + m.guide + '/v1/en/index.html';
    var pairing = m.auth === 'toggle' && access === 'pairing';
    if (m.auth === 'always') g.top.push({ kind: 'info', html: 'On the ' + m.name + ' access authentication is always on: you enter the camera’s user name and password in the app. There is no pairing on this model.' });
    if (pairing) g.top.push({ kind: 'warn', html: 'With [Access Authen.] off, the picture and the controls travel without a password or encryption, so someone else on the network could see them or reach the camera. Sony recommends keeping it on. Use pairing only on a network you trust.' });

    if (m.lan === 'builtin' && way === 'router') {
      g.top.push({ kind: 'info', html: 'LAN cable instead of Wi-Fi: plug the camera into the router, set ' + chain([NET, '[Wired LAN]', '[Wired LAN Connect]', '[On]']) + ' and skip the [Wi-Fi] steps on the camera.' });
    }

    var fw = [];
    if (m.fw) fw.push('[Wi-Fi Connect] needs camera firmware ' + m.fw + ' or later' + (m.fwAuth ? ' ([Access Authen.] ' + m.fwAuth + ' or later)' : '') + '.');
    if (m.fwNote) fw.push(m.fwNote);
    if (m.lan === 'none' && way === 'router') fw.push('Wi-Fi only: Sony does not list this model for remote control over a LAN cable, even with a USB-C adaptor.');
    g.facts.push({ title: 'Requirements', items: [
      'An iPhone or iPad with MultiMonitor from the App Store.',
      'The camera with a charged battery, on the latest firmware.',
      way === 'direct' ? 'Nothing else: the iPhone joins the camera’s Wi-Fi Direct network.' : (way === 'hotspot' ? 'An iPhone with Personal Hotspot (for several cameras).' : 'A Wi-Fi router for the camera and the iPhone' + (m.lan === 'builtin' ? ', or a LAN cable to it' : '') + '.'),
      'One camera in the Free version; several at once with Pro.'
    ].concat(fw) });
    g.facts.push({ title: 'Before you start', items: [
      'Disconnect the camera from Creators’ App and close Imaging Edge and other camera apps. The camera takes one remote client at a time.',
      way === 'direct' ? 'While the iPhone is on the camera’s network it has no internet.' : 'For several cameras use 5 GHz. Each camera needs about 6 Mbit/s.',
      pairing ? 'You pair once on each iPhone, iPad or Mac. Later the app connects without asking.' : 'You enter the user name and password once. The app saves them for the next connection.',
      'Menu names come from the ' + A(hg, m.name + ' Help Guide') + '.'
    ] });

    var st = stepper(g);
    phoneNetwork(st, way);

    if (way !== 'direct') {
      st.cam('Open ' + chain([NET, '[Wi-Fi]', '[Wi-Fi Connect]', '[On]']) + '.');
      st.cam('Open ' + chain([NET, '[Wi-Fi]', '[Access Point Set.]']) + ', select ' + (way === 'hotspot' ? 'your hotspot (the iPhone’s name)' : 'the router’s network') + ', enter the password and select ' + P('[OK]') + '.', {
        sub: (way === 'router' ? 'Or use ' + P('[WPS Push]') + ' and press the WPS button on the router. ' : '') + 'A hidden network goes in through [Manual Setting]. The camera can join networks with WPA3-SAE, WPA2-PSK or no security.'
      });
      st.cam('Check that the camera has joined: open ' + chain([NET, '[Wi-Fi]', '[Display Wi-Fi Info.]']) + '. An IP address there means it is connected to ' + (way === 'hotspot' ? 'the hotspot' : 'the router') + '.', {
        sub: 'No IP address? Go back to [Access Point Set.], check the network and the password, and only then go on.' + (m.lan === 'builtin' && way === 'router' ? ' On a LAN cable look in ' + chain([NET, '[Wired LAN]', '[Display Wired LAN Info.]']) + '.' : '')
      });
    } else {
      st.cam('Set ' + chain([NET, '[Wi-Fi]', '[Wi-Fi Connect]', '[Off]']) + ', so that the camera does not join another network.');
    }
    if (pairing) {
      st.cam('Turn access authentication off: ' + chain(AUTH_SWITCH.concat('[Off]')) + '.', { sub: 'Already off? Go on to the next step.' });
    }
    st.cam('Open ' + chain([NET, '[Cnct./Remote Sht.]', '[Remote Shoot Function]', '[Remote Shooting]', '[On]']) + '.', {
      sub: 'Do not use [Smartphone Connection] in the same menu. It is a separate function for Sony’s Creators’ App and does not connect MultiMonitor.'
    });
    if (!pairing) {
      st.cam('Open ' + AUTH_INFO + ' and note the ' + B('user name') + ' and ' + B('password') + ': you type them in the app.', {
        sub: 'The camera made them up itself; they are not your Sony account or the Wi-Fi password. ' + (m.auth === 'always'
          ? 'You can change them in [Access Authen. Settings].'
          : 'The camera may also offer [Access Authen. Info] right after you turn on [Remote Shooting]. If it does not, check that ' + chain(AUTH_SWITCH) + ' is [On], as it is from the factory.')
      });
    }
    if (way === 'direct') {
      st.cam('Open ' + chain([NET, '[Cnct./Remote Sht.]', '[Remote Shoot Function]', '[Wi-Fi Direct Info.]']) + '. The camera shows its network name (SSID) and Wi-Fi password. Keep this screen open.', {
        sub: (pairing ? '' : 'This is a different password than the one in [Access Authen. Info]. ') + '2.4 or 5 GHz for this network: ' + chain([NET, '[Wi-Fi]', '[Wi-Fi Frequency Band]']) + '. If the iPhone cannot join, try ' + chain([NET, '[Network Option]', '[Wi-Fi Direct Settings]', '[Type2]']) + '.'
      });
      st.phone('On the iPhone open ' + P('Settings › Wi-Fi') + ', choose the network from [Wi-Fi Direct Info.] and type its password.', {
        sub: 'While the iPhone is on the camera’s network it has no internet. That is normal.'
      });
    } else if (pairing) {
      st.cam('Open ' + PAIRING + ' and stay on that screen.', {
        sub: 'The camera lets a new device in only while this screen is open.' + (m.noPairing ? ' This model can also skip pairing with ' + P('[Remote Shoot Function] › [Connect without Pairing] › [Enable]') + ', but then it lets in any device on the network.' : '')
      });
    }

    st.app('Open MultiMonitor. On ' + B('Cameras') + ' tap ' + B('Add camera') + ', then under ' + B('Camera type') + ' tap ' + B('Sony') + '.', { shots: [img.empty] });
    st.app('The first time, the app shows a notice about Sony cameras. Read it and tap ' + B('Agree') + '.', { shots: [img.termsSony] });
    localNetworkStep(st);
    st.app('The camera shows up under ' + B('Found') + ' with its model name. Tap ' + B('Connect') + '.', {
      sub: pairing ? 'The app does not ask for a user name or password.' : null,
      shots: [img.foundSony]
    });
    if (!pairing) {
      st.app('In ' + M('Access to …') + ' enter the ' + B('User name') + ' and ' + B('Password') + ' from [Access Authen. Info] and tap ' + B('Connect') + '.', {
        sub: 'Only the first time: the app saves them and connects without asking later. It also remembers the camera’s key and warns you if it ever changes.',
        shots: [img.accessSony]
      });
    } else if (way === 'direct') {
      st.cam('If the app shows ' + M('Confirm on the camera') + ', select ' + P('[OK]') + ' on the camera. If it shows ' + M('Open pairing on the camera') + ', open ' + PAIRING + ' and then select ' + P('[OK]') + '.', {
        sub: 'Sony’s guide asks for pairing only when the camera joins a shared network, so over Wi-Fi Direct you may not see this at all.'
      });
    } else {
      st.cam('The camera shows this device’s name. Select ' + P('[OK]') + ', and ' + P('[OK]') + ' again if it asks to confirm the pairing.', {
        sub: 'The app shows ' + M('Confirm on the camera') + ' meanwhile. You have about a minute. You pair only the first time.',
        shots: [img.confirmSony]
      });
    }
    st.app('Done. Once connected the app opens the live view. With several cameras tap ' + B('Grid preview') + ' after adding the last one.', { shots: [img.liveSony] });
    st.app('Next time: ' + (way === 'direct' ? 'turn the camera on and join its Wi-Fi on the iPhone again.' : 'turn the camera on and put it and the iPhone on the same network.') + ' The app connects ' + (pairing ? 'without pairing again.' : 'with the saved user name and password.'), {
      sub: pairing ? 'If it does not, open [Pairing] on the camera again and tap ' + B('Connect') + '.' : 'If it does not, check that [Remote Shooting] is still [On] and compare the password with [Access Authen. Info].'
    });
    if (way !== 'direct') {
      st.app('More cameras: repeat the camera steps for each one (same network), then ' + B('Add camera › Sony') + ' in the app.', { sub: 'The Free version connects one camera at a time. Several cameras need Pro.' });
    }
    st.app('If the camera does not show up, enter its address: ' + B('Add camera › Enter the address manually') + ', fill in ' + B('Camera IP address') + ' and tap ' + B('Find camera') + '.', {
      sub: way === 'direct' ? null : 'The camera shows its IP address in ' + chain([NET, '[Wi-Fi]', '[Display Wi-Fi Info.]']) + '.',
      shots: [img.manual]
    });

    g.faq = sonyFaq(m, way, pairing);
    return g;
  }

  /* ---------- iPhone with Blackmagic Camera ----------
     Blackmagic publishes no manual for the network settings of the iOS app. Requirements are from the App Store
     release notes; the setting name is the one MultiMonitor shows in its own hint. */
  function iphoneBuild(m, way) {
    var g = { top: [], facts: [], steps: [], faq: [] };
    g.top.push({ kind: 'info', html: 'Here the camera is a second iPhone running ' + A('https://apps.apple.com/app/blackmagic-camera/id6449580241', 'Blackmagic Camera') + '. MultiMonitor runs on another iPhone or iPad and controls it over Wi-Fi.' });
    g.facts.push({ title: 'Requirements', items: [
      'Blackmagic Camera 3.4 or later on the camera iPhone (remote control through the Blackmagic Camera REST API came in 3.4).',
      'The camera iPhone: iOS 18 or later, A12 Bionic chip or later (App Store requirement).',
      'Both devices on the same network: ' + (way === 'hotspot' ? 'the monitoring iPhone shares its Personal Hotspot.' : 'one Wi-Fi router.'),
      'One camera in the Free version; several at once with Pro.'
    ] });
    g.facts.push({ title: 'Before you start', items: [
      'Keep Blackmagic Camera open in the foreground on the camera iPhone. The network access stops when the app goes to the background.',
      'The picture comes through the app’s livestream. MultiMonitor adds its own stream destination while you watch and restores your streaming platform when the picture stops.',
      T('Blackmagic has no manual for these settings; the names below are the ones in the app.')
    ] });

    var st = stepper(g);
    phoneNetwork(st, way);
    st.cam('On the camera iPhone join the same network: ' + (way === 'hotspot' ? 'in ' + P('Settings › Wi-Fi') + ' choose the monitoring iPhone’s hotspot.' : P('Settings › Wi-Fi') + ', the router’s network.'));
    st.cam('Open Blackmagic Camera, tap the settings tab and go to ' + P('Settings › Network Access') + '. Turn on ' + P('Enable HTTP Server') + '.', {
      sub: 'Leave the app open on the camera screen afterwards.'
    });
    st.app('Open MultiMonitor. On ' + B('Cameras') + ' tap ' + B('Add camera') + ', then under ' + B('Camera type') + ' tap ' + B('iPhone') + '.', { shots: [img.empty] });
    localNetworkStep(st);
    st.app('The camera iPhone shows up under ' + B('Found') + '. Tap ' + B('Connect') + '.', {
      sub: 'If it does not, enter its address with ' + B('Enter the address manually') + '. The iPhone’s address is in ' + P('Settings › Wi-Fi › (i)') + ' on the camera iPhone.',
      shots: [img.foundIphone]
    });
    st.app('Done. Open the camera to see its picture; with several cameras use ' + B('Grid preview') + '.');

    var f = commonFaq('camera iPhone');
    f.splice(2, 0,
      { q: 'The iPhone does not show up', a: [
        'Check that Blackmagic Camera is open in the foreground, that ' + B('Enable HTTP Server') + ' is on, and that both devices are on the same network. Update Blackmagic Camera to 3.4 or later.'
      ] },
      { q: 'Connected, but no picture', a: [
        'The picture comes through the app’s livestream. Keep Blackmagic Camera in the foreground and do not start your own stream at the same time.'
      ] }
    );
    g.faq = f;
    return g;
  }


  window.GUIDE = {
    lang: 'en',
    imgBase: 'img/',
    ui: {
      pickModel: 'Choose a model…',
      pickBrandFirst: 'Choose a brand first',
      faqTitle: 'When something does not work',
      phases: {
        camera: { title: 'On the camera', icon: 'camera' },
        phone: { title: 'On the iPhone', icon: 'phone' },
        app: { title: 'In MultiMonitor', icon: 'app' }
      },
      status: {
        tested: { kind: 'ok', label: 'Tested on hardware' },
        ok: { kind: 'ok', label: 'Supported' },
        lan: { kind: 'warn', label: 'LAN cable' },
        no: { kind: 'warn', label: 'Not supported yet · in progress' }
      }
    },
    brands: [
      {
        id: 'lumix', name: 'Panasonic',
        models: lumixModels,
        groups: [
          { label: 'Full frame (S series)', ids: ['s5m2', 's5m2x', 's5', 's1h', 's1r', 's9'] },
          { label: 'Micro Four Thirds (G series)', ids: ['gh7', 'gh6', 'gh5m2', 'g9m2', 'g97', 'g100', 'g100d'] },
          { label: 'Box cameras', ids: ['bs1h', 'bgh1'] },
          { label: 'Not supported yet (in progress)', ids: ['s1m2'] }
        ],
        ways: {
          direct: { label: 'Camera Wi-Fi', detail: 'One camera straight to the iPhone. No internet meanwhile.' },
          hotspot: { label: 'iPhone hotspot', tag: 'Multi-camera', detail: 'The iPhone shares a hotspot, the cameras join it.' },
          router: { label: 'Shared network (router)', tag: 'Multi-camera', detail: 'Camera and iPhone on one Wi-Fi.' }
        },
        build: lumixBuild
      },
      {
        id: 'sony', name: 'Sony',
        models: sonyModels,
        groups: [
          { label: 'Alpha', ids: ['a1', 'a1m2', 'a7m4', 'a7m5', 'a7rm5', 'a7rm6', 'a7sm3'] },
          { label: 'Cinema Line', ids: ['fx30', 'fx3', 'fx3a'] }
        ],
        ways: {
          direct: { label: 'Camera Wi-Fi Direct', detail: 'One camera straight to the iPhone. No internet meanwhile.' },
          hotspot: { label: 'iPhone hotspot', tag: 'Multi-camera', detail: 'The iPhone shares a hotspot, the cameras join it.' },
          router: { label: 'Shared network (router)', tag: 'Multi-camera', detail: 'Camera and iPhone on one Wi-Fi.' }
        },
        access: {
          label: 'How does the camera let the app in?',
          appliesTo: function (m) { return m.auth === 'toggle'; },
          options: {
            password: { label: 'User name and password', detail: 'Recommended. [Access Authen.] on, as from the factory. Type them in once.' },
            pairing: { label: 'Pairing', detail: '[Access Authen.] off. Confirm once on the camera, no encryption.' }
          }
        },
        build: sonyBuild
      },
      {
        id: 'iphone', name: 'iPhone with Blackmagic Camera',
        models: [{ id: 'blackmagic', name: 'iPhone with the Blackmagic Camera app', status: 'tested' }],
        ways: {
          router: { label: 'Shared network (router)', detail: 'Both iPhones on one Wi-Fi.' },
          hotspot: { label: 'iPhone hotspot', detail: 'The monitoring iPhone shares a hotspot.' }
        },
        build: iphoneBuild
      }
    ]
  };
})();
