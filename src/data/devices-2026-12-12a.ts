// Run 2026-12-12a: Epson EcoTank L-series (Windows 11), PreSonus AudioBox and Steinberg UR audio interfaces,
// Brother laser Windows 11 / macOS status from Brother's supported-OS lists, Canon LiDE 400 and PIXMA MP250 on macOS.
// Every report links to the page it was taken from; see CONTENT_LOG.md.

import type { Device, Localized, Report } from './devices';

const INK_TANK_AIO: Localized<string> = { en: 'Ink tank all-in-one', de: 'Tintentank-Multifunktionsgerät', fr: 'Multifonction à réservoirs d\'encre', es: 'Multifunción con tanque de tinta', it: 'Multifunzione con serbatoi d\'inchiostro', ja: 'エコタンク搭載複合機', nl: 'All-in-one met inkttanks', pt: 'Multifuncional com tanque de tinta', tr: 'Mürekkep tanklı çok fonksiyonlu yazıcı' };
const AUDIO_KIND: Localized<string> = { en: 'USB audio interface', de: 'USB-Audiointerface', fr: 'Interface audio USB', es: 'Interfaz de audio USB', it: 'Interfaccia audio USB', ja: 'USB オーディオインターフェース', nl: 'USB-audio-interface', pt: 'Interface de áudio USB', tr: 'USB ses kartı' };

// ---------------------------------------------------------------- Epson L-series

const EPSON_W11_SRC = { label: 'Epson (official Windows 11 support list)', url: 'https://download.epson.com.sg/generic_brochures/Windows_11.pdf' };

function epsonLW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `The ${model} is ticked as supported in Epson's official Windows 11 compatibility list, so the printer and scanner drivers from the ${model} page on Epson's support site are all you need.`,
      de: `Der ${model} ist in Epsons offizieller Windows-11-Kompatibilitätsliste als unterstützt markiert; die Drucker- und Scannertreiber von der ${model}-Seite auf Epsons Support-Website genügen.`,
      fr: `L'imprimante ${model} est cochée comme prise en charge dans la liste officielle de compatibilité Windows 11 d'Epson : les pilotes d'impression et de numérisation de la page ${model} du site d'assistance Epson suffisent.`,
      es: `La ${model} aparece marcada como compatible en la lista oficial de compatibilidad con Windows 11 de Epson, así que bastan los controladores de impresora y escáner de la página de la ${model} en el sitio de soporte de Epson.`,
      it: `La ${model} è indicata come supportata nell'elenco ufficiale di compatibilità con Windows 11 di Epson: bastano i driver di stampa e scansione della pagina ${model} sul sito di supporto Epson.`,
      ja: `${model} は Epson の公式 Windows 11 対応リストで「対応」となっているため、Epson サポートサイトの ${model} のページにあるプリンタードライバーとスキャナードライバーを入れれば使えます。`,
      nl: `De ${model} staat als ondersteund aangevinkt in Epsons officiële Windows 11-compatibiliteitslijst; de printer- en scannerdrivers van de ${model}-pagina op Epsons supportsite zijn genoeg.`,
      pt: `A ${model} aparece marcada como compatível na lista oficial de compatibilidade com Windows 11 da Epson, então bastam os drivers de impressora e scanner da página da ${model} no site de suporte da Epson.`,
      tr: `${model}, Epson'un resmi Windows 11 uyumluluk listesinde destekleniyor olarak işaretli; Epson destek sitesindeki ${model} sayfasından yazıcı ve tarayıcı sürücülerini kurman yeterli.`,
    },
    source: EPSON_W11_SRC,
  };
}

function epsonL(slug: string, model: string): Device {
  return { slug, type: 'printers', brand: 'Epson', model, kind: INK_TANK_AIO, reports: [epsonLW11(model)] };
}

// ---------------------------------------------------------------- PreSonus

const PRESONUS_W11 = { label: 'PreSonus: Windows 11 compatibility with PreSonus products', url: 'https://support.presonus.com/hc/en-us/articles/4404160624653-Windows-11-Compatibility-with-PreSonus-Products' };
const PRESONUS_TAHOE = { label: 'PreSonus: macOS 26 Tahoe compatibility with PreSonus products', url: 'https://support.presonus.com/hc/en-us/articles/39570418779277-macOS-26-Tahoe-iOS-26-iPadOS-26-Compatibility-with-PreSonus-products' };

