// Run 2026-12-23a: Canon PIXMA iP110 / TR4570S / TR4670S / TS7770 / PRO-200, MAXIFY GX7070 / iB4170 (Windows 11 + macOS);
// Zoom U-24 / U-44 / AMS-22 / AMS-24 (Windows 11 + macOS Tahoe); Universal Audio Volt 1 / Volt 476;
// AVerMedia Live Gamer Portable 2 Plus (GC513); extra macOS reports for CanoScan LiDE 300 and HP LaserJet Pro MFP M26nw.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { INKJET_PRINTER, PHOTO_PRINTER } from './devices-2026-12-13c';
import { INKJET_AIO } from './devices-2026-12-16b';
import { canonAsiaW11 } from './devices-2026-12-18a';
import { canonMacAirPrint } from './devices-2026-12-19a';
import { voltMac, voltW11 } from './devices-2026-12-22a';

const GAME_CAPTURE: Localized<string> = { en: 'USB game capture device', de: 'USB-Game-Capture-Gerät', fr: 'Boîtier d\'acquisition de jeu USB', es: 'Capturadora de juegos USB', it: 'Dispositivo di acquisizione giochi USB', ja: 'USB ゲームキャプチャーデバイス', nl: 'USB-gamecapture-apparaat', pt: 'Dispositivo de captura de jogos USB', tr: 'USB oyun yakalama cihazı' };

// ---------------------------------------------------------------- Canon, Windows 11 (Canon driver pages)

const ip110W11: Report = {
  ...canonAsiaW11('PIXMA iP110', 'iP110 series Printer Driver Ver. 1.01', 'https://id.canon/en/support/0100617601', '2021-10'),
  source: { label: 'Canon Indonesia: iP110 series Printer Driver Ver. 1.01 (Windows)', url: 'https://id.canon/en/support/0100617601' },
};
const tr4570sW11: Report = {
  ...canonAsiaW11('PIXMA TR4570S', 'TR4500 series Full Driver & Software Package 1.4', 'https://in.canon/en/support/0100961803', '2023-08'),
  source: { label: 'Canon India: TR4500 series Full Driver & Software Package (Windows)', url: 'https://in.canon/en/support/0100961803' },
};
const tr4670sW11 = canonAsiaW11('PIXMA TR4670S', 'TR4670S/E4570 series MP Driver Ver.1.05', 'https://asia.canon/en/support/0101116816?model=PIXMA+E4570', '2026-07');
const ts7770W11 = canonAsiaW11('PIXMA TS7770', 'TS7770 MP Drivers v.1.04', 'https://asia.canon/en/support/0101198814?model=PIXMA+TS7770', '2026-10');
const gx7070W11 = canonAsiaW11('MAXIFY GX7070', 'GX7070 MP Driver Ver.1.04', 'https://asia.canon/en/support/0101102518?model=MAXIFY+GX7070', '2026-07');
const ib4170W11 = canonAsiaW11('MAXIFY iB4170', 'iB4170 Printer Driver Ver.1.02', 'https://asia.canon/en/support/0100741126?model=MAXIFY+iB4170', '2023-07');
const pro200W11 = canonAsiaW11('PIXMA PRO-200', 'PRO-200 Printer Driver Ver.1.02', 'https://asia.canon/en/support/0101085403?model=PIXMA+PRO-200', '2026-08');

// ---------------------------------------------------------------- Canon, macOS (Canon Asia macOS list)

