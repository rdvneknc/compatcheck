// Run 2026-12-27b: BOSS GT-001 / GP-10 / MS-3 (BOSS Windows and macOS compatibility pages, updated
// 2026-10-30); Roland UA-1G and DUO-CAPTURE (UA-11) on Windows 11 (Roland Windows compatibility page, updated
// 2026-10-21); macOS for Logitech C525 / C170 / QuickCam Pro 9000 (Logitech UVC Mac page, "not officially
// supported" group); Brother HL-5250DN on Windows 11 (Microsoft Q&A); HP LaserJet M1536dnf MFP on Windows 11
// (HP Community); macOS for Canon imageCLASS MF3010 (Canon Community), PIXMA MX340 and MG7120 (Canon Australia
// driver lists).
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Report } from './devices';
import { AUDIO_KIND } from './devices-2026-12-13b';
import { LASER } from './devices-2026-12-15a';
import { USB_PEDAL } from './devices-2026-12-16b';
import { bossW11, bossTahoe } from './devices-2026-12-27a';

// ---------------------------------------------------------------- Roland, Windows 11 "No"

const ROLAND_WIN = { label: 'Roland: Compatibility with Windows', url: 'https://www.roland.com/us/support/support_news/25090811win1' };

function rolandW11Ended(model: string): Report {
  return {
    system: 'windows-11', status: 'broken',
    summary: {
      en: `Roland's Windows table marks the ${model} "No" for Windows 11 while Windows 10 still had a driver, so Roland offers no Windows 11 driver for this interface.`,
      de: `Rolands Windows-Tabelle markiert das ${model} für Windows 11 mit „No“, während es für Windows 10 noch einen Treiber gab; für Windows 11 bietet Roland also keinen Treiber an.`,
      fr: `Le tableau Windows de Roland indique « No » pour l'${model} sous Windows 11, alors que Windows 10 avait encore un pilote : Roland ne propose donc aucun pilote Windows 11 pour cette interface.`,
      es: `La tabla de Windows de Roland marca la ${model} con «No» para Windows 11, aunque Windows 10 aún tenía controlador, así que Roland no ofrece controlador de Windows 11 para esta interfaz.`,
      it: `La tabella Windows di Roland indica «No» per la ${model} su Windows 11, mentre Windows 10 aveva ancora un driver: Roland non offre quindi alcun driver per Windows 11.`,
      ja: `Roland の Windows 対応表では、${model} は Windows 10 にはドライバーがあったものの、Windows 11 は「No」です。この機種用の Windows 11 ドライバーは提供されていません。`,
      nl: `Rolands Windows-tabel geeft de ${model} voor Windows 11 een "No", terwijl er voor Windows 10 nog een driver was; voor Windows 11 biedt Roland dus geen driver.`,
      pt: `A tabela de Windows da Roland marca a ${model} com "No" para o Windows 11, embora o Windows 10 ainda tivesse driver, então a Roland não oferece driver de Windows 11 para esta interface.`,
      tr: `Roland'ın Windows tablosu ${model} için Windows 11'de "No" diyor; Windows 10 için hâlâ sürücü vardı, ama Windows 11 için Roland bu arayüze sürücü sunmuyor.`,
    },
    source: ROLAND_WIN,
    reported: '2026-10',
  };
}

// ---------------------------------------------------------------- Logitech, macOS "not officially supported"

