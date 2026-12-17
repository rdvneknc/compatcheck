// Run 2026-12-13b: popular Epson L-series ink-tank printers (Epson's official Windows 11 list),
// Canon PIXMA E/G-series on macOS (Canon Asia's macOS compatibility list),
// Elgato Facecam and Cam Link 4K, M-Audio AIR 192|4 / M-Track 2x2 / M-Track Solo.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const INKJET_AIO: Localized<string> = { en: 'All-in-one', de: 'Multifunktionsgerät', fr: 'Multifonction', es: 'Multifunción', it: 'Multifunzione', ja: '複合機', nl: 'All-in-one', pt: 'Multifuncional', tr: 'Çok fonksiyonlu' };
export const AUDIO_KIND: Localized<string> = { en: 'USB audio interface', de: 'USB-Audiointerface', fr: 'Interface audio USB', es: 'Interfaz de audio USB', it: 'Interfaccia audio USB', ja: 'USB オーディオインターフェース', nl: 'USB-audio-interface', pt: 'Interface de áudio USB', tr: 'USB ses kartı' };
export const WEBCAM_KIND: Localized<string> = { en: 'USB webcam', de: 'USB-Webcam', fr: 'Webcam USB', es: 'Webcam USB', it: 'Webcam USB', ja: 'USB ウェブカメラ', nl: 'USB-webcam', pt: 'Webcam USB', tr: 'USB web kamerası' };
const CAPTURE_KIND: Localized<string> = { en: 'HDMI-to-USB capture device', de: 'HDMI-zu-USB-Capture-Gerät', fr: "Boîtier d'acquisition HDMI vers USB", es: 'Capturadora HDMI a USB', it: 'Dispositivo di acquisizione HDMI-USB', ja: 'HDMI-USB キャプチャーデバイス', nl: 'HDMI-naar-USB-capture-apparaat', pt: 'Dispositivo de captura HDMI para USB', tr: 'HDMI-USB yakalama cihazı' };

// ---------------------------------------------------------------- Epson (official Windows 11 list)

const EPSON_W11_SRC = { label: 'Epson (official Windows 11 support list)', url: 'https://download.epson.com.sg/generic_brochures/Windows_11.pdf' };

function epsonInkTankW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `The ${model} appears in the ink-tank section of Epson's Windows 11 support list, so the printer driver from the ${model} page on Epson's support site is the one to install.`,
      de: `Der ${model} steht im Tintentank-Abschnitt von Epsons Windows-11-Supportliste; zu installieren ist der Druckertreiber von der ${model}-Seite auf Epsons Support-Website.`,
      fr: `L'${model} figure dans la section réservoirs d'encre de la liste de prise en charge Windows 11 d'Epson : installez le pilote d'imprimante de la page ${model} du site d'assistance Epson.`,
      es: `La ${model} aparece en la sección de tanque de tinta de la lista de compatibilidad con Windows 11 de Epson, así que hay que instalar el controlador de impresora de la página de la ${model} en el sitio de soporte de Epson.`,
      it: `La ${model} compare nella sezione serbatoi d'inchiostro dell'elenco di supporto Windows 11 di Epson: il driver da installare è quello della pagina ${model} sul sito di supporto Epson.`,
      ja: `${model} は Epson の Windows 11 対応リストのエコタンク（インクタンク）欄に掲載されています。Epson サポートサイトの ${model} のページにあるプリンタードライバーをインストールしてください。`,
      nl: `De ${model} staat in het inkttank-gedeelte van Epsons Windows 11-ondersteuningslijst; installeer de printerdriver van de ${model}-pagina op Epsons supportsite.`,
      pt: `A ${model} aparece na seção de tanque de tinta da lista de suporte ao Windows 11 da Epson, então o driver a instalar é o da página da ${model} no site de suporte da Epson.`,
      tr: `${model}, Epson'un Windows 11 destek listesinin mürekkep tanklı yazıcılar bölümünde yer alıyor; kurman gereken sürücü Epson destek sitesindeki ${model} sayfasındaki yazıcı sürücüsü.`,
    },
    source: EPSON_W11_SRC,
  };
}

export function epsonInkTank(slug: string, model: string): Device {
  return { slug, type: 'printers', brand: 'Epson', model, kind: INKJET_AIO, reports: [epsonInkTankW11(model)] };
}

// ---------------------------------------------------------------- Canon (Canon Asia macOS list)