const CANON_MAC_SRC = { label: 'Canon Asia: macOS compatibility list for inkjet printers / scanners', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice' };

/** Canon list: CUPS driver on macOS 14 and 15, "Not Supported" on macOS 26. */
const ip110Mac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'Canon\'s macOS list gives a CUPS printer driver for the PIXMA iP110 on macOS 14 Sonoma and 15 Sequoia, but marks macOS 26 Tahoe as not supported.',
    de: 'Canons macOS-Liste nennt für den PIXMA iP110 einen CUPS-Druckertreiber unter macOS 14 Sonoma und 15 Sequoia, führt macOS 26 Tahoe aber als nicht unterstützt.',
    fr: 'La liste macOS de Canon donne un pilote d\'impression CUPS pour la PIXMA iP110 sous macOS 14 Sonoma et 15 Sequoia, mais indique macOS 26 Tahoe comme non pris en charge.',
    es: 'La lista de macOS de Canon ofrece un controlador de impresora CUPS para la PIXMA iP110 en macOS 14 Sonoma y 15 Sequoia, pero marca macOS 26 Tahoe como no compatible.',
    it: 'L\'elenco macOS di Canon prevede un driver di stampa CUPS per la PIXMA iP110 su macOS 14 Sonoma e 15 Sequoia, ma indica macOS 26 Tahoe come non supportato.',
    ja: 'Canon の macOS 対応表では、PIXMA iP110 は macOS 14 Sonoma と 15 Sequoia なら CUPS プリンタードライバーで使えますが、macOS 26 Tahoe は非対応です。',
    nl: 'Canons macOS-lijst geeft voor de PIXMA iP110 een CUPS-printerdriver op macOS 14 Sonoma en 15 Sequoia, maar noemt macOS 26 Tahoe niet ondersteund.',
    pt: 'A lista de macOS da Canon oferece um driver de impressora CUPS para a PIXMA iP110 no macOS 14 Sonoma e 15 Sequoia, mas marca o macOS 26 Tahoe como não suportado.',
    tr: 'Canon\'un macOS listesi PIXMA iP110 için macOS 14 Sonoma ve 15 Sequoia\'da CUPS yazıcı sürücüsü sunuyor, ancak macOS 26 Tahoe\'yu desteklenmiyor olarak gösteriyor.',
  },
  source: CANON_MAC_SRC,
};

/** Canon list: CUPS driver on macOS 14, AirPrint on macOS 15 and 26. */
const ib4170Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Canon\'s macOS list says the MAXIFY iB4170 is used with Canon\'s CUPS printer driver on macOS 14 Sonoma and through AirPrint, with no Canon driver, on macOS 15 Sequoia and 26 Tahoe.',
    de: 'Laut Canons macOS-Liste nutzt man den MAXIFY iB4170 unter macOS 14 Sonoma mit Canons CUPS-Druckertreiber und unter macOS 15 Sequoia und 26 Tahoe ohne Canon-Treiber über AirPrint.',
    fr: 'Selon la liste macOS de Canon, la MAXIFY iB4170 s\'utilise avec le pilote d\'impression CUPS de Canon sous macOS 14 Sonoma et via AirPrint, sans pilote Canon, sous macOS 15 Sequoia et 26 Tahoe.',
    es: 'Según la lista de macOS de Canon, la MAXIFY iB4170 se usa con el controlador de impresora CUPS de Canon en macOS 14 Sonoma y mediante AirPrint, sin controlador de Canon, en macOS 15 Sequoia y 26 Tahoe.',
    it: 'Secondo l\'elenco macOS di Canon, la MAXIFY iB4170 si usa con il driver di stampa CUPS di Canon su macOS 14 Sonoma e tramite AirPrint, senza driver Canon, su macOS 15 Sequoia e 26 Tahoe.',
    ja: 'Canon の macOS 対応表では、MAXIFY iB4170 は macOS 14 Sonoma では Canon の CUPS プリンタードライバーで、macOS 15 Sequoia と 26 Tahoe では Canon のドライバーなしで AirPrint で使えます。',
    nl: 'Volgens Canons macOS-lijst gebruik je de MAXIFY iB4170 op macOS 14 Sonoma met Canons CUPS-printerdriver en op macOS 15 Sequoia en 26 Tahoe zonder Canon-driver via AirPrint.',
    pt: 'Segundo a lista de macOS da Canon, a MAXIFY iB4170 é usada com o driver de impressora CUPS da Canon no macOS 14 Sonoma e via AirPrint, sem driver da Canon, no macOS 15 Sequoia e 26 Tahoe.',
    tr: 'Canon\'un macOS listesine göre MAXIFY iB4170, macOS 14 Sonoma\'da Canon\'un CUPS yazıcı sürücüsüyle, macOS 15 Sequoia ve 26 Tahoe\'da ise Canon sürücüsü olmadan AirPrint ile kullanılıyor.',
  },
  source: CANON_MAC_SRC,
};