export function presonusW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `PreSonus lists the ${model} among the interfaces supported on Windows 11 with its Universal Control software (version 3.6 or newer).`,
      de: `PreSonus führt das ${model} unter den Interfaces, die unter Windows 11 mit der Software Universal Control (ab Version 3.6) unterstützt werden.`,
      fr: `PreSonus range l'${model} parmi les interfaces prises en charge sous Windows 11 avec son logiciel Universal Control (version 3.6 ou plus récente).`,
      es: `PreSonus incluye la ${model} entre las interfaces compatibles con Windows 11 mediante su software Universal Control (versión 3.6 o posterior).`,
      it: `PreSonus elenca l'${model} tra le interfacce supportate su Windows 11 con il software Universal Control (versione 3.6 o successiva).`,
      ja: `PreSonus は ${model} を、Universal Control（バージョン 3.6 以降）で Windows 11 に対応するインターフェースとして挙げています。`,
      nl: `PreSonus noemt de ${model} bij de interfaces die op Windows 11 worden ondersteund met de software Universal Control (versie 3.6 of nieuwer).`,
      pt: `A PreSonus inclui a ${model} entre as interfaces suportadas no Windows 11 com o software Universal Control (versão 3.6 ou mais recente).`,
      tr: `PreSonus, ${model} modelini Universal Control yazılımıyla (3.6 veya üstü) Windows 11'de desteklenen ses kartları arasında sayıyor.`,
    },
    source: PRESONUS_W11,
    reported: '2021-10',
  };
}

export function presonusMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `PreSonus' compatibility notice for macOS 26 Tahoe lists the ${model} as supported through Universal Control, so it keeps working on the latest macOS.`,
      de: `PreSonus' Kompatibilitätshinweis zu macOS 26 Tahoe führt das ${model} als über Universal Control unterstützt; es läuft also auch unter dem neuesten macOS.`,
      fr: `L'avis de compatibilité de PreSonus pour macOS 26 Tahoe indique l'${model} comme prise en charge via Universal Control : elle fonctionne donc toujours sur le dernier macOS.`,
      es: `El aviso de compatibilidad de PreSonus para macOS 26 Tahoe indica la ${model} como compatible mediante Universal Control, así que sigue funcionando en el macOS más reciente.`,
      it: `L'avviso di compatibilità di PreSonus per macOS 26 Tahoe indica l'${model} come supportata tramite Universal Control, quindi funziona anche sull'ultimo macOS.`,
      ja: `PreSonus の macOS 26 Tahoe 対応状況では ${model} が Universal Control 経由で対応とされており、最新の macOS でも使えます。`,
      nl: `PreSonus' compatibiliteitsbericht voor macOS 26 Tahoe noemt de ${model} ondersteund via Universal Control, dus hij werkt ook op de nieuwste macOS.`,
      pt: `O aviso de compatibilidade da PreSonus para o macOS 26 Tahoe indica a ${model} como suportada via Universal Control, então continua funcionando no macOS mais recente.`,
      tr: `PreSonus'un macOS 26 Tahoe uyumluluk notu ${model} modelini Universal Control üzerinden destekleniyor olarak gösteriyor; yani en yeni macOS'ta da çalışıyor.`,
    },
    source: PRESONUS_TAHOE,
    reported: '2025-09',
  };
}

// ---------------------------------------------------------------- Steinberg

const STEINBERG_W11 = { label: 'Steinberg: Windows 11 product compatibility', url: 'https://www.steinberg.help/r/windows-11-product-compatibility' };
const STEINBERG_TAHOE = { label: 'Steinberg: macOS Tahoe product compatibility', url: 'https://www.steinberg.help/r/macos-tahoe-steinberg-product-compatibility' };