const CANON_MAC_SRC = { label: 'Canon Asia: macOS compatibility list for inkjet printers / scanners', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice?page=1' };

export function canonMacCups(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Canon's macOS compatibility list says the ${model} is used on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe by installing Canon's CUPS printer driver from the ${model} page on Canon's support site.`,
      de: `Laut Canons macOS-Kompatibilitätsliste wird der ${model} unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe mit Canons CUPS-Druckertreiber von der ${model}-Seite auf Canons Support-Website genutzt.`,
      fr: `Selon la liste de compatibilité macOS de Canon, la ${model} s'utilise sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe en installant le pilote d'imprimante CUPS de Canon depuis la page ${model} du site d'assistance Canon.`,
      es: `Según la lista de compatibilidad con macOS de Canon, la ${model} se usa en macOS 14 Sonoma, 15 Sequoia y 26 Tahoe instalando el controlador de impresora CUPS de Canon desde la página de la ${model} en el sitio de soporte de Canon.`,
      it: `Secondo l'elenco di compatibilità macOS di Canon, la ${model} si usa su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe installando il driver di stampa CUPS di Canon dalla pagina ${model} sul sito di supporto Canon.`,
      ja: `Canon の macOS 対応リストによると、${model} は Canon サポートサイトの ${model} のページから CUPS プリンタードライバーをインストールすれば macOS 14 Sonoma・15 Sequoia・26 Tahoe で使えます。`,
      nl: `Volgens Canons macOS-compatibiliteitslijst werkt de ${model} op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe met Canons CUPS-printerdriver van de ${model}-pagina op Canons supportsite.`,
      pt: `Segundo a lista de compatibilidade com macOS da Canon, a ${model} funciona no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe instalando o driver de impressora CUPS da Canon na página da ${model} no site de suporte da Canon.`,
      tr: `Canon'un macOS uyumluluk listesine göre ${model}, Canon destek sitesindeki ${model} sayfasından Canon'un CUPS yazıcı sürücüsü kurularak macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe'da kullanılıyor.`,
    },
    source: CANON_MAC_SRC,
    reported: '2026-01',
  };
}

export function canonMacUnsupported(model: string): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `Canon's macOS compatibility list marks the ${model} as not supported on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe.`,
      de: `Canons macOS-Kompatibilitätsliste führt den ${model} unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe als nicht unterstützt.`,
      fr: `La liste de compatibilité macOS de Canon indique que la ${model} n'est pas prise en charge sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe.`,
      es: `La lista de compatibilidad con macOS de Canon marca la ${model} como no compatible con macOS 14 Sonoma, 15 Sequoia y 26 Tahoe.`,
      it: `L'elenco di compatibilità macOS di Canon indica la ${model} come non supportata su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe.`,
      ja: `Canon の macOS 対応リストでは、${model} は macOS 14 Sonoma・15 Sequoia・26 Tahoe で非対応とされています。`,
      nl: `Canons macOS-compatibiliteitslijst noemt de ${model} niet ondersteund op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe.`,
      pt: `A lista de compatibilidade com macOS da Canon marca a ${model} como não suportada no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe.`,
      tr: `Canon'un macOS uyumluluk listesi ${model} modelini macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe'da desteklenmiyor olarak gösteriyor.`,
    },
    source: CANON_MAC_SRC,
    reported: '2026-01',
  };
}

export function canonPixma(slug: string, model: string, mac: Report): Device {
  return { slug, type: 'printers', brand: 'Canon', model, kind: INKJET_AIO, reports: [mac] };
}

// ---------------------------------------------------------------- Elgato

const ELGATO_W11 = { label: 'Elgato: Elgato software and Windows 10 / Windows 11 support', url: 'https://help.elgato.com/hc/en-us/articles/34707689669009-Elgato-Software-and-Windows-10-and-Windows-11-Support' };
const FACECAM_SPECS = { label: 'Elgato: Facecam technical specifications', url: 'https://help.elgato.com/hc/en-us/articles/4404226510733-Elgato-Facecam-Technical-Specifications' };
const CAMLINK4K_REQ = { label: 'Elgato: Cam Link 4K system requirements', url: 'https://help.elgato.com/hc/en-us/articles/360028241671-Cam-Link-4K-System-Requirements' };