/** Canon list: LiDE 300 row shows "AirPrint" on macOS 14, 15 and 26. */
const lide300Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Canon\'s current macOS list names AirPrint, i.e. macOS\'s built-in support without a Canon driver, as the way to use the CanoScan LiDE 300 on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe.',
    de: 'Canons aktuelle macOS-Liste nennt AirPrint, also die eingebaute macOS-Unterstützung ohne Canon-Treiber, als Weg, den CanoScan LiDE 300 unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe zu nutzen.',
    fr: 'La liste macOS actuelle de Canon indique AirPrint, c\'est-à-dire la prise en charge intégrée de macOS sans pilote Canon, pour utiliser le CanoScan LiDE 300 sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe.',
    es: 'La lista de macOS actual de Canon indica AirPrint, es decir, el soporte integrado de macOS sin controlador de Canon, como forma de usar el CanoScan LiDE 300 en macOS 14 Sonoma, 15 Sequoia y 26 Tahoe.',
    it: 'L\'attuale elenco macOS di Canon indica AirPrint, cioè il supporto integrato di macOS senza driver Canon, come modo per usare il CanoScan LiDE 300 su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe.',
    ja: 'Canon の現在の macOS 対応表では、macOS 14 Sonoma・15 Sequoia・26 Tahoe で CanoScan LiDE 300 を使う方法として、Canon のドライバーを使わない macOS 標準の AirPrint が挙げられています。',
    nl: 'Canons huidige macOS-lijst noemt AirPrint, dus de ingebouwde macOS-ondersteuning zonder Canon-driver, als manier om de CanoScan LiDE 300 te gebruiken op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe.',
    pt: 'A lista de macOS atual da Canon indica o AirPrint, ou seja, o suporte nativo do macOS sem driver da Canon, como forma de usar o CanoScan LiDE 300 no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe.',
    tr: 'Canon\'un güncel macOS listesi, CanoScan LiDE 300\'ü macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe\'da kullanma yolu olarak AirPrint\'i, yani Canon sürücüsü gerektirmeyen yerleşik macOS desteğini gösteriyor.',
  },
  source: CANON_MAC_SRC,
};

// ---------------------------------------------------------------- HP LaserJet Pro MFP M26 (M25–M27 series), macOS (HP Community)

