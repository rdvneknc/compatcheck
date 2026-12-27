// Run 2026-12-13a: Epson WorkForce / Expression / Perfection models from Epson's official Windows 11 list,
// Focusrite Scarlett 3rd Gen and Saffire Pro 40, Native Instruments Komplete Audio interfaces.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const INKJET_AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
const FLATBED: Localized<string> = { en: 'Flatbed scanner', de: 'Flachbettscanner', fr: 'Scanner à plat', es: 'Escáner plano', it: 'Scanner piano', ja: 'フラットベッドスキャナー', nl: 'Flatbedscanner', pt: 'Scanner de mesa', tr: 'Düz yataklı tarayıcı' };
const AUDIO_KIND: Localized<string> = { en: 'USB audio interface', de: 'USB-Audiointerface', fr: 'Interface audio USB', es: 'Interfaz de audio USB', it: 'Interfaccia audio USB', ja: 'USB オーディオインターフェース', nl: 'USB-audio-interface', pt: 'Interface de áudio USB', tr: 'USB ses kartı' };
export const FIREWIRE_AUDIO: Localized<string> = { en: 'FireWire audio interface', de: 'FireWire-Audiointerface', fr: 'Interface audio FireWire', es: 'Interfaz de audio FireWire', it: 'Interfaccia audio FireWire', ja: 'FireWire オーディオインターフェース', nl: 'FireWire-audio-interface', pt: 'Interface de áudio FireWire', tr: 'FireWire ses kartı' };

// ---------------------------------------------------------------- Epson (official Windows 11 list)

const EPSON_W11_SRC = { label: 'Epson (official Windows 11 support list)', url: 'https://download.epson.com.sg/generic_brochures/Windows_11.pdf' };

export function epsonPrinterW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Epson's Windows 11 support list marks the ${model} with "Yes", so the current driver from the ${model} page on Epson's support site installs and works normally.`,
      de: `Epsons Windows-11-Supportliste führt den ${model} mit „Ja“; der aktuelle Treiber von der ${model}-Seite auf Epsons Support-Website lässt sich normal installieren und nutzen.`,
      fr: `La liste de prise en charge Windows 11 d'Epson indique « Oui » pour la ${model} : le pilote actuel de la page ${model} du site d'assistance Epson s'installe et fonctionne normalement.`,
      es: `La lista de compatibilidad con Windows 11 de Epson marca la ${model} con «Sí», así que el controlador actual de la página de la ${model} en el sitio de soporte de Epson se instala y funciona con normalidad.`,
      it: `L'elenco di supporto Windows 11 di Epson indica «Sì» per la ${model}: il driver attuale della pagina ${model} sul sito di supporto Epson si installa e funziona normalmente.`,
      ja: `Epson の Windows 11 対応リストでは ${model} が「対応」となっており、Epson サポートサイトの ${model} のページにある最新ドライバーで通常どおり使えます。`,
      nl: `Epsons Windows 11-ondersteuningslijst geeft de ${model} een „Ja”; de actuele driver van de ${model}-pagina op Epsons supportsite installeert en werkt gewoon.`,
      pt: `A lista de suporte ao Windows 11 da Epson marca a ${model} com "Sim", então o driver atual da página da ${model} no site de suporte da Epson instala e funciona normalmente.`,
      tr: `Epson'un Windows 11 destek listesi ${model} için "Evet" diyor; Epson destek sitesindeki ${model} sayfasından alınan güncel sürücü normal şekilde kurulup çalışıyor.`,
    },
    source: EPSON_W11_SRC,
  };
}