const facecamW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: 'The Facecam is specified for 64-bit Windows 10, and Elgato states that its products supported on Windows 10 are also supported on Windows 11; Elgato apps now list Windows 11 as their minimum.',
    de: 'Die Facecam ist für 64-Bit-Windows 10 spezifiziert, und Elgato erklärt, dass seine unter Windows 10 unterstützten Produkte auch unter Windows 11 unterstützt werden; Elgato-Apps setzen inzwischen Windows 11 voraus.',
    fr: "La Facecam est prévue pour Windows 10 64 bits, et Elgato indique que ses produits pris en charge sous Windows 10 le sont aussi sous Windows 11 ; les applications Elgato demandent désormais Windows 11 au minimum.",
    es: 'La Facecam está especificada para Windows 10 de 64 bits, y Elgato indica que sus productos compatibles con Windows 10 también lo son con Windows 11; las apps de Elgato ya piden Windows 11 como mínimo.',
    it: 'La Facecam è specificata per Windows 10 a 64 bit ed Elgato dichiara che i suoi prodotti supportati su Windows 10 lo sono anche su Windows 11; le app Elgato ora richiedono almeno Windows 11.',
    ja: 'Facecam の動作環境は Windows 10（64ビット）で、Elgato は Windows 10 対応製品は Windows 11 にも対応すると案内しています。現在の Elgato アプリは Windows 11 以降が必要です。',
    nl: 'De Facecam is gespecificeerd voor 64-bits Windows 10, en Elgato stelt dat producten die Windows 10 ondersteunen ook Windows 11 ondersteunen; Elgato-apps vereisen inmiddels minimaal Windows 11.',
    pt: 'A Facecam é especificada para o Windows 10 de 64 bits, e a Elgato afirma que os seus produtos suportados no Windows 10 também são suportados no Windows 11; os apps da Elgato agora exigem no mínimo o Windows 11.',
    tr: "Facecam 64 bit Windows 10 için belirtilmiş; Elgato, Windows 10'u destekleyen ürünlerinin Windows 11'i de desteklediğini söylüyor ve Elgato uygulamaları artık en az Windows 11 istiyor.",
  },
  source: ELGATO_W11,
  reported: '2026-09',
};

const facecamMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: "Elgato's Facecam specifications list macOS 11 Big Sur or later on both Intel and Apple silicon Macs, with a USB 3.0 port required.",
    de: 'Elgatos Facecam-Spezifikationen nennen macOS 11 Big Sur oder neuer auf Intel- und Apple-Silicon-Macs; ein USB-3.0-Anschluss ist erforderlich.',
    fr: "Les caractéristiques de la Facecam d'Elgato indiquent macOS 11 Big Sur ou ultérieur, sur Mac Intel comme Apple silicon, avec un port USB 3.0 obligatoire.",
    es: 'Las especificaciones de la Facecam de Elgato indican macOS 11 Big Sur o posterior en Mac con Intel y con Apple silicon, y requieren un puerto USB 3.0.',
    it: 'Le specifiche della Facecam di Elgato indicano macOS 11 Big Sur o successivo su Mac Intel e Apple silicon, con una porta USB 3.0 obbligatoria.',
    ja: 'Elgato の Facecam 仕様では、Intel Mac・Apple シリコン Mac ともに macOS 11 Big Sur 以降が対象で、USB 3.0 ポートが必要です。',
    nl: 'Elgato’s Facecam-specificaties noemen macOS 11 Big Sur of nieuwer op Intel- en Apple silicon-Macs, met een verplichte USB 3.0-poort.',
    pt: 'As especificações da Facecam da Elgato indicam macOS 11 Big Sur ou posterior em Macs Intel e Apple silicon, com porta USB 3.0 obrigatória.',
    tr: "Elgato'nun Facecam özellikleri hem Intel hem Apple silicon Mac'lerde macOS 11 Big Sur veya sonrasını belirtiyor; USB 3.0 bağlantı noktası gerekiyor.",
  },
  source: FACECAM_SPECS,
  reported: '2021-07',
};