const m26Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'An owner of a LaserJet Pro MFP M26 (M25–M27 series) on macOS 15.7 Sequoia got printing and scanning working with the driver from one of HP\'s regional support pages, which lists support up to macOS 26, after the page they first used showed no macOS driver.',
    de: 'Ein Besitzer eines LaserJet Pro MFP M26 (Serie M25–M27) bekam unter macOS 15.7 Sequoia Drucken und Scannen mit dem Treiber von einer regionalen HP-Support-Seite zum Laufen, die Unterstützung bis macOS 26 nennt, nachdem die zuerst genutzte Seite keinen macOS-Treiber zeigte.',
    fr: 'Un propriétaire de LaserJet Pro MFP M26 (série M25–M27) sous macOS 15.7 Sequoia a fait fonctionner l\'impression et la numérisation avec le pilote d\'une page d\'assistance HP régionale, qui indique une prise en charge jusqu\'à macOS 26, alors que la première page consultée n\'affichait aucun pilote macOS.',
    es: 'Un usuario de una LaserJet Pro MFP M26 (serie M25–M27) con macOS 15.7 Sequoia logró imprimir y escanear con el controlador de una página de soporte regional de HP, que indica compatibilidad hasta macOS 26, después de que la página que usó primero no mostrara ningún controlador para macOS.',
    it: 'Un possessore di LaserJet Pro MFP M26 (serie M25–M27) su macOS 15.7 Sequoia ha fatto funzionare stampa e scansione con il driver di una pagina di supporto HP regionale, che indica il supporto fino a macOS 26, dopo che la pagina usata all\'inizio non mostrava alcun driver macOS.',
    ja: 'LaserJet Pro MFP M26（M25〜M27 シリーズ）を macOS 15.7 Sequoia で使うユーザーは、最初に見た HP のページに macOS 用ドライバーがなかったものの、macOS 26 までの対応を示す別地域の HP サポートページのドライバーで印刷とスキャンができるようになりました。',
    nl: 'Een eigenaar van een LaserJet Pro MFP M26 (M25–M27-serie) kreeg op macOS 15.7 Sequoia printen en scannen werkend met de driver van een regionale HP-supportpagina, die ondersteuning tot macOS 26 vermeldt, nadat de eerst gebruikte pagina geen macOS-driver toonde.',
    pt: 'Um dono de uma LaserJet Pro MFP M26 (série M25–M27) no macOS 15.7 Sequoia conseguiu imprimir e digitalizar com o driver de uma página de suporte regional da HP, que indica suporte até o macOS 26, depois que a página usada primeiro não mostrava driver para macOS.',
    tr: 'macOS 15.7 Sequoia kullanan bir LaserJet Pro MFP M26 (M25–M27 serisi) sahibi, ilk baktığı HP sayfasında macOS sürücüsü görünmeyince macOS 26\'ya kadar destek gösteren bölgesel bir HP destek sayfasındaki sürücüyle yazdırma ve taramayı çalıştırdı.',
  },
  steps: {
    en: ['Open the M25–M27 series driver page on another regional HP support site if your local page lists no macOS driver.', 'Choose your macOS version and install HP\'s driver from that page.', 'Add the printer in System Settings › Printers & Scanners and run a test print and scan.'],
    de: ['Öffne die Treiberseite der Serie M25–M27 auf einer anderen regionalen HP-Support-Website, falls deine lokale Seite keinen macOS-Treiber zeigt.', 'Wähle deine macOS-Version und installiere HPs Treiber von dieser Seite.', 'Füge den Drucker unter Systemeinstellungen › Drucker & Scanner hinzu und teste Drucken und Scannen.'],
    fr: ['Ouvrez la page de pilotes de la série M25–M27 sur un autre site d\'assistance HP régional si votre page locale n\'affiche aucun pilote macOS.', 'Choisissez votre version de macOS et installez le pilote HP depuis cette page.', 'Ajoutez l\'imprimante dans Réglages Système › Imprimantes et scanners, puis testez l\'impression et la numérisation.'],
    es: ['Abre la página de controladores de la serie M25–M27 en otro sitio de soporte regional de HP si tu página local no muestra controlador para macOS.', 'Elige tu versión de macOS e instala el controlador de HP desde esa página.', 'Añade la impresora en Ajustes del Sistema › Impresoras y escáneres y prueba a imprimir y escanear.'],
    it: ['Apri la pagina driver della serie M25–M27 su un altro sito di supporto HP regionale se la pagina locale non mostra driver macOS.', 'Scegli la tua versione di macOS e installa il driver HP da quella pagina.', 'Aggiungi la stampante in Impostazioni di Sistema › Stampanti e scanner e prova stampa e scansione.'],
    ja: ['お住まいの地域の HP ページに macOS 用ドライバーがない場合は、別地域の HP サポートサイトで M25〜M27 シリーズのドライバーページを開きます。', 'macOS のバージョンを選び、そのページから HP のドライバーをインストールします。', 'システム設定 › プリンタとスキャナでプリンターを追加し、印刷とスキャンを試します。'],
    nl: ['Open de driverpagina van de M25–M27-serie op een andere regionale HP-supportsite als je lokale pagina geen macOS-driver toont.', 'Kies je macOS-versie en installeer HP\'s driver van die pagina.', 'Voeg de printer toe via Systeeminstellingen › Printers en scanners en test printen en scannen.'],
    pt: ['Abra a página de drivers da série M25–M27 em outro site de suporte regional da HP se a sua página local não mostrar driver para macOS.', 'Escolha sua versão do macOS e instale o driver da HP dessa página.', 'Adicione a impressora em Ajustes do Sistema › Impressoras e Scanners e teste a impressão e a digitalização.'],
    tr: ['Yerel HP sayfan macOS sürücüsü göstermiyorsa M25–M27 serisi sürücü sayfasını başka bir bölgesel HP destek sitesinde aç.', 'macOS sürümünü seç ve HP\'nin sürücüsünü o sayfadan kur.', 'Yazıcıyı Sistem Ayarları › Yazıcılar ve Tarayıcılar\'dan ekle, ardından yazdırma ve taramayı dene.'],
  },
  source: { label: 'HP Community: LaserJet Pro MFP M26a printer driver for macOS 15 Sequoia', url: 'https://h30434.www3.hp.com/t5/Printer-Setup-Software-Drivers/HP-LaserJet-Pro-MFP-M26a-printer-driver-for-MacOS-15-Sequoia/td-p/9593716' },
};