function logiUvcMacUnofficial(model: string): Report {
  return {
    system: 'macos', status: 'partial',
    summary: {
      en: `Logitech lists the ${model} among UVC cameras that are not officially supported on Mac: it runs on macOS's built-in camera driver, but Logitech warns that some features or apps may not work.`,
      de: `Logitech führt die ${model} unter den UVC-Kameras, die am Mac nicht offiziell unterstützt werden: Sie läuft mit dem in macOS eingebauten Kameratreiber, laut Logitech funktionieren aber manche Funktionen oder Apps eventuell nicht.`,
      fr: `Logitech classe la ${model} parmi les caméras UVC non officiellement prises en charge sur Mac : elle fonctionne avec le pilote de caméra intégré à macOS, mais certaines fonctions ou applications peuvent ne pas marcher.`,
      es: `Logitech incluye la ${model} entre las cámaras UVC sin soporte oficial en Mac: funciona con el controlador de cámara integrado en macOS, pero Logitech advierte que algunas funciones o apps pueden no funcionar.`,
      it: `Logitech elenca la ${model} tra le fotocamere UVC non supportate ufficialmente su Mac: funziona con il driver integrato di macOS, ma Logitech avverte che alcune funzioni o app potrebbero non andare.`,
      ja: `Logitech は ${model} を「Mac では公式サポート外」の UVC カメラに分類しています。macOS 標準のカメラドライバーで動きますが、一部の機能やアプリが使えない場合があるとのことです。`,
      nl: `Logitech noemt de ${model} bij de UVC-camera's die op de Mac niet officieel worden ondersteund: hij werkt met de ingebouwde cameradriver van macOS, maar sommige functies of apps werken mogelijk niet.`,
      pt: `A Logitech lista a ${model} entre as câmeras UVC sem suporte oficial no Mac: ela funciona com o driver de câmera embutido no macOS, mas a Logitech avisa que alguns recursos ou apps podem não funcionar.`,
      tr: `Logitech, ${model} modelini Mac'te resmî olarak desteklenmeyen UVC kameralar arasında sayıyor: macOS'un yerleşik kamera sürücüsüyle çalışıyor, ancak Logitech bazı özelliklerin veya uygulamaların çalışmayabileceğini belirtiyor.`,
    },
    source: { label: 'Logitech: UVC webcam support for Mac', url: 'https://support.logi.com/hc/en-us/articles/360023207634' },
  };
}

// ---------------------------------------------------------------- Brother HL-5250DN, Windows 11 (Microsoft Q&A)