function steinbergW11(model: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Steinberg's Windows 11 compatibility table marks the ${model} as compatible with the Yamaha Steinberg USB Driver 2.0.4, so install that driver (or newer) from Steinberg's site.`,
      de: `Steinbergs Windows-11-Kompatibilitätstabelle führt das ${model} mit dem Yamaha Steinberg USB Driver 2.0.4 als kompatibel; installiere diesen Treiber (oder neuer) von Steinbergs Website.`,
      fr: `Le tableau de compatibilité Windows 11 de Steinberg indique l'${model} comme compatible avec le Yamaha Steinberg USB Driver 2.0.4 : installez ce pilote (ou plus récent) depuis le site de Steinberg.`,
      es: `La tabla de compatibilidad con Windows 11 de Steinberg marca la ${model} como compatible con el Yamaha Steinberg USB Driver 2.0.4, así que instala ese controlador (o uno más nuevo) desde la web de Steinberg.`,
      it: `La tabella di compatibilità con Windows 11 di Steinberg indica l'${model} come compatibile con lo Yamaha Steinberg USB Driver 2.0.4: installa quel driver (o uno più recente) dal sito di Steinberg.`,
      ja: `Steinberg の Windows 11 対応表では ${model} が Yamaha Steinberg USB Driver 2.0.4 で「対応」とされているので、Steinberg のサイトからこのドライバー（またはそれ以降）をインストールします。`,
      nl: `Steinbergs Windows 11-compatibiliteitstabel noemt de ${model} compatibel met de Yamaha Steinberg USB Driver 2.0.4; installeer die driver (of nieuwer) via de site van Steinberg.`,
      pt: `A tabela de compatibilidade com Windows 11 da Steinberg marca a ${model} como compatível com o Yamaha Steinberg USB Driver 2.0.4, então instale esse driver (ou mais recente) a partir do site da Steinberg.`,
      tr: `Steinberg'in Windows 11 uyumluluk tablosu ${model} modelini Yamaha Steinberg USB Driver 2.0.4 ile uyumlu gösteriyor; bu sürücüyü (veya daha yenisini) Steinberg'in sitesinden kur.`,
    },
    source: STEINBERG_W11,
    reported: '2024-01',
  };
}

function steinbergMac(model: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Steinberg rates the ${model} as compatible with macOS 26 Tahoe on Intel Macs and native on Apple silicon, using Yamaha Steinberg USB Driver 3.1.7.`,
      de: `Steinberg stuft das ${model} unter macOS 26 Tahoe auf Intel-Macs als kompatibel und auf Apple Silicon als nativ ein, mit dem Yamaha Steinberg USB Driver 3.1.7.`,
      fr: `Steinberg classe l'${model} comme compatible avec macOS 26 Tahoe sur les Mac Intel et native sur Apple silicon, avec le Yamaha Steinberg USB Driver 3.1.7.`,
      es: `Steinberg considera la ${model} compatible con macOS 26 Tahoe en Mac con Intel y nativa en Apple silicon, con el Yamaha Steinberg USB Driver 3.1.7.`,
      it: `Steinberg classifica l'${model} come compatibile con macOS 26 Tahoe sui Mac Intel e nativa su Apple silicon, con lo Yamaha Steinberg USB Driver 3.1.7.`,
      ja: `Steinberg は ${model} を、Yamaha Steinberg USB Driver 3.1.7 使用時に macOS 26 Tahoe の Intel Mac で「対応」、Apple シリコンで「ネイティブ対応」としています。`,
      nl: `Steinberg beoordeelt de ${model} als compatibel met macOS 26 Tahoe op Intel-Macs en native op Apple silicon, met Yamaha Steinberg USB Driver 3.1.7.`,
      pt: `A Steinberg classifica a ${model} como compatível com o macOS 26 Tahoe em Macs Intel e nativa em Apple silicon, com o Yamaha Steinberg USB Driver 3.1.7.`,
      tr: `Steinberg, ${model} modelini Yamaha Steinberg USB Driver 3.1.7 ile macOS 26 Tahoe'da Intel Mac'lerde uyumlu, Apple silicon'da yerel (native) olarak değerlendiriyor.`,
    },
    source: STEINBERG_TAHOE,
    reported: '2026-07',
  };
}