// ---------------------------------------------------------------- Zoom audio interfaces (Zoom compatibility notices)

const ZOOM_W11 = { label: 'Zoom: Windows 11 compatibility', url: 'https://zoomcorp.com/en/jp/news/Windows11/' };
const ZOOM_TAHOE = { label: 'Zoom: macOS Tahoe compatibility', url: 'https://zoomcorp.com/en/gb/news/macos_tahoe/' };

function zoomW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Zoom's Windows 11 compatibility list, last updated in March 2023, marks the ${model} as compatible.`,
      de: `Zooms Kompatibilitätsliste für Windows 11, zuletzt im März 2023 aktualisiert, führt das ${model} als kompatibel.`,
      fr: `La liste de compatibilité Windows 11 de Zoom, mise à jour pour la dernière fois en mars 2023, indique l'${model} comme compatible.`,
      es: `La lista de compatibilidad con Windows 11 de Zoom, actualizada por última vez en marzo de 2023, marca la ${model} como compatible.`,
      it: `L'elenco di compatibilità Windows 11 di Zoom, aggiornato l'ultima volta a marzo 2023, indica la ${model} come compatibile.`,
      ja: `Zoom の Windows 11 対応リスト（最終更新 2023 年 3 月）では、${model} は「対応」とされています。`,
      nl: `Zooms compatibiliteitslijst voor Windows 11, voor het laatst bijgewerkt in maart 2023, noemt de ${model} compatibel.`,
      pt: `A lista de compatibilidade com o Windows 11 da Zoom, atualizada pela última vez em março de 2023, marca a ${model} como compatível.`,
      tr: `Zoom'un en son Mart 2023'te güncellenen Windows 11 uyumluluk listesi ${model} modelini uyumlu gösteriyor.`,
    },
    source: ZOOM_W11,
    reported: '2023-03',
  };
}

function zoomMac(model: string, discontinued: boolean): Report {
  const d = discontinued;
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `${d ? `Although the ${model} is discontinued, Zoom` : 'Zoom'} lists ${d ? 'it' : `the ${model}`} as compatible with macOS 26 Tahoe on both Apple silicon and Intel Macs.`,
      de: `${d ? `Obwohl das ${model} nicht mehr hergestellt wird, führt Zoom es` : `Zoom führt das ${model}`} als kompatibel mit macOS 26 Tahoe, auf Apple-Silicon- wie auf Intel-Macs.`,
      fr: `${d ? `Bien que l'${model} ne soit plus fabriquée, Zoom l'indique` : `Zoom indique l'${model}`} comme compatible avec macOS 26 Tahoe, sur Mac Apple silicon comme sur Mac Intel.`,
      es: `${d ? `Aunque la ${model} está descatalogada, Zoom la indica` : `Zoom indica la ${model}`} como compatible con macOS 26 Tahoe, tanto en Mac con Apple silicon como con Intel.`,
      it: `${d ? `Anche se la ${model} è fuori produzione, Zoom la indica` : `Zoom indica la ${model}`} come compatibile con macOS 26 Tahoe, sia su Mac Apple silicon sia su Mac Intel.`,
      ja: `${d ? `${model} は生産終了品ですが、` : ''}Zoom は ${model} を Apple シリコン Mac・Intel Mac の両方で macOS 26 Tahoe 対応としています。`,
      nl: `${d ? `Hoewel de ${model} niet meer wordt gemaakt, noemt Zoom hem` : `Zoom noemt de ${model}`} compatibel met macOS 26 Tahoe, op zowel Apple silicon- als Intel-Macs.`,
      pt: `${d ? `Embora a ${model} tenha saído de linha, a Zoom a indica` : `A Zoom indica a ${model}`} como compatível com o macOS 26 Tahoe, em Macs Apple silicon e Intel.`,
      tr: `${d ? `${model} üretimden kalkmış olsa da ` : ''}Zoom, ${model} modelini hem Apple silicon hem Intel Mac'lerde macOS 26 Tahoe ile uyumlu gösteriyor.`,
    },
    source: ZOOM_TAHOE,
    reported: '2026-01',
  };
}

// ---------------------------------------------------------------- AVerMedia Live Gamer Portable 2 Plus (GC513) (AVerMedia product page)