const hl5250dnW11: Report = {
  system: 'windows-11', status: 'workaround',
  summary: {
    en: 'Windows 11 found the HL-5250DN but said no driver was available; adding it manually with a generic PCL driver got it printing, as another owner confirmed in the thread.',
    de: 'Windows 11 erkannte den HL-5250DN, meldete aber, es sei kein Treiber verfügbar; manuell hinzugefügt mit einem generischen PCL-Treiber druckt er, wie ein weiterer Besitzer im Thread bestätigte.',
    fr: "Windows 11 détectait la HL-5250DN mais n'avait aucun pilote ; l'ajouter manuellement avec un pilote PCL générique l'a fait imprimer, comme l'a confirmé un autre propriétaire dans la discussion.",
    es: 'Windows 11 detectaba la HL-5250DN pero decía que no había controlador; añadirla manualmente con un controlador PCL genérico la hizo imprimir, según confirmó otro propietario en el hilo.',
    it: "Windows 11 rilevava la HL-5250DN ma diceva che non c'era alcun driver; aggiungerla manualmente con un driver PCL generico l'ha fatta stampare, come ha confermato un altro proprietario nella discussione.",
    ja: 'Windows 11 は HL-5250DN を認識するものの「ドライバーがない」と表示しました。汎用 PCL ドライバーで手動追加すると印刷できたと、スレッド内で別の所有者が確認しています。',
    nl: 'Windows 11 vond de HL-5250DN, maar meldde dat er geen driver was; handmatig toevoegen met een generieke PCL-driver liet hem printen, zoals een andere eigenaar in de draad bevestigde.',
    pt: 'O Windows 11 detectava a HL-5250DN, mas dizia não haver driver; adicioná-la manualmente com um driver PCL genérico a fez imprimir, como outro dono confirmou no tópico.',
    tr: "Windows 11 HL-5250DN'yi buldu ama sürücü olmadığını söyledi; yazıcıyı genel bir PCL sürücüsüyle elle eklemek yazdırmayı sağladı, bunu konudaki başka bir kullanıcı doğruladı.",
  },
  steps: {
    en: ['Open Settings › Bluetooth & devices › Printers & scanners and choose Add device.', 'Choose "Add manually" and set the printer up with manual settings.', 'When asked for a driver, pick Brother HL-5250DN if it is listed, otherwise a generic PCL driver, then print a test page.'],
    de: ['Einstellungen › Bluetooth & Geräte › Drucker & Scanner öffnen und „Gerät hinzufügen“ wählen.', '„Manuell hinzufügen“ wählen und den Drucker mit manuellen Einstellungen einrichten.', 'Bei der Treiberauswahl Brother HL-5250DN nehmen, falls vorhanden, sonst einen generischen PCL-Treiber; dann eine Testseite drucken.'],
    fr: ['Ouvrez Paramètres › Bluetooth et appareils › Imprimantes et scanners, puis Ajouter un appareil.', 'Choisissez « Ajouter manuellement » et configurez l\'imprimante avec des paramètres manuels.', 'Au choix du pilote, prenez Brother HL-5250DN s\'il figure dans la liste, sinon un pilote PCL générique, puis imprimez une page de test.'],
    es: ['Abre Configuración › Bluetooth y dispositivos › Impresoras y escáneres y elige Agregar dispositivo.', 'Elige «Agregar manualmente» y configura la impresora con ajustes manuales.', 'Al elegir controlador, usa Brother HL-5250DN si aparece; si no, un controlador PCL genérico, y luego imprime una página de prueba.'],
    it: ['Apri Impostazioni › Bluetooth e dispositivi › Stampanti e scanner e scegli Aggiungi dispositivo.', 'Scegli «Aggiungi manualmente» e configura la stampante con impostazioni manuali.', 'Quando chiede il driver, scegli Brother HL-5250DN se presente, altrimenti un driver PCL generico, poi stampa una pagina di prova.'],
    ja: ['「設定 › Bluetooth とデバイス › プリンターとスキャナー」を開き、「デバイスの追加」を選びます。', '「手動で追加」を選び、手動設定でプリンターを追加します。', 'ドライバーの選択で Brother HL-5250DN があればそれを、なければ汎用 PCL ドライバーを選び、テストページを印刷します。'],
    nl: ['Open Instellingen › Bluetooth en apparaten › Printers en scanners en kies Apparaat toevoegen.', 'Kies "Handmatig toevoegen" en stel de printer in met handmatige instellingen.', 'Kies bij de driver Brother HL-5250DN als die in de lijst staat, anders een generieke PCL-driver, en druk een testpagina af.'],
    pt: ['Abra Configurações › Bluetooth e dispositivos › Impressoras e scanners e escolha Adicionar dispositivo.', 'Escolha "Adicionar manualmente" e configure a impressora com configurações manuais.', 'Na escolha do driver, use Brother HL-5250DN se aparecer; senão, um driver PCL genérico, e imprima uma página de teste.'],
    tr: ['Ayarlar › Bluetooth ve cihazlar › Yazıcılar ve tarayıcılar bölümünü açıp Cihaz ekle\'yi seç.', '"El ile ekle"yi seçip yazıcıyı el ile ayarlarla kur.', 'Sürücü sorulduğunda listede varsa Brother HL-5250DN\'yi, yoksa genel bir PCL sürücüsünü seç ve bir test sayfası yazdır.'],
  },
  source: { label: 'Microsoft Q&A', url: 'https://learn.microsoft.com/en-us/answers/a/12417587' },
  reported: '2026-03',
};

// ---------------------------------------------------------------- HP LaserJet M1536dnf MFP, Windows 11 (HP Community)