export const run20261212a: Device[] = [
  epsonL('epson-l220', 'L220'),
  epsonL('epson-l360', 'L360'),
  epsonL('epson-l3110', 'L3110'),
  epsonL('epson-l3150', 'L3150'),
  { slug: 'presonus-audiobox-usb-96', type: 'audio', brand: 'PreSonus', model: 'AudioBox USB 96', kind: AUDIO_KIND, reports: [presonusW11('AudioBox USB 96'), presonusMac('AudioBox USB 96')] },
  { slug: 'presonus-audiobox-itwo', type: 'audio', brand: 'PreSonus', model: 'AudioBox iTwo', kind: AUDIO_KIND, reports: [presonusW11('AudioBox iTwo'), presonusMac('AudioBox iTwo')] },
  { slug: 'steinberg-ur22', type: 'audio', brand: 'Steinberg', model: 'UR22', kind: AUDIO_KIND, reports: [steinbergW11('UR22'), steinbergMac('UR22')] },
  { slug: 'steinberg-ur22mkii', type: 'audio', brand: 'Steinberg', model: 'UR22mkII', kind: AUDIO_KIND, reports: [steinbergW11('UR22mkII'), steinbergMac('UR22mkII')] },
];

// ---------------------------------------------------------------- Brother (supported-OS lists)

function brotherSrc(url: string) {
  return { label: 'Brother (supported OS list)', url };
}

function brotherW11(model: string, url: string): Report {
  return {
    system: 'windows-11', status: 'works',
    summary: {
      en: `Windows 11 is on Brother's official supported-OS list for the ${model}, so use the driver from the model's Brother support page.`,
      de: `Windows 11 steht auf Brothers offizieller Liste unterstützter Systeme für den ${model}; nimm den Treiber von der Brother-Supportseite des Modells.`,
      fr: `Windows 11 figure dans la liste officielle des systèmes pris en charge par Brother pour la ${model} : utilisez le pilote de la page d'assistance Brother du modèle.`,
      es: `Windows 11 está en la lista oficial de sistemas compatibles de Brother para la ${model}, así que usa el controlador de la página de soporte de Brother del modelo.`,
      it: `Windows 11 è nell'elenco ufficiale dei sistemi supportati da Brother per la ${model}: usa il driver della pagina di supporto Brother del modello.`,
      ja: `Brother の公式対応 OS 一覧で ${model} は Windows 11 に対応しているため、Brother のサポートページにあるこの機種用ドライバーを使います。`,
      nl: `Windows 11 staat op Brothers officiële lijst van ondersteunde systemen voor de ${model}; gebruik de driver van de Brother-supportpagina van het model.`,
      pt: `O Windows 11 está na lista oficial de sistemas suportados da Brother para a ${model}, então use o driver da página de suporte da Brother do modelo.`,
      tr: `Windows 11, Brother'ın ${model} için resmi desteklenen işletim sistemleri listesinde yer alıyor; modelin Brother destek sayfasındaki sürücüyü kullan.`,
    },
    source: brotherSrc(url),
  };
}

function brotherMacCurrent(model: string, newest: string, url: string): Report {
  return {
    system: 'macos', status: 'works',
    summary: {
      en: `Brother's supported-OS list for the ${model} runs all the way up to macOS ${newest}, so current Macs are covered by Brother's own driver.`,
      de: `Brothers Liste unterstützter Systeme für den ${model} reicht bis macOS ${newest}; aktuelle Macs sind also mit Brothers eigenem Treiber abgedeckt.`,
      fr: `La liste des systèmes pris en charge par Brother pour la ${model} va jusqu'à macOS ${newest} : les Mac actuels sont couverts par le pilote de Brother.`,
      es: `La lista de sistemas compatibles de Brother para la ${model} llega hasta macOS ${newest}, así que los Mac actuales están cubiertos por el controlador de Brother.`,
      it: `L'elenco dei sistemi supportati da Brother per la ${model} arriva fino a macOS ${newest}: i Mac attuali sono coperti dal driver di Brother.`,
      ja: `Brother の ${model} 対応 OS 一覧は macOS ${newest} まで含まれており、現行の Mac も Brother 純正ドライバーで使えます。`,
      nl: `Brothers lijst van ondersteunde systemen voor de ${model} loopt tot en met macOS ${newest}, dus huidige Macs worden gedekt door Brothers eigen driver.`,
      pt: `A lista de sistemas suportados da Brother para a ${model} vai até o macOS ${newest}, então os Macs atuais são atendidos pelo driver da própria Brother.`,
      tr: `Brother'ın ${model} için desteklenen sistemler listesi macOS ${newest} sürümüne kadar uzanıyor; güncel Mac'ler Brother'ın kendi sürücüsüyle destekleniyor.`,
    },
    source: brotherSrc(url),
  };
}