const GC513_SRC = { label: 'AVerMedia: Live Gamer Portable 2 Plus (GC513) specifications', url: 'https://www.avermedia.com/product-detail/GC513' };

const gc513W11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'AVerMedia\'s product page lists Windows 10 and 11 as supported systems for the Live Gamer Portable 2 Plus, with a recommended minimum of a 6th-gen Core i5 or Ryzen 3 and a GTX 1060-class graphics card.',
    de: 'AVerMedias Produktseite nennt Windows 10 und 11 als unterstützte Systeme für den Live Gamer Portable 2 Plus, empfohlen werden mindestens ein Core i5 der 6. Generation oder Ryzen 3 und eine Grafikkarte der GTX-1060-Klasse.',
    fr: 'La page produit d\'AVerMedia indique Windows 10 et 11 comme systèmes pris en charge pour le Live Gamer Portable 2 Plus, avec au minimum un Core i5 de 6e génération ou un Ryzen 3 et une carte graphique de classe GTX 1060.',
    es: 'La página del producto de AVerMedia indica Windows 10 y 11 como sistemas compatibles para la Live Gamer Portable 2 Plus, con un mínimo recomendado de un Core i5 de 6.ª generación o Ryzen 3 y una gráfica tipo GTX 1060.',
    it: 'La pagina prodotto di AVerMedia indica Windows 10 e 11 come sistemi supportati per il Live Gamer Portable 2 Plus, con un minimo consigliato di Core i5 di 6ª generazione o Ryzen 3 e una scheda grafica di classe GTX 1060.',
    ja: 'AVerMedia の製品ページでは、Live Gamer Portable 2 Plus の対応 OS は Windows 10／11 で、推奨環境は第 6 世代 Core i5 または Ryzen 3 以上と GTX 1060 クラス以上のグラフィックスです。',
    nl: 'AVerMedia\'s productpagina noemt Windows 10 en 11 als ondersteunde systemen voor de Live Gamer Portable 2 Plus, met als aanbevolen minimum een Core i5 van de 6e generatie of Ryzen 3 en een videokaart van GTX 1060-niveau.',
    pt: 'A página do produto da AVerMedia lista o Windows 10 e 11 como sistemas suportados para a Live Gamer Portable 2 Plus, com mínimo recomendado de um Core i5 de 6ª geração ou Ryzen 3 e uma placa de vídeo da classe GTX 1060.',
    tr: 'AVerMedia\'nın ürün sayfası Live Gamer Portable 2 Plus için desteklenen sistemler olarak Windows 10 ve 11\'i gösteriyor; önerilen en düşük donanım 6. nesil Core i5 veya Ryzen 3 ile GTX 1060 sınıfı bir ekran kartı.',
  },
  source: GC513_SRC,
};

const gc513Mac: Report = {
  system: 'macos', status: 'partial',
  summary: {
    en: 'AVerMedia lists only Intel Macs (2013 and 2017 models) in the Live Gamer Portable 2 Plus requirements and states that it does not support Apple silicon (M1) Macs.',
    de: 'AVerMedia nennt in den Anforderungen des Live Gamer Portable 2 Plus nur Intel-Macs (Modelle von 2013 und 2017) und gibt an, dass Macs mit Apple Silicon (M1) nicht unterstützt werden.',
    fr: 'AVerMedia ne cite que des Mac Intel (modèles 2013 et 2017) dans la configuration requise du Live Gamer Portable 2 Plus et précise que les Mac Apple silicon (M1) ne sont pas pris en charge.',
    es: 'AVerMedia solo incluye Mac con Intel (modelos de 2013 y 2017) en los requisitos de la Live Gamer Portable 2 Plus e indica que no es compatible con Mac con Apple silicon (M1).',
    it: 'AVerMedia elenca solo Mac Intel (modelli 2013 e 2017) nei requisiti del Live Gamer Portable 2 Plus e dichiara che i Mac con Apple silicon (M1) non sono supportati.',
    ja: 'AVerMedia は Live Gamer Portable 2 Plus の動作環境に Intel Mac（2013 年・2017 年モデル）のみを挙げ、Apple シリコン（M1）搭載 Mac には対応していないと明記しています。',
    nl: 'AVerMedia noemt in de systeemeisen van de Live Gamer Portable 2 Plus alleen Intel-Macs (modellen uit 2013 en 2017) en vermeldt dat Macs met Apple silicon (M1) niet worden ondersteund.',
    pt: 'A AVerMedia lista apenas Macs Intel (modelos de 2013 e 2017) nos requisitos da Live Gamer Portable 2 Plus e informa que Macs com Apple silicon (M1) não são suportados.',
    tr: 'AVerMedia, Live Gamer Portable 2 Plus gereksinimlerinde yalnızca Intel Mac\'leri (2013 ve 2017 modelleri) sayıyor ve Apple silicon (M1) Mac\'lerin desteklenmediğini belirtiyor.',
  },
  source: GC513_SRC,
};