export function epsonScannerW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `The ${model} is listed as supported on Windows 11 in Epson's official list, so Epson Scan from the ${model} page on Epson's support site is the driver to install.`,
      de: `Der ${model} ist in Epsons offizieller Liste als unter Windows 11 unterstützt aufgeführt; zu installieren ist Epson Scan von der ${model}-Seite auf Epsons Support-Website.`,
      fr: `Le ${model} figure comme pris en charge sous Windows 11 dans la liste officielle d'Epson : installez Epson Scan depuis la page ${model} du site d'assistance Epson.`,
      es: `El ${model} aparece como compatible con Windows 11 en la lista oficial de Epson, así que el controlador a instalar es Epson Scan de la página del ${model} en el sitio de soporte de Epson.`,
      it: `Lo ${model} è indicato come supportato su Windows 11 nell'elenco ufficiale di Epson: il driver da installare è Epson Scan dalla pagina ${model} sul sito di supporto Epson.`,
      ja: `${model} は Epson の公式リストで Windows 11 対応とされているため、Epson サポートサイトの ${model} のページから Epson Scan をインストールすれば使えます。`,
      nl: `De ${model} staat in Epsons officiële lijst als ondersteund op Windows 11; installeer Epson Scan via de ${model}-pagina op Epsons supportsite.`,
      pt: `O ${model} aparece como compatível com o Windows 11 na lista oficial da Epson, então o driver a instalar é o Epson Scan da página do ${model} no site de suporte da Epson.`,
      tr: `${model}, Epson'un resmi listesinde Windows 11'de destekleniyor olarak yer alıyor; kurman gereken sürücü Epson destek sitesindeki ${model} sayfasındaki Epson Scan.`,
    },
    source: EPSON_W11_SRC,
  };
}

function epsonPrinter(slug: string, model: string): Device {
  return { slug, type: 'printers', brand: 'Epson', model, kind: INKJET_AIO, reports: [epsonPrinterW11(model)] };
}

// ---------------------------------------------------------------- Focusrite

const FOCUSRITE_W11 = { label: 'Focusrite: Windows 11 compatibility with Focusrite products', url: 'https://support.focusrite.com/hc/ja-jp/articles/4403683106066-Focusrite%E3%81%AEWindows-11%E3%81%A8%E3%81%AE%E8%A3%BD%E5%93%81%E4%BA%92%E6%8F%9B%E6%80%A7' };
const FOCUSRITE_MAC = { label: 'Focusrite: macOS compatibility', url: 'https://support.focusrite.com/hc/en-gb/articles/12033372452754' };

function scarlett3W11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Focusrite confirms the ${model} as compatible with Windows 11 (version 24H2 on Intel/AMD); install the current Focusrite driver for it from Focusrite's downloads page.`,
      de: `Focusrite bestätigt das ${model} als kompatibel mit Windows 11 (Version 24H2 auf Intel/AMD); installiere dafür den aktuellen Focusrite-Treiber von Focusrites Download-Seite.`,
      fr: `Focusrite confirme que la ${model} est compatible avec Windows 11 (version 24H2 sur Intel/AMD) ; installez le pilote Focusrite actuel depuis la page de téléchargements de Focusrite.`,
      es: `Focusrite confirma que la ${model} es compatible con Windows 11 (versión 24H2 en Intel/AMD); instala el controlador actual de Focusrite desde su página de descargas.`,
      it: `Focusrite conferma che la ${model} è compatibile con Windows 11 (versione 24H2 su Intel/AMD); installa il driver Focusrite attuale dalla pagina download di Focusrite.`,
      ja: `Focusrite は ${model} を Windows 11（Intel/AMD のバージョン 24H2）対応と明記しています。Focusrite のダウンロードページから最新のドライバーをインストールしてください。`,
      nl: `Focusrite bevestigt dat de ${model} compatibel is met Windows 11 (versie 24H2 op Intel/AMD); installeer de actuele Focusrite-driver via de downloadpagina van Focusrite.`,
      pt: `A Focusrite confirma a ${model} como compatível com o Windows 11 (versão 24H2 em Intel/AMD); instale o driver atual da Focusrite pela página de downloads da Focusrite.`,
      tr: `Focusrite, ${model} modelinin Windows 11 (Intel/AMD'de 24H2 sürümü) ile uyumlu olduğunu belirtiyor; güncel Focusrite sürücüsünü Focusrite'ın indirme sayfasından kur.`,
    },
    source: FOCUSRITE_W11,
  };
}