function brotherMacEnded(model: string, url: string): Report {
  return {
    system: 'macos', status: 'broken',
    summary: {
      en: `The newest Mac system on Brother's supported-OS list for the ${model} is macOS 10.15 Catalina, so Brother has no driver for macOS 11 Big Sur or later.`,
      de: `Das neueste Mac-System auf Brothers Liste unterstützter Systeme für den ${model} ist macOS 10.15 Catalina; für macOS 11 Big Sur und neuer hat Brother keinen Treiber.`,
      fr: `Le système Mac le plus récent de la liste Brother pour la ${model} est macOS 10.15 Catalina : Brother n'a pas de pilote pour macOS 11 Big Sur ou ultérieur.`,
      es: `El sistema Mac más reciente en la lista de Brother para la ${model} es macOS 10.15 Catalina, así que Brother no tiene controlador para macOS 11 Big Sur o posterior.`,
      it: `Il sistema Mac più recente nell'elenco Brother per la ${model} è macOS 10.15 Catalina: Brother non ha driver per macOS 11 Big Sur o successivi.`,
      ja: `Brother の ${model} 対応 OS 一覧で最も新しい Mac の OS は macOS 10.15 Catalina で、macOS 11 Big Sur 以降用の Brother ドライバーはありません。`,
      nl: `Het nieuwste Mac-systeem op Brothers lijst voor de ${model} is macOS 10.15 Catalina, dus Brother heeft geen driver voor macOS 11 Big Sur of nieuwer.`,
      pt: `O sistema Mac mais recente na lista da Brother para a ${model} é o macOS 10.15 Catalina, então a Brother não tem driver para o macOS 11 Big Sur ou posteriores.`,
      tr: `Brother'ın ${model} için listesindeki en yeni Mac sistemi macOS 10.15 Catalina; yani macOS 11 Big Sur ve sonrası için Brother sürücüsü yok.`,
    },
    source: brotherSrc(url),
  };
}

const URL_HLL2300D = 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=hll2300d_us_eu_as';
const URL_HL1110 = 'https://support.brother.com/g/b/oslist.aspx?c=gb&lang=en&prod=hl1110_us_eu_as';
const URL_DCP1510 = 'https://support.brother.com/g/b/oslist.aspx?branch=apweb&tabid=2&c=as_ot&lang=en&prod=dcp1510_eu_as';
const URL_DCP7055 = 'https://support.brother.com/g/b/oslist.aspx?c=us_ot&lang=en&prod=dcp7055_all';
const URL_HL2140 = 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=hl2140_all';
const URL_MFC7840W = 'https://support.brother.com/g/b/oslist.aspx?c=us&lang=en&prod=mfc7840w_all';