const camLink4kW11: Report = {
  system: 'windows-11', status: 'works',
  summary: {
    en: "Elgato's system requirements for the Cam Link 4K list Windows 10 or newer for every hardware revision, which covers Windows 11.",
    de: 'Elgatos Systemanforderungen für den Cam Link 4K nennen für alle Hardware-Revisionen Windows 10 oder neuer, also auch Windows 11.',
    fr: "La configuration requise d'Elgato pour le Cam Link 4K indique Windows 10 ou plus récent pour toutes les révisions matérielles, ce qui inclut Windows 11.",
    es: 'Los requisitos de sistema de Elgato para la Cam Link 4K indican Windows 10 o posterior en todas las revisiones de hardware, lo que incluye Windows 11.',
    it: 'I requisiti di sistema di Elgato per la Cam Link 4K indicano Windows 10 o successivo per tutte le revisioni hardware, quindi anche Windows 11.',
    ja: 'Elgato の Cam Link 4K 動作環境では、すべてのハードウェアリビジョンで Windows 10 以降とされており、Windows 11 も含まれます。',
    nl: 'Elgato’s systeemeisen voor de Cam Link 4K noemen voor elke hardwarerevisie Windows 10 of nieuwer, dus ook Windows 11.',
    pt: 'Os requisitos de sistema da Elgato para a Cam Link 4K indicam Windows 10 ou mais recente em todas as revisões de hardware, o que inclui o Windows 11.',
    tr: "Elgato'nun Cam Link 4K sistem gereksinimleri tüm donanım revizyonları için Windows 10 veya daha yenisini belirtiyor; bu Windows 11'i de kapsıyor.",
  },
  source: CAMLINK4K_REQ,
  reported: '2026-11',
};

const camLink4kMac: Report = {
  system: 'macos', status: 'works',
  summary: {
    en: 'Elgato lists macOS 10.13 High Sierra or newer for Cam Link 4K revisions 1 and 2 and macOS 13 Ventura or newer for revision 3, with Apple silicon Macs supported.',
    de: 'Elgato nennt für Cam Link 4K Revision 1 und 2 macOS 10.13 High Sierra oder neuer und für Revision 3 macOS 13 Ventura oder neuer; Apple-Silicon-Macs werden unterstützt.',
    fr: 'Elgato indique macOS 10.13 High Sierra ou plus récent pour les révisions 1 et 2 du Cam Link 4K, et macOS 13 Ventura ou plus récent pour la révision 3, Mac Apple silicon compris.',
    es: 'Elgato indica macOS 10.13 High Sierra o posterior para las revisiones 1 y 2 de la Cam Link 4K y macOS 13 Ventura o posterior para la revisión 3, con soporte para Mac con Apple silicon.',
    it: 'Elgato indica macOS 10.13 High Sierra o successivo per le revisioni 1 e 2 della Cam Link 4K e macOS 13 Ventura o successivo per la revisione 3, con supporto ai Mac Apple silicon.',
    ja: 'Elgato は Cam Link 4K のリビジョン 1・2 で macOS 10.13 High Sierra 以降、リビジョン 3 で macOS 13 Ventura 以降としており、Apple シリコン Mac にも対応しています。',
    nl: 'Elgato noemt macOS 10.13 High Sierra of nieuwer voor Cam Link 4K-revisie 1 en 2 en macOS 13 Ventura of nieuwer voor revisie 3, met ondersteuning voor Apple silicon-Macs.',
    pt: 'A Elgato indica macOS 10.13 High Sierra ou mais recente para as revisões 1 e 2 da Cam Link 4K e macOS 13 Ventura ou mais recente para a revisão 3, com suporte a Macs Apple silicon.',
    tr: "Elgato, Cam Link 4K'nın 1. ve 2. revizyonları için macOS 10.13 High Sierra veya sonrasını, 3. revizyon için macOS 13 Ventura veya sonrasını belirtiyor; Apple silicon Mac'ler destekleniyor.",
  },
  source: CAMLINK4K_REQ,
  reported: '2026-11',
};

// ---------------------------------------------------------------- M-Audio

const MAUDIO_W11 = { label: 'M-Audio: Windows 11 compatibility', url: 'https://support.m-audio.com/en/support/solutions/articles/69000810071-m-audio-windows-11-compatibility' };
const MAUDIO_TAHOE = { label: 'M-Audio: macOS 26 Tahoe compatibility', url: 'https://support.m-audio.com/en/support/solutions/articles/69000872803-m-audio-macos-26-tahoe-compatibility' };