export function scarlett3Mac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Focusrite's macOS compatibility page lists the ${model} as compatible with macOS 26 Tahoe and 15 Sequoia on both Intel and Apple silicon Macs.`,
      de: `Focusrites macOS-Kompatibilitätsseite führt das ${model} als kompatibel mit macOS 26 Tahoe und 15 Sequoia, sowohl auf Intel- als auch auf Apple-Silicon-Macs.`,
      fr: `La page de compatibilité macOS de Focusrite indique la ${model} comme compatible avec macOS 26 Tahoe et 15 Sequoia, sur Mac Intel comme sur Apple silicon.`,
      es: `La página de compatibilidad con macOS de Focusrite indica la ${model} como compatible con macOS 26 Tahoe y 15 Sequoia, tanto en Mac con Intel como con Apple silicon.`,
      it: `La pagina di compatibilità macOS di Focusrite indica la ${model} come compatibile con macOS 26 Tahoe e 15 Sequoia, sia su Mac Intel sia su Apple silicon.`,
      ja: `Focusrite の macOS 対応ページでは、${model} は Intel Mac・Apple シリコン Mac のどちらでも macOS 26 Tahoe と 15 Sequoia に対応とされています。`,
      nl: `Focusrites macOS-compatibiliteitspagina noemt de ${model} compatibel met macOS 26 Tahoe en 15 Sequoia, op zowel Intel- als Apple silicon-Macs.`,
      pt: `A página de compatibilidade com macOS da Focusrite indica a ${model} como compatível com o macOS 26 Tahoe e 15 Sequoia, em Macs Intel e Apple silicon.`,
      tr: `Focusrite'ın macOS uyumluluk sayfası ${model} modelini hem Intel hem Apple silicon Mac'lerde macOS 26 Tahoe ve 15 Sequoia ile uyumlu gösteriyor.`,
    },
    source: FOCUSRITE_MAC,
    reported: '2026-11',
  };
}

const saffirePro40W11: Report = {
  system: 'windows-11', status: 'broken',
  summary: {
    en: 'Focusrite lists its Saffire FireWire interfaces, including the Saffire Pro 40, as not supported on Windows 11 because development support has ended, and points owners to Windows 10 instead.',
    de: 'Focusrite führt seine Saffire-FireWire-Interfaces, darunter das Saffire Pro 40, als nicht unterstützt unter Windows 11, da die Entwicklung eingestellt wurde, und verweist Besitzer stattdessen auf Windows 10.',
    fr: "Focusrite indique que ses interfaces Saffire FireWire, dont la Saffire Pro 40, ne sont pas prises en charge sous Windows 11 car leur développement est terminé, et renvoie les utilisateurs vers Windows 10.",
    es: 'Focusrite indica que sus interfaces Saffire FireWire, incluida la Saffire Pro 40, no son compatibles con Windows 11 porque terminó su soporte de desarrollo, y remite a los usuarios a Windows 10.',
    it: 'Focusrite indica che le sue interfacce Saffire FireWire, tra cui la Saffire Pro 40, non sono supportate su Windows 11 perché lo sviluppo è terminato, e rimanda gli utenti a Windows 10.',
    ja: 'Focusrite は Saffire Pro 40 を含む Saffire FireWire シリーズを、開発サポート終了のため Windows 11 非対応としており、Windows 10 での使用を案内しています。',
    nl: 'Focusrite noemt zijn Saffire FireWire-interfaces, waaronder de Saffire Pro 40, niet ondersteund op Windows 11 omdat de ontwikkeling is gestopt, en verwijst gebruikers naar Windows 10.',
    pt: 'A Focusrite indica que as suas interfaces Saffire FireWire, incluindo a Saffire Pro 40, não são suportadas no Windows 11 porque o suporte de desenvolvimento terminou, e remete os usuários ao Windows 10.',
    tr: "Focusrite, Saffire Pro 40 dahil Saffire FireWire ses kartlarını geliştirme desteği sona erdiği için Windows 11'de desteklenmiyor olarak gösteriyor ve kullanıcıları Windows 10'a yönlendiriyor.",
  },
  source: FOCUSRITE_W11,
};