const m1536W11: Report = {
  system: 'windows-11', status: 'partial',
  summary: {
    en: "With HP's full driver package the M1536dnf prints on Windows 11, but no HP scan program comes with it and HP Smart does not see it over USB, so scanning goes through Windows' own Scan app, which flips every other page of duplex scans.",
    de: 'Mit HPs vollständigem Treiberpaket druckt der M1536dnf unter Windows 11, aber es wird kein HP-Scanprogramm mitinstalliert und HP Smart erkennt ihn per USB nicht; gescannt wird mit der Windows-eigenen Scan-App, die bei Duplex-Scans jede zweite Seite auf den Kopf stellt.',
    fr: "Avec le pack de pilotes complet de HP, la M1536dnf imprime sous Windows 11, mais aucun logiciel de numérisation HP n'est fourni et HP Smart ne la voit pas en USB ; on numérise donc avec l'application Scan de Windows, qui retourne une page sur deux en recto verso.",
    es: 'Con el paquete completo de controladores de HP, la M1536dnf imprime en Windows 11, pero no trae programa de escaneo de HP y HP Smart no la detecta por USB, así que se escanea con la app Escáner de Windows, que pone al revés una de cada dos páginas en dúplex.',
    it: "Con il pacchetto driver completo di HP la M1536dnf stampa su Windows 11, ma non include alcun programma di scansione HP e HP Smart non la vede via USB: si scansiona con l'app Scanner di Windows, che capovolge una pagina su due nelle scansioni fronte/retro.",
    ja: 'HP のフル機能ドライバーで M1536dnf は Windows 11 で印刷できますが、HP のスキャンソフトは入らず、HP Smart も USB 接続では認識しません。スキャンは Windows 標準の「スキャナー」アプリで行いますが、両面スキャンでは 1 ページおきに上下が逆になります。',
    nl: 'Met HP\'s volledige driverpakket print de M1536dnf op Windows 11, maar er komt geen HP-scanprogramma mee en HP Smart ziet hem niet via USB; scannen gaat met de Scan-app van Windows, die bij dubbelzijdig scannen om de pagina ondersteboven zet.',
    pt: 'Com o pacote completo de drivers da HP, a M1536dnf imprime no Windows 11, mas não vem programa de digitalização da HP e o HP Smart não a detecta por USB, então a digitalização é feita no app Scanner do Windows, que inverte uma página sim, outra não, no modo frente e verso.',
    tr: "HP'nin tam sürücü paketiyle M1536dnf Windows 11'de yazdırıyor, ancak HP tarama programı gelmiyor ve HP Smart yazıcıyı USB üzerinden görmüyor; tarama Windows'un kendi Tarayıcı uygulamasıyla yapılıyor, bu da çift taraflı taramada her iki sayfadan birini ters çeviriyor.",
  },
  steps: {
    en: ["Install the full driver package for the LaserJet M1536dnf MFP from HP's support site.", 'Scan with Windows Fax and Scan or the Windows Scan app from the Microsoft Store.'],
    de: ['Das vollständige Treiberpaket für den LaserJet M1536dnf MFP von HPs Support-Seite installieren.', 'Mit „Windows-Fax und -Scan“ oder der App „Windows Scan“ aus dem Microsoft Store scannen.'],
    fr: ["Installez le pack de pilotes complet de la LaserJet M1536dnf MFP depuis le site d'assistance HP.", "Numérisez avec Télécopie et numérisation Windows ou l'application Windows Scan du Microsoft Store."],
    es: ['Instala el paquete completo de controladores de la LaserJet M1536dnf MFP desde la web de soporte de HP.', 'Escanea con Fax y Escáner de Windows o con la app Windows Scan de Microsoft Store.'],
    it: ['Installa il pacchetto driver completo della LaserJet M1536dnf MFP dal sito di supporto HP.', "Scansiona con Fax e scanner di Windows o con l'app Windows Scan del Microsoft Store."],
    ja: ['HP のサポートサイトから LaserJet M1536dnf MFP 用のフル機能ドライバーをインストールします。', '「Windows FAX とスキャン」か、Microsoft Store の「Windows スキャン」アプリでスキャンします。'],
    nl: ['Installeer het volledige driverpakket voor de LaserJet M1536dnf MFP van HP\'s supportsite.', 'Scan met Windows Faxen en scannen of de app Windows Scan uit de Microsoft Store.'],
    pt: ['Instale o pacote completo de drivers da LaserJet M1536dnf MFP pelo site de suporte da HP.', 'Digitalize com o Fax e Scanner do Windows ou com o app Windows Scan da Microsoft Store.'],
    tr: ["HP destek sitesinden LaserJet M1536dnf MFP için tam sürücü paketini kur.", "Windows Faks ve Tarama ya da Microsoft Store'daki Windows Tarayıcı uygulamasıyla tara."],
  },
  source: { label: 'HP Support Community', url: 'https://h30434.www3.hp.com/t5/Scanning-Faxing-Copying/No-hp-scanning-software-with-Win11-and-HP-LJ-MFP1536/td-p/9360280' },
  reported: '2025-04',
};