export const run20261212aExtra: Record<string, Report[]> = {
  'brother-hl-l2300d': [brotherW11('HL-L2300D', URL_HLL2300D), brotherMacCurrent('HL-L2300D', '27', URL_HLL2300D)],
  'brother-hl-1110': [brotherW11('HL-1110', URL_HL1110), brotherMacCurrent('HL-1110', '26 Tahoe', URL_HL1110)],
  'brother-dcp-1510': [brotherW11('DCP-1510', URL_DCP1510), brotherMacCurrent('DCP-1510', '26 Tahoe', URL_DCP1510)],
  'brother-dcp-7055': [brotherW11('DCP-7055', URL_DCP7055), brotherMacEnded('DCP-7055', URL_DCP7055)],
  'brother-hl-2140': [brotherMacEnded('HL-2140', URL_HL2140)],
  'brother-mfc-7840w': [brotherMacEnded('MFC-7840W', URL_MFC7840W)],
  'canon-canoscan-lide-400': [
    {
      system: 'macos', status: 'works',
      summary: {
        en: "Canon's macOS compatibility list says the LiDE 400 is used through AirPrint on macOS 14 Sonoma, 15 Sequoia and 26 Tahoe, so it scans without a Canon driver (for example in Image Capture).",
        de: 'Laut Canons macOS-Kompatibilitätsliste wird der LiDE 400 unter macOS 14 Sonoma, 15 Sequoia und 26 Tahoe über AirPrint genutzt; er scannt also ohne Canon-Treiber (z. B. in „Digitale Bilder“).',
        fr: "Selon la liste de compatibilité macOS de Canon, le LiDE 400 s'utilise via AirPrint sous macOS 14 Sonoma, 15 Sequoia et 26 Tahoe : il numérise sans pilote Canon (par exemple dans Transfert d'images).",
        es: 'Según la lista de compatibilidad con macOS de Canon, el LiDE 400 se usa mediante AirPrint en macOS 14 Sonoma, 15 Sequoia y 26 Tahoe, así que escanea sin controlador de Canon (por ejemplo en Captura de Imagen).',
        it: "Secondo l'elenco di compatibilità macOS di Canon, il LiDE 400 si usa tramite AirPrint su macOS 14 Sonoma, 15 Sequoia e 26 Tahoe, quindi scansiona senza driver Canon (ad esempio in Acquisizione Immagine).",
        ja: 'Canon の macOS 対応表によると、LiDE 400 は macOS 14 Sonoma、15 Sequoia、26 Tahoe で AirPrint を使って利用するため、Canon のドライバーなしで（たとえばイメージキャプチャで）スキャンできます。',
        nl: 'Volgens Canons macOS-compatibiliteitslijst wordt de LiDE 400 op macOS 14 Sonoma, 15 Sequoia en 26 Tahoe via AirPrint gebruikt, dus hij scant zonder Canon-driver (bijvoorbeeld in Fotolader).',
        pt: 'Segundo a lista de compatibilidade com macOS da Canon, o LiDE 400 é usado via AirPrint no macOS 14 Sonoma, 15 Sequoia e 26 Tahoe, então digitaliza sem driver da Canon (por exemplo na Captura de Imagem).',
        tr: "Canon'un macOS uyumluluk listesine göre LiDE 400, macOS 14 Sonoma, 15 Sequoia ve 26 Tahoe'da AirPrint üzerinden kullanılıyor; yani Canon sürücüsü olmadan (örneğin Görüntü Yakalama ile) tarıyor.",
      },
      source: { label: 'Canon Asia (macOS compatibility list)', url: 'https://asia.canon/en/support/mac-os-compatibility-list-for-inkjet-printer-scanner/notice?page=1' },
      reported: '2026-01',
    },
  ],
  'canon-pixma-mp250': [
    {
      system: 'macos', status: 'broken',
      summary: {
        en: "Canon's latest Mac printer and scanner drivers for the MP250 series only cover up to macOS 10.12 Sierra, so there is no Canon driver for current macOS versions.",
        de: 'Canons neueste Mac-Drucker- und Scannertreiber für die MP250-Serie reichen nur bis macOS 10.12 Sierra; für aktuelle macOS-Versionen gibt es keinen Canon-Treiber.',
        fr: "Les derniers pilotes Mac d'impression et de numérisation de Canon pour la série MP250 ne vont que jusqu'à macOS 10.12 Sierra : il n'y a pas de pilote Canon pour les versions actuelles de macOS.",
        es: 'Los controladores de impresora y escáner para Mac más recientes de Canon para la serie MP250 solo llegan a macOS 10.12 Sierra, así que no hay controlador de Canon para las versiones actuales de macOS.',
        it: 'Gli ultimi driver Mac di stampa e scansione di Canon per la serie MP250 arrivano solo a macOS 10.12 Sierra, quindi non c\'è un driver Canon per le versioni attuali di macOS.',
        ja: 'Canon の MP250 シリーズ用 Mac プリンター／スキャナードライバーは最新版でも macOS 10.12 Sierra までの対応で、現在の macOS 用の Canon ドライバーはありません。',
        nl: 'Canons nieuwste Mac-printer- en scannerdrivers voor de MP250-serie gaan maar tot macOS 10.12 Sierra, dus voor huidige macOS-versies is er geen Canon-driver.',
        pt: 'Os drivers de impressora e scanner para Mac mais recentes da Canon para a série MP250 só vão até o macOS 10.12 Sierra, então não há driver da Canon para as versões atuais do macOS.',
        tr: "Canon'un MP250 serisi için en güncel Mac yazıcı ve tarayıcı sürücüleri yalnızca macOS 10.12 Sierra'ya kadar destek veriyor; güncel macOS sürümleri için Canon sürücüsü yok.",
      },
      source: { label: 'Canon Asia (MP250 series CUPS printer driver for Mac)', url: 'https://asia.canon/en/support/0100564901?model=PIXMA+MP258' },
    },
  ],
};