const saffirePro40Mac: Report = {
  system: 'macos', status: 'broken',
  summary: {
    en: 'Focusrite marks the Saffire FireWire range as not compatible with macOS 26 Tahoe or with any Apple silicon Mac, and says it has seen these units go unrecognised on Intel Macs since macOS 14 Sonoma.',
    de: 'Focusrite stuft die Saffire-FireWire-Reihe als nicht kompatibel mit macOS 26 Tahoe und mit Apple-Silicon-Macs ein und berichtet, dass die Geräte auf Intel-Macs seit macOS 14 Sonoma teils nicht mehr erkannt werden.',
    fr: "Focusrite classe la gamme Saffire FireWire comme incompatible avec macOS 26 Tahoe et avec tous les Mac Apple silicon, et signale que ces interfaces ne sont parfois plus reconnues sur Mac Intel depuis macOS 14 Sonoma.",
    es: 'Focusrite marca la gama Saffire FireWire como no compatible con macOS 26 Tahoe ni con ningún Mac con Apple silicon, y dice haber visto que estas unidades dejan de reconocerse en Mac con Intel desde macOS 14 Sonoma.',
    it: 'Focusrite indica la gamma Saffire FireWire come non compatibile con macOS 26 Tahoe né con i Mac Apple silicon, e segnala che sui Mac Intel queste unità a volte non vengono più riconosciute da macOS 14 Sonoma.',
    ja: 'Focusrite は Saffire FireWire シリーズを macOS 26 Tahoe およびすべての Apple シリコン Mac で非対応としており、Intel Mac でも macOS 14 Sonoma 以降は認識されない例を確認しているとしています。',
    nl: 'Focusrite noemt de Saffire FireWire-reeks niet compatibel met macOS 26 Tahoe en met Apple silicon-Macs, en meldt dat deze apparaten op Intel-Macs sinds macOS 14 Sonoma soms niet meer worden herkend.',
    pt: 'A Focusrite marca a linha Saffire FireWire como incompatível com o macOS 26 Tahoe e com qualquer Mac Apple silicon, e diz ter visto essas unidades deixarem de ser reconhecidas em Macs Intel desde o macOS 14 Sonoma.',
    tr: "Focusrite, Saffire FireWire serisini macOS 26 Tahoe ve tüm Apple silicon Mac'lerle uyumsuz olarak gösteriyor; Intel Mac'lerde de macOS 14 Sonoma'dan beri bu cihazların tanınmadığı durumlar gördüğünü belirtiyor.",
  },
  source: FOCUSRITE_MAC,
  reported: '2026-11',
};

// ---------------------------------------------------------------- Native Instruments

const NI_W11 = { label: 'Native Instruments: Windows 11 compatibility', url: 'https://support.native-instruments.com/support/solutions/articles/69000879304-native-access-windows-11-compatibility-news' };
const NI_MAC = { label: 'Native Instruments: compatibility of NI products on macOS', url: 'https://support.native-instruments.com/support/solutions/articles/69000879296-compatibility-of-native-instruments-products-on-macos' };

function niW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Native Instruments includes the ${model} in its list of hardware supported on Windows 11; install the current driver for it through Native Access or NI's website.`,
      de: `Native Instruments führt das ${model} in der Liste der unter Windows 11 unterstützten Hardware; installiere den aktuellen Treiber über Native Access oder die NI-Website.`,
      fr: `Native Instruments inclut la ${model} dans sa liste de matériel pris en charge sous Windows 11 ; installez le pilote actuel via Native Access ou le site de NI.`,
      es: `Native Instruments incluye la ${model} en su lista de hardware compatible con Windows 11; instala el controlador actual mediante Native Access o la web de NI.`,
      it: `Native Instruments include la ${model} nell'elenco dell'hardware supportato su Windows 11; installa il driver attuale tramite Native Access o il sito di NI.`,
      ja: `Native Instruments は ${model} を Windows 11 対応ハードウェアの一覧に含めています。Native Access または NI のサイトから最新ドライバーをインストールしてください。`,
      nl: `Native Instruments zet de ${model} in de lijst met hardware die op Windows 11 wordt ondersteund; installeer de actuele driver via Native Access of de NI-website.`,
      pt: `A Native Instruments inclui a ${model} na sua lista de hardware suportado no Windows 11; instale o driver atual pelo Native Access ou pelo site da NI.`,
      tr: `Native Instruments, ${model} modelini Windows 11'de desteklenen donanımlar listesine alıyor; güncel sürücüyü Native Access ya da NI'nin sitesi üzerinden kur.`,
    },
    source: NI_W11,
  };
}

function niMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Native Instruments lists the ${model} as compatible with macOS 26 Tahoe and as running natively on Apple silicon Macs.`,
      de: `Native Instruments führt das ${model} als kompatibel mit macOS 26 Tahoe und als nativ lauffähig auf Apple-Silicon-Macs.`,
      fr: `Native Instruments indique la ${model} comme compatible avec macOS 26 Tahoe et fonctionnant nativement sur les Mac Apple silicon.`,
      es: `Native Instruments indica la ${model} como compatible con macOS 26 Tahoe y con funcionamiento nativo en Mac con Apple silicon.`,
      it: `Native Instruments indica la ${model} come compatibile con macOS 26 Tahoe e in esecuzione nativa sui Mac Apple silicon.`,
      ja: `Native Instruments は ${model} を macOS 26 Tahoe 対応、Apple シリコン Mac でネイティブ動作としています。`,
      nl: `Native Instruments noemt de ${model} compatibel met macOS 26 Tahoe en native werkend op Apple silicon-Macs.`,
      pt: `A Native Instruments indica a ${model} como compatível com o macOS 26 Tahoe e com execução nativa em Macs Apple silicon.`,
      tr: `Native Instruments, ${model} modelini macOS 26 Tahoe ile uyumlu ve Apple silicon Mac'lerde yerel (native) çalışıyor olarak gösteriyor.`,
    },
    source: NI_MAC,
  };
}

export const run20261213a: Device[] = [
  epsonPrinter('epson-workforce-wf-2630', 'WorkForce WF-2630'),
  epsonPrinter('epson-workforce-wf-2650', 'WorkForce WF-2650'),
  epsonPrinter('epson-workforce-wf-3620', 'WorkForce WF-3620'),
  epsonPrinter('epson-workforce-wf-7610', 'WorkForce WF-7610'),
  epsonPrinter('epson-expression-home-xp-400', 'Expression Home XP-400'),
  { slug: 'epson-perfection-v39', type: 'scanners', brand: 'Epson', model: 'Perfection V39', kind: FLATBED, reports: [epsonScannerW11('Perfection V39')] },
  { slug: 'epson-perfection-v33', type: 'scanners', brand: 'Epson', model: 'Perfection V33', kind: FLATBED, reports: [epsonScannerW11('Perfection V33')] },
  { slug: 'focusrite-scarlett-2i2-3rd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett 2i2 (3rd Gen)', kind: AUDIO_KIND, reports: [scarlett3W11('Scarlett 2i2 (3rd Gen)'), scarlett3Mac('Scarlett 2i2 (3rd Gen)')] },
  { slug: 'focusrite-scarlett-solo-3rd-gen', type: 'audio', brand: 'Focusrite', model: 'Scarlett Solo (3rd Gen)', kind: AUDIO_KIND, reports: [scarlett3W11('Scarlett Solo (3rd Gen)'), scarlett3Mac('Scarlett Solo (3rd Gen)')] },
  { slug: 'focusrite-saffire-pro-40', type: 'audio', brand: 'Focusrite', model: 'Saffire Pro 40', kind: FIREWIRE_AUDIO, reports: [saffirePro40W11, saffirePro40Mac] },
  { slug: 'native-instruments-komplete-audio-6-mk2', type: 'audio', brand: 'Native Instruments', model: 'Komplete Audio 6 MK2', kind: AUDIO_KIND, reports: [niW11('Komplete Audio 6 MK2'), niMac('Komplete Audio 6 MK2')] },
  { slug: 'native-instruments-komplete-audio-2', type: 'audio', brand: 'Native Instruments', model: 'Komplete Audio 2', kind: AUDIO_KIND, reports: [niW11('Komplete Audio 2'), niMac('Komplete Audio 2')] },
];

export const run20261213aExtra: Record<string, Report[]> = {};