export function mAudioW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `M-Audio lists the ${model} as supported on Windows 11, provided the most recent M-Audio driver from M-Audio's download page is installed.`,
      de: `M-Audio führt das ${model} als unter Windows 11 unterstützt, sofern der neueste M-Audio-Treiber von M-Audios Download-Seite installiert ist.`,
      fr: `M-Audio indique la ${model} comme prise en charge sous Windows 11, à condition d'installer le dernier pilote M-Audio depuis la page de téléchargement de M-Audio.`,
      es: `M-Audio indica la ${model} como compatible con Windows 11, siempre que se instale el controlador más reciente de M-Audio desde su página de descargas.`,
      it: `M-Audio indica la ${model} come supportata su Windows 11, a patto di installare il driver M-Audio più recente dalla pagina download di M-Audio.`,
      ja: `M-Audio は ${model} を Windows 11 対応としています。M-Audio のダウンロードページから最新のドライバーをインストールする必要があります。`,
      nl: `M-Audio noemt de ${model} ondersteund op Windows 11, mits de nieuwste M-Audio-driver van de downloadpagina van M-Audio is geïnstalleerd.`,
      pt: `A M-Audio indica a ${model} como suportada no Windows 11, desde que o driver mais recente da M-Audio, da página de downloads da M-Audio, esteja instalado.`,
      tr: `M-Audio, ${model} modelini Windows 11'de destekleniyor olarak gösteriyor; bunun için M-Audio'nun indirme sayfasındaki en güncel sürücünün kurulu olması gerekiyor.`,
    },
    source: MAUDIO_W11,
  };
}

export function mAudioTahoe(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `M-Audio's macOS 26 Tahoe table marks the ${model} as supported on both Intel and Apple silicon Macs.`,
      de: `M-Audios Tabelle zu macOS 26 Tahoe führt das ${model} auf Intel- und Apple-Silicon-Macs als unterstützt.`,
      fr: `Le tableau macOS 26 Tahoe de M-Audio indique la ${model} comme prise en charge sur Mac Intel et Apple silicon.`,
      es: `La tabla de macOS 26 Tahoe de M-Audio marca la ${model} como compatible en Mac con Intel y con Apple silicon.`,
      it: `La tabella macOS 26 Tahoe di M-Audio indica la ${model} come supportata sia su Mac Intel sia su Apple silicon.`,
      ja: `M-Audio の macOS 26 Tahoe 対応表では、${model} は Intel Mac・Apple シリコン Mac のどちらでも対応とされています。`,
      nl: `De macOS 26 Tahoe-tabel van M-Audio noemt de ${model} ondersteund op zowel Intel- als Apple silicon-Macs.`,
      pt: `A tabela do macOS 26 Tahoe da M-Audio marca a ${model} como suportada em Macs Intel e Apple silicon.`,
      tr: `M-Audio'nun macOS 26 Tahoe tablosu ${model} modelini hem Intel hem Apple silicon Mac'lerde destekleniyor olarak gösteriyor.`,
    },
    source: MAUDIO_TAHOE,
  };
}

export const run20261213b: Device[] = [
  epsonInkTank('epson-l210', 'L210'),
  epsonInkTank('epson-l355', 'L355'),
  epsonInkTank('epson-l3210', 'L3210'),
  epsonInkTank('epson-l3250', 'L3250'),
  canonPixma('canon-pixma-e410', 'PIXMA E410', canonMacCups('PIXMA E410')),
  canonPixma('canon-pixma-e470', 'PIXMA E470', canonMacCups('PIXMA E470')),
  canonPixma('canon-pixma-g2010', 'PIXMA G2010', canonMacUnsupported('PIXMA G2010')),
  canonPixma('canon-pixma-g3010', 'PIXMA G3010', canonMacUnsupported('PIXMA G3010')),
  { slug: 'elgato-facecam', type: 'webcams', brand: 'Elgato', model: 'Facecam', kind: WEBCAM_KIND, reports: [facecamW11, facecamMac] },
  { slug: 'elgato-cam-link-4k', type: 'capture-cards', brand: 'Elgato', model: 'Cam Link 4K', kind: CAPTURE_KIND, reports: [camLink4kW11, camLink4kMac] },
  { slug: 'm-audio-air-192-4', type: 'audio', brand: 'M-Audio', model: 'AIR 192|4', kind: AUDIO_KIND, reports: [mAudioW11('AIR 192|4'), mAudioTahoe('AIR 192|4')] },
  { slug: 'm-audio-m-track-2x2', type: 'audio', brand: 'M-Audio', model: 'M-Track 2x2', kind: AUDIO_KIND, reports: [mAudioW11('M-Track 2x2'), mAudioTahoe('M-Track 2x2')] },
  { slug: 'm-audio-m-track-solo', type: 'audio', brand: 'M-Audio', model: 'M-Track Solo', kind: AUDIO_KIND, reports: [mAudioW11('M-Track Solo')] },
];

export const run20261213bExtra: Record<string, Report[]> = {};