// ---------------------------------------------------------------- Canon imageCLASS MF3010, macOS (Canon Community)

const mf3010Mac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'On macOS Sonoma 14.0 the MF3010 could still scan but print jobs never came out; an owner reported that printing worked again after installing Apple\'s macOS 14.1 update.',
    de: 'Unter macOS Sonoma 14.0 konnte der MF3010 noch scannen, Druckaufträge kamen aber nie heraus; laut einem Besitzer druckte er nach Apples Update auf macOS 14.1 wieder.',
    fr: "Sous macOS Sonoma 14.0, la MF3010 numérisait encore mais les impressions ne sortaient jamais ; un propriétaire indique que l'impression fonctionnait de nouveau après la mise à jour macOS 14.1 d'Apple.",
    es: 'En macOS Sonoma 14.0 la MF3010 aún escaneaba, pero los trabajos de impresión nunca salían; un propietario indicó que volvió a imprimir tras instalar la actualización macOS 14.1 de Apple.',
    it: "Su macOS Sonoma 14.0 la MF3010 scansionava ancora ma le stampe non uscivano mai; un proprietario ha riferito che la stampa è tornata a funzionare dopo l'aggiornamento di Apple a macOS 14.1.",
    ja: 'macOS Sonoma 14.0 では MF3010 のスキャンはできても印刷ジョブが出てきませんでしたが、Apple の macOS 14.1 アップデート後に印刷が復活したと所有者が報告しています。',
    nl: 'Op macOS Sonoma 14.0 kon de MF3010 nog scannen, maar printopdrachten kwamen er nooit uit; een eigenaar meldde dat printen weer werkte na Apples update naar macOS 14.1.',
    pt: 'No macOS Sonoma 14.0 a MF3010 ainda digitalizava, mas as impressões nunca saíam; um dono relatou que a impressão voltou a funcionar após instalar a atualização macOS 14.1 da Apple.',
    tr: "macOS Sonoma 14.0'da MF3010 tarama yapabiliyor ama yazdırma işleri hiç çıkmıyordu; bir kullanıcı Apple'ın macOS 14.1 güncellemesinden sonra yazdırmanın yeniden çalıştığını bildirdi.",
  },
  source: { label: 'Canon Community', url: 'https://community.usa.canon.com/t5/Printer-Software-Networking/Cannot-Print-on-imageCLASS-MF3010-due-to-OS-Sonoma-update/m-p/438222' },
  reported: '2023-10',
};

// ---------------------------------------------------------------- Canon PIXMA MX340 / MG7120, macOS (Canon Australia driver lists)