// ---------------------------------------------------------------- Run

export const run20261223a: Device[] = [
  { slug: 'canon-pixma-ip110', type: 'printers', brand: 'Canon', model: 'PIXMA iP110', kind: INKJET_PRINTER, reports: [ip110W11, ip110Mac] },
  { slug: 'canon-pixma-tr4570s', type: 'printers', brand: 'Canon', model: 'PIXMA TR4570S', kind: INKJET_AIO, reports: [tr4570sW11, canonMacAirPrint('PIXMA TR4570S')] },
  { slug: 'canon-pixma-tr4670s', type: 'printers', brand: 'Canon', model: 'PIXMA TR4670S', kind: INKJET_AIO, reports: [tr4670sW11, canonMacAirPrint('PIXMA TR4670S')] },
  { slug: 'canon-pixma-ts7770', type: 'printers', brand: 'Canon', model: 'PIXMA TS7770', kind: INKJET_AIO, reports: [ts7770W11, canonMacAirPrint('PIXMA TS7770')] },
  { slug: 'canon-maxify-gx7070', type: 'printers', brand: 'Canon', model: 'MAXIFY GX7070', kind: INKJET_AIO, reports: [gx7070W11, canonMacAirPrint('MAXIFY GX7070')] },
  { slug: 'canon-maxify-ib4170', type: 'printers', brand: 'Canon', model: 'MAXIFY iB4170', kind: INKJET_PRINTER, reports: [ib4170W11, ib4170Mac] },
  { slug: 'canon-pixma-pro-200', type: 'printers', brand: 'Canon', model: 'PIXMA PRO-200', kind: PHOTO_PRINTER, reports: [pro200W11, canonMacAirPrint('PIXMA PRO-200')] },
  { slug: 'zoom-u-24', type: 'audio', brand: 'Zoom', model: 'U-24', kind: AUDIO_KIND, reports: [zoomW11('U-24'), zoomMac('U-24', true)] },
  { slug: 'zoom-u-44', type: 'audio', brand: 'Zoom', model: 'U-44', kind: AUDIO_KIND, reports: [zoomW11('U-44'), zoomMac('U-44', true)] },
  { slug: 'zoom-ams-22', type: 'audio', brand: 'Zoom', model: 'AMS-22', kind: AUDIO_KIND, reports: [zoomW11('AMS-22'), zoomMac('AMS-22', false)] },
  { slug: 'zoom-ams-24', type: 'audio', brand: 'Zoom', model: 'AMS-24', kind: AUDIO_KIND, reports: [zoomW11('AMS-24'), zoomMac('AMS-24', false)] },
  { slug: 'universal-audio-volt-1', type: 'audio', brand: 'Universal Audio', model: 'Volt 1', kind: AUDIO_KIND, reports: [voltW11('Volt 1'), voltMac('Volt 1')] },
  { slug: 'universal-audio-volt-476', type: 'audio', brand: 'Universal Audio', model: 'Volt 476', kind: AUDIO_KIND, reports: [voltW11('Volt 476'), voltMac('Volt 476')] },
  { slug: 'avermedia-live-gamer-portable-2-plus', type: 'capture-cards', brand: 'AVerMedia', model: 'Live Gamer Portable 2 Plus (GC513)', kind: GAME_CAPTURE, reports: [gc513W11, gc513Mac] },
];

export const run20261223aExtra: Record<string, Report[]> = {
  'canon-canoscan-lide-300': [lide300Mac],
  'hp-laserjet-pro-mfp-m26nw': [m26Mac],
};