export function canonAuMacEnded(model: string, series: string, newest: string, url: string, page = model): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `Canon's driver list for the ${series} ends at ${newest}: there is no Canon printer or scanner driver for the ${model} on macOS 11 or later, only some utility apps.`,
      de: `Canons Treiberliste für die ${series} endet bei ${newest}: Für den ${model} gibt es ab macOS 11 keinen Canon-Drucker- oder Scannertreiber mehr, nur einige Hilfsprogramme.`,
      fr: `La liste de pilotes Canon pour la ${series} s'arrête à ${newest} : il n'existe aucun pilote d'impression ou de numérisation Canon pour la ${model} sous macOS 11 ou ultérieur, seulement quelques utilitaires.`,
      es: `La lista de controladores de Canon para la ${series} termina en ${newest}: no hay controlador de impresora ni de escáner de Canon para la ${model} en macOS 11 o posterior, solo algunas utilidades.`,
      it: `L'elenco driver di Canon per la ${series} si ferma a ${newest}: non esiste alcun driver Canon di stampa o scansione per la ${model} su macOS 11 o successivi, solo alcune utility.`,
      ja: `キヤノンの ${series} 用ドライバー一覧は ${newest} までで、macOS 11 以降向けの ${model} 用プリンタードライバー・スキャナードライバーはありません（一部のユーティリティのみ）。`,
      nl: `Canons driverlijst voor de ${series} stopt bij ${newest}: voor de ${model} is er geen Canon-printer- of scannerdriver voor macOS 11 of nieuwer, alleen enkele hulpprogramma's.`,
      pt: `A lista de drivers da Canon para a ${series} termina no ${newest}: não há driver de impressora nem de scanner da Canon para a ${model} no macOS 11 ou posterior, só alguns utilitários.`,
      tr: `Canon'un ${series} sürücü listesi ${newest} sürümünde bitiyor: ${model} için macOS 11 ve sonrasında Canon yazıcı veya tarayıcı sürücüsü yok, yalnızca bazı yardımcı uygulamalar var.`,
    },
    source: { label: `Canon Australia: ${page} drivers`, url },
  };
}

// ---------------------------------------------------------------- Run

export const run20261227b: Device[] = [
  { slug: 'boss-gt-001', type: 'audio', brand: 'BOSS', model: 'GT-001', kind: USB_PEDAL, reports: [bossW11('GT-001'), bossTahoe('GT-001')] },
  { slug: 'boss-gp-10', type: 'audio', brand: 'BOSS', model: 'GP-10', kind: USB_PEDAL, reports: [bossW11('GP-10'), bossTahoe('GP-10')] },
  { slug: 'boss-ms-3', type: 'audio', brand: 'BOSS', model: 'MS-3', kind: USB_PEDAL, reports: [bossW11('MS-3'), bossTahoe('MS-3')] },
  { slug: 'roland-ua-1g', type: 'audio', brand: 'Roland', model: 'UA-1G', kind: AUDIO_KIND, reports: [rolandW11Ended('UA-1G')] },
  { slug: 'roland-duo-capture', type: 'audio', brand: 'Roland', model: 'DUO-CAPTURE (UA-11)', kind: AUDIO_KIND, reports: [rolandW11Ended('DUO-CAPTURE (UA-11)')] },
  { slug: 'brother-hl-5250dn', type: 'printers', brand: 'Brother', model: 'HL-5250DN', kind: LASER, reports: [hl5250dnW11] },
];

export const run20261227bExtra: Record<string, Report[]> = {
  'logitech-c525': [logiUvcMacUnofficial('HD Webcam C525')],
  'logitech-c170': [logiUvcMacUnofficial('Webcam C170')],
  'logitech-quickcam-pro-9000': [logiUvcMacUnofficial('QuickCam Pro 9000')],
  'hp-laserjet-m1536dnf-mfp': [m1536W11],
  'canon-imageclass-mf3010': [mf3010Mac],
  'canon-pixma-mx340': [canonAuMacEnded('PIXMA MX340', 'MX340 series', 'OS X 10.11', 'https://www.canon.com.au/printers/pixma-mx340/support')],
  'canon-pixma-mg7120': [canonAuMacEnded('PIXMA MG7120', 'MG7100 series', 'macOS 10.15', 'https://www.canon.com.au/printers/pixma-mg7160', 'PIXMA MG7160 (MG7100 series)')],
};
